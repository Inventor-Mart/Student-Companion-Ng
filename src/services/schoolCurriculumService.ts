import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { SchoolCurriculumSettings, SchoolCurriculumTrack } from '../types';

export const SCHOOL_CURRICULUM_SETTINGS_COLLECTION = 'school_curriculum_settings';
const CACHE_KEY_PREFIX = 'sc_school_curriculum_v1_';

export function normalizeSchoolCode(code?: string | null): string {
  return String(code || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, '')
    .slice(0, 40);
}

export function getDefaultSchoolCurriculumSettings(
  schoolCode: string,
  adminId = ''
): SchoolCurriculumSettings {
  return {
    schoolCode: normalizeSchoolCode(schoolCode),
    adminId: adminId || 'local_admin',
    curriculumTrack: 'both',
    enabledOptionalSubjects: [],
    hiddenSubjects: [],
    updatedAt: new Date().toISOString()
  };
}

export function readCachedSchoolCurriculumSettings(
  schoolCode?: string | null
): SchoolCurriculumSettings | null {
  const normalized = normalizeSchoolCode(schoolCode);
  if (!normalized || typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`${CACHE_KEY_PREFIX}${normalized}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      schoolCode: normalizeSchoolCode(parsed.schoolCode || normalized),
      adminId: String(parsed.adminId || ''),
      curriculumTrack:
        parsed.curriculumTrack === 'nerdc_2025' || parsed.curriculumTrack === 'legacy'
          ? parsed.curriculumTrack
          : 'both',
      enabledOptionalSubjects: Array.isArray(parsed.enabledOptionalSubjects)
        ? parsed.enabledOptionalSubjects.map(String).slice(0, 20)
        : [],
      hiddenSubjects: Array.isArray(parsed.hiddenSubjects)
        ? parsed.hiddenSubjects.map(String).slice(0, 30)
        : [],
      updatedAt: String(parsed.updatedAt || new Date().toISOString())
    };
  } catch {
    return null;
  }
}

export function writeCachedSchoolCurriculumSettings(settings: SchoolCurriculumSettings): void {
  const normalized = normalizeSchoolCode(settings.schoolCode);
  if (!normalized || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${CACHE_KEY_PREFIX}${normalized}`, JSON.stringify(settings));
  } catch {
    // Ignore localStorage quota restrictions
  }
}

export async function fetchSchoolCurriculumSettings(
  schoolCode?: string | null
): Promise<SchoolCurriculumSettings | null> {
  const normalized = normalizeSchoolCode(schoolCode);
  if (!normalized || normalized.length < 4) return null;

  const cached = readCachedSchoolCurriculumSettings(normalized);
  const currentUid = auth.currentUser?.uid;
  if (!currentUid || (typeof navigator !== 'undefined' && !navigator.onLine)) {
    return cached;
  }

  const path = `${SCHOOL_CURRICULUM_SETTINGS_COLLECTION}/${normalized}`;
  try {
    const snap = await getDoc(doc(db, SCHOOL_CURRICULUM_SETTINGS_COLLECTION, normalized));
    if (!snap.exists()) {
      return cached;
    }
    const data = snap.data() as Partial<SchoolCurriculumSettings>;
    const resolved: SchoolCurriculumSettings = {
      schoolCode: normalized,
      adminId: String(data.adminId || ''),
      curriculumTrack:
        data.curriculumTrack === 'nerdc_2025' || data.curriculumTrack === 'legacy'
          ? data.curriculumTrack
          : 'both',
      enabledOptionalSubjects: Array.isArray(data.enabledOptionalSubjects)
        ? data.enabledOptionalSubjects.map(String).slice(0, 20)
        : [],
      hiddenSubjects: Array.isArray(data.hiddenSubjects)
        ? data.hiddenSubjects.map(String).slice(0, 30)
        : [],
      updatedAt: String(data.updatedAt || new Date().toISOString())
    };
    writeCachedSchoolCurriculumSettings(resolved);
    return resolved;
  } catch (err: any) {
    const msg = String(err?.message || '').toLowerCase();
    if (msg.includes('permission') || msg.includes('insufficient')) {
      handleFirestoreError(err, OperationType.GET, path);
    }
    return cached;
  }
}

