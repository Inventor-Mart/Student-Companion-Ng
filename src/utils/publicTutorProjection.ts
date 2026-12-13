import type { RegisteredUserProfile, TimetableSlot, Tutor } from '../types';
import { assignTutorAppropriateZone } from './beninZoneMatcher';
import { normalizeZoneId } from './zonePricing';
import { formatPrimaryDegreeSummary, formatTutorLocation } from './nigerianSubjects';

export interface PublicTutorListing {
  id: string;
  name: string;
  tagline?: string;
  subjects: string[];
  rating?: number;
  reviewCount?: number;
  hourlyRateNaira: number;
  location: string;
  state: string;
  isNinVerified: boolean;
  education: string;
  avatarUrl?: string;
  bio?: string;
  availableDays?: string[];
  lat?: number;
  lng?: number;
  experienceYears?: number;
  degrees?: string[];
  certifications?: string[];
  examSpecializations?: string[];
  curriculumHighlights?: string[];
  totalLessonsDelivered?: number;
  completionRate?: number;
  timetable?: TimetableSlot[];
  gender?: 'Male' | 'Female' | 'Other';
  zoneId?: string;
  zoneTier?: 'COMMUNITY_ZONE' | 'STANDARD_URBAN';
  zoneName?: string;
  corridor?: string;
  supportsKGPrimary?: boolean;
  foundationResetApproved?: boolean;
  foundationSubjects?: ('reading' | 'maths')[];
  foundationLevels?: ('nursery_primary' | 'jss' | 'ss')[];
  status: 'active' | 'hidden';
  updatedAt: string;
}

const VALID_ID_RE = /^[a-zA-Z0-9_-]+$/;

function cleanStringList(input: unknown, maxItems: number, maxLen = 180): string[] {
  if (!Array.isArray(input)) return [];
  const out: string[] = [];
  for (const item of input) {
    const val = String(item || '').trim();
    if (!val) continue;
    out.push(val.slice(0, maxLen));
    if (out.length >= maxItems) break;
  }
  return out;
}

function sanitizePublicAvatarUrl(raw: unknown): string | undefined {
  const val = String(raw || '').trim();
  if (!val || val.length > 50000) return undefined;
  if (val.startsWith('https://') || val.startsWith('http://') || val.startsWith('data:image/')) {
    return val;
  }
  return undefined;
}

export function isEligiblePublicTutorRecord(profile: Partial<RegisteredUserProfile> | null | undefined): boolean {
  if (!profile) return false;
  if (profile.role !== 'tutor') return false;
  if (profile.accountStatus === 'deleted' || profile.accountStatus === 'suspended') return false;
  const id = String(profile.id || '').trim();
  const name = String(profile.fullName || '').trim();
  if (!id || !VALID_ID_RE.test(id) || id.length > 128) return false;
  if (!name) return false;
  return true;
}

/**
 * Projects a tutor account profile onto a strictly zero-PII PublicTutorListing
 * matching the Firestore `isValidPublicTutorListing` security blueprint.
 * Private fields (email, phone, NIN, houseNumber, streetName, street address, landmark, wallet data) are omitted.
 */
