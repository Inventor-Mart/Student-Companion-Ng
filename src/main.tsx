import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import 'katex/dist/katex.min.css';
import { initPwaAutoUpdateLifecycle } from './utils/pwaCacheRefresh';

const DEFAULT_LIVE_BACKEND_ORIGIN = 'https://student-companion-api-b373.onrender.com';
const EXPLICIT_API_ORIGIN = String(import.meta.env.VITE_API_ORIGIN || '').trim().replace(/\/+$/, '');
const REMOTE_API_ORIGIN = (
  EXPLICIT_API_ORIGIN || DEFAULT_LIVE_BACKEND_ORIGIN
).replace(/\/+$/, '');
const hostnameLower =
  typeof window !== 'undefined' ? window.location.hostname.toLowerCase() : '';
const isBundledAndroidApk = hostnameLower === 'appassets.androidplatform.net';
const isCustomWebDomain =
  hostnameLower === 'studentcompanion.com.ng' ||
  hostnameLower === 'www.studentcompanion.com.ng' ||
  hostnameLower === 'studentcompanion.ng' ||
  hostnameLower === 'www.studentcompanion.ng';
const isNetlifyHosted =
  hostnameLower.endsWith('.netlify.app') || isCustomWebDomain;
const shouldRouteApiToRemoteOrigin =
  Boolean(EXPLICIT_API_ORIGIN) || isBundledAndroidApk || isNetlifyHosted;

if (typeof window !== 'undefined') {
  (window as any).__SC_RUNTIME_META__ = {
    apiOrigin: REMOTE_API_ORIGIN,
    hasExplicitApiOrigin: Boolean(EXPLICIT_API_ORIGIN),
    isBundledAndroidApk,
    isCustomWebDomain,
    isNetlifyHosted,
    shouldRouteApiToRemoteOrigin,
  };
  (window as any).__SC_CLOUD_WAKING__ = false;
}

