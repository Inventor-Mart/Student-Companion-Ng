export type UserRole = 'student' | 'parent' | 'tutor' | 'admin' | 'growth_partner' | 'school_admin';

export type NigerianClassLevel =
  | 'Nursery 1'
  | 'Nursery 2'
  | 'KG 1'
  | 'KG 2'
  | 'Primary 1'
  | 'Primary 2'
  | 'Primary 3'
  | 'Primary 4'
  | 'Primary 5'
  | 'Primary 6'
  | 'JSS 1'
  | 'JSS 2'
  | 'JSS 3'
  | 'SS 1'
  | 'SS 2'
  | 'SS 3'
  | 'University Aspirant';

export type AcademicStream = 'Junior' | 'Science' | 'Non-Science';

export type StudentRank = 'Fresher' | 'Scholar' | 'Prefect' | 'Senior Boy' | 'Senior Girl' | 'Senior Prefect';

export type StudentSubscriptionPlan = 'free' | 'basic' | 'standard' | 'elite';
export type StudentSubscriptionTier = StudentSubscriptionPlan | 'premium' | 'termly' | 'annual';

export interface StudentAddOnEntitlements {
  aiCoachUnlocked?: boolean;
  termlyCompetitionUnlocked?: boolean;
  termlyDrillAllSubjects?: boolean;
  termlyDrillSingleSubjects?: string[];
  dailyGameAttempts?: { date: string; attempts: Record<string, number> };
}

export interface DailyExplorationState {
  date: string; // YYYY-MM-DD
  featuresUsed: string[]; // e.g. ['cbt', 'games', 'syllabus', 'formulas', 'ai-coach', 'tutors', 'competitions', 'community', 'exam-prep', 'uniform']
  featureCounts: Record<string, number>;
  dailyXpEarned?: number;
}

export type AppFeatureId =
  | 'cbt'
  | 'aspirant-cbt'
  | 'aspirant-past-questions'
  | 'syllabus'
  | 'formulas'
  | 'ai-coach'
  | 'tutors'
  | 'games'
  | 'competitions'
  | 'community'
  | 'exam-prep'
  | 'uniform'
  | 'foundation-reset'
  | 'general';

export interface AwardXPOptions {
  feature?: AppFeatureId;
  baseXP: number;
  difficulty?: 'easy' | 'medium' | 'hard';
  questionCount?: number;
  scorePercentage?: number;
  paidAmountNgn?: number;
  reason?: string;
}

export interface AwardXPResult {
  totalXPAwarded: number;
  baseXP: number;
  difficultyMultiplier: number;
  volumeMultiplier: number;
  repeatFactor: number;
  explorerMultiplier: number;
  masteryBonus: number;
  paidMilestoneBonus: number;
  rankScalingFactor?: number;
  cappedByDailyLimit?: boolean;
  dailyXpEarned?: number;
  dailyXpCap?: number;
  rankPromotionBlockedByGates?: boolean;
  newDailyCount: number;
  uniqueFeaturesCount: number;
  reason: string;
}

export interface VerifiedLessonReadLog {
  noteId: string;
  topicTitle: string;
  subject: string;
  classLevel: NigerianClassLevel;
  term: string;
  weekNumber: number;
  activeSeconds: number;
  targetSeconds: number;
  checkpointScore: number;
  checkpointTotal: number;
  xpAwarded: number;
  completedAt: string;
}

export interface ExamPassRecord {
  isUnlocked: boolean;
  unlockedAt: string;
  expiresAt: string;
  paymentMethod: 'escrow_wallet' | 'direct_paystack';
  paymentReference?: string;
  amountNaira: number;
  passType: 'bece_termly' | 'senior_exam_monthly';
}

export interface StudentProfile {
  id: string;
  name: string;
  school: string;
  classLevel: NigerianClassLevel;
  stream: AcademicStream;
  xp: number;
  rank: StudentRank;
  streakDays: number;
  lastStudyDate: string;
  uniformVerified: boolean;
  uniformPhotoUrl: string | null;
  downloadedSubjectIds: string[];
  completedQuizIds: string[];
  completedReadNoteIds?: string[];
  verifiedReadingLogs?: VerifiedLessonReadLog[];
  schoolCode?: string;
  isSubscribed?: boolean;
  subscriptionPlan?: StudentSubscriptionPlan;
  subscriptionTier?: StudentSubscriptionTier;
  subscribedUntil?: string;
  termExpiresAt?: string;
  lastSubscribedAt?: string;
  lastPaymentReference?: string;
  addOns?: StudentAddOnEntitlements;
  becePass?: ExamPassRecord;
  seniorExamPass?: ExamPassRecord;
  studentLinkCode?: string;
  dailyExploration?: DailyExplorationState;
  referredByCode?: string;
  referredPartnerId?: string;
  referredPartnerName?: string;
  referralAttributedAt?: string;
  aspirantRewardStatus?: 'not_eligible' | 'eligible' | 'claimed_cash_500' | 'claimed_data_2gb';
  aspirantFirstPaidAt?: string;
  trialStartedAt?: string;
  trialExpiresAt?: string;
  isGuestTrial?: boolean;
  lockedClassLevel?: NigerianClassLevel;
  phone?: string;
  houseNumber?: string;
  streetName?: string;
  address?: string;
  landmark?: string;
  city?: string;
  state?: string;
  zoneId?: string;
  zoneName?: string;
  corridor?: string;
  zoneTier?: ZoneTier;
  lat?: number;
  lng?: number;
  locationSource?: 'manual' | 'auto_allocated' | 'gps' | 'user_confirmed' | 'user_signup';
  locationConfirmedAt?: string;
}

export type StudentBand = 'primary_nursery' | 'secondary' | 'aspirant';

export interface GuestTrialSession {
  guestId: string;
  role: 'student' | 'parent';
  parentWorkspaceMode?: 'discovery' | 'primary_nursery' | 'foundation_reset';
  studentBand?: StudentBand;
  lockedClassLevel?: NigerianClassLevel;
  isClassLocked: boolean;
  trialStartedAt: string;
  trialExpiresAt: string;
  isClaimed: boolean;
  claimedUserId?: string;
}

export interface CurriculumTopic {
  id: string;
  classLevel: NigerianClassLevel;
  stream: AcademicStream;
  subject: string;
  term: '1st Term' | '2nd Term' | '3rd Term';
  weekNumber: number;
  topicTitle: string;
  subtopics: string[];
  readingTimeMinutes: number;
  summary: string;
  contentMarkdown: string;
  keyTakeaways: string[];
  associatedQuizId: string;
  isDownloaded?: boolean;
  attachmentName?: string;
  attachmentDataUrl?: string;
  isAdminOverride?: boolean;
  updatedAt?: string;
}

