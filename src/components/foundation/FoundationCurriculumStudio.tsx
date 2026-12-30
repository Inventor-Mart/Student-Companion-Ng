import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  GraduationCap,
  HeartHandshake,
  HelpCircle,
  Lightbulb,
  ListChecks,
  Lock,
  MessageCircle,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Users,
  Volume2,
  X,
  XCircle
} from 'lucide-react';
import type { FoundationSubject } from '../../types';
import type { FoundationBand } from '../../data/foundationResetData';
import {
  FOUNDATION_BAND_LABELS,
  FOUNDATION_BAND_ORDER,
  getCurriculumLessonsForBandAndTrack,
  loadFoundationCurriculumProgress,
  saveFoundationCurriculumProgress,
  type FoundationCurriculumLesson,
  type FoundationLessonAccessTier,
  type FoundationProgressMap
} from '../../data/foundationCurriculum';
import { playSound, triggerHaptic } from '../../utils/audioSynthesis';

type StudioTab = 'note' | 'practice' | 'coach' | 'parent';

export interface FoundationCurriculumFocus {
  band?: FoundationBand;
  track: FoundationSubject;
  week: number;
  nonce?: number;
}

interface FoundationCurriculumStudioProps {
  defaultBand: FoundationBand;
  defaultTrack?: FoundationSubject;
  initialFocus?: FoundationCurriculumFocus | null;
  accessTier?: FoundationLessonAccessTier;
  isTutorRole?: boolean;
  isParentOrCoachView?: boolean;
  soundMuted?: boolean;
  onBookCoach?: () => void;
}

const STAGE_GROUPS: Array<{
  levelLabel: string;
  title: string;
  subtitle: string;
  weeks: number[];
}> = [
  {
    levelLabel: 'Level 1',
    title: 'Weeks 1–2 · Foundations',
    subtitle: 'Fix core building blocks before rushing ahead.',
    weeks: [1, 2]
  },
  {
    levelLabel: 'Level 2',
    title: 'Weeks 3–4 · Bridge Skills',
    subtitle: 'Connect basic rules to everyday reading and multi-step maths.',
    weeks: [3, 4]
  },
  {
    levelLabel: 'Level 3',
    title: 'Weeks 5–6 · Classwork Mastery',
    subtitle: 'Apply skills independently to schoolwork and exam questions.',
    weeks: [5, 6]
  }
];

