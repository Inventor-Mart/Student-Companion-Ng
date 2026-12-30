import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { useBackHandler } from '../../lib/backNavigation';
import {
  LayoutDashboard,
  Calendar,
  Wallet,
  ShieldCheck,
  MessageSquare,
  Send,
  Building,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ArrowRight,
  AlertCircle,
  Video,
  UserCog,
  GraduationCap,
  Award,
  Save,
  Plus,
  Trash2,
  Check,
  X,
  Volume2,
  VolumeX,
  Camera,
  Loader2,
  Radio,
  Sparkles,
  MapPin,
  Target,
  Share2,
  MessageCircle,
  BookOpen
} from 'lucide-react';
import { TutorDispatchInbox } from './TutorDispatchInbox';

import { TutorSecurityVerificationModal } from '../auth/VerificationModals';
import { NairaText, NairaSign, formatNaira } from '../../utils/currency';
import { FoundationLevel, FoundationSubject, NigerianHighestEducation, TimetableSlot } from '../../types';
import { FOUNDATION_SKILL_CARDS } from '../../data/foundationResetData';
import { FoundationCurriculumStudio } from '../foundation/FoundationCurriculumStudio';
import { resolveFoundationLessonAccess } from '../../data/foundationCurriculum';
import { playSound, toggleSoundMuted, getSoundMuted } from '../../utils/audioSynthesis';
import { EditablePersonaAvatar } from '../common/EditablePersonaAvatar';
import { SubjectMultiSelector } from '../common/SubjectMultiSelector';
import { compressAvatarImage } from '../../lib/storage';
import {
  NIGERIAN_HIGHER_EDUCATION_OPTIONS,
  REPAIRED_TUTOR_PROFILE_VERSION,
  SUBJECT_REPAIR_VERSION,
  dedupeSubjects,
  formatPrimaryDegreeSummary,
  formatSubjectSpecialization,
  normalizeHighestEducation,
  parseSubjectString,
  rebuildTutorDegrees
} from '../../utils/nigerianSubjects';
import {
  TUTOR_NET_PAYOUT_PERCENT,
  TUTOR_PLATFORM_COMMISSION_PERCENT,
  calculateTutorBookingSplit,
  getBookingFinancialSplit
} from '../../utils/platformLegalAndFees';
import {
  getAllBeninZones,
  getBeninZoneById,
  BENIN_ZONES_CONFIG
} from '../../utils/zonePricing';
import {
  classifyNigerianZoneAndTier,
  composeStructuredAddress,
  matchBeninZoneByLandmark,
  splitStructuredAddress
} from '../../utils/beninZoneMatcher';

type TutorTab = 'overview' | 'dispatch' | 'sessions' | 'foundation_reset' | 'profile' | 'chat';
type TutorSheet = 'earnings' | 'profile-core' | 'profile-credentials' | 'profile-exams' | 'timetable' | null;