export function subscribeSchoolCurriculumSettings(
  schoolCode: string | null | undefined,
  onUpdate: (settings: SchoolCurriculumSettings | null) => void
): () => void {
  const normalized = normalizeSchoolCode(schoolCode);
  if (!normalized || normalized.length < 4) {
    onUpdate(null);
    return () => {};
  }

  const cached = readCachedSchoolCurriculumSettings(normalized);
  if (cached) {
    onUpdate(cached);
  }

  const currentUid = auth.currentUser?.uid;
  if (!currentUid) {
    return () => {};
  }

  const path = `${SCHOOL_CURRICULUM_SETTINGS_COLLECTION}/${normalized}`;
  const unsubscribe = onSnapshot(
    doc(db, SCHOOL_CURRICULUM_SETTINGS_COLLECTION, normalized),
    snap => {
      if (!snap.exists()) {
        onUpdate(readCachedSchoolCurriculumSettings(normalized));
        return;
      }
      const data = snap.data() as Partial<SchoolCurriculumSettings>;
      const resolved: SchoolCurriculumSettings = {
        schoolCode: normalized,
        adminId: String(data.adminId || ''),
        curriculumTrack:
          data.curriculumTrack === 'nerdc_2025' || data.curriculumTrack === 'legacy'
            ? data.curriculumTrack
            : 'both',
        enabledOptionalSubjects: Array.isArray(data.enabledOptionalSubjects)
          ? data.enabledOptionalSubjects.map(String).slice(0, 20)
          : [],
        hiddenSubjects: Array.isArray(data.hiddenSubjects)
          ? data.hiddenSubjects.map(String).slice(0, 30)
          : [],
        updatedAt: String(data.updatedAt || new Date().toISOString())
      };
      writeCachedSchoolCurriculumSettings(resolved);
      onUpdate(resolved);
    },
    err => {
      const msg = String(err?.message || '').toLowerCase();
      if (msg.includes('permission') || msg.includes('insufficient')) {
        handleFirestoreError(err, OperationType.GET, path);
      }
    }
  );

  return unsubscribe;
}

export async function saveSchoolCurriculumSettings(params: {
  schoolCode: string;
  adminId?: string;
  curriculumTrack: SchoolCurriculumTrack;
  enabledOptionalSubjects: string[];
  hiddenSubjects: string[];
}): Promise<{ settings: SchoolCurriculumSettings; syncedToCloud: boolean; error?: string }> {
  const normalizedCode = normalizeSchoolCode(params.schoolCode);
  if (!normalizedCode || normalizedCode.length < 4) {
    throw new Error('A valid School Code is required to save curriculum settings.');
  }

  const currentUid = auth.currentUser?.uid || params.adminId || 'local_admin';
  const sanitized: SchoolCurriculumSettings = {
    schoolCode: normalizedCode,
    adminId: String(params.adminId || currentUid).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128) || 'local_admin',
    curriculumTrack: params.curriculumTrack,
    enabledOptionalSubjects: Array.from(
      new Set(params.enabledOptionalSubjects.map(s => String(s).trim()).filter(Boolean))
    ).slice(0, 20),
    hiddenSubjects: Array.from(
      new Set(params.hiddenSubjects.map(s => String(s).trim()).filter(Boolean))
    ).slice(0, 30),
    updatedAt: new Date().toISOString()
  };

  writeCachedSchoolCurriculumSettings(sanitized);

  const firebaseUser = auth.currentUser;
  if (!firebaseUser || (typeof navigator !== 'undefined' && !navigator.onLine)) {
    return { settings: sanitized, syncedToCloud: false };
  }

  const path = `${SCHOOL_CURRICULUM_SETTINGS_COLLECTION}/${normalizedCode}`;
  try {
    await setDoc(doc(db, SCHOOL_CURRICULUM_SETTINGS_COLLECTION, normalizedCode), sanitized, {
      merge: true
    });
    return { settings: sanitized, syncedToCloud: true };
  } catch (err: any) {
    const msg = String(err?.message || '').toLowerCase();
    if (msg.includes('permission') || msg.includes('insufficient')) {
      try {
        handleFirestoreError(err, OperationType.WRITE, path);
      } catch (wrapped: any) {
        return {
          settings: sanitized,
          syncedToCloud: false,
          error: 'Saved on this device. Verify your Firebase account owns this School Code to sync across students.'
        };
      }
    }
    return {
      settings: sanitized,
      syncedToCloud: false,
      error: err?.message || 'Saved locally while offline.'
    };
  }
}
