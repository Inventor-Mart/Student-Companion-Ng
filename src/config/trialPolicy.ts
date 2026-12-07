import { NigerianClassLevel } from '../types';

/**
 * Configurable starter trial duration for new students (in days).
 * Easily adjusted here to control all guest & newly claimed student starter trials.
 */
export const NEW_STUDENT_TRIAL_DAYS = 7;

export const SECONDARY_CLASS_CARDS: Array<{
  classLevel: NigerianClassLevel;
  title: string;
  subtitle: string;
  tag: string;
  color: 'orange' | 'lime';
}> = [
  {
    classLevel: 'JSS 1',
    title: 'JSS 1',
    subtitle: 'Junior Secondary Year 1 · NERDC Core',
    tag: 'Junior Foundation',
    color: 'orange'
  },
  {
    classLevel: 'JSS 2',
    title: 'JSS 2',
    subtitle: 'Junior Secondary Year 2 · NERDC Core',
    tag: 'Junior Intermediate',
    color: 'lime'
  },
  {
    classLevel: 'JSS 3',
    title: 'JSS 3',
    subtitle: 'Junior Secondary Year 3 · BECE Ready',
    tag: 'BECE Candidate',
    color: 'orange'
  },
  {
    classLevel: 'SS 1',
    title: 'SS 1',
    subtitle: 'Senior Secondary Year 1 · Science & Arts',
    tag: 'Senior Foundation',
    color: 'lime'
  },
  {
    classLevel: 'SS 2',
    title: 'SS 2',
    subtitle: 'Senior Secondary Year 2 · Pre-WAEC',
    tag: 'Senior Advanced',
    color: 'orange'
  },
  {
    classLevel: 'SS 3',
    title: 'SS 3',
    subtitle: 'Senior Secondary Year 3 · WAEC & NECO',
    tag: 'Final Year SSCE',
    color: 'lime'
  }
];

export interface TrialStatusSummary {
  isTrialActive: boolean;
  daysRemaining: number;
  hoursRemaining: number;
  expiresAtIso: string | null;
  startedAtIso: string | null;
}

export function computeTrialExpiryIso(startedAt: Date = new Date(), days: number = NEW_STUDENT_TRIAL_DAYS): string {
  return new Date(startedAt.getTime() + days * 24 * 60 * 60 * 1000).toISOString();
}

export function evaluateTrialStatus(
  trialStartedAt?: string | null,
  trialExpiresAt?: string | null,
  nowMs: number = Date.now()
): TrialStatusSummary {
  if (!trialExpiresAt) {
    return {
      isTrialActive: false,
      daysRemaining: 0,
      hoursRemaining: 0,
      expiresAtIso: null,
      startedAtIso: trialStartedAt || null
    };
  }
  const expMs = new Date(trialExpiresAt).getTime();
  if (!Number.isFinite(expMs) || expMs <= nowMs) {
    return {
      isTrialActive: false,
      daysRemaining: 0,
      hoursRemaining: 0,
      expiresAtIso: trialExpiresAt,
      startedAtIso: trialStartedAt || null
    };
  }
  const diffMs = expMs - nowMs;
  const daysRemaining = Math.max(1, Math.ceil(diffMs / (24 * 60 * 60 * 1000)));
  const hoursRemaining = Math.max(1, Math.ceil(diffMs / (60 * 60 * 1000)));
  return {
    isTrialActive: true,
    daysRemaining,
    hoursRemaining,
    expiresAtIso: trialExpiresAt,
    startedAtIso: trialStartedAt || null
  };
}