export function buildPublicTutorListing(
  profile: Partial<RegisteredUserProfile> & { id: string; fullName: string },
  options?: { completedLessonsCount?: number }
): PublicTutorListing | null {
  const cleanId = String(profile.id || '').trim();
  if (!cleanId || !VALID_ID_RE.test(cleanId) || cleanId.length > 128) {
    return null;
  }

  const td = assignTutorAppropriateZone((profile.tutorData || {}) as Record<string, any>);
  const rawSubjects =
    Array.isArray(td?.proficientSubjects) && td.proficientSubjects.length > 0
      ? td.proficientSubjects
      : [td?.subjectSpecialization || 'General Subjects'];
  const subjects = cleanStringList(rawSubjects, 25, 100);
  if (subjects.length === 0) {
    subjects.push('General Subjects');
  }

  const fallbackDegree = formatPrimaryDegreeSummary({
    highestEducation: td?.highestEducation,
    qualification: td?.qualification,
    courseOfStudy: td?.courseOfStudy,
    institution: td?.institution,
  });

  const educationRaw =
    td?.qualification && !/^other$/i.test(String(td.qualification))
      ? String(td.qualification)
      : `${td?.highestEducation || 'B.Sc.'}${td?.institution ? ` (${td.institution})` : ''}`;

  const state = String(td?.state || 'Edo').trim().slice(0, 80) || 'Edo';
  const location = formatTutorLocation(td?.city, state).slice(0, 150) || `${state}, Nigeria`;
  const hourlyRaw = Number(td?.hourlyRate ?? 3500);
  const hourlyRateNaira = Number.isFinite(hourlyRaw)
    ? Math.max(0, Math.min(1000000, Math.round(hourlyRaw)))
    : 3500;

  const degrees = cleanStringList(td?.degrees, 15, 180);
  if (degrees.length === 0 && fallbackDegree) {
    degrees.push(fallbackDegree.slice(0, 180));
  }

  const timetable: TimetableSlot[] = Array.isArray(td?.timetable)
    ? td.timetable
        .slice(0, 40)
        .filter((slot: any) => slot && typeof slot === 'object' && slot.day && (slot.time || slot.startTime))
        .map((slot: any, idx: number) => ({
          id: String(slot.id || `slot_${idx + 1}`).slice(0, 64),
          day: String(slot.day).slice(0, 30),
          time: String(slot.time || `${slot.startTime}${slot.endTime ? ` - ${slot.endTime}` : ''}`).slice(0, 40),
          period:
            slot.period === 'Morning' || slot.period === 'Afternoon' || slot.period === 'Evening'
              ? slot.period
              : ('Afternoon' as const),
          isAvailable: typeof slot.isAvailable === 'boolean' ? slot.isAvailable : true,
        }))
    : [];

  const isActive =
    profile.role === 'tutor' &&
    profile.accountStatus !== 'deleted' &&
    profile.accountStatus !== 'suspended';

  const latNum = typeof td?.lat === 'number' && Number.isFinite(td.lat) ? td.lat : 6.335;
  const lngNum = typeof td?.lng === 'number' && Number.isFinite(td.lng) ? td.lng : 5.6037;

  const listing: PublicTutorListing = {
    id: cleanId,
    name: String(profile.fullName || 'Verified Educator').trim().slice(0, 120) || 'Verified Educator',
    tagline: String(td?.tagline || `${td?.subjectSpecialization || subjects[0]} Specialist`).trim().slice(0, 160),
    subjects,
    rating: 5.0,
    reviewCount: 0,
    hourlyRateNaira,
    location,
    state,
    isNinVerified: Boolean(td?.nin || td?.verification?.isVerified),
    education: educationRaw.trim().slice(0, 200) || 'B.Sc.',
    bio: String(
      td?.bio || 'Registered Nigerian educator offering verified online whiteboard and home lessons.'
    )
      .trim()
      .slice(0, 1500),
    availableDays: ['Mondays', 'Wednesdays', 'Saturdays'],
    lat: Math.max(-90, Math.min(90, latNum)),
    lng: Math.max(-180, Math.min(180, lngNum)),
    experienceYears:
      td?.experienceYearsRange === '5+ years'
        ? 6
        : td?.experienceYearsRange === '3-5 years'
        ? 4
        : 2,
    degrees,
    certifications: cleanStringList(td?.certifications, 20, 160),
    examSpecializations: cleanStringList(td?.examSpecializations, 20, 100),
    curriculumHighlights: cleanStringList(td?.curriculumHighlights, 20, 160),
    totalLessonsDelivered: Math.max(0, Number(options?.completedLessonsCount || 0)),
    completionRate: 100,
    timetable,
    status: isActive ? 'active' : 'hidden',
    updatedAt: new Date().toISOString(),
  };

  const cleanAvatar = sanitizePublicAvatarUrl(profile.avatarUrl);
  if (cleanAvatar) {
    listing.avatarUrl = cleanAvatar;
  }
  if (td?.gender === 'Male' || td?.gender === 'Female' || td?.gender === 'Other') {
    listing.gender = td.gender;
  }
  const normZone = normalizeZoneId(td?.zoneId);
  if (normZone) {
    listing.zoneId = normZone.slice(0, 100);
  }
  if (td?.zoneTier === 'COMMUNITY_ZONE' || td?.zoneTier === 'STANDARD_URBAN') {
    listing.zoneTier = td.zoneTier;
  }
  if (typeof td?.zoneName === 'string' && td.zoneName.trim()) {
    listing.zoneName = td.zoneName.trim().slice(0, 150);
  }
  if (typeof td?.corridor === 'string' && td.corridor.trim()) {
    listing.corridor = td.corridor.trim().slice(0, 150);
  }
  if (typeof td?.supportsKGPrimary === 'boolean') {
    listing.supportsKGPrimary = td.supportsKGPrimary;
  }
  if (typeof td?.foundationResetApproved === 'boolean') {
    listing.foundationResetApproved = td.foundationResetApproved;
  }
  if (Array.isArray(td?.foundationSubjects)) {
    const validSubj = td.foundationSubjects.filter(
      (s: any): s is 'reading' | 'maths' => s === 'reading' || s === 'maths'
    );
    if (validSubj.length > 0) {
      listing.foundationSubjects = Array.from(new Set(validSubj));
    }
  }
  if (Array.isArray(td?.foundationLevels)) {
    const validLevels = td.foundationLevels.filter(
      (l: any): l is 'nursery_primary' | 'jss' | 'ss' =>
        l === 'nursery_primary' || l === 'jss' || l === 'ss'
    );
    if (validLevels.length > 0) {
      listing.foundationLevels = Array.from(new Set(validLevels)).slice(0, 3);
    }
  }

  return listing;
}