if (typeof window !== 'undefined' && typeof window.fetch === 'function') {
  const nativeFetch = window.fetch.bind(window);
  (window as any).__SC_NATIVE_FETCH__ = nativeFetch;
  let activeSlowCloudRequests = 0;

  const notifyCloudWakeState = () => {
    const waking = activeSlowCloudRequests > 0;
    (window as any).__SC_CLOUD_WAKING__ = waking;
    window.dispatchEvent(
      new CustomEvent('sc:cloud-wake-change', {
        detail: { waking, count: activeSlowCloudRequests },
      })
    );
  };

  const waitWithSignal = (ms: number, signal?: AbortSignal | null): Promise<boolean> => {
    if (signal?.aborted) return Promise.resolve(false);
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return Promise.resolve(false);
    return new Promise((resolve) => {
      let settled = false;
      const onAbort = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        signal?.removeEventListener('abort', onAbort);
        resolve(false);
      };
      const timer = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        signal?.removeEventListener('abort', onAbort);
        resolve(true);
      }, ms);
      signal?.addEventListener('abort', onAbort, { once: true });
    });
  };

  const probeHealthReady = async (healthUrl: string, timeoutMs = 4500): Promise<boolean> => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? window.setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const res = await nativeFetch(healthUrl, {
        method: 'GET',
        cache: 'no-store',
        ...(ctrl ? { signal: ctrl.signal } : {}),
      });
      return res.ok;
    } catch {
      return false;
    } finally {
      if (timer !== null) window.clearTimeout(timer);
    }
  };

  const wrappedFetch = (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const rawUrl =
      typeof input === 'string'
        ? input
        : input instanceof URL
        ? input.href
        : input.url;
    const isRelativeApi = rawUrl.startsWith('/api/');
    const isRemoteConfiguredApi =
      Boolean(REMOTE_API_ORIGIN) && rawUrl.startsWith(`${REMOTE_API_ORIGIN}/api/`);
    const isApiCall = isRelativeApi || isRemoteConfiguredApi;

    // Pass all non-API traffic (including Cloud Firestore, Firebase Auth, Paystack, Google APIs)
    // directly through nativeFetch without async wrapper or stream interference.
    if (!isApiCall) {
      return nativeFetch(input, init);
    }

    return (async () => {
      const targetInput =
        shouldRouteApiToRemoteOrigin && isRelativeApi
          ? `${REMOTE_API_ORIGIN}${rawUrl}`
          : input;
      const targetHost = (() => {
        try {
          if (typeof targetInput === 'string') {
            return new URL(targetInput, window.location.origin).hostname.toLowerCase();
          }
          if (targetInput instanceof URL) {
            return targetInput.hostname.toLowerCase();
          }
          return new URL(targetInput.url, window.location.origin).hostname.toLowerCase();
        } catch {
          return window.location.hostname.toLowerCase();
        }
      })();
      const isCloudRunPreviewHost = targetHost.endsWith('.run.app');

      // On Cloud Run / AI Studio preview hosts (*.run.app), Google's edge proxy intercepts
      // non-IAM JWTs inside the standard `Authorization` header with a raw 403 Forbidden before
      // the request reaches our Express server. Transport the token in `X-SC-Auth-Token` instead.
      let effectiveInput: RequestInfo | URL = targetInput;
      let effectiveInit: RequestInit | undefined = init;
      if (isCloudRunPreviewHost) {
        const mergedHeaders = new Headers(
          input instanceof Request ? input.headers : undefined
        );
        if (init?.headers) {
          new Headers(init.headers).forEach((val, key) => {
            mergedHeaders.set(key, val);
          });
        }
        const authVal = mergedHeaders.get('authorization');
        if (authVal && authVal.trim()) {
          const cleanToken = authVal.trim().toLowerCase().startsWith('bearer ')
            ? authVal.trim().slice(7).trim()
            : authVal.trim();
          if (cleanToken) {
            mergedHeaders.set('X-SC-Auth-Token', cleanToken);
          }
          mergedHeaders.delete('authorization');
          if (effectiveInput instanceof Request) {
            effectiveInput = new Request(effectiveInput, { headers: mergedHeaders });
            if (effectiveInit) {
              const { headers: _dropped, ...restInit } = effectiveInit;
              effectiveInit = restInit;
            }
          } else {
            effectiveInit = { ...(effectiveInit || {}), headers: mergedHeaders };
          }
        }
      }

      const method = String(
        effectiveInit?.method || (effectiveInput instanceof Request ? effectiveInput.method : 'GET')
      ).toUpperCase();
      const isIdempotentAiCoachPost =
        method === 'POST' &&
        (rawUrl.startsWith('/api/gemini/study-tutor') || rawUrl.startsWith('/api/ai/study-coach'));
      const canRetryTransient =
        (typeof navigator === 'undefined' || navigator.onLine !== false) &&
        (isRelativeApi || isRemoteConfiguredApi) &&
        !rawUrl.includes('prewarm=1') &&
        (method === 'GET' || method === 'HEAD' || isIdempotentAiCoachPost);
      const retryDelaysMs =
        shouldRouteApiToRemoteOrigin || isIdempotentAiCoachPost
          ? [2500, 4500, 6500, 8500, 10000]
          : [2000, 3500, 5500, 7500];
      const healthUrl = shouldRouteApiToRemoteOrigin
        ? `${REMOTE_API_ORIGIN}/api/health?wake=1`
        : '/api/health?wake=1';

      let markedSlow = false;
      let slowTimer: number | null = null;
      const markSlowNow = () => {
        if (markedSlow) return;
        if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
        markedSlow = true;
        activeSlowCloudRequests += 1;
        notifyCloudWakeState();
      };

      if (!rawUrl.includes('prewarm=1')) {
        slowTimer = window.setTimeout(markSlowNow, 2200);
      }

      try {
        const maxAttempts = canRetryTransient ? retryDelaysMs.length + 1 : 1;
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
          try {
            const response = await nativeFetch(effectiveInput, effectiveInit);
            const isGatewayColdStart =
              response.status === 502 || response.status === 503 || response.status === 504;
            if (canRetryTransient && isGatewayColdStart && attempt < maxAttempts - 1) {
              markSlowNow();
              const okToContinue = await waitWithSignal(retryDelaysMs[attempt], effectiveInit?.signal);
              if (!okToContinue) return response;
              await probeHealthReady(healthUrl, 4500);
              continue;
            }
            return response;
          } catch (err) {
            const isAbort = (err as any)?.name === 'AbortError' || effectiveInit?.signal?.aborted;
            if (canRetryTransient && !isAbort && attempt < maxAttempts - 1) {
              markSlowNow();
              const okToContinue = await waitWithSignal(retryDelaysMs[attempt], effectiveInit?.signal);
              if (!okToContinue) throw err;
              await probeHealthReady(healthUrl, 4500);
              continue;
            }
            throw err;
          }
        }
        return await nativeFetch(effectiveInput, effectiveInit);
      } finally {
        if (slowTimer !== null) {
          window.clearTimeout(slowTimer);
        }
        if (markedSlow) {
          activeSlowCloudRequests = Math.max(0, activeSlowCloudRequests - 1);
          notifyCloudWakeState();
        }
      }
    })();
  };

  try {
    const desc = Object.getOwnPropertyDescriptor(window, 'fetch');
    if (!desc || desc.configurable) {
      Object.defineProperty(window, 'fetch', {
        value: wrappedFetch,
        writable: true,
        configurable: true,
        enumerable: desc?.enumerable ?? true,
      });
    } else if (desc.writable) {
      window.fetch = wrappedFetch;
    }
  } catch {
    try {
      (window as any).fetch = wrappedFetch;
    } catch {
      // Ignore if environment locks window.fetch with non-configurable getter
    }
  }

  // Silently wake external Render backend in the background as soon as Netlify/APK shell mounts online
  if (
    shouldRouteApiToRemoteOrigin &&
    !REMOTE_API_ORIGIN.includes('ais-pre-') &&
    typeof navigator !== 'undefined' &&
    navigator.onLine !== false
  ) {
    nativeFetch(`${REMOTE_API_ORIGIN}/api/health?prewarm=1`, { cache: 'no-store' }).catch(() => {});
  }
}

initPwaAutoUpdateLifecycle(isBundledAndroidApk);

createRoot(document.getElementById('root')!).render(<App />);