export type AdminLessonNoteStream = AcademicStream | 'All';

export interface AdminLessonNote {
  id: string;
  classLevel: Exclude<NigerianClassLevel, 'University Aspirant'>;
  stream: AdminLessonNoteStream;
  subject: string;
  term: '1st Term' | '2nd Term' | '3rd Term';
  weekNumber: number;
  topicTitle: string;
  subtopics: string[];
  readingTimeMinutes: number;
  summary: string;
  contentMarkdown: string;
  keyTakeaways: string[];
  associatedQuizId: string;
  uploadMode: 'markdown' | 'structured';
  attachmentName?: string;
  attachmentDataUrl?: string;
  uploadedBy: string;
  createdAt: string;
  updatedAt: string;
}

export type ExamType = 'JAMB_UTME' | 'WAEC' | 'NECO' | 'BECE' | 'TERM_MOCK';

export interface CBTQuestion {
  id: number;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  topicRef?: string;
  passage?: string;
}

export interface CBTExam {
  id: string;
  examType: ExamType;
  title: string;
  subject: string;
  classLevel?: NigerianClassLevel;
  durationMinutes: number;
  year?: number;
  xpReward: number;
  questions: CBTQuestion[];
}

export interface CBTExamResult {
  id: string;
  examId: string;
  examTitle: string;
  subject: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  timeSpentSeconds: number;
  xpAwarded: number;
  date: string;
  answers: Record<number, number>;
}

export interface TimetableSlot {
  id: string;
  day: string;
  time: string;
  period: 'Morning' | 'Afternoon' | 'Evening';
  isAvailable: boolean;
}

export interface TutorTestimonial {
  id: string;
  studentName: string;
  school: string;
  gradeOutcome: string;
  comment: string;
  date: string;
  rating: number;
}

export type ZoneTier = 'COMMUNITY_ZONE' | 'STANDARD_URBAN';

