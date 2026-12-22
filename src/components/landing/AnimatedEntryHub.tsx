import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  GraduationCap,
  Users,
  BookOpenCheck,
  Building2,
  Handshake,
  School,
  Baby,
  BookOpen,
  Award,
  ArrowLeft,
  ChevronRight,
  Lock,
  Volume2,
  VolumeX,
  LogIn,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Target,
  Share2,
  MessageCircle
} from 'lucide-react';
import { GuestTrialSession, NigerianClassLevel, StudentBand, UserRole } from '../../types';
import { NEW_STUDENT_TRIAL_DAYS, SECONDARY_CLASS_CARDS } from '../../config/trialPolicy';
import {
  playSound,
  triggerHaptic,
  getSoundMuted,
  toggleSoundMuted
} from '../../utils/audioSynthesis';
import { useBackHandler } from '../../lib/backNavigation';

type EntryStep = 'root' | 'student_band' | 'secondary_class' | 'others';

interface AnimatedEntryHubProps {
  guestTrial: GuestTrialSession | null;
  onSelectStudentClass: (classLevel: NigerianClassLevel, band: StudentBand) => void;
  onSelectPrimaryNursery: () => void;
  onSelectParentGuest: () => void;
  onSelectFoundationReset: (perspective: 'student' | 'parent') => void;
  onSelectRoleOnboarding: (role: UserRole) => void;
  onOpenSignIn: () => void;
  onOpenSaveProgress: () => void;
  onOpenKnowMore?: () => void;
  onOpenShareApp?: () => void;
  onOpenFeedback?: () => void;
  onOpenWhatsAppBooking?: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.04
    }
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.16 }
  }
};

const tileVariants = {
  hidden: { opacity: 0, y: 26, scale: 0.88 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 340,
      damping: 20,
      mass: 0.85
    }
  }
};

