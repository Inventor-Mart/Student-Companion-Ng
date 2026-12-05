import type { Request } from 'express';
import firebaseConfig from './firebase-applet-config.json';

const PROJECT_ID = String((firebaseConfig as any).projectId || '').trim();
const DATABASE_ID = String((firebaseConfig as any).firestoreDatabaseId || '(default)').trim();
const API_KEY = String((firebaseConfig as any).apiKey || '').trim();

const DOCUMENTS_BASE_URL = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
  PROJECT_ID
)}/databases/${encodeURIComponent(DATABASE_ID)}/documents`;

const DEFAULT_TIMEOUT_MS = 6000;

/**
 * Extract an app authentication token (Firebase ID token, Super Admin HMAC token, or User Session token)
 * from either `X-SC-Auth-Token` (used on Cloud Run / AI Studio preview hosts to avoid edge IAM 403 interception)
 * or standard `Authorization: Bearer <token>` headers.
 */
export function extractRequestAuthToken(reqOrToken?: Request | string | null): string | null {
  if (!reqOrToken) return null;
  let raw = '';
  if (typeof reqOrToken === 'string') {
    raw = reqOrToken.trim();
    if (raw.toLowerCase().startsWith('bearer ')) {
      raw = raw.slice(7).trim();
    }
  } else {
    const customRaw = reqOrToken.headers?.['x-sc-auth-token'];
    const customHeader = Array.isArray(customRaw)
      ? String(customRaw[0] || '').trim()
      : String(customRaw || '').trim();
    if (customHeader) {
      raw = customHeader.toLowerCase().startsWith('bearer ')
        ? customHeader.slice(7).trim()
        : customHeader;
    } else {
      const authHeader = String(reqOrToken.headers?.authorization || '').trim();
      if (authHeader.toLowerCase().startsWith('bearer ')) {
        raw = authHeader.slice(7).trim();
      }
    }
  }
  return raw || null;
}

/**
 * Extract a Firebase JWT Bearer token from an Express request or header string.
 * Returns null if absent or not a 3-part JWT (so non-Firebase custom tokens are never sent to Google REST).
 */
export function extractFirebaseBearerToken(reqOrToken?: Request | string | null): string | null {
  const raw = extractRequestAuthToken(reqOrToken);
  if (!raw) return null;
  const parts = raw.split('.');
  if (parts.length !== 3 || parts.some((p) => p.length < 8 || !/^[A-Za-z0-9_-]+$/.test(p))) {
    return null;
  }
  return raw;
}

function buildHeaders(idToken?: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const cleanToken = extractFirebaseBearerToken(idToken);
  if (cleanToken) {
    headers.Authorization = `Bearer ${cleanToken}`;
  }
  return headers;
}

export function jsToFirestoreValue(val: unknown): Record<string, any> | undefined {
  if (val === undefined) return undefined;
  if (val === null) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    if (!Number.isFinite(val)) return { nullValue: null };
    if (Number.isInteger(val) && Math.abs(val) <= Number.MAX_SAFE_INTEGER) {
      return { integerValue: String(val) };
    }
    return { doubleValue: val };
  }
  if (typeof val === 'string') return { stringValue: val };
  if (val instanceof Date) return { timestampValue: val.toISOString() };
  if (Array.isArray(val)) {
    const values: Record<string, any>[] = [];
    for (const item of val) {
      const encoded = jsToFirestoreValue(item);
      if (encoded !== undefined) values.push(encoded);
    }
    return { arrayValue: { values } };
  }
  if (typeof val === 'object') {
    const fields: Record<string, any> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      const encoded = jsToFirestoreValue(v);
      if (encoded !== undefined) {
        fields[k] = encoded;
      }
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

export function jsObjectToFirestoreFields(data: Record<string, any>): Record<string, any> {
  const fields: Record<string, any> = {};
  for (const [k, v] of Object.entries(data || {})) {
    const encoded = jsToFirestoreValue(v);
    if (encoded !== undefined) {
      fields[k] = encoded;
    }
  }
  return fields;
}

export function firestoreValueToJs(fv: any): any {
  if (!fv || typeof fv !== 'object') return null;
  if ('nullValue' in fv) return null;
  if ('booleanValue' in fv) return Boolean(fv.booleanValue);
  if ('integerValue' in fv) return Number(fv.integerValue);
  if ('doubleValue' in fv) return Number(fv.doubleValue);
  if ('stringValue' in fv) return String(fv.stringValue);
  if ('timestampValue' in fv) return String(fv.timestampValue);
  if ('bytesValue' in fv) return String(fv.bytesValue);
  if ('referenceValue' in fv) return String(fv.referenceValue);
  if ('arrayValue' in fv) {
    const vals = Array.isArray(fv.arrayValue?.values) ? fv.arrayValue.values : [];
    return vals.map(firestoreValueToJs);
  }
  if ('mapValue' in fv) {
    const fields = fv.mapValue?.fields || {};
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = firestoreValueToJs(v);
    }
    return out;
  }
  return null;
}

export function firestoreDocToJs<T = Record<string, any>>(docObj: any): (T & { _docId: string }) | null {
  if (!docObj || typeof docObj !== 'object' || !docObj.fields) return null;
  const out: Record<string, any> = {};
  for (const [k, v] of Object.entries(docObj.fields)) {
    out[k] = firestoreValueToJs(v);
  }
  const nameStr = String(docObj.name || '');
  const segments = nameStr.split('/');
  const docId = segments[segments.length - 1] || '';
  return { ...(out as T), _docId: docId };
}

function encodeDocPath(collectionPath: string, docId?: string): string {
  const cleanCol = collectionPath
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean)
    .map(encodeURIComponent)
    .join('/');
  if (!docId) return `${DOCUMENTS_BASE_URL}/${cleanCol}`;
  return `${DOCUMENTS_BASE_URL}/${cleanCol}/${encodeURIComponent(docId)}`;
}

/**
 * Fetch a single Firestore document via authenticated REST API.
 * Returns null if not found, unauthorized, or unreachable.
 */
export async function fsRestGetDoc<T = Record<string, any>>(
  collectionPath: string,
  docId: string,
  idToken?: string | null
): Promise<T | null> {
  if (!PROJECT_ID || !API_KEY || !docId) return null;
  try {
    const url = `${encodeDocPath(collectionPath, docId)}?key=${encodeURIComponent(API_KEY)}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: buildHeaders(idToken),
      signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const raw = await res.json();
    const parsed = firestoreDocToJs<T>(raw);
    if (!parsed) return null;
    const { _docId: _ignored, ...rest } = parsed as any;
    return rest as T;
  } catch {
    return null;
  }
}