export interface KGPrimaryChild {
  id: string;
  parentId: string;
  name: string;
  classLevel: string; // 'Nursery 1' .. 'Primary 6'
  age?: number;
  school?: string;
  focusSubjects: string[];
  regularTutorId?: string;
  regularTutorName?: string;
  zoneTier?: ZoneTier;
  zoneId?: string;
  zoneName?: string;
  corridor?: string;
  city?: string;
  state?: string;
  landmark?: string;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface SimpleLMSEntry {
  id: string;
  parentId: string;
  childId: string;
  childName: string;
  tutorId: string;
  tutorName: string;
  bookingId?: string;
  podId?: string;
  sessionDate: string;
  topicCovered: string;
  engagementRating: number; // 1-5
  homeworkNote?: string;
  isHomeworkCompleted?: boolean;
  parentFeedback?: string;
  createdAt: string;
}

export type StudyPodGradeBand = 'KG_P2' | 'P3_P6' | 'JSS' | 'SS1' | 'SENIOR';
export type StudyPodHostType = 'TUTOR_HUB' | 'HOST_PARENT' | 'ONLINE_POD';
export type StudyPodStatus =
  | 'OPEN'
  | 'CONFIRMED'
  | 'FALLBACK_OFFERED'
  | 'COMPLETED'
  | 'CANCELLED_REFUNDED';

export interface PodSeat {
  seatId: string;
  podId: string;
  parentId: string;
  parentName: string;
  parentPhone?: string;
  childId: string;
  childName: string;
  amountPaidNaira: number;
  checkInPin: string;
  isCheckedIn: boolean;
  checkedInAt?: string;
  escrowStatus: 'held_in_escrow' | 'released' | 'refunded';
  joinedAt: string;
}

export interface StudyPod {
  podId: string;
  tutorId: string;
  tutorName: string;
  tutorAvatarUrl?: string;
  zoneId: string;
  zoneTier: ZoneTier;
  gradeBand: StudyPodGradeBand;
  subject: string;
  hostType: StudyPodHostType;
  hostParentId?: string;
  hostParentName?: string;
  hostAddress?: string;
  rateCardId: string;
  pricePerStudent: number;
  maxSeats: number;
  seatsFilled: number;
  seats?: PodSeat[];
  startTimeIso: string;
  endTimeIso: string;
  status: StudyPodStatus;
  commissionRatePercent: number;
  hostCreditNaira: number;
  hostCreditClaimed?: boolean;
  createdAt: string;
}

export interface TutorDispatchRequest {
  id: string;
  parentId: string;
  parentName: string;
  parentPhone: string;
  childId: string;
  childName: string;
  classLevel: string;
  subject: string;
  serviceFormat: string;
  zoneTier: ZoneTier;
  zoneId: string;
  maskedLandmark: string;
  genderPreference: 'female_only' | 'any';
  ninVerifiedOnly: boolean;
  isRebookRegular: boolean;
  targetTutorId?: string;
  estimatedDistanceKm: number;
  tuitionGrossNaira: number;
  transportFeeNaira: number;
  commissionRatePercent: number;
  platformFeeNaira: number;
  tutorNetNaira: number;
  waveNumber: number;
  candidateTutorIds: string[];
  matchedTutorId?: string;
  matchedTutorName?: string;
  matchedTutorAvatarUrl?: string;
  bookingId?: string;
  homeCheckInPin: string;
  homeCheckInPinHash?: string;
  status: 'searching' | 'matched' | 'expired' | 'cancelled';
  expiresAt: string;
  createdAt: string;
}

export interface Tutor {
  id: string;
  name: string;
  tagline: string;
  subjects: string[];
  rating: number;
  reviewCount: number;
  hourlyRateNaira: number;
  location: string;
  state: string;
  isNinVerified: boolean;
  education: string;
  avatarUrl?: string;
  bio: string;
  availableDays: string[];
  lat: number;
  lng: number;
  // Enhanced profile credentials and availability
  experienceYears?: number;
  degrees?: string[];
  certifications?: string[];
  examSpecializations?: string[];
  curriculumHighlights?: string[];
  totalLessonsDelivered?: number;
  completionRate?: number;
  timetable?: TimetableSlot[];
  testimonials?: TutorTestimonial[];
  // Micro-Zone and Dispatch extensions
  gender?: 'Male' | 'Female' | 'Other';
  zoneId?: string;
  zoneTier?: ZoneTier;
  zoneName?: string;
  corridor?: string;
  address?: string;
  landmark?: string;
  supportsKGPrimary?: boolean;
  supportsStudyPods?: boolean;
  availableForDispatch?: boolean;
  reliabilityStrikes?: number;
  foundationResetApproved?: boolean;
  foundationSubjects?: FoundationSubject[];
  foundationLevels?: FoundationCoachCategory[];
}

export type BookingType = 'online' | 'physical';
export type BookingStatus =
  | 'pending_payment'
  | 'pending_parent'
  | 'pending_tutor'
  | 'confirmed'
  | 'completed'
  | 'cancelled';

export interface TutorBooking {
  id: string;
  tutorId: string;
  tutorName: string;
  tutorPhoto?: string;
  studentId: string;
  studentName: string;
  subject: string;
  topic: string;
  bookingType: BookingType;
  date: string;
  timeSlot: string;
  scheduledStartIso?: string;
  scheduledEndIso?: string;
  status: BookingStatus;
  amountNaira: number;
  commissionRatePercent?: number;
  platformFeeNaira?: number;
  tutorNetNaira?: number;
  isParentApproved: boolean;
  parentApprovalDate?: string;
  isTutorApproved: boolean;
  tutorApprovalDate?: string;
  tutorRejectionReason?: string;
  paymentReference?: string;
  paymentGateway?: 'paystack_live' | 'parent_escrow_wallet' | 'tutor_credit';
  escrowStatus?: 'unpaid' | 'held_in_escrow' | 'released' | 'refunded';
  createdAt: string;
  // Micro-Zone, Study Pod, and Escrow Auto-Release extensions
  zoneTier?: ZoneTier;
  zoneId?: string;
  rateCardId?: string;
  transportFeeNaira?: number;
  serviceFormat?: string;
  studyPodId?: string;
  podSeatsFilled?: number;
  checkInVerifiedAt?: string;
  onlineAttendancePercent?: number;
  autoReleaseAt?: string;
  homeCheckInPin?: string;
  parentId?: string;
  durationMin?: number;
  disputeStatus?: 'none' | 'reported' | 'investigating' | 'resolved';
  cancellationPolicyOutcome?: string;
}

export interface WalletTransaction {
  id: string;
  type: 'credit' | 'debit';
  amountNaira: number;
  description: string;
  timestamp?: string;
  date?: string;
  status?: 'successful' | 'pending';
  reference?: string;
}

export interface ParentWallet {
  balanceNaira: number;
  pin: string;
  transactions: WalletTransaction[];
}

export interface SchoolLeaderboardEntry {
  rank: number;
  schoolName: string;
  state: string;
  totalPoints: number;
  studentCount: number;
  averageAccuracy: number;
}

export interface StudentLeaderboardEntry {
  rank: number;
  name: string;
  school: string;
  classLevel: string;
  xp: number;
  streak: number;
  isCurrentUser?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'student' | 'parent' | 'tutor';
  senderId?: string;
  senderName?: string;
  text: string;
  timestamp: string;
  createdAtMs?: number;
}

export interface ChatThreadSummary {
  chatId: string;
  participantIds: string[];
  participantNames: Record<string, string>;
  participantRoles: Record<string, 'student' | 'parent' | 'tutor'>;
  tutorId: string;
  tutorName: string;
  learnerId: string;
  learnerName: string;
  learnerRole: 'student' | 'parent';
  lastMessageText: string;
  lastMessageAt: string;
  lastSenderRole?: 'student' | 'parent' | 'tutor';
  updatedAtMs: number;
}

export interface VerifiedAddress {
  houseNumber?: string;
  streetName?: string;
  street: string;
  lga: string;
  city?: string;
  state: string;
  landmark: string;
  phone: string;
  parentPhone?: string;
  zoneId?: string;
  zoneName?: string;
  corridor?: string;
  zoneTier?: ZoneTier;
  lat?: number;
  lng?: number;
  locationSource?: 'manual' | 'auto_allocated' | 'gps' | 'user_confirmed' | 'user_signup';
  locationConfirmedAt?: string;
  verifiedAt?: string;
}

export interface TutorVerificationDetails {
  nin: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
  isVerified: boolean;
}

export interface TutorGuarantor {
  name: string;
  phone: string;
  relationship: string;
}

export interface TutorDigitalReadiness {
  hasDevice: boolean;
  hasInternet: boolean;
  comfortableWithTools: boolean;
}

export type NigerianHighestEducation =
  | 'NCE'
  | 'OND'
  | 'HND'
  | 'B.A.'
  | 'B.Sc.'
  | 'B.Ed.'
  | 'B.Eng.'
  | 'B.Tech.'
  | 'PGDE'
  | 'M.A.'
  | 'M.Ed.'
  | 'M.Sc.'
  | 'Ph.D.'
  | 'Other';

export interface RegisteredTutorData {
  subjectSpecialization: string;
  qualification: string;
  hourlyRate: number;
  teachingMode: 'both' | 'online' | 'physical';
  verification?: TutorVerificationDetails;
  phone?: string;
  gender?: 'Male' | 'Female' | 'Prefer not to say';
  highestEducation?: NigerianHighestEducation;
  institution?: string;
  courseOfStudy?: string;
  experienceYearsRange?: '0-1 years' | '1-3 years' | '3-5 years' | '5+ years';
  targetClasses?: string[];
  proficientSubjects?: string[];
  bio?: string;
  tagline?: string;
  city?: string;
  state?: string;
  houseNumber?: string;
  streetName?: string;
  address?: string;
  landmark?: string;
  zoneId?: string;
  zoneName?: string;
  corridor?: string;
  zoneTier?: ZoneTier;
  lat?: number;
  lng?: number;
  locationSource?: 'manual' | 'auto_allocated' | 'gps' | 'user_confirmed' | 'user_signup';
  locationConfirmedAt?: string;
  availableForDispatch?: boolean;
  supportsStudyPods?: boolean;
  supportsKGPrimary?: boolean;
  foundationResetApproved?: boolean;
  foundationSubjects?: FoundationSubject[];
  foundationLevels?: FoundationCoachCategory[];
  nin?: string;
  idDocumentUrl?: string;
  cvResumeUrl?: string;
  guarantors?: TutorGuarantor[];
  digitalReadiness?: TutorDigitalReadiness;
  degrees?: string[];
  certifications?: string[];
  examSpecializations?: string[];
  curriculumHighlights?: string[];
  timetable?: TimetableSlot[];
  onboardingStage?: 1 | 2 | 3;
  manualSubjectOverrideAt?: string;
  manualProfileOverrideAt?: string;
  subjectRepairVersion?: string;
  profileRepairVersion?: string;
}

export type ParentRelationship = 'Father' | 'Mother' | 'Guardian' | 'Sibling' | 'Relative' | 'Other';
export type ParentAcademicGoal =
  | 'WAEC / WASSCE Excellence'
  | 'JAMB UTME 300+ Target'
  | 'Junior BECE Certification'
  | 'Termly Promotion Top 3'
  | '1-on-1 Personalized Tutoring'
  | 'STEM & Math Confidence';
export type ParentNotificationChannel = 'WhatsApp' | 'SMS' | 'Email' | 'In-App Only';

export interface LinkedWard {
  studentId: string;
  studentName: string;
  classLevel: NigerianClassLevel;
  stream?: AcademicStream | string;
  schoolName: string;
  studentLinkCode: string;
  linkedAt: string;
  avatarUrl?: string;
  isPrimary?: boolean;
}

export interface RegisteredParentData {
  phone: string;
  pin: string;
  relationship?: ParentRelationship;
  stateOfResidence?: string;
  cityOrLga?: string;
  academicGoals?: ParentAcademicGoal[];
  notificationPreference?: ParentNotificationChannel;
  allowAutomatedReports?: boolean;
  linkedWards?: LinkedWard[];
  activeWardId?: string;
  address?: VerifiedAddress;
  wardName?: string; // Backward compatibility
  houseNumber?: string;
  streetName?: string;
  landmark?: string;
  zoneTier?: ZoneTier;
  zoneId?: string;
  zoneName?: string;
  corridor?: string;
  lat?: number;
  lng?: number;
  locationSource?: 'manual' | 'auto_allocated' | 'gps' | 'user_confirmed' | 'user_signup';
  locationConfirmedAt?: string;
  homeCheckInPin?: string;
  kgPrimaryChildren?: KGPrimaryChild[];
}

export interface MultiRoleConflictEntry {
  role: UserRole;
  userId: string;
  source: string;
  detail?: string;
}

export interface RegisteredUserProfile {
  id: string;
  role: UserRole;
  fullName: string;
  email: string;
  phone?: string;
  recoveryEmail?: string;
  avatarUrl?: string;
  emailVerified: boolean;
  verifiedAt?: string;
  createdAt: string;
  studentData?: StudentProfile;
  parentData?: RegisteredParentData;
  tutorData?: RegisteredTutorData;
  adminData?: {
    schoolName: string;
    schoolType: string;
    schoolCode?: string;
    designation?: string;
    phone?: string;
    state?: string;
    lga?: string;
    documentUrl?: string;
    verificationStatus?: 'pending_verification' | 'verified';
    verifiedAt?: string;
    directSubscription?: {
      plan: 'monthly' | 'termly';
      amountNaira: number;
      paidAt: string;
      expiresAt: string;
      paystackReference: string;
      status: 'active' | 'expired';
    };
    accreditationQualified?: boolean;
    qualificationReason?: 'paid_students_threshold' | 'direct_subscription' | 'manual_override';
  };
  growthPartnerData?: GrowthPartner;
  isSuperAdmin?: boolean;
  isDeveloper?: boolean;
  accountStatus?: 'active' | 'locked' | 'suspended' | 'deleted';
  lockedUntil?: string;
  lockReason?: string;
  suspensionReason?: string;
  suspendedAt?: string;
  deletedAt?: string;
  deletedBy?: string;
  deletionReason?: string;
  walletFrozen?: boolean;
  walletFrozenReason?: string;
  legalConsent?: LegalConsentRecord;
  directorySource?: 'local' | 'backend' | 'firestore' | 'recovered';
  recoveredFrom?: string;
  lastSyncedAt?: string;
  conflictingRoles?: MultiRoleConflictEntry[];
}

export interface LegalConsentRecord {
  accepted: boolean;
  version: string;
  acceptedAt: string;
  roleAcceptedAs: UserRole;
}

export interface SchoolMaterial {
  id: string;
  schoolCode: string;
  schoolName: string;
  type: 'lesson_note' | 'assignment' | 'project' | 'past_question';
  title: string;
  subject: string;
  classLevel: NigerianClassLevel | 'All Classes';
  term?: 'First Term' | 'Second Term' | 'Third Term';
  week?: string;
  content: string;
  attachmentUrl?: string;
  attachmentName?: string;
  dueDate?: string;
  maxScore?: number;
  examBoard?: 'WAEC' | 'JAMB' | 'NECO' | 'BECE';
  createdAt: string;
  authorName: string;
}

export interface GrowthPartner {
  id: string;
  name: string;
  email: string;
  phone?: string;
  referralCode: string;
  commissionRatePercent: number;
  totalEarningsNaira: number;
  totalPaidOutNaira: number;
  activeReferralsCount: number;
  bankName?: string;
  accountNumber?: string;
  accountName?: string;
  status: 'active' | 'suspended' | 'pending_approval';
  createdAt: string;
}

export interface Referral {
  id: string;
  partnerId: string;
  referredUserId: string;
  referredUserName?: string;
  referralCodeUsed: string;
  status: 'active' | 'churned';
  totalVolumePaidNaira: number;
  totalCommissionEarnedNaira: number;
  lastPaymentDate?: string;
  createdAt: string;
}

export interface PartnerWallet {
  partnerId: string;
  balanceNaira: number;
  lifetimeEarnedNaira: number;
  totalWithdrawnNaira: number;
  updatedAt: string;
}

export interface RevenueShareTransaction {
  id: string;
  partnerId: string;
  studentId: string;
  studentName: string;
  paymentId: string;
  subscriptionPlan: string;
  paymentAmountNaira: number;
  commissionRatePercent: number;
  commissionAmountNaira: number;
  status: 'credited' | 'reversed';
  createdAt: string;
}

export interface SubscriptionPayment {
  id: string;
  studentId: string;
  studentName: string;
  plan: string;
  amountNaira: number;
  originalAmountNaira?: number;
  discountPercent?: number;
  paymentGateway: 'Paystack' | 'Flutterwave' | 'Direct Escrow';
  status: 'successful' | 'pending' | 'failed';
  partnerId?: string | null;
  referralCodeUsed?: string | null;
  partnerCommissionCredited: boolean;
  commissionAmountNaira?: number;
  createdAt: string;
}

export interface AspirantReferralReward {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail?: string;
  referralCodeUsed: string;
  partnerId: string;
  paymentId: string;
  tierPaid: 'basic' | 'elite';
  amountPaidNaira: number;
  rewardType: 'data_2gb' | 'cash_500';
  network?: 'MTN' | 'Airtel' | 'Glo' | '9mobile';
  phoneNumber?: string;
  amountNaira?: number;
  status: 'credited' | 'pending_fulfillment' | 'fulfilled';
  createdAt: string;
  fulfilledAt?: string;
  fulfilledBy?: string;
}

export type ForumAudience = 'student' | 'aspirant' | 'parent';
export type ForumCategory =
  | 'academics'
  | 'competitions'
  | 'general'
  | 'parenting'
  | 'exams'
  | 'aspirant_jamb'
  | 'aspirant_waec_neco'
  | 'aspirant_admissions'
  | 'aspirant_general';

export interface ForumChannel {
  id: string;
  title: string;
  description: string;
  audience: ForumAudience;
  category: ForumCategory;
  tierScope?: 'jss' | 'ss' | 'all';
  iconName: string;
  messageCount: number;
  lastActivityAt: string;
}

export interface ForumMessageReaction {
  thumbsUp: string[]; // array of user IDs
  lightbulb: string[];
  fire: string[];
  clap: string[];
}

export interface ForumMessage {
  id: string;
  channelId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  senderClassLevel?: NigerianClassLevel;
  senderRank?: StudentRank;
  senderSchool?: string;
  text: string;
  reactions: ForumMessageReaction;
  isReported?: boolean;
  replyToId?: string;
  replyToText?: string;
  createdAt: string;
  createdAtMs?: number;
}

export interface ForumReport {
  id: string;
  messageId: string;
  channelId: string;
  reportedUserId: string;
  reportedUserName: string;
  reporterUserId: string;
  messageText: string;
  reason: 'spam' | 'bullying' | 'inappropriate' | 'contact_sharing' | 'other';
  status: 'pending' | 'resolved' | 'dismissed';
  createdAt: string;
}

export type ChampionshipTier = 'junior' | 'senior';

export interface ChampionshipPrize {
  rank: 1 | 2 | 3;
  title: string;
  subtitle: string;
  specification: string;
  valueNaira: number;
  badge: string;
  iconName: string;
}

export interface ChampionshipStageResult {
  day: 1 | 2 | 3;
  subject: 'English Language' | 'Mathematics' | 'General Paper';
  totalQuestions: number;
  timeAllottedSeconds: number;
  score: number; // raw correct count
  scorePercentage: number;
  timeSpentSeconds: number;
  completedAt: string;
}

export interface ChampionshipRegistration {
  id: string;
  studentId: string;
  studentName: string;
  studentSchool: string;
  classLevel: NigerianClassLevel;
  tier?: ChampionshipTier;
  registrationFeeNaira: number;
  status: 'pending_parent' | 'paid' | 'completed';
  currentStage?: 1 | 2 | 3 | 'finished';
  stageResults?: Partial<Record<1 | 2 | 3, ChampionshipStageResult>>;
  cumulativeScore?: number; // total correct out of 140
  cumulativePercentage?: number;
  cumulativeTimeSpentSeconds?: number;
  requestedAt: string;
  paidAt?: string;
  score?: number;
  totalQuestions?: number;
  timeSpentSeconds?: number;
  completedAt?: string;
  rank?: number;
}

// ==========================================
// VIRTUAL CLASSROOM & COLLABORATIVE WHITEBOARD
// ==========================================

export type WhiteboardTool =
  | 'pen'
  | 'highlighter'
  | 'eraser'
  | 'line'
  | 'rect'
  | 'circle'
  | 'triangle'
  | 'stamp'
  | 'text';

export type WhiteboardGridMode =
  | 'graph'
  | 'green-chalk'
  | 'whiteboard'
  | 'dot-grid'
  | 'blueprint'
  | 'ruled'
  | 'blank';

export interface WhiteboardStroke {
  id: string;
  tool: WhiteboardTool;
  color: string;
  width: number;
  points: { x: number; y: number }[];
  stampSymbol?: string;
  text?: string;
  fontSize?: number;
}

export interface BoardStickerNote {
  id: string;
  type: 'text' | 'stamp';
  x: number;
  y: number;
  text: string;
  color: string;
  fontSize: number;
  authorRole: 'student' | 'tutor';
  stampSymbol?: string;
}

export interface ClassroomChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'student' | 'tutor';
  text: string;
  timestamp: string;
  isFormula?: boolean;
}

