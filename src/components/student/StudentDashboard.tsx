import React, { useRef, useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { NIGERIAN_CURRICULUM_TOPICS } from '../../data/curriculumData';
import { CBT_EXAMS_DATABASE } from '../../data/cbtExamData';
import { compressAvatarImage } from '../../lib/storage';
import { NigerianClassLevel, OTAFeatureKey } from '../../types';
import { ExamPrepUnlockModal } from './exam-prep/ExamPrepUnlockModal';
import { PersonaAvatar } from '../common/PersonaAvatar';
import { LocationConfirmationCard } from '../common/LocationConfirmationCard';
import {
  Flame,
  Award,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Camera,
  Play,
  Gamepad2,
  Users,
  CheckCircle2,
  Trophy,
  Atom,
  GraduationCap,
  Sparkles,
  KeyRound,
  Copy,
  Check,
  Compass,
  Star,
  Clock,
  Radio,
  Sliders,
  ChevronRight,
  Wifi,
  WifiOff,
  Bell,
  MessageSquare,
  Calendar,
  Lock,
  X,
  HelpCircle,
  FileText,
  School,
  CheckCircle,
  Target,
  Share2,
  MessageCircle
} from 'lucide-react';
import { AspirantDashboard } from './aspirant/AspirantDashboard';
import { OTAModulePausedCard, PausedBadge } from '../common/AppUpdateGate';
import { SchoolMaterial } from '../../types';
import { playSound } from '../../utils/audioSynthesis';
import { isClassEligibleForFoundationReset } from '../../data/foundationResetData';
import { motion, AnimatePresence } from 'motion/react';
import { NairaText, NairaSign } from '../../utils/currency';
import {
  getRankProgress,
  getExplorerStatus,
  getRankTierDefinition,
  RANK_LADDER
} from '../../utils/xpEconomy';
import { useBackHandler } from '../../lib/backNavigation';

export const StudentDashboard: React.FC = () => {
  const {
    student,
    currentUserProfile,
    examResults,
    setActiveStudentTab,
    openNoteReader,
    startExam,
    setIsUniformModalOpen,
    updateStudentAvatar,
    updateStudentClass,
    tutorBookings,
    registeredTutors,
    getStudentClassroomEligibility,
    launchVirtualClassroom,
    examPrepState,
    schoolMaterials,
    linkStudentToSchool,
    ensureStudentLinkCode,
    openStudentSubscriptionModal,
    checkStudentFeatureAccess,
    isFeatureEnabled,
    getPausedFeatureMessage,
    isSuperAdmin,
    refreshOTAStatus,
    isGuestSession,
    openSaveProgressModal,
    activeFoundationPlan,
    foundationCheckIns,
    openShareModal,
    openContactFeedbackModal
  } = useApp();

  const [isLinkSchoolModalOpen, setIsLinkSchoolModalOpen] = useState(false);
  const [inputSchoolCode, setInputSchoolCode] = useState('');
  const [linkFeedback, setLinkFeedback] = useState<string | null>(null);
  const [isVerifyingSchoolCode, setIsVerifyingSchoolCode] = useState(false);
  const [isExamPrepModalOpen, setIsExamPrepModalOpen] = useState(false);
  const [isCopiedLinkCode, setIsCopiedLinkCode] = useState(false);
  const [isParentLinkInfoOpen, setIsParentLinkInfoOpen] = useState(false);
  const [isRankRoadmapOpen, setIsRankRoadmapOpen] = useState(false);

  useBackHandler(isLinkSchoolModalOpen, () => setIsLinkSchoolModalOpen(false), 'dashboard-link-school');
  useBackHandler(isExamPrepModalOpen, () => setIsExamPrepModalOpen(false), 'dashboard-exam-prep');
  useBackHandler(isParentLinkInfoOpen, () => setIsParentLinkInfoOpen(false), 'dashboard-parent-link-info');
  useBackHandler(isRankRoadmapOpen, () => setIsRankRoadmapOpen(false), 'dashboard-rank-roadmap');
  const [audioScrubProgress, setAudioScrubProgress] = useState(42);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [boardClockMs, setBoardClockMs] = useState<number>(() => Date.now());
  const [whiteboardGateNotice, setWhiteboardGateNotice] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setBoardClockMs(Date.now()), 15000);
    return () => window.clearInterval(id);
  }, []);

  const classroomEligibility = getStudentClassroomEligibility(boardClockMs);

  const formatWaitLabel = (ms: number): string => {
    if (ms <= 0) return 'Opening soon';
    const totalMins = Math.ceil(ms / 60000);
    if (totalMins < 60) return `Opens in ${totalMins}m`;
    const hrs = Math.floor(totalMins / 60);
    const mins = totalMins % 60;
    return `Opens in ${hrs}h ${mins}m`;
  };

  // Staggered pop sound trigger on initial mount
  useEffect(() => {
    const soundTimers: any[] = [];
    for (let i = 0; i < 8; i++) {
      const timer = setTimeout(() => {
        playSound.tilePop(i);
      }, 80 + i * 75);
      soundTimers.push(timer);
    }
    return () => soundTimers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (!isGuestSession && student.id && student.name && !student.studentLinkCode) {
      void ensureStudentLinkCode();
    }
  }, [isGuestSession, student.id, student.name, student.studentLinkCode, ensureStudentLinkCode]);

  const avatarFileInputRef = useRef<HTMLInputElement>(null);
  const needsTrialSaveForLinkCode = Boolean(isGuestSession && !student.studentLinkCode);
  const studentLinkCode = student.studentLinkCode || (needsTrialSaveForLinkCode ? 'Save to Generate' : 'Generating...');

  const handleCopyLinkCode = () => {
    if (!student.studentLinkCode) return;
    playSound.tileTap();
    try {
      navigator.clipboard.writeText(student.studentLinkCode);
      setIsCopiedLinkCode(true);
      setTimeout(() => setIsCopiedLinkCode(false), 2500);
    } catch {
      setIsCopiedLinkCode(true);
      setTimeout(() => setIsCopiedLinkCode(false), 2500);
    }
  };

  const handleLinkSchoolSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    playSound.tileTap();
    if (!inputSchoolCode.trim() || isVerifyingSchoolCode) return;

    setIsVerifyingSchoolCode(true);
    setLinkFeedback(null);
    try {
      const result = await linkStudentToSchool(inputSchoolCode.trim());
      if (result.success) {
        playSound.correct();
        setLinkFeedback(
          `✓ Linked to ${result.schoolName || 'school'} (${result.schoolCode || inputSchoolCode.trim().toUpperCase()})!`
        );
        setTimeout(() => {
          setIsLinkSchoolModalOpen(false);
          setLinkFeedback(null);
          setInputSchoolCode('');
        }, 1600);
      } else {
        playSound.buzz();
        setLinkFeedback(
          `✗ ${result.error || 'Could not verify school code. Please check with your administrator.'}`
        );
      }
    } finally {
      setIsVerifyingSchoolCode(false);
    }
  };

  const displayName = student.name || currentUserProfile?.fullName || 'Scholar';
  const displaySchool = student.school || 'Secondary School';

  const handleAvatarFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) {
      try {
        const compressed = await compressAvatarImage(file);
        if (compressed) {
          updateStudentAvatar(compressed);
        }
      } catch (err) {
        console.warn('Avatar compression error:', err);
      }
    }
  };

  // Verified reading stats and rank progression aligned with xpEconomy
  const currentTopic = NIGERIAN_CURRICULUM_TOPICS[0];
  const verifiedReadIds = student.completedReadNoteIds || [];
  const verifiedLogs = student.verifiedReadingLogs || [];
  const verifiedNotesCount = verifiedReadIds.length;
  const verifiedStudyMinutes = Math.max(
    0,
    Math.round(verifiedLogs.reduce((acc, l) => acc + (l.activeSeconds || 0), 0) / 60)
  );
  const rankProgress = getRankProgress(student.xp, undefined, {
    streakDays: student.streakDays,
    verifiedNotesCount,
    examPercentages: examResults.map(r => r.percentage)
  });
  const explorerStatus = getExplorerStatus(student.dailyExploration);
  const currentRankTier = getRankTierDefinition(rankProgress.currentRank);

  const getDrillConfig = (classLevel: string) => {
    if (classLevel === 'SS 3') {
      const exam = CBT_EXAMS_DATABASE.find(e => e.classLevel === 'SS 3') || CBT_EXAMS_DATABASE[0];
      return { title: 'JAMB / WAEC Drill', subtitle: 'Timed national exam mock', exam };
    }
    if (classLevel === 'JSS 3') {
      const exam = CBT_EXAMS_DATABASE.find(e => e.classLevel === 'JSS 3') || CBT_EXAMS_DATABASE[0];
      return { title: 'BECE Junior Drill', subtitle: 'Junior secondary mock', exam };
    }
    const exam = CBT_EXAMS_DATABASE.find(e => e.classLevel === classLevel) || CBT_EXAMS_DATABASE[0];
    return { title: 'Termly Assessment', subtitle: `${classLevel} Continuous Assessment`, exam };
  };

  const drillConfig = getDrillConfig(student.classLevel);

  // Dedicated Aspirant Hub for University Aspirants
  if (student.classLevel === 'University Aspirant') {
    if (!isFeatureEnabled('aspirantHub')) {
      return (
        <OTAModulePausedCard
          moduleName="JAMB & Aspirant CBT Hub"
          message={getPausedFeatureMessage('aspirantHub')}
          actionLabel={isSuperAdmin ? 'Switch to SS 3 Preview' : 'Refresh Status'}
          onBackToDashboard={() => {
            if (isSuperAdmin) {
              updateStudentClass('SS 3', 'Science');
            } else {
              void refreshOTAStatus();
            }
          }}
        />
      );
    }
    return <AspirantDashboard />;
  }

  // Motion animation variants for staggered cascade
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.03
      }
    }
  };

  const tileVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 300,
        damping: 22
      }
    }
  };

  const currentPlan = student.subscriptionPlan || (student.isSubscribed ? 'basic' : 'free');

  return (
    <div className="flex-1 min-h-0 h-full w-full overflow-y-auto px-4 pt-4 pb-24 space-y-4 touch-pan-y text-slate-100 bg-[#101C34]">
      {/* =========================================================================
          RESTORED TOP PROFILE, RANK STATUS, TIER PILL & SCHOOL LINK HEADER
         ========================================================================= */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#0F1A30] via-[#142343] to-[#0A1222] border-2 border-[#84CC16]/70 rounded-3xl p-4 sm:p-5 shadow-[0_16px_36px_rgba(0,0,0,0.5),0_0_30px_rgba(132,204,22,0.25)] space-y-3.5">
        {/* Ambient glowing radial lights in corners */}
        <div className="absolute -top-14 -left-14 w-40 h-40 bg-[#84CC16]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-14 -right-14 w-44 h-44 bg-[#FF5B00]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Hero Profile Row: Signature Image 1 Layout */}
        <div className="flex items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3.5 min-w-0">
            {/* 3D Glowing Avatar Halo */}
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  avatarFileInputRef.current?.click();
                }}
                className="relative group w-16 h-16 rounded-full overflow-hidden ring-4 ring-[#84CC16] ring-offset-2 ring-offset-[#101C34] shadow-[0_0_24px_rgba(132,204,22,0.65)] transition-all cursor-pointer flex items-center justify-center bg-slate-900"
                title="Click avatar to update photo"
              >
                <PersonaAvatar
                  name={displayName}
                  src={
                    currentUserProfile?.avatarUrl !== undefined
                      ? currentUserProfile.avatarUrl
                      : student.uniformPhotoUrl
                  }
                  alt={displayName}
                  className="w-full h-full rounded-full"
                  textClassName="text-lg"
                />

                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                  <Camera className="w-5 h-5 text-[#84CC16]" />
                </div>
              </button>

              {student.uniformVerified && (
                <div
                  className="absolute -bottom-0.5 -right-0.5 bg-[#84CC16] text-slate-950 rounded-full p-1 shadow-[0_0_10px_#84CC16]"
                  title="Uniform Verified Scholar"
                >
                  <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
                </div>
              )}

              <input
                ref={avatarFileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarFileChange}
                className="hidden"
              />
            </div>

            {/* Name, Rank Badge & High-Contrast XP Progress Readout */}
            <div className="min-w-0 space-y-1.5 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-black text-white tracking-tight drop-shadow-sm truncate">
                  {displayName}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    setIsRankRoadmapOpen(true);
                  }}
                  className="text-xs font-black text-[#84CC16] bg-[#84CC16]/20 hover:bg-[#84CC16]/30 border border-[#84CC16]/60 rounded-xl px-2.5 py-0.5 shadow-[0_0_10px_rgba(132,204,22,0.3)] flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  title="View Rank Mastery Gates & Daily XP Quota"
                >
                  <span>{student.classLevel} {rankProgress.currentRank} 🏆</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              {/* Crisp White XP Readout Above Lime Progress Track */}
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setIsRankRoadmapOpen(true);
                }}
                className="w-full max-w-[240px] sm:max-w-[275px] space-y-1 text-left cursor-pointer group"
                title="Tap to inspect promotion gates and daily XP limit"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] leading-none">
                  <span className="font-black font-mono tabular-nums text-white tracking-wide whitespace-nowrap group-hover:text-[#A3E635] transition-colors">
                    {rankProgress.currentXP.toLocaleString()} / {rankProgress.target.toLocaleString()} XP
                  </span>
                  <span
                    className={`text-[10px] font-semibold whitespace-nowrap truncate ${
                      rankProgress.gatesPending ? 'text-amber-300' : 'text-slate-300'
                    }`}
                  >
                    {rankProgress.isMaxRank
                      ? 'Top Rank'
                      : rankProgress.gatesPending
                      ? `Gates Pending`
                      : `Next: ${rankProgress.nextRank}`}
                  </span>
                </div>
                <div
                  className="w-full h-2.5 bg-[#0B1323] rounded-full p-0.5 border border-[#84CC16]/60 shadow-inner overflow-hidden flex items-center"
                  role="progressbar"
                  aria-valuenow={rankProgress.currentXP}
                  aria-valuemin={0}
                  aria-valuemax={rankProgress.target}
                  aria-label={`${rankProgress.currentXP} of ${rankProgress.target} XP toward ${rankProgress.nextRank}`}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${rankProgress.currentXP > 0 ? Math.min(100, Math.max(6, rankProgress.percent)) : 0}%`
                    }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-[#84CC16] via-[#A3E635] to-[#84CC16] shadow-[0_0_10px_#84CC16]"
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono tabular-nums">
                  <span>
                    Today: {explorerStatus.dailyXpEarned}/{explorerStatus.dailyXpCap} XP
                  </span>
                  {explorerStatus.isDailyCapReached ? (
                    <span className="text-amber-300 font-semibold">Daily Cap</span>
                  ) : (
                    <span className="text-slate-400 group-hover:text-slate-200">Tap for Gates</span>
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* Right Header: Glowing Living Streak Flame */}
          <div className="flex flex-col items-end shrink-0 relative z-10">
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                filter: [
                  'drop-shadow(0 0 6px rgba(255,91,0,0.5))',
                  'drop-shadow(0 0 14px rgba(255,91,0,0.8))',
                  'drop-shadow(0 0 6px rgba(255,91,0,0.5))'
                ]
              }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center gap-1.5 bg-gradient-to-r from-[#FF5B00] to-[#E04F00] border border-orange-300/40 rounded-2xl px-3.5 py-1.5 text-white shadow-[0_4px_16px_rgba(255,91,0,0.4)] cursor-pointer"
              onClick={() => {
                playSound.tileTap();
              }}
              title="Daily Study Streak"
            >
              <Flame className="w-5 h-5 text-white fill-white drop-shadow-sm" />
              <span className="text-base font-black font-mono tabular-nums text-white">
                {student.streakDays || 3}
              </span>
            </motion.div>
            <span className="text-[10px] text-orange-300 font-extrabold mt-1">Study Streak</span>
          </div>
        </div>

        {/* Secondary Row: Tier Package Button & School Code Link */}
        <div className="pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2 flex-wrap relative z-10">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Restored Subscription Tier Pill Button */}
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                openStudentSubscriptionModal();
              }}
              className={`text-xs font-black px-3 py-1 rounded-xl border-2 transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 shadow-md ${
                currentPlan === 'elite'
                  ? 'bg-gradient-to-r from-purple-900 to-indigo-900 text-purple-200 border-purple-400 shadow-purple-500/30'
                  : currentPlan === 'standard'
                  ? 'bg-[#84CC16]/25 text-[#84CC16] border-[#84CC16] shadow-[#84CC16]/30'
                  : currentPlan === 'basic'
                  ? 'bg-blue-950 text-blue-300 border-blue-400 shadow-blue-500/20'
                  : 'bg-amber-950/80 text-amber-300 border-amber-500 shadow-amber-500/20 hover:bg-amber-900'
              }`}
              title="Click to view subscription packages"
            >
              {currentPlan === 'elite' ? '👑 Elite Scholar' : currentPlan === 'standard' ? '★ Standard Plan' : currentPlan === 'basic' ? 'Basic Plan' : 'Free Tier (Upgrade) ★'}
            </button>

            {/* School & Link School Code */}
            <div className="flex items-center gap-1.5 text-xs text-slate-300">
              <span className="font-semibold text-slate-200">
                {displaySchool}
              </span>
              {student.schoolCode ? (
                <span className="text-[10px] font-mono font-bold text-[#84CC16] bg-[#84CC16]/15 border border-[#84CC16]/40 rounded-lg px-2 py-0.5">
                  Code: {student.schoolCode}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    setIsLinkSchoolModalOpen(true);
                  }}
                  className="text-[11px] font-black text-[#84CC16] hover:text-[#A3E635] underline cursor-pointer bg-[#84CC16]/10 px-2.5 py-0.5 rounded-lg border border-[#84CC16]/30"
                >
                  + Link School Code
                </button>
              )}
            </div>
          </div>

          {/* Aspirant Hub Preview Switch (Super Admin only; regular students stay locked to sign-up class) */}
          {isSuperAdmin && (
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                updateStudentClass('University Aspirant', 'Science');
              }}
              className="text-[11px] text-amber-300 font-black bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 hover:to-orange-500/30 px-2.5 py-1 rounded-xl border border-amber-500/40 shrink-0 cursor-pointer transition-all shadow-xs inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>★ Aspirant Hub (Admin)</span>
              {!isFeatureEnabled('aspirantHub') && <PausedBadge />}
            </button>
          )}
        </div>

        {/* Enrolled Class Indicator (Locked) */}
        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2 relative z-10">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-300 uppercase tracking-wider shrink-0">
            <GraduationCap className="w-3.5 h-3.5 text-[#84CC16]" />
            <span>Enrolled Class:</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-[#101C34] border border-[#84CC16]/40 text-xs font-black text-white">
            <span>{student.classLevel || 'JSS 1'}</span>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#84CC16]">
              <Lock className="w-3 h-3" />
              <span>Locked</span>
            </span>
          </div>
        </div>

        {/* Restored Parent Link Code Voucher Strip */}
        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2.5 flex-wrap relative z-10">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-xl bg-[#84CC16]/20 border border-[#84CC16]/50 text-[#84CC16] shadow-[0_0_8px_rgba(132,204,22,0.3)]">
              <KeyRound className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-black text-slate-200 uppercase tracking-wider">
                  Parent Link Code
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    setIsParentLinkInfoOpen(true);
                  }}
                  className="text-[10px] text-[#84CC16] hover:underline cursor-pointer font-bold"
                >
                  How to link?
                </button>
              </div>
              <p className="text-[10px] text-slate-400 leading-none mt-0.5">
                Share this code with your parent to link their guardian portal.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {needsTrialSaveForLinkCode ? (
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  openSaveProgressModal('Save your 7-day trial with Phone + 4-digit PIN to generate a permanent Parent Link Code.', 'student');
                }}
                className="py-1.5 px-3 rounded-xl bg-[#84CC16] hover:bg-[#A3E635] active:scale-95 text-slate-950 text-[11px] font-black flex items-center gap-1.5 transition-all cursor-pointer shadow-[0_0_10px_rgba(132,204,22,0.4)] whitespace-nowrap"
              >
                <span>Save Trial for Link Code</span>
              </button>
            ) : (
              <>
                <span className="font-mono font-black text-xs tracking-wider text-[#84CC16] bg-[#0C1527] px-3 py-1 rounded-xl border border-[#84CC16]/40 shadow-inner select-all">
                  {studentLinkCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopyLinkCode}
                  className="py-1 px-3 rounded-xl bg-[#84CC16] hover:bg-[#A3E635] active:scale-95 text-slate-950 text-[10px] font-black flex items-center gap-1 transition-all cursor-pointer shadow-[0_0_10px_rgba(132,204,22,0.4)]"
                  title="Copy link code"
                >
                  {isCopiedLinkCode ? <Check className="w-3 h-3 stroke-[3]" /> : <Copy className="w-3 h-3" />}
                  <span>{isCopiedLinkCode ? 'Copied' : 'Copy'}</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Share Progress & Contact/Feedback Action Strip */}
        <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 relative z-10">
          <span className="text-[11px] text-slate-300 font-medium">
            Celebrate learning wins or tell us what you need
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                openShareModal({
                  mode: 'progress',
                  headline: `${displayName} (${student.classLevel}) reached ${student.xp.toLocaleString()} XP!`,
                  subtitle: `Building a ${student.streakDays || 1}-day study streak as a ${rankProgress.currentRank} on Student Companion.`,
                  highlightStat: `${rankProgress.currentRank} · ${verifiedNotesCount} Verified Notes`,
                  sourceContext: 'student_dashboard_header'
                });
              }}
              className="min-h-[34px] px-3 py-1 rounded-xl bg-[#84E000]/15 hover:bg-[#84E000]/25 border border-[#84E000]/45 text-[#84E000] text-[11px] font-black inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Progress</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                openContactFeedbackModal('student_dashboard');
              }}
              className="min-h-[34px] px-3 py-1 rounded-xl bg-[#FF5B00]/15 hover:bg-[#FF5B00]/25 border border-[#FF5B00]/45 text-orange-200 text-[11px] font-black inline-flex items-center gap-1.5 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#FF5B00]" />
              <span>Feedback</span>
            </button>
          </div>
        </div>
      </div>

      {!isGuestSession && <LocationConfirmationCard role="student" />}

      {/* =========================================================================
          MAIN HUBS: Staggered Cascade Bento Grid (Image 1 Style)
         ========================================================================= */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3.5"
      >
        {/* TILE 1: LESSON NOTES (Hero Card - Electric Orange Gradient) */}
        <motion.div
          variants={tileVariants}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          onClick={() => {
            playSound.tileTap();
            openNoteReader(currentTopic);
          }}
          className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-r from-[#FF5B00] via-[#FF6E1A] to-[#FF5B00] shadow-[0_12px_28px_rgba(255,91,0,0.35)] border-2 border-white/20 cursor-pointer select-none group"
        >
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/15 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-start justify-between relative z-10">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-black uppercase tracking-wider text-white/80">
                  {student.classLevel} Syllabus · Week {currentTopic.weekNumber}
                </span>
                {!isFeatureEnabled('lessonNotes') && <PausedBadge />}
              </div>
              <h2 className="text-2xl font-black text-white tracking-tight mt-0.5">
                Lesson Notes
              </h2>
              <p className="text-xs font-medium text-white/90 mt-1 max-w-[240px] line-clamp-1">
                {currentTopic.topicTitle}
              </p>
              <p className="text-[11px] font-mono tabular-nums font-bold text-white/85 mt-1">
                {verifiedNotesCount} verified read · {verifiedStudyMinutes}m active study
              </p>
            </div>

            {/* 3D Animated Open Books with Calmed Gears Visual */}
            <div className="relative w-28 h-20 flex items-center justify-center shrink-0">
              <motion.div
                animate={{ rotate: [0, 4, -2, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                <div className="w-20 h-14 bg-white rounded-xl shadow-xl border-2 border-orange-200 transform -rotate-2 p-1.5 flex flex-col justify-between">
                  <div className="flex items-center justify-between border-b border-orange-100 pb-0.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF5B00]" />
                    <span className="text-[8px] font-bold text-slate-700">NERDC</span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-1 bg-slate-200 rounded w-full" />
                    <div className="h-1 bg-slate-200 rounded w-3/4" />
                  </div>
                  <div className="flex justify-end">
                    <div className="w-5 h-5 rounded-full bg-[#84CC16] flex items-center justify-center text-slate-950 shadow-md">
                      <Play className="w-2.5 h-2.5 fill-slate-950 ml-0.5" />
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-1 -right-1 text-yellow-300 drop-shadow-md text-base"
              >
                ⚙️
              </motion.div>
            </div>
          </div>

          {/* Interactive Scrub Bar with Play Button */}
          <div className="mt-4 pt-3 border-t border-white/20 flex items-center gap-3 relative z-10">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                playSound.tileTap();
                setIsPlayingAudio(!isPlayingAudio);
              }}
              className="w-8 h-8 rounded-full bg-white text-[#FF5B00] shadow-md flex items-center justify-center hover:scale-105 transition-transform shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-[#FF5B00] ml-0.5" />
            </button>

            <div className="flex-1 relative flex items-center">
              <div className="w-full h-2.5 rounded-full bg-black/20 overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-yellow-300 to-[#84CC16] rounded-full transition-all"
                  style={{ width: `${audioScrubProgress}%` }}
                />
              </div>
              <div
                className="absolute w-4 h-4 rounded-full bg-white border-2 border-[#84CC16] shadow-md -translate-x-1/2 cursor-pointer hover:scale-125 transition-transform"
                style={{ left: `${audioScrubProgress}%` }}
              />
            </div>

            <span className="text-[11px] font-bold text-white font-mono">
              12:45
            </span>
          </div>
        </motion.div>

        {/* FOUNDATION RESET (CATCH-UP) CARD FOR PRIMARY, JSS 1-3 & SS 1 */}
        {isClassEligibleForFoundationReset(student.classLevel) && (() => {
          const planCheckIns = foundationCheckIns.filter(
            (c) =>
              (activeFoundationPlan && c.planId === activeFoundationPlan.id) ||
              (student.id && c.learnerId === student.id)
          );
          const latestCheckIn = planCheckIns[0] || null;
          const activeMilestone = activeFoundationPlan?.milestones?.find(
            (m) => m.status === 'current_focus'
          );
          const completedCount =
            activeFoundationPlan?.milestones?.filter((m) => m.status === 'completed').length || 0;

          return (
            <motion.div
              variants={tileVariants}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => {
                playSound.tileTap();
                setActiveStudentTab('foundation-reset');
              }}
              className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-r from-[#0F233A] via-[#172B49] to-[#122620] border-2 border-[#84E000]/65 shadow-[0_12px_30px_rgba(132,224,0,0.18)] cursor-pointer select-none group space-y-3"
            >
              <div className="flex items-start justify-between gap-3 relative z-10">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-[#FF5B00] text-white px-2 py-0.5 rounded-lg">
                      Foundation Reset · Catch-Up
                    </span>
                    <span className="text-[10px] font-black bg-[#84E000]/20 text-[#84E000] border border-[#84E000]/40 px-2 py-0.5 rounded-lg">
                      No Termly Fee
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">
                    {activeFoundationPlan
                      ? 'Your Catch-Up Plan & Milestone Wins'
                      : 'Need a Fresh Start on Reading or Basic Maths?'}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeFoundationPlan
                      ? `${
                          activeFoundationPlan.readingLevel
                            ? `Reading: ${activeFoundationPlan.readingLevel}`
                            : ''
                        }${
                          activeFoundationPlan.readingLevel && activeFoundationPlan.mathsLevel
                            ? ' · '
                            : ''
                        }${
                          activeFoundationPlan.mathsLevel
                            ? `Basic Maths: ${activeFoundationPlan.mathsLevel}`
                            : ''
                        } · ${completedCount} Milestone${completedCount === 1 ? '' : 's'} Completed`
                      : 'Take a quick gap check, build short 2–4 week milestones, and practice simple steps that connect back to your classwork.'}
                  </p>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF5B00] to-[#84E000] flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Target className="w-6 h-6" />
                </div>
              </div>

              {(activeMilestone || latestCheckIn) && (
                <div className="p-3 rounded-2xl bg-[#091224]/90 border border-slate-700/80 space-y-1.5 text-xs relative z-10">
                  {activeMilestone && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#84E000] font-black">
                        Current Focus: {activeMilestone.title}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0">
                        {activeMilestone.weekRange}
                      </span>
                    </div>
                  )}
                  {latestCheckIn && (
                    <p className="text-[11px] text-slate-200 leading-snug">
                      <strong className="text-white">{latestCheckIn.tutorName}:</strong>{' '}
                      {latestCheckIn.gapAddressedNote}{' '}
                      <span className="text-[#FF5B00] font-semibold">
                        Next: {latestCheckIn.nextTargetNote}
                      </span>
                    </p>
                  )}
                </div>
              )}

              <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-bold relative z-10">
                <span className="text-[#84E000] flex items-center gap-1">
                  <span>{activeFoundationPlan ? 'Open Milestones & Skill Cards' : 'Start Quick Gap Check'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
                {activeFoundationPlan && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      playSound.tileTap();
                      openShareModal({
                        mode: 'progress',
                        headline: `${displayName} is making strong catch-up progress in Foundation Reset!`,
                        subtitle: latestCheckIn
                          ? `Latest mentor win: ${latestCheckIn.gapAddressedNote}`
                          : `Working on ${activeMilestone?.title || 'core Reading & Basic Maths skills'}.`,
                        highlightStat: `${completedCount} Milestone${completedCount === 1 ? '' : 's'} Won`,
                        sourceContext: 'student_foundation_card'
                      });
                    }}
                    className="px-3 py-1 rounded-xl bg-[#84E000] hover:bg-[#9AF214] text-slate-950 text-[11px] font-black inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Share2 className="w-3 h-3" />
                    <span>Share Win</span>
                  </button>
                )}
              </div>
            </motion.div>
          );
        })()}

        {/* JSS SPECIAL TILE: BECE 10-YEAR PAST QUESTIONS ARCHIVE */}
        {(student.classLevel?.startsWith('JSS')) && (
          <motion.div
            variants={tileVariants}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => {
              playSound.tileTap();
              setActiveStudentTab('bece-past-questions');
            }}
            className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 shadow-[0_12px_28px_rgba(217,119,6,0.35)] border-2 border-amber-300/40 cursor-pointer select-none group"
          >
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-start justify-between relative z-10">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-black uppercase tracking-wider text-amber-200">
                    Official Junior Secondary Archive · 10 Years
                  </span>
                  <span className="text-[10px] font-black bg-white/20 text-white px-2 py-0.5 rounded-full uppercase">
                    2015–2024
                  </span>
                </div>
                <h2 className="text-2xl font-black text-white tracking-tight mt-0.5">
                  BECE Past Questions
                </h2>
                <p className="text-xs font-medium text-amber-100 mt-1 max-w-[280px]">
                  National NECO & State Junior WAEC across 8 core subjects with Chief Examiner step-by-step solutions
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[10px] font-black bg-slate-950/40 text-amber-200 px-2 py-0.5 rounded-md border border-amber-300/20">
                    Study & Timed Drill Modes
                  </span>
                  <span className="text-[10px] font-bold text-white/90">
                    8 Subjects · 10 Exam Years
                  </span>
                </div>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-white/20 border-2 border-white/40 flex items-center justify-center text-white shrink-0 shadow-lg group-hover:scale-105 transition-transform">
                <Award className="w-7 h-7 text-amber-200" />
              </div>
            </div>

            <div className="mt-3.5 pt-2.5 border-t border-white/20 flex items-center justify-between text-xs font-bold text-amber-100">
              <span>Mathematics, English, Basic Science & Tech + More</span>
              <span className="flex items-center gap-1 text-white font-black">
                <span>Launch BECE Archive</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </motion.div>
        )}

        {/* 2-COLUMN ASYMMETRIC GRID: Quizzes & Coach */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* TILE 2: INTERACTIVE QUIZZES (Multi-Ring Donut Visual) */}
          <motion.div
            variants={tileVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              playSound.tileTap();
              startExam(drillConfig.exam);
            }}
            className="rounded-3xl p-4 bg-gradient-to-b from-[#1C1428] to-[#120E1E] border-2 border-[#FF5B00]/40 hover:border-[#FF5B00] shadow-xl flex flex-col justify-between cursor-pointer select-none group relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-[10px] font-bold text-[#FF5B00] uppercase tracking-wider">
                  CBT Drills
                </span>
                {!isFeatureEnabled('cbtExams') ? (
                  <PausedBadge />
                ) : (
                  <span className="text-[10px] font-black text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded-md border border-amber-400/20">
                    +50 XP
                  </span>
                )}
              </div>
              <h3 className="text-lg font-black text-white tracking-tight leading-tight">
                Interactive Quizzes
              </h3>
            </div>

            {/* Concentric Progress Rings Visual */}
            <div className="my-3 flex items-center justify-center">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r="46"
                    stroke="#1E293B"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r="46"
                    stroke="#84CC16"
                    strokeWidth="8"
                    strokeDasharray="289"
                    strokeDashoffset="75"
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>

                <svg className="absolute w-20 h-20 -rotate-90">
                  <circle
                    cx="40"
                    cy="40"
                    r="32"
                    stroke="#1E293B"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="32"
                    stroke="#FF5B00"
                    strokeWidth="8"
                    strokeDasharray="201"
                    strokeDashoffset="60"
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>

                <div className="absolute w-10 h-10 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-lg">
                  <Check className="w-5 h-5 stroke-[3] text-slate-950" />
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-1 border-t border-slate-800">
              <div className="flex items-center justify-between text-[11px] text-slate-300">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#84CC16]" />
                  <span>Mathematics</span>
                </span>
                <span className="font-bold text-[#84CC16] font-mono">85%</span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-300">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF5B00]" />
                  <span>English Lang</span>
                </span>
                <span className="font-bold text-[#FF5B00] font-mono">72%</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: AI Study Coach & Weekly Challenges */}
          <div className="flex flex-col gap-3.5">
            {/* TILE 3: AI STUDY COACH (Calmed Gentle Robot Float) */}
            <motion.div
              variants={tileVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                playSound.tileTap();
                setActiveStudentTab('ai-coach');
              }}
              className="rounded-3xl p-4 bg-gradient-to-br from-[#84CC16] via-[#65A30D] to-[#4D7C0F] text-slate-950 shadow-xl border-2 border-white/20 cursor-pointer select-none group relative overflow-hidden"
            >
              <div>
                <div className="flex items-start justify-between gap-1">
                  <h3 className="text-lg font-black text-slate-950 tracking-tight leading-tight">
                    AI Study Coach
                  </h3>
                  {!isFeatureEnabled('aiCoach') && <PausedBadge />}
                </div>
                <p className="text-[11px] font-bold text-slate-900/90 mt-0.5">
                  {!isFeatureEnabled('aiCoach') ? 'Paused · Tap for notice' : 'Ask any question 24/7'}
                </p>
              </div>

              {/* 3D Cute Friendly Robot Face Graphic with Gentle 5s Hover */}
              <div className="mt-2 flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative"
                >
                  <div className="w-24 h-16 rounded-2xl bg-white border-3 border-slate-900 shadow-xl flex flex-col items-center justify-center relative p-1">
                    <div className="flex items-center justify-around w-16">
                      <motion.div
                        animate={{ scaleY: [1, 0.1, 1] }}
                        transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.05, 0.1] }}
                        className="w-4 h-4 rounded-md bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]"
                      />
                      <motion.div
                        animate={{ scaleY: [1, 0.1, 1] }}
                        transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.05, 0.1] }}
                        className="w-4 h-4 rounded-md bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]"
                      />
                    </div>
                    <div className="w-6 h-1 rounded-full bg-slate-800 mt-1.5" />
                    <div className="absolute -left-2 w-3 h-8 rounded-full bg-slate-900" />
                    <div className="absolute -right-2 w-3 h-8 rounded-full bg-slate-900" />
                  </div>
                </motion.div>
              </div>

              {/* Soft Audio Wave indicator */}
              <div className="flex items-center justify-center gap-1 mt-2">
                {[6, 12, 18, 10, 14, 8].map((h, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [`${h}px`, `${h * 1.3}px`, `${h}px`] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 }}
                    className="w-1 rounded-full bg-slate-950"
                  />
                ))}
              </div>
            </motion.div>

            {/* TILE 4: WEEKLY CHALLENGES (Star Shield & Timer) */}
            <motion.div
              variants={tileVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                playSound.tileTap();
                setActiveStudentTab('competitions');
              }}
              className="rounded-3xl p-3.5 bg-gradient-to-b from-[#18264A] to-[#0E172B] border-2 border-indigo-500/40 hover:border-indigo-400 shadow-xl cursor-pointer select-none group"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider">
                  National Cup
                </span>
                {!isFeatureEnabled('competitions') ? (
                  <PausedBadge />
                ) : (
                  <span className="text-[9px] font-bold text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-400/20">
                    ₦50k Pool
                  </span>
                )}
              </div>

              <h4 className="text-sm font-black text-white tracking-tight mt-0.5">
                Weekly Challenges
              </h4>

              <div className="my-2 flex items-center justify-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-b from-yellow-400 to-amber-600 shadow-lg shadow-amber-500/30 flex items-center justify-center text-white border-2 border-yellow-200">
                  <Star className="w-8 h-8 fill-white stroke-none drop-shadow" />
                </div>
              </div>

              <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-amber-300 font-mono">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>⏱️ 2:00:00 Left</span>
              </div>

              <button
                type="button"
                className="w-full mt-2 py-1 px-2 rounded-xl bg-white text-slate-950 text-[10px] font-black hover:bg-slate-100 transition-colors shadow-sm"
              >
                Join Week 2 Challenge
              </button>
            </motion.div>
          </div>
        </div>

        {/* 2-COLUMN LOWER ROW: Tutor Marketplace & Whiteboard */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* TILE 5: TUTOR MARKETPLACE */}
          <motion.div
            variants={tileVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              playSound.tileTap();
              setActiveStudentTab('tutors');
            }}
            className="rounded-3xl p-4 bg-[#14203D] border-2 border-blue-500/30 hover:border-blue-400 shadow-xl cursor-pointer select-none group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="w-10 h-10 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                  <Compass className="w-5 h-5" />
                </div>
                {!isFeatureEnabled('tutorMarketplace') && <PausedBadge />}
              </div>
              <h3 className="text-base font-black text-white tracking-tight leading-tight">
                Tutor Marketplace
              </h3>
              <div className="flex items-center gap-1 text-amber-400 text-xs mt-1">
                <span className="text-[10px] text-slate-300 font-medium">
                  {registeredTutors.length > 0
                    ? `${registeredTutors.length} active tutor${registeredTutors.length === 1 ? '' : 's'}`
                    : 'Verified Educators'}
                </span>
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between">
              <div className="flex -space-x-2 overflow-hidden">
                {registeredTutors.slice(0, 3).map((t) => {
                  const initials = t.name
                    .split(' ')
                    .map(p => p[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase();
                  return (
                    <div
                      key={t.id}
                      className="inline-block h-6 w-6 rounded-full ring-2 ring-[#14203D] bg-emerald-600 text-[9px] font-bold flex items-center justify-center text-white"
                    >
                      {initials}
                    </div>
                  );
                })}
                {registeredTutors.length === 0 && (
                  <div className="inline-block h-6 w-6 rounded-full ring-2 ring-[#14203D] bg-slate-700 text-[9px] font-bold flex items-center justify-center text-slate-300">
                    0
                  </div>
                )}
              </div>
              <span className="text-[10px] font-bold text-[#84CC16]">
                {!isFeatureEnabled('tutorMarketplace')
                  ? 'Tap for notice'
                  : registeredTutors.length > 0
                  ? `${registeredTutors.length} Registered`
                  : 'Browse Tutors'}
              </span>
            </div>
          </motion.div>

          {/* TILE: INTERACTIVE WHITEBOARD (Strictly Gated on Live Confirmed Booking Window) */}
          <motion.div
            variants={tileVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              playSound.tileTap();
              if (!isFeatureEnabled('virtualClassroom')) {
                launchVirtualClassroom('disabled', 'student');
                return;
              }
              if (classroomEligibility.eligible && classroomEligibility.activeBooking) {
                setWhiteboardGateNotice(null);
                launchVirtualClassroom(classroomEligibility.activeBooking.id, 'student');
                return;
              }
              if (classroomEligibility.status === 'no_booking' || classroomEligibility.status === 'ended') {
                setWhiteboardGateNotice(classroomEligibility.reason);
                setActiveStudentTab('tutors');
                return;
              }
              setWhiteboardGateNotice(classroomEligibility.reason);
            }}
            className={`rounded-3xl p-4 border-2 shadow-xl cursor-pointer select-none group flex flex-col justify-between ${
              classroomEligibility.eligible
                ? 'bg-gradient-to-br from-[#101C34] to-[#1C2C4E] border-[#84CC16]/60 hover:border-[#84CC16]'
                : 'bg-[#101C34] border-slate-700/80 hover:border-amber-500/50'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div
                  className={`w-10 h-10 rounded-2xl border flex items-center justify-center ${
                    classroomEligibility.eligible
                      ? 'bg-[#84CC16]/20 border-[#84CC16]/40 text-[#84CC16]'
                      : 'bg-slate-800/80 border-slate-700 text-slate-400'
                  }`}
                >
                  {classroomEligibility.eligible ? <Radio className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                </div>
                {!isFeatureEnabled('virtualClassroom') && <PausedBadge />}
              </div>
              <h3 className="text-base font-black text-white tracking-tight leading-tight">
                Live Whiteboard
              </h3>
              <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                {whiteboardGateNotice ||
                  (classroomEligibility.eligible && classroomEligibility.activeBooking
                    ? `Live with ${classroomEligibility.activeBooking.tutorName}`
                    : classroomEligibility.status === 'too_early'
                    ? `Opens 10 mins before class (${formatWaitLabel(classroomEligibility.msUntilOpen)})`
                    : classroomEligibility.status === 'pending_parent'
                    ? 'Awaiting Parent PIN authorization'
                    : classroomEligibility.status === 'pending_tutor'
                    ? 'Awaiting Tutor acceptance'
                    : 'Locked until confirmed live booking starts')}
              </p>
            </div>

            <div
              className={`mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-[10px] font-bold ${
                classroomEligibility.eligible ? 'text-[#84CC16]' : 'text-amber-300'
              }`}
            >
              <span>
                {!isFeatureEnabled('virtualClassroom')
                  ? 'Paused · Tap for notice'
                  : classroomEligibility.eligible
                  ? 'Join Live Class'
                  : classroomEligibility.status === 'too_early'
                  ? formatWaitLabel(classroomEligibility.msUntilOpen)
                  : classroomEligibility.status === 'pending_parent'
                  ? 'Pending Parent PIN'
                  : classroomEligibility.status === 'pending_tutor'
                  ? 'Pending Tutor Approval'
                  : 'Book Live Class'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        </div>

        {/* TILE 6: GAMES HUB (Wide Arcade Card) */}
        <motion.div
          variants={tileVariants}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          onClick={() => {
            playSound.tileTap();
            setActiveStudentTab('games');
          }}
          className="rounded-3xl p-5 bg-gradient-to-r from-[#1E1238] via-[#2A164D] to-[#1E1238] border-2 border-purple-500/40 hover:border-purple-400 shadow-xl cursor-pointer select-none group relative overflow-hidden"
        >
          <div className="flex items-center justify-between relative z-10">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-purple-300 uppercase tracking-wider">
                  Brain Training & Arcade
                </span>
                {!isFeatureEnabled('gamesHub') && <PausedBadge />}
              </div>
              <h3 className="text-2xl font-black text-white tracking-tight mt-0.5">
                Games Hub
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-[200px]">
                12 Subject Games: Math Sprint, Bio Sort, Spelling Bee & Tetris
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-14 h-20 rounded-xl bg-gradient-to-b from-purple-700 to-indigo-900 border-2 border-purple-300 shadow-lg flex flex-col items-center justify-between p-1.5">
                <div className="w-full h-7 bg-slate-950 rounded border border-purple-400/50 flex items-center justify-center text-[8px] font-mono text-emerald-400 font-bold">
                  ★ PLAY
                </div>
                <div className="w-3 h-3 rounded-full bg-red-500 shadow-sm" />
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <div className="w-2 h-2 rounded-full bg-cyan-400" />
                </div>
              </div>
              <div className="text-2xl">🎮</div>
            </div>
          </div>

          <div className="mt-3.5 pt-2.5 border-t border-purple-800/60 flex items-center justify-between text-xs font-bold text-purple-300">
            <span>{!isFeatureEnabled('gamesHub') ? 'Paused · Tap for notice' : 'Play 12 Subject Games · Earn Streak XP'}</span>
            <span className="flex items-center gap-1 text-white">
              <span>{!isFeatureEnabled('gamesHub') ? 'Status' : 'Launch Arcade'}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </motion.div>

        {/* =========================================================================
            SCROLLABLE EXPANSION HUBS: ALL FEATURES FROM "MORE" IN BOLD GRIDS
           ========================================================================= */}
        <div className="pt-2">
          <div className="flex items-center justify-between pb-2">
            <span className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />
              <span>More Learning Hubs & Tools</span>
            </span>
            <span className="text-[10px] text-slate-400">Scroll to explore all</span>
          </div>

          {/* 2-COLUMN GRID: STEM Formulas & NERDC Syllabus */}
          <div className="grid grid-cols-2 gap-3.5">
            {/* TILE 7: STEM FORMULAS SHEET */}
            <motion.div
              variants={tileVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                playSound.tileTap();
                setActiveStudentTab('formulas');
              }}
              className="rounded-3xl p-4 bg-gradient-to-br from-[#1D1433] to-[#120B24] border-2 border-purple-500/40 hover:border-purple-400 shadow-xl cursor-pointer select-none group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="w-10 h-10 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
                    <Atom className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  {!isFeatureEnabled('scienceFormulas') && <PausedBadge />}
                </div>
                <h3 className="text-base font-black text-white tracking-tight leading-tight">
                  STEM Formulas
                </h3>
                <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                  Physics, Math & Chemistry equations with KaTeX symbols
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-purple-900/60 flex items-center justify-between text-[10px] font-bold text-purple-300">
                <span className="font-mono">E = mc² · F = ma</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>

            {/* TILE 8: NERDC SYLLABUS & SCHEME OF WORK */}
            <motion.div
              variants={tileVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                playSound.tileTap();
                setActiveStudentTab('syllabus');
              }}
              className="rounded-3xl p-4 bg-gradient-to-br from-[#112433] to-[#0A1620] border-2 border-cyan-500/40 hover:border-cyan-400 shadow-xl cursor-pointer select-none group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
                    <BookOpen className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  {!isFeatureEnabled('lessonNotes') && <PausedBadge />}
                </div>
                <h3 className="text-base font-black text-white tracking-tight leading-tight">
                  NERDC Syllabus
                </h3>
                <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                  Termly Schemes of Work & weekly breakdown for {student.classLevel}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-cyan-900/60 flex items-center justify-between text-[10px] font-bold text-cyan-300 tabular-nums">
                <span>{verifiedNotesCount > 0 ? `${verifiedNotesCount} Verified · Weeks 1–12` : 'Weeks 1–12'}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* 2-COLUMN GRID: Prepare For Exam & Student Forum */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* TILE 9: PREPARE FOR EXAM */}
          <motion.div
            variants={tileVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              playSound.tileTap();
              setActiveStudentTab('exam-prep');
            }}
            className="rounded-3xl p-4 bg-gradient-to-br from-[#241A12] to-[#140E0A] border-2 border-amber-500/40 hover:border-amber-400 shadow-xl cursor-pointer select-none group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
                  <Calendar className="w-5 h-5 stroke-[2.2]" />
                </div>
                {!isFeatureEnabled('examPrep') && <PausedBadge />}
              </div>
              <h3 className="text-base font-black text-white tracking-tight leading-tight">
                Prepare For Exam
              </h3>
              <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                SC AI Daily Study Calendar, diagnostic profiler & tutor credits
              </p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-amber-900/60 flex items-center justify-between text-[10px] font-bold text-amber-300">
              <span>{!isFeatureEnabled('examPrep') ? 'Paused · Tap for notice' : (examPrepState?.isUnlocked ? 'Timetable Active' : '₦4,000 Credits')}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* TILE 10: STUDENT COMMUNITY FORUM */}
          <motion.div
            variants={tileVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              playSound.tileTap();
              setActiveStudentTab('community');
            }}
            className="rounded-3xl p-4 bg-gradient-to-br from-[#12241D] to-[#0A1612] border-2 border-[#84CC16]/40 hover:border-[#84CC16] shadow-xl cursor-pointer select-none group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="w-10 h-10 rounded-2xl bg-[#84CC16]/20 border border-[#84CC16]/40 flex items-center justify-center text-[#84CC16]">
                  <MessageSquare className="w-5 h-5 stroke-[2.2]" />
                </div>
                {!isFeatureEnabled('communityForum') && <PausedBadge />}
              </div>
              <h3 className="text-base font-black text-white tracking-tight leading-tight">
                Student Forum
              </h3>
              <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                Ask tough questions, discuss past questions & study in groups
              </p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-emerald-900/60 flex items-center justify-between text-[10px] font-bold text-[#84CC16]">
              <span>{!isFeatureEnabled('communityForum') ? 'Paused · Tap for notice' : 'Active Peer Threads'}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        </div>

        {/* BECE PAST QUESTIONS EXPANSION TILE (For Senior Secondary students reviewing foundational junior papers) */}
        {!student.classLevel?.startsWith('JSS') && (
          <motion.div
            variants={tileVariants}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => {
              playSound.tileTap();
              setActiveStudentTab('bece-past-questions');
            }}
            className="rounded-3xl p-4 bg-gradient-to-r from-amber-950/70 via-slate-900 to-amber-950/50 border-2 border-amber-500/40 hover:border-amber-400 shadow-xl cursor-pointer select-none group flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-black text-white tracking-tight">
                    BECE Junior WAEC Archive (2015–2024)
                  </h3>
                  <span className="text-[10px] font-black bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full uppercase">
                    10 Years
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  Review foundational Junior Secondary past papers with worked Chief Examiner solutions
                </p>
              </div>
            </div>

            <ArrowRight className="w-5 h-5 text-amber-400 group-hover:translate-x-1 transition-transform shrink-0" />
          </motion.div>
        )}

        {/* TILE 11: NATIONAL COMPETITIONS ARENA (Full-Width Card) */}
        <motion.div
          variants={tileVariants}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          onClick={() => {
            playSound.tileTap();
            setActiveStudentTab('competitions');
          }}
          className="rounded-3xl p-4 bg-gradient-to-r from-[#18264A] via-[#241A12] to-[#18264A] border-2 border-yellow-500/40 hover:border-yellow-400 shadow-xl cursor-pointer select-none group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center text-yellow-400 shrink-0">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-black text-white tracking-tight">
                    Competitions & League
                  </h3>
                  {!isFeatureEnabled('competitions') ? (
                    <PausedBadge />
                  ) : (
                    <span className="text-[10px] font-black bg-[#FF5B00] text-slate-950 px-2 py-0.5 rounded-full uppercase">
                      Prizes
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  3-Day Academic Championship: Smartphones, tablets & inter-school trophies!
                </p>
              </div>
            </div>

            <ArrowRight className="w-5 h-5 text-yellow-400 group-hover:translate-x-1 transition-transform shrink-0" />
          </div>
        </motion.div>

        {/* TILE 12: UNIFORM AI VERIFICATION (Scholar Identity) */}
        <motion.div
          variants={tileVariants}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          onClick={() => {
            playSound.tileTap();
            setIsUniformModalOpen(true);
          }}
          className="rounded-3xl p-4 bg-[#14203D] border-2 border-[#84CC16]/40 hover:border-[#84CC16] shadow-xl cursor-pointer select-none group flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#84CC16]/20 border border-[#84CC16]/40 flex items-center justify-center text-[#84CC16] shrink-0">
              <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm font-black text-white">Uniform AI Verification</h3>
                {!isFeatureEnabled('uniformVerification') ? (
                  <PausedBadge />
                ) : student.uniformVerified ? (
                  <span className="text-[9px] font-black text-slate-950 bg-[#84CC16] px-1.5 py-0.2 rounded-full uppercase">
                    Verified
                  </span>
                ) : (
                  <span className="text-[9px] font-bold text-amber-300 bg-amber-950 px-1.5 py-0.2 rounded border border-amber-700 uppercase">
                    Pending
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {!isFeatureEnabled('uniformVerification')
                  ? 'Paused over-the-air · Tap to view status notice.'
                  : student.uniformVerified
                  ? 'Your student uniform is verified with TRCN school credentials.'
                  : 'Snap your school uniform to earn the Verified Scholar badge and unlock bonuses.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="py-1.5 px-3 rounded-xl bg-[#84CC16] text-slate-950 text-xs font-black shadow-sm shrink-0 whitespace-nowrap"
          >
            {!isFeatureEnabled('uniformVerification') ? 'Notice' : student.uniformVerified ? 'View' : 'Verify'}
          </button>
        </motion.div>
      </motion.div>

      {/* =========================================================================
          LINK SCHOOL CODE MODAL
         ========================================================================= */}
      {isLinkSchoolModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#101C34] border-2 border-[#84CC16]/40 rounded-3xl max-w-sm w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2 text-white font-black text-sm">
                <School className="w-4 h-4 text-[#84CC16]" />
                <span>Link to Your School</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setIsLinkSchoolModalOpen(false);
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Enter your school’s official 6–8 character School Code (e.g. <strong>SCH4P8W2</strong>) provided by your school administrator to verify enrollment and unlock official school curriculum notes and homework.
            </p>

            <form onSubmit={handleLinkSchoolSubmit} className="space-y-3">
              <input
                type="text"
                value={inputSchoolCode}
                onChange={(e) => {
                  setInputSchoolCode(e.target.value.toUpperCase());
                  if (linkFeedback) setLinkFeedback(null);
                }}
                placeholder="e.g. SCH4P8W2"
                maxLength={12}
                className="w-full bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl px-3 py-2.5 text-center font-mono font-black text-sm text-[#84CC16] uppercase tracking-widest placeholder-slate-500 focus:outline-none"
              />

              {linkFeedback && (
                <p className={`text-xs font-bold text-center ${linkFeedback.startsWith('✓') ? 'text-[#84CC16]' : 'text-red-400'}`}>
                  {linkFeedback}
                </p>
              )}

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsLinkSchoolModalOpen(false)}
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isVerifyingSchoolCode || !inputSchoolCode.trim()}
                  className="flex-1 py-2 px-3 rounded-xl bg-[#84CC16] disabled:opacity-50 text-slate-950 text-xs font-black cursor-pointer hover:bg-[#A3E635] shadow-md shadow-[#84CC16]/20"
                >
                  {isVerifyingSchoolCode ? 'Verifying...' : 'Link School'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          PARENT LINK CODE INFO MODAL
         ========================================================================= */}
      {isParentLinkInfoOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#101C34] border-2 border-[#84CC16]/40 rounded-3xl max-w-sm w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2 text-white font-black text-sm">
                <KeyRound className="w-4 h-4 text-[#84CC16]" />
                <span>Parent Link Voucher</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setIsParentLinkInfoOpen(false);
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs text-slate-300 space-y-2 leading-relaxed">
              <p>
                Your parent or guardian can monitor your academic progress, authorize tutor sessions, and review exam scores in real-time.
              </p>
              <div className="p-3 rounded-2xl bg-[#14203D] border border-slate-700/80 text-center space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Your Unique Voucher Code</span>
                <span className="text-base font-black font-mono text-[#84CC16] tracking-widest">{studentLinkCode}</span>
              </div>
              <ol className="list-decimal list-inside space-y-1 text-slate-400 text-[11px]">
                <li>Parent signs up/logs in choosing the <strong>Parent</strong> persona.</li>
                <li>Goes to <strong>Link Ward</strong> in their Parent Dashboard.</li>
                <li>Inputs code <strong>{studentLinkCode}</strong> to link instantly.</li>
              </ol>
            </div>

            <button
              type="button"
              onClick={() => {
                handleCopyLinkCode();
                setIsParentLinkInfoOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-[#84CC16] text-slate-950 text-xs font-black cursor-pointer hover:bg-[#A3E635]"
            >
              Copy Code & Close
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          RANK MASTERY ROADMAP & DAILY XP CAP MODAL
         ========================================================================= */}
      {isRankRoadmapOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#101C34] border border-[#84CC16]/40 rounded-3xl max-w-md w-full max-h-[88vh] overflow-y-auto p-5 space-y-4 shadow-2xl text-slate-100">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-[#84CC16]/20 text-[#84CC16]">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white">Rank Mastery Roadmap</h3>
                  <p className="text-[11px] text-slate-400">
                    Current Rank: <strong className="text-[#84CC16]">{rankProgress.currentRank}</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsRankRoadmapOpen(false)}
                className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Close rank roadmap"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Daily XP Cap & Rank Difficulty Rates */}
            <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300">Daily Earnable XP Limit</span>
                <span className="font-mono font-bold tabular-nums text-white">
                  {explorerStatus.dailyXpEarned} / {explorerStatus.dailyXpCap} XP
                </span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    explorerStatus.isDailyCapReached ? 'bg-amber-400' : 'bg-[#84CC16]'
                  }`}
                  style={{
                    width: `${Math.min(100, (explorerStatus.dailyXpEarned / explorerStatus.dailyXpCap) * 100)}%`
                  }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                <span>
                  Easy Tasks Rate: <strong className="text-amber-300">{Math.round(currentRankTier.easyMultiplier * 100)}%</strong>
                </span>
                <span>
                  Medium: <strong className="text-sky-300">{Math.round(currentRankTier.mediumMultiplier * 100)}%</strong>
                </span>
                <span>
                  Hard: <strong className="text-emerald-300">{Math.round(currentRankTier.hardMultiplier * 100)}%</strong>
                </span>
              </div>
            </div>

            {/* Next Rank Promotion Gates Checklist */}
            {!rankProgress.isMaxRank && (
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">
                    Next Rank: {rankProgress.nextRank}
                  </span>
                  <span className="font-mono tabular-nums text-[11px] font-bold text-[#84CC16]">
                    {rankProgress.currentXP.toLocaleString()} / {rankProgress.target.toLocaleString()} XP
                  </span>
                </div>

                {rankProgress.gatesPending && (
                  <p className="text-[11px] text-amber-300 leading-snug">
                    Your XP meets the {rankProgress.nextRank} threshold. Complete every mastery gate below to unlock your promotion:
                  </p>
                )}

                <div className="space-y-2 pt-1">
                  {rankProgress.gateChecks.map(gate => (
                    <div
                      key={gate.id}
                      className="flex items-center justify-between gap-2 text-xs px-2.5 py-2 rounded-xl bg-slate-900/90 border border-slate-800/80"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {gate.met ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                        )}
                        <span className={gate.met ? 'text-emerald-200 font-medium' : 'text-slate-200'}>
                          {gate.label}
                        </span>
                      </div>
                      <span className="font-mono tabular-nums text-[11px] font-bold text-slate-300 shrink-0">
                        {gate.current} / {gate.required}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsRankRoadmapOpen(false);
                      setActiveStudentTab('syllabus');
                    }}
                    className="py-2 px-3 min-h-[40px] rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
                  >
                    Read Lesson Notes
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsRankRoadmapOpen(false);
                      setActiveStudentTab('cbt');
                    }}
                    className="py-2 px-3 min-h-[40px] rounded-xl bg-[#84CC16] hover:bg-[#A3E635] text-xs font-black text-slate-950 cursor-pointer whitespace-nowrap"
                  >
                    Take CBT Exam
                  </button>
                </div>
              </div>
            )}

            {/* Full 5-Tier Rank Ladder */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-300">Official 5-Tier Rank Ladder</div>
              <div className="space-y-1.5">
                {RANK_LADDER.map(tier => {
                  const isCurrent = currentRankTier.rank === tier.rank;
                  const unlocked = rankProgress.currentXP >= tier.minXP && isCurrent;
                  return (
                    <div
                      key={tier.rank}
                      className={`p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                        isCurrent
                          ? 'bg-[#84CC16]/15 border-[#84CC16]/60 text-white'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-bold flex items-center gap-1.5">
                          <span>{tier.label}</span>
                          {isCurrent && (
                            <span className="text-[10px] font-semibold text-[#84CC16]">· Current</span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {tier.minXP === 0
                            ? 'Starting rank · Easy tasks 100% XP'
                            : `${tier.minStreakDays}d streak · ${tier.minVerifiedNotes} notes · ${tier.minQualifyingExams} exams (${tier.minExamScore}%+)`}
                        </div>
                      </div>
                      <span className={`font-mono tabular-nums font-bold shrink-0 ${unlocked ? 'text-[#84CC16]' : 'text-slate-200'}`}>
                        {tier.minXP.toLocaleString()} XP
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subscription Modal Container */}
      {isExamPrepModalOpen && (
        <ExamPrepUnlockModal
          isOpen={isExamPrepModalOpen}
          onClose={() => setIsExamPrepModalOpen(false)}
        />
      )}
    </div>
  );
};
