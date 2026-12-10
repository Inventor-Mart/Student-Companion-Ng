import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Download,
  Share,
  PlusSquare,
  ExternalLink,
  Copy,
  Check,
  X,
  Smartphone,
  Info,
  AlertTriangle,
  ChevronDown,
  RefreshCw,
  Globe,
  ShieldCheck
} from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { useBackHandler } from '../../lib/backNavigation';
import {
  fetchLatestGitHubApkRelease,
  getApkDownloadHref,
  getCachedLatestApkRelease,
  GitHubApkReleaseInfo,
  isBundledAndroidApkShell
} from '../../services/otaService';

interface PWAInstallButtonProps {
  compact?: boolean;
  variant?: 'header' | 'compact' | 'landing' | 'drawer';
  onInstalled?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  compact = false,
  variant,
  onInstalled
}) => {
  const { isInstallable, isInstalled, isIOS, isEmbedded, standaloneUrl, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [showRecoveryGuide, setShowRecoveryGuide] = useState(false);
  const [copied, setCopied] = useState(false);
  const [apkInfo, setApkInfo] = useState<GitHubApkReleaseInfo | null>(() =>
    getCachedLatestApkRelease()
  );
  const [loadingApk, setLoadingApk] = useState(false);

  const isRunningApk = isBundledAndroidApkShell();

  useBackHandler(showGuideModal, () => setShowGuideModal(false), 'pwa-ios-guide');
  useBackHandler(showRecoveryGuide, () => setShowRecoveryGuide(false), 'pwa-recovery-guide');

  const resolvedVariant = variant || (compact ? 'compact' : 'header');

  useEffect(() => {
    if (!showGuideModal) return;
    let cancelled = false;
    setLoadingApk(true);
    fetchLatestGitHubApkRelease()
      .then((latest) => {
        if (!cancelled) setApkInfo(latest);
      })
      .finally(() => {
        if (!cancelled) setLoadingApk(false);
      });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowGuideModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelled = true;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showGuideModal]);

  // Inside standalone PWA or installed Android APK, keep header clean;
  // drawer mode still stays available via the Android APK card in InAppControlsDrawer.
  if (isInstalled || isRunningApk) {
    return null;
  }

  const apkDownloadHref = getApkDownloadHref(apkInfo);
  const apkSizeMb =
    apkInfo?.apkSizeBytes && apkInfo.apkSizeBytes > 0
      ? `${(apkInfo.apkSizeBytes / (1024 * 1024)).toFixed(1)} MB`
      : null;

  const handleOpenInstallSheet = () => {
    setShowGuideModal(true);
  };

  const handleTriggerPwaInstall = async () => {
    if (!isInstallable) return;
    const outcome = await install();
    if (outcome === 'accepted') {
      setShowGuideModal(false);
      onInstalled?.();
    }
  };

  const handleRefreshApk = async () => {
    if (loadingApk) return;
    setLoadingApk(true);
    try {
      const latest = await fetchLatestGitHubApkRelease(true);
      setApkInfo(latest);
    } finally {
      setLoadingApk(false);
    }
  };

  const handleCopyUrl = async () => {
    if (!standaloneUrl) return;
    let didCopy = false;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(standaloneUrl);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy && typeof document !== 'undefined') {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = standaloneUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.style.pointerEvents = 'none';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const guideModal =
    showGuideModal && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sc-pwa-install-title"
            onClick={() => setShowGuideModal(false)}
          >
            <div
              className="my-auto w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-[#0B1526] border border-[#1E304F] p-5 shadow-2xl text-slate-100 space-y-4 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="absolute top-3.5 right-3.5 text-slate-400 hover:text-white min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-slate-900 border border-[#1E304F] transition-colors cursor-pointer"
                aria-label="Close install options"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 pr-12">
                <img
                  src="/pwa-192x192.png"
                  alt="Student Companion app icon"
                  className="w-12 h-12 rounded-2xl border border-[#1E304F] shrink-0 object-cover"
                />
                <div className="min-w-0">
                  <h3 id="sc-pwa-install-title" className="text-base font-bold text-white tracking-tight">
                    Get Student Companion
                  </h3>
                  <p className="text-xs text-slate-400">
                    Choose Full Android APK or Web App (PWA)
                  </p>
                </div>
              </div>

              {/* OPTION 1: Full Offline Android APK */}
              {!isIOS && (
                <div className="rounded-2xl bg-gradient-to-br from-emerald-950/60 via-[#101C34] to-[#0E182D] border border-[#84E000]/45 p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-[#84E000]/15 border border-[#84E000]/40 text-[#84E000] flex items-center justify-center shrink-0">
                        <Smartphone className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-white flex items-center gap-1.5">
                          <span>Full Android App (APK)</span>
                          <span className="text-[10px] font-bold text-[#84E000]">Offline</span>
                        </div>
                        <p className="text-[11px] text-slate-300 tabular-nums truncate">
                          {apkInfo?.apkReady
                            ? `v${apkInfo.versionName || '2.4.0'}${apkSizeMb ? ` · ${apkSizeMb}` : ''} · Android 6.0+`
                            : loadingApk
                            ? 'Checking latest APK release...'
                            : apkInfo?.latestRunStatus === 'in_progress' || apkInfo?.latestRunStatus === 'queued'
                            ? 'New APK build compiling right now...'
                            : 'Standalone offline installer for Android'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleRefreshApk()}
                      disabled={loadingApk}
                      className="min-w-[36px] min-h-[36px] rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-[#1E304F] text-slate-300 flex items-center justify-center cursor-pointer shrink-0"
                      title="Check latest APK version"
                      aria-label="Check latest APK version"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${loadingApk ? 'animate-spin text-[#84E000]' : ''}`} />
                    </button>
                  </div>

                  {apkDownloadHref ? (
                    <a
                      href={apkDownloadHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={apkInfo?.apkFileName || 'StudentCompanion-offline-android6plus.apk'}
                      className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#84E000] hover:bg-[#75c900] text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap shadow-sm"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>
                        Download Full APK{apkInfo?.versionName ? ` (v${apkInfo.versionName})` : ''}
                      </span>
                    </a>
                  ) : apkInfo?.releasesPageUrl ? (
                    <a
                      href={apkInfo.releasesPageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-[#84E000] border border-[#84E000]/40 font-bold text-xs flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <ExternalLink className="w-4 h-4 shrink-0" />
                      <span>Open APK Releases Page</span>
                    </a>
                  ) : (
                    <div className="rounded-xl bg-slate-950/60 border border-slate-800 px-3 py-2 text-[11px] text-slate-300">
                      The latest `.apk` release is still preparing. Tap refresh in a minute or install the Web App below.
                    </div>
                  )}

                  <div className="flex items-start gap-2 text-[11px] text-slate-300 leading-relaxed">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#84E000] shrink-0 mt-0.5" />
                    <span>
                      Open the downloaded <strong className="text-white">.apk</strong> file and tap <strong className="text-white">Install</strong> (allow unknown apps once if Android asks). Future updates install straight over this app without losing notes.
                    </span>
                  </div>
                </div>
              )}

              {/* OPTION 2: Instant Web App (PWA) */}
              <div className="rounded-2xl bg-[#101C34] border border-[#1E304F] p-4 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-300 flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-extrabold text-white">
                      {isIOS ? 'Install on iPhone / iPad' : 'Web App (PWA Shortcut)'}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      Lightweight browser install · Instant auto-updates
                    </p>
                  </div>
                </div>

                {isInstallable && (
                  <button
                    type="button"
                    onClick={() => void handleTriggerPwaInstall()}
                    className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>Install Web App Now</span>
                  </button>
                )}

                {isEmbedded && standaloneUrl && (
                  <div className="flex items-center gap-2">
                    <a
                      href={standaloneUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[44px] py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      <span>Open in Browser</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => void handleCopyUrl()}
                      className="min-h-[44px] py-2.5 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-[#1E304F] text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      title="Copy app link"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#84E000]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {isIOS ? (
                  <ol className="space-y-2 text-xs text-slate-300 leading-relaxed pt-1">
                    <li className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-[#84E000]">1.</span>
                      <span>
                        Tap <Share className="inline w-3.5 h-3.5 text-[#84E000] mx-0.5 align-text-bottom" /> <strong>Share</strong> in Safari
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-[#84E000]">2.</span>
                      <span>
                        Tap <PlusSquare className="inline w-3.5 h-3.5 text-[#FF5B00] mx-0.5 align-text-bottom" /> <strong>Add to Home Screen</strong>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-[#84E000]">3.</span>
                      <span>Tap <strong>Add</strong></span>
                    </li>
                  </ol>
                ) : !isInstallable && !isEmbedded ? (
                  <div className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                    <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>
                      Tap the install icon in your Chrome address bar or choose <strong>Install app</strong> / <strong>Add to Home screen</strong> in your Chrome menu.
                    </span>
                  </div>
                ) : null}
              </div>

              {!isIOS && (
                <div className="rounded-xl bg-[#101C34] border border-[#1E304F] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setShowRecoveryGuide((prev) => !prev)}
                    className="w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between gap-2 text-left text-xs font-semibold text-amber-300 hover:bg-slate-900/60 transition-colors cursor-pointer"
                    aria-expanded={showRecoveryGuide}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" />
                      <span className="truncate">Installed PWA icon keeps stopping on tap?</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        showRecoveryGuide ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {showRecoveryGuide && (
                    <ol className="px-4 pb-4 pt-1 space-y-2 text-xs text-slate-300 leading-relaxed border-t border-[#1E304F]">
                      <li className="flex items-start gap-2 pt-2">
                        <span className="font-mono text-[11px] font-bold text-[#84E000]">1.</span>
                        <span>
                          Long-press the old <strong>StudentComp</strong> home icon, tap <strong>App info</strong>, and tap <strong>Uninstall</strong> to remove the stale shortcut.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#84E000]">2.</span>
                        <span>
                          For the most reliable Android experience, tap <strong>Download Full APK</strong> above — it installs a real standalone app that works offline without Chrome&apos;s shortcut wrapper.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#84E000]">3.</span>
                        <span>
                          If you prefer the Web App (PWA), update <strong>Google Chrome</strong> and <strong>Android System WebView</strong> in Play Store, then tap <strong>Install Web App Now</strong> again.
                        </span>
                      </li>
                    </ol>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>,
          document.body
        )
      : null;

  if (resolvedVariant === 'drawer') {
    return (
      <>
        <button
          type="button"
          onClick={handleOpenInstallSheet}
          className="w-full flex items-center justify-between p-3 min-h-[48px] rounded-xl border border-emerald-700/60 bg-[#101C31] hover:bg-[#162846] text-slate-100 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#84E000]/15 text-[#84E000] flex items-center justify-center shrink-0">
              <Download className="w-4 h-4" />
            </div>
            <div className="text-left min-w-0">
              <span className="font-semibold block text-white truncate">
                {isIOS ? 'Install on iPhone / iPad' : 'Install Web App or APK'}
              </span>
              <span className="text-[11px] text-slate-400 block truncate">
                {isInstallable
                  ? 'PWA shortcut or full Android APK download'
                  : 'Launch standalone without internet'}
              </span>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-[#84E000] text-slate-950 font-bold text-[11px] whitespace-nowrap shrink-0">
            Get App
          </span>
        </button>
        {guideModal}
      </>
    );
  }

  if (resolvedVariant === 'landing') {
    return (
      <>
        <button
          type="button"
          onClick={handleOpenInstallSheet}
          className="min-h-[44px] px-3 sm:px-3.5 py-2 rounded-xl bg-[#162746] hover:bg-[#1E335A] active:scale-95 border border-[#84E000]/60 text-[#84E000] font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0"
          aria-label="Install Student Companion or download Android APK"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span className="sm:hidden">Get App</span>
          <span className="hidden sm:inline">Install / APK</span>
        </button>
        {guideModal}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={handleOpenInstallSheet}
        className={`flex items-center gap-1.5 rounded-lg bg-[#84E000] hover:bg-[#75c900] active:scale-95 text-slate-950 font-black transition-all cursor-pointer shadow-sm whitespace-nowrap shrink-0 ${
          resolvedVariant === 'compact'
            ? 'px-2.5 min-h-[38px] text-[11px]'
            : 'px-3 py-1.5 min-h-[44px] text-xs'
        }`}
        title="Install Web App (PWA) or download full Android APK"
        aria-label="Install Student Companion App or Download APK"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span className={resolvedVariant === 'compact' ? 'hidden' : 'hidden sm:inline'}>Install App</span>
        <span className={resolvedVariant === 'compact' ? 'inline' : 'inline sm:hidden'}>Install</span>
      </button>
      {guideModal}
    </>
  );
};