export interface VirtualClassroomSession {
  bookingId: string;
  tutorId: string;
  tutorName: string;
  tutorPhoto?: string;
  studentId: string;
  studentName: string;
  subject: string;
  topic: string;
  amountNaira: number;
  durationMinutes: number;
  remainingSeconds: number;
  status: 'active' | 'completed' | 'cancelled';
  isTutorMicActive: boolean;
  isStudentMicActive: boolean;
  activeRole: 'student' | 'tutor';
}

export type ClassroomVideoQuality = 'audio-only' | '240p' | '480p';
export type ClassroomLayoutMode = 'pip' | 'split' | 'video-stage';
export type ClassroomConnectionState =
  | 'connecting'
  | 'waiting-for-peer'
  | 'negotiating'
  | 'connected'
  | 'reconnecting'
  | 'offline';

export interface ClassroomPeerState {
  peerId: string;
  userId: string;
  name: string;
  role: 'student' | 'tutor';
  micOn: boolean;
  camOn: boolean;
  quality: ClassroomVideoQuality;
  joinedAt: string;
}

// ==========================================
// PREPARE FOR EXAM (AI DAILY STUDY CALENDAR)
// ==========================================

export interface DiagnosticProfile {
  classLevel: NigerianClassLevel;
  stream: AcademicStream;
  targetExam: 'BECE' | 'WAEC' | 'JAMB_UTME' | 'TERM_MOCK';
  examDate?: string;
  weakSubjects: string[];
  strongSubjects: string[];
  dailyStudyHours: number; // e.g. 1.5, 2.5, 4
  preferredTimeOfDay: 'Morning' | 'Afternoon' | 'Evening';
}

