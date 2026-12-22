import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  ReceiptEmailField,
  getSavedGuestReceiptEmail,
  saveGuestReceiptEmail,
  isValidReceiptEmail
} from '../common/ReceiptEmailField';
import { launchWhatsAppTutorBooking } from '../../utils/whatsappBooking';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  GraduationCap,
  HeartHandshake,
  HelpCircle,
  Home,
  Layers,
  MapPin,
  MessageCircle,
  Play,
  Share2,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  Users,
  Video,
  Volume2,
  VolumeX,
  Wallet,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type {
  FoundationCoachCategory,
  FoundationDiagnosticMode,
  FoundationLevel,
  FoundationMilestone,
  FoundationPilotDuration,
  FoundationResetPlan,
  FoundationSubject,
  FoundationTrackSelection,
  Tutor
} from '../../types';
import {
  FOUNDATION_DIAGNOSTIC_QUESTIONS,
  FOUNDATION_ELIGIBLE_CLASSES,
  FOUNDATION_SKILL_CARDS,
  calculateFoundationPilotQuote,
  classLevelToFoundationBand,
  computeFoundationLevelFromScore,
  generateFoundationMilestones,
  getDiagnosticQuestionsForSelection,
  type FoundationSkillCard
} from '../../data/foundationResetData';
import {
  getSoundMuted,
  playSound,
  speakText,
  toggleSoundMuted,
  triggerHaptic
} from '../../utils/audioSynthesis';
import { fetchLivePaystackConfig, prewarmLivePaystackConfig } from '../../utils/paystackConfig';
import { normalizeZoneId } from '../../utils/zonePricing';

type FoundationViewTab = 'overview' | 'diagnostic' | 'milestones' | 'lessons' | 'mentors';

const COACH_CATEGORY_LABELS: Record<FoundationCoachCategory, string> = {
  nursery_primary: 'Nursery / Primary',
  jss: 'JSS',
  ss: 'SS'
};

interface FoundationResetWorkspaceProps {
  defaultClassLevel?: string;
  defaultLearnerName?: string;
  initialSubTab?: FoundationViewTab;
  launchPerspective?: 'student' | 'parent';
  onBack?: () => void;
  showGuestBanner?: boolean;
  sourceContext?: string;
}

const TRACK_LABELS: Record<FoundationTrackSelection, string> = {
  reading: 'Reading & Literacy',
  maths: 'Basic Maths & Algebra',
  both: 'Reading + Maths Together'
};

