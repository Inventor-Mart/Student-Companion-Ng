import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AndroidDeviceFrame } from './components/device/AndroidDeviceFrame';
import { StudentDashboard } from './components/student/StudentDashboard';
import { StudentBottomNav } from './components/student/StudentBottomNav';
import { SchemeOfWorkHub } from './components/student/SchemeOfWorkHub';
import { LessonNoteReader } from './components/student/LessonNoteReader';
import { CBTEngine } from './components/student/CBTEngine';
import { AIUniformVerificationModal } from './components/student/AIUniformVerification';
import { GamesHub } from './components/student/GamesHub';
import { TutorDiscovery } from './components/student/TutorDiscovery';
import { ParentPortal } from './components/parent/ParentPortal';
import { ParentGuestPreview } from './components/parent/ParentGuestPreview';
import { PrimaryNurseryWorkspace } from './components/parent/PrimaryNurseryWorkspace';
import { TutorPortal } from './components/tutor/TutorPortal';
import { CompetitionsHub } from './components/student/CompetitionsHub';
import { SchoolAdminPortal } from './components/admin/SchoolAdminPortal';
import { SuperAdminPortal } from './components/admin/SuperAdminPortal';
import { ScienceFormulasHub } from './components/student/ScienceFormulasHub';
import { AnimatedEntryHub } from './components/landing/AnimatedEntryHub';
import { KnowMorePage } from './components/landing/KnowMorePage';
import { SignInPage } from './components/auth/SignInPage';
import { SignUpPage } from './components/auth/SignUpPage';
import { SaveProgressModal } from './components/auth/SaveProgressModal';
import { ApkGoogleAuthBridge } from './components/auth/ApkGoogleAuthBridge';
import { AiStudyCoach } from './components/student/AiStudyCoach';
import { StudentCommunityForum } from './components/student/StudentCommunityForum';
import { GrowthPartnerPortal } from './components/partner/GrowthPartnerPortal';
import { VirtualClassroomModal } from './components/classroom/VirtualClassroomModal';
import { PrepareForExamHub } from './components/student/exam-prep/PrepareForExamHub';
import { AspirantCBTSimulator } from './components/student/aspirant/AspirantCBTSimulator';
import { AspirantPastQuestionsHub } from './components/student/aspirant/AspirantPastQuestionsHub';
import { BecePastQuestionsHub } from './components/student/bece/BecePastQuestionsHub';
import { UniversityAdmissionGuide } from './components/student/aspirant/UniversityAdmissionGuide';
import { NationalMockTournaments } from './components/student/aspirant/NationalMockTournaments';
import { EducatorQuestionImporter } from './components/admin/EducatorQuestionImporter';
import { BroadcastNewsTicker } from './components/student/BroadcastNewsTicker';
import { PopupAnnouncementModal } from './components/student/PopupAnnouncementModal';
import { StudentSubscriptionModal } from './components/student/StudentSubscriptionModal';
import { XPAwardNotification } from './components/student/XPAwardNotification';
import { SplashScreen } from './components/common/SplashScreen';
import { ShieldAlert, LogOut, X, Clock, Trash2, AlertTriangle, Lock, Sparkles, LayoutGrid } from 'lucide-react';
import { AppUpdateGate, OTAModulePausedCard, PausedFeatureModal } from './components/common/AppUpdateGate';
import { OfflineIndicator } from './components/common/OfflineIndicator';
import { LegalAgreementModal } from './components/common/LegalAgreementModal';
import { DirectTutorChatDrawer } from './components/chat/DirectTutorChatDrawer';
import { FoundationResetWorkspace } from './components/foundation/FoundationResetWorkspace';
import { ContactFeedbackModal } from './components/common/ContactFeedbackModal';
import { ShareProgressModal } from './components/common/ShareProgressModal';
import {
  WhatsAppFloatingQuickButton,
  WhatsAppQuickBookSheet,
  WhatsAppBookingToastHost
} from './components/common/WhatsAppQuickBook';
import type { WhatsAppLeadSource } from './types';
import { hasAcceptedCurrentAgreement } from './utils/platformLegalAndFees';
import { useBackHandler } from './lib/backNavigation';

