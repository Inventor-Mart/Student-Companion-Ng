import type { FoundationLevel, FoundationSubject } from '../types';
import type { FoundationBand } from './foundationResetData';
import { FOUNDATION_PRIMARY_LESSONS } from './foundationCurriculumPrimary';
import { FOUNDATION_UPPER_PRIMARY_LESSONS } from './foundationCurriculumUpperPrimary';
import { FOUNDATION_JSS_LESSONS } from './foundationCurriculumJss';
import { FOUNDATION_SS1_LESSONS } from './foundationCurriculumSs1';

export interface FoundationWorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface FoundationCommonMistake {
  wrong: string;
  right: string;
  why: string;
}

export interface FoundationTimedCoachStep {
  phase: string;
  minutes: number;
  script: string;
}

export interface FoundationQuizItem {
  id: string;
  question: string;
  options: [string, string, string, string];
  answerIndex: number;
  hint?: string;
  explanation: string;
}

export interface FoundationParentTip {
  title: string;
  activity: string;
  praisePrompt: string;
}

export interface FoundationCurriculumLesson {
  id: string;
  band: FoundationBand;
  track: FoundationSubject;
  week: 1 | 2 | 3 | 4 | 5 | 6;
  level: FoundationLevel;
  originClass: string;
  estimatedMinutes: number;
  title: string;
  objective: string;
  classworkLink: string;
  prerequisite?: string;
  lessonNote: {
    summary: string;
    coreRules: string[];
    workedExamples: FoundationWorkedExample[];
    commonMistake: FoundationCommonMistake;
    listenScript: string;
  };
  coachGuide: {
    materialsNeeded: string[];
    timedSteps: FoundationTimedCoachStep[];
    stuckRescueTip: string;
    extensionChallenge: string;
  };
  practiceDrills: FoundationQuizItem[];
  exitQuiz: FoundationQuizItem[];
  parentTip: FoundationParentTip;
}

export interface FoundationLessonProgress {
  lessonId: string;
  practiceCorrectIds: string[];
  exitBestScore: number;
  exitTotal: number;
  mastered: boolean;
  lastOpenedAt: string;
}

export type FoundationProgressMap = Record<string, FoundationLessonProgress>;

export type FoundationLessonAccessTier = 'admin' | 'booked_tutor' | 'outline_only';

export const FOUNDATION_CURRICULUM_STORAGE_KEY = 'sc_foundation_curriculum_progress_v1';

export const FOUNDATION_BAND_LABELS: Record<FoundationBand, string> = {
  primary: 'Lower Primary (P1–3)',
  upper_primary: 'Upper Primary (P4–6)',
  jss: 'JSS 1–3',
  ss1: 'SS 1'
};

export const FOUNDATION_BAND_ORDER: FoundationBand[] = [
  'primary',
  'upper_primary',
  'jss',
  'ss1'
];

export const ALL_FOUNDATION_CURRICULUM_LESSONS: FoundationCurriculumLesson[] = [
  ...FOUNDATION_PRIMARY_LESSONS,
  ...FOUNDATION_UPPER_PRIMARY_LESSONS,
  ...FOUNDATION_JSS_LESSONS,
  ...FOUNDATION_SS1_LESSONS
];

export function isFoundationResetBooking(booking: {
  subject?: string;
  topic?: string;
}): boolean {
  return /foundation|catch-up|reading|literacy|numeracy|basic maths/i.test(
    `${booking.subject || ''} ${booking.topic || ''}`
  );
}

export function resolveFoundationLessonAccess(params: {
  role?: string | null;
  userId?: string | null;
  tutorBookings?: Array<{
    tutorId?: string;
    status?: string;
    subject?: string;
    topic?: string;
  }>;
}): FoundationLessonAccessTier {
  const roleLower = String(params.role || '').toLowerCase();
  if (roleLower === 'admin' || roleLower === 'super_admin') {
    return 'admin';
  }
  if (roleLower === 'tutor' && params.userId && Array.isArray(params.tutorBookings)) {
    const hasConfirmedResetBooking = params.tutorBookings.some(
      (b) =>
        b.tutorId === params.userId &&
        b.status === 'confirmed' &&
        isFoundationResetBooking(b)
    );
    if (hasConfirmedResetBooking) {
      return 'booked_tutor';
    }
  }
  return 'outline_only';
}

export function getCurriculumLessonsForBandAndTrack(
  band: FoundationBand,
  track: FoundationSubject
): FoundationCurriculumLesson[] {
  return ALL_FOUNDATION_CURRICULUM_LESSONS.filter(
    (lesson) => lesson.band === band && lesson.track === track
  ).sort((a, b) => a.week - b.week);
}

export function getCurriculumLessonById(id?: string): FoundationCurriculumLesson | undefined {
  if (!id) return undefined;
  return ALL_FOUNDATION_CURRICULUM_LESSONS.find((lesson) => lesson.id === id);
}

export function getRecommendedWeekForSkillCard(
  skillCardId?: string
): { track: FoundationSubject; week: 1 | 2 | 3 | 4 | 5 | 6 } | null {
  if (!skillCardId) return null;
  const map: Record<string, { track: FoundationSubject; week: 1 | 2 | 3 | 4 | 5 | 6 }> = {
    read_l1_sounds: { track: 'reading', week: 1 },
    read_l1_sentences: { track: 'reading', week: 2 },
    read_l2_facts: { track: 'reading', week: 3 },
    read_l2_mainidea: { track: 'reading', week: 3 },
    read_l2_context: { track: 'reading', week: 5 },
    read_l3_answers: { track: 'reading', week: 6 },
    math_l1_place_value: { track: 'maths', week: 1 },
    math_l1_times_division: { track: 'maths', week: 2 },
    math_l2_fractions: { track: 'maths', week: 2 },
    math_l2_word_problems: { track: 'maths', week: 4 },
    math_l3_equations: { track: 'maths', week: 6 },
    math_l3_algebra: { track: 'maths', week: 5 }
  };
  return map[skillCardId] || null;
}

export function loadFoundationCurriculumProgress(): FoundationProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(FOUNDATION_CURRICULUM_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as FoundationProgressMap) : {};
  } catch {
    return {};
  }
}

export function saveFoundationCurriculumProgress(map: FoundationProgressMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FOUNDATION_CURRICULUM_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota issues gracefully
  }
}