export const TutorPortal: React.FC = () => {
  const {
    tutorBookings,
    activeTutorChatId,
    setActiveTutorChatId,
    chatThreads,
    chatMessages,
    sendChatMessage,
    currentUserProfile,
    tutorVerification,
    launchVirtualClassroom,
    tutorRespondToBooking,
    getBookingJoinStatus,
    updateTutorProfile,
    updateUserLocationProfile,
    updateUserAvatar,
    pendingPortalTab,
    clearPendingPortalTab,
    foundationResetPlans,
    foundationCheckIns,
    refreshFoundationResetData,
    submitFoundationCheckIn,
    openShareModal,
    openContactFeedbackModal
  } = useApp();

  const [avatarNotice, setAvatarNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isUpdatingAvatar, setIsUpdatingAvatar] = useState(false);
  const profileTabAvatarInputRef = React.useRef<HTMLInputElement>(null);

  const handleSaveTutorAvatar = async (dataUrl: string) => {
    setIsUpdatingAvatar(true);
    setAvatarNotice(null);
    try {
      await updateUserAvatar(dataUrl);
      playSound.correct();
      setAvatarNotice({
        type: 'success',
        text: dataUrl
          ? 'Profile picture updated across your portal and Tutor Discovery.'
          : 'Profile picture removed. Your initials are now displayed.'
      });
      setTimeout(() => setAvatarNotice(null), 4500);
    } catch (err: any) {
      playSound.buzz();
      setAvatarNotice({
        type: 'error',
        text: err?.message || 'Unable to update profile picture right now.'
      });
    } finally {
      setIsUpdatingAvatar(false);
    }
  };

  const handleProfileTabAvatarFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setIsUpdatingAvatar(true);
    setAvatarNotice(null);
    try {
      const compressed = await compressAvatarImage(file);
      await handleSaveTutorAvatar(compressed);
    } catch (err: any) {
      playSound.buzz();
      setAvatarNotice({
        type: 'error',
        text: err?.message || 'Please choose a valid JPG, PNG, or WebP photo.'
      });
      setIsUpdatingAvatar(false);
    }
  };

  const [sessionClockMs, setSessionClockMs] = useState<number>(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setSessionClockMs(Date.now()), 15000);
    return () => clearInterval(timer);
  }, []);

  const tutorName = currentUserProfile?.fullName || 'Registered Educator';
  const tutorData = currentUserProfile?.tutorData;
  const tutorSpecialization = tutorData?.subjectSpecialization || 'Secondary School Educator';
  const tutorQualification = tutorData?.qualification || 'Verified Educator';
  const tutorHourlyRate = tutorData?.hourlyRate || 3500;
  const tutorId = currentUserProfile?.id || 'tutor-current-user';
  const isVerified = Boolean(tutorVerification?.isVerified || tutorData?.verification?.isVerified);

  const [chatInput, setChatInput] = useState<string>('');
  const [activeTab, setActiveTab] = useState<TutorTab>('overview');

  useEffect(() => {
    if (!pendingPortalTab) return;
    if (pendingPortalTab.tab === 'tutor_overview') setActiveTab('overview');
    else if (pendingPortalTab.tab === 'tutor_sessions') setActiveTab('sessions');
    else if (pendingPortalTab.tab === 'tutor_foundation_reset') setActiveTab('foundation_reset');
    else if (pendingPortalTab.tab === 'tutor_profile') setActiveTab('profile');
    else if (pendingPortalTab.tab === 'tutor_chat') setActiveTab('chat');
    if (pendingPortalTab.tab.startsWith('tutor_')) {
      clearPendingPortalTab();
    }
  }, [pendingPortalTab, clearPendingPortalTab]);

  // Foundation Reset (Catch-Up) Check-In & Guide States
  const [selectedFoundationTargetId, setSelectedFoundationTargetId] = useState<string>('');
  const [guideTrackFilter, setGuideTrackFilter] = useState<'all' | FoundationSubject>('all');
  const [expandedGuideCardId, setExpandedGuideCardId] = useState<string | null>(
    FOUNDATION_SKILL_CARDS[0]?.id || null
  );
  const [checkInTrack, setCheckInTrack] = useState<FoundationSubject>('reading');
  const [checkInFormat, setCheckInFormat] = useState<'online' | 'offline'>('online');
  const [checkInOutcome, setCheckInOutcome] = useState<'kept_focus' | 'completed_advanced'>('completed_advanced');
  const [checkInUpdatedLevel, setCheckInUpdatedLevel] = useState<'' | FoundationLevel>('');
  const [gapAddressedNote, setGapAddressedNote] = useState<string>('');
  const [nextTargetNote, setNextTargetNote] = useState<string>('');
  const [isSubmittingCheckIn, setIsSubmittingCheckIn] = useState<boolean>(false);
  const [checkInNotice, setCheckInNotice] = useState<{
    type: 'success' | 'error';
    text: string;
    learnerName?: string;
    milestoneTitle?: string;
  } | null>(null);

  useEffect(() => {
    if (activeTab === 'foundation_reset') {
      void refreshFoundationResetData();
    }
  }, [activeTab, refreshFoundationResetData]);

  const [activeSheet, setActiveSheet] = useState<TutorSheet>(null);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);

  useBackHandler(activeTab !== 'overview', () => setActiveTab('overview'), 'tutor-portal-tab');
  useBackHandler(Boolean(activeSheet), () => setActiveSheet(null), 'tutor-detail-sheet');
  useBackHandler(isVerificationModalOpen, () => setIsVerificationModalOpen(false), 'tutor-verification-modal');
  const [payoutStatusMessage, setPayoutStatusMessage] = useState<string>('');
  const [profileSaveSuccess, setProfileSaveSuccess] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(getSoundMuted());

  const initialSubjects =
    tutorData?.proficientSubjects && tutorData.proficientSubjects.length > 0
      ? dedupeSubjects(tutorData.proficientSubjects)
      : parseSubjectString(tutorData?.subjectSpecialization);

  // Editable Profile States (Preserving All Original Fields)
  const [editProficientSubjects, setEditProficientSubjects] = useState<string[]>(initialSubjects);
  const [editSubjectSpecialization, setEditSubjectSpecialization] = useState<string>(
    tutorData?.subjectSpecialization || formatSubjectSpecialization(initialSubjects, '')
  );
  const [editSubjectsError, setEditSubjectsError] = useState<string | null>(null);
  const [editHighestEducation, setEditHighestEducation] = useState<NigerianHighestEducation>(() =>
    normalizeHighestEducation(tutorData?.highestEducation, tutorData?.qualification)
  );
  const [editQualification, setEditQualification] = useState<string>(
    tutorData?.qualification || tutorData?.highestEducation || 'B.Sc.'
  );
  const [editInstitution, setEditInstitution] = useState<string>(tutorData?.institution || '');
  const [editCourseOfStudy, setEditCourseOfStudy] = useState<string>(tutorData?.courseOfStudy || '');
  const [editCity, setEditCity] = useState<string>(tutorData?.city || 'Benin City');
  const [editState, setEditState] = useState<string>(tutorData?.state || 'Edo');
  const initialSplitAddr = splitStructuredAddress(
    tutorData?.address,
    tutorData?.houseNumber,
    tutorData?.streetName
  );
  const [editHouseNumber, setEditHouseNumber] = useState<string>(initialSplitAddr.houseNumber);
  const [editStreetName, setEditStreetName] = useState<string>(initialSplitAddr.streetName);
  const [editLandmark, setEditLandmark] = useState<string>(tutorData?.landmark || '');
  const [editZoneId, setEditZoneId] = useState<string>(tutorData?.zoneId || 'egbaen_market_core');
  const [editZoneManualOverride, setEditZoneManualOverride] = useState<boolean>(false);
  const [isConfirmingTutorLocation, setIsConfirmingTutorLocation] = useState<boolean>(false);
  const [autoMatchedZoneInfo, setAutoMatchedZoneInfo] = useState<{
    zoneId: string;
    zoneName: string;
    corridor: string;
    zoneTier?: 'COMMUNITY_ZONE' | 'STANDARD_URBAN';
    isBeninMicroZone?: boolean;
  } | null>(null);

  const editAddress = composeStructuredAddress(editHouseNumber, editStreetName, tutorData?.address);

  useEffect(() => {
    if (editZoneManualOverride) return;
    if (!editAddress.trim() && !editLandmark.trim() && !editCity.trim() && !editState.trim()) return;
    const classified = classifyNigerianZoneAndTier({
      houseNumber: editHouseNumber,
      streetName: editStreetName,
      address: editAddress,
      landmark: editLandmark,
      institution: editInstitution,
      city: editCity,
      state: editState
    });
    setEditZoneId(classified.zoneId);
    setAutoMatchedZoneInfo({
      zoneId: classified.zoneId,
      zoneName: classified.zoneName,
      corridor: classified.corridor,
      zoneTier: classified.zoneTier,
      isBeninMicroZone: classified.isBeninMicroZone
    });
  }, [editHouseNumber, editStreetName, editAddress, editLandmark, editCity, editState, editInstitution, editZoneManualOverride]);
  const [editTagline, setEditTagline] = useState<string>(
    tutorData?.tagline || `${tutorSpecialization} (Prep Specialist)`
  );
  const [editBio, setEditBio] = useState<string>(
    tutorData?.bio ||
      'Dedicated secondary school educator preparing candidates for Distinction grades in WAEC and 300+ in JAMB UTME.'
  );
  const [editHourlyRate, setEditHourlyRate] = useState<number>(tutorHourlyRate);
  const [editTeachingMode, setEditTeachingMode] = useState<'both' | 'online' | 'physical'>(
    tutorData?.teachingMode || 'both'
  );
  const [editDegrees, setEditDegrees] = useState<string[]>(
    tutorData?.degrees && tutorData.degrees.length > 0
      ? tutorData.degrees
      : [
          formatPrimaryDegreeSummary({
            highestEducation: tutorData?.highestEducation,
            qualification: tutorData?.qualification,
            courseOfStudy: tutorData?.courseOfStudy,
            institution: tutorData?.institution
          })
        ]
  );
  const [editCertifications, setEditCertifications] = useState<string[]>(
    tutorData?.certifications && tutorData.certifications.length > 0
      ? tutorData.certifications
      : [
          'Registered Engineer (COREN Reg. No. R.52841)',
          'TRCN Certified Secondary Educator (Teachers Registration Council of Nigeria)',
          'Verified National ID: NIMC NIN Verified'
        ]
  );
  const [editExamSpecs, setEditExamSpecs] = useState<string[]>(
    tutorData?.examSpecializations && tutorData.examSpecializations.length > 0
      ? tutorData.examSpecializations
      : [
          'WAEC / WASSCE General Mathematics (Target: A1 Distinction)',
          'JAMB UTME Mathematics & Physics Speed Drills (Target: 85+ / 100)',
          'Further Mathematics: Calculus, Vectors & Mechanics',
          'Cowbellpedia Secondary School Mathematics TV Quiz Prep'
        ]
  );
  const [editHighlights, setEditHighlights] = useState<string[]>(
    tutorData?.curriculumHighlights && tutorData.curriculumHighlights.length > 0
      ? tutorData.curriculumHighlights
      : [
          'Differentiation & Integration from First Principles',
          'Trigonometric Identities & 3D Bearing Calculations',
          'Newtonian Mechanics & Projectile Motion Trajectories',
          'Simultaneous & Quadratic Equation Graphic Visualizations'
        ]
  );
  const [editTimetable, setEditTimetable] = useState<TimetableSlot[]>(
    tutorData?.timetable && tutorData.timetable.length > 0
      ? tutorData.timetable
      : [
          { id: 'slot-1', day: 'Monday', time: '10:00 AM - 12:00 PM', period: 'Morning', isAvailable: true },
          { id: 'slot-2', day: 'Monday', time: '04:00 PM - 06:00 PM', period: 'Afternoon', isAvailable: true },
          { id: 'slot-3', day: 'Wednesday', time: '04:00 PM - 06:00 PM', period: 'Afternoon', isAvailable: true },
          { id: 'slot-4', day: 'Wednesday', time: '06:30 PM - 08:30 PM', period: 'Evening', isAvailable: false },
          { id: 'slot-5', day: 'Friday', time: '04:00 PM - 06:00 PM', period: 'Afternoon', isAvailable: true },
          { id: 'slot-6', day: 'Saturday', time: '09:00 AM - 11:00 AM', period: 'Morning', isAvailable: true },
          { id: 'slot-7', day: 'Saturday', time: '02:00 PM - 04:00 PM', period: 'Afternoon', isAvailable: true }
        ]
  );

  // Staggered audio pop cascade on Bento views
  useEffect(() => {
    if (activeTab === 'chat') return;
    const count = activeTab === 'overview' ? 6 : activeTab === 'profile' ? 4 : 3;
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let i = 0; i < count; i++) {
      timers.push(
        setTimeout(() => {
          playSound.tilePop(i);
        }, 70 + i * 75)
      );
    }
    return () => timers.forEach(clearTimeout);
  }, [activeTab]);

  const handleToggleMute = () => {
    const nextMuted = toggleSoundMuted();
    setIsMuted(nextMuted);
    if (!nextMuted) playSound.tileTap();
  };

  // Keep local form synchronized whenever profile repairs or Super Admin updates arrive
  useEffect(() => {
    if (!tutorData) return;
    const syncedSubjects =
      tutorData.proficientSubjects && tutorData.proficientSubjects.length > 0
        ? dedupeSubjects(tutorData.proficientSubjects)
        : parseSubjectString(tutorData.subjectSpecialization);
    setEditProficientSubjects(syncedSubjects);
    setEditSubjectSpecialization(
      tutorData.subjectSpecialization || formatSubjectSpecialization(syncedSubjects, '')
    );
    if (tutorData.highestEducation || tutorData.qualification) {
      setEditHighestEducation(normalizeHighestEducation(tutorData.highestEducation, tutorData.qualification));
    }
    if (tutorData.qualification) setEditQualification(tutorData.qualification);
    if (tutorData.institution !== undefined) setEditInstitution(tutorData.institution || '');
    if (tutorData.courseOfStudy !== undefined) setEditCourseOfStudy(tutorData.courseOfStudy || '');
    if (Array.isArray(tutorData.degrees) && tutorData.degrees.length > 0) {
      setEditDegrees(tutorData.degrees);
    }
    if (tutorData.city) setEditCity(tutorData.city);
    if (tutorData.state) setEditState(tutorData.state);
    if (
      tutorData.houseNumber !== undefined ||
      tutorData.streetName !== undefined ||
      tutorData.address !== undefined
    ) {
      const nextSplit = splitStructuredAddress(
        tutorData.address,
        tutorData.houseNumber,
        tutorData.streetName
      );
      setEditHouseNumber(nextSplit.houseNumber);
      setEditStreetName(nextSplit.streetName);
    }
    if (tutorData.landmark !== undefined) setEditLandmark(tutorData.landmark);
    if (tutorData.zoneId) setEditZoneId(tutorData.zoneId);
    if (tutorData.tagline) setEditTagline(tutorData.tagline);
    if (tutorData.bio) setEditBio(tutorData.bio);
    if (typeof tutorData.hourlyRate === 'number') setEditHourlyRate(tutorData.hourlyRate);
    if (tutorData.teachingMode) setEditTeachingMode(tutorData.teachingMode);
  }, [
    currentUserProfile?.id,
    tutorData?.subjectSpecialization,
    tutorData?.tagline,
    tutorData?.bio,
    tutorData?.hourlyRate,
    tutorData?.teachingMode,
    tutorData?.highestEducation,
    tutorData?.qualification,
    tutorData?.institution,
    tutorData?.courseOfStudy,
    tutorData?.city,
    tutorData?.state,
    tutorData?.houseNumber,
    tutorData?.streetName,
    tutorData?.address,
    tutorData?.landmark,
    tutorData?.zoneId,
    JSON.stringify(tutorData?.degrees || []),
    JSON.stringify(tutorData?.proficientSubjects || [])
  ]);

  const commitProfileUpdate = (closeSheetAfter = false) => {
    const cleanSubjects = dedupeSubjects(
      editProficientSubjects.length > 0
        ? editProficientSubjects
        : parseSubjectString(editSubjectSpecialization)
    );
    if (cleanSubjects.length === 0 && !editSubjectSpecialization.trim()) {
      setEditSubjectsError('Please select or add at least one teaching subject.');
      playSound.buzz();
      return;
    }
    setEditSubjectsError(null);
    const resolvedSpecialization =
      editSubjectSpecialization.trim() || formatSubjectSpecialization(cleanSubjects, 'General Subjects');
    const resolvedHighestEd = normalizeHighestEducation(editHighestEducation, editQualification);
    const resolvedQual =
      resolvedHighestEd === 'Other'
        ? editQualification.trim() || 'Other Higher Degree'
        : editQualification.trim() && !/^other$/i.test(editQualification.trim())
          ? editQualification.trim()
          : resolvedHighestEd;
    const cleanInst = editInstitution.trim();
    const cleanCourse = editCourseOfStudy.trim();

    const nextDegrees =
      activeSheet === 'profile-credentials'
        ? editDegrees.map(d => d.trim()).filter(Boolean)
        : rebuildTutorDegrees(
            editDegrees,
            {
              highestEducation: resolvedHighestEd,
              qualification: resolvedQual,
              courseOfStudy: cleanCourse,
              institution: cleanInst
            },
            tutorData
          );
    if (activeSheet !== 'profile-credentials') {
      setEditDegrees(nextDegrees);
    }

    const nowIso = new Date().toISOString();
    const composedAddr = composeStructuredAddress(editHouseNumber, editStreetName, tutorData?.address);
    const classifiedLoc = classifyNigerianZoneAndTier({
      houseNumber: editHouseNumber.trim(),
      streetName: editStreetName.trim(),
      address: composedAddr,
      landmark: editLandmark.trim(),
      institution: cleanInst,
      city: editCity.trim(),
      state: editState.trim(),
      zoneId: editZoneManualOverride ? editZoneId : undefined
    });
    const selectedBeninZone = getBeninZoneById(editZoneManualOverride ? editZoneId : classifiedLoc.zoneId);

    updateTutorProfile({
      proficientSubjects: cleanSubjects,
      subjectSpecialization: resolvedSpecialization,
      highestEducation: resolvedHighestEd,
      qualification: resolvedQual,
      institution: cleanInst,
      courseOfStudy: cleanCourse,
      city: editCity.trim() || classifiedLoc.city || 'Benin City',
      state: editState.trim() || classifiedLoc.state || 'Edo',
      houseNumber: editHouseNumber.trim(),
      streetName: editStreetName.trim(),
      address: composedAddr,
      landmark: editLandmark.trim(),
      zoneId: selectedBeninZone?.id || classifiedLoc.zoneId,
      zoneName: selectedBeninZone?.name || classifiedLoc.zoneName,
      corridor: selectedBeninZone?.corridor || classifiedLoc.corridor,
      zoneTier: selectedBeninZone?.zone_tier || classifiedLoc.zoneTier,
      lat: selectedBeninZone?.lat ?? classifiedLoc.lat,
      lng: selectedBeninZone?.lng ?? classifiedLoc.lng,
      locationSource: 'user_confirmed',
      locationConfirmedAt: nowIso,
      tagline: editTagline.trim() || `${resolvedSpecialization} Specialist`,
      bio: editBio.trim(),
      hourlyRate: Number(editHourlyRate) || 3500,
      teachingMode: editTeachingMode,
      degrees: nextDegrees,
      certifications: editCertifications,
      examSpecializations: editExamSpecs,
      curriculumHighlights: editHighlights,
      timetable: editTimetable,
      manualSubjectOverrideAt: nowIso,
      manualProfileOverrideAt: nowIso,
      subjectRepairVersion: SUBJECT_REPAIR_VERSION,
      profileRepairVersion: REPAIRED_TUTOR_PROFILE_VERSION
    } as any);
    playSound.correct();
    setProfileSaveSuccess(true);
    if (closeSheetAfter) {
      setActiveSheet(null);
    }
    setTimeout(() => setProfileSaveSuccess(false), 3000);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    commitProfileUpdate(true);
  };

  const toggleSlotAvailability = (slotId: string) => {
    playSound.tileTap();
    setEditTimetable(prev =>
      prev.map(slot => (slot.id === slotId ? { ...slot, isAvailable: !slot.isAvailable } : slot))
    );
  };

  // Filter bookings strictly for this registered tutor
  const myBookings = tutorBookings.filter(b => b.tutorId === tutorId);
  const confirmedCount = myBookings.filter(b => b.status === 'confirmed').length;
  const pendingCount = myBookings.filter(b => b.status === 'pending_parent' || b.status === 'pending_tutor').length;
  const availableSlotsCount = editTimetable.filter(s => s.isAvailable).length;

  const inboxContacts = React.useMemo(() => {
    const map = new Map<
      string,
      {
        id: string;
        name: string;
        role: 'student' | 'parent';
        lastMessageText?: string;
        lastMessageAt?: string;
        updatedAtMs: number;
      }
    >();

    for (const thread of chatThreads) {
      const targetId = thread.learnerId || thread.participantIds?.find(id => id !== tutorId);
      if (!targetId) continue;
      map.set(targetId, {
        id: targetId,
        name: thread.learnerName || thread.participantNames?.[targetId] || 'Learner',
        role: thread.learnerRole === 'parent' ? 'parent' : 'student',
        lastMessageText: thread.lastMessageText,
        lastMessageAt: thread.lastMessageAt,
        updatedAtMs: thread.updatedAtMs || 0
      });
    }

    for (const b of myBookings) {
      const targetId = b.studentId || b.parentId;
      if (!targetId) continue;
      const existing = map.get(targetId);
      if (!existing) {
        map.set(targetId, {
          id: targetId,
          name: b.studentName || 'Booked Student',
          role: 'student',
          lastMessageText: `${b.subject} (${b.bookingType})`,
          lastMessageAt: b.date,
          updatedAtMs: 0
        });
      }
    }

    Object.entries(chatMessages).forEach(([key, msgs]) => {
      if (!key || key === tutorId || map.has(key)) return;
      const last = msgs[msgs.length - 1];
      const detectedRole = last?.sender === 'parent' ? 'parent' : 'student';
      map.set(key, {
        id: key,
        name: last?.senderName || (detectedRole === 'parent' ? 'Parent' : 'Student'),
        role: detectedRole,
        lastMessageText: last?.text,
        lastMessageAt: last?.timestamp,
        updatedAtMs: last?.createdAtMs || 0
      });
    });

    return Array.from(map.values()).sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  }, [chatThreads, myBookings, chatMessages, tutorId]);

  const currentChatId = activeTutorChatId || inboxContacts[0]?.id || tutorId;
  const activeThreadContact = inboxContacts.find(c => c.id === currentChatId);
  const currentMessages = chatMessages[currentChatId] || [];
  const latestMessage = currentMessages[currentMessages.length - 1];

  useEffect(() => {
    if (activeTab === 'chat' && !activeTutorChatId && inboxContacts[0]?.id) {
      setActiveTutorChatId(inboxContacts[0].id);
    }
  }, [activeTab, activeTutorChatId, inboxContacts, setActiveTutorChatId]);

  // Calculate real 80% net tutor earnings and 20% system service fee from real bookings
  const completedBookings = myBookings.filter(b => b.status === 'completed');
  const escrowBookings = myBookings.filter(
    b => b.status === 'confirmed' || b.status === 'pending_parent' || b.status === 'pending_tutor'
  );

  const grossCompletedVolume = completedBookings.reduce(
    (sum, b) => sum + getBookingFinancialSplit(b).grossAmountNaira,
    0
  );
  const systemFeeCompleted = completedBookings.reduce(
    (sum, b) => sum + getBookingFinancialSplit(b).platformFeeNaira,
    0
  );
  const availablePayout = completedBookings.reduce(
    (sum, b) => sum + getBookingFinancialSplit(b).tutorNetNaira,
    0
  );

  const grossEscrowVolume = escrowBookings.reduce(
    (sum, b) => sum + getBookingFinancialSplit(b).grossAmountNaira,
    0
  );
  const systemFeeEscrow = escrowBookings.reduce(
    (sum, b) => sum + getBookingFinancialSplit(b).platformFeeNaira,
    0
  );
  const heldInEscrow = escrowBookings.reduce(
    (sum, b) => sum + getBookingFinancialSplit(b).tutorNetNaira,
    0
  );

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !currentChatId || currentChatId === tutorId) return;
    playSound.correct();
    sendChatMessage(currentChatId, chatInput.trim(), 'tutor', {
      targetName: activeThreadContact?.name,
      targetRole: activeThreadContact?.role || 'student'
    });
    setChatInput('');
  };

  const handleRequestPayout = () => {
    if (!tutorVerification) {
      playSound.tileTap();
      setIsVerificationModalOpen(true);
      return;
    }
    if (availablePayout <= 0) {
      playSound.buzz();
      setPayoutStatusMessage('No completed sessions available for payout yet.');
      setTimeout(() => setPayoutStatusMessage(''), 3000);
      return;
    }
    playSound.levelUp();
    setPayoutStatusMessage(
      `Payout of ${formatNaira(availablePayout)} initiated to ${tutorVerification.bankName} (${tutorVerification.accountNumber}). Processing within 15 minutes.`
    );
    setTimeout(() => setPayoutStatusMessage(''), 5000);
  };

  // Animation variants for staggered Bento cascade
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.065,
        delayChildren: 0.03
      }
    }
  };

  const tileVariants = {
    hidden: { opacity: 0, scale: 0.92, y: 24 },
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

  const teachingModeLabel =
    editTeachingMode === 'both'
      ? 'Online & In-Person'
      : editTeachingMode === 'online'
      ? 'Online Only'
      : 'In-Person Only';

  return (
    <div className="flex-1 min-h-0 h-full w-full flex flex-col bg-[#101C34] text-slate-100 overflow-hidden relative">
      {/* =========================================================================
          MAIN ADAPTIVE VIEWPORT (Scrollable pb-24 on Grids · Locked Flex on Chat)
         ========================================================================= */}
      <div
        className={
          activeTab === 'chat'
            ? 'flex-1 min-h-0 h-full w-full flex flex-col px-4 pt-3 pb-3 gap-3 overflow-hidden'
            : 'flex-1 min-h-0 h-full w-full overflow-y-auto px-4 pt-4 pb-24 space-y-4 touch-pan-y'
        }
      >
        {/* Top Educator Hero Banner */}
        <div className="shrink-0 relative overflow-hidden bg-gradient-to-br from-[#0F1A30] via-[#142343] to-[#0A1222] border-2 border-[#84CC16]/60 rounded-3xl p-4 shadow-[0_14px_32px_rgba(0,0,0,0.45),0_0_24px_rgba(132,204,22,0.18)]">
          <div className="absolute -top-12 -left-12 w-36 h-36 bg-[#84CC16]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-[#FF5B00]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-start justify-between gap-3 relative z-10">
            <div className="flex items-center gap-3 min-w-0">
              <EditablePersonaAvatar
                name={tutorName}
                src={currentUserProfile?.avatarUrl}
                alt={tutorName}
                fallbackInitials="ED"
                className="w-12 h-12 rounded-2xl ring-2 ring-[#84CC16] shadow-lg"
                textClassName="text-sm"
                title="Tap to change your profile picture"
                onAvatarUpdated={handleSaveTutorAvatar}
                onError={(msg) => {
                  playSound.buzz();
                  setAvatarNotice({ type: 'error', text: msg });
                }}
              />

              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h2 className="text-sm sm:text-base font-black text-white leading-tight truncate">
                    {tutorName}
                  </h2>
                  {isVerified ? (
                    <span
                      className="text-[10px] font-black text-[#84CC16] bg-[#84CC16]/15 px-2 py-0.5 rounded-xl border border-[#84CC16]/50 flex items-center gap-1 shrink-0"
                      title="NIN Verified Educator"
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span>NIN Verified</span>
                    </span>
                  ) : (
                    <motion.button
                      type="button"
                      animate={{ scale: [1, 1.04, 1] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                      onClick={() => {
                        playSound.tileTap();
                        setIsVerificationModalOpen(true);
                      }}
                      className="text-[10px] font-black text-white bg-[#FF5B00] hover:bg-[#e05000] px-2.5 py-0.5 rounded-xl shadow-sm cursor-pointer shrink-0"
                    >
                      Verify NIN
                    </motion.button>
                  )}
                </div>
                <p className="text-xs text-slate-200 font-semibold mt-0.5 truncate">
                  {tutorSpecialization}
                </p>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] text-slate-400">
                    {tutorQualification} · Registered Educator
                  </span>
                  {tutorData?.foundationResetApproved && (
                    <span className="text-[10px] font-black text-slate-950 bg-[#84CC16] px-2 py-0.5 rounded-lg inline-flex items-center gap-1">
                      <Target className="w-3 h-3" />
                      <span>
                        Catch-Up Coach
                        {Array.isArray(tutorData.foundationSubjects) && tutorData.foundationSubjects.length > 0
                          ? ` (${tutorData.foundationSubjects
                              .map(s => (s === 'reading' ? 'Reading' : 'Basic Maths'))
                              .join(' & ')})`
                          : ''}
                      </span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <div className="text-right bg-[#0D1527]/90 border border-[#84CC16]/40 rounded-2xl px-3 py-1.5">
                <span className="text-[10px] text-slate-400 block">Hourly Rate</span>
                <span className="text-sm font-black font-mono tabular-nums text-[#84CC16]">
                  <NairaText amount={editHourlyRate} />
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    openShareModal({
                      mode: 'app',
                      title: 'Share Student Companion',
                      headline: `Learn with ${tutorName} on Student Companion`,
                      subtitle: `${tutorSpecialization} · Foundation Reset Catch-Up & Nigerian Curriculum Tutoring`,
                      highlightStat: tutorData?.foundationResetApproved ? 'Approved Catch-Up Coach' : undefined
                    });
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-[#84CC16]/15 hover:bg-[#84CC16]/25 border border-[#84CC16]/45 text-[#84CC16] text-[10px] font-black flex items-center gap-1 cursor-pointer active:scale-95"
                >
                  <Share2 className="w-3 h-3" />
                  <span>Share</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    openContactFeedbackModal('tutor_portal');
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-[#FF5B00]/15 hover:bg-[#FF5B00]/25 border border-[#FF5B00]/45 text-orange-200 text-[10px] font-black flex items-center gap-1 cursor-pointer active:scale-95"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>Feedback</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Saved Feedback, Avatar Notice & Payout Status Toast Banners */}
        <AnimatePresence>
          {avatarNotice && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className={`shrink-0 p-3 rounded-2xl border-2 flex items-center justify-between gap-2 text-xs shadow-lg ${
                avatarNotice.type === 'success'
                  ? 'bg-[#142B22] border-[#84CC16]/60 text-[#84CC16]'
                  : 'bg-rose-950/80 border-rose-500/60 text-rose-200'
              }`}
            >
              <div className="flex items-center gap-2 font-bold min-w-0">
                {avatarNotice.type === 'success' ? (
                  <Check className="w-4 h-4 stroke-[3] shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                )}
                <span className="leading-snug">{avatarNotice.text}</span>
              </div>
              <button
                type="button"
                onClick={() => setAvatarNotice(null)}
                aria-label="Dismiss photo notice"
                className="p-1 text-slate-300 hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
          {profileSaveSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="shrink-0 p-3 rounded-2xl bg-[#142B22] border-2 border-[#84CC16]/60 flex items-center justify-between text-xs shadow-lg"
            >
              <div className="flex items-center gap-2 text-[#84CC16] font-black">
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Marketplace Profile Saved &amp; Published!</span>
              </div>
            </motion.div>
          )}
          {payoutStatusMessage && !activeSheet && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="shrink-0 p-3 rounded-2xl bg-[#14203D] border-2 border-[#FF5B00]/60 flex items-center justify-between gap-2 text-xs shadow-lg"
            >
              <div className="flex items-center gap-2 text-orange-200 font-bold">
                <AlertCircle className="w-4 h-4 text-[#FF5B00] shrink-0" />
                <span>{payoutStatusMessage}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setPayoutStatusMessage('');
                }}
                className="text-slate-400 hover:text-white p-1 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* =====================================================================
            TAB 1: OVERVIEW BENTO GRID
           ===================================================================== */}
        {activeTab === 'overview' && (
          <motion.div
            key="tutor-overview-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-3.5"
          >
            {!tutorData?.locationConfirmedAt && (
              <div className="rounded-2xl p-3.5 bg-[#14203D] border border-[#84CC16]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <MapPin className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs font-black text-white">
                      Confirm Your Teaching Zone &amp; Private Home Address
                    </p>
                    <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                      Assigned zone: <strong className="text-[#84CC16]">{tutorData?.zoneName || 'Benin City Central'}</strong>
                      {' · '}
                      <span className="font-mono text-slate-200">
                        {tutorData?.zoneTier === 'COMMUNITY_ZONE' ? 'Developing Community Tier' : 'Urban Metro Tier'}
                      </span>
                      {(editHouseNumber || editStreetName) && (
                        <> · {composeStructuredAddress(editHouseNumber, editStreetName)}</>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={isConfirmingTutorLocation}
                    onClick={async () => {
                      playSound.tileTap();
                      setIsConfirmingTutorLocation(true);
                      try {
                        await updateUserLocationProfile({ confirm: true });
                        playSound.correct();
                      } finally {
                        setIsConfirmingTutorLocation(false);
                      }
                    }}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#84CC16] hover:bg-[#A3E635] text-slate-950 font-black text-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isConfirmingTutorLocation ? 'Saving...' : 'Confirm Zone'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setActiveSheet('profile-core');
                    }}
                    className="min-h-[44px] px-3 py-2 rounded-xl bg-[#0D1527] hover:bg-slate-900 border border-slate-700 text-slate-200 font-bold text-xs cursor-pointer"
                  >
                    Edit Address
                  </button>
                </div>
              </div>
            )}

            {/* FULL-WIDTH HERO BENTO TILE: EARNINGS & PAYOUT */}
            <motion.div
              variants={tileVariants}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => {
                playSound.tileTap();
                setActiveSheet('earnings');
              }}
              className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-r from-[#FF5B00] via-[#FF6E1A] to-[#E84D00] border-2 border-white/25 shadow-[0_14px_32px_rgba(255,91,0,0.35)] cursor-pointer select-none group"
            >
              <div className="absolute -top-12 -right-12 w-44 h-44 bg-white/15 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-start justify-between gap-3 relative z-10">
                <div>
                  <div className="flex items-center gap-2 text-white/95 text-xs font-black uppercase tracking-wider">
                    <Wallet className="w-4 h-4" />
                    <span>Earnings &amp; Payout</span>
                  </div>
                  <div className="mt-2 flex items-baseline gap-4 flex-wrap">
                    <div>
                      <span className="text-[10px] text-white/85 block font-semibold">
                        Available Net Payout ({TUTOR_NET_PAYOUT_PERCENT}%)
                      </span>
                      <div className="text-2xl sm:text-3xl font-black font-mono tabular-nums text-white drop-shadow-sm">
                        <NairaText amount={availablePayout} />
                      </div>
                    </div>
                    <div className="bg-[#101C34]/40 border border-white/20 rounded-2xl px-3 py-1.5">
                      <span className="text-[10px] text-white/85 block font-semibold">
                        Net Held in Escrow ({TUTOR_NET_PAYOUT_PERCENT}%)
                      </span>
                      <div className="text-sm font-black font-mono tabular-nums text-[#84CC16]">
                        <NairaText amount={heldInEscrow} />
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    handleRequestPayout();
                  }}
                  className="py-2.5 px-4 rounded-2xl bg-[#101C34] hover:bg-[#18294A] text-[#84CC16] border-2 border-[#84CC16]/60 text-xs font-black flex items-center gap-1.5 shadow-xl cursor-pointer active:scale-95 shrink-0"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  <span>Request Payout</span>
                </button>
              </div>

              <div className="mt-3 pt-2.5 border-t border-white/20 flex items-center justify-between gap-2 text-[11px] font-bold text-white/95 relative z-10">
                <span>
                  {TUTOR_NET_PAYOUT_PERCENT}% net to you · {TUTOR_PLATFORM_COMMISSION_PERCENT}% system service fee · Tap for ledger
                </span>
                <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>

            {/* 2-COLUMN BENTO ROW: STUDENT BOOKING REQUESTS & WEEKLY TIMETABLE */}
            <div className="grid grid-cols-2 gap-3.5">
              {/* MY SESSIONS / STUDENT BOOKING REQUESTS */}
              <motion.div
                variants={tileVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  playSound.tileTap();
                  setActiveTab('sessions');
                }}
                className={`rounded-3xl p-4 border-2 shadow-xl cursor-pointer select-none group flex flex-col justify-between ${
                  confirmedCount > 0 || pendingCount > 0
                    ? 'bg-gradient-to-br from-[#12241D] to-[#0B1613] border-[#84CC16]/60'
                    : 'bg-[#14203D] border-slate-700/80 hover:border-[#84CC16]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-[#84CC16]/20 border border-[#84CC16]/50 flex items-center justify-center text-[#84CC16]">
                      <Calendar className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <span className="text-[10px] font-mono font-black text-[#84CC16] bg-[#84CC16]/15 border border-[#84CC16]/40 px-2 py-0.5 rounded-lg">
                      {myBookings.length} Active
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-black text-white tracking-tight leading-tight">
                    Student Booking Requests
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                    {myBookings.length === 0
                      ? 'No session requests yet. Bookings appear here.'
                      : `${confirmedCount} confirmed · ${pendingCount} awaiting approval`}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-700/80 flex items-center justify-between text-[10px] font-black text-[#84CC16]">
                  <span>My Sessions</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>

              {/* WEEKLY TIMETABLE AVAILABILITY */}
              <motion.div
                variants={tileVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  playSound.tileTap();
                  setActiveSheet('timetable');
                }}
                className="rounded-3xl p-4 bg-[#14203D] border-2 border-[#FF5B00]/45 hover:border-[#FF5B00] shadow-xl cursor-pointer select-none group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-[#FF5B00]/20 border border-[#FF5B00]/50 flex items-center justify-center text-[#FF5B00]">
                      <Clock className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <span className="text-[10px] font-mono font-black text-[#84CC16] bg-[#0D1527] border border-[#84CC16]/40 px-2 py-0.5 rounded-lg">
                      {availableSlotsCount}/{editTimetable.length} Open
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-black text-white tracking-tight leading-tight">
                    Weekly Timetable Availability
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                    Tap to toggle your morning, afternoon &amp; evening teaching slots
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#FF5B00]/25 flex items-center justify-between text-[10px] font-black text-[#FF5B00]">
                  <span>Toggle Slots</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            </div>

            {/* 2-COLUMN BENTO ROW: PUBLIC MARKETPLACE PROFILE & NIGERIAN PAYOUT BANK ACCOUNT */}
            <div className="grid grid-cols-2 gap-3.5">
              {/* PUBLIC MARKETPLACE PROFILE */}
              <motion.div
                variants={tileVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  playSound.tileTap();
                  setActiveSheet('profile-core');
                }}
                className="rounded-3xl p-4 bg-[#14203D] border-2 border-[#84CC16]/45 hover:border-[#84CC16] shadow-xl cursor-pointer select-none group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-[#84CC16]/20 border border-[#84CC16]/50 flex items-center justify-center text-[#84CC16]">
                      <UserCog className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <span className="text-[9px] font-bold text-white bg-[#0D1527] border border-slate-700 px-2 py-0.5 rounded-lg truncate max-w-[95px]">
                      {teachingModeLabel}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-black text-white tracking-tight leading-tight">
                    Public Marketplace Profile
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">{editTagline}</p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-700/80 flex items-center justify-between text-[10px] font-black text-[#84CC16]">
                  <span>Edit Bio &amp; Rate</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>

              {/* NIGERIAN PAYOUT BANK ACCOUNT */}
              <motion.div
                variants={tileVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  playSound.tileTap();
                  setIsVerificationModalOpen(true);
                }}
                className={`rounded-3xl p-4 border-2 shadow-xl cursor-pointer select-none group flex flex-col justify-between ${
                  tutorVerification
                    ? 'bg-[#14203D] border-[#84CC16]/45 hover:border-[#84CC16]'
                    : 'bg-gradient-to-br from-[#261812] to-[#140E0B] border-[#FF5B00]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2.5">
                    <div
                      className={`w-10 h-10 rounded-2xl border flex items-center justify-center ${
                        tutorVerification
                          ? 'bg-[#84CC16]/20 border-[#84CC16]/50 text-[#84CC16]'
                          : 'bg-[#FF5B00]/20 border-[#FF5B00]/50 text-[#FF5B00]'
                      }`}
                    >
                      <Building className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    {tutorVerification ? (
                      <span className="text-[9px] font-black text-slate-950 bg-[#84CC16] px-2 py-0.5 rounded-lg">
                        NIMC Verified
                      </span>
                    ) : (
                      <span className="text-[9px] font-black text-white bg-[#FF5B00] px-2 py-0.5 rounded-lg">
                        Action Needed
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm sm:text-base font-black text-white tracking-tight leading-tight">
                    Nigerian Payout Bank Account
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                    {tutorVerification
                      ? `${tutorVerification.bankName} · ${tutorVerification.accountNumber}`
                      : 'Verify NIN & Bank Details for automated payouts'}
                  </p>
                </div>

                <div
                  className={`mt-3 pt-2.5 border-t flex items-center justify-between text-[10px] font-black ${
                    tutorVerification ? 'border-slate-700/80 text-[#84CC16]' : 'border-[#FF5B00]/30 text-[#FF5B00]'
                  }`}
                >
                  <span>{tutorVerification ? 'Edit Details' : 'Verify Details'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            </div>

            {/* FULL-WIDTH BENTO TILE: FOUNDATION RESET & CATCH-UP CHECK-INS */}
            <motion.div
              variants={tileVariants}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => {
                playSound.tileTap();
                setActiveTab('foundation_reset');
              }}
              className="rounded-3xl p-4 bg-gradient-to-br from-[#19284C] via-[#14203D] to-[#1D1A2B] border-2 border-[#FF5B00]/65 hover:border-[#84CC16] shadow-[0_12px_28px_rgba(255,91,0,0.2)] cursor-pointer select-none group"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FF5B00] to-[#FF8A00] text-white flex items-center justify-center shadow-lg shrink-0">
                    <Target className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-black text-white tracking-tight">
                        Foundation Reset &amp; Catch-Up Check-Ins
                      </h3>
                      <span className="text-[10px] font-black text-slate-950 bg-[#84CC16] px-2 py-0.5 rounded-lg">
                        3-Step Guide + Skill Cards
                      </span>
                    </div>
                    <p className="text-xs text-slate-200 mt-0.5 truncate">
                      {foundationResetPlans.length > 0
                        ? `${foundationResetPlans.length} active catch-up plan(s) · ${foundationCheckIns.length} check-in log(s)`
                        : 'Log post-session gaps addressed, mark milestone wins & use ready 3-step lesson guides'}
                    </p>
                  </div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#84CC16] group-hover:translate-x-1 transition-transform shrink-0" />
              </div>
            </motion.div>

            {/* FULL-WIDTH BENTO TILE: MASKED CHAT PREVIEW */}
            <motion.div
              variants={tileVariants}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => {
                playSound.tileTap();
                setActiveTab('chat');
              }}
              className="rounded-3xl p-4 bg-[#14203D] border-2 border-slate-700/80 hover:border-[#84CC16]/60 shadow-xl cursor-pointer select-none group"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-[#0D1527] border border-[#84CC16]/50 flex items-center justify-center text-[#84CC16] shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-black text-white tracking-tight">Masked Chat</h3>
                      <span className="text-[10px] font-bold text-[#84CC16] bg-[#0D1527] px-2 py-0.2 rounded-lg border border-[#84CC16]/40">
                        Masked Channel (Privacy Protected)
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5 truncate">
                      {latestMessage
                        ? `Latest: "${latestMessage.text}"`
                        : 'Direct Student Communication · Tap to open privacy-protected chat'}
                    </p>
                  </div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#FF5B00] group-hover:translate-x-1 transition-transform shrink-0" />
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* =====================================================================
            TAB: NEARBY DISPATCH RADAR & CHECK-IN
           ===================================================================== */}
        {activeTab === 'dispatch' && (
          <motion.div
            key="tutor-dispatch-tab"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <TutorDispatchInbox
              tutorBookings={tutorBookings}
              activeTutorId={currentUserProfile?.id}
              activeTutorName={currentUserProfile?.fullName}
            />
          </motion.div>
        )}

        {/* =====================================================================
            TAB 2: MY SESSIONS (STUDENT BOOKING REQUESTS)
           ===================================================================== */}
        {activeTab === 'sessions' && (
          <motion.div
            key="tutor-sessions-tab"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-3.5"
          >
            <motion.div
              variants={tileVariants}
              className="flex items-center justify-between bg-[#14203D] rounded-2xl px-4 py-3 border border-slate-800"
            >
              <div>
                <h3 className="text-sm font-black text-white tracking-tight">
                  Student Booking Requests
                </h3>
                <span className="text-[11px] text-slate-400">My Sessions &amp; Virtual Classrooms</span>
              </div>
              <span className="text-xs font-mono font-black text-[#84CC16] bg-[#0D1527] px-2.5 py-1 rounded-xl border border-[#84CC16]/40">
                {myBookings.length} Active
              </span>
            </motion.div>

            {myBookings.length === 0 ? (
              <motion.div
                variants={tileVariants}
                className="bg-[#14203D] rounded-3xl p-8 text-center border-2 border-slate-800 space-y-2.5 shadow-xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#0D1527] border border-[#FF5B00]/40 flex items-center justify-center text-[#FF5B00] mx-auto">
                  <Calendar className="w-7 h-7" />
                </div>
                <span className="text-sm text-white font-black block">No session requests yet</span>
                <p className="text-xs text-slate-300 max-w-xs mx-auto leading-relaxed">
                  When students or parents in your area book online or physical home tutoring sessions with you, they will appear here.
                </p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {myBookings.map(b => {
                  const needsTutorDecision = !b.isTutorApproved && b.status !== 'cancelled' && b.status !== 'completed';
                  const joinCheck = getBookingJoinStatus(b, sessionClockMs);

                  return (
                    <motion.div
                      key={b.id}
                      variants={tileVariants}
                      className={`rounded-3xl p-4 border-2 space-y-3 shadow-xl ${
                        b.status === 'confirmed'
                          ? 'bg-[#14203D] border-[#84CC16]/60'
                          : b.status === 'pending_tutor' || b.status === 'pending_parent'
                          ? 'bg-gradient-to-br from-[#261812] to-[#140E0B] border-[#FF5B00]/60'
                          : 'bg-[#14203D] border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-black text-white">{b.studentName}</span>
                            <span
                              className={`text-[10px] font-black px-2 py-0.5 rounded-lg border ${
                                b.status === 'confirmed'
                                  ? 'bg-[#84CC16]/20 text-[#84CC16] border-[#84CC16]/50'
                                  : b.status === 'pending_tutor' || b.status === 'pending_parent'
                                  ? 'bg-[#FF5B00]/20 text-orange-200 border-[#FF5B00]/50'
                                  : 'bg-[#0D1527] text-slate-300 border-slate-700'
                              }`}
                            >
                              {b.status === 'confirmed'
                                ? 'Confirmed (Dual Approved)'
                                : b.status === 'pending_tutor'
                                ? 'Action Needed: Tutor Accept'
                                : b.status === 'pending_parent'
                                ? 'Awaiting Parent PIN'
                                : b.status === 'cancelled'
                                ? 'Cancelled / Refunded'
                                : 'Completed'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-300 mt-1">
                            {b.subject} · {b.topic}
                          </p>
                          <div className="flex items-center gap-2 mt-1 text-[10px]">
                            <span className={b.isParentApproved ? 'text-[#84CC16] font-bold' : 'text-amber-300'}>
                              Parent PIN: {b.isParentApproved ? '✓' : 'Pending'}
                            </span>
                            <span className="text-slate-600">·</span>
                            <span className={b.isTutorApproved ? 'text-[#84CC16] font-bold' : 'text-amber-300'}>
                              Tutor: {b.isTutorApproved ? '✓ Accepted' : 'Pending'}
                            </span>
                          </div>
                        </div>

                        {(() => {
                          const split = getBookingFinancialSplit(b);
                          return (
                            <div className="text-right shrink-0">
                              <span className="text-sm font-black font-mono tabular-nums text-[#84CC16] block">
                                <NairaText amount={split.tutorNetNaira} />
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono tabular-nums block">
                                Net ({TUTOR_NET_PAYOUT_PERCENT}%) of <NairaText amount={split.grossAmountNaira} />
                              </span>
                              <span className="text-[10px] text-[#FF5B00] font-black block uppercase mt-0.5">
                                {b.bookingType}
                              </span>
                            </div>
                          );
                        })()}
                      </div>

                      {needsTutorDecision && (() => {
                        const split = getBookingFinancialSplit(b);
                        return (
                          <div className="p-3 rounded-xl bg-[#0D1527] border border-amber-500/35 space-y-2">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-bold text-amber-300">
                                Payout Breakdown Before Accepting
                              </span>
                              <span className="font-mono tabular-nums text-slate-400">
                                {TUTOR_NET_PAYOUT_PERCENT}/{split.commissionRatePercent} Split
                              </span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-xs font-mono tabular-nums">
                              <div>
                                <span className="text-[10px] font-sans text-slate-400 block">Booking Total</span>
                                <span className="font-bold text-white">
                                  <NairaText amount={split.grossAmountNaira} />
                                </span>
                              </div>
                              <div>
                                <span className="text-[10px] font-sans text-slate-400 block">
                                  System Fee (-{split.commissionRatePercent}%)
                                </span>
                                <span className="font-bold text-amber-300">
                                  -<NairaText amount={split.platformFeeNaira} />
                                </span>
                              </div>
                              <div>
                                <span className="text-[10px] font-sans text-slate-400 block">
                                  Your Net ({TUTOR_NET_PAYOUT_PERCENT}%)
                                </span>
                                <span className="font-black text-[#84CC16]">
                                  <NairaText amount={split.tutorNetNaira} />
                                </span>
                              </div>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-relaxed">
                              By accepting this session, you confirm the {split.commissionRatePercent}% Student Companion system service fee and will receive <strong className="text-white font-mono tabular-nums"><NairaText amount={split.tutorNetNaira} /></strong> net upon completion.
                            </p>
                          </div>
                        );
                      })()}

                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 pt-2.5 border-t border-slate-800">
                        <span className="flex items-center gap-1.5 text-[11px]">
                          <Clock className="w-3.5 h-3.5 text-[#84CC16]" />
                          <span>
                            {b.date} ({b.timeSlot})
                          </span>
                        </span>

                        <div className="flex items-center flex-wrap gap-2">
                          {needsTutorDecision && (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  playSound.tileTap();
                                  tutorRespondToBooking(b.id, 'decline', 'Declined by Tutor');
                                }}
                                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-rose-950/70 hover:bg-rose-900 text-rose-200 border border-rose-700 font-black text-[11px] cursor-pointer active:scale-95"
                              >
                                Decline &amp; Refund
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  playSound.levelUp();
                                  tutorRespondToBooking(b.id, 'accept');
                                }}
                                className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#84CC16] hover:bg-[#A3E635] text-slate-950 font-black text-[11px] cursor-pointer active:scale-95 shadow-md"
                              >
                                Accept Session
                              </button>
                            </>
                          )}

                          {b.status === 'confirmed' && b.bookingType === 'online' && (
                            <button
                              type="button"
                              disabled={!joinCheck.allowed}
                              onClick={() => {
                                if (!joinCheck.allowed) return;
                                playSound.levelUp();
                                launchVirtualClassroom(b.id, 'tutor');
                              }}
                              title={joinCheck.reason}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FF5B00] hover:bg-[#e05000] disabled:bg-slate-800 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-black text-[11px] transition-all cursor-pointer shadow-md shadow-[#FF5B00]/25 active:scale-95"
                            >
                              <Video className="w-3.5 h-3.5" />
                              <span>
                                {joinCheck.allowed
                                  ? 'Launch Virtual Classroom'
                                  : joinCheck.status === 'too_early'
                                  ? `Opens in ${Math.max(1, Math.ceil(joinCheck.msUntilOpen / 60000))}m`
                                  : 'Window Ended'}
                              </span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              playSound.tileTap();
                              setActiveTutorChatId(b.studentId);
                              setActiveTab('chat');
                            }}
                            className="px-3 py-1.5 rounded-xl bg-[#0D1527] hover:bg-[#18294A] text-[#84CC16] border border-[#84CC16]/40 font-black text-[11px] cursor-pointer active:scale-95"
                          >
                            Open Masked Chat
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}

        {/* =====================================================================
            TAB: FOUNDATION RESET (CATCH-UP MENTOR HUB, 3-STEP GUIDE & CHECK-INS)
           ===================================================================== */}
        {activeTab === 'foundation_reset' && (() => {
          const catchUpBookings = myBookings.filter(b =>
            /foundation|catch-up|reading|literacy|numeracy|basic maths/i.test(`${b.subject} ${b.topic}`)
          );
          const learnerTargets = [
            ...foundationResetPlans.map(plan => ({
              id: plan.id,
              kind: 'plan' as const,
              planId: plan.id,
              learnerId: plan.learnerId,
              parentId: plan.parentId,
              learnerName: plan.learnerName,
              schoolClass: plan.schoolClass,
              readingLevel: plan.readingLevel,
              mathsLevel: plan.mathsLevel,
              currentMilestone:
                plan.milestones.find(m => m.status === 'current_focus') || plan.milestones[0],
              completedCount: plan.milestones.filter(m => m.status === 'completed').length,
              totalCount: plan.milestones.length,
              plan
            })),
            ...catchUpBookings
              .filter(b => !foundationResetPlans.some(p => p.learnerId === b.studentId))
              .map(b => ({
                id: `booking_${b.id}`,
                kind: 'booking' as const,
                planId: b.id,
                learnerId: b.studentId,
                parentId: b.parentId,
                learnerName: b.studentName,
                schoolClass: 'Catch-Up Booking',
                readingLevel: undefined,
                mathsLevel: undefined,
                currentMilestone: undefined,
                completedCount: 0,
                totalCount: 0,
                booking: b
              }))
          ];

          const activeTarget =
            learnerTargets.find(t => t.id === selectedFoundationTargetId) || learnerTargets[0] || null;

          const filteredSkillCards = FOUNDATION_SKILL_CARDS.filter(
            card => guideTrackFilter === 'all' || card.track === guideTrackFilter
          );

          const myRecentCheckIns = foundationCheckIns.filter(
            chk => !activeTarget || chk.planId === activeTarget.planId || chk.learnerName === activeTarget.learnerName
          );

          const handleSubmitCatchUpCheckIn = async (e: React.FormEvent) => {
            e.preventDefault();
            if (!activeTarget) return;
            if (!gapAddressedNote.trim() || !nextTargetNote.trim()) {
              playSound.buzz();
              setCheckInNotice({
                type: 'error',
                text: 'Please write both what gap was addressed and the next short target in plain language.'
              });
              return;
            }
            setIsSubmittingCheckIn(true);
            setCheckInNotice(null);
            try {
              const res = await submitFoundationCheckIn({
                planId: activeTarget.planId,
                learnerId: activeTarget.learnerId,
                parentId: activeTarget.parentId,
                learnerName: activeTarget.learnerName,
                bookingId: activeTarget.kind === 'booking' ? activeTarget.planId : undefined,
                milestoneId: activeTarget.currentMilestone?.id,
                milestoneTitle: activeTarget.currentMilestone?.title,
                milestoneOutcome: checkInOutcome,
                track: checkInTrack,
                updatedLevel: checkInUpdatedLevel || undefined,
                gapAddressedNote: gapAddressedNote.trim(),
                nextTargetNote: nextTargetNote.trim(),
                sessionFormat: checkInFormat
              });
              if (res.success) {
                playSound.levelUp();
                setCheckInNotice({
                  type: 'success',
                  text:
                    checkInOutcome === 'completed_advanced'
                      ? `Check-in saved! ${activeTarget.learnerName}'s milestone was marked Completed and the next target is now live for the student and parent.`
                      : `Check-in saved! ${activeTarget.learnerName}'s weekly note is now visible to the parent and learner.`,
                  learnerName: activeTarget.learnerName,
                  milestoneTitle: activeTarget.currentMilestone?.title || nextTargetNote.trim()
                });
                setGapAddressedNote('');
                setNextTargetNote('');
                setCheckInUpdatedLevel('');
              } else {
                playSound.buzz();
                setCheckInNotice({
                  type: 'error',
                  text: res.error || 'Could not save check-in right now.'
                });
              }
            } finally {
              setIsSubmittingCheckIn(false);
            }
          };

          return (
            <motion.div
              key="tutor-foundation-reset-tab"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              {/* Bright Header Card */}
              <motion.div
                variants={tileVariants}
                className="rounded-3xl p-4 sm:p-5 bg-gradient-to-br from-[#192A50] via-[#13203E] to-[#231510] border-2 border-[#FF5B00]/65 shadow-[0_14px_32px_rgba(255,91,0,0.22)] space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-xl bg-[#84CC16] text-slate-950">
                      <Target className="w-3.5 h-3.5" />
                      <span>Foundation Reset · Catch-Up Coach Hub</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-white mt-2">
                      3-Step Session Guide, Skill Cards &amp; Milestone Check-Ins
                    </h3>
                    <p className="text-xs text-slate-200 mt-1 max-w-2xl leading-relaxed">
                      Help Primary, JSS 1–3, and SS 1 learners rebuild missed Reading &amp; Basic Maths rules simply—then connect each lesson back to school classwork.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        openShareModal({
                          mode: 'app',
                          title: 'Invite Families to Foundation Reset',
                          headline: 'Foundation Reset Catch-Up on Student Companion',
                          subtitle: 'Quick diagnostic gap check, clear milestones & Catch-Up Coaches in Reading and Basic Maths.'
                        });
                      }}
                      className="min-h-[40px] px-3 py-2 rounded-xl bg-[#84CC16] hover:bg-[#A3E635] text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share Programme</span>
                    </button>
                  </div>
                </div>

                {/* Simple 3-Step Teaching Structure Banner */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-white/10">
                  <div className="rounded-2xl p-3 bg-[#0D1527]/90 border border-[#FF5B00]/45">
                    <span className="text-[10px] font-black text-[#FF5B00] uppercase">Step A · Check</span>
                    <p className="text-xs text-slate-200 mt-1 font-semibold">
                      Spot the exact rule or step where the learner gets stuck—no rushing.
                    </p>
                  </div>
                  <div className="rounded-2xl p-3 bg-[#0D1527]/90 border border-[#84CC16]/45">
                    <span className="text-[10px] font-black text-[#84CC16] uppercase">Step B · Rebuild</span>
                    <p className="text-xs text-slate-200 mt-1 font-semibold">
                      Teach the missing rule in plain words with 2–3 quick warm-up wins.
                    </p>
                  </div>
                  <div className="rounded-2xl p-3 bg-[#0D1527]/90 border border-sky-400/45">
                    <span className="text-[10px] font-black text-sky-300 uppercase">Step C · Connect</span>
                    <p className="text-xs text-slate-200 mt-1 font-semibold">
                      Link that skill right back to this week’s school classwork or homework.
                    </p>
                  </div>
                </div>
              </motion.div>

              {checkInNotice && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-2xl p-3.5 border-2 flex flex-wrap items-center justify-between gap-2 text-xs ${
                    checkInNotice.type === 'success'
                      ? 'bg-[#132920] border-[#84CC16] text-emerald-100'
                      : 'bg-rose-950/80 border-rose-500 text-rose-100'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold min-w-0">
                    {checkInNotice.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    )}
                    <span>{checkInNotice.text}</span>
                  </div>
                  {checkInNotice.type === 'success' && checkInNotice.learnerName && (
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        openShareModal({
                          mode: 'progress',
                          title: 'Share Catch-Up Win',
                          headline: `${checkInNotice.learnerName} completed a Catch-Up Milestone!`,
                          subtitle: checkInNotice.milestoneTitle || 'Steady Foundation Reset progress in Reading & Basic Maths.',
                          highlightStat: 'Milestone Win Logged'
                        });
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#84CC16] text-slate-950 font-black text-[11px] flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share Win</span>
                    </button>
                  )}
                </motion.div>
              )}

              {/* Active Foundation Reset Learners + Check-In Form */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Left Column: Active Learners */}
                <motion.div
                  variants={tileVariants}
                  className="lg:col-span-5 bg-[#14203D] border-2 border-slate-700/80 rounded-3xl p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-black text-white">Active Catch-Up Learners</h4>
                    <span className="text-[11px] font-mono font-black text-[#84CC16] bg-[#0D1527] px-2.5 py-0.5 rounded-lg border border-[#84CC16]/40">
                      {learnerTargets.length} Ready
                    </span>
                  </div>

                  {learnerTargets.length === 0 ? (
                    <div className="rounded-2xl p-5 bg-[#0D1527] border border-slate-800 text-center space-y-2">
                      <Target className="w-7 h-7 text-[#FF5B00] mx-auto" />
                      <p className="text-xs font-black text-white">No Catch-Up Learners Assigned Yet</p>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        Once parents or students save a Foundation Reset plan or book you under Catch-Up Coaches, their milestones and check-ins appear here.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                      {learnerTargets.map(target => {
                        const isSelected = activeTarget?.id === target.id;
                        return (
                          <button
                            key={target.id}
                            type="button"
                            onClick={() => {
                              playSound.tileTap();
                              setSelectedFoundationTargetId(target.id);
                              if (target.currentMilestone?.track) {
                                setCheckInTrack(target.currentMilestone.track);
                              }
                            }}
                            className={`w-full text-left rounded-2xl p-3 border-2 transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-gradient-to-br from-[#1C3326] to-[#12213C] border-[#84CC16] shadow-lg'
                                : 'bg-[#0D1527] border-slate-800 hover:border-[#FF5B00]/60'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-black text-white">{target.learnerName}</span>
                              <span className="text-[10px] font-black px-2 py-0.5 rounded-lg bg-[#FF5B00]/20 text-orange-200 border border-[#FF5B00]/40">
                                {target.schoolClass}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 mt-1.5 text-[10px]">
                              {target.readingLevel && (
                                <span className="px-2 py-0.5 rounded-md bg-slate-900 text-[#84CC16] font-bold border border-[#84CC16]/35">
                                  Reading: {target.readingLevel}
                                </span>
                              )}
                              {target.mathsLevel && (
                                <span className="px-2 py-0.5 rounded-md bg-slate-900 text-sky-300 font-bold border border-sky-500/35">
                                  Maths: {target.mathsLevel}
                                </span>
                              )}
                              {target.totalCount > 0 && (
                                <span className="px-2 py-0.5 rounded-md bg-slate-900 text-slate-300 font-mono">
                                  {target.completedCount}/{target.totalCount} Done
                                </span>
                              )}
                            </div>
                            {target.currentMilestone && (
                              <p className="text-[11px] text-slate-300 mt-1.5 line-clamp-1">
                                Current Focus: <strong className="text-white">{target.currentMilestone.title}</strong>
                              </p>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </motion.div>

                {/* Right Column: Post-Session / Weekly Check-In Logger */}
                <motion.div
                  variants={tileVariants}
                  className="lg:col-span-7 bg-[#14203D] border-2 border-[#84CC16]/50 rounded-3xl p-4 space-y-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-black text-white">
                        Post-Session / Weekly Check-In
                      </h4>
                      <p className="text-[11px] text-slate-300">
                        {activeTarget
                          ? `Logging progress for ${activeTarget.learnerName} (${activeTarget.schoolClass})`
                          : 'Select an active learner on the left to log a session win'}
                      </p>
                    </div>
                    {activeTarget?.currentMilestone && (
                      <span className="text-[10px] font-black px-2.5 py-1 rounded-xl bg-[#FF5B00]/20 text-orange-200 border border-[#FF5B00]/45">
                        Focus: {activeTarget.currentMilestone.title}
                      </span>
                    )}
                  </div>

                  <form onSubmit={handleSubmitCatchUpCheckIn} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="text-[10px] font-black uppercase text-slate-300 block mb-1">
                          Track Taught
                        </label>
                        <select
                          value={checkInTrack}
                          onChange={e => setCheckInTrack(e.target.value as FoundationSubject)}
                          className="w-full min-h-[42px] bg-[#0D1527] border border-slate-700 focus:border-[#84CC16] rounded-xl px-3 text-xs text-white focus:outline-none"
                        >
                          <option value="reading">Reading &amp; Literacy</option>
                          <option value="maths">Basic Maths &amp; Algebra</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-black uppercase text-slate-300 block mb-1">
                          Session Format
                        </label>
                        <select
                          value={checkInFormat}
                          onChange={e => setCheckInFormat(e.target.value as 'online' | 'offline')}
                          className="w-full min-h-[42px] bg-[#0D1527] border border-slate-700 focus:border-[#84CC16] rounded-xl px-3 text-xs text-white focus:outline-none"
                        >
                          <option value="online">Online Live Session</option>
                          <option value="offline">Nearby / In-Person</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-black uppercase text-slate-300 block mb-1">
                          Updated Level (Optional)
                        </label>
                        <select
                          value={checkInUpdatedLevel}
                          onChange={e => setCheckInUpdatedLevel(e.target.value as '' | FoundationLevel)}
                          className="w-full min-h-[42px] bg-[#0D1527] border border-slate-700 focus:border-[#84CC16] rounded-xl px-3 text-xs text-white focus:outline-none"
                        >
                          <option value="">Keep Current Level</option>
                          <option value="Level 1">Level 1 (Core Reset)</option>
                          <option value="Level 2">Level 2 (Bridge Builder)</option>
                          <option value="Level 3">Level 3 (Class Ready)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-black uppercase text-slate-300 block mb-1.5">
                        Milestone Status After This Session
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            playSound.tileTap();
                            setCheckInOutcome('completed_advanced');
                          }}
                          className={`min-h-[44px] px-3 py-2 rounded-xl border-2 text-left text-xs font-black cursor-pointer flex items-center gap-2 transition-all ${
                            checkInOutcome === 'completed_advanced'
                              ? 'bg-[#84CC16]/20 border-[#84CC16] text-[#84CC16]'
                              : 'bg-[#0D1527] border-slate-700 text-slate-300'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>Completed &amp; Advance Next Up</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            playSound.tileTap();
                            setCheckInOutcome('kept_focus');
                          }}
                          className={`min-h-[44px] px-3 py-2 rounded-xl border-2 text-left text-xs font-black cursor-pointer flex items-center gap-2 transition-all ${
                            checkInOutcome === 'kept_focus'
                              ? 'bg-[#FF5B00]/20 border-[#FF5B00] text-orange-200'
                              : 'bg-[#0D1527] border-slate-700 text-slate-300'
                          }`}
                        >
                          <Clock className="w-4 h-4 shrink-0" />
                          <span>Keep Current Focus (More Practice)</span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-black uppercase text-slate-300 block mb-1">
                        What Gap Was Addressed? (Plain Words for Parent &amp; Learner)
                      </label>
                      <textarea
                        rows={2}
                        value={gapAddressedNote}
                        onChange={e => setGapAddressedNote(e.target.value)}
                        placeholder="e.g. Practised borrowing across zeros in subtraction and linked it to 2-digit money change sums."
                        className="w-full bg-[#0D1527] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl p-2.5 text-xs text-white placeholder-slate-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-black uppercase text-slate-300 block mb-1">
                        Next Short Target
                      </label>
                      <input
                        type="text"
                        value={nextTargetNote}
                        onChange={e => setNextTargetNote(e.target.value)}
                        placeholder="e.g. Solve 5 mixed fraction addition sums cleanly before Thursday's class."
                        className="w-full min-h-[42px] bg-[#0D1527] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl px-3 text-xs text-white placeholder-slate-400 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!activeTarget || isSubmittingCheckIn}
                      className="w-full min-h-[46px] rounded-2xl bg-gradient-to-r from-[#84CC16] to-[#A3E635] hover:brightness-105 disabled:opacity-50 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                    >
                      {isSubmittingCheckIn ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Saving Check-In...</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4" />
                          <span>Save Check-In &amp; Update Parent Progress</span>
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              </div>

              {/* Full 48-Lesson Foundation Reset Curriculum (Unlocked on Confirmed Booking) */}
              <motion.div variants={tileVariants}>
                <FoundationCurriculumStudio
                  defaultBand="upper_primary"
                  defaultTrack="maths"
                  accessTier={resolveFoundationLessonAccess({
                    role: currentUserProfile?.role,
                    userId: currentUserProfile?.id,
                    tutorBookings
                  })}
                  isTutorRole={true}
                  soundMuted={isMuted}
                />
              </motion.div>

              {/* Ready Skill Cards & 3-Step Teaching Guides */}
              <motion.div
                variants={tileVariants}
                className="bg-[#14203D] border-2 border-slate-700/80 rounded-3xl p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#FF5B00]" />
                    <h4 className="text-sm font-black text-white">
                      Ready Foundation Skill Cards &amp; 3-Step Guides
                    </h4>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {(
                      [
                        { id: 'all', label: 'All Skills' },
                        { id: 'reading', label: 'Reading' },
                        { id: 'maths', label: 'Basic Maths' }
                      ] as const
                    ).map(tab => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          playSound.tileTap();
                          setGuideTrackFilter(tab.id);
                        }}
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-black cursor-pointer transition-colors ${
                          guideTrackFilter === tab.id
                            ? 'bg-[#FF5B00] text-white'
                            : 'bg-[#0D1527] text-slate-300 border border-slate-700 hover:border-[#84CC16]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  {filteredSkillCards.map(card => {
                    const isOpen = expandedGuideCardId === card.id;
                    return (
                      <div
                        key={card.id}
                        className={`rounded-2xl border transition-all ${
                          isOpen
                            ? 'bg-[#0D1527] border-[#84CC16]/70'
                            : 'bg-[#0D1527]/70 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            playSound.tileTap();
                            setExpandedGuideCardId(isOpen ? null : card.id);
                          }}
                          className="w-full p-3 text-left flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${
                                  card.track === 'reading'
                                    ? 'bg-[#FF5B00]/20 text-orange-200 border border-[#FF5B00]/45'
                                    : 'bg-[#84CC16]/20 text-[#84CC16] border border-[#84CC16]/45'
                                }`}
                              >
                                {card.track === 'reading' ? 'Reading' : 'Basic Maths'} · {card.level}
                              </span>
                              <span className="text-xs font-black text-white">{card.title}</span>
                            </div>
                            <p className="text-[11px] text-slate-300 mt-1 line-clamp-1">{card.shortGoal}</p>
                          </div>
                          <ArrowRight
                            className={`w-4 h-4 text-[#84CC16] shrink-0 transition-transform ${
                              isOpen ? 'rotate-90' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="px-3 pb-3 pt-2 border-t border-slate-800 space-y-2.5 text-xs">
                            <div className="rounded-xl p-2.5 bg-[#14203D] border border-slate-700">
                              <span className="text-[10px] font-black uppercase text-[#84CC16] block">
                                Simple Rule to Teach
                              </span>
                              <p className="text-slate-200 mt-0.5 leading-relaxed">{card.simpleRule}</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                              <div className="rounded-xl p-2.5 bg-[#191511] border border-[#FF5B00]/35">
                                <span className="text-[10px] font-black text-[#FF5B00] uppercase block">
                                  (a) Check Stuck Spot
                                </span>
                                <p className="text-[11px] text-slate-200 mt-0.5 leading-relaxed">
                                  {card.threeStepGuide.stepACheck}
                                </p>
                              </div>
                              <div className="rounded-xl p-2.5 bg-[#102119] border border-[#84CC16]/35">
                                <span className="text-[10px] font-black text-[#84CC16] uppercase block">
                                  (b) Rebuild Rule Simply
                                </span>
                                <p className="text-[11px] text-slate-200 mt-0.5 leading-relaxed">
                                  {card.threeStepGuide.stepBRebuild}
                                </p>
                              </div>
                              <div className="rounded-xl p-2.5 bg-[#0F1B2E] border border-sky-500/35">
                                <span className="text-[10px] font-black text-sky-300 uppercase block">
                                  (c) Connect to Classwork
                                </span>
                                <p className="text-[11px] text-slate-200 mt-0.5 leading-relaxed">
                                  {card.threeStepGuide.stepCConnect}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Recent Logged Check-Ins */}
              {myRecentCheckIns.length > 0 && (
                <motion.div
                  variants={tileVariants}
                  className="bg-[#14203D] border border-slate-700 rounded-3xl p-4 space-y-2.5"
                >
                  <h4 className="text-xs font-black uppercase tracking-wider text-[#84CC16]">
                    Recent Check-Ins Logged ({myRecentCheckIns.length})
                  </h4>
                  <div className="space-y-2">
                    {myRecentCheckIns.slice(0, 6).map(chk => (
                      <div
                        key={chk.id}
                        className="rounded-2xl p-3 bg-[#0D1527] border border-slate-800 flex flex-wrap items-start justify-between gap-2 text-xs"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-black text-white">{chk.learnerName}</span>
                            <span
                              className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${
                                chk.milestoneOutcome === 'completed_advanced'
                                  ? 'bg-[#84CC16]/20 text-[#84CC16]'
                                  : 'bg-[#FF5B00]/20 text-orange-200'
                              }`}
                            >
                              {chk.milestoneOutcome === 'completed_advanced'
                                ? 'Milestone Completed'
                                : 'Continued Focus'}
                            </span>
                            {chk.updatedLevel && (
                              <span className="text-[10px] font-mono text-sky-300">{chk.updatedLevel}</span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-300">
                            <strong className="text-slate-100">Gap addressed:</strong> {chk.gapAddressedNote}
                          </p>
                          <p className="text-[11px] text-[#84CC16]">
                            <strong>Next target:</strong> {chk.nextTargetNote}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            playSound.tileTap();
                            openShareModal({
                              mode: 'progress',
                              title: 'Share Catch-Up Progress',
                              headline: `${chk.learnerName} made steady Catch-Up progress!`,
                              subtitle: chk.gapAddressedNote,
                              highlightStat:
                                chk.milestoneOutcome === 'completed_advanced'
                                  ? 'Milestone Completed'
                                  : 'Session Win'
                            });
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-[#84CC16]/40 text-[#84CC16] text-[10px] font-black flex items-center gap-1 cursor-pointer shrink-0"
                        >
                          <Share2 className="w-3 h-3" />
                          <span>Share</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })()}

        {/* =====================================================================
            TAB 3: MARKETPLACE PROFILE (Bento Summary Cards + Tap-to-Open Editors)
           ===================================================================== */}
        {activeTab === 'profile' && (
          <motion.div
            key="tutor-profile-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-3.5"
          >
            {/* PROFILE PHOTO MANAGER */}
            <motion.div
              variants={tileVariants}
              className="rounded-3xl p-4 bg-[#14203D] border border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <EditablePersonaAvatar
                  name={tutorName}
                  src={currentUserProfile?.avatarUrl}
                  alt={tutorName}
                  fallbackInitials="ED"
                  className="w-14 h-14 rounded-2xl ring-2 ring-[#84CC16]/80"
                  textClassName="text-base"
                  title="Tap to upload a new profile picture"
                  onAvatarUpdated={handleSaveTutorAvatar}
                  onError={(msg) => {
                    playSound.buzz();
                    setAvatarNotice({ type: 'error', text: msg });
                  }}
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-black text-white">Educator Profile Picture</h3>
                  <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                    Displayed to parents and students on Tutor Discovery and Tutor Map. Custom photos stay saved even if you sign in with Google.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={isUpdatingAvatar}
                  onClick={() => {
                    playSound.tileTap();
                    profileTabAvatarInputRef.current?.click();
                  }}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#84CC16] hover:bg-[#A3E635] text-slate-950 font-black text-xs flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  {isUpdatingAvatar ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Camera className="w-3.5 h-3.5" />
                      <span>Change Photo</span>
                    </>
                  )}
                </button>

                {Boolean(currentUserProfile?.avatarUrl) && (
                  <button
                    type="button"
                    disabled={isUpdatingAvatar}
                    onClick={() => {
                      playSound.tileTap();
                      void handleSaveTutorAvatar('');
                    }}
                    className="min-h-[44px] px-3 py-2 rounded-xl bg-[#0D1527] hover:bg-rose-950/60 border border-slate-700 hover:border-rose-500/50 text-slate-200 hover:text-rose-200 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                )}

                <input
                  ref={profileTabAvatarInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleProfileTabAvatarFile}
                  className="hidden"
                />
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* BENTO CARD 1: PUBLIC MARKETPLACE PROFILE */}
              <motion.div
                variants={tileVariants}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => {
                  playSound.tileTap();
                  setActiveSheet('profile-core');
                }}
                className="rounded-3xl p-4 bg-[#14203D] border-2 border-[#84CC16]/50 hover:border-[#84CC16] shadow-xl cursor-pointer select-none group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-[#84CC16]/20 border border-[#84CC16]/50 flex items-center justify-center text-[#84CC16]">
                      <UserCog className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-black text-[#84CC16] bg-[#0D1527] px-2.5 py-0.5 rounded-lg border border-[#84CC16]/40">
                      <NairaText amount={editHourlyRate} />/hr
                    </span>
                  </div>
                  <h3 className="text-sm font-black text-white">Public Marketplace Profile</h3>
                  <p className="text-xs font-semibold text-[#84CC16] line-clamp-1">
                    {editSubjectSpecialization || tutorSpecialization}
                  </p>
                  <p className="text-[11px] text-slate-300 line-clamp-2">{editTagline}</p>
                  <span className="inline-block text-[10px] font-bold text-[#FF5B00] bg-[#FF5B00]/15 px-2 py-0.5 rounded-lg border border-[#FF5B00]/30">
                    {teachingModeLabel}
                  </span>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-700/80 flex items-center justify-between text-[11px] font-black text-[#84CC16]">
                  <span>Edit Subjects, Bio &amp; Rate</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>

              {/* BENTO CARD 2: DEGREES, ACADEMIC HONORS & CERTIFICATIONS */}
              <motion.div
                variants={tileVariants}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => {
                  playSound.tileTap();
                  setActiveSheet('profile-credentials');
                }}
                className="rounded-3xl p-4 bg-[#14203D] border-2 border-[#FF5B00]/45 hover:border-[#FF5B00] shadow-xl cursor-pointer select-none group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-[#FF5B00]/20 border border-[#FF5B00]/50 flex items-center justify-center text-[#FF5B00]">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-black text-orange-200 bg-[#0D1527] px-2.5 py-0.5 rounded-lg border border-[#FF5B00]/40">
                      {editDegrees.length + editCertifications.length} Listed
                    </span>
                  </div>
                  <h3 className="text-sm font-black text-white">
                    Degrees, Academic Honors &amp; Certifications
                  </h3>
                  <p className="text-[11px] text-slate-300 line-clamp-2">
                    {editDegrees[0] || 'Add university degrees, TRCN, and NIMC credentials'}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-700/80 flex items-center justify-between text-[11px] font-black text-[#FF5B00]">
                  <span>Edit Degrees &amp; Licenses</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>

              {/* BENTO CARD 3: EXAM SPECIALIZATIONS & CORE CURRICULUM HIGHLIGHTS */}
              <motion.div
                variants={tileVariants}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => {
                  playSound.tileTap();
                  setActiveSheet('profile-exams');
                }}
                className="rounded-3xl p-4 bg-[#14203D] border-2 border-[#FF5B00]/45 hover:border-[#FF5B00] shadow-xl cursor-pointer select-none group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-[#FF5B00]/20 border border-[#FF5B00]/50 flex items-center justify-center text-[#FF5B00]">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-black text-orange-200 bg-[#0D1527] px-2.5 py-0.5 rounded-lg border border-[#FF5B00]/40">
                      {editExamSpecs.length} Exams · {editHighlights.length} Topics
                    </span>
                  </div>
                  <h3 className="text-sm font-black text-white">
                    Exam Specializations &amp; Core Curriculum Highlights
                  </h3>
                  <p className="text-[11px] text-slate-300 line-clamp-2">
                    {editExamSpecs[0] || 'WAEC, JAMB UTME, Further Maths & Olympiad drills'}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-700/80 flex items-center justify-between text-[11px] font-black text-[#FF5B00]">
                  <span>Edit Specializations</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>

              {/* BENTO CARD 4: WEEKLY TIMETABLE AVAILABILITY */}
              <motion.div
                variants={tileVariants}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => {
                  playSound.tileTap();
                  setActiveSheet('timetable');
                }}
                className="rounded-3xl p-4 bg-[#14203D] border-2 border-[#84CC16]/50 hover:border-[#84CC16] shadow-xl cursor-pointer select-none group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-[#84CC16]/20 border border-[#84CC16]/50 flex items-center justify-center text-[#84CC16]">
                      <Clock className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-black text-[#84CC16] bg-[#0D1527] px-2.5 py-0.5 rounded-lg border border-[#84CC16]/40">
                      {availableSlotsCount} Available
                    </span>
                  </div>
                  <h3 className="text-sm font-black text-white">Weekly Timetable Availability</h3>
                  <p className="text-[11px] text-slate-300 line-clamp-2">
                    {editTimetable
                      .filter(s => s.isAvailable)
                      .slice(0, 2)
                      .map(s => `${s.day} (${s.period})`)
                      .join(' · ') || 'No active slots selected'}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-700/80 flex items-center justify-between text-[11px] font-black text-[#84CC16]">
                  <span>Click slot to toggle availability</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            </div>

            {/* Primary Save & Publish Action */}
            <motion.button
              variants={tileVariants}
              type="button"
              onClick={() => commitProfileUpdate(false)}
              className="w-full py-3.5 px-4 rounded-2xl bg-[#84CC16] hover:bg-[#A3E635] active:scale-[0.98] text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-[#84CC16]/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save &amp; Publish Marketplace Profile</span>
            </motion.button>
          </motion.div>
        )}

        {/* =====================================================================
            TAB 4: MASKED MULTI-THREAD INBOX (Students & Parents)
           ===================================================================== */}
        {activeTab === 'chat' && (
          <div className="flex-1 min-h-0 bg-[#14203D] rounded-3xl border-2 border-[#84CC16]/40 flex flex-col overflow-hidden shadow-2xl">
            {/* Chat Header */}
            <div className="px-4 py-3 bg-[#0D1527] border-b border-slate-800 space-y-2.5 shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-[#FF5B00]/20 border border-[#FF5B00]/50 flex items-center justify-center text-[#FF5B00] shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-white">
                      {activeThreadContact
                        ? `${activeThreadContact.name} (${activeThreadContact.role === 'parent' ? 'Parent' : 'Student'})`
                        : 'Student & Parent Inbox'}
                    </h4>
                    <span className="text-[10px] text-[#84CC16] font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      Live Masked 1-on-1 Channel · {inboxContacts.length} Thread{inboxContacts.length === 1 ? '' : 's'}
                    </span>
                  </div>
                </div>
              </div>

              {inboxContacts.length > 0 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                  {inboxContacts.map(contact => {
                    const isSelected = contact.id === currentChatId;
                    return (
                      <button
                        key={contact.id}
                        type="button"
                        onClick={() => {
                          playSound.tileTap();
                          setActiveTutorChatId(contact.id);
                        }}
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-left shrink-0 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#84CC16] text-slate-950 border-[#A3E635] font-black'
                            : 'bg-[#14203D] text-slate-200 border-slate-700 hover:border-[#84CC16]/60'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 text-[11px] font-bold">
                          <span className="truncate max-w-[120px]">{contact.name}</span>
                          <span
                            className={`text-[9px] uppercase px-1 py-0.5 rounded ${
                              isSelected ? 'bg-slate-950/15 text-slate-950' : 'bg-slate-900 text-[#84CC16]'
                            }`}
                          >
                            {contact.role}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Messages Feed */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3 touch-pan-y bg-[#101C34]/60">
              {currentMessages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-2">
                  <MessageSquare className="w-9 h-9 text-[#84CC16] opacity-75" />
                  <span className="text-xs text-white font-black">No messages in this thread yet</span>
                  <p className="text-[11px] text-slate-300 max-w-xs">
                    When a student or parent messages you from the marketplace or their booking card, their thread appears here in real time.
                  </p>
                </div>
              ) : (
                currentMessages.map(msg => {
                  const isTutor = msg.sender === 'tutor';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isTutor ? 'items-end' : 'items-start'}`}
                    >
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mb-1 px-1">
                        <span className="font-bold text-slate-200">
                          {isTutor
                            ? 'You'
                            : `${msg.senderName || activeThreadContact?.name || 'Learner'} · ${
                                msg.sender === 'parent' ? 'Parent' : 'Student'
                              }`}
                        </span>
                        <span className="tabular-nums">· {msg.timestamp}</span>
                      </div>
                      <div
                        className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs shadow-md break-words ${
                          isTutor
                            ? 'bg-[#FF5B00] text-white rounded-br-sm font-medium'
                            : 'bg-[#14203D] text-slate-100 rounded-bl-sm border border-[#84CC16]/40'
                        }`}
                      >
                        <p className="leading-relaxed">{msg.text}</p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Pinned Input Bar */}
            <form
              onSubmit={handleSendMessage}
              className="p-3 bg-[#0D1527] border-t border-slate-800 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                disabled={!activeThreadContact}
                placeholder={
                  activeThreadContact
                    ? `Reply to ${activeThreadContact.name}...`
                    : 'Select a student or parent thread above...'
                }
                className="flex-1 min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] disabled:opacity-50 rounded-2xl px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || !activeThreadContact}
                className="min-h-[44px] min-w-[44px] p-3 rounded-2xl bg-[#84CC16] hover:bg-[#A3E635] disabled:opacity-40 text-slate-950 font-black transition-all cursor-pointer active:scale-95 shrink-0 flex items-center justify-center"
                title="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* =========================================================================
          MATCHING NAVY & LIME BOTTOM NAVIGATION DOCK (Overview · Sessions · Profile · Chat)
         ========================================================================= */}
      <nav className="w-full bg-[#0D1527]/95 backdrop-blur-xl border-t border-slate-800/80 px-2 py-2 flex items-center justify-around shrink-0 z-30 select-none relative shadow-2xl">
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#84CC16_1px,transparent_1px)] [background-size:16px_16px]" />

        {[
          { id: 'overview' as const, label: 'Overview', icon: LayoutDashboard, badge: 0 },
          { id: 'dispatch' as const, label: 'Radar', icon: Radio, badge: 1 },
          { id: 'sessions' as const, label: 'Sessions', icon: Calendar, badge: myBookings.length },
          { id: 'foundation_reset' as const, label: 'Catch-Up', icon: Target, badge: foundationResetPlans.length },
          { id: 'profile' as const, label: 'Profile', icon: UserCog, badge: 0 },
          { id: 'chat' as const, label: 'Chat', icon: MessageSquare, badge: 0 }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playSound.tileTap();
                setActiveTab(tab.id);
              }}
              className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200 cursor-pointer active:scale-95 ${
                isActive ? 'text-[#84CC16] font-bold' : 'text-slate-400 hover:text-slate-200 font-medium'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="tutorActiveTabIndicator"
                  className="absolute -top-2 w-8 h-1 rounded-full bg-[#84CC16] shadow-[0_0_12px_#84CC16]"
                  transition={{ type: 'spring' as const, stiffness: 400, damping: 30 }}
                />
              )}

              <div
                className={`relative p-1.5 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'text-[#84CC16] scale-110 drop-shadow-[0_0_8px_rgba(132,204,22,0.6)]'
                    : 'text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5 stroke-[2.2]" />
                {tab.badge > 0 && (
                  <span className="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#FF5B00] text-white text-[9px] font-black flex items-center justify-center shadow-md">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[11px] tracking-tight mt-0.5 leading-none">{tab.label}</span>
            </button>
          );
        })}

        {/* Sound FX Mute/Unmute Toggle */}
        <button
          type="button"
          onClick={handleToggleMute}
          title={isMuted ? 'Unmute Sound FX' : 'Mute Sound FX'}
          className="p-2 text-slate-400 hover:text-white transition-colors rounded-xl active:scale-90 cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-slate-500" />
          ) : (
            <Volume2 className="w-4 h-4 text-[#84CC16]" />
          )}
        </button>
      </nav>

      {/* =========================================================================
          TAP-TO-OPEN DETAIL SHEETS & MARKETPLACE EDITORS
         ========================================================================= */}
      <AnimatePresence>
        {activeSheet && (
          <div className="fixed inset-0 z-50 flex flex-col justify-end sm:justify-center sm:items-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                playSound.tileTap();
                setActiveSheet(null);
              }}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ y: '100%', opacity: 0.5 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring' as const, damping: 28, stiffness: 320 }}
              className="relative w-full max-w-lg bg-[#101C34] border-2 border-[#84CC16]/50 rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl z-10 max-h-[86vh] overflow-y-auto space-y-4"
            >
              {/* SHEET 1: EARNINGS & PAYOUT + NIGERIAN PAYOUT BANK ACCOUNT */}
              {activeSheet === 'earnings' && (
                <>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-[#FF5B00]/20 border border-[#FF5B00]/50 text-[#FF5B00]">
                        <Wallet className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-white">Earnings &amp; Payout</h3>
                        <span className="text-[11px] text-slate-400">Escrow &amp; Nigerian Bank Settlement</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setActiveSheet(null);
                      }}
                      className="p-1.5 rounded-xl bg-[#14203D] text-slate-300 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#14203D] rounded-2xl p-4 border border-[#84CC16]/40 space-y-1">
                      <span className="text-[11px] text-slate-300 block">
                        Available Net Payout ({TUTOR_NET_PAYOUT_PERCENT}%)
                      </span>
                      <div className="text-xl font-black font-mono tabular-nums text-[#84CC16]">
                        <NairaText amount={availablePayout} />
                      </div>
                      <span className="text-[10px] text-slate-400 block">
                        {availablePayout > 0 ? 'Ready to withdraw' : 'Completed sessions net share'}
                      </span>
                    </div>

                    <div className="bg-[#14203D] rounded-2xl p-4 border border-[#FF5B00]/40 space-y-1">
                      <span className="text-[11px] text-slate-300 block">
                        Net Held in Escrow ({TUTOR_NET_PAYOUT_PERCENT}%)
                      </span>
                      <div className="text-xl font-black font-mono tabular-nums text-[#FF5B00]">
                        <NairaText amount={heldInEscrow} />
                      </div>
                      <span className="text-[10px] text-slate-400 block">
                        {confirmedCount} active · {pendingCount} pending
                      </span>
                    </div>
                  </div>

                  {/* Transparent 80/20 Settlement Summary */}
                  <div className="bg-[#0D1527] rounded-2xl p-3.5 border border-slate-800 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">Settlement Breakdown</span>
                      <span className="text-[11px] font-mono tabular-nums text-slate-400">
                        {TUTOR_NET_PAYOUT_PERCENT}% Tutor · {TUTOR_PLATFORM_COMMISSION_PERCENT}% System Fee
                      </span>
                    </div>
                    <div className="space-y-1.5 pt-1 border-t border-slate-800/80 font-mono tabular-nums text-[11px]">
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="font-sans">Gross Booking Volume (Completed + Escrow)</span>
                        <span className="font-bold text-white">
                          <NairaText amount={grossCompletedVolume + grossEscrowVolume} />
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="font-sans">
                          System Service Fee ({TUTOR_PLATFORM_COMMISSION_PERCENT}% deducted)
                        </span>
                        <span className="font-bold text-amber-300">
                          -<NairaText amount={systemFeeCompleted + systemFeeEscrow} />
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-slate-200 pt-1 border-t border-slate-800/60">
                        <span className="font-sans font-bold text-white">
                          Your Net Earnings ({TUTOR_NET_PAYOUT_PERCENT}%)
                        </span>
                        <span className="font-black text-[#84CC16]">
                          <NairaText amount={availablePayout + heldInEscrow} />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Nigerian Payout Bank Account */}
                  <div className="bg-[#14203D] rounded-2xl p-4 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black text-white flex items-center gap-2">
                        <Building className="w-4 h-4 text-[#84CC16]" />
                        <span>Nigerian Payout Bank Account</span>
                      </h4>
                      <button
                        type="button"
                        onClick={() => {
                          playSound.tileTap();
                          setActiveSheet(null);
                          setIsVerificationModalOpen(true);
                        }}
                        className="text-[11px] text-[#84CC16] hover:underline font-bold cursor-pointer"
                      >
                        {tutorVerification ? 'Edit Details' : 'Verify Details'}
                      </button>
                    </div>

                    {tutorVerification ? (
                      <div className="bg-[#0D1527] p-3 rounded-xl border border-slate-800 space-y-1.5 text-xs">
                        <div className="flex justify-between text-slate-300">
                          <span>NIN Identity:</span>
                          <span className="font-mono text-[#84CC16] font-bold flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            {tutorVerification.nin.slice(0, 3)}****{tutorVerification.nin.slice(-2)} (NIMC Verified)
                          </span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Bank:</span>
                          <span className="font-bold text-white">{tutorVerification.bankName}</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Account Number:</span>
                          <span className="font-mono text-white">{tutorVerification.accountNumber}</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Account Name:</span>
                          <span className="text-[#84CC16] font-bold">{tutorVerification.accountName}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-[#0D1527] p-4 rounded-xl border border-[#FF5B00]/40 text-center space-y-2">
                        <AlertCircle className="w-6 h-6 text-[#FF5B00] mx-auto" />
                        <p className="text-xs text-white font-bold">
                          No verified Nigerian payout bank account connected yet.
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Add your National Identification Number (NIN) and commercial bank account to receive automated session payouts.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            playSound.tileTap();
                            setActiveSheet(null);
                            setIsVerificationModalOpen(true);
                          }}
                          className="px-3.5 py-2 rounded-xl bg-[#FF5B00] hover:bg-[#e05000] text-white text-xs font-black transition-colors cursor-pointer"
                        >
                          Verify NIN &amp; Bank Details
                        </button>
                      </div>
                    )}

                    {payoutStatusMessage && (
                      <div className="p-2.5 rounded-xl bg-[#0D1527] border border-[#84CC16]/50 text-[#84CC16] text-xs font-semibold">
                        {payoutStatusMessage}
                      </div>
                    )}

                    {availablePayout > 0 && (
                      <button
                        type="button"
                        onClick={handleRequestPayout}
                        className="w-full py-2.5 px-4 bg-[#84CC16] hover:bg-[#A3E635] text-slate-950 text-xs font-black rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                        <span>
                          Request Payout (<NairaText amount={availablePayout} />)
                        </span>
                      </button>
                    )}
                  </div>
                </>
              )}

              {/* SHEET 2: PUBLIC MARKETPLACE PROFILE CORE EDITOR */}
              {activeSheet === 'profile-core' && (
                <form onSubmit={handleSaveProfile} className="space-y-3.5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-[#84CC16]/20 border border-[#84CC16]/50 text-[#84CC16]">
                        <UserCog className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-white">Public Marketplace Profile</h3>
                        <span className="text-[11px] text-slate-400">
                          Customize how students and parents discover you
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setActiveSheet(null);
                      }}
                      className="p-1.5 rounded-xl bg-[#14203D] text-slate-300 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <SubjectMultiSelector
                    selectedSubjects={editProficientSubjects}
                    onChange={(nextSubjects) => {
                      setEditProficientSubjects(nextSubjects);
                      setEditSubjectSpecialization(formatSubjectSpecialization(nextSubjects));
                      if (nextSubjects.length > 0) setEditSubjectsError(null);
                    }}
                    label="Teaching Subjects"
                    helperText="Select all subjects you teach or add custom subjects below. This updates your public listing immediately."
                    error={editSubjectsError}
                    accentColor="lime"
                    compact
                  />

                  <div>
                    <label className="text-[11px] font-bold text-slate-200 block mb-1">
                      Subject Specialization Headline (Displays under your name)
                    </label>
                    <input
                      type="text"
                      value={editSubjectSpecialization}
                      onChange={e => setEditSubjectSpecialization(e.target.value)}
                      placeholder="e.g. English Language, French and CRS"
                      className="w-full min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white placeholder-slate-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-200 block mb-1">
                      Profile Tagline
                    </label>
                    <input
                      type="text"
                      value={editTagline}
                      onChange={e => setEditTagline(e.target.value)}
                      placeholder="e.g. WAEC & JAMB English Language, French and CRS Specialist"
                      className="w-full min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white placeholder-slate-400 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-200 block mb-1">
                        Hourly Rate (<NairaSign />)
                      </label>
                      <input
                        type="number"
                        value={editHourlyRate}
                        onChange={e => setEditHourlyRate(Number(e.target.value))}
                        className="w-full min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white font-mono tabular-nums focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-200 block mb-1">
                        Highest Education
                      </label>
                      <select
                        value={editHighestEducation}
                        onChange={e => {
                          const nextEd = e.target.value as NigerianHighestEducation;
                          setEditHighestEducation(nextEd);
                          if (nextEd === 'Other') {
                            if (
                              NIGERIAN_HIGHER_EDUCATION_OPTIONS.some(
                                opt => opt.value.toLowerCase() === editQualification.trim().toLowerCase()
                              )
                            ) {
                              setEditQualification('');
                            }
                          } else {
                            setEditQualification(nextEd);
                          }
                        }}
                        className="w-full min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                      >
                        {NIGERIAN_HIGHER_EDUCATION_OPTIONS.map(opt => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Live 80/20 Rate Split Preview */}
                  {(() => {
                    const liveSplit = calculateTutorBookingSplit(Number(editHourlyRate) || 0);
                    return (
                      <div className="p-3 rounded-xl bg-[#0D1527] border border-[#84CC16]/30 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
                        <span className="font-sans text-slate-300">
                          Quoted Rate: <strong className="font-mono text-white"><NairaText amount={liveSplit.grossAmountNaira} />/hr</strong>
                        </span>
                        <span className="text-amber-300">
                          -{liveSplit.commissionRatePercent}% System Fee (<NairaText amount={liveSplit.platformFeeNaira} />)
                        </span>
                        <span className="text-[#84CC16] font-black">
                          Your Net ({TUTOR_NET_PAYOUT_PERCENT}%): <NairaText amount={liveSplit.tutorNetNaira} />/hr
                        </span>
                      </div>
                    );
                  })()}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-200 block mb-1">
                        {editHighestEducation === 'Other'
                          ? 'Custom Qualification Title *'
                          : 'Academic Qualification Title'}
                      </label>
                      <input
                        type="text"
                        required={editHighestEducation === 'Other'}
                        value={editQualification}
                        onChange={e => setEditQualification(e.target.value)}
                        placeholder={
                          editHighestEducation === 'Other'
                            ? 'Enter custom title (e.g. PGD, B.Agric., LL.B.)'
                            : 'e.g. B.A. or B.Ed. (First Class Honours)'
                        }
                        className="w-full min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white placeholder-slate-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-200 block mb-1">
                        Institution Attended
                      </label>
                      <input
                        type="text"
                        value={editInstitution}
                        onChange={e => setEditInstitution(e.target.value)}
                        placeholder="e.g. University of Benin"
                        className="w-full min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white placeholder-slate-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-200 block mb-1">
                      Course of Study / Major
                    </label>
                    <input
                      type="text"
                      value={editCourseOfStudy}
                      onChange={e => setEditCourseOfStudy(e.target.value)}
                      placeholder="e.g. French Language / Mathematics"
                      className="w-full min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white placeholder-slate-400 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-200 block mb-1">City</label>
                      <input
                        type="text"
                        value={editCity}
                        onChange={e => setEditCity(e.target.value)}
                        className="w-full min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-200 block mb-1">State</label>
                      <input
                        type="text"
                        value={editState}
                        onChange={e => setEditState(e.target.value)}
                        className="w-full min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Private House No., Street Name & Nearest Landmark */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-200 block mb-1">
                        House / Flat No.
                      </label>
                      <input
                        type="text"
                        value={editHouseNumber}
                        onChange={e => setEditHouseNumber(e.target.value)}
                        placeholder="e.g. No. 14"
                        className="w-full min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white placeholder-slate-400 focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[11px] font-bold text-slate-200 block mb-1">
                        Street Name (Kept Private from Marketplace)
                      </label>
                      <input
                        type="text"
                        value={editStreetName}
                        onChange={e => setEditStreetName(e.target.value)}
                        placeholder="e.g. Boundary Road, GRA"
                        className="w-full min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white placeholder-slate-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-200 block mb-1">
                      Closest Landmark / Bus Stop
                    </label>
                    <input
                      type="text"
                      value={editLandmark}
                      onChange={e => setEditLandmark(e.target.value)}
                      placeholder="e.g. Opposite High Court Gate"
                      className="w-full min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white placeholder-slate-400 focus:outline-none"
                    />
                  </div>

                  {/* Benin City Micro-Zone & Nationwide Community/Urban Tier */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-bold text-slate-200">
                        {(!editState.trim() || /edo/i.test(editState)) && /benin/i.test(editCity || 'Benin City')
                          ? 'Home Micro-Zone & Corridor (Benin City Matching)'
                          : 'Nationwide Zone & Community / Urban Tier'}
                      </label>
                      <span className="text-[10px] text-[#84CC16] font-semibold">
                        {autoMatchedZoneInfo?.zoneTier === 'COMMUNITY_ZONE'
                          ? 'Developing Community Tier'
                          : 'Urban Metro Tier'}
                      </span>
                    </div>
                    {(!editState.trim() || /edo/i.test(editState)) && /benin/i.test(editCity || 'Benin City') ? (
                      <select
                        value={getBeninZoneById(editZoneId) ? editZoneId : 'ring_road_kings_square'}
                        onChange={e => {
                          setEditZoneId(e.target.value);
                          setEditZoneManualOverride(true);
                        }}
                        className="w-full min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                      >
                        {BENIN_ZONES_CONFIG.corridor_groups.map(corridor => {
                          const zonesInCorridor = getAllBeninZones().filter(z => z.corridor === corridor);
                          return (
                            <optgroup key={corridor} label={corridor}>
                              {zonesInCorridor.map(z => (
                                <option key={z.id} value={z.id}>
                                  {z.name} ({z.zone_tier === 'COMMUNITY_ZONE' ? 'Community' : 'Urban'})
                                </option>
                              ))}
                            </optgroup>
                          );
                        })}
                      </select>
                    ) : (
                      <div className="w-full min-h-[44px] bg-[#0D1527] border border-slate-700 rounded-xl py-2.5 px-3 text-xs text-slate-200 flex items-center justify-between gap-2">
                        <span className="font-semibold truncate">
                          {autoMatchedZoneInfo?.zoneName || `${editCity || 'City'}, ${editState || 'Nigeria'}`}
                        </span>
                        <span className="text-[10px] font-mono text-[#84CC16] shrink-0">
                          {autoMatchedZoneInfo?.corridor || 'National Tier'}
                        </span>
                      </div>
                    )}
                    {autoMatchedZoneInfo && !editZoneManualOverride && (
                      <div className="mt-1.5 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-2 text-[11px] text-emerald-300">
                        <span className="flex items-center gap-1.5 font-medium">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          Classified: <strong>{autoMatchedZoneInfo.zoneName}</strong> ·{' '}
                          {autoMatchedZoneInfo.zoneTier === 'COMMUNITY_ZONE' ? 'Developing Community' : 'Urban Metro'}
                        </span>
                        <span className="text-[10px] text-emerald-400 font-mono">Auto-assigned</span>
                      </div>
                    )}
                    {editZoneManualOverride && (
                      <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-400">
                        <span>Manual corridor override active</span>
                        <button
                          type="button"
                          onClick={() => {
                            setEditZoneManualOverride(false);
                            const match = matchBeninZoneByLandmark({
                              houseNumber: editHouseNumber,
                              streetName: editStreetName,
                              address: editAddress,
                              landmark: editLandmark,
                              city: editCity,
                              state: editState
                            });
                            if (match) {
                              setEditZoneId(match.zoneId);
                              setAutoMatchedZoneInfo({
                                zoneId: match.zoneId,
                                zoneName: match.zoneName,
                                corridor: match.corridor,
                                zoneTier: match.zoneTier,
                                isBeninMicroZone: true
                              });
                            }
                          }}
                          className="text-[#84CC16] hover:underline font-medium cursor-pointer"
                        >
                          Auto-match from landmark
                        </button>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-200 block mb-1">
                      Detailed Biography &amp; Methodology
                    </label>
                    <textarea
                      rows={3}
                      value={editBio}
                      onChange={e => setEditBio(e.target.value)}
                      placeholder="Share your pedagogy, past results, university background, and coaching style..."
                      className="w-full bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white placeholder-slate-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-200 block mb-1.5">
                      Lesson Mode Offered
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'both', label: 'Online & In-Person' },
                        { id: 'online', label: 'Online Only' },
                        { id: 'physical', label: 'In-Person Only' }
                      ].map(m => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            playSound.tileTap();
                            setEditTeachingMode(m.id as any);
                          }}
                          className={`min-h-[44px] py-2 px-2 rounded-xl text-[11px] font-black transition-all cursor-pointer border-2 ${
                            editTeachingMode === m.id
                              ? 'bg-[#84CC16] border-[#A3E635] text-slate-950'
                              : 'bg-[#14203D] border-slate-700 text-slate-300 hover:text-white'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="min-h-[44px] w-full py-3 rounded-2xl bg-[#FF5B00] hover:bg-[#e05000] text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-[#FF5B00]/25 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save &amp; Publish Marketplace Profile</span>
                  </button>
                </form>
              )}

              {/* SHEET 3: DEGREES, ACADEMIC HONORS & CERTIFICATIONS */}
              {activeSheet === 'profile-credentials' && (
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-[#FF5B00]/20 border border-[#FF5B00]/50 text-[#FF5B00]">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-white">
                          Degrees, Academic Honors &amp; Certifications
                        </h3>
                        <span className="text-[11px] text-slate-400">Verified Educator Credentials</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setActiveSheet(null);
                      }}
                      className="p-1.5 rounded-xl bg-[#14203D] text-slate-300 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white block">Degrees &amp; Diplomas</label>
                    {editDegrees.map((deg, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={deg}
                          onChange={e => {
                            const updated = [...editDegrees];
                            updated[idx] = e.target.value;
                            setEditDegrees(updated);
                          }}
                          className="flex-1 bg-[#14203D] border border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            playSound.tileTap();
                            setEditDegrees(editDegrees.filter((_, i) => i !== idx));
                          }}
                          className="p-2 text-slate-400 hover:text-[#FF5B00] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setEditDegrees([
                          ...editDegrees,
                          formatPrimaryDegreeSummary({
                            highestEducation: editHighestEducation,
                            qualification: editQualification,
                            courseOfStudy: editCourseOfStudy,
                            institution: editInstitution
                          })
                        ]);
                      }}
                      className="text-xs text-[#84CC16] hover:underline flex items-center gap-1 font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Another Degree</span>
                    </button>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-800">
                    <label className="text-xs font-bold text-white block">
                      Professional Licenses &amp; Certifications
                    </label>
                    {editCertifications.map((cert, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={cert}
                          onChange={e => {
                            const updated = [...editCertifications];
                            updated[idx] = e.target.value;
                            setEditCertifications(updated);
                          }}
                          className="flex-1 bg-[#14203D] border border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            playSound.tileTap();
                            setEditCertifications(editCertifications.filter((_, i) => i !== idx));
                          }}
                          className="p-2 text-slate-400 hover:text-[#FF5B00] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setEditCertifications([...editCertifications, 'TRCN Certified Secondary Educator']);
                      }}
                      className="text-xs text-[#84CC16] hover:underline flex items-center gap-1 font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Certification</span>
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-2xl bg-[#84CC16] hover:bg-[#A3E635] text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-[#84CC16]/25 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save &amp; Publish Marketplace Profile</span>
                  </button>
                </form>
              )}

              {/* SHEET 4: EXAM SPECIALIZATIONS & CORE CURRICULUM HIGHLIGHTS */}
              {activeSheet === 'profile-exams' && (
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-[#FF5B00]/20 border border-[#FF5B00]/50 text-[#FF5B00]">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-white">
                          Exam Specializations &amp; Core Curriculum Highlights
                        </h3>
                        <span className="text-[11px] text-slate-400">Targeted Mastery &amp; Topics</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setActiveSheet(null);
                      }}
                      className="p-1.5 rounded-xl bg-[#14203D] text-slate-300 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white block">Exam Specializations</label>
                    {editExamSpecs.map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={spec}
                          onChange={e => {
                            const updated = [...editExamSpecs];
                            updated[idx] = e.target.value;
                            setEditExamSpecs(updated);
                          }}
                          className="flex-1 bg-[#14203D] border border-slate-700 focus:border-[#FF5B00] rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            playSound.tileTap();
                            setEditExamSpecs(editExamSpecs.filter((_, i) => i !== idx));
                          }}
                          className="p-2 text-slate-400 hover:text-[#FF5B00] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setEditExamSpecs([...editExamSpecs, 'WAEC Mathematics Prep (Target: A1)']);
                      }}
                      className="text-xs text-[#FF5B00] hover:underline flex items-center gap-1 font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Exam Specialization</span>
                    </button>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-800">
                    <label className="text-xs font-bold text-white block">Curriculum Highlights</label>
                    {editHighlights.map((hi, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={hi}
                          onChange={e => {
                            const updated = [...editHighlights];
                            updated[idx] = e.target.value;
                            setEditHighlights(updated);
                          }}
                          className="flex-1 bg-[#14203D] border border-slate-700 focus:border-[#FF5B00] rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            playSound.tileTap();
                            setEditHighlights(editHighlights.filter((_, i) => i !== idx));
                          }}
                          className="p-2 text-slate-400 hover:text-[#FF5B00] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setEditHighlights([...editHighlights, 'Trigonometric Identities & 3D Bearing']);
                      }}
                      className="text-xs text-[#FF5B00] hover:underline flex items-center gap-1 font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Curriculum Highlight</span>
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-2xl bg-[#FF5B00] hover:bg-[#e05000] text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-[#FF5B00]/25 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save &amp; Publish Marketplace Profile</span>
                  </button>
                </form>
              )}

              {/* SHEET 5: WEEKLY TIMETABLE AVAILABILITY */}
              {activeSheet === 'timetable' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-[#84CC16]/20 border border-[#84CC16]/50 text-[#84CC16]">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-white">Weekly Timetable Availability</h3>
                        <span className="text-[11px] text-slate-400">Click slot to toggle availability</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setActiveSheet(null);
                      }}
                      className="p-1.5 rounded-xl bg-[#14203D] text-slate-300 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {editTimetable.map(slot => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => toggleSlotAvailability(slot.id)}
                        className={`p-3 rounded-2xl border-2 flex items-center justify-between text-xs transition-all cursor-pointer active:scale-97 ${
                          slot.isAvailable
                            ? 'bg-[#12241D] border-[#84CC16] text-lime-200'
                            : 'bg-[#14203D] border-slate-800 text-slate-400 opacity-75'
                        }`}
                      >
                        <div className="text-left">
                          <span className="font-black text-white block">{slot.day}</span>
                          <span className="text-[10px]">
                            {slot.time} ({slot.period})
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${
                            slot.isAvailable
                              ? 'bg-[#84CC16] text-slate-950'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {slot.isAvailable ? 'Available' : 'Unavailable'}
                        </span>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => commitProfileUpdate(true)}
                    className="w-full py-3 rounded-2xl bg-[#84CC16] hover:bg-[#A3E635] text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-[#84CC16]/25 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save &amp; Publish Marketplace Profile</span>
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Progressive Tutor Security & Payout Verification Modal */}
      <TutorSecurityVerificationModal
        isOpen={isVerificationModalOpen}
        onClose={() => setIsVerificationModalOpen(false)}
        onSuccess={() => setIsVerificationModalOpen(false)}
      />
    </div>
  );
};