/**
 * Create or overwrite (or merge) a single Firestore document via authenticated REST API.
 * Evaluates full firestore.rules using the forwarded user/admin Firebase ID token.
 */
export async function fsRestSetDoc(
  collectionPath: string,
  docId: string,
  data: Record<string, any>,
  idToken?: string | null,
  options?: { merge?: boolean }
): Promise<boolean> {
  if (!PROJECT_ID || !API_KEY || !docId) return false;
  try {
    const fields = jsObjectToFirestoreFields(data);
    const params = new URLSearchParams({ key: API_KEY });
    if (options?.merge) {
      for (const fieldPath of Object.keys(fields)) {
        params.append('updateMask.fieldPaths', fieldPath);
      }
    }
    const url = `${encodeDocPath(collectionPath, docId)}?${params.toString()}`;
    const res = await fetch(url, {
      method: 'PATCH',
      headers: buildHeaders(idToken),
      body: JSON.stringify({ fields }),
      signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Delete a single Firestore document via authenticated REST API.
 */
export async function fsRestDeleteDoc(
  collectionPath: string,
  docId: string,
  idToken?: string | null
): Promise<boolean> {
  if (!PROJECT_ID || !API_KEY || !docId) return false;
  try {
    const url = `${encodeDocPath(collectionPath, docId)}?key=${encodeURIComponent(API_KEY)}`;
    const res = await fetch(url, {
      method: 'DELETE',
      headers: buildHeaders(idToken),
      signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
    });
    return res.ok || res.status === 404;
  } catch {
    return false;
  }
}

/**
 * List documents from a Firestore collection via authenticated REST API.
 */
export async function fsRestListDocs<T = Record<string, any>>(
  collectionPath: string,
  idToken?: string | null,
  maxDocs = 300
): Promise<Array<T & { _docId: string }>> {
  if (!PROJECT_ID || !API_KEY) return [];
  const results: Array<T & { _docId: string }> = [];
  let pageToken: string | null = null;

  try {
    while (results.length < maxDocs) {
      const pageSize = Math.min(100, maxDocs - results.length);
      const params = new URLSearchParams({
        key: API_KEY,
        pageSize: String(pageSize),
      });
      if (pageToken) params.set('pageToken', pageToken);

      const url = `${encodeDocPath(collectionPath)}?${params.toString()}`;
      const res = await fetch(url, {
        method: 'GET',
        headers: buildHeaders(idToken),
        signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
      });
      if (!res.ok) break;
      const json: any = await res.json();
      const docs = Array.isArray(json?.documents) ? json.documents : [];
      for (const d of docs) {
        const parsed = firestoreDocToJs<T>(d);
        if (parsed) results.push(parsed);
      }
      pageToken = typeof json?.nextPageToken === 'string' && json.nextPageToken ? json.nextPageToken : null;
      if (!pageToken || docs.length === 0) break;
    }
  } catch {
    // Return partial or empty cleanly
  }

  return results;
}

/**
 * Run a single-equality structured query on a top-level Firestore collection via REST API.
 */
export async function fsRestQueryEqual<T = Record<string, any>>(
  collectionId: string,
  fieldPath: string,
  value: unknown,
  idToken?: string | null,
  limitCount = 50
): Promise<Array<T & { _docId: string }>> {
  if (!PROJECT_ID || !API_KEY) return [];
  const encodedVal = jsToFirestoreValue(value);
  if (!encodedVal) return [];

  try {
    const url = `${DOCUMENTS_BASE_URL}:runQuery?key=${encodeURIComponent(API_KEY)}`;
    const body = {
      structuredQuery: {
        from: [{ collectionId }],
        where: {
          fieldFilter: {
            field: { fieldPath },
            op: 'EQUAL',
            value: encodedVal,
          },
        },
        limit: limitCount,
      },
    };
    const res = await fetch(url, {
      method: 'POST',
      headers: buildHeaders(idToken),
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
    });
    if (!res.ok) return [];
    const rows: any = await res.json();
    if (!Array.isArray(rows)) return [];
    const out: Array<T & { _docId: string }> = [];
    for (const row of rows) {
      if (row?.document) {
        const parsed = firestoreDocToJs<T>(row.document);
        if (parsed) out.push(parsed);
      }
    }
    return out;
  } catch {
    return [];
  }
}