export interface StudyBlock {
  id: string;
  timeSlot: string; // e.g. "04:30 PM - 05:45 PM"
  subject: string;
  topic: string;
  keyObjectives: string[];
  cbtExamId?: string; // links to existing mock exams
  cbtExamTitle?: string;
  drillQuestionCount: number;
  suggestedTutorSubject: string;
  suggestedTutorTopic: string;
  isCompleted?: boolean;
}

export interface StudyDay {
  dayNumber: number; // 1 to 30
  title: string;
  dateLabel: string;
  focusTheme: string;
  blocks: StudyBlock[];
}

export interface StudyCalendar {
  id: string;
  title: string;
  targetExam: string;
  classLevel: NigerianClassLevel;
  generatedAt: string;
  totalDays: number;
  days: StudyDay[];
  strategyTips: string[];
}

export interface ExamPrepState {
  isUnlocked: boolean;
  unlockedAt?: string;
  tutorCreditsNaira: number; // Starts at 4,000 upon unlock
  tutorCreditsRemainingNaira?: number;
  paymentMethod?: 'escrow_wallet' | 'direct_paystack';
  paymentReference?: string;
  diagnosticProfile?: DiagnosticProfile;
  activeCalendar?: StudyCalendar | null;
  completedBlockIds: string[];
  unlockedSubjectExams?: string[]; // Array of subject names unlocked via the ₦1,000 single-subject pass
}