export function publicListingToTutor(raw: Partial<PublicTutorListing> & { id: string }): Tutor {
  const subjects =
    Array.isArray(raw.subjects) && raw.subjects.length > 0 ? raw.subjects : ['General Subjects'];
  return {
    id: String(raw.id),
    name: String(raw.name || 'Verified Educator'),
    tagline: String(raw.tagline || `${subjects[0]} Specialist`),
    subjects,
    rating: typeof raw.rating === 'number' ? raw.rating : 5.0,
    reviewCount: typeof raw.reviewCount === 'number' ? raw.reviewCount : 0,
    hourlyRateNaira: typeof raw.hourlyRateNaira === 'number' ? raw.hourlyRateNaira : 3500,
    location: String(raw.location || 'Nigeria'),
    state: String(raw.state || 'Edo'),
    isNinVerified: Boolean(raw.isNinVerified),
    education: String(raw.education || 'B.Sc.'),
    avatarUrl: raw.avatarUrl || '',
    bio: String(
      raw.bio || 'Registered Nigerian educator offering verified online whiteboard and home lessons.'
    ),
    availableDays:
      Array.isArray(raw.availableDays) && raw.availableDays.length > 0
        ? raw.availableDays
        : ['Mondays', 'Wednesdays', 'Saturdays'],
    lat: typeof raw.lat === 'number' ? raw.lat : 6.335,
    lng: typeof raw.lng === 'number' ? raw.lng : 5.6037,
    experienceYears: typeof raw.experienceYears === 'number' ? raw.experienceYears : 2,
    degrees: Array.isArray(raw.degrees) ? raw.degrees : [],
    certifications: Array.isArray(raw.certifications) ? raw.certifications : [],
    examSpecializations: Array.isArray(raw.examSpecializations) ? raw.examSpecializations : [],
    curriculumHighlights: Array.isArray(raw.curriculumHighlights) ? raw.curriculumHighlights : [],
    totalLessonsDelivered: typeof raw.totalLessonsDelivered === 'number' ? raw.totalLessonsDelivered : 0,
    completionRate: typeof raw.completionRate === 'number' ? raw.completionRate : 100,
    timetable: Array.isArray(raw.timetable) ? raw.timetable : [],
    gender: raw.gender,
    zoneId: normalizeZoneId(raw.zoneId) || raw.zoneId,
    zoneTier: raw.zoneTier,
    zoneName: raw.zoneName,
    corridor: raw.corridor,
    supportsKGPrimary: raw.supportsKGPrimary,
    foundationResetApproved: Boolean(raw.foundationResetApproved),
    foundationSubjects: Array.isArray(raw.foundationSubjects)
      ? raw.foundationSubjects.filter((s): s is 'reading' | 'maths' => s === 'reading' || s === 'maths')
      : [],
    foundationLevels: Array.isArray(raw.foundationLevels)
      ? raw.foundationLevels.filter(
          (l): l is 'nursery_primary' | 'jss' | 'ss' =>
            l === 'nursery_primary' || l === 'jss' || l === 'ss'
        )
      : [],
  };
}