export const FoundationResetWorkspace: React.FC<FoundationResetWorkspaceProps> = ({
  defaultClassLevel,
  defaultLearnerName,
  initialSubTab,
  launchPerspective,
  onBack,
  showGuestBanner = false,
  sourceContext = 'foundation_reset_workspace'
}) => {
  const {
    currentUserProfile,
    student,
    isAuthenticated,
    isGuestSession,
    registeredTutors,
    refreshPublicTutors,
    parentWallet,
    createTutorBooking,
    activeFoundationPlan,
    foundationCheckIns,
    saveFoundationResetPlan,
    openSaveProgressModal,
    openShareModal,
    openContactFeedbackModal
  } = useApp();

  const shouldReduceMotion = useReducedMotion();
  const [soundMuted, setSoundMuted] = useState<boolean>(() => getSoundMuted());

  const initialClass = useMemo(() => {
    const planClass = activeFoundationPlan?.schoolClass;
    if (planClass && FOUNDATION_ELIGIBLE_CLASSES.includes(planClass as any)) return planClass;
    if (defaultClassLevel && FOUNDATION_ELIGIBLE_CLASSES.includes(defaultClassLevel as any)) {
      return defaultClassLevel;
    }
    if (student?.classLevel && FOUNDATION_ELIGIBLE_CLASSES.includes(student.classLevel as any)) {
      return student.classLevel;
    }
    return 'JSS 1';
  }, [activeFoundationPlan?.schoolClass, defaultClassLevel, student?.classLevel]);

  const [subTab, setSubTab] = useState<FoundationViewTab>(() => {
    if (initialSubTab) return initialSubTab;
    return activeFoundationPlan ? 'milestones' : 'overview';
  });

  // Setup state
  const [learnerName, setLearnerName] = useState<string>(
    activeFoundationPlan?.learnerName || defaultLearnerName || student?.name || currentUserProfile?.fullName || ''
  );
  const [schoolClass, setSchoolClass] = useState<string>(initialClass);
  const [selectedTrack, setSelectedTrack] = useState<FoundationTrackSelection>(
    activeFoundationPlan?.selectedTrack || 'both'
  );

  // Diagnostic Runner State
  const [diagnosticIndex, setDiagnosticIndex] = useState<number>(0);
  const [diagnosticAnswers, setDiagnosticAnswers] = useState<Record<string, number>>({});
  const [revealedDiagnosticId, setRevealedDiagnosticId] = useState<string | null>(null);
  const [diagnosticSavedBanner, setDiagnosticSavedBanner] = useState<string | null>(null);

  // Skill Lesson Filter + Interactive Practice State
  const [lessonTrackFilter, setLessonTrackFilter] = useState<'all' | FoundationSubject>('all');
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [practiceSelections, setPracticeSelections] = useState<Record<string, number>>({});

  // Catch-Up Coaches Filter & Pilot Booking Drawer State
  const [mentorTrackFilter, setMentorTrackFilter] = useState<'all' | FoundationSubject>('all');
  const [coachLevelFilter, setCoachLevelFilter] = useState<'all' | FoundationCoachCategory>('all');
  const [mentorSearch, setMentorSearch] = useState<string>('');
  const [bookingTutor, setBookingTutor] = useState<Tutor | null>(null);
  const [pilotMode, setPilotMode] = useState<'online' | 'offline'>(
    activeFoundationPlan?.preferredSessionMode || 'online'
  );
  const [pilotDuration, setPilotDuration] = useState<FoundationPilotDuration>(
    activeFoundationPlan?.preferredDuration || '1_hr'
  );
  const [pilotDate, setPilotDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [pilotTimeSlot, setPilotTimeSlot] = useState<string>('4:00 PM');
  const [paymentMethod, setPaymentMethod] = useState<'escrow_wallet' | 'paystack_live'>('escrow_wallet');
  const [guestReceiptEmail, setGuestReceiptEmail] = useState<string>(() => getSavedGuestReceiptEmail());
  const [parentPinInput, setParentPinInput] = useState<string>('');
  const [bookingBusy, setBookingBusy] = useState<boolean>(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingConfirmedMsg, setBookingConfirmedMsg] = useState<string | null>(null);

  const band = useMemo(() => classLevelToFoundationBand(schoolClass), [schoolClass]);
  const diagnosticQuestions = useMemo(
    () => getDiagnosticQuestionsForSelection(band, selectedTrack),
    [band, selectedTrack]
  );

  const handleToggleMute = () => {
    const nextMuted = toggleSoundMuted();
    setSoundMuted(nextMuted);
    if (!nextMuted) playSound.tilePop(2);
  };

  const switchSubTab = (tab: FoundationViewTab, idx = 0) => {
    playSound.tilePop(idx);
    triggerHaptic('light');
    setSubTab(tab);
    if (tab === 'mentors') {
      void refreshPublicTutors();
    }
  };

  // Start Quick Gap Check
  const startQuickDiagnostic = () => {
    playSound.noteOpen();
    triggerHaptic('medium');
    setDiagnosticIndex(0);
    setDiagnosticAnswers({});
    setRevealedDiagnosticId(null);
    setDiagnosticSavedBanner(null);
    setSubTab('diagnostic');
  };

  // Option B: Assign starting plan & let Catch-Up Coach run baseline check in Session 1
  const chooseCheckDuringSessionOne = async () => {
    playSound.levelUp();
    triggerHaptic('medium');
    const cleanName = learnerName.trim() || student?.name || currentUserProfile?.fullName || 'Learner';
    const readingLvl: FoundationLevel | undefined =
      selectedTrack === 'reading' || selectedTrack === 'both' ? 'Level 1' : undefined;
    const mathsLvl: FoundationLevel | undefined =
      selectedTrack === 'maths' || selectedTrack === 'both' ? 'Level 1' : undefined;

    const milestones = generateFoundationMilestones({
      schoolClass,
      selectedTrack,
      readingLevel: readingLvl,
      mathsLevel: mathsLvl
    });

    await saveFoundationResetPlan({
      id: activeFoundationPlan?.id,
      learnerName: cleanName,
      schoolClass,
      band,
      selectedTrack,
      diagnosticMode: 'during_first_session',
      readingLevel: readingLvl,
      mathsLevel: mathsLvl,
      milestones,
      assignedTutorIds: activeFoundationPlan?.assignedTutorIds || [],
      preferredSessionMode: pilotMode,
      preferredDuration: pilotDuration
    });

    setDiagnosticSavedBanner(
      `Ready! Your Catch-Up Coach will do the quick starting check with ${cleanName} in Session 1.`
    );
    setSubTab('milestones');
  };

  const handleDiagnosticAnswer = (questionId: string, optionIdx: number, isCorrect: boolean) => {
    if (diagnosticAnswers[questionId] !== undefined) return;
    setDiagnosticAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    setRevealedDiagnosticId(questionId);
    if (isCorrect) {
      playSound.correct();
      triggerHaptic('light');
    } else {
      playSound.incorrect();
      triggerHaptic('light');
    }
  };

  const finishQuickDiagnostic = async () => {
    const readQs = diagnosticQuestions.filter((q) => q.track === 'reading');
    const mathQs = diagnosticQuestions.filter((q) => q.track === 'maths');

    const readCorrect = readQs.filter((q) => diagnosticAnswers[q.id] === q.correctAnswer).length;
    const mathCorrect = mathQs.filter((q) => diagnosticAnswers[q.id] === q.correctAnswer).length;

    const readingLvl =
      selectedTrack === 'reading' || selectedTrack === 'both'
        ? computeFoundationLevelFromScore(readCorrect, readQs.length)
        : undefined;
    const mathsLvl =
      selectedTrack === 'maths' || selectedTrack === 'both'
        ? computeFoundationLevelFromScore(mathCorrect, mathQs.length)
        : undefined;

    const milestones = generateFoundationMilestones({
      schoolClass,
      selectedTrack,
      readingLevel: readingLvl,
      mathsLevel: mathsLvl
    });

    const cleanName = learnerName.trim() || student?.name || currentUserProfile?.fullName || 'Learner';
    await saveFoundationResetPlan({
      id: activeFoundationPlan?.id,
      learnerName: cleanName,
      schoolClass,
      band,
      selectedTrack,
      diagnosticMode: 'self_check',
      readingLevel: readingLvl,
      mathsLevel: mathsLvl,
      readingScore: readQs.length > 0 ? readCorrect : undefined,
      readingTotal: readQs.length > 0 ? readQs.length : undefined,
      mathsScore: mathQs.length > 0 ? mathCorrect : undefined,
      mathsTotal: mathQs.length > 0 ? mathQs.length : undefined,
      milestones,
      assignedTutorIds: activeFoundationPlan?.assignedTutorIds || [],
      preferredSessionMode: pilotMode,
      preferredDuration: pilotDuration
    });

    playSound.levelUp();
    triggerHaptic('medium');
    if (!shouldReduceMotion) {
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.72 },
        colors: ['#FF5B00', '#84E000', '#0EA5E9', '#FACC15']
      });
    }

    setDiagnosticSavedBanner(
      `Quick Check complete for ${cleanName}! Starting milestone plan is ready below.`
    );
    setSubTab('milestones');
  };

  // Current displayed milestones & levels (active saved plan or live default preview)
  const displayPlan: FoundationResetPlan = useMemo(() => {
    if (activeFoundationPlan) return activeFoundationPlan;
    const previewMilestones = generateFoundationMilestones({
      schoolClass,
      selectedTrack,
      readingLevel: selectedTrack === 'maths' ? undefined : 'Level 1',
      mathsLevel: selectedTrack === 'reading' ? undefined : 'Level 1'
    });
    return {
      id: 'preview',
      ownerId: 'guest',
      learnerName: learnerName.trim() || 'Your Learner',
      schoolClass,
      band,
      selectedTrack,
      diagnosticMode: 'self_check',
      readingLevel: selectedTrack === 'maths' ? undefined : 'Level 1',
      mathsLevel: selectedTrack === 'reading' ? undefined : 'Level 1',
      milestones: previewMilestones,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }, [activeFoundationPlan, schoolClass, band, selectedTrack, learnerName]);

  const completedCount = displayPlan.milestones.filter((m) => m.status === 'completed').length;
  const totalMilestones = displayPlan.milestones.length;

  const relevantCheckIns = useMemo(() => {
    if (!activeFoundationPlan) return foundationCheckIns;
    return foundationCheckIns.filter(
      (c) =>
        c.planId === activeFoundationPlan.id ||
        (currentUserProfile?.id && (c.learnerId === currentUserProfile.id || c.parentId === currentUserProfile.id))
    );
  }, [foundationCheckIns, activeFoundationPlan, currentUserProfile?.id]);

  // Open a specific Skill Card from a Milestone
  const openSkillCard = (skillCardId: string) => {
    playSound.noteOpen();
    setExpandedCardId(skillCardId);
    const found = FOUNDATION_SKILL_CARDS.find((c) => c.id === skillCardId);
    if (found) setLessonTrackFilter(found.track);
    setSubTab('lessons');
  };

  const filteredSkillCards: FoundationSkillCard[] = useMemo(() => {
    return FOUNDATION_SKILL_CARDS.filter((c) => {
      if (lessonTrackFilter !== 'all' && c.track !== lessonTrackFilter) return false;
      if (lessonTrackFilter === 'all' && displayPlan.selectedTrack !== 'both') {
        return c.track === displayPlan.selectedTrack;
      }
      return true;
    });
  }, [lessonTrackFilter, displayPlan.selectedTrack]);

  // Approved Catch-Up Coaches ONLY (strictly curated by Super Admin)
  const userZoneId = normalizeZoneId(
    currentUserProfile?.parentData?.zoneId || currentUserProfile?.studentData?.zoneId || student?.zoneId
  );
  const userZoneTier =
    currentUserProfile?.parentData?.zoneTier ||
    currentUserProfile?.studentData?.zoneTier ||
    student?.zoneTier ||
    'STANDARD_URBAN';

  const approvedCatchUpMentors = useMemo(() => {
    const queryLower = mentorSearch.trim().toLowerCase();
    const list = registeredTutors.filter((t) => {
      if (!t.foundationResetApproved) return false;
      const tutorSubjects: FoundationSubject[] =
        Array.isArray(t.foundationSubjects) && t.foundationSubjects.length > 0
          ? t.foundationSubjects
          : ['reading', 'maths'];
      if (mentorTrackFilter !== 'all' && !tutorSubjects.includes(mentorTrackFilter)) return false;

      const tutorLevels: FoundationCoachCategory[] =
        Array.isArray(t.foundationLevels) && t.foundationLevels.length > 0
          ? t.foundationLevels
          : ['nursery_primary', 'jss', 'ss'];
      if (coachLevelFilter !== 'all' && !tutorLevels.includes(coachLevelFilter)) return false;

      if (queryLower) {
        const hay = `${t.name} ${t.location} ${t.state} ${t.zoneName || ''} ${t.subjects.join(' ')}`.toLowerCase();
        if (!hay.includes(queryLower)) return false;
      }
      return true;
    });

    // Sort: matching zone first, then NIN verified, then rating
    return list.sort((a, b) => {
      const aZoneMatch = userZoneId && normalizeZoneId(a.zoneId) === userZoneId ? 1 : 0;
      const bZoneMatch = userZoneId && normalizeZoneId(b.zoneId) === userZoneId ? 1 : 0;
      if (aZoneMatch !== bZoneMatch) return bZoneMatch - aZoneMatch;
      if (a.isNinVerified !== b.isNinVerified) return a.isNinVerified ? -1 : 1;
      return (b.rating || 5) - (a.rating || 5);
    });
  }, [registeredTutors, mentorTrackFilter, coachLevelFilter, mentorSearch, userZoneId]);

  const activeQuote = useMemo(
    () =>
      calculateFoundationPilotQuote({
        duration: pilotDuration,
        mode: pilotMode,
        zoneTier: bookingTutor?.zoneTier || userZoneTier,
        schoolClass: displayPlan.schoolClass
      }),
    [pilotDuration, pilotMode, bookingTutor?.zoneTier, userZoneTier, displayPlan.schoolClass]
  );

  const openPilotBookingModal = (tutor: Tutor) => {
    playSound.tilePop(1);
    triggerHaptic('medium');
    setBookingTutor(tutor);
    setBookingError(null);
    setBookingConfirmedMsg(null);
    prewarmLivePaystackConfig();
  };

  const handleConfirmPilotBooking = async () => {
    if (!bookingTutor) return;

    // Frictionless guest prompt -> save progress before booking
    if (!isAuthenticated || isGuestSession) {
      await saveFoundationResetPlan({
        id: activeFoundationPlan?.id,
        learnerName: displayPlan.learnerName,
        schoolClass: displayPlan.schoolClass,
        band: displayPlan.band,
        selectedTrack: displayPlan.selectedTrack,
        diagnosticMode: displayPlan.diagnosticMode,
        readingLevel: displayPlan.readingLevel,
        mathsLevel: displayPlan.mathsLevel,
        milestones: displayPlan.milestones,
        preferredSessionMode: pilotMode,
        preferredDuration: pilotDuration
      });
      setBookingTutor(null);
      openSaveProgressModal(
        `Save your Foundation Reset plan with Phone + 4-digit PIN to confirm your ${activeQuote.label} with ${bookingTutor.name}. Zero termly access fee applies.`,
        'parent'
      );
      return;
    }

    setBookingError(null);

    const startDt = new Date(`${pilotDate}T${pilotTimeSlot === '10:00 AM' ? '10:00:00' : pilotTimeSlot === '2:00 PM' ? '14:00:00' : '16:00:00'}`);
    const endDt = new Date(startDt.getTime() + activeQuote.durationMinPerSession * 60000);
    const subjectLabel = `Foundation Reset (${TRACK_LABELS[displayPlan.selectedTrack]})`;
    const bookingType: 'online' | 'physical' = pilotMode === 'online' ? 'online' : 'physical';

    const finalizeBooking = async (gateway: 'parent_escrow_wallet' | 'paystack_live', payRef?: string) => {
      const created = createTutorBooking({
        tutorId: bookingTutor.id,
        tutorName: bookingTutor.name,
        tutorPhoto: bookingTutor.avatarUrl,
        studentId: currentUserProfile?.id || student?.id || 'learner',
        studentName: displayPlan.learnerName || currentUserProfile?.fullName || 'Learner',
        subject: subjectLabel,
        topic: `${activeQuote.label} • ${displayPlan.schoolClass} • ${
          displayPlan.milestones.find((m) => m.status === 'current_focus')?.title || 'Core Basics Catch-Up'
        }`,
        bookingType,
        date: pilotDate,
        timeSlot: `${pilotTimeSlot} (${activeQuote.label})`,
        scheduledStartIso: Number.isNaN(startDt.getTime()) ? new Date().toISOString() : startDt.toISOString(),
        scheduledEndIso: Number.isNaN(endDt.getTime()) ? new Date(Date.now() + 3600000).toISOString() : endDt.toISOString(),
        amountNaira: activeQuote.totalNaira,
        paymentGateway: gateway,
        paymentReference: payRef,
        parentPin: parentPinInput.trim() || undefined
      });

      if (!created) {
        playSound.buzz();
        setBookingError('Booking authorization failed. Verify wallet balance or Parent PIN.');
        return false;
      }

      // Attach mentor to learner's Foundation Reset plan so check-ins appear directly in Tutor Portal
      await saveFoundationResetPlan({
        id: activeFoundationPlan?.id,
        learnerName: displayPlan.learnerName,
        schoolClass: displayPlan.schoolClass,
        band: displayPlan.band,
        selectedTrack: displayPlan.selectedTrack,
        diagnosticMode: displayPlan.diagnosticMode,
        readingLevel: displayPlan.readingLevel,
        mathsLevel: displayPlan.mathsLevel,
        milestones: displayPlan.milestones,
        assignedTutorIds: Array.from(new Set([...(displayPlan.assignedTutorIds || []), bookingTutor.id])),
        preferredSessionMode: pilotMode,
        preferredDuration: pilotDuration
      });

      playSound.levelUp();
      triggerHaptic('medium');
      if (!shouldReduceMotion) {
        confetti({
          particleCount: 65,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#FF5B00', '#84E000', '#0EA5E9']
        });
      }
      setBookingConfirmedMsg(
        `Booked ${activeQuote.label} with ${bookingTutor.name} for ${pilotDate} at ${pilotTimeSlot}. Zero termly fee charged!`
      );
      return true;
    };

    if (paymentMethod === 'escrow_wallet') {
      if (parentWallet.balanceNaira < activeQuote.totalNaira) {
        playSound.buzz();
        setBookingError(
          `Wallet balance (₦${parentWallet.balanceNaira.toLocaleString()}) is below ₦${activeQuote.totalNaira.toLocaleString()}. Switch to Paystack Card/Transfer or fund wallet.`
        );
        return;
      }
      setBookingBusy(true);
      await finalizeBooking('parent_escrow_wallet');
      setBookingBusy(false);
      return;
    }

    // Paystack Live Checkout
    if (typeof (window as any).PaystackPop === 'undefined') {
      playSound.buzz();
      setBookingError('Paystack payment gateway is still loading. Please retry in a moment.');
      return;
    }

    const profileEmail = (currentUserProfile?.email || '').trim();
    const payerEmail = profileEmail || guestReceiptEmail.trim();
    if (!isValidReceiptEmail(payerEmail)) {
      playSound.buzz();
      setBookingError('Please enter a valid receipt email address below for Paystack checkout.');
      return;
    }
    if (!profileEmail) {
      saveGuestReceiptEmail(payerEmail);
    }

    setBookingBusy(true);
    const paystackCfg = await fetchLivePaystackConfig();
    if (paystackCfg.status !== 'live' || !paystackCfg.publicKey) {
      playSound.buzz();
      setBookingError(paystackCfg.errorMessage || 'Live Paystack checkout is temporarily unavailable.');
      setBookingBusy(false);
      return;
    }

    const txRef = `PSTK_FR_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    try {
      const handler = (window as any).PaystackPop.setup({
        key: paystackCfg.publicKey,
        email: payerEmail,
        amount: Math.round(activeQuote.totalNaira * 100),
        currency: 'NGN',
        ref: txRef,
        channels: ['card', 'bank', 'ussd', 'bank_transfer'],
        callback: (response: { reference: string }) => {
          (async () => {
            try {
              const verifyRes = await fetch('/api/paystack/verify-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  reference: response.reference,
                  amountNaira: activeQuote.totalNaira,
                  email: payerEmail,
                  studentId: currentUserProfile?.id || student?.id,
                  studentName: displayPlan.learnerName,
                  tutorId: bookingTutor.id,
                  tutorName: bookingTutor.name,
                  purpose: 'tutor_booking_payment'
                })
              });
              const verifyData = await verifyRes.json().catch(() => null);
              if (!verifyRes.ok || !verifyData?.success) {
                playSound.buzz();
                setBookingError(verifyData?.error || 'Could not verify Paystack payment.');
                setBookingBusy(false);
                return;
              }
              await finalizeBooking('paystack_live', response.reference);
            } catch {
              setBookingError('Error confirming Paystack payment.');
            } finally {
              setBookingBusy(false);
            }
          })();
        },
        onClose: () => {
          setBookingBusy(false);
        }
      });
      handler.openIframe();
    } catch {
      setBookingError('Could not launch Paystack checkout.');
      setBookingBusy(false);
    }
  };

  const currentDiagQ = diagnosticQuestions[diagnosticIndex];
  const answeredCount = Object.keys(diagnosticAnswers).length;

  return (
    <div className="space-y-5 text-white">
      {/* Bright Animated Hero Banner */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="relative overflow-hidden rounded-3xl border border-orange-400/40 bg-gradient-to-br from-[#FF5B00]/25 via-[#0E1A33] to-[#84E000]/20 p-5 sm:p-6 shadow-[0_18px_50px_rgba(255,91,0,0.2)]"
      >
        <div
          className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full blur-3xl opacity-35"
          style={{ background: 'radial-gradient(circle, #FF5B00, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full blur-3xl opacity-30"
          style={{ background: 'radial-gradient(circle, #84E000, transparent 70%)' }}
        />

        <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              {onBack && (
                <button
                  onClick={() => {
                    playSound.tileTap();
                    onBack();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-extrabold text-white transition whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF5B00] to-amber-500 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow-lg">
                <Sparkles className="w-3.5 h-3.5" />
                Foundation Reset (Catch-Up)
              </span>
              <span className="inline-flex items-center gap-1 rounded-xl border border-[#84E000]/50 bg-[#84E000]/15 px-2.5 py-1 text-[11px] font-extrabold text-[#B8F950]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Primary • JSS 1–3 • SS 1
              </span>
              <span className="inline-flex items-center gap-1 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-1 text-[11px] font-extrabold text-cyan-200">
                No Termly Access Fee
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Rebuild Missed Reading & Basic Maths Step by Step
            </h2>
            <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
              Missed a few school basics? Take a 2-minute starting check, follow short milestones, practice simple
              back-step rules, and book a vetted <strong className="text-[#B8F950]">Catch-Up Coach</strong> online or
              nearby—without any termly access fee.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handleToggleMute}
              title={soundMuted ? 'Turn Sound On' : 'Mute Sounds'}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-extrabold text-white transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              {soundMuted ? <VolumeX className="w-4 h-4 text-amber-300" /> : <Volume2 className="w-4 h-4 text-[#84E000]" />}
              {soundMuted ? 'Sound Off' : 'Sound On'}
            </button>

            <button
              onClick={() => {
                playSound.tilePop(3);
                openShareModal({
                  mode: activeFoundationPlan ? 'progress' : 'app',
                  title: activeFoundationPlan ? 'Share Foundation Reset Progress' : 'Share Student Companion App',
                  headline: activeFoundationPlan
                    ? `${displayPlan.learnerName} is rebuilding ${TRACK_LABELS[displayPlan.selectedTrack]}!`
                    : 'Foundation Reset (Catch-Up) on Student Companion',
                  subtitle: activeFoundationPlan
                    ? `${displayPlan.schoolClass} • ${completedCount}/${totalMilestones} catch-up milestones completed`
                    : 'Quick gap checks, step-by-step lessons & Catch-Up Coaches for Primary, JSS 1–3 & SS 1',
                  highlightStat: activeFoundationPlan
                    ? `${displayPlan.readingLevel || ''} ${displayPlan.mathsLevel || ''}`.trim() || 'Catch-Up Active'
                    : 'No Termly Fee Pilot'
                });
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#84E000] to-emerald-500 hover:brightness-110 px-3.5 py-2 text-xs font-black text-slate-950 shadow-lg transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>

            <button
              onClick={() => {
                playSound.tilePop(4);
                openContactFeedbackModal(sourceContext);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/50 bg-amber-500/20 hover:bg-amber-500/30 px-3.5 py-2 text-xs font-black text-amber-200 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              Contact / Feedback
            </button>
          </div>
        </div>

        {/* Sub-Navigation Pills */}
        <div className="relative z-10 mt-5 flex flex-wrap gap-2">
          {(
            [
              { id: 'overview', label: '1. Start & Track', icon: Compass },
              { id: 'diagnostic', label: '2. Quick Gap Check', icon: Target },
              { id: 'milestones', label: '3. Milestones & Wins', icon: Award },
              { id: 'lessons', label: '4. Skill Cards & Guide', icon: BookOpen },
              { id: 'mentors', label: '5. Catch-Up Coaches', icon: Users }
            ] as Array<{ id: FoundationViewTab; label: string; icon: React.ComponentType<any> }>
          ).map((tabItem, idx) => {
            const Icon = tabItem.icon;
            const active = subTab === tabItem.id;
            return (
              <motion.button
                key={tabItem.id}
                whileTap={{ scale: 0.97 }}
                onClick={() => switchSubTab(tabItem.id, idx)}
                className={`inline-flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-black transition whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#FF5B00] to-amber-500 text-white shadow-[0_6px_20px_rgba(255,91,0,0.45)]'
                    : 'bg-[#081020]/75 border border-white/10 text-slate-300 hover:border-white/30 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tabItem.label}
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Guest Save Progress Callout */}
      {(showGuestBanner || !isAuthenticated || isGuestSession) && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#84E000]/40 bg-gradient-to-r from-[#84E000]/15 via-emerald-950/50 to-cyan-950/50 px-4 py-3"
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 rounded-xl bg-[#84E000]/20 p-2 text-[#B8F950] shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-black text-white">
                Preview the full Quick Check & Milestone Plan free—no card or termly fee!
              </p>
              <p className="text-xs text-slate-300">
                Save your level and weekly milestones anytime using just your Phone number + a 4-digit PIN.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              playSound.tileTap();
              openSaveProgressModal(
                'Save your Foundation Reset level and weekly milestones using your Phone + 4-digit PIN.',
                launchPerspective || (currentUserProfile?.role === 'parent' ? 'parent' : 'student')
              );
            }}
            className="rounded-xl bg-[#84E000] hover:brightness-110 px-4 py-2 text-xs font-black text-slate-950 shadow-md transition whitespace-nowrap shrink-0 cursor-pointer"
          >
            Save Progress Free
          </button>
        </motion.div>
      )}

      {diagnosticSavedBanner && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-400/50 bg-emerald-500/15 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-100"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#84E000] shrink-0" />
            {diagnosticSavedBanner}
          </span>
          <button
            onClick={() => setDiagnosticSavedBanner(null)}
            className="text-emerald-200 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {/* ================================================================= */}
        {/* SUB-TAB 1: OVERVIEW & TRACK PICKER                                */}
        {/* ================================================================= */}
        {subTab === 'overview' && (
          <motion.div
            key="overview"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-5"
          >
            {/* 4 Plain-Language Program Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                {
                  step: 'Step 1',
                  title: 'Quick Starting Check',
                  body: 'Takes 2–3 minutes now (or your Catch-Up Coach does it gently in Session 1) to find Level 1, 2, or 3.',
                  color: 'from-[#FF5B00]/25 to-amber-500/10 border-orange-500/40',
                  iconBg: 'bg-[#FF5B00] text-white',
                  icon: Target
                },
                {
                  step: 'Step 2',
                  title: 'Short 2–4 Week Targets',
                  body: 'Clear goals marked Current Focus, Completed, and Next Up—so catch-up progress is always visible.',
                  color: 'from-[#84E000]/20 to-emerald-500/10 border-[#84E000]/40',
                  iconBg: 'bg-[#84E000] text-slate-950',
                  icon: Award
                },
                {
                  step: 'Step 3',
                  title: 'Back-Step Mini-Lessons',
                  body: 'Rebuilds missed phonics, fractions, word sums, or algebra simply and connects right back to classwork.',
                  color: 'from-cyan-500/20 to-blue-500/10 border-cyan-400/40',
                  iconBg: 'bg-cyan-400 text-slate-950',
                  icon: BookOpen
                },
                {
                  step: 'Step 4',
                  title: 'Online or Nearby Coaches',
                  body: 'Book 30-min, 1-hr, or 1-wk pilot support directly with curated Catch-Up Coaches. No termly access fee.',
                  color: 'from-violet-500/20 to-fuchsia-500/10 border-violet-400/40',
                  iconBg: 'bg-violet-500 text-white',
                  icon: Users
                }
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    className={`rounded-2xl border bg-gradient-to-br ${card.color} p-4 shadow-lg`}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[11px] font-black uppercase tracking-wider text-slate-300">
                        {card.step}
                      </span>
                      <div className={`rounded-xl p-2 ${card.iconBg} shadow`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-sm font-black text-white mb-1">{card.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{card.body}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Interactive Track & Class Builder */}
            <div className="rounded-3xl border border-white/15 bg-[#0E1A33]/95 p-5 sm:p-6 space-y-5 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-black text-white">Set Up Your Catch-Up Track</h3>
                  <p className="text-xs text-slate-300">
                    Pick the learner’s current school class and choose Reading, Basic Maths, or both together.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 px-3 py-1.5 text-xs font-black text-emerald-300 whitespace-nowrap shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                  Pilot Access Fee: ₦0
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-200 mb-1.5">
                    Learner’s First Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={learnerName}
                    onChange={(e) => setLearnerName(e.target.value)}
                    placeholder="e.g., Chisom or Tobi"
                    className="w-full rounded-xl border border-white/15 bg-[#081020] px-3.5 py-2.5 text-sm font-bold text-white placeholder:text-slate-500 focus:border-[#FF5B00] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-200 mb-1.5">
                    Current School Class (Primary, JSS 1–3, or SS 1)
                  </label>
                  <select
                    value={schoolClass}
                    onChange={(e) => {
                      playSound.tilePop(1);
                      setSchoolClass(e.target.value);
                    }}
                    className="w-full rounded-xl border border-white/15 bg-[#081020] px-3.5 py-2.5 text-sm font-bold text-white focus:border-[#84E000] focus:outline-none"
                  >
                    {FOUNDATION_ELIGIBLE_CLASSES.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <p className="text-xs font-extrabold text-slate-200 mb-2">
                  Which foundation area does the learner need help with?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(
                    [
                      {
                        id: 'reading',
                        title: 'Reading & Literacy',
                        desc: 'Word sounds, smooth reading, comprehension & clear written answers.',
                        accent: 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                      },
                      {
                        id: 'maths',
                        title: 'Basic Maths & Algebra',
                        desc: 'Number steps, fractions, word problems & early x-equations.',
                        accent: 'border-[#84E000] bg-[#84E000]/20 text-[#C7FB76]'
                      },
                      {
                        id: 'both',
                        title: 'Both Tracks Together',
                        desc: 'Balanced Reading + Basic Maths milestones side by side.',
                        accent: 'border-[#FF5B00] bg-[#FF5B00]/20 text-orange-100'
                      }
                    ] as const
                  ).map((opt) => {
                    const isSelected = selectedTrack === opt.id;
                    return (
                      <motion.button
                        key={opt.id}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          playSound.tilePop(2);
                          triggerHaptic('light');
                          setSelectedTrack(opt.id);
                        }}
                        className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
                          isSelected
                            ? `${opt.accent} shadow-lg ring-2 ring-white/25`
                            : 'border-white/10 bg-[#081020]/80 text-slate-300 hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-sm font-black text-white">{opt.title}</span>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-[#84E000] shrink-0" />}
                        </div>
                        <p className="text-xs opacity-90 leading-relaxed">{opt.desc}</p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.button
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={startQuickDiagnostic}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF5B00] via-orange-500 to-amber-500 px-5 py-3 text-sm font-black text-white shadow-[0_10px_28px_rgba(255,91,0,0.45)] transition cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Start Quick Gap Check ({diagnosticQuestions.length} Short Questions)
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => void chooseCheckDuringSessionOne()}
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#84E000]/50 bg-[#84E000]/15 hover:bg-[#84E000]/25 px-4 py-3 text-xs sm:text-sm font-black text-[#C7FB76] transition cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  Check During First Coach Session Instead
                </motion.button>

                <button
                  onClick={() => switchSubTab('mentors', 4)}
                  className="inline-flex items-center gap-2 rounded-2xl border border-cyan-400/40 bg-cyan-500/15 hover:bg-cyan-500/25 px-4 py-3 text-xs sm:text-sm font-black text-cyan-200 transition cursor-pointer"
                >
                  <Users className="w-4 h-4" />
                  Browse Catch-Up Coaches
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ================================================================= */}
        {/* SUB-TAB 2: QUICK STARTING DIAGNOSTIC CHECK                        */}
        {/* ================================================================= */}
        {subTab === 'diagnostic' && (
          <motion.div
            key="diagnostic"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-3xl border border-white/15 bg-[#0E1A33]/95 p-5 sm:p-6 space-y-5 shadow-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-[#B8F950]">
                  {schoolClass} • {TRACK_LABELS[selectedTrack]}
                </p>
                <h3 className="text-lg font-black text-white">
                  Quick Starting Check (Question {Math.min(diagnosticIndex + 1, diagnosticQuestions.length)} of{' '}
                  <span className="tabular-nums">{diagnosticQuestions.length}</span>)
                </h3>
              </div>

              <button
                onClick={() => {
                  if (currentDiagQ) {
                    const txt = [currentDiagQ.passage, currentDiagQ.prompt].filter(Boolean).join('. ');
                    speakText(txt);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 hover:bg-cyan-500/25 px-3 py-1.5 text-xs font-black text-cyan-200 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                Read Aloud
              </button>
            </div>

            {/* Progress Bar */}
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#081020] border border-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#FF5B00] via-amber-400 to-[#84E000]"
                animate={{
                  width: `${Math.round(((diagnosticIndex + 1) / Math.max(1, diagnosticQuestions.length)) * 100)}%`
                }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {currentDiagQ && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-black uppercase ${
                      currentDiagQ.track === 'reading'
                        ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                        : 'bg-[#84E000]/20 text-[#C7FB76] border border-[#84E000]/40'
                    }`}
                  >
                    {currentDiagQ.track === 'reading' ? 'Reading & Literacy' : 'Basic Maths'}
                  </span>
                </div>

                {currentDiagQ.passage && (
                  <div className="rounded-2xl border border-cyan-400/30 bg-cyan-950/35 p-4 text-sm text-cyan-50 leading-relaxed font-medium">
                    “{currentDiagQ.passage}”
                  </div>
                )}

                <p className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  {currentDiagQ.prompt}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentDiagQ.options.map((opt: string, idx: number) => {
                    const chosen = diagnosticAnswers[currentDiagQ.id];
                    const isAnswered = chosen !== undefined;
                    const isPicked = chosen === idx;
                    const isRightOption = idx === currentDiagQ.correctAnswer;

                    let cardStyle =
                      'border-white/15 bg-[#081020]/90 text-slate-100 hover:border-[#FF5B00]/60 hover:bg-[#FF5B00]/10';
                    if (isAnswered) {
                      if (isRightOption) {
                        cardStyle = 'border-[#84E000] bg-[#84E000]/20 text-white shadow-[0_0_20px_rgba(132,224,0,0.2)]';
                      } else if (isPicked && !isRightOption) {
                        cardStyle = 'border-rose-400 bg-rose-500/20 text-rose-100';
                      } else {
                        cardStyle = 'border-white/10 bg-[#081020]/60 text-slate-400';
                      }
                    }

                    return (
                      <motion.button
                        key={idx}
                        whileTap={isAnswered ? undefined : { scale: 0.98 }}
                        onClick={() => handleDiagnosticAnswer(currentDiagQ.id, idx, isRightOption)}
                        className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left text-sm font-bold transition cursor-pointer ${cardStyle}`}
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xs font-black">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {isAnswered && isRightOption && <CheckCircle2 className="w-5 h-5 text-[#84E000] shrink-0" />}
                      </motion.button>
                    );
                  })}
                </div>

                {revealedDiagnosticId === currentDiagQ.id && (
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-amber-400/40 bg-amber-500/15 p-3.5 text-xs sm:text-sm text-amber-100"
                  >
                    <strong className="text-amber-300">Helpful Rule: </strong>
                    {currentDiagQ.plainTip}
                  </motion.div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    disabled={diagnosticIndex === 0}
                    onClick={() => {
                      playSound.tileTap();
                      setDiagnosticIndex((i) => Math.max(0, i - 1));
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-extrabold text-slate-300 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Previous
                  </button>

                  {diagnosticIndex < diagnosticQuestions.length - 1 ? (
                    <button
                      onClick={() => {
                        playSound.tilePop(1);
                        setDiagnosticIndex((i) => Math.min(diagnosticQuestions.length - 1, i + 1));
                      }}
                      className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#FF5B00] to-amber-500 px-5 py-2.5 text-xs sm:text-sm font-black text-white shadow-lg cursor-pointer"
                    >
                      Next Question
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => void finishQuickDiagnostic()}
                      className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#84E000] to-emerald-500 px-5 py-2.5 text-xs sm:text-sm font-black text-slate-950 shadow-lg cursor-pointer"
                    >
                      <Award className="w-4 h-4" />
                      See My Level & Milestones ({answeredCount}/{diagnosticQuestions.length})
                    </button>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* ================================================================= */}
        {/* SUB-TAB 3: MILESTONES & PROGRESS WINS                             */}
        {/* ================================================================= */}
        {subTab === 'milestones' && (
          <motion.div
            key="milestones"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-5"
          >
            {/* Starting Foundation Level Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-orange-400/40 bg-gradient-to-br from-[#FF5B00]/20 to-[#0E1A33] p-4 shadow-lg">
                <p className="text-[11px] font-black uppercase tracking-wider text-orange-300">Learner & Class</p>
                <p className="text-lg font-black text-white mt-1">{displayPlan.learnerName}</p>
                <p className="text-xs font-bold text-slate-200 mt-0.5">
                  School Class: <span className="text-amber-300">{displayPlan.schoolClass}</span>
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  {displayPlan.diagnosticMode === 'during_first_session'
                    ? 'Coach checks baseline during Session 1'
                    : 'Started via Quick Gap Check'}
                </p>
              </div>

              {displayPlan.readingLevel && (
                <div className="rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-[#0E1A33] p-4 shadow-lg">
                  <p className="text-[11px] font-black uppercase tracking-wider text-cyan-300">Reading & Literacy</p>
                  <p className="text-2xl font-black text-white mt-1">{displayPlan.readingLevel}</p>
                  <p className="text-xs text-slate-200 mt-0.5">
                    {displayPlan.readingLevel === 'Level 1'
                      ? 'Building word sounds & smooth stops'
                      : displayPlan.readingLevel === 'Level 2'
                      ? 'Building main ideas & word clues'
                      : 'Refining full clear theory answers'}
                  </p>
                </div>
              )}

              {displayPlan.mathsLevel && (
                <div className="rounded-2xl border border-[#84E000]/40 bg-gradient-to-br from-[#84E000]/20 to-[#0E1A33] p-4 shadow-lg">
                  <p className="text-[11px] font-black uppercase tracking-wider text-[#B8F950]">
                    Basic Maths & Algebra
                  </p>
                  <p className="text-2xl font-black text-white mt-1">{displayPlan.mathsLevel}</p>
                  <p className="text-xs text-slate-200 mt-0.5">
                    {displayPlan.mathsLevel === 'Level 1'
                      ? 'Building place value, × & ÷ basics'
                      : displayPlan.mathsLevel === 'Level 2'
                      ? 'Building fractions & word stories'
                      : 'Mastering negative numbers & x-equations'}
                  </p>
                </div>
              )}
            </div>

            {/* 2–4 Week Goal Milestones */}
            <div className="rounded-3xl border border-white/15 bg-[#0E1A33]/95 p-5 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-white">
                    2–4 Week Goal Milestones (<span className="tabular-nums">{completedCount}/{totalMilestones}</span>{' '}
                    Completed)
                  </h3>
                  <p className="text-xs text-slate-300">
                    Each milestone targets one missing skill. Tap <strong className="text-white">Open Lesson</strong> to
                    practice the rule now.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={startQuickDiagnostic}
                    className="rounded-xl border border-white/15 bg-white/5 hover:bg-white/15 px-3 py-1.5 text-xs font-extrabold text-slate-200 cursor-pointer"
                  >
                    Retake Quick Check
                  </button>
                  <button
                    onClick={() => switchSubTab('mentors', 4)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF5B00] to-amber-500 px-3.5 py-1.5 text-xs font-black text-white shadow cursor-pointer"
                  >
                    <Users className="w-3.5 h-3.5" />
                    Pick a Catch-Up Coach
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {displayPlan.milestones.map((ms: FoundationMilestone, index: number) => {
                  const statusMeta =
                    ms.status === 'completed'
                      ? {
                          label: 'Completed',
                          badgeClass: 'bg-[#84E000] text-slate-950',
                          borderClass: 'border-[#84E000]/50 bg-[#84E000]/10'
                        }
                      : ms.status === 'current_focus'
                      ? {
                          label: 'Current Focus',
                          badgeClass: 'bg-gradient-to-r from-[#FF5B00] to-amber-500 text-white',
                          borderClass: 'border-orange-400/60 bg-orange-500/15 shadow-[0_0_24px_rgba(255,91,0,0.18)]'
                        }
                      : {
                          label: 'Next Up',
                          badgeClass: 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/40',
                          borderClass: 'border-white/10 bg-[#081020]/85'
                        };

                  return (
                    <motion.div
                      key={ms.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border p-4 ${statusMeta.borderClass}`}
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`rounded-lg px-2.5 py-0.5 text-[11px] font-black ${statusMeta.badgeClass}`}>
                            {statusMeta.label}
                          </span>
                          <span className="text-[11px] font-extrabold text-slate-300">
                            {ms.track === 'reading' ? 'Reading & Literacy' : 'Basic Maths'} • {ms.weekRange}
                          </span>
                        </div>
                        <h4 className="text-sm sm:text-base font-black text-white">{ms.title}</h4>
                        <p className="text-xs text-slate-300">{ms.goal}</p>
                      </div>

                      <button
                        onClick={() => openSkillCard(ms.skillCardId)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-black text-white transition whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#B8F950]" />
                        Open Lesson Card
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Real Foundation Wins Log (Post-Session Tutor Check-Ins) */}
            <div className="rounded-3xl border border-[#84E000]/30 bg-[#0E1A33]/95 p-5 space-y-3 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#FF5B00]" />
                    Foundation Wins Over Time
                  </h3>
                  <p className="text-xs text-slate-300">
                    Plain-language check-ins logged after your sessions showing each gap fixed and next target.
                  </p>
                </div>
                {relevantCheckIns.length > 0 && (
                  <button
                    onClick={() => {
                      const latest = relevantCheckIns[0];
                      playSound.tilePop(3);
                      openShareModal({
                        mode: 'progress',
                        title: 'Share Foundation Win',
                        headline: `${displayPlan.learnerName} mastered a Catch-Up target!`,
                        subtitle: latest.gapAddressedNote,
                        highlightStat: `${completedCount}/${totalMilestones} Milestones`
                      });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#84E000]/20 border border-[#84E000]/40 px-3 py-1.5 text-xs font-black text-[#B8F950] cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Share Latest Win
                  </button>
                )}
              </div>

              {relevantCheckIns.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/15 bg-[#081020]/70 p-4 text-xs text-slate-300">
                  No coach check-ins logged yet. Book a 30-min, 1-hr, or 1-wk session with a{' '}
                  <button
                    onClick={() => switchSubTab('mentors', 4)}
                    className="font-black text-[#B8F950] underline cursor-pointer"
                  >
                    Catch-Up Coach
                  </button>{' '}
                  to track every weekly win here.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {relevantCheckIns.map((ci) => (
                    <div
                      key={ci.id}
                      className="rounded-2xl border border-white/10 bg-[#081020]/90 p-3.5 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-black text-[#B8F950]">
                          Coach: {ci.tutorName}
                          {ci.milestoneTitle ? ` • ${ci.milestoneTitle}` : ''}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {new Date(ci.createdAt).toLocaleDateString('en-NG', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      <p className="text-xs text-white">
                        <strong className="text-amber-300">Gap addressed: </strong>
                        {ci.gapAddressedNote}
                      </p>
                      <p className="text-xs text-cyan-200">
                        <strong className="text-cyan-400">Next target: </strong>
                        {ci.nextTargetNote}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* ================================================================= */}
        {/* SUB-TAB 4: GUIDED SKILL MINI-LESSONS & 3-STEP SESSION GUIDE       */}
        {/* ================================================================= */}
        {subTab === 'lessons' && (
          <motion.div
            key="lessons"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0E1A33]/90 p-4">
              <div>
                <h3 className="text-base font-black text-white">
                  Back-Step Skill Cards, Practice Prompts & 3-Step Guide
                </h3>
                <p className="text-xs text-slate-300">
                  Organized by missed basic skill—not just weekly school notes—so learners and mentors can rebuild
                  rules step by step.
                </p>
              </div>
              <div className="flex gap-2">
                {(
                  [
                    { id: 'all', label: 'All Skills' },
                    { id: 'reading', label: 'Reading & Literacy' },
                    { id: 'maths', label: 'Basic Maths' }
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    onClick={() => {
                      playSound.tilePop(1);
                      setLessonTrackFilter(f.id);
                    }}
                    className={`rounded-xl px-3 py-1.5 text-xs font-black transition cursor-pointer ${
                      lessonTrackFilter === f.id
                        ? 'bg-[#84E000] text-slate-950'
                        : 'bg-[#081020] border border-white/10 text-slate-300 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredSkillCards.map((card) => {
                const isOpen = expandedCardId === card.id;
                const isReading = card.track === 'reading';
                return (
                  <div
                    key={card.id}
                    className={`rounded-2xl border transition overflow-hidden ${
                      isOpen
                        ? 'border-orange-400/60 bg-[#0E1A33] shadow-xl'
                        : 'border-white/15 bg-[#0E1A33]/85 hover:border-white/30'
                    }`}
                  >
                    <button
                      onClick={() => {
                        playSound.tileTap();
                        setExpandedCardId(isOpen ? null : card.id);
                      }}
                      className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 text-left cursor-pointer"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-lg px-2 py-0.5 text-[11px] font-black ${
                              isReading
                                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                                : 'bg-[#84E000]/20 text-[#C7FB76] border border-[#84E000]/40'
                            }`}
                          >
                            {isReading ? 'Reading' : 'Basic Maths'} • {card.level}
                          </span>
                          <h4 className="text-sm sm:text-base font-black text-white">{card.title}</h4>
                        </div>
                        <p className="text-xs text-slate-300">{card.shortGoal}</p>
                      </div>
                      <span className="text-xs font-black text-amber-300 whitespace-nowrap shrink-0">
                        {isOpen ? 'Hide Guide ▲' : 'Open Lesson & 3-Step Guide ▼'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-white/10 p-4 sm:p-5 space-y-5 bg-[#081020]/70">
                        {/* Simple Rule + Listen */}
                        <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-black uppercase tracking-wider text-amber-300">
                              Simple Rule to Remember
                            </span>
                            <button
                              onClick={() => speakText(card.listenScript)}
                              className="inline-flex items-center gap-1 rounded-xl bg-amber-400/20 border border-amber-400/40 px-2.5 py-1 text-[11px] font-black text-amber-200 cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              Listen
                            </button>
                          </div>
                          <p className="text-sm text-white font-semibold leading-relaxed">{card.simpleRule}</p>
                          <p className="text-xs text-cyan-200">
                            <strong>Classwork link: </strong>
                            {card.classworkLink}
                          </p>
                        </div>

                        {/* Interactive Practice Prompts */}
                        <div className="space-y-3">
                          <h5 className="text-xs font-black uppercase tracking-wider text-[#B8F950]">
                            Quick Practice Check ({card.practicePrompts.length} Try-It Questions)
                          </h5>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {card.practicePrompts.map((p) => {
                              const picked = practiceSelections[p.id];
                              const isPicked = picked !== undefined;
                              return (
                                <div
                                  key={p.id}
                                  className="rounded-2xl border border-white/10 bg-[#0E1A33] p-3.5 flex flex-col justify-between gap-3"
                                >
                                  <p className="text-xs font-bold text-white leading-snug">{p.question}</p>
                                  <div className="space-y-1.5">
                                    {p.options.map((opt, oi) => {
                                      const right = oi === p.answerIndex;
                                      const activePick = picked === oi;
                                      let btnClass =
                                        'border-white/10 bg-[#081020] text-slate-200 hover:border-orange-400/50';
                                      if (isPicked) {
                                        if (right) btnClass = 'border-[#84E000] bg-[#84E000]/20 text-white';
                                        else if (activePick) btnClass = 'border-rose-400 bg-rose-500/20 text-rose-100';
                                      }
                                      return (
                                        <button
                                          key={oi}
                                          onClick={() => {
                                            setPracticeSelections((prev) => ({ ...prev, [p.id]: oi }));
                                            if (right) playSound.correct();
                                            else playSound.incorrect();
                                          }}
                                          className={`w-full rounded-xl border px-3 py-1.5 text-left text-xs font-bold transition cursor-pointer ${btnClass}`}
                                        >
                                          {opt}
                                        </button>
                                      );
                                    })}
                                  </div>
                                  {isPicked && (
                                    <p className="text-[11px] font-semibold text-amber-200 bg-amber-500/10 rounded-lg px-2.5 py-1.5">
                                      Tip: {p.hint}
                                    </p>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Simple 3-Step Session Guide */}
                        <div className="rounded-2xl border border-cyan-400/30 bg-cyan-950/25 p-4 space-y-2.5">
                          <h5 className="text-xs font-black uppercase tracking-wider text-cyan-300">
                            3-Step Catch-Up Session Guide (For Learner & Mentor)
                          </h5>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                            <div className="rounded-xl bg-[#081020]/80 border border-white/10 p-3">
                              <p className="font-black text-[#FF5B00] mb-1">(a) Check where they get stuck</p>
                              <p className="text-slate-200 leading-relaxed">{card.threeStepGuide.stepACheck}</p>
                            </div>
                            <div className="rounded-xl bg-[#081020]/80 border border-white/10 p-3">
                              <p className="font-black text-[#B8F950] mb-1">(b) Rebuild the missing rule</p>
                              <p className="text-slate-200 leading-relaxed">{card.threeStepGuide.stepBRebuild}</p>
                            </div>
                            <div className="rounded-xl bg-[#081020]/80 border border-white/10 p-3">
                              <p className="font-black text-cyan-300 mb-1">(c) Connect back to classwork</p>
                              <p className="text-slate-200 leading-relaxed">{card.threeStepGuide.stepCConnect}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ================================================================= */}
        {/* SUB-TAB 5: CATCH-UP MENTORS (CURATED FOR FOUNDATION RESET)        */}
        {/* ================================================================= */}
        {subTab === 'mentors' && (
          <motion.div
            key="mentors"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-4"
          >
            <div className="rounded-3xl border border-cyan-400/35 bg-gradient-to-r from-[#0E1A33] via-[#132548] to-[#0E1A33] p-5 space-y-4 shadow-xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/20 border border-cyan-400/40 px-2.5 py-0.5 text-[11px] font-black text-cyan-200 mb-1">
                    Curated Pilot Educators • Zero ₦7,000 Termly Fee
                  </span>
                  <h3 className="text-xl font-black text-white">Catch-Up Coaches</h3>
                  <p className="text-xs text-slate-300">
                    Hand-picked coaches approved by Student Companion for patient Nursery/Primary, JSS, and SS catch-up in
                    Reading or Basic Maths. Book 30-min, 1-hr, or 1-wk sessions directly.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'all', label: 'All Coaches' },
                      { id: 'reading', label: 'Reading & Literacy' },
                      { id: 'maths', label: 'Basic Maths' }
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      onClick={() => {
                        playSound.tilePop(1);
                        setMentorTrackFilter(f.id);
                      }}
                      className={`rounded-xl px-3 py-1.5 text-xs font-black transition cursor-pointer ${
                        mentorTrackFilter === f.id
                          ? 'bg-[#FF5B00] text-white shadow'
                          : 'bg-[#081020] border border-white/10 text-slate-300 hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Level Filter Bar: Nursery/Primary, JSS, SS */}
              <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-white/10">
                <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 mr-1">
                  School Level:
                </span>
                {(
                  [
                    { id: 'all', label: 'All Levels' },
                    { id: 'nursery_primary', label: 'Nursery / Primary' },
                    { id: 'jss', label: 'JSS (1–3)' },
                    { id: 'ss', label: 'SS (1–3)' }
                  ] as const
                ).map((lvl, idx) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => {
                      playSound.tilePop(idx + 1);
                      setCoachLevelFilter(lvl.id);
                    }}
                    className={`rounded-xl px-3 py-1.5 text-xs font-black transition cursor-pointer ${
                      coachLevelFilter === lvl.id
                        ? 'bg-[#84E000] text-slate-950 shadow'
                        : 'bg-[#081020] border border-white/10 text-slate-300 hover:text-white'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={mentorSearch}
                onChange={(e) => setMentorSearch(e.target.value)}
                placeholder="Search Catch-Up Coach by name, area, or subject..."
                className="w-full rounded-xl border border-white/15 bg-[#081020] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            {approvedCatchUpMentors.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-amber-400/40 bg-[#0E1A33]/90 p-6 text-center space-y-3">
                <Users className="w-10 h-10 text-amber-300 mx-auto" />
                <h4 className="text-base font-black text-white">
                  Catch-Up Coaches Are Being Matched for Your Selection
                </h4>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  Our team carefully enables vetted Reading & Basic Maths coaches for each school stage. Message us on
                  WhatsApp (+234 814 629 2289) or drop a quick request so we connect a Catch-Up Coach right away!
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  {coachLevelFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setCoachLevelFilter('all');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-black text-white cursor-pointer"
                    >
                      Show All Levels
                    </button>
                  )}
                  <button
                    onClick={() => openContactFeedbackModal('catch_up_coaches_match_request')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF5B00] to-amber-500 px-4 py-2 text-xs font-black text-white shadow cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Request a Catch-Up Coach
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      launchWhatsAppTutorBooking({
                        source: 'catch_up_coach',
                        subject: 'Reading & Basic Maths (Foundation Reset)',
                        levelBand: displayPlan.schoolClass,
                        sessionMode: 'either',
                        requesterName: displayPlan.learnerName || currentUserProfile?.fullName || 'Visitor',
                        requesterRole: isGuestSession ? 'guest' : currentUserProfile?.role || 'parent',
                        requesterContact: currentUserProfile?.phone || currentUserProfile?.email || undefined,
                        note: `Requested from Catch-Up Coaches empty state (${coachLevelFilter})`
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#142B22] hover:bg-[#19382c] border border-[#25D366]/65 px-4 py-2 text-xs font-black text-emerald-200 cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    Match on WhatsApp
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {approvedCatchUpMentors.map((mentor) => {
                  const approvedSubj: FoundationSubject[] =
                    Array.isArray(mentor.foundationSubjects) && mentor.foundationSubjects.length > 0
                      ? mentor.foundationSubjects
                      : ['reading', 'maths'];
                  const approvedLevels: FoundationCoachCategory[] =
                    Array.isArray(mentor.foundationLevels) && mentor.foundationLevels.length > 0
                      ? mentor.foundationLevels
                      : ['nursery_primary', 'jss', 'ss'];
                  const quote1Hr = calculateFoundationPilotQuote({
                    duration: '1_hr',
                    mode: 'online',
                    zoneTier: mentor.zoneTier || userZoneTier,
                    schoolClass: displayPlan.schoolClass
                  });

                  return (
                    <motion.div
                      key={mentor.id}
                      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                      className="rounded-3xl border border-white/15 bg-[#0E1A33] p-4 flex flex-col justify-between gap-4 shadow-xl"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <div className="h-12 w-12 rounded-2xl overflow-hidden bg-gradient-to-br from-[#FF5B00] to-amber-500 flex items-center justify-center text-lg font-black text-white shrink-0">
                            {mentor.avatarUrl ? (
                              <img src={mentor.avatarUrl} alt={mentor.name} className="h-full w-full object-cover" />
                            ) : (
                              mentor.name.charAt(0).toUpperCase()
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <h4 className="text-sm font-black text-white truncate">{mentor.name}</h4>
                              {mentor.isNinVerified && (
                                <span title="NIN Verified Coach" className="inline-flex shrink-0">
                                  <ShieldCheck className="w-4 h-4 text-[#84E000]" />
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-cyan-200 truncate">{mentor.education}</p>
                            <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5 truncate">
                              <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                              {mentor.zoneName || mentor.location}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {approvedSubj.includes('reading') && (
                            <span className="rounded-lg bg-cyan-500/20 border border-cyan-400/40 px-2 py-0.5 text-[11px] font-black text-cyan-200">
                              Reading & Literacy
                            </span>
                          )}
                          {approvedSubj.includes('maths') && (
                            <span className="rounded-lg bg-[#84E000]/20 border border-[#84E000]/40 px-2 py-0.5 text-[11px] font-black text-[#C7FB76]">
                              Basic Maths
                            </span>
                          )}
                          {approvedLevels.map((lvl) => (
                            <span
                              key={lvl}
                              className="rounded-lg bg-white/10 border border-white/15 px-2 py-0.5 text-[10px] font-bold text-slate-200"
                            >
                              {COACH_CATEGORY_LABELS[lvl]}
                            </span>
                          ))}
                        </div>

                        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{mentor.bio}</p>
                      </div>

                      <div className="border-t border-white/10 pt-3 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[10px] font-bold uppercase text-slate-400">Pilot 1-hr Online From</p>
                            <p className="text-sm font-black text-[#B8F950] tabular-nums">
                              ₦{quote1Hr.totalNaira.toLocaleString()}{' '}
                              <span className="text-[10px] font-bold text-slate-400">• ₦0 fee</span>
                            </p>
                          </div>
                          <button
                            onClick={() => openPilotBookingModal(mentor)}
                            className="rounded-xl bg-gradient-to-r from-[#FF5B00] to-amber-500 hover:brightness-110 px-3.5 py-2 text-xs font-black text-white shadow cursor-pointer whitespace-nowrap shrink-0"
                          >
                            Book Pilot Session
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            launchWhatsAppTutorBooking({
                              source: 'catch_up_coach',
                              tutorId: mentor.id,
                              tutorName: mentor.name,
                              subject: approvedSubj
                                .map((s) => (s === 'reading' ? 'Reading & Literacy' : 'Basic Maths'))
                                .join(' & '),
                              levelBand: displayPlan.schoolClass,
                              sessionMode: 'online',
                              hourlyRateNaira: quote1Hr.totalNaira,
                              requesterName: displayPlan.learnerName || currentUserProfile?.fullName || 'Visitor',
                              requesterRole: isGuestSession ? 'guest' : currentUserProfile?.role || 'parent',
                              requesterContact: currentUserProfile?.phone || currentUserProfile?.email || undefined,
                              note: 'Foundation Reset Catch-Up Coach pilot inquiry'
                            })
                          }
                          className="w-full min-h-[38px] rounded-xl bg-[#142B22] hover:bg-[#19382c] border border-[#25D366]/55 px-3 py-1.5 text-xs font-bold text-emerald-200 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                          <span>Book via WhatsApp</span>
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================================================= */}
      {/* DIRECT PILOT BOOKING MODAL (30-min / 1-hr / 1-wk, ZERO ₦7k FEE)   */}
      {/* ================================================================= */}
      {bookingTutor && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
          <motion.div
            initial={shouldReduceMotion ? false : { scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-lg rounded-3xl border border-orange-400/40 bg-[#0B1526] p-5 sm:p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-black uppercase tracking-wider text-[#B8F950]">
                  Catch-Up Coach Direct Pilot Booking
                </p>
                <h3 className="text-lg font-black text-white">Book {bookingTutor.name}</h3>
                <p className="text-xs text-slate-300">
                  Learner: {displayPlan.learnerName} ({displayPlan.schoolClass}) • No Termly Access Fee
                </p>
              </div>
              <button
                onClick={() => setBookingTutor(null)}
                className="rounded-xl bg-white/10 p-1.5 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookingConfirmedMsg ? (
              <div className="space-y-4 rounded-2xl border border-[#84E000]/50 bg-[#84E000]/15 p-4 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#84E000] mx-auto" />
                <p className="text-sm font-black text-white">{bookingConfirmedMsg}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    onClick={() => {
                      openShareModal({
                        mode: 'progress',
                        title: 'Share Catch-Up Session',
                        headline: `${displayPlan.learnerName} started Foundation Reset with ${bookingTutor.name}!`,
                        subtitle: `${activeQuote.label} (${pilotMode === 'online' ? 'Online' : 'Nearby'}) • ${displayPlan.schoolClass}`,
                        highlightStat: 'Catch-Up Activated'
                      });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#84E000] px-4 py-2 text-xs font-black text-slate-950 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Share Progress
                  </button>
                  <button
                    onClick={() => setBookingTutor(null)}
                    className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Online vs Nearby/Offline */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => {
                      playSound.tilePop(1);
                      setPilotMode('online');
                    }}
                    className={`flex items-center justify-center gap-2 rounded-2xl border py-2.5 text-xs font-black transition cursor-pointer ${
                      pilotMode === 'online'
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                        : 'border-white/10 bg-[#081020] text-slate-300'
                    }`}
                  >
                    <Video className="w-4 h-4" />
                    Online Session
                  </button>
                  <button
                    onClick={() => {
                      playSound.tilePop(2);
                      setPilotMode('offline');
                    }}
                    className={`flex items-center justify-center gap-2 rounded-2xl border py-2.5 text-xs font-black transition cursor-pointer ${
                      pilotMode === 'offline'
                        ? 'border-[#84E000] bg-[#84E000]/20 text-[#C7FB76]'
                        : 'border-white/10 bg-[#081020] text-slate-300'
                    }`}
                  >
                    <Home className="w-4 h-4" />
                    Nearby / Offline
                  </button>
                </div>

                {/* 30-min, 1-hr, 1-wk Options */}
                <div>
                  <p className="text-xs font-extrabold text-slate-200 mb-1.5">Choose Pilot Session Option</p>
                  <div className="grid grid-cols-3 gap-2">
                    {(['30_min', '1_hr', '1_wk'] as FoundationPilotDuration[]).map((dur) => {
                      const q = calculateFoundationPilotQuote({
                        duration: dur,
                        mode: pilotMode,
                        zoneTier: bookingTutor.zoneTier || userZoneTier,
                        schoolClass: displayPlan.schoolClass
                      });
                      const active = pilotDuration === dur;
                      return (
                        <button
                          key={dur}
                          onClick={() => {
                            playSound.tilePop(1);
                            setPilotDuration(dur);
                          }}
                          className={`rounded-2xl border p-2.5 text-left transition cursor-pointer ${
                            active
                              ? 'border-[#FF5B00] bg-[#FF5B00]/20 text-white shadow'
                              : 'border-white/10 bg-[#081020] text-slate-300 hover:border-white/30'
                          }`}
                        >
                          <p className="text-xs font-black">{dur === '30_min' ? '30-min' : dur === '1_hr' ? '1-hr' : '1-wk (3×1hr)'}</p>
                          <p className="text-sm font-black text-[#B8F950] tabular-nums mt-0.5">
                            ₦{q.totalNaira.toLocaleString()}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={pilotDate}
                      onChange={(e) => setPilotDate(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#081020] px-3 py-2 text-xs font-bold text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">Time Slot</label>
                    <select
                      value={pilotTimeSlot}
                      onChange={(e) => setPilotTimeSlot(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#081020] px-3 py-2 text-xs font-bold text-white"
                    >
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="2:00 PM">2:00 PM</option>
                      <option value="4:00 PM">4:00 PM</option>
                    </select>
                  </div>
                </div>

                {/* Transparent Breakdown — Explicitly ₦0 Access Fee */}
                <div className="rounded-2xl border border-white/10 bg-[#081020] p-3.5 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-300">
                      {activeQuote.label} ({activeQuote.sessionsCount} session{activeQuote.sessionsCount > 1 ? 's' : ''})
                    </span>
                    <span className="font-bold text-white tabular-nums">₦{activeQuote.tuitionNaira.toLocaleString()}</span>
                  </div>
                  {activeQuote.transportNaira > 0 && (
                    <div className="flex justify-between">
                      <span className="text-slate-300">Local Coach Transport Band</span>
                      <span className="font-bold text-white tabular-nums">
                        ₦{activeQuote.transportNaira.toLocaleString()}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#B8F950] font-bold">Termly System Access Fee (Pilot)</span>
                    <span className="font-black text-[#B8F950] tabular-nums">₦0</span>
                  </div>
                  <div className="border-t border-white/10 pt-1.5 flex justify-between text-sm font-black">
                    <span className="text-white">Total Pilot Tuition</span>
                    <span className="text-[#FF5B00] tabular-nums">₦{activeQuote.totalNaira.toLocaleString()}</span>
                  </div>
                </div>

                {/* Payment Method */}
                {isAuthenticated && !isGuestSession && (
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setPaymentMethod('escrow_wallet')}
                        className={`rounded-xl border px-3 py-2 text-xs font-black cursor-pointer ${
                          paymentMethod === 'escrow_wallet'
                            ? 'border-[#84E000] bg-[#84E000]/15 text-[#C7FB76]'
                            : 'border-white/10 bg-[#081020] text-slate-300'
                        }`}
                      >
                        Escrow Wallet (₦{parentWallet.balanceNaira.toLocaleString()})
                      </button>
                      <button
                        onClick={() => setPaymentMethod('paystack_live')}
                        className={`rounded-xl border px-3 py-2 text-xs font-black cursor-pointer ${
                          paymentMethod === 'paystack_live'
                            ? 'border-cyan-400 bg-cyan-500/15 text-cyan-200'
                            : 'border-white/10 bg-[#081020] text-slate-300'
                        }`}
                      >
                        Paystack Card / Bank
                      </button>
                    </div>
                    {paymentMethod === 'escrow_wallet' && (currentUserProfile?.parentData?.pin || parentWallet.pin) && (
                      <input
                        type="password"
                        maxLength={4}
                        value={parentPinInput}
                        onChange={(e) => setParentPinInput(e.target.value)}
                        placeholder="Enter 4-digit Parent Wallet PIN"
                        className="w-full rounded-xl border border-white/15 bg-[#081020] px-3 py-2 text-xs font-bold text-white"
                      />
                    )}
                    {paymentMethod === 'paystack_live' && !currentUserProfile?.email && (
                      <ReceiptEmailField
                        id="foundation-receipt-email"
                        value={guestReceiptEmail}
                        onChange={(val) => {
                          setGuestReceiptEmail(val);
                          if (bookingError) setBookingError(null);
                        }}
                      />
                    )}
                  </div>
                )}

                {bookingError && (
                  <p className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-3 py-2 text-xs font-bold text-rose-200">
                    {bookingError}
                  </p>
                )}

                <button
                  disabled={bookingBusy}
                  onClick={() => void handleConfirmPilotBooking()}
                  className="w-full rounded-2xl bg-gradient-to-r from-[#FF5B00] to-amber-500 hover:brightness-110 py-3 text-sm font-black text-white shadow-lg disabled:opacity-50 cursor-pointer"
                >
                  {bookingBusy
                    ? 'Processing...'
                    : !isAuthenticated || isGuestSession
                    ? `Save Progress Free & Confirm ${activeQuote.label}`
                    : `Confirm ${activeQuote.label} (₦${activeQuote.totalNaira.toLocaleString()})`}
                </button>
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 pt-1">
                  <span>Questions before booking?</span>
                  <button
                    type="button"
                    onClick={() =>
                      launchWhatsAppTutorBooking({
                        source: 'catch_up_coach',
                        tutorId: bookingTutor.id,
                        tutorName: bookingTutor.name,
                        subject: 'Foundation Reset Catch-Up',
                        levelBand: displayPlan.schoolClass,
                        sessionMode: pilotMode === 'offline' ? 'physical' : 'online',
                        hourlyRateNaira: activeQuote.totalNaira,
                        requesterName: displayPlan.learnerName || currentUserProfile?.fullName || 'Visitor',
                        requesterRole: isGuestSession ? 'guest' : currentUserProfile?.role || 'parent',
                        requesterContact:
                          currentUserProfile?.phone ||
                          currentUserProfile?.email ||
                          guestReceiptEmail ||
                          undefined,
                        note: `${activeQuote.label} · ${pilotDate} ${pilotTimeSlot}`
                      })
                    }
                    className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#142B22] hover:bg-[#19382c] border border-[#25D366]/55 text-emerald-200 font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>Book via WhatsApp</span>
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
};