// ==========================================
// UNIVERSITY ASPIRANT HUB & ADMISSION TYPES
// ==========================================

export type AspirantTier = 'free' | 'basic' | 'elite';

export interface AspirantGoal {
  targetExams: ('JAMB_UTME' | 'WAEC' | 'NECO')[];
  examDates: {
    jamb: string;
    waec: string;
    neco: string;
  };
  targetUniversity: string;
  targetCourse: string;
  targetScore: number;
  subjectCombination: [string, string, string, string];
  tier: AspirantTier;
  subscribedUntil?: string;
  targetExamDate?: string;
  jambSubjects?: string[];
}

export interface NationalMockParticipant {
  rank: number;
  studentId: string;
  studentName: string;
  state: string;
  targetUniversity: string;
  targetCourse: string;
  score: number;
  subjectScores: Record<string, number>;
  timeSpentMinutes: number;
  badge?: string;
}

export interface NationalMockTournament {
  id: string;
  title: string;
  seriesName: string;
  examType: 'JAMB_UTME' | 'WAEC' | 'NECO';
  scheduledDate: string;
  scheduledTime: string;
  durationMinutes: number;
  totalQuestions: number;
  prizePoolNaira: number;
  prizes: { rankRange: string; reward: string }[];
  participantsCount: number;
  status: 'upcoming' | 'live' | 'completed';
  subjects: string[];
  leaderboard: NationalMockParticipant[];
}

export interface UniversityCourseEntry {
  name: string;
  faculty: string;
  meritCutOff: number;
  catchmentCutOff?: number;
  jambSubjects: string[];
  oLevelReqs: string;
  postUtmeFormat: string;
  competitiveness: 'Extremely High' | 'High' | 'Moderate';
  tips: string;
}

export interface UniversityAdmissionInfo {
  id: string;
  name: string;
  shortName: string;
  type: 'Federal' | 'State' | 'Private';
  state: string;
  city: string;
  establishedYear: number;
  generalCutOff: number;
  screeningMethod: 'Post-UTME CBT Exam' | 'Online Document Screening (O\'Level + JAMB)';
  portalUrl: string;
  overview: string;
  courses: UniversityCourseEntry[];
}

// ==========================================
// OVER-THE-AIR (OTA) BROADCASTS & COMPETITION
// ==========================================

export type OTABroadcastCategory = 'championship' | 'academic' | 'urgent' | 'spotlight' | 'general';

export interface OTABroadcastItem {
  id: string;
  text: string;
  category: OTABroadcastCategory;
  isActive: boolean;
  priority: number; // Higher number displays first
  actionTab?: string; // Optional tab to open when clicked (e.g. 'competitions', 'cbt')
  createdAt: string;
  updatedAt: string;
}

export interface OTAPopupAnnouncement {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  badge?: string;
  body: string;
  ctaText: string;
  ctaTargetTab: string; // e.g. 'competitions'
  isActive: boolean;
  startDate?: string;
  endDate?: string;
  updatedAt: string;
}

export interface OTACompetitionConfig {
  id: 'termly_championship';
  registrationFeeNaira: number;
  termTitle: string; // e.g. "Term 1 National Secondary School Championship"
  academicSession: string; // e.g. "2024/2025 Academic Session"
  registrationDeadline: string; // e.g. "November 30, 2024"
  tournamentStartDate: string; // e.g. "December 5, 2024"
  tournamentEndDate: string; // e.g. "December 7, 2024"
  prizes: ChampionshipPrize[];
  daysConfig: Record<1 | 2 | 3, {
    day: 1 | 2 | 3;
    title: string;
    subject: 'English Language' | 'Mathematics' | 'General Paper';
    totalQuestions: number;
    durationMinutes: number;
    durationSeconds: number;
    description: string;
  }>;
  updatedAt: string;
  updatedBy: string;
}

export interface OTAWeeklyCompetitionConfig {
  id: 'weekly_challenge';
  title: string;
  weekLabel: string;
  countdownLabel: string;
  description: string;
  totalPrizePoolNaira: number;
  firstPrize: { title: string; valueNaira: number; extra?: string };
  secondPrize: { title: string; valueNaira: number; extra?: string };
  thirdPrize: { title: string; valueNaira: number; extra?: string };
  featuredExamId: string;
  featuredExamTitle?: string;
  rules: string[];
  updatedAt: string;
  updatedBy: string;
}

export interface OTASchoolLeagueSchool {
  id: string;
  name: string;
  state: string;
  points: number;
  rank: number;
  studentCount: number;
  badge?: string;
}

export interface OTASchoolLeagueConfig {
  id: 'school_league';
  seasonTitle: string;
  roundLabel: string;
  grandAwardDescription: string;
  schools: OTASchoolLeagueSchool[];
  updatedAt: string;
  updatedBy: string;
}

export type OTAUpgradeMode = 'mild' | 'recommended' | 'mandatory';

export type OTAFeatureKey =
  // Study & Assessments
  | 'lessonNotes'
  | 'termlyDrill'
  | 'cbtExams'
  | 'examPrep'
  | 'scienceFormulas'
  | 'uniformVerification'
  // Enrichment, AI & Tutoring
  | 'aiCoach'
  | 'gamesHub'
  | 'tutorMarketplace'
  | 'virtualClassroom'
  | 'competitions'
  | 'aspirantHub'
  | 'communityForum'
  // Role Portals
  | 'parentPortal'
  | 'tutorPortal'
  | 'schoolAdminPortal'
  | 'growthPartnerPortal';