export const AnimatedEntryHub: React.FC<AnimatedEntryHubProps> = ({
  guestTrial,
  onSelectStudentClass,
  onSelectPrimaryNursery,
  onSelectParentGuest,
  onSelectFoundationReset,
  onSelectRoleOnboarding,
  onOpenSignIn,
  onOpenSaveProgress,
  onOpenKnowMore,
  onOpenShareApp,
  onOpenFeedback,
  onOpenWhatsAppBooking
}) => {
  const [step, setStep] = useState<EntryStep>('root');
  const [muted, setMuted] = useState<boolean>(() => getSoundMuted());
  const [lockNotice, setLockNotice] = useState<string | null>(null);
  const [showFoundationRolePicker, setShowFoundationRolePicker] = useState<boolean>(false);
  const prefersReducedMotion = useReducedMotion();

  // Hardware/Browser back navigation across grid drill-down levels & picker modal
  useBackHandler(
    showFoundationRolePicker,
    () => {
      playSound.tileTap();
      setShowFoundationRolePicker(false);
    },
    'animated-entry-hub-foundation-picker'
  );
  useBackHandler(
    step !== 'root',
    () => {
      playSound.tileTap();
      setLockNotice(null);
      if (step === 'secondary_class') {
        setStep('student_band');
      } else {
        setStep('root');
      }
    },
    'animated-entry-hub-step'
  );

  // Staggered ascending pop chimes whenever a grid level opens (mirrors StudentDashboard)
  useEffect(() => {
    const count =
      step === 'root' ? 5 : step === 'others' ? 2 : step === 'student_band' ? 4 : 6;
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let i = 0; i < count; i++) {
      const t = setTimeout(() => {
        playSound.tilePop(i);
      }, 65 + i * 75);
      timers.push(t);
    }
    return () => timers.forEach(clearTimeout);
  }, [step]);

  const handleToggleMute = () => {
    const next = toggleSoundMuted();
    setMuted(next);
    if (!next) {
      playSound.tileTap();
    }
  };

  const handleBack = () => {
    playSound.tileTap();
    triggerHaptic('light');
    setLockNotice(null);
    if (step === 'secondary_class') {
      setStep('student_band');
    } else {
      setStep('root');
    }
  };

  const lockedClass =
    guestTrial?.isClassLocked && guestTrial?.lockedClassLevel ? guestTrial.lockedClassLevel : null;

  const handleTapSecondaryClass = (classLevel: NigerianClassLevel) => {
    if (lockedClass && lockedClass !== classLevel) {
      playSound.buzz();
      triggerHaptic('buzz');
      setLockNotice(
        `Your guest trial is locked to ${lockedClass}. Tap ${lockedClass} to continue or save your progress to manage your account.`
      );
      return;
    }
    playSound.tileTap();
    triggerHaptic('medium');
    setTimeout(() => playSound.correct(), 90);
    setLockNotice(null);
    onSelectStudentClass(classLevel, 'secondary');
  };

  const handleTapStudentBand = (band: StudentBand) => {
    playSound.tileTap();
    triggerHaptic('light');
    setLockNotice(null);
    if (band === 'secondary') {
      setStep('secondary_class');
      return;
    }
    if (band === 'primary_nursery') {
      setTimeout(() => playSound.correct(), 90);
      onSelectPrimaryNursery();
      return;
    }
    if (band === 'aspirant') {
      if (lockedClass && lockedClass !== 'University Aspirant') {
        playSound.buzz();
        setLockNotice(
          `Your guest trial is locked to ${lockedClass}. Resume ${lockedClass} or save your progress first.`
        );
        return;
      }
      setTimeout(() => playSound.correct(), 90);
      onSelectStudentClass('University Aspirant', 'aspirant');
    }
  };

  const getBreathingAnimate = (idx: number) => {
    if (prefersReducedMotion) return {};
    return {
      y: [0, idx % 2 === 0 ? -5 : -4, 0],
      scale: [1, 1.022, 1]
    };
  };

  const getBreathingTransition = (idx: number) => ({
    duration: 2.9 + (idx % 3) * 0.45,
    repeat: Infinity,
    ease: 'easeInOut' as const,
    delay: idx * 0.22
  });

  const orangeTileClasses =
    'bg-gradient-to-br from-[#FF5B00] via-[#FF6E1A] to-[#E04F00] text-white border-2 border-white/25 shadow-[0_14px_32px_rgba(255,91,0,0.38)]';
  const limeTileClasses =
    'bg-gradient-to-br from-[#84E000] via-[#84CC16] to-[#65A30D] text-slate-950 border-2 border-white/30 shadow-[0_14px_32px_rgba(132,204,22,0.34)]';

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#081020] via-[#0E1A33] to-[#081020] text-white flex flex-col font-sans relative overflow-x-hidden selection:bg-[#FF5B00] selection:text-white">
      {/* Subtle Ambient Glows */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#FF5B00]/14 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#84CC16]/14 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-2xl mx-auto flex-1 flex flex-col px-4 sm:px-6 pt-4 pb-8 relative z-10">
        {/* Top Bar */}
        <header className="flex items-center justify-between gap-3 py-1">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-11 h-11 relative flex items-center justify-center shrink-0">
              <svg viewBox="0 0 40 40" className="w-full h-full" fill="none" aria-hidden="true">
                <path
                  d="M10 21C10 24 14.5 26.5 20 26.5C25.5 26.5 30 24 30 21"
                  stroke="#84E000"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <polygon points="20,8 35,16 20,24 5,16" fill="#FF5B00" />
                <path
                  d="M32 17.5V24.5"
                  stroke="#84E000"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white leading-tight truncate">
                Student Companion
              </h1>
              <p className="text-[11px] text-slate-400 truncate">
                Instant {NEW_STUDENT_TRIAL_DAYS}-Day Starter Trial · No Sign-Up Wall
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {onOpenShareApp && (
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  onOpenShareApp();
                }}
                aria-label="Share Student Companion"
                title="Share App"
                className="min-h-[40px] px-2.5 sm:px-3 rounded-xl bg-[#84E000]/15 hover:bg-[#84E000]/25 border border-[#84E000]/50 text-xs font-black text-[#84E000] flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Share</span>
              </button>
            )}
            {onOpenFeedback && (
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  onOpenFeedback();
                }}
                aria-label="Contact or send feedback"
                title="Contact & Feedback"
                className="min-h-[40px] px-2.5 sm:px-3 rounded-xl bg-[#FF5B00]/15 hover:bg-[#FF5B00]/25 border border-[#FF5B00]/50 text-xs font-black text-orange-200 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#FF5B00]" />
                <span className="hidden sm:inline">Feedback</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
              className="w-10 h-10 rounded-xl bg-slate-900/90 border border-slate-700/80 hover:border-[#84CC16] flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-[#84E000]" />}
            </button>
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                onOpenSignIn();
              }}
              className="min-h-[40px] px-3 sm:px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-[#FF5B00] text-xs font-bold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-[#FF5B00]" />
              <span>Sign In</span>
            </button>
          </div>
        </header>

        {/* Active Locked Trial Resume Bar (if guest already picked a class earlier) */}
        {lockedClass && (
          <div className="mt-4 p-3.5 rounded-2xl bg-[#101E38]/95 border border-[#84CC16]/50 flex flex-wrap items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-2.5 text-xs">
              <Lock className="w-4 h-4 text-[#84E000] shrink-0" />
              <span className="text-slate-200">
                Active trial locked to <strong className="text-white">{lockedClass}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  onSelectStudentClass(
                    lockedClass,
                    guestTrial?.studentBand ||
                      (lockedClass === 'University Aspirant' ? 'aspirant' : 'secondary')
                  );
                }}
                className="px-3 py-1.5 rounded-xl bg-[#84E000] hover:bg-[#A3E635] text-slate-950 text-xs font-black cursor-pointer transition-colors"
              >
                Resume {lockedClass}
              </button>
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  onOpenSaveProgress();
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer transition-colors"
              >
                Save Progress
              </button>
            </div>
          </div>
        )}

        {/* Heading & Step Navigation */}
        <div className="mt-6 mb-5 space-y-2">
          {step !== 'root' && (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#84E000] hover:text-[#A3E635] transition-colors cursor-pointer mb-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                {step === 'secondary_class' ? 'Back to Student Levels' : 'Back to All Portals'}
              </span>
            </button>
          )}

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
            {step === 'root' && 'Who is using Student Companion today?'}
            {step === 'student_band' && 'Choose your learning stage'}
            {step === 'secondary_class' && 'Pick your exact secondary class'}
            {step === 'others' && 'Institutional & Partner Portals'}
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {step === 'root' &&
              'Tap any tile below to explore lesson notes, quizzes, Benin City tutors, and rate cards immediately.'}
            {step === 'student_band' &&
              `Jump straight into interactive lessons and quizzes with a free ${NEW_STUDENT_TRIAL_DAYS}-day starter trial.`}
            {step === 'secondary_class' &&
              'Tap one of the six classes below to enter right away. Your guest trial locks to your chosen class.'}
            {step === 'others' &&
              'Select your partner or school administration portal to continue.'}
          </p>
        </div>

        {/* Lock Warning Notice if guest taps a different class */}
        {lockNotice && (
          <div className="mb-4 p-3.5 rounded-2xl bg-amber-950/70 border border-amber-500/50 text-amber-100 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-start gap-2">
              <Lock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{lockNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                onOpenSaveProgress();
              }}
              className="px-3 py-1.5 rounded-xl bg-[#FF5B00] hover:bg-[#FF6E1A] text-white text-xs font-black shrink-0 cursor-pointer transition-colors"
            >
              Save My Progress
            </button>
          </div>
        )}

        {/* Animated Breathing & Bouncing Grids */}
        <div className="flex-1 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {/* LEVEL 1: ROOT 4-GRID (Student, Parent, Tutors, Others) */}
            {step === 'root' && (
              <motion.div
                key="root-grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="grid grid-cols-2 gap-4 sm:gap-5"
              >
                {/* 1. STUDENT (Electric Orange) */}
                <motion.div variants={tileVariants}>
                  <motion.button
                    type="button"
                    animate={getBreathingAnimate(0)}
                    transition={getBreathingTransition(0)}
                    whileHover={{ scale: 1.035 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      playSound.tileTap();
                      triggerHaptic('light');
                      setStep('student_band');
                    }}
                    className={`w-full min-h-[172px] sm:min-h-[196px] rounded-3xl p-5 text-left flex flex-col justify-between relative overflow-hidden cursor-pointer select-none ${orangeTileClasses}`}
                  >
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/15 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex items-start justify-between relative z-10">
                      <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-inner">
                        <GraduationCap className="w-7 h-7 text-white" />
                      </div>
                      <ChevronRight className="w-5 h-5 text-white/85" />
                    </div>
                    <div className="relative z-10 space-y-1 mt-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-white/85 block">
                        7-Day Free Trial
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                        Student
                      </h3>
                      <p className="text-xs font-medium text-white/90 leading-snug">
                        Primary · JSS1–SS3 · WAEC, NECO &amp; JAMB
                      </p>
                    </div>
                  </motion.button>
                </motion.div>

                {/* 2. PARENT (Lime Green) */}
                <motion.div variants={tileVariants}>
                  <motion.button
                    type="button"
                    animate={getBreathingAnimate(1)}
                    transition={getBreathingTransition(1)}
                    whileHover={{ scale: 1.035 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      playSound.tileTap();
                      triggerHaptic('medium');
                      setTimeout(() => playSound.correct(), 90);
                      onSelectParentGuest();
                    }}
                    className={`w-full min-h-[172px] sm:min-h-[196px] rounded-3xl p-5 text-left flex flex-col justify-between relative overflow-hidden cursor-pointer select-none ${limeTileClasses}`}
                  >
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/25 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex items-start justify-between relative z-10">
                      <div className="w-12 h-12 rounded-2xl bg-slate-950/15 flex items-center justify-center shadow-inner">
                        <Users className="w-7 h-7 text-slate-950" />
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-950/80" />
                    </div>
                    <div className="relative z-10 space-y-1 mt-4">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900/80 block">
                        Instant Browse
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
                        Parent
                      </h3>
                      <p className="text-xs font-bold text-slate-900/90 leading-snug">
                        Zones · Rate Cards · Verified Tutors
                      </p>
                    </div>
                  </motion.button>
                </motion.div>

                {/* 3. TUTORS (Electric Orange) */}
                <motion.div variants={tileVariants}>
                  <motion.button
                    type="button"
                    animate={getBreathingAnimate(2)}
                    transition={getBreathingTransition(2)}
                    whileHover={{ scale: 1.035 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      playSound.tileTap();
                      triggerHaptic('light');
                      onSelectRoleOnboarding('tutor');
                    }}
                    className={`w-full min-h-[172px] sm:min-h-[196px] rounded-3xl p-5 text-left flex flex-col justify-between relative overflow-hidden cursor-pointer select-none ${orangeTileClasses}`}
                  >
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/15 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex items-start justify-between relative z-10">
                      <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-inner">
                        <BookOpenCheck className="w-7 h-7 text-white" />
                      </div>
                      <ChevronRight className="w-5 h-5 text-white/85" />
                    </div>
                    <div className="relative z-10 space-y-1 mt-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-white/85 block">
                        Teach &amp; Earn
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                        Tutors
                      </h3>
                      <p className="text-xs font-medium text-white/90 leading-snug">
                        Local Zone Dispatch · Verified Payouts
                      </p>
                    </div>
                  </motion.button>
                </motion.div>

                {/* 4. OTHERS (Lime Green) */}
                <motion.div variants={tileVariants}>
                  <motion.button
                    type="button"
                    animate={getBreathingAnimate(3)}
                    transition={getBreathingTransition(3)}
                    whileHover={{ scale: 1.035 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      playSound.tileTap();
                      triggerHaptic('light');
                      setStep('others');
                    }}
                    className={`w-full min-h-[172px] sm:min-h-[196px] rounded-3xl p-5 text-left flex flex-col justify-between relative overflow-hidden cursor-pointer select-none ${limeTileClasses}`}
                  >
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/25 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex items-start justify-between relative z-10">
                      <div className="w-12 h-12 rounded-2xl bg-slate-950/15 flex items-center justify-center shadow-inner">
                        <Building2 className="w-7 h-7 text-slate-950" />
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-950/80" />
                    </div>
                    <div className="relative z-10 space-y-1 mt-4">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900/80 block">
                        Partners &amp; Schools
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
                        Others
                      </h3>
                      <p className="text-xs font-bold text-slate-900/90 leading-snug">
                        Growth Partner · School Admin
                      </p>
                    </div>
                  </motion.button>
                </motion.div>

                {/* 5. FOUNDATION RESET (CATCH-UP) FEATURED ANIMATED TILE */}
                <motion.div variants={tileVariants} className="col-span-2">
                  <motion.button
                    type="button"
                    animate={getBreathingAnimate(4)}
                    transition={getBreathingTransition(4)}
                    whileHover={{ scale: 1.025 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      playSound.tileTap();
                      triggerHaptic('medium');
                      setShowFoundationRolePicker(true);
                    }}
                    className="w-full rounded-3xl p-5 sm:p-6 text-left flex items-center justify-between gap-4 relative overflow-hidden cursor-pointer select-none bg-gradient-to-r from-[#FF5B00] via-[#F97316] to-[#84E000] text-slate-950 border-2 border-white/40 shadow-[0_16px_38px_rgba(255,91,0,0.34)]"
                  >
                    <div className="absolute -top-12 right-12 w-40 h-40 bg-white/25 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex items-center gap-4 relative z-10 min-w-0">
                      <div className="w-14 h-14 rounded-2xl bg-slate-950/20 backdrop-blur-sm flex items-center justify-center shrink-0 shadow-inner">
                        <Target className="w-8 h-8 text-white" />
                      </div>
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] font-black uppercase tracking-wider text-slate-950 bg-white/80 px-2 py-0.5 rounded-lg">
                            New · Primary, JSS 1–3 &amp; SS 1
                          </span>
                          <span className="text-[11px] font-black text-white bg-slate-950/70 px-2 py-0.5 rounded-lg">
                            Zero Termly Fee
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white drop-shadow-xs">
                          Foundation Reset (Catch-Up)
                        </h3>
                        <p className="text-xs font-bold text-slate-950/90 leading-snug">
                          Quick Reading &amp; Basic Maths gap check · Short milestones · Catch-Up Coaches
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-slate-950 shrink-0 relative z-10" />
                  </motion.button>
                </motion.div>

                {onOpenWhatsAppBooking && (
                  <motion.div variants={tileVariants} className="col-span-2">
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        triggerHaptic('light');
                        onOpenWhatsAppBooking();
                      }}
                      className="w-full min-h-[50px] px-4 py-3 rounded-2xl bg-[#10261E] hover:bg-[#16362b] border border-[#25D366]/55 text-emerald-100 text-sm font-black flex items-center justify-between gap-3 cursor-pointer transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5 min-w-0">
                        <span className="w-8 h-8 rounded-xl bg-[#25D366] text-slate-950 flex items-center justify-center shrink-0">
                          <MessageCircle className="w-4 h-4 fill-current" />
                        </span>
                        <span className="truncate">Book a Tutor on WhatsApp</span>
                      </span>
                      <span className="text-xs font-semibold text-emerald-300 whitespace-nowrap shrink-0">
                        Quick match
                      </span>
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* LEVEL 2B: OTHERS SUB-GRID (Growth Partner & School Admin) */}
            {step === 'others' && (
              <motion.div
                key="others-grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
              >
                {/* Growth Partner (Electric Orange) */}
                <motion.div variants={tileVariants}>
                  <motion.button
                    type="button"
                    animate={getBreathingAnimate(0)}
                    transition={getBreathingTransition(0)}
                    whileHover={{ scale: 1.035 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      playSound.tileTap();
                      triggerHaptic('medium');
                      setTimeout(() => playSound.correct(), 90);
                      onSelectRoleOnboarding('growth_partner');
                    }}
                    className={`w-full min-h-[190px] rounded-3xl p-6 text-left flex flex-col justify-between relative overflow-hidden cursor-pointer select-none ${orangeTileClasses}`}
                  >
                    <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/15 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex items-start justify-between relative z-10">
                      <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center shadow-inner">
                        <Handshake className="w-8 h-8 text-white" />
                      </div>
                      <ChevronRight className="w-6 h-6 text-white/85" />
                    </div>
                    <div className="relative z-10 space-y-1.5 mt-5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-white/85 block">
                        10% Lifetime Commission
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                        Growth Partner
                      </h3>
                      <p className="text-xs font-medium text-white/90 leading-relaxed">
                        Earn 10% on student subscriptions with your personal referral code and instant bank withdrawals.
                      </p>
                    </div>
                  </motion.button>
                </motion.div>

                {/* School Admin (Lime Green) */}
                <motion.div variants={tileVariants}>
                  <motion.button
                    type="button"
                    animate={getBreathingAnimate(1)}
                    transition={getBreathingTransition(1)}
                    whileHover={{ scale: 1.035 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      playSound.tileTap();
                      triggerHaptic('medium');
                      setTimeout(() => playSound.correct(), 90);
                      onSelectRoleOnboarding('school_admin');
                    }}
                    className={`w-full min-h-[190px] rounded-3xl p-6 text-left flex flex-col justify-between relative overflow-hidden cursor-pointer select-none ${limeTileClasses}`}
                  >
                    <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/25 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex items-start justify-between relative z-10">
                      <div className="w-14 h-14 rounded-2xl bg-slate-950/15 flex items-center justify-center shadow-inner">
                        <School className="w-8 h-8 text-slate-950" />
                      </div>
                      <ChevronRight className="w-6 h-6 text-slate-950/80" />
                    </div>
                    <div className="relative z-10 space-y-1.5 mt-5">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900/80 block">
                        Principals &amp; Proprietors
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
                        School Admin
                      </h3>
                      <p className="text-xs font-bold text-slate-900/90 leading-relaxed">
                        Issue official school codes, publish teacher lesson notes, and monitor school-wide performance.
                      </p>
                    </div>
                  </motion.button>
                </motion.div>
              </motion.div>
            )}

            {/* LEVEL 2A: STUDENT BANDS (Primary/Nursery, JSS1 - SS3, WAEC/NECO/JAMB) */}
            {step === 'student_band' && (
              <motion.div
                key="student-band-grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="grid grid-cols-1 gap-4"
              >
                {/* 1. Primary / Nursery (Lime Green) */}
                <motion.div variants={tileVariants}>
                  <motion.button
                    type="button"
                    animate={getBreathingAnimate(0)}
                    transition={getBreathingTransition(0)}
                    whileHover={{ scale: 1.025 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleTapStudentBand('primary_nursery')}
                    className={`w-full rounded-3xl p-5 sm:p-6 text-left flex items-center justify-between gap-4 relative overflow-hidden cursor-pointer select-none ${limeTileClasses}`}
                  >
                    <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/25 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="w-14 h-14 rounded-2xl bg-slate-950/15 flex items-center justify-center shrink-0">
                        <Baby className="w-8 h-8 text-slate-950" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900/80 block">
                          Parent Managed · Early Years &amp; Basic 1–6
                        </span>
                        <h3 className="text-2xl font-black tracking-tight text-slate-950">
                          Primary / Nursery
                        </h3>
                        <p className="text-xs font-bold text-slate-900/90">
                          Live Class · Notes &amp; Homework · Attendance · Tutors &amp; Rates
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-slate-950/80 shrink-0 relative z-10" />
                  </motion.button>
                </motion.div>

                {/* 2. JSS1 - SS3 (Electric Orange) */}
                <motion.div variants={tileVariants}>
                  <motion.button
                    type="button"
                    animate={getBreathingAnimate(1)}
                    transition={getBreathingTransition(1)}
                    whileHover={{ scale: 1.025 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleTapStudentBand('secondary')}
                    className={`w-full rounded-3xl p-5 sm:p-6 text-left flex items-center justify-between gap-4 relative overflow-hidden cursor-pointer select-none ${orangeTileClasses}`}
                  >
                    <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/15 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                        <BookOpen className="w-8 h-8 text-white" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-white/85 block">
                          6 Secondary Classes · Choose Your Class
                        </span>
                        <h3 className="text-2xl font-black tracking-tight text-white">
                          JSS1 – SS3
                        </h3>
                        <p className="text-xs font-medium text-white/90">
                          Full NERDC Lesson Notes · Interactive Quizzes · CBT &amp; BECE
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-white/85 shrink-0 relative z-10" />
                  </motion.button>
                </motion.div>

                {/* 3. WAEC / NECO / JAMB (Lime Green) */}
                <motion.div variants={tileVariants}>
                  <motion.button
                    type="button"
                    animate={getBreathingAnimate(2)}
                    transition={getBreathingTransition(2)}
                    whileHover={{ scale: 1.025 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleTapStudentBand('aspirant')}
                    className={`w-full rounded-3xl p-5 sm:p-6 text-left flex items-center justify-between gap-4 relative overflow-hidden cursor-pointer select-none ${limeTileClasses}`}
                  >
                    <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-white/25 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="w-14 h-14 rounded-2xl bg-slate-950/15 flex items-center justify-center shrink-0">
                        <Award className="w-8 h-8 text-slate-950" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900/80 block">
                          Aspirant Hub · Instant {NEW_STUDENT_TRIAL_DAYS}-Day Trial
                        </span>
                        <h3 className="text-2xl font-black tracking-tight text-slate-950">
                          WAEC / NECO / JAMB
                        </h3>
                        <p className="text-xs font-bold text-slate-900/90">
                          15+ Years Past Qs · Mock CBT Simulator · Cutoff Guides
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-slate-950/80 shrink-0 relative z-10" />
                  </motion.button>
                </motion.div>

                {/* 4. FOUNDATION RESET (CATCH-UP) AMONG STUDENT BANDS */}
                <motion.div variants={tileVariants}>
                  <motion.button
                    type="button"
                    animate={getBreathingAnimate(3)}
                    transition={getBreathingTransition(3)}
                    whileHover={{ scale: 1.025 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      playSound.tileTap();
                      triggerHaptic('medium');
                      setTimeout(() => playSound.correct(), 90);
                      onSelectFoundationReset('student');
                    }}
                    className="w-full rounded-3xl p-5 sm:p-6 text-left flex items-center justify-between gap-4 relative overflow-hidden cursor-pointer select-none bg-gradient-to-r from-[#FF5B00] via-[#FF7A1A] to-[#84E000] text-slate-950 border-2 border-white/35 shadow-[0_14px_34px_rgba(255,91,0,0.34)]"
                  >
                    <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-white/25 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="w-14 h-14 rounded-2xl bg-slate-950/20 flex items-center justify-center shrink-0">
                        <Target className="w-8 h-8 text-white" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[11px] font-black uppercase tracking-wider text-slate-950/90 block">
                          Catch-Up Programme · Primary · JSS 1–3 · SS 1 (No Termly Fee)
                        </span>
                        <h3 className="text-2xl font-black tracking-tight text-white">
                          Foundation Reset (Catch-Up)
                        </h3>
                        <p className="text-xs font-bold text-slate-950/90">
                          Quick Reading &amp; Basic Maths check · 2–4 wk Milestones · Guided Back-to-Classwork Steps
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-slate-950 shrink-0 relative z-10" />
                  </motion.button>
                </motion.div>
              </motion.div>
            )}

            {/* LEVEL 3: SIX SECONDARY CLASS CARDS (JSS 1 - SS 3) */}
            {step === 'secondary_class' && (
              <motion.div
                key="secondary-class-grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4"
              >
                {SECONDARY_CLASS_CARDS.map((card, idx) => {
                  const isOrange = card.color === 'orange';
                  const isLockedOut = Boolean(lockedClass && lockedClass !== card.classLevel);
                  const isActiveLocked = Boolean(lockedClass && lockedClass === card.classLevel);

                  return (
                    <motion.div key={card.classLevel} variants={tileVariants}>
                      <motion.button
                        type="button"
                        animate={isLockedOut ? {} : getBreathingAnimate(idx)}
                        transition={getBreathingTransition(idx)}
                        whileHover={isLockedOut ? { scale: 1.0 } : { scale: 1.04 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => handleTapSecondaryClass(card.classLevel)}
                        className={`w-full min-h-[146px] sm:min-h-[164px] rounded-3xl p-4 sm:p-5 text-left flex flex-col justify-between relative overflow-hidden cursor-pointer select-none transition-opacity ${
                          isOrange ? orangeTileClasses : limeTileClasses
                        } ${isLockedOut ? 'opacity-45 grayscale-[35%]' : ''}`}
                      >
                        <div className="absolute -top-8 -right-8 w-24 h-24 bg-white/20 rounded-full blur-xl pointer-events-none" />

                        <div className="flex items-center justify-between gap-1 relative z-10">
                          <span
                            className={`text-[10px] font-black uppercase tracking-wider ${
                              isOrange ? 'text-white/85' : 'text-slate-900/80'
                            }`}
                          >
                            {card.tag}
                          </span>
                          {isLockedOut ? (
                            <Lock
                              className={`w-4 h-4 shrink-0 ${
                                isOrange ? 'text-white/80' : 'text-slate-900/80'
                              }`}
                            />
                          ) : isActiveLocked ? (
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${
                                isOrange ? 'text-white' : 'text-slate-950'
                              }`}
                            />
                          ) : (
                            <Sparkles
                              className={`w-4 h-4 shrink-0 ${
                                isOrange ? 'text-white/80' : 'text-slate-900/75'
                              }`}
                            />
                          )}
                        </div>

                        <div className="relative z-10 mt-3 space-y-1">
                          <h3
                            className={`text-3xl sm:text-4xl font-black tracking-tight leading-none ${
                              isOrange ? 'text-white' : 'text-slate-950'
                            }`}
                          >
                            {card.title}
                          </h3>
                          <p
                            className={`text-[11px] leading-snug ${
                              isOrange ? 'text-white/90 font-medium' : 'text-slate-900/90 font-bold'
                            }`}
                          >
                            {isActiveLocked
                              ? 'Your Active Locked Trial'
                              : isLockedOut
                              ? `Locked to ${lockedClass}`
                              : card.subtitle}
                          </p>
                        </div>
                      </motion.button>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quiet Footer Links */}
        <footer className="mt-8 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#84E000]" />
            <span>NERDC Aligned · Verified Benin City Tutors · Instant Phone + PIN Save</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {onOpenShareApp && (
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  onOpenShareApp();
                }}
                className="text-[#84E000] hover:text-[#A3E635] font-bold cursor-pointer inline-flex items-center gap-1"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share App</span>
              </button>
            )}
            {onOpenFeedback && (
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  onOpenFeedback();
                }}
                className="text-[#FF5B00] hover:text-orange-300 font-bold cursor-pointer inline-flex items-center gap-1"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Contact / Feedback</span>
              </button>
            )}
            {onOpenKnowMore && (
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  onOpenKnowMore();
                }}
                className="text-slate-300 hover:text-white underline font-semibold cursor-pointer"
              >
                About Student Companion
              </button>
            )}
          </div>
        </footer>
      </div>

      {/* Quick Student vs Parent Picker Modal on Landing Foundation Reset Tap */}
      <AnimatePresence>
        {showFoundationRolePicker && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              playSound.tileTap();
              setShowFoundationRolePicker(false);
            }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 14 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-gradient-to-br from-[#0F1E3A] via-[#0B1528] to-[#111E33] border-2 border-[#84E000]/60 p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider bg-[#FF5B00] text-white px-2.5 py-0.5 rounded-lg">
                    <Target className="w-3 h-3" />
                    Foundation Reset (Catch-Up)
                  </span>
                  <h3 className="text-lg font-black text-white tracking-tight">
                    Who is checking in today?
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Pick your view so we tailor the gap check, skill cards, and Catch-Up Coaches for you—no Parent PIN required.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    setShowFoundationRolePicker(false);
                  }}
                  aria-label="Close picker"
                  className="p-1.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-700 cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    playSound.tileTap();
                    triggerHaptic('medium');
                    setTimeout(() => playSound.correct(), 85);
                    setShowFoundationRolePicker(false);
                    onSelectFoundationReset('student');
                  }}
                  className="rounded-2xl p-4 text-left bg-gradient-to-br from-[#84E000] via-[#84CC16] to-[#65A30D] text-slate-950 border-2 border-white/40 shadow-lg space-y-2 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-950/15 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-slate-950" />
                  </div>
                  <div>
                    <span className="text-base font-black block leading-tight">
                      I&apos;m a Student
                    </span>
                    <span className="text-[11px] font-bold text-slate-900/90 block mt-0.5">
                      Take the quick Reading &amp; Maths check and practice cards
                    </span>
                  </div>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    playSound.tileTap();
                    triggerHaptic('medium');
                    setTimeout(() => playSound.correct(), 85);
                    setShowFoundationRolePicker(false);
                    onSelectFoundationReset('parent');
                  }}
                  className="rounded-2xl p-4 text-left bg-gradient-to-br from-[#FF5B00] via-[#FF6E1A] to-[#E04F00] text-white border-2 border-white/30 shadow-lg space-y-2 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-base font-black block leading-tight">
                      I&apos;m a Parent
                    </span>
                    <span className="text-[11px] font-bold text-white/90 block mt-0.5">
                      Assess your child&apos;s gaps &amp; browse vetted Catch-Up Coaches
                    </span>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