export const FoundationCurriculumStudio: React.FC<FoundationCurriculumStudioProps> = ({
  defaultBand,
  defaultTrack = 'reading',
  initialFocus = null,
  accessTier = 'outline_only',
  isTutorRole = false,
  isParentOrCoachView = false,
  soundMuted = false,
  onBookCoach
}) => {
  const shouldReduceMotion = useReducedMotion();
  const canViewFullNotes = accessTier === 'admin' || accessTier === 'booked_tutor';

  const [selectedBand, setSelectedBand] = useState<FoundationBand>(initialFocus?.band || defaultBand);
  const [selectedTrack, setSelectedTrack] = useState<FoundationSubject>(initialFocus?.track || defaultTrack);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [studioTab, setStudioTab] = useState<StudioTab>(
    isParentOrCoachView && !canViewFullNotes ? 'parent' : 'note'
  );
  const [progressMap, setProgressMap] = useState<FoundationProgressMap>(() => loadFoundationCurriculumProgress());

  // Practice Drill State (per lesson)
  const [practicePicked, setPracticePicked] = useState<Record<string, number>>({});
  const [practiceHintsOpen, setPracticeHintsOpen] = useState<Record<string, boolean>>({});

  // Exit Quiz State
  const [quizPicked, setQuizPicked] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Audio Read-Aloud State
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Inline Print Preview Sheet (iFrame-safe; strictly guarded by canViewFullNotes)
  const [showPrintSheet, setShowPrintSheet] = useState<boolean>(false);

  const bandTrackLessons = useMemo(
    () => getCurriculumLessonsForBandAndTrack(selectedBand, selectedTrack),
    [selectedBand, selectedTrack]
  );

  const activeLesson: FoundationCurriculumLesson | null = useMemo(
    () => bandTrackLessons.find((l) => l.id === activeLessonId) || null,
    [bandTrackLessons, activeLessonId]
  );

  // Close print sheet immediately if access drops
  useEffect(() => {
    if (!canViewFullNotes && showPrintSheet) {
      setShowPrintSheet(false);
    }
  }, [canViewFullNotes, showPrintSheet]);

  // Sync deep-link focus requests (e.g., from Milestone "Study This Week" button)
  useEffect(() => {
    if (!initialFocus) return;
    const nextBand = initialFocus.band || selectedBand;
    const nextTrack = initialFocus.track;
    setSelectedBand(nextBand);
    setSelectedTrack(nextTrack);
    const matches = getCurriculumLessonsForBandAndTrack(nextBand, nextTrack);
    const target = matches.find((l) => l.week === initialFocus.week);
    if (target) {
      setActiveLessonId(target.id);
      setStudioTab(canViewFullNotes ? 'note' : isParentOrCoachView ? 'parent' : 'note');
      setQuizPicked({});
      setQuizSubmitted(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialFocus?.band, initialFocus?.track, initialFocus?.week, initialFocus?.nonce]);

  // Stop speech cleanly whenever lesson/tab changes or unmounts
  const stopSpeech = () => {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore unsupported browsers
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    stopSpeech();
    return () => stopSpeech();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLessonId, studioTab, selectedBand, selectedTrack]);

  const toggleReadAloud = (text: string) => {
    if (!canViewFullNotes || soundMuted) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = selectedBand === 'primary' ? 0.88 : selectedBand === 'upper_primary' ? 0.92 : 0.96;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
    }
  };

  const persistProgress = (updater: (prev: FoundationProgressMap) => FoundationProgressMap) => {
    setProgressMap((prev) => {
      const next = updater(prev);
      saveFoundationCurriculumProgress(next);
      return next;
    });
  };

  const openLesson = (lesson: FoundationCurriculumLesson) => {
    playSound.noteOpen();
    triggerHaptic('light');
    setActiveLessonId(lesson.id);
    setStudioTab('note');
    setQuizPicked({});
    setQuizSubmitted(false);
    setShowPrintSheet(false);

    persistProgress((prev) => {
      const existing = prev[lesson.id];
      return {
        ...prev,
        [lesson.id]: {
          lessonId: lesson.id,
          practiceCorrectIds: existing?.practiceCorrectIds || [],
          exitBestScore: existing?.exitBestScore || 0,
          exitTotal: existing?.exitTotal || lesson.exitQuiz.length,
          mastered: existing?.mastered || false,
          lastOpenedAt: new Date().toISOString()
        }
      };
    });
  };

  const handlePracticePick = (
    lesson: FoundationCurriculumLesson,
    itemId: string,
    optionIdx: number,
    correctIdx: number
  ) => {
    if (practicePicked[itemId] !== undefined) return;
    setPracticePicked((prev) => ({ ...prev, [itemId]: optionIdx }));
    const isCorrect = optionIdx === correctIdx;
    if (isCorrect) {
      playSound.correct();
      triggerHaptic('light');
      persistProgress((prev) => {
        const existing = prev[lesson.id];
        const correctIds = Array.from(new Set([...(existing?.practiceCorrectIds || []), itemId]));
        return {
          ...prev,
          [lesson.id]: {
            lessonId: lesson.id,
            practiceCorrectIds: correctIds,
            exitBestScore: existing?.exitBestScore || 0,
            exitTotal: existing?.exitTotal || lesson.exitQuiz.length,
            mastered: existing?.mastered || false,
            lastOpenedAt: new Date().toISOString()
          }
        };
      });
    } else {
      playSound.incorrect();
      triggerHaptic('buzz');
    }
  };

  const handleSubmitExitQuiz = (lesson: FoundationCurriculumLesson) => {
    const score = lesson.exitQuiz.reduce(
      (acc, q) => acc + (quizPicked[q.id] === q.answerIndex ? 1 : 0),
      0
    );
    const total = lesson.exitQuiz.length;
    const passed = score / Math.max(1, total) >= 0.75; // 3/4 or 4/4 unlocks Mastered
    setQuizSubmitted(true);

    persistProgress((prev) => {
      const existing = prev[lesson.id];
      const best = Math.max(existing?.exitBestScore || 0, score);
      return {
        ...prev,
        [lesson.id]: {
          lessonId: lesson.id,
          practiceCorrectIds: existing?.practiceCorrectIds || [],
          exitBestScore: best,
          exitTotal: total,
          mastered: Boolean(existing?.mastered || passed),
          lastOpenedAt: new Date().toISOString()
        }
      };
    });

    if (passed) {
      playSound.levelUp();
      triggerHaptic('medium');
      if (!shouldReduceMotion) {
        confetti({
          particleCount: 70,
          spread: 62,
          origin: { y: 0.7 },
          colors: ['#84E000', '#FF5B00', '#06B6D4', '#FACC15']
        });
      }
    } else {
      playSound.buzz();
    }
  };

  const handleRetryExitQuiz = () => {
    playSound.tileTap();
    setQuizPicked({});
    setQuizSubmitted(false);
  };

  const masteredCount = bandTrackLessons.filter((l) => progressMap[l.id]?.mastered).length;
  const masteryPct = bandTrackLessons.length > 0 ? Math.round((masteredCount / bandTrackLessons.length) * 100) : 0;

  const getLessonStatus = (lessonId: string): 'not_started' | 'in_progress' | 'mastered' => {
    const entry = progressMap[lessonId];
    if (!entry) return 'not_started';
    if (entry.mastered) return 'mastered';
    return 'in_progress';
  };

  const buildParentWhatsAppUrl = (lesson: FoundationCurriculumLesson): string => {
    const msg = [
      `Student Companion · Foundation Reset Home Tip`,
      `${FOUNDATION_BAND_LABELS[lesson.band]} · ${lesson.track === 'reading' ? 'Reading & Literacy' : 'Basic Maths'} · Week ${lesson.week} (From ${lesson.originClass})`,
      `Topic: ${lesson.title}`,
      ``,
      `5-Min Home Activity (${lesson.parentTip.title}):`,
      lesson.parentTip.activity,
      ``,
      `Praise to say: "${lesson.parentTip.praisePrompt}"`
    ].join('\n');
    return `https://wa.me/?text=${encodeURIComponent(msg)}`;
  };

  const totalCoachMinutes = activeLesson
    ? activeLesson.coachGuide.timedSteps.reduce((sum, s) => sum + s.minutes, 0)
    : 0;

  const currentQuizAnswered = activeLesson
    ? activeLesson.exitQuiz.filter((q) => quizPicked[q.id] !== undefined).length
    : 0;
  const currentQuizScore = activeLesson
    ? activeLesson.exitQuiz.reduce((acc, q) => acc + (quizPicked[q.id] === q.answerIndex ? 1 : 0), 0)
    : 0;

  const navigateSiblingWeek = (delta: -1 | 1) => {
    if (!activeLesson) return;
    const target = bandTrackLessons.find((l) => l.week === activeLesson.week + delta);
    if (target) openLesson(target);
  };

  const isReadingTrack = selectedTrack === 'reading';

  const accessSummaryText =
    accessTier === 'admin'
      ? 'Super Admin View · All 48 Full Notes Unlocked'
      : accessTier === 'booked_tutor'
      ? 'Confirmed Coach · Full Notes Unlocked'
      : isTutorRole
      ? 'Unbooked Coach · Outlines Only Until First Confirmed Booking'
      : 'Outline Preview · Full Lesson Notes for Booked Coaches';

  const renderLockedNotice = (sectionTitle: string, lesson: FoundationCurriculumLesson) => (
    <div className="rounded-3xl border border-amber-400/35 bg-gradient-to-br from-[#0E1A33] via-[#121D36] to-[#1A160F] p-5 sm:p-7 space-y-5 shadow-xl">
      <div className="flex items-start gap-4">
        <div className="rounded-2xl border border-amber-400/40 bg-amber-500/15 p-3 text-amber-300 shrink-0">
          <Lock className="w-6 h-6" />
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-black uppercase tracking-wider text-amber-300">
            Reserved for Booked Catch-Up Coaches
          </p>
          <h4 className="text-lg font-black text-white">{sectionTitle}</h4>
          <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
            {isTutorRole
              ? 'Full teaching notes, worked examples, audio read-aloud, and timed coaching scripts unlock automatically as soon as your first Foundation Reset booking is confirmed.'
              : 'Parents and learners can browse every weekly outline, practice drills, exit quizzes, and 5-minute home tips freely. Full teaching notes and step-by-step coaching guides are delivered live by a booked Catch-Up Coach.'}
          </p>
        </div>
      </div>

      {/* Clear Outline Metadata */}
      <div className="rounded-2xl border border-white/10 bg-[#081020] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-black uppercase tracking-wider text-cyan-300">
            Public Session Outline
          </p>
          <span className="text-xs font-bold text-amber-200">
            Catch-up source: From {lesson.originClass}
          </span>
        </div>
        <p className="text-sm font-bold text-white leading-relaxed">{lesson.objective}</p>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          <strong className="text-slate-100">Schoolwork link: </strong>
          {lesson.classworkLink}
        </p>
        {lesson.prerequisite && (
          <p className="text-xs text-slate-400">
            <strong className="text-slate-200">Recommended first: </strong>
            {lesson.prerequisite}
          </p>
        )}
        <p className="text-xs text-slate-400 pt-2 border-t border-white/10 tabular-nums">
          Included inside the locked coach pack: {lesson.lessonNote.coreRules.length} core rules ·{' '}
          {lesson.lessonNote.workedExamples.length} worked examples · 1 common mistake watchout ·{' '}
          {lesson.coachGuide.timedSteps.length}-step timed script ({totalCoachMinutes} min)
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {!isTutorRole && onBookCoach && (
          <button
            onClick={onBookCoach}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF5B00] to-amber-500 hover:brightness-110 px-5 py-2.5 text-xs sm:text-sm font-black text-white shadow-lg transition cursor-pointer"
          >
            <Users className="w-4 h-4" />
            Book a Catch-Up Coach
          </button>
        )}
        <button
          onClick={() => {
            playSound.tileTap();
            setStudioTab('practice');
          }}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#84E000]/50 bg-[#84E000]/15 hover:bg-[#84E000]/25 px-4 py-2.5 text-xs sm:text-sm font-black text-[#C7FB76] cursor-pointer"
        >
          <ListChecks className="w-4 h-4" />
          Open Practice & Exit Quiz
        </button>
        <button
          onClick={() => {
            playSound.tileTap();
            setStudioTab('parent');
          }}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/15 px-4 py-2.5 text-xs sm:text-sm font-black text-white cursor-pointer"
        >
          <HeartHandshake className="w-4 h-4" />
          View Parent Tip
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Top Band & Track Controls */}
      <div className="rounded-3xl border border-white/15 bg-[#0E1A33]/95 p-4 sm:p-5 space-y-4 shadow-xl print:hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#B8F950]">
                Structured 6-Week Catch-Up Curriculum
              </p>
              <span className="text-xs font-bold text-slate-400">·</span>
              <span
                className={`inline-flex items-center gap-1 text-xs font-bold ${
                  canViewFullNotes ? 'text-[#B8F950]' : 'text-amber-300'
                }`}
              >
                {canViewFullNotes ? (
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                )}
                {accessSummaryText}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white">
              {canViewFullNotes
                ? 'Full Lesson Notes, Drills, Coach Guides & Home Tips'
                : 'Curriculum Outlines, Drills, Exit Quizzes & Home Tips'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              48 complete topics tailored separately for Lower Primary (P1–3), Upper Primary (P4–6), JSS 1–3, and SS 1.
              Every topic labels its original school class to prove the catch-up path.
            </p>
          </div>

          <div className="min-w-[200px] rounded-2xl border border-white/10 bg-[#081020] p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-black">
              <span className="text-slate-300">Track Mastery</span>
              <span className="text-[#B8F950] tabular-nums">
                {masteredCount}/{bandTrackLessons.length} Mastered · {masteryPct}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#FF5B00] via-amber-400 to-[#84E000]"
                initial={false}
                animate={{ width: `${masteryPct}%` }}
                transition={{ duration: 0.35 }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 border-t border-white/10">
          {/* 4 Age Band Switcher Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose age band">
            {FOUNDATION_BAND_ORDER.map((band) => {
              const active = selectedBand === band;
              return (
                <button
                  key={band}
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playSound.tilePop(1);
                    setSelectedBand(band);
                    setActiveLessonId(null);
                    setShowPrintSheet(false);
                  }}
                  className={`min-h-[44px] rounded-xl px-3.5 sm:px-4 py-2 text-xs font-black transition cursor-pointer ${
                    active
                      ? 'bg-[#FF5B00] text-white shadow-[0_6px_18px_rgba(255,91,0,0.4)]'
                      : 'border border-white/15 bg-[#081020] text-slate-300 hover:text-white hover:border-white/30'
                  }`}
                >
                  {FOUNDATION_BAND_LABELS[band]}
                </button>
              );
            })}
          </div>

          {/* Track Toggle */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose subject track">
            {(
              [
                { id: 'reading', label: 'Reading & Literacy' },
                { id: 'maths', label: 'Basic Maths' }
              ] as const
            ).map((t) => {
              const active = selectedTrack === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playSound.tilePop(2);
                    setSelectedTrack(t.id);
                    setActiveLessonId(null);
                    setShowPrintSheet(false);
                  }}
                  className={`min-h-[44px] rounded-xl px-4 py-2 text-xs font-black transition cursor-pointer ${
                    active
                      ? t.id === 'reading'
                        ? 'bg-cyan-400 text-slate-950 shadow'
                        : 'bg-[#84E000] text-slate-950 shadow'
                      : 'border border-white/15 bg-[#081020] text-slate-300 hover:text-white hover:border-white/30'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content: Either 6-Week Roadmap OR Open Lesson Studio */}
      <AnimatePresence mode="wait">
        {!activeLesson ? (
          <motion.div
            key={`roadmap-${selectedBand}-${selectedTrack}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="space-y-5 print:hidden"
          >
            {STAGE_GROUPS.map((stage) => {
              const stageLessons = bandTrackLessons.filter((l) => stage.weeks.includes(l.week));
              return (
                <section key={stage.levelLabel} className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                    <div>
                      <h4 className="text-sm sm:text-base font-black text-white">
                        {stage.title}
                      </h4>
                      <p className="text-xs text-slate-400">{stage.subtitle}</p>
                    </div>
                    <span className="text-xs font-bold text-slate-300">
                      {stage.levelLabel}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {stageLessons.map((lesson) => {
                      const status = getLessonStatus(lesson.id);
                      const prog = progressMap[lesson.id];
                      const accentRing =
                        status === 'mastered'
                          ? 'border-[#84E000]/60 bg-[#0E1A33]'
                          : status === 'in_progress'
                          ? 'border-orange-400/55 bg-[#0E1A33]'
                          : 'border-white/15 bg-[#0E1A33]/85 hover:border-white/35';

                      return (
                        <motion.button
                          key={lesson.id}
                          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => openLesson(lesson)}
                          className={`group text-left rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-3 transition cursor-pointer shadow-lg ${accentRing}`}
                        >
                          <div className="space-y-2">
                            <div className="flex items-start justify-between gap-3">
                              <span className="text-xs font-extrabold text-slate-300 tabular-nums">
                                Week {lesson.week} · {lesson.level} ·{' '}
                                <span className="text-amber-300">From {lesson.originClass}</span> ·{' '}
                                {lesson.estimatedMinutes} min
                              </span>
                              <span
                                className={`text-xs font-black shrink-0 ${
                                  status === 'mastered'
                                    ? 'text-[#B8F950]'
                                    : status === 'in_progress'
                                    ? 'text-amber-300'
                                    : 'text-slate-400'
                                }`}
                              >
                                {status === 'mastered'
                                  ? 'Mastered'
                                  : status === 'in_progress'
                                  ? 'In Progress'
                                  : 'Not Started'}
                              </span>
                            </div>

                            <h5 className="text-base font-black text-white leading-snug group-hover:text-amber-200 transition">
                              {lesson.title}
                            </h5>
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                              {lesson.objective}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
                            <span className="text-xs font-bold text-slate-400 tabular-nums inline-flex items-center gap-1.5">
                              {!canViewFullNotes && <Lock className="w-3.5 h-3.5 text-amber-300 shrink-0" />}
                              {prog && prog.exitBestScore > 0
                                ? `Best quiz: ${prog.exitBestScore}/${prog.exitTotal}`
                                : canViewFullNotes
                                ? `${lesson.practiceDrills.length} drills · ${lesson.exitQuiz.length}-item quiz`
                                : `Outline · ${lesson.practiceDrills.length} drills · quiz`}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 text-xs font-black ${
                                isReadingTrack ? 'text-cyan-300' : 'text-[#B8F950]'
                              }`}
                            >
                              {canViewFullNotes
                                ? status === 'mastered'
                                  ? 'Review Notes'
                                  : 'Open Lesson Notes'
                                : 'Open Outline & Practice'}
                              <ChevronRight className="w-4 h-4" />
                            </span>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </motion.div>
        ) : (
          /* ================================================================= */
          /* OPEN LESSON STUDIO                                                */
          /* ================================================================= */
          <motion.div
            key={activeLesson.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="space-y-4"
          >
            {/* Studio Header */}
            <div className="rounded-3xl border border-white/15 bg-[#0E1A33] p-4 sm:p-6 space-y-4 shadow-xl print:hidden">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => {
                    playSound.tileTap();
                    stopSpeech();
                    setActiveLessonId(null);
                    setShowPrintSheet(false);
                  }}
                  className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/15 px-3.5 py-2 text-xs font-black text-white transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  All 6 Weeks
                </button>

                <div className="flex items-center gap-2">
                  <button
                    disabled={activeLesson.week <= 1}
                    onClick={() => navigateSiblingWeek(-1)}
                    className="min-h-[44px] inline-flex items-center gap-1 rounded-xl border border-white/15 bg-[#081020] px-3 py-2 text-xs font-extrabold text-slate-200 disabled:opacity-35 hover:border-white/30 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Prev
                  </button>
                  <button
                    disabled={activeLesson.week >= 6}
                    onClick={() => navigateSiblingWeek(1)}
                    className="min-h-[44px] inline-flex items-center gap-1 rounded-xl border border-white/15 bg-[#081020] px-3 py-2 text-xs font-extrabold text-slate-200 disabled:opacity-35 hover:border-white/30 cursor-pointer"
                  >
                    Next
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-slate-300 tabular-nums">
                    {FOUNDATION_BAND_LABELS[activeLesson.band]} ·{' '}
                    {activeLesson.track === 'reading' ? 'Reading & Literacy' : 'Basic Maths'} · Week{' '}
                    {activeLesson.week} · {activeLesson.level} ·{' '}
                    <span className="text-amber-300">From {activeLesson.originClass}</span> ·{' '}
                    {activeLesson.estimatedMinutes} min
                  </p>
                  {getLessonStatus(activeLesson.id) === 'mastered' && (
                    <span className="inline-flex items-center gap-1 text-xs font-black text-[#B8F950]">
                      <CheckCircle2 className="w-4 h-4" />
                      Mastered
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                  {activeLesson.title}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">{activeLesson.objective}</p>
                {activeLesson.prerequisite && (
                  <p className="text-xs text-slate-400">
                    <strong className="text-slate-200">Helpful first: </strong>
                    {activeLesson.prerequisite}
                  </p>
                )}
              </div>

              {/* 4 Focused Studio Tabs */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10" role="tablist">
                {(
                  [
                    {
                      id: 'note',
                      label: canViewFullNotes ? 'Lesson Note' : 'Lesson Outline',
                      icon: BookOpen,
                      locked: !canViewFullNotes
                    },
                    { id: 'practice', label: 'Practice & Exit Quiz', icon: ListChecks, locked: false },
                    {
                      id: 'coach',
                      label: 'Coach Guide',
                      icon: GraduationCap,
                      locked: !canViewFullNotes
                    },
                    { id: 'parent', label: 'Parent Tip', icon: HeartHandshake, locked: false }
                  ] as Array<{ id: StudioTab; label: string; icon: React.ComponentType<any>; locked: boolean }>
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = studioTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        playSound.tileTap();
                        setStudioTab(tab.id);
                      }}
                      className={`min-h-[44px] inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-black transition cursor-pointer ${
                        active
                          ? 'bg-gradient-to-r from-[#FF5B00] to-amber-500 text-white shadow'
                          : 'bg-[#081020] border border-white/15 text-slate-300 hover:text-white hover:border-white/30'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                      {tab.locked && <Lock className="w-3.5 h-3.5 opacity-80" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Studio Tab Bodies */}
            <div className="print:hidden">
              {/* TAB 1: LESSON NOTE (GATED) OR OUTLINE (PUBLIC) */}
              {studioTab === 'note' &&
                (!canViewFullNotes ? (
                  renderLockedNotice('Lesson Outline & Locked Teaching Notes', activeLesson)
                ) : (
                  <div className="space-y-4">
                    {/* Summary + Read Aloud */}
                    <div className="rounded-3xl border border-cyan-400/30 bg-[#0E1A33] p-5 sm:p-6 space-y-4 shadow-lg">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h4 className="text-base font-black text-white flex items-center gap-2">
                          <Lightbulb className="w-5 h-5 text-amber-300" />
                          Plain-Language Overview
                        </h4>
                        <button
                          disabled={soundMuted}
                          onClick={() => toggleReadAloud(activeLesson.lessonNote.listenScript)}
                          className={`min-h-[44px] inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-black transition cursor-pointer disabled:opacity-45 ${
                            isSpeaking
                              ? 'border-rose-400/60 bg-rose-500/20 text-rose-100'
                              : 'border-cyan-400/40 bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200'
                          }`}
                        >
                          {isSpeaking ? (
                            <Square className="w-3.5 h-3.5 fill-current" />
                          ) : (
                            <Volume2 className="w-4 h-4" />
                          )}
                          {isSpeaking ? 'Stop Reading' : 'Read Aloud'}
                        </button>
                      </div>
                      <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                        {activeLesson.lessonNote.summary}
                      </p>
                      <p className="text-xs sm:text-sm text-cyan-200 border-t border-white/10 pt-3">
                        <strong className="text-cyan-300">How this connects to schoolwork: </strong>
                        {activeLesson.classworkLink}
                      </p>
                    </div>

                    {/* Core Rules */}
                    <div className="rounded-3xl border border-white/15 bg-[#0E1A33] p-5 sm:p-6 space-y-3 shadow-lg">
                      <h4 className="text-base font-black text-white">Core Rules to Remember</h4>
                      <ul className="space-y-2.5">
                        {activeLesson.lessonNote.coreRules.map((rule, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#081020] p-3.5 text-sm text-slate-100 leading-relaxed"
                          >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#84E000]/20 text-xs font-black text-[#B8F950] tabular-nums">
                              {idx + 1}
                            </span>
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Worked Examples */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {activeLesson.lessonNote.workedExamples.map((ex, i) => (
                        <div
                          key={i}
                          className="rounded-3xl border border-[#84E000]/30 bg-[#0E1A33] p-5 space-y-3 shadow-lg"
                        >
                          <div>
                            <p className="text-xs font-black uppercase tracking-wider text-[#B8F950]">
                              Worked Example {i + 1}
                            </p>
                            <h5 className="text-base font-black text-white mt-0.5">{ex.title}</h5>
                          </div>
                          <p className="rounded-2xl bg-[#081020] border border-white/10 p-3.5 text-sm font-bold text-amber-200 leading-relaxed">
                            {ex.problem}
                          </p>
                          <ol className="space-y-2 text-sm text-slate-200">
                            {ex.steps.map((step, si) => (
                              <li key={si} className="flex items-start gap-2.5 leading-relaxed">
                                <span className="text-xs font-black text-cyan-300 mt-0.5 tabular-nums">
                                  {si + 1}.
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                          <div className="rounded-2xl bg-[#84E000]/15 border border-[#84E000]/40 px-3.5 py-2.5 text-sm font-black text-[#C7FB76]">
                            Answer: {ex.answer}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Common Mistake Watchout */}
                    <div className="rounded-3xl border border-amber-400/40 bg-amber-950/25 p-5 sm:p-6 space-y-3 shadow-lg">
                      <h4 className="text-base font-black text-amber-200 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                        Common Mistake Watchout
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div className="rounded-2xl border border-rose-400/35 bg-rose-950/35 p-3.5 space-y-1">
                          <p className="text-xs font-black uppercase text-rose-300">Avoid This</p>
                          <p className="text-rose-100 leading-relaxed">{activeLesson.lessonNote.commonMistake.wrong}</p>
                        </div>
                        <div className="rounded-2xl border border-[#84E000]/40 bg-[#84E000]/10 p-3.5 space-y-1">
                          <p className="text-xs font-black uppercase text-[#B8F950]">Do This Instead</p>
                          <p className="text-emerald-50 leading-relaxed">
                            {activeLesson.lessonNote.commonMistake.right}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                        <strong>Why it matters: </strong>
                        {activeLesson.lessonNote.commonMistake.why}
                      </p>
                    </div>

                    {/* Next Action */}
                    <div className="flex flex-wrap justify-end gap-2">
                      <button
                        onClick={() => {
                          playSound.tilePop(2);
                          setShowPrintSheet(true);
                        }}
                        className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/15 px-4 py-2 text-xs font-black text-white cursor-pointer"
                      >
                        <Printer className="w-4 h-4" />
                        Print / Save Lesson Summary
                      </button>
                      <button
                        onClick={() => {
                          playSound.tilePop(3);
                          setStudioTab('practice');
                        }}
                        className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#84E000] to-emerald-500 px-5 py-2.5 text-xs sm:text-sm font-black text-slate-950 shadow-lg cursor-pointer"
                      >
                        Try Practice & Exit Quiz
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}

              {/* TAB 2: PRACTICE DRILLS & EXIT QUIZ (ALWAYS OPEN) */}
              {studioTab === 'practice' && (
                <div className="space-y-5">
                  {/* Guided Practice Drills */}
                  <div className="rounded-3xl border border-white/15 bg-[#0E1A33] p-5 sm:p-6 space-y-4 shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="text-base sm:text-lg font-black text-white">
                          Guided Practice Drills ({activeLesson.practiceDrills.length} Questions)
                        </h4>
                        <p className="text-xs text-slate-300">
                          Instant hints and explanations—mistakes here help lock in the rule!
                        </p>
                      </div>
                      <span className="text-xs font-black text-[#B8F950] tabular-nums">
                        Solved right: {progressMap[activeLesson.id]?.practiceCorrectIds?.length || 0}/
                        {activeLesson.practiceDrills.length}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeLesson.practiceDrills.map((item, idx) => {
                        const picked = practicePicked[item.id];
                        const answered = picked !== undefined;
                        const hintOpen = Boolean(practiceHintsOpen[item.id]);

                        return (
                          <div
                            key={item.id}
                            className="rounded-2xl border border-white/10 bg-[#081020] p-4 space-y-3 flex flex-col justify-between"
                          >
                            <div className="space-y-2.5">
                              <div className="flex items-start justify-between gap-2">
                                <span className="text-xs font-black text-cyan-300 tabular-nums">
                                  Drill {idx + 1}
                                </span>
                                {item.hint && !answered && (
                                  <button
                                    onClick={() =>
                                      setPracticeHintsOpen((p) => ({ ...p, [item.id]: !p[item.id] }))
                                    }
                                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:underline cursor-pointer"
                                  >
                                    <HelpCircle className="w-3.5 h-3.5" />
                                    {hintOpen ? 'Hide Hint' : 'Hint'}
                                  </button>
                                )}
                              </div>
                              <p className="text-sm font-bold text-white leading-snug">{item.question}</p>

                              {hintOpen && item.hint && !answered && (
                                <p className="rounded-xl border border-amber-400/35 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                                  Hint: {item.hint}
                                </p>
                              )}
                            </div>

                            <div className="space-y-2">
                              {item.options.map((opt, oi) => {
                                const isCorrect = oi === item.answerIndex;
                                const isMine = picked === oi;
                                let style =
                                  'border-white/15 bg-[#0E1A33] text-slate-100 hover:border-orange-400/60';
                                if (answered) {
                                  if (isCorrect) style = 'border-[#84E000] bg-[#84E000]/20 text-white';
                                  else if (isMine) style = 'border-rose-400 bg-rose-500/20 text-rose-100';
                                  else style = 'border-white/10 bg-[#0E1A33]/60 text-slate-400';
                                }

                                return (
                                  <button
                                    key={oi}
                                    disabled={answered}
                                    onClick={() =>
                                      handlePracticePick(activeLesson, item.id, oi, item.answerIndex)
                                    }
                                    className={`min-h-[44px] w-full flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-xs sm:text-sm font-bold transition cursor-pointer disabled:cursor-default ${style}`}
                                  >
                                    <span>{opt}</span>
                                    {answered && isCorrect && (
                                      <CheckCircle2 className="w-4 h-4 text-[#84E000] shrink-0" />
                                    )}
                                    {answered && isMine && !isCorrect && (
                                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>

                            {answered && (
                              <p className="rounded-xl bg-cyan-950/40 border border-cyan-400/30 px-3 py-2 text-xs text-cyan-100 leading-relaxed">
                                {item.explanation}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Exit Quiz (Unlocks Mastery at >=75%) */}
                  <div className="rounded-3xl border border-[#FF5B00]/45 bg-[#0E1A33] p-5 sm:p-6 space-y-4 shadow-xl">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-black uppercase tracking-wider text-amber-300">
                          Week {activeLesson.week} Exit Check · From {activeLesson.originClass} · Pass mark: 3/4 (75%)
                        </p>
                        <h4 className="text-base sm:text-lg font-black text-white">
                          Quick Exit Quiz to Unlock Mastery
                        </h4>
                      </div>
                      {quizSubmitted && (
                        <span
                          className={`text-sm font-black tabular-nums ${
                            currentQuizScore >= 3 ? 'text-[#B8F950]' : 'text-amber-300'
                          }`}
                        >
                          Score: {currentQuizScore}/{activeLesson.exitQuiz.length}{' '}
                          {currentQuizScore >= 3 ? '· Mastered!' : '· Try Again'}
                        </span>
                      )}
                    </div>

                    <div className="space-y-4">
                      {activeLesson.exitQuiz.map((q, qi) => {
                        const mine = quizPicked[q.id];
                        return (
                          <div
                            key={q.id}
                            className="rounded-2xl border border-white/10 bg-[#081020] p-4 space-y-3"
                          >
                            <p className="text-sm font-bold text-white leading-snug">
                              <span className="text-amber-300 mr-1.5 tabular-nums">{qi + 1}.</span>
                              {q.question}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {q.options.map((opt, oi) => {
                                const isMine = mine === oi;
                                const isCorrect = oi === q.answerIndex;
                                let cls =
                                  'border-white/15 bg-[#0E1A33] text-slate-200 hover:border-white/35';
                                if (quizSubmitted) {
                                  if (isCorrect) cls = 'border-[#84E000] bg-[#84E000]/20 text-white';
                                  else if (isMine) cls = 'border-rose-400 bg-rose-500/20 text-rose-100';
                                  else cls = 'border-white/10 bg-[#0E1A33]/60 text-slate-400';
                                } else if (isMine) {
                                  cls = 'border-[#FF5B00] bg-[#FF5B00]/25 text-white';
                                }

                                return (
                                  <button
                                    key={oi}
                                    disabled={quizSubmitted}
                                    onClick={() => {
                                      playSound.tileTap();
                                      setQuizPicked((prev) => ({ ...prev, [q.id]: oi }));
                                    }}
                                    className={`min-h-[44px] w-full rounded-xl border px-3.5 py-2 text-left text-xs sm:text-sm font-bold transition cursor-pointer disabled:cursor-default ${cls}`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                            {quizSubmitted && (
                              <p className="text-xs text-slate-200 leading-relaxed pt-1">
                                <strong className="text-[#B8F950]">Check: </strong>
                                {q.explanation}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      {!quizSubmitted ? (
                        <button
                          disabled={currentQuizAnswered < activeLesson.exitQuiz.length}
                          onClick={() => handleSubmitExitQuiz(activeLesson)}
                          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF5B00] to-amber-500 px-6 py-2.5 text-sm font-black text-white shadow-lg disabled:opacity-45 cursor-pointer"
                        >
                          <Award className="w-4 h-4" />
                          Check My Exit Quiz ({currentQuizAnswered}/{activeLesson.exitQuiz.length})
                        </button>
                      ) : (
                        <>
                          <button
                            onClick={handleRetryExitQuiz}
                            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-4 py-2 text-xs sm:text-sm font-black text-white cursor-pointer"
                          >
                            <RotateCcw className="w-4 h-4" />
                            Retry Exit Quiz
                          </button>

                          {currentQuizScore >= 3 && activeLesson.week < 6 && (
                            <button
                              onClick={() => navigateSiblingWeek(1)}
                              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#84E000] to-emerald-500 px-5 py-2.5 text-sm font-black text-slate-950 shadow-lg cursor-pointer"
                            >
                              Move to Week {activeLesson.week + 1}
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: COACH GUIDE (GATED) */}
              {studioTab === 'coach' &&
                (!canViewFullNotes ? (
                  renderLockedNotice('Coach Session Teaching Guide', activeLesson)
                ) : (
                  <div className="space-y-4">
                    <div className="rounded-3xl border border-white/15 bg-[#0E1A33] p-5 sm:p-6 space-y-4 shadow-lg">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-base sm:text-lg font-black text-white">
                            Step-by-Step Coach Session Script
                          </h4>
                          <p className="text-xs text-slate-300 tabular-nums">
                            Total suggested session length: {totalCoachMinutes} minutes · From {activeLesson.originClass}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            playSound.tilePop(2);
                            setShowPrintSheet(true);
                          }}
                          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/15 px-3.5 py-2 text-xs font-black text-white cursor-pointer"
                        >
                          <Printer className="w-4 h-4" />
                          Print Guide
                        </button>
                      </div>

                      {/* Materials Needed */}
                      <div className="rounded-2xl border border-white/10 bg-[#081020] p-4 space-y-2">
                        <p className="text-xs font-black uppercase tracking-wider text-cyan-300">
                          Materials Needed
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {activeLesson.coachGuide.materialsNeeded.map((mat, i) => (
                            <span
                              key={i}
                              className="rounded-lg border border-white/10 bg-[#0E1A33] px-3 py-1.5 text-xs font-bold text-slate-100"
                            >
                              {mat}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Timed Teaching Steps */}
                      <div className="space-y-2.5">
                        {activeLesson.coachGuide.timedSteps.map((step, i) => (
                          <div
                            key={i}
                            className="flex flex-col sm:flex-row sm:items-start gap-3 rounded-2xl border border-white/10 bg-[#081020] p-4"
                          >
                            <div className="flex items-center gap-2 sm:w-44 shrink-0">
                              <span className="inline-flex items-center gap-1 rounded-lg bg-[#FF5B00]/20 border border-[#FF5B00]/40 px-2.5 py-1 text-xs font-black text-orange-200 tabular-nums">
                                <Clock className="w-3.5 h-3.5" />
                                {step.minutes} min
                              </span>
                            </div>
                            <div className="space-y-1">
                              <h5 className="text-sm font-black text-white">
                                {i + 1}. {step.phase}
                              </h5>
                              <p className="text-sm text-slate-300 leading-relaxed">{step.script}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Rescue Tip + Extension */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                        <div className="rounded-2xl border border-amber-400/35 bg-amber-950/25 p-4 space-y-1.5">
                          <p className="text-xs font-black uppercase tracking-wider text-amber-300">
                            If the Learner Gets Stuck
                          </p>
                          <p className="text-sm text-amber-50 leading-relaxed">
                            {activeLesson.coachGuide.stuckRescueTip}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-[#84E000]/35 bg-[#84E000]/10 p-4 space-y-1.5">
                          <p className="text-xs font-black uppercase tracking-wider text-[#B8F950]">
                            Extension Challenge (If Fast)
                          </p>
                          <p className="text-sm text-emerald-50 leading-relaxed">
                            {activeLesson.coachGuide.extensionChallenge}
                          </p>
                        </div>
                      </div>

                      {onBookCoach && accessTier !== 'admin' && (
                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cyan-400/30 bg-cyan-950/30 p-4">
                          <div className="space-y-0.5">
                            <p className="text-sm font-black text-white">Want a Catch-Up Coach to teach this live?</p>
                            <p className="text-xs text-cyan-200">
                              Book a patient 30-min, 1-hr, or 1-wk pilot coach online or nearby.
                            </p>
                          </div>
                          <button
                            onClick={onBookCoach}
                            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-cyan-400 hover:brightness-110 px-4 py-2 text-xs font-black text-slate-950 cursor-pointer"
                          >
                            <Users className="w-4 h-4" />
                            Browse Catch-Up Coaches
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

              {/* TAB 4: PARENT HOME-SUPPORT TIP (ALWAYS OPEN) */}
              {studioTab === 'parent' && (
                <div className="space-y-4">
                  <div className="rounded-3xl border border-[#84E000]/35 bg-[#0E1A33] p-5 sm:p-6 space-y-5 shadow-lg">
                    <div className="flex items-start gap-3">
                      <div className="rounded-2xl bg-[#84E000]/15 border border-[#84E000]/40 p-3 text-[#B8F950] shrink-0">
                        <HeartHandshake className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-black uppercase tracking-wider text-[#B8F950]">
                          5-Minute Home Support Tip · From {activeLesson.originClass}
                        </p>
                        <h4 className="text-lg font-black text-white">
                          {activeLesson.parentTip.title}
                        </h4>
                        <p className="text-xs text-slate-400">
                          No teaching background needed—just a quick everyday check at home.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#081020] p-4 sm:p-5 space-y-3">
                      <p className="text-xs font-black uppercase tracking-wider text-cyan-300">
                        What to Try Tonight
                      </p>
                      <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                        {activeLesson.parentTip.activity}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-amber-400/35 bg-amber-950/25 p-4 space-y-1.5">
                      <p className="text-xs font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        Encouraging Praise to Say
                      </p>
                      <p className="text-sm sm:text-base font-bold text-amber-50 leading-relaxed">
                        “{activeLesson.parentTip.praisePrompt}”
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={buildParentWhatsAppUrl(activeLesson)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:brightness-105 px-5 py-2.5 text-xs sm:text-sm font-black text-slate-950 shadow-lg transition"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Share Tip on WhatsApp
                      </a>
                      {canViewFullNotes ? (
                        <button
                          onClick={() => {
                            playSound.tilePop(2);
                            setShowPrintSheet(true);
                          }}
                          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/15 px-4 py-2.5 text-xs sm:text-sm font-black text-white cursor-pointer"
                        >
                          <Printer className="w-4 h-4" />
                          Print / Save PDF Summary
                        </button>
                      ) : (
                        !isTutorRole &&
                        onBookCoach && (
                          <button
                            onClick={onBookCoach}
                            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-orange-400/45 bg-[#FF5B00]/20 hover:bg-[#FF5B00]/30 px-4 py-2.5 text-xs sm:text-sm font-black text-orange-100 cursor-pointer"
                          >
                            <Users className="w-4 h-4" />
                            Book a Catch-Up Coach
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Inline Printable Summary Modal (ONLY rendered for authorized Coach/Admin) */}
            {canViewFullNotes && showPrintSheet && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 print:static print:bg-white print:p-0">
                <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white text-slate-900 p-6 sm:p-8 shadow-2xl space-y-5 print:max-h-none print:rounded-none print:shadow-none">
                  <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
                    <div>
                      <p className="text-xs font-black uppercase tracking-wider text-orange-600">
                        Student Companion · Foundation Reset Lesson Note (Coach & Admin Copy)
                      </p>
                      <h2 className="text-xl font-black text-slate-950 mt-1">{activeLesson.title}</h2>
                      <p className="text-xs font-bold text-slate-600 mt-0.5">
                        {FOUNDATION_BAND_LABELS[activeLesson.band]} ·{' '}
                        {activeLesson.track === 'reading' ? 'Reading & Literacy' : 'Basic Maths'} · Week{' '}
                        {activeLesson.week} · {activeLesson.level} · From {activeLesson.originClass} ·{' '}
                        {activeLesson.estimatedMinutes} min
                      </p>
                    </div>
                    <div className="flex items-center gap-2 print:hidden">
                      <button
                        onClick={() => window.print()}
                        className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-black text-white cursor-pointer"
                      >
                        <Printer className="w-4 h-4" />
                        Print / PDF
                      </button>
                      <button
                        onClick={() => setShowPrintSheet(false)}
                        aria-label="Close print preview"
                        className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl border border-slate-300 text-slate-700 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-black uppercase text-slate-800">Key Idea</h3>
                    <p className="text-sm text-slate-700 leading-relaxed">{activeLesson.lessonNote.summary}</p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-black uppercase text-slate-800">Core Rules</h3>
                    <ol className="list-decimal list-inside space-y-1 text-sm text-slate-700">
                      {activeLesson.lessonNote.coreRules.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-black uppercase text-slate-800">Worked Examples</h3>
                    {activeLesson.lessonNote.workedExamples.map((ex, i) => (
                      <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1 text-xs">
                        <p className="font-black text-slate-900">
                          {ex.title}: {ex.problem}
                        </p>
                        {ex.steps.map((s, si) => (
                          <p key={si} className="text-slate-700">
                            {si + 1}. {s}
                          </p>
                        ))}
                        <p className="font-black text-emerald-700">Answer: {ex.answer}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs">
                    <p className="font-black text-amber-900">Common Mistake</p>
                    <p className="text-slate-800">
                      <strong>Avoid:</strong> {activeLesson.lessonNote.commonMistake.wrong}
                    </p>
                    <p className="text-slate-800">
                      <strong>Instead:</strong> {activeLesson.lessonNote.commonMistake.right}
                    </p>
                  </div>

                  <div className="space-y-1 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs">
                    <p className="font-black text-emerald-900">
                      Parent Home Tip: {activeLesson.parentTip.title}
                    </p>
                    <p className="text-slate-800">{activeLesson.parentTip.activity}</p>
                    <p className="italic text-emerald-800">“{activeLesson.parentTip.praisePrompt}”</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