export type OTAFeatureFlags = Record<OTAFeatureKey, boolean>;

export type RegistrablePersonaRole =
  | 'student'
  | 'parent'
  | 'tutor'
  | 'school_admin'
  | 'growth_partner';

export interface RegistrationControls {
  pauseAll: boolean;
  pausedRoles: Record<RegistrablePersonaRole, boolean>;
  pauseMessage: string;
  updatedAt: string;
  updatedBy: string;
}

export interface OTAAppReleaseConfig {
  id: string; // 'active_release'
  latestVersion: string; // Semantic version e.g. '2.4.0'
  minimumSupportedVersion: string; // Semantic version e.g. '2.2.0'
  upgradeMode: OTAUpgradeMode;
  releaseTitle: string;
  releaseNotes: string;
  featureHighlights: string[];
  downloadUrl?: string; // Optional Play Store / APK download link
  featureFlags: OTAFeatureFlags;
  defaultPausedMessage: string;
  pausedFeatureNotes: Partial<Record<OTAFeatureKey, string>>;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  registrationControls?: RegistrationControls;
  publishedAt: string;
  publishedBy: string;
}

// ==========================================
// CROSS-PERSONA NOTIFICATIONS & REMINDERS
// ==========================================

export type NotificationCategory = 'streak_risk' | 'inactivity_nudge' | 'ota_engagement';

export type NotificationSource = 'automated_streak' | 'automated_inactivity' | 'ota_broadcast';

export type NotificationDeepLinkTab =
  | 'dashboard'
  | 'syllabus'
  | 'cbt'
  | 'competitions'
  | 'formulas'
  | 'tutors'
  | 'games'
  | 'ai-coach'
  | 'community'
  | 'exam-prep'
  | 'aspirant-cbt'
  | 'aspirant-past-questions'
  | 'admission-guide'
  | 'mock-tournaments'
  | 'parent_overview'
  | 'parent_approvals'
  | 'parent_community'
  | 'tutor_overview'
  | 'tutor_sessions'
  | 'tutor_foundation_reset'
  | 'tutor_profile'
  | 'tutor_chat'
  | 'school_overview'
  | 'school_publishing'
  | 'school_materials'
  | 'school_students'
  | 'partner_overview'
  | 'partner_referrals'
  | 'partner_transactions'
  | 'partner_marketing';

export interface AppNotificationItem {
  id: string;
  source: NotificationSource;
  category: NotificationCategory;
  targetRoles: (UserRole | 'all')[];
  title: string;
  body: string;
  deepLinkTab: NotificationDeepLinkTab;
  actionLabel: string;
  createdAt: string;
  read: boolean;
  priority?: 'standard' | 'high';
}

export interface OTANotificationBroadcast {
  id: string;
  title: string;
  body: string;
  category: NotificationCategory;
  targetRoles: (UserRole | 'all')[];
  deepLinkTab: NotificationDeepLinkTab;
  actionLabel: string;
  priority: 'standard' | 'high';
  isActive: boolean;
  createdAt: string;
  createdBy: string;
}

export interface NotificationPreferences {
  browserPushEnabled: boolean;
  streakReminders: boolean;
  inactivityNudges: boolean;
  otaBroadcasts: boolean;
  quietHoursEnabled: boolean;
  quietStartHour: number;
  quietEndHour: number;
}

// ==========================================
// FRAUD, SPAM & HACKING SECURITY CENTER
// ==========================================

export type SecurityIncidentCategory =
  | 'fraud'
  | 'spam'
  | 'hacking'
  | 'brute_force'
  | 'unauthorized_probe'
  | 'payment_replay'
  | 'withdrawal_anomaly'
  | 'xp_anomaly'
  | 'phishing_link'
  | 'rate_limit'
  | 'tampered_payload'
  | 'abuse';

export type SecuritySeverity = 'low' | 'medium' | 'high' | 'critical';

export type SecurityIncidentStatus =
  | 'open'
  | 'auto_blocked'
  | 'investigating'
  | 'resolved'
  | 'dismissed';

export type SecurityBlockType =
  | 'ip'
  | 'device_fingerprint'
  | 'account_lock'
  | 'account_suspend'
  | 'wallet_freeze'
  | 'account_delete';

export interface SecurityIncident {
  id: string;
  category: SecurityIncidentCategory;
  severity: SecuritySeverity;
  status: SecurityIncidentStatus;
  source: 'server_guard' | 'client_guard' | 'user_report';
  title: string;
  description: string;
  actorUserId?: string;
  actorEmail?: string;
  actorRole?: string;
  ipAddress?: string;
  deviceFingerprint?: string;
  endpoint?: string;
  actionTaken?: string;
  resolvedBy?: string;
  resolvedAt?: string;
  createdAt: string;
}

export interface SecurityReport {
  id: string;
  reporterUserId: string;
  reporterEmail?: string;
  reporterName?: string;
  reporterRole?: string;
  category: 'fraud' | 'spam' | 'hacking' | 'abuse' | 'payment_anomaly';
  suspectIdentifier?: string;
  description: string;
  evidenceContext?: string;
  status: 'pending' | 'investigating' | 'resolved' | 'dismissed';
  actionTaken?: string;
  resolvedBy?: string;
  resolvedAt?: string;
  createdAt: string;
}