const AppContent: React.FC = () => {
  const [quotaExceeded, setQuotaExceeded] = React.useState(false);
  const [lockCountdownSec, setLockCountdownSec] = React.useState<number>(0);
  const [waQuickSheetSource, setWaQuickSheetSource] = React.useState<WhatsAppLeadSource | null>(null);

  React.useEffect(() => {
    const handler = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  const {
    currentRole,
    setCurrentRole,
    currentUserProfile,
    targetSignUpRole,
    setTargetSignUpRole,
    activeStudentTab,
    setActiveStudentTab,
    activeReadingNote,
    activeExam,
    currentScreen,
    setCurrentScreen,
    isAuthenticated,
    isSuperAdmin,
    isFeatureEnabled,
    getPausedFeatureMessage,
    signOutApp,
    acceptUserAgreement,
    isStudentSubscriptionModalOpen,
    targetSubscriptionPlan,
    closeStudentSubscriptionModal,
    isUniformModalOpen,
    setIsUniformModalOpen,
    activeClassroomSession,
    closeVirtualClassroom,
    securityStatus,
    refreshSecurityStatus,
    lastSecurityAlert,
    dismissSecurityAlert,
    isNotificationDrawerOpen,
    setIsNotificationDrawerOpen,
    pausedFeatureNotice,
    closePausedFeatureNotice,
    student,
    guestTrial,
    isGuestSession,
    trialStatus,
    enterGuestStudentTrial,
    enterGuestParentBrowse,
    enterGuestPrimaryNurseryWorkspace,
    enterGuestFoundationReset,
    foundationResetLaunchPerspective,
    exitFoundationResetLaunch,
    openSaveProgressModal,
    openShareModal,
    openContactFeedbackModal
  } = useApp();

  // Global LIFO Back Handlers for App-level Modals & Drawers
  useBackHandler(
    Boolean(pausedFeatureNotice),
    closePausedFeatureNotice,
    'paused-feature-modal'
  );
  useBackHandler(
    Boolean(activeClassroomSession),
    closeVirtualClassroom,
    'virtual-classroom-modal'
  );
  useBackHandler(
    isStudentSubscriptionModalOpen,
    closeStudentSubscriptionModal,
    'student-subscription-modal'
  );
  useBackHandler(
    isUniformModalOpen,
    () => setIsUniformModalOpen(false),
    'uniform-verification-modal'
  );
  useBackHandler(
    isNotificationDrawerOpen,
    () => setIsNotificationDrawerOpen(false),
    'notification-drawer'
  );

  const expiredLockRefreshRef = React.useRef<string | null>(null);

  React.useEffect(() => {
    if (securityStatus.accountStatus !== 'locked' || !securityStatus.lockedUntil) {
      expiredLockRefreshRef.current = null;
      setLockCountdownSec(0);
      return;
    }
    const targetMs = new Date(securityStatus.lockedUntil).getTime();
    const updateTick = () => {
      const rem = Math.max(0, Math.ceil((targetMs - Date.now()) / 1000));
      setLockCountdownSec(rem);
      if (rem === 0 && expiredLockRefreshRef.current !== securityStatus.lockedUntil) {
        expiredLockRefreshRef.current = securityStatus.lockedUntil || null;
        void refreshSecurityStatus();
      }
    };
    updateTick();
    const id = setInterval(updateTick, 1000);
    return () => clearInterval(id);
  }, [securityStatus.accountStatus, securityStatus.lockedUntil, refreshSecurityStatus]);

  // Screen 0: Sleek Deep Navy Splash Screen with Lottie Animation
  if (currentScreen === 'splash') {
    return (
      <SplashScreen
        durationMs={3000}
        onFinish={() => {
          if (isAuthenticated && currentUserProfile) {
            if (currentRole !== currentUserProfile.role) {
              setCurrentRole(currentUserProfile.role);
            }
            setCurrentScreen('app');
          } else if (isGuestSession && guestTrial?.isClassLocked && guestTrial.role === 'student') {
            setCurrentRole('student');
            setCurrentScreen('app');
          } else {
            setCurrentScreen('landing');
          }
        }}
      />
    );
  }

  // Screen 1: Animated Sound-Reactive Electric Orange & Lime Green Entry Hub
  if (currentScreen === 'landing') {
    return (
      <>
        <AppUpdateGate />
        <AnimatedEntryHub
          guestTrial={guestTrial}
          onSelectStudentClass={(classLevel, band) => {
            enterGuestStudentTrial(classLevel, band);
          }}
          onSelectPrimaryNursery={() => {
            enterGuestPrimaryNurseryWorkspace();
          }}
          onSelectParentGuest={() => {
            enterGuestParentBrowse();
          }}
          onSelectFoundationReset={(perspective) => {
            enterGuestFoundationReset(perspective);
          }}
          onSelectRoleOnboarding={(role) => {
            setTargetSignUpRole(role);
            setCurrentScreen('signup');
          }}
          onOpenSignIn={() => setCurrentScreen('signin')}
          onOpenSaveProgress={() => openSaveProgressModal()}
          onOpenKnowMore={() => setCurrentScreen('know_more')}
          onOpenShareApp={() =>
            openShareModal({ mode: 'app', sourceContext: 'landing_hub' })
          }
          onOpenFeedback={() => openContactFeedbackModal('landing_hub')}
          onOpenWhatsAppBooking={() => setWaQuickSheetSource('landing_quick')}
        />
        <WhatsAppFloatingQuickButton onOpenSheet={() => setWaQuickSheetSource('floating_quick')} />
        <WhatsAppQuickBookSheet
          isOpen={Boolean(waQuickSheetSource)}
          source={waQuickSheetSource || 'landing_quick'}
          onClose={() => setWaQuickSheetSource(null)}
        />
        <WhatsAppBookingToastHost />
      </>
    );
  }

  // Screen 2: The Sign-In Page
  if (currentScreen === 'signin') {
    return (
      <SignInPage
        onBackToLanding={() => setCurrentScreen('landing')}
        onSignInSuccess={() => setCurrentScreen('app')}
        onNavigateToSignUp={() => setCurrentScreen('signup')}
      />
    );
  }

  // Screen 2b: Role-Based Sign-Up & Onboarding
  if (currentScreen === 'signup') {
    return (
      <SignUpPage
        initialRole={targetSignUpRole}
        onBackToSignIn={() => setCurrentScreen('signin')}
        onSignUpSuccess={() => setCurrentScreen('app')}
      />
    );
  }

  // Screen 3: "Know More" Detailed Platform Architecture & Syllabus Page (Public Discovery)
  if (currentScreen === 'know_more') {
    return (
      <KnowMorePage
        onBackToLanding={() => setCurrentScreen('landing')}
        onLaunchApp={(role) => {
          if (!isAuthenticated) {
            setTargetSignUpRole(role || 'student');
            setCurrentScreen('signup');
          } else {
            if (role && currentUserProfile && currentUserProfile.role !== role) {
              setTargetSignUpRole(role);
              setCurrentScreen('signup');
            } else {
              if (currentUserProfile) setCurrentRole(currentUserProfile.role);
              setCurrentScreen('app');
            }
          }
        }}
      />
    );
  }

  // Protected View Guard: If unregistered non-guest user reaches 'app' screen, route to sign up
  if (currentScreen === 'app' && !isAuthenticated && !isGuestSession) {
    return (
      <SignUpPage
        initialRole={targetSignUpRole || currentRole || 'student'}
        onBackToSignIn={() => setCurrentScreen('signin')}
        onSignUpSuccess={() => setCurrentScreen('app')}
      />
    );
  }

  // Account Deletion / Suspension / Timed Lock / IP or Device Block Gate (Non-bypassable except Super Admins)
  if (
    currentScreen === 'app' &&
    isAuthenticated &&
    !isSuperAdmin &&
    (securityStatus.accountStatus === 'deleted' ||
      securityStatus.accountStatus === 'suspended' ||
      securityStatus.accountStatus === 'locked' ||
      securityStatus.isBlocked)
  ) {
    const isDeleted = securityStatus.accountStatus === 'deleted';
    const isSuspended = securityStatus.accountStatus === 'suspended';
    const isLocked = securityStatus.accountStatus === 'locked';

    const formatCountdown = (totalSec: number) => {
      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      if (hrs > 0) {
        return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }
      return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    return (
      <div className="w-full min-h-screen bg-[#070D18] text-slate-100 flex items-center justify-center p-4">
        <div
          className={`max-w-md w-full bg-[#0B1526] border rounded-2xl p-6 space-y-4 text-center shadow-2xl ${
            isLocked ? 'border-amber-700/70' : 'border-rose-800/70'
          }`}
        >
          <div
            className={`w-14 h-14 rounded-2xl border flex items-center justify-center mx-auto ${
              isLocked
                ? 'bg-amber-950/70 border-amber-700/70 text-amber-400'
                : 'bg-rose-950/70 border-rose-700/70 text-rose-400'
            }`}
          >
            {isDeleted ? (
              <Trash2 className="w-7 h-7" />
            ) : isLocked ? (
              <Clock className="w-7 h-7" />
            ) : (
              <ShieldAlert className="w-7 h-7" />
            )}
          </div>

          <div className="space-y-1.5">
            <h1 className="text-lg font-black text-white tracking-tight">
              {isDeleted
                ? 'Account Closed & Deleted'
                : isSuspended
                ? 'Account Suspended'
                : isLocked
                ? 'Account Temporarily Locked'
                : 'Connection Temporarily Blocked'}
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isDeleted
                ? securityStatus.deletionReason ||
                  'This account has been permanently closed and its personal data has been scrubbed in accordance with Trust & Safety policy.'
                : isSuspended
                ? securityStatus.suspensionReason ||
                  'Access has been suspended indefinitely pending Super Admin Trust & Safety review.'
                : isLocked
                ? securityStatus.lockReason ||
                  'Your account is temporarily locked due to automated spam or brute-force protection. Access will restore automatically once the timer expires.'
                : securityStatus.blockReason ||
                  'Access from this device or network connection has been restricted by Student Companion Trust & Safety.'}
            </p>
          </div>

          {isLocked && (
            <div className="bg-amber-950/40 border border-amber-800/60 rounded-xl p-3 space-y-1">
              <div className="text-[11px] text-amber-300 uppercase tracking-wider font-bold">
                Automatic Unlock Countdown
              </div>
              <div className="text-2xl font-black text-white font-mono tabular-nums">
                {lockCountdownSec > 0 ? formatCountdown(lockCountdownSec) : 'Checking...'}
              </div>
              {securityStatus.lockedUntil && (
                <div className="text-[11px] text-slate-400 font-mono tabular-nums">
                  Unlocks at {new Date(securityStatus.lockedUntil).toLocaleString()}
                </div>
              )}
            </div>
          )}

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-[11px] text-slate-400 font-mono">
            Account: {isDeleted ? 'Deleted Account' : currentUserProfile?.email || 'Authenticated Session'} · Status:{' '}
            <span className={`font-bold uppercase ${isLocked ? 'text-amber-400' : 'text-rose-400'}`}>
              {isDeleted ? 'Deleted' : isSuspended ? 'Suspended' : isLocked ? 'Locked' : 'Blocked'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {isLocked && (
              <button
                type="button"
                onClick={() => void refreshSecurityStatus()}
                className="flex-1 min-h-[44px] rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-black cursor-pointer transition-colors"
              >
                Check Status
              </button>
            )}
            <button
              type="button"
              onClick={() => signOutApp()}
              className="flex-1 min-h-[44px] rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <LogOut className="w-4 h-4 text-rose-400" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Mandatory one-time User Agreement (v1.0) consent gate for existing logged-in non-Super-Admin accounts
  if (
    isAuthenticated &&
    !isSuperAdmin &&
    currentUserProfile &&
    !hasAcceptedCurrentAgreement(currentUserProfile)
  ) {
    return (
      <div className="w-full min-h-screen bg-[#070D18] text-slate-100 font-sans">
        <LegalAgreementModal
          isOpen
          mode="mandatory_gate"
          role={currentUserProfile.role || currentRole}
          userName={currentUserProfile.fullName}
          onAccept={acceptUserAgreement}
          onSignOut={signOutApp}
        />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#070D18] flex flex-col items-center justify-center font-sans text-slate-100 selection:bg-[#FF5B00] selection:text-white relative">
      {/* Global OTA App Update Banner, Recommended Modal & Mandatory Upgrade Lock */}
      <AppUpdateGate />

      {/* Google Maps Quota Exceeded Sticky Banner */}
      {quotaExceeded && (
        <div className="w-full bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Global Security Shield Alert Banner */}
      {lastSecurityAlert && (
        <div className="w-full max-w-2xl px-4 pt-2 z-50">
          <div className="bg-rose-950/95 border border-rose-700 text-rose-100 rounded-xl px-3.5 py-2.5 text-xs flex items-center justify-between gap-2 shadow-lg">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{lastSecurityAlert}</span>
            </div>
            <button
              type="button"
              onClick={dismissSecurityAlert}
              className="text-rose-300 hover:text-white p-1 cursor-pointer"
              aria-label="Dismiss security alert"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Viewport (Android Device Frame or Responsive Full Screen) */}
      <AndroidDeviceFrame>
        {/* Direct Landing Foundation Reset Launch (Zero Parent PIN Gate for Student or Parent) */}
        {(foundationResetLaunchPerspective ||
          (currentRole === 'parent' &&
            !isAuthenticated &&
            isGuestSession &&
            guestTrial?.parentWorkspaceMode === 'foundation_reset')) ? (
          <FoundationResetWorkspace
            launchPerspective={foundationResetLaunchPerspective || 'parent'}
            showGuestBanner={!isAuthenticated || isGuestSession}
            onBack={() => {
              exitFoundationResetLaunch();
              setCurrentScreen('landing');
            }}
            sourceContext={
              foundationResetLaunchPerspective === 'student'
                ? 'landing_foundation_reset_student'
                : 'landing_foundation_reset_parent'
            }
          />
        ) : (
        <>
        {/* Role Router */}
        {currentRole === 'student' && (
          ['Nursery 1', 'Nursery 2', 'KG 1', 'KG 2', 'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6'].includes(
            String(student.classLevel || '')
          ) ? (
            <PrimaryNurseryWorkspace />
          ) : (
            <div className="flex-1 min-h-0 w-full flex flex-col overflow-hidden relative">
            {/* Note Reader View */}
            {activeReadingNote ? (
              isFeatureEnabled('lessonNotes') ? (
                <LessonNoteReader />
              ) : (
                <OTAModulePausedCard
                  moduleName="Lesson Notes & NERDC Syllabus"
                  message={getPausedFeatureMessage('lessonNotes')}
                  onBackToDashboard={() => setActiveStudentTab('dashboard')}
                />
              )
            ) : activeExam ? (
              /* CBT Exam Runner View */
              isFeatureEnabled('cbtExams') ? (
                <CBTEngine />
              ) : (
                <OTAModulePausedCard
                  moduleName="CBT Exam Practice & Quizzes"
                  message={getPausedFeatureMessage('cbtExams')}
                  onBackToDashboard={() => setActiveStudentTab('dashboard')}
                />
              )
            ) : (
              /* Core Student Tabs */
              <>
                {/* Over-The-Air TV Broadcast-Style Scrolling News Ticker */}
                <BroadcastNewsTicker />

                {/* Frictionless 7-Day Guest / Starter Trial Bar */}
                {(isGuestSession || (trialStatus.isTrialActive && !student.isSubscribed)) && (
                  <div className="shrink-0 bg-[#0B162C] border-b border-[#84E000]/30 px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs z-20">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="inline-flex items-center gap-1 font-black text-[#84E000]">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>
                          7-Day Trial · {trialStatus.daysRemaining || 1}{' '}
                          {trialStatus.daysRemaining === 1 ? 'day' : 'days'} left
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-300 font-semibold">
                        <Lock className="w-3 h-3 text-[#FF5B00]" />
                        <span>{student.classLevel}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {isGuestSession && (
                        <button
                          type="button"
                          onClick={() =>
                            openSaveProgressModal(
                              `Save your ${student.classLevel} progress (${student.xp} XP) with just your Phone/WhatsApp and a 4-digit PIN.`,
                              'student'
                            )
                          }
                          className="px-3 py-1.5 rounded-xl bg-[#84E000] hover:bg-[#96F716] text-slate-950 font-black text-[11px] transition-all active:scale-95 cursor-pointer"
                        >
                          Save My Progress
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setCurrentScreen('landing')}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <LayoutGrid className="w-3 h-3 text-[#FF5B00]" />
                        <span>Hub</span>
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex-1 min-h-0 w-full overflow-hidden flex flex-col">
                  {activeStudentTab === 'dashboard' && <StudentDashboard />}
                  {activeStudentTab === 'aspirant-cbt' && (
                    isFeatureEnabled('aspirantHub') ? (
                      <AspirantCBTSimulator />
                    ) : (
                      <OTAModulePausedCard
                        moduleName="Aspirant CBT Simulator"
                        message={getPausedFeatureMessage('aspirantHub')}
                        onBackToDashboard={() => setActiveStudentTab('dashboard')}
                      />
                    )
                  )}
                  {activeStudentTab === 'aspirant-past-questions' && (
                    isFeatureEnabled('aspirantHub') ? (
                      <AspirantPastQuestionsHub />
                    ) : (
                      <OTAModulePausedCard
                        moduleName="15+ Years Past Questions"
                        message={getPausedFeatureMessage('aspirantHub')}
                        onBackToDashboard={() => setActiveStudentTab('dashboard')}
                      />
                    )
                  )}
                  {activeStudentTab === 'bece-past-questions' && (
                    <BecePastQuestionsHub />
                  )}
                  {activeStudentTab === 'admission-guide' && (
                    isFeatureEnabled('aspirantHub') ? (
                      <UniversityAdmissionGuide />
                    ) : (
                      <OTAModulePausedCard
                        moduleName="University Admission Guide"
                        message={getPausedFeatureMessage('aspirantHub')}
                        onBackToDashboard={() => setActiveStudentTab('dashboard')}
                      />
                    )
                  )}
                  {activeStudentTab === 'mock-tournaments' && (
                    isFeatureEnabled('aspirantHub') ? (
                      <NationalMockTournaments />
                    ) : (
                      <OTAModulePausedCard
                        moduleName="National Mock Tournaments"
                        message={getPausedFeatureMessage('aspirantHub')}
                        onBackToDashboard={() => setActiveStudentTab('dashboard')}
                      />
                    )
                  )}
                  {activeStudentTab === 'ai-coach' && (
                    isFeatureEnabled('aiCoach') ? (
                      <AiStudyCoach />
                    ) : (
                      <OTAModulePausedCard
                        moduleName="SC AI Study Coach"
                        message={getPausedFeatureMessage('aiCoach')}
                        onBackToDashboard={() => setActiveStudentTab('dashboard')}
                      />
                    )
                  )}
                  {activeStudentTab === 'syllabus' && (
                    isFeatureEnabled('lessonNotes') ? (
                      <SchemeOfWorkHub />
                    ) : (
                      <OTAModulePausedCard
                        moduleName="Lesson Notes & NERDC Syllabus"
                        message={getPausedFeatureMessage('lessonNotes')}
                        onBackToDashboard={() => setActiveStudentTab('dashboard')}
                      />
                    )
                  )}
                  {activeStudentTab === 'cbt' && (
                    isFeatureEnabled('cbtExams') ? (
                      <CBTEngine />
                    ) : (
                      <OTAModulePausedCard
                        moduleName="CBT Exam Practice & Quizzes"
                        message={getPausedFeatureMessage('cbtExams')}
                        onBackToDashboard={() => setActiveStudentTab('dashboard')}
                      />
                    )
                  )}
                  {activeStudentTab === 'competitions' && (
                    isFeatureEnabled('competitions') ? (
                      <CompetitionsHub />
                    ) : (
                      <OTAModulePausedCard
                        moduleName="Competitions & School League"
                        message={getPausedFeatureMessage('competitions')}
                        onBackToDashboard={() => setActiveStudentTab('dashboard')}
                      />
                    )
                  )}
                  {activeStudentTab === 'formulas' && (
                    isFeatureEnabled('scienceFormulas') ? (
                      <ScienceFormulasHub />
                    ) : (
                      <OTAModulePausedCard
                        moduleName="STEM Formulas Sheet"
                        message={getPausedFeatureMessage('scienceFormulas')}
                        onBackToDashboard={() => setActiveStudentTab('dashboard')}
                      />
                    )
                  )}
                  {activeStudentTab === 'tutors' && (
                    isFeatureEnabled('tutorMarketplace') ? (
                      <TutorDiscovery />
                    ) : (
                      <OTAModulePausedCard
                        moduleName="Tutor Marketplace & Booking"
                        message={getPausedFeatureMessage('tutorMarketplace')}
                        onBackToDashboard={() => setActiveStudentTab('dashboard')}
                      />
                    )
                  )}
                  {activeStudentTab === 'games' && (
                    isFeatureEnabled('gamesHub') ? (
                      <GamesHub />
                    ) : (
                      <OTAModulePausedCard
                        moduleName="Games & Brain Arcade"
                        message={getPausedFeatureMessage('gamesHub')}
                        onBackToDashboard={() => setActiveStudentTab('dashboard')}
                      />
                    )
                  )}
                  {activeStudentTab === 'community' && (
                    isFeatureEnabled('communityForum') ? (
                      <StudentCommunityForum />
                    ) : (
                      <OTAModulePausedCard
                        moduleName="Student Community Forum"
                        message={getPausedFeatureMessage('communityForum')}
                        onBackToDashboard={() => setActiveStudentTab('dashboard')}
                      />
                    )
                  )}
                  {activeStudentTab === 'exam-prep' && (
                    isFeatureEnabled('examPrep') ? (
                      <PrepareForExamHub />
                    ) : (
                      <OTAModulePausedCard
                        moduleName="Prepare For Exam Planner"
                        message={getPausedFeatureMessage('examPrep')}
                        onBackToDashboard={() => setActiveStudentTab('dashboard')}
                      />
                    )
                  )}
                  {activeStudentTab === 'foundation-reset' && (
                    <FoundationResetWorkspace
                      defaultClassLevel={student.classLevel}
                      defaultLearnerName={student.name || currentUserProfile?.fullName}
                      onBack={() => setActiveStudentTab('dashboard')}
                      sourceContext="student_dashboard_tab"
                    />
                  )}
                  {activeStudentTab === 'educator-importer' && (
                    isSuperAdmin ? (
                      <EducatorQuestionImporter
                        onClose={() => setActiveStudentTab('dashboard')}
                        onOpenCBTWithPaper={() => {
                          setActiveStudentTab('aspirant-cbt');
                        }}
                      />
                    ) : (
                      <StudentDashboard />
                    )
                  )}
                </div>

                {/* Fixed Thumb-Zone Bottom Nav */}
                <StudentBottomNav />
              </>
            )}

            {/* SC AI Uniform Verification Camera / Scanner Modal */}
            {isUniformModalOpen && !isFeatureEnabled('uniformVerification') ? (
              <div className="fixed inset-0 z-50 bg-[#070D18]/95 flex items-center justify-center p-4">
                <OTAModulePausedCard
                  moduleName="Uniform AI Verification"
                  message={getPausedFeatureMessage('uniformVerification')}
                  actionLabel="Return Home"
                  onBackToDashboard={() => setIsUniformModalOpen(false)}
                />
              </div>
            ) : (
              <AIUniformVerificationModal />
            )}

            {/* Over-The-Air Pop-Up Promotional Image Announcement Modal */}
            <PopupAnnouncementModal />

            {/* 4-Tier Student Termly Subscription & Modular Add-On Modal */}
            <StudentSubscriptionModal
              isOpen={isStudentSubscriptionModalOpen}
              onClose={closeStudentSubscriptionModal}
              targetPlan={targetSubscriptionPlan}
            />

            {/* Live Academic XP Award & Explorer Multiplier Toast */}
            <XPAwardNotification />
          </div>
          )
        )}

        {currentRole === 'growth_partner' && (
          isFeatureEnabled('growthPartnerPortal') ? (
            <GrowthPartnerPortal />
          ) : (
            <OTAModulePausedCard
              moduleName="Growth Partner Portal"
              message={getPausedFeatureMessage('growthPartnerPortal')}
              actionLabel="Sign Out / Switch Account"
              onBackToDashboard={signOutApp}
            />
          )
        )}

        {currentRole === 'parent' && (
          !isAuthenticated && isGuestSession ? (
            guestTrial?.parentWorkspaceMode === 'primary_nursery' ? (
              <PrimaryNurseryWorkspace />
            ) : (
              <ParentGuestPreview />
            )
          ) : isFeatureEnabled('parentPortal') ? (
            <ParentPortal />
          ) : (
            <OTAModulePausedCard
              moduleName="Parent Guardian Portal"
              message={getPausedFeatureMessage('parentPortal')}
              actionLabel="Sign Out / Switch Account"
              onBackToDashboard={signOutApp}
            />
          )
        )}

        {currentRole === 'tutor' && (
          isFeatureEnabled('tutorPortal') ? (
            <TutorPortal />
          ) : (
            <OTAModulePausedCard
              moduleName="Educator / Tutor Portal"
              message={getPausedFeatureMessage('tutorPortal')}
              actionLabel="Sign Out / Switch Account"
              onBackToDashboard={signOutApp}
            />
          )
        )}

        {currentRole === 'school_admin' && (
          isFeatureEnabled('schoolAdminPortal') ? (
            <SchoolAdminPortal />
          ) : (
            <OTAModulePausedCard
              moduleName="School Administrator Portal"
              message={getPausedFeatureMessage('schoolAdminPortal')}
              actionLabel="Sign Out / Switch Account"
              onBackToDashboard={signOutApp}
            />
          )
        )}

        {currentRole === 'admin' && (
          isSuperAdmin ? (
            <SuperAdminPortal />
          ) : isFeatureEnabled('schoolAdminPortal') ? (
            <SchoolAdminPortal />
          ) : (
            <OTAModulePausedCard
              moduleName="School Administrator Portal"
              message={getPausedFeatureMessage('schoolAdminPortal')}
              actionLabel="Sign Out / Switch Account"
              onBackToDashboard={signOutApp}
            />
          )
        )}
        </>
        )}

        {/* Global Virtual Classroom Modal Overlay */}
        {activeClassroomSession && !isFeatureEnabled('virtualClassroom') ? (
          <div className="fixed inset-0 z-50 bg-[#070D18]/95 flex items-center justify-center p-4">
            <OTAModulePausedCard
              moduleName="Live Virtual Classroom"
              message={getPausedFeatureMessage('virtualClassroom')}
              actionLabel="Close Classroom"
              onBackToDashboard={closeVirtualClassroom}
            />
          </div>
        ) : (
          <VirtualClassroomModal />
        )}

        {/* Slide-Over 1-on-1 Direct Tutor Chat Drawer (Student & Parent Portals) */}
        {isAuthenticated && (currentRole === 'student' || currentRole === 'parent') && (
          <DirectTutorChatDrawer senderRole={currentRole === 'parent' ? 'parent' : 'student'} />
        )}

        {/* Global Paused Feature Notice Modal (for modal/action-triggered modules) */}
        <PausedFeatureModal />
      </AndroidDeviceFrame>

      {/* Compact Context-Aware WhatsApp Quick-Book Button */}
      {!activeClassroomSession &&
        !activeExam &&
        !activeReadingNote &&
        !isUniformModalOpen &&
        !isStudentSubscriptionModalOpen &&
        (foundationResetLaunchPerspective ||
          currentRole === 'parent' ||
          (currentRole === 'student' &&
            ['dashboard', 'tutors', 'exam-prep', 'foundation-reset', 'syllabus'].includes(
              activeStudentTab
            ))) && (
          <WhatsAppFloatingQuickButton
            elevated={currentRole === 'student' && !foundationResetLaunchPerspective}
            onOpenSheet={() => setWaQuickSheetSource('floating_quick')}
          />
        )}

      <WhatsAppQuickBookSheet
        isOpen={Boolean(waQuickSheetSource)}
        source={waQuickSheetSource || 'floating_quick'}
        onClose={() => setWaQuickSheetSource(null)}
      />
      <WhatsAppBookingToastHost />
    </div>
  );
};

const BackNavigationOverlays: React.FC = () => {
  const {
    pendingExamExitPrompt,
    cancelExamExitPrompt,
    confirmExamExitPrompt,
    showExitBackToast
  } = useApp();

  return (
    <>
      {/* In-App CBT Exit Confirmation Modal (no native window.confirm) */}
      {pendingExamExitPrompt && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cbt-exit-confirm-title"
        >
          <div className="w-full max-w-sm rounded-3xl bg-slate-900 border border-slate-700/80 p-5 shadow-2xl text-slate-100 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1 min-w-0">
                <h2 id="cbt-exit-confirm-title" className="text-base font-bold text-white leading-snug">
                  Exit Active Exam?
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  You are currently taking <span className="font-semibold text-white">{pendingExamExitPrompt.title}</span>. Leaving now will end this unsubmitted attempt without recording a score.
                </p>
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={confirmExamExitPrompt}
                className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-rose-950/70 hover:bg-rose-900/80 border border-rose-700/60 text-rose-200 text-xs font-bold transition-all active:scale-[0.98] cursor-pointer"
              >
                Exit Exam
              </button>
              <button
                type="button"
                onClick={cancelExamExitPrompt}
                className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-950/50 transition-all active:scale-[0.98] cursor-pointer"
              >
                Continue Exam
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Root 2x-Back Exit Toast */}
      {showExitBackToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-[120] px-4 py-2.5 rounded-2xl bg-slate-900/95 border border-slate-700/80 text-slate-100 text-xs font-medium shadow-2xl backdrop-blur-md whitespace-nowrap pointer-events-none animate-in fade-in duration-150"
        >
          Press back again to exit
        </div>
      )}

      {/* Global Save Progress / Claim Trial (Phone + 4-Digit PIN) Modal */}
      <GlobalSaveProgressOverlay />
    </>
  );
};

const GlobalSaveProgressOverlay: React.FC = () => {
  const {
    isSaveProgressModalOpen,
    closeSaveProgressModal,
    saveProgressReason,
    saveProgressRoleOverride
  } = useApp();

  return (
    <SaveProgressModal
      isOpen={isSaveProgressModalOpen}
      onClose={closeSaveProgressModal}
      reason={saveProgressReason}
      roleOverride={saveProgressRoleOverride}
    />
  );
};

export default function App() {
  const isApkGoogleAuthBridge =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('apk_auth') === '1';

  if (isApkGoogleAuthBridge) {
    return <ApkGoogleAuthBridge />;
  }

  return (
    <AppProvider>
      <AppContent />
      <OfflineIndicator />
      <BackNavigationOverlays />
      <ContactFeedbackModal />
      <ShareProgressModal />
    </AppProvider>
  );
}