export interface SecurityBlock {
  id: string;
  blockType: SecurityBlockType;
  targetValue: string;
  reason: string;
  active: boolean;
  createdBy: string;
  expiresAt?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface SecurityAutomationPolicy {
  autoLockOnSpam: boolean;
  spamBurstThreshold: number;
  spamLockDurationMinutes: number;
  autoLockOnBruteForce: boolean;
  bruteForceLockDurationMinutes: number;
  autoSuspendOnFraud: boolean;
  autoFreezeWalletOnFraud: boolean;
  autoEnforceOnReports: boolean;
  reportAutoLockThreshold: number;
  reportAutoSuspendThreshold: number;
  updatedAt: string;
  updatedBy: string;
}

export interface SecurityStatusSnapshot {
  accountStatus: 'active' | 'locked' | 'suspended' | 'deleted';
  lockedUntil?: string;
  lockReason?: string;
  suspensionReason?: string;
  deletedAt?: string;
  deletionReason?: string;
  walletFrozen: boolean;
  walletFrozenReason?: string;
  isBlocked: boolean;
  blockType?: SecurityBlockType;
  blockReason?: string;
}

export interface AICoachQuotaStatus {
  hasAccess: boolean;
  isAdminBypass: boolean;
  planType: 'locked' | 'trial' | 'addon' | 'elite' | 'admin_bypass';
  usedToday: number;
  dailyLimit: number;
  remainingToday: number;
  resetsAt: string;
  dateWat: string;
}

export interface StoredMockQuestion {
  id: string;
  subject: string;
  topic: string;
  passage?: string;
  question: string;
  options: [string, string, string, string];
  correctAnswer: number;
  explanation: string;
}

export interface StoredMockExam {
  id: string;
  board: 'JAMB' | 'WAEC' | 'NECO';
  paperNumber: number;
  orderIndex: number;
  title: string;
  subtitle?: string;
  source: 'starter' | 'tournament';
  isFreeStarter: boolean;
  tournamentId?: string;
  weekKey?: string;
  durationMinutes: number;
  totalQuestions: number;
  subjects: string[];
  questions: StoredMockQuestion[];
  createdAt: string;
}

export interface WeeklyTournamentLeaderboardEntry {
  userId: string;
  name: string;
  state: string;
  score: number;
  maxScore: number;
  timeTakenSeconds: number;
  submittedAt: string;
}

export interface WeeklyNationalTournament {
  id: string;
  weekKey: string;
  title: string;
  subtitle?: string;
  board: 'JAMB' | 'WAEC' | 'NECO';
  entryFeeNaira: number;
  startsAt: string;
  endsAt: string;
  status: 'upcoming' | 'live' | 'completed';
  prizePoolLabel: string;
  prizePoolSubtext?: string;
  prizeNote?: string;
  prizes: Array<{ rankLabel: string; reward: string }>;
  examPaperId: string;
  archivedToMockBank: boolean;
  participantCount: number;
  leaderboard: WeeklyTournamentLeaderboardEntry[];
  prizeUpdatedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TournamentRegistrationRecord {
  id: string;
  tournamentId: string;
  weekKey: string;
  userId: string;
  userName: string;
  userEmail?: string;
  state?: string;
  amountPaidNaira: number;
  paymentMethod: 'wallet' | 'paystack';
  paymentReference: string;
  registeredAt: string;
  hasSubmitted?: boolean;
  submittedScore?: number;
  timeTakenSeconds?: number;
  submittedAt?: string;
}

export type SchoolCurriculumTrack = 'both' | 'nerdc_2025' | 'legacy';

export interface SchoolCurriculumSettings {
  schoolCode: string;
  adminId: string;
  curriculumTrack: SchoolCurriculumTrack;
  enabledOptionalSubjects: string[];
  hiddenSubjects: string[];
  updatedAt: string;
}

export type FoundationSubject = 'reading' | 'maths';
export type FoundationCoachCategory = 'nursery_primary' | 'jss' | 'ss';
export type FoundationTrackSelection = 'reading' | 'maths' | 'both';
export type FoundationLevel = 'Level 1' | 'Level 2' | 'Level 3';
export type FoundationMilestoneStatus = 'completed' | 'current_focus' | 'next_up';
export type FoundationDiagnosticMode = 'self_check' | 'during_first_session';
export type FoundationPilotDuration = '30_min' | '1_hr' | '1_wk';

export interface FoundationMilestone {
  id: string;
  track: FoundationSubject;
  title: string;
  goal: string;
  weekRange: string;
  status: FoundationMilestoneStatus;
  skillCardId: string;
  completedAt?: string;
}

export interface FoundationResetPlan {
  id: string;
  ownerId: string;
  learnerId?: string;
  parentId?: string;
  learnerName: string;
  schoolClass: string; // Primary 1-6, JSS 1-3, SS 1
  band: 'primary' | 'upper_primary' | 'jss' | 'ss1';
  selectedTrack: FoundationTrackSelection;
  diagnosticMode: FoundationDiagnosticMode;
  readingLevel?: FoundationLevel;
  mathsLevel?: FoundationLevel;
  readingScore?: number;
  readingTotal?: number;
  mathsScore?: number;
  mathsTotal?: number;
  milestones: FoundationMilestone[];
  assignedTutorIds?: string[];
  preferredSessionMode?: 'online' | 'offline';
  preferredDuration?: FoundationPilotDuration;
  createdAt: string;
  updatedAt: string;
}

export interface FoundationCheckIn {
  id: string;
  planId: string;
  learnerId?: string;
  parentId?: string;
  learnerName: string;
  tutorId: string;
  tutorName: string;
  bookingId?: string;
  milestoneId?: string;
  milestoneTitle?: string;
  milestoneOutcome: 'kept_focus' | 'completed_advanced';
  track?: FoundationSubject;
  updatedLevel?: FoundationLevel;
  gapAddressedNote: string;
  nextTargetNote: string;
  sessionFormat?: 'online' | 'offline';
  createdAt: string;
}

export type FeedbackCategory =
  | 'suggestion'
  | 'issue'
  | 'foundation_reset'
  | 'tutor_question'
  | 'general';

export interface UserFeedbackEntry {
  id: string;
  userId?: string;
  userName: string;
  userRole: string;
  contactInfo?: string;
  category: FeedbackCategory;
  message: string;
  sourceScreen?: string;
  status: 'open' | 'reviewed';
  createdAt: string;
}

export interface SharePayload {
  mode: 'app' | 'progress';
  title: string;
  headline: string;
  subtitle: string;
  highlightStat?: string;
  customMessage?: string;
  sourceContext?: string;
}

export type WhatsAppLeadSource =
  | 'tutor_discovery_card'
  | 'tutor_discovery_modal'
  | 'catch_up_coach'
  | 'exam_prep_modal'
  | 'landing_quick'
  | 'floating_quick';

export type WhatsAppLeadStatus = 'new' | 'contacted' | 'booked' | 'closed';

export interface WhatsAppBookingLead {
  id: string;
  referenceCode: string;
  source: WhatsAppLeadSource;
  status: WhatsAppLeadStatus;
  tutorId?: string;
  tutorName?: string;
  subject?: string;
  levelBand?: string;
  sessionMode?: 'online' | 'physical' | 'either';
  hourlyRateNaira?: number;
  requesterName: string;
  requesterRole: string;
  requesterContact?: string;
  userId?: string;
  note?: string;
  adminNote?: string;
  createdAt: string;
  updatedAt: string;
}
