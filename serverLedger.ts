import crypto from 'crypto';
import type { Request } from 'express';
import firebaseConfig from './firebase-applet-config.json';
import { AUTHORIZED_SUPER_ADMINS } from './serverSecurity';
import {
  extractRequestAuthToken,
  fsRestGetDoc,
  fsRestListDocs,
  fsRestSetDoc,
} from './serverFirestoreRest';

export interface VerifiedAuthUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  isSuperAdmin: boolean;
}

export interface VerifiedStudentLedgerEntry {
  studentId: string;
  isSubscribed: boolean;
  subscriptionPlan: 'free' | 'basic' | 'standard' | 'elite';
  subscriptionTier: 'free' | 'basic' | 'standard' | 'elite';
  subscribedUntil: string | null;
  termExpiresAt: string | null;
  lastSubscribedAt: string | null;
  lastPaymentReference: string | null;
  addOns: {
    aiCoachUnlocked?: boolean;
    termlyCompetitionUnlocked?: boolean;
    termlyDrillAllSubjects?: boolean;
    termlyDrillSingleSubjects?: string[];
  };
  examPrepState: {
    isUnlocked: boolean;
    unlockedSubjectExams: string[];
    unlockedAt?: string;
    paymentMethod?: 'escrow_wallet' | 'direct_paystack';
    paymentReference?: string;
    tutorCreditsNaira: number;
  };
  becePass?: {
    isUnlocked: boolean;
    unlockedAt: string;
    expiresAt: string;
    paymentMethod: 'escrow_wallet' | 'direct_paystack';
    paymentReference?: string;
    amountNaira: number;
    passType: 'bece_termly' | 'senior_exam_monthly';
  };
  seniorExamPass?: {
    isUnlocked: boolean;
    unlockedAt: string;
    expiresAt: string;
    paymentMethod: 'escrow_wallet' | 'direct_paystack';
    paymentReference?: string;
    amountNaira: number;
    passType: 'bece_termly' | 'senior_exam_monthly';
  };
  xp: number;
  rank: string;
  streakDays: number;
  dailyXpDate?: string;
  dailyXpEarned?: number;
  verifiedNotesCount?: number;
  qualifyingExams60?: number;
  qualifyingExams70?: number;
  qualifyingExams75?: number;
  qualifyingExams80?: number;
  lastStudyDate?: string;
  uniformVerified?: boolean;
  updatedAt: string;
}

export interface VerifiedWalletTx {
  id: string;
  type: 'credit' | 'debit' | 'fund';
  amountNaira: number;
  description: string;
  timestamp: string;
  status: 'successful' | 'success' | 'pending' | 'failed';
  reference?: string;
  purpose?: string;
  channel?: string;
  bookingId?: string;
  refunded?: boolean;
}

export interface VerifiedWalletLedgerEntry {
  userId: string;
  balanceNaira: number;
  totalFunded: number;
  lastFundedAt?: string;
  lastPaymentReference?: string;
  updatedAt: string;
  transactions: VerifiedWalletTx[];
}

export interface AiCoachQuotaEntry {
  count: number;
  lastPromptAtMs: number;
  planType: 'trial' | 'addon' | 'elite' | 'admin_bypass';
  dateWat: string;
  studentId: string;
}

export interface AuthoritativeLedgerState {
  students: Record<string, VerifiedStudentLedgerEntry>;
  wallets: Record<string, VerifiedWalletLedgerEntry>;
  termlyDrills: Record<string, any>;
  certificateDrills: Record<string, any>;
  schoolSubscriptions: Record<string, any>;
}

const DEFAULT_LEDGER_STATE: AuthoritativeLedgerState = {
  students: {},
  wallets: {},
  termlyDrills: {},
  certificateDrills: {},
  schoolSubscriptions: {},
};

const ledgerState: AuthoritativeLedgerState = {
  students: {},
  wallets: {},
  termlyDrills: {},
  certificateDrills: {},
  schoolSubscriptions: {},
};

const aiCoachQuotaStore: Record<string, AiCoachQuotaEntry> = {};

export interface WhatsAppBookingLeadLedgerEntry {
  id: string;
  referenceCode: string;
  source: 'tutor_discovery_card' | 'tutor_discovery_modal' | 'catch_up_coach' | 'exam_prep_modal' | 'landing_quick' | 'floating_quick';
  status: 'new' | 'contacted' | 'booked' | 'closed';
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

const MAX_WA_LEADS_MEMORY = 1000;
const whatsappBookingLeadsStore = new Map<string, WhatsAppBookingLeadLedgerEntry>();

export function upsertWhatsAppLeadInStore(entry: WhatsAppBookingLeadLedgerEntry): WhatsAppBookingLeadLedgerEntry {
  whatsappBookingLeadsStore.set(entry.id, entry);
  if (whatsappBookingLeadsStore.size > MAX_WA_LEADS_MEMORY) {
    const oldestKey = whatsappBookingLeadsStore.keys().next().value;
    if (oldestKey) whatsappBookingLeadsStore.delete(oldestKey);
  }
  return entry;
}

export function getWhatsAppLeadFromStore(id: string): WhatsAppBookingLeadLedgerEntry | undefined {
  return whatsappBookingLeadsStore.get(id);
}

export function listWhatsAppLeadsFromStore(): WhatsAppBookingLeadLedgerEntry[] {
  return Array.from(whatsappBookingLeadsStore.values()).sort(
    (a, b) => Date.parse(b.createdAt || '') - Date.parse(a.createdAt || '')
  );
}

// Stateless memory-only cache flush hooks (zero local disk writes; Firestore is the permanent source of truth)
export function saveAuthoritativeLedger(): void {
  // No-op on disk: mutations persist directly to Cloud Firestore via sync*ToFirestore helpers
}

export function saveAiCoachQuotaStore(): void {
  // No-op on disk: quotas persist directly to Cloud Firestore `aiCoachUsage` collection
}

export async function hydrateStudentLedgerFromFirestore(
  studentId: string,
  idToken?: string | null
): Promise<VerifiedStudentLedgerEntry> {
  const entry = getOrInitStudentLedger(studentId);
  if (!idToken) return entry;
  const remote = await fsRestGetDoc<Record<string, any>>('students', entry.studentId, idToken);
  if (remote) {
    entry.isSubscribed = Boolean(remote.isSubscribed ?? entry.isSubscribed);
    if (remote.subscriptionPlan) entry.subscriptionPlan = remote.subscriptionPlan;
    if (remote.subscriptionTier) entry.subscriptionTier = remote.subscriptionTier;
    if (remote.subscribedUntil !== undefined) entry.subscribedUntil = remote.subscribedUntil;
    if (remote.termExpiresAt !== undefined) entry.termExpiresAt = remote.termExpiresAt;
    if (remote.lastSubscribedAt !== undefined) entry.lastSubscribedAt = remote.lastSubscribedAt;
    if (remote.lastPaymentReference !== undefined) entry.lastPaymentReference = remote.lastPaymentReference;
    if (remote.addOns && typeof remote.addOns === 'object') {
      entry.addOns = { ...entry.addOns, ...remote.addOns };
    }
    if (remote.becePass && typeof remote.becePass === 'object') {
      entry.becePass = { ...entry.becePass, ...remote.becePass };
    }
    if (remote.seniorExamPass && typeof remote.seniorExamPass === 'object') {
      entry.seniorExamPass = { ...entry.seniorExamPass, ...remote.seniorExamPass };
    }
    if (typeof remote.xp === 'number') entry.xp = Math.max(entry.xp, remote.xp);
    if (typeof remote.rank === 'string') entry.rank = remote.rank;
    if (typeof remote.streakDays === 'number') entry.streakDays = Math.max(entry.streakDays, remote.streakDays);
    if (typeof remote.uniformVerified === 'boolean') entry.uniformVerified = remote.uniformVerified;
    entry.updatedAt = new Date().toISOString();
  }
  return entry;
}

export async function syncStudentLedgerToFirestore(
  entry: VerifiedStudentLedgerEntry,
  idToken?: string | null
): Promise<boolean> {
  if (!idToken) return false;
  return fsRestSetDoc(
    'students',
    entry.studentId,
    {
      isSubscribed: entry.isSubscribed,
      subscriptionPlan: entry.subscriptionPlan,
      subscriptionTier: entry.subscriptionTier,
      subscribedUntil: entry.subscribedUntil,
      termExpiresAt: entry.termExpiresAt,
      lastSubscribedAt: entry.lastSubscribedAt,
      lastPaymentReference: entry.lastPaymentReference,
      addOns: entry.addOns,
      becePass: entry.becePass,
      seniorExamPass: entry.seniorExamPass,
      xp: entry.xp,
      rank: entry.rank,
      streakDays: entry.streakDays,
    },
    idToken,
    { merge: true }
  );
}

export async function hydrateWalletLedgerFromFirestore(
  userId: string,
  idToken?: string | null
): Promise<VerifiedWalletLedgerEntry> {
  const wallet = getOrInitWalletLedger(userId);
  if (!idToken) return wallet;
  const remoteWallet = await fsRestGetDoc<Record<string, any>>('parentWallets', wallet.userId, idToken);
  if (remoteWallet) {
    if (typeof remoteWallet.balanceNaira === 'number') {
      wallet.balanceNaira = remoteWallet.balanceNaira;
    }
    if (typeof remoteWallet.totalFunded === 'number') {
      wallet.totalFunded = remoteWallet.totalFunded;
    }
    if (typeof remoteWallet.lastFundedAt === 'string') wallet.lastFundedAt = remoteWallet.lastFundedAt;
    if (typeof remoteWallet.lastPaymentReference === 'string') {
      wallet.lastPaymentReference = remoteWallet.lastPaymentReference;
    }
    if (typeof remoteWallet.updatedAt === 'string') wallet.updatedAt = remoteWallet.updatedAt;
  }
  const remoteTxs = await fsRestListDocs<VerifiedWalletTx>(`parentWallets/${wallet.userId}/transactions`, idToken, 100);
  if (remoteTxs.length > 0) {
    const merged = new Map<string, VerifiedWalletTx>();
    for (const tx of remoteTxs) {
      const { _docId, ...rest } = tx as any;
      const id = rest.id || _docId;
      merged.set(id, { ...rest, id });
    }
    for (const tx of wallet.transactions) {
      if (!merged.has(tx.id)) merged.set(tx.id, tx);
    }
    wallet.transactions = Array.from(merged.values())
      .sort((a, b) => String(b.timestamp || '').localeCompare(String(a.timestamp || '')))
      .slice(0, 200);
  }
  return wallet;
}

export async function syncWalletLedgerToFirestore(
  wallet: VerifiedWalletLedgerEntry,
  latestTx?: VerifiedWalletTx | null,
  idToken?: string | null
): Promise<boolean> {
  if (!idToken) return false;
  const okWallet = await fsRestSetDoc(
    'parentWallets',
    wallet.userId,
    {
      userId: wallet.userId,
      balanceNaira: wallet.balanceNaira,
      totalFunded: wallet.totalFunded,
      ...(wallet.lastFundedAt ? { lastFundedAt: wallet.lastFundedAt } : {}),
      ...(wallet.lastPaymentReference ? { lastPaymentReference: wallet.lastPaymentReference } : {}),
      updatedAt: wallet.updatedAt,
    },
    idToken,
    { merge: true }
  );
  if (latestTx) {
    await fsRestSetDoc(
      `parentWallets/${wallet.userId}/transactions`,
      latestTx.id,
      latestTx,
      idToken
    );
  }
  return okWallet;
}

export async function hydrateAiCoachQuotaFromFirestore(
  usageId: string,
  idToken?: string | null
): Promise<AiCoachQuotaEntry | null> {
  if (aiCoachQuotaStore[usageId]) return aiCoachQuotaStore[usageId];
  if (!idToken) return null;
  const remote = await fsRestGetDoc<Record<string, any>>('aiCoachUsage', usageId, idToken);
  if (remote && typeof remote.count === 'number') {
    const entry: AiCoachQuotaEntry = {
      count: Number(remote.count) || 0,
      lastPromptAtMs: Number(remote.lastPromptAtMs) || Date.now(),
      planType: (remote.planType as any) || 'addon',
      dateWat: String(remote.dateWat || ''),
      studentId: String(remote.studentId || ''),
    };
    aiCoachQuotaStore[usageId] = entry;
    return entry;
  }
  return null;
}

export async function syncAiCoachQuotaToFirestore(
  usageId: string,
  entry: AiCoachQuotaEntry,
  idToken?: string | null
): Promise<boolean> {
  if (!idToken) return false;
  return fsRestSetDoc(
    'aiCoachUsage',
    usageId,
    {
      id: usageId,
      studentId: entry.studentId,
      dateWat: entry.dateWat,
      count: entry.count,
      planType: entry.planType,
      lastPromptAtMs: entry.lastPromptAtMs,
      updatedAt: new Date().toISOString(),
    },
    idToken,
    { merge: true }
  );
}

export async function syncSchoolSubscriptionToFirestore(
  subId: string,
  data: Record<string, any>,
  idToken?: string | null
): Promise<boolean> {
  if (!idToken) return false;
  return fsRestSetDoc('school_subscriptions', subId, data, idToken, { merge: true });
}

export async function syncWhatsAppLeadToFirestore(
  entry: WhatsAppBookingLeadLedgerEntry,
  idToken?: string | null
): Promise<boolean> {
  if (!idToken) return false;
  const payload: Record<string, any> = {
    id: entry.id,
    referenceCode: entry.referenceCode,
    source: entry.source,
    status: entry.status,
    requesterName: entry.requesterName,
    requesterRole: entry.requesterRole,
    createdAt: entry.createdAt,
    updatedAt: entry.updatedAt,
  };
  if (entry.tutorId) payload.tutorId = entry.tutorId;
  if (entry.tutorName) payload.tutorName = entry.tutorName;
  if (entry.subject) payload.subject = entry.subject;
  if (entry.levelBand) payload.levelBand = entry.levelBand;
  if (entry.sessionMode) payload.sessionMode = entry.sessionMode;
  if (typeof entry.hourlyRateNaira === 'number') payload.hourlyRateNaira = entry.hourlyRateNaira;
  if (entry.requesterContact) payload.requesterContact = entry.requesterContact;
  if (entry.userId) payload.userId = entry.userId;
  if (entry.note) payload.note = entry.note;
  if (entry.adminNote !== undefined && entry.adminNote !== null && entry.adminNote !== '') {
    payload.adminNote = entry.adminNote;
  }
  return fsRestSetDoc('whatsapp_booking_leads', entry.id, payload, idToken, { merge: true });
}

export async function hydrateWhatsAppLeadsFromFirestore(
  idToken?: string | null
): Promise<WhatsAppBookingLeadLedgerEntry[]> {
  if (idToken) {
    const remote = await fsRestListDocs<Record<string, any>>('whatsapp_booking_leads', idToken, 200);
    for (const raw of remote) {
      const { _docId, ...rest } = raw as any;
      const id = String(rest.id || _docId || '').trim();
      if (!id || !rest.referenceCode) continue;
      const existing = whatsappBookingLeadsStore.get(id);
      if (!existing || Date.parse(String(rest.updatedAt || '')) >= Date.parse(existing.updatedAt || '')) {
        upsertWhatsAppLeadInStore({
          id,
          referenceCode: String(rest.referenceCode),
          source: rest.source || 'floating_quick',
          status: rest.status || 'new',
          tutorId: rest.tutorId || undefined,
          tutorName: rest.tutorName || undefined,
          subject: rest.subject || undefined,
          levelBand: rest.levelBand || undefined,
          sessionMode: rest.sessionMode || undefined,
          hourlyRateNaira: typeof rest.hourlyRateNaira === 'number' ? rest.hourlyRateNaira : undefined,
          requesterName: String(rest.requesterName || 'Visitor'),
          requesterRole: String(rest.requesterRole || 'guest'),
          requesterContact: rest.requesterContact || undefined,
          userId: rest.userId || undefined,
          note: rest.note || undefined,
          adminNote: rest.adminNote || undefined,
          createdAt: String(rest.createdAt || new Date().toISOString()),
          updatedAt: String(rest.updatedAt || rest.createdAt || new Date().toISOString()),
        });
      }
    }
  }
  return listWhatsAppLeadsFromStore();
}

export const LEDGER_DAILY_XP_CAP = 600;

export interface LedgerMasterySnapshot {
  streakDays?: number;
  verifiedNotesCount?: number;
  qualifyingExams60?: number;
  qualifyingExams70?: number;
  qualifyingExams75?: number;
  qualifyingExams80?: number;
}

export function calculateLedgerRankFromXP(
  xp: number,
  mastery?: LedgerMasterySnapshot
): string {
  const safeXp = Math.max(0, Math.floor(Number(xp) || 0));
  const streak = Math.max(0, Math.floor(Number(mastery?.streakDays) || 0));
  const notes = Math.max(0, Math.floor(Number(mastery?.verifiedNotesCount) || 0));
  const ex60 = Math.max(0, Math.floor(Number(mastery?.qualifyingExams60) || 0));
  const ex70 = Math.max(0, Math.floor(Number(mastery?.qualifyingExams70) || 0));
  const ex75 = Math.max(0, Math.floor(Number(mastery?.qualifyingExams75) || 0));
  const ex80 = Math.max(0, Math.floor(Number(mastery?.qualifyingExams80) || 0));
  const enforceGates = Boolean(mastery);

  if (
    safeXp >= 65000 &&
    (!enforceGates || (streak >= 30 && notes >= 35 && ex80 >= 25))
  ) {
    return 'Senior Prefect';
  }
  if (
    safeXp >= 30000 &&
    (!enforceGates || (streak >= 14 && notes >= 18 && ex75 >= 12))
  ) {
    return 'Senior Boy';
  }
  if (
    safeXp >= 12000 &&
    (!enforceGates || (streak >= 7 && notes >= 8 && ex70 >= 5))
  ) {
    return 'Prefect';
  }
  if (
    safeXp >= 3000 &&
    (!enforceGates || (streak >= 3 && notes >= 3 && ex60 >= 2))
  ) {
    return 'Scholar';
  }
  return 'Fresher';
}

export function getLedgerState(): AuthoritativeLedgerState {
  return ledgerState;
}

export function getAiCoachQuotaStore(): Record<string, AiCoachQuotaEntry> {
  return aiCoachQuotaStore;
}

export function clearAiCoachQuotaStore(): void {
  for (const key of Object.keys(aiCoachQuotaStore)) {
    delete aiCoachQuotaStore[key];
  }
  saveAiCoachQuotaStore();
}

export function getOrInitStudentLedger(studentId: string): VerifiedStudentLedgerEntry {
  const cleanId = String(studentId || '').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
  if (!ledgerState.students[cleanId]) {
    ledgerState.students[cleanId] = {
      studentId: cleanId,
      isSubscribed: false,
      subscriptionPlan: 'free',
      subscriptionTier: 'free',
      subscribedUntil: null,
      termExpiresAt: null,
      lastSubscribedAt: null,
      lastPaymentReference: null,
      addOns: {},
      examPrepState: {
        isUnlocked: false,
        unlockedSubjectExams: [],
        tutorCreditsNaira: 0,
      },
      xp: 0,
      rank: 'Fresher',
      streakDays: 1,
      updatedAt: new Date().toISOString(),
    };
  }
  return ledgerState.students[cleanId];
}

export function getOrInitWalletLedger(userId: string): VerifiedWalletLedgerEntry {
  const cleanId = String(userId || '').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
  if (!ledgerState.wallets[cleanId]) {
    ledgerState.wallets[cleanId] = {
      userId: cleanId,
      balanceNaira: 0,
      totalFunded: 0,
      updatedAt: new Date().toISOString(),
      transactions: [],
    };
  }
  return ledgerState.wallets[cleanId];
}

export function creditWalletLedger(params: {
  userId: string;
  amountNaira: number;
  description: string;
  reference: string;
  purpose: string;
  channel?: string;
  type?: 'credit' | 'fund';
}): VerifiedWalletLedgerEntry {
  const wallet = getOrInitWalletLedger(params.userId);
  const amount = Math.max(0, Math.round(Number(params.amountNaira) || 0));
  if (amount <= 0) return wallet;

  // Idempotent by reference when non-empty
  if (params.reference && wallet.transactions.some(t => t.reference === params.reference && t.type !== 'debit')) {
    return wallet;
  }

  const nowIso = new Date().toISOString();
  wallet.balanceNaira = Math.max(0, wallet.balanceNaira + amount);
  wallet.totalFunded = Math.max(0, (wallet.totalFunded || 0) + amount);
  wallet.lastFundedAt = nowIso;
  wallet.lastPaymentReference = params.reference;
  wallet.updatedAt = nowIso;
  const newTx: VerifiedWalletTx = {
    id: `TX_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    type: params.type || 'credit',
    amountNaira: amount,
    description: params.description,
    timestamp: nowIso,
    status: 'successful',
    reference: params.reference,
    purpose: params.purpose,
    channel: params.channel,
  };
  wallet.transactions = [newTx, ...wallet.transactions].slice(0, 200);

  saveAuthoritativeLedger();
  return wallet;
}

export function debitWalletLedger(params: {
  userId: string;
  amountNaira: number;
  description: string;
  reference: string;
  purpose: string;
  bookingId?: string;
}): { ok: boolean; error?: string; wallet: VerifiedWalletLedgerEntry; transaction?: VerifiedWalletTx } {
  const wallet = getOrInitWalletLedger(params.userId);
  const amount = Math.max(0, Math.round(Number(params.amountNaira) || 0));
  if (amount <= 0) {
    return { ok: false, error: 'Positive debit amount is required.', wallet };
  }

  if (wallet.balanceNaira < amount) {
    return {
      ok: false,
      error: `Insufficient Parent Escrow Wallet balance (₦${wallet.balanceNaira.toLocaleString()} available, ₦${amount.toLocaleString()} required).`,
      wallet,
    };
  }

  const nowIso = new Date().toISOString();
  const tx: VerifiedWalletTx = {
    id: `TX_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    type: 'debit',
    amountNaira: amount,
    description: params.description,
    timestamp: nowIso,
    status: 'successful',
    reference: params.reference,
    purpose: params.purpose,
    ...(params.bookingId ? { bookingId: params.bookingId } : {}),
  };

  wallet.balanceNaira = Math.max(0, wallet.balanceNaira - amount);
  wallet.updatedAt = nowIso;
  wallet.transactions = [tx, ...wallet.transactions].slice(0, 200);
  saveAuthoritativeLedger();
  return { ok: true, wallet, transaction: tx };
}

export function refundEscrowInWalletLedger(params: {
  userId: string;
  bookingId: string;
  reason?: string;
}): { ok: boolean; error?: string; refundedAmount: number; wallet: VerifiedWalletLedgerEntry } {
  const wallet = getOrInitWalletLedger(params.userId);
  const cleanBookingId = String(params.bookingId || '').trim();
  if (!cleanBookingId) {
    return { ok: false, error: 'bookingId is required for escrow refund.', refundedAmount: 0, wallet };
  }

  const escrowRef = `ESCROW_${cleanBookingId}`;
  const refundRef = `REFUND_${cleanBookingId}`;
  if (wallet.transactions.some(t => t.reference === refundRef)) {
    return { ok: true, refundedAmount: 0, wallet };
  }

  const escrowTx = wallet.transactions.find(
    t => t.type === 'debit' && (t.bookingId === cleanBookingId || t.reference === escrowRef) && !t.refunded
  );
  if (!escrowTx) {
    return { ok: false, error: 'No active unrefunded escrow hold found for this booking.', refundedAmount: 0, wallet };
  }

  escrowTx.refunded = true;
  const nowIso = new Date().toISOString();
  wallet.balanceNaira += escrowTx.amountNaira;
  wallet.updatedAt = nowIso;
  const refundTx: VerifiedWalletTx = {
    id: `TX_REF_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    type: 'credit',
    amountNaira: escrowTx.amountNaira,
    description: `Escrow Refund: ${params.reason || cleanBookingId}`,
    timestamp: nowIso,
    status: 'successful',
    reference: refundRef,
    purpose: 'tutor_escrow_refund',
    bookingId: cleanBookingId,
  };
  wallet.transactions = [refundTx, ...wallet.transactions].slice(0, 200);

  saveAuthoritativeLedger();
  return { ok: true, refundedAmount: escrowTx.amountNaira, wallet };
}

export function resetUnverifiedSimulatedSubscriptionsInLedger(verifiedPaystackRefs: Set<string>): number {
  let resetCount = 0;
  for (const [id, entry] of Object.entries(ledgerState.students)) {
    const hasUnlock =
      entry.isSubscribed ||
      entry.subscriptionPlan !== 'free' ||
      entry.subscriptionTier !== 'free' ||
      entry.addOns?.aiCoachUnlocked ||
      entry.addOns?.termlyCompetitionUnlocked ||
      entry.addOns?.termlyDrillAllSubjects ||
      (entry.addOns?.termlyDrillSingleSubjects?.length || 0) > 0 ||
      entry.examPrepState?.isUnlocked ||
      (entry.examPrepState?.unlockedSubjectExams?.length || 0) > 0;

    if (!hasUnlock) continue;

    const ref = String(entry.lastPaymentReference || entry.examPrepState?.paymentReference || '').trim();
    const isVerifiedPaystackOrWallet =
      (ref && verifiedPaystackRefs.has(ref)) || ref.startsWith('WALLET_VERIFIED_');

    if (isVerifiedPaystackOrWallet) continue;

    ledgerState.students[id] = {
      ...entry,
      isSubscribed: false,
      subscriptionPlan: 'free',
      subscriptionTier: 'free',
      subscribedUntil: null,
      termExpiresAt: null,
      lastSubscribedAt: null,
      lastPaymentReference: null,
      addOns: {},
      examPrepState: {
        isUnlocked: false,
        unlockedSubjectExams: [],
        tutorCreditsNaira: 0,
      },
      updatedAt: new Date().toISOString(),
    };
    resetCount++;
  }
  if (resetCount > 0) saveAuthoritativeLedger();
  return resetCount;
}

// --- Firebase ID Token + Super Admin HMAC Session Verification (Zero Service-Account-Key) ---
const tokenLookupCache = new Map<string, { user: VerifiedAuthUser; expiresAt: number }>();

export async function verifyFirebaseBearerToken(
  req: Request,
  verifyAdminHmacToken?: (token: string) => { ok: boolean; email?: string }
): Promise<VerifiedAuthUser | null> {
  const token = extractRequestAuthToken(req);
  if (!token) return null;

  if (token.startsWith('scadmin.') && verifyAdminHmacToken) {
    const res = verifyAdminHmacToken(token);
    if (res.ok && res.email) {
      return {
        uid: 'usr-dev-martorefe',
        email: res.email,
        emailVerified: true,
        isSuperAdmin: true,
      };
    }
    return null;
  }

  const hashKey = crypto.createHash('sha256').update(token).digest('hex');
  const cached = tokenLookupCache.get(hashKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.user;
  }

  try {
    const verifyRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseConfig.apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken: token }),
        signal: AbortSignal.timeout(5000),
      }
    );
    if (!verifyRes.ok) return null;
    const data: any = await verifyRes.json();
    const u = Array.isArray(data?.users) ? data.users[0] : null;
    if (!u || !u.localId) return null;

    const cleanEmail = String(u.email || '').toLowerCase().trim();
    const verifiedUser: VerifiedAuthUser = {
      uid: String(u.localId),
      email: cleanEmail,
      emailVerified: Boolean(u.emailVerified),
      isSuperAdmin: Boolean(u.emailVerified) && AUTHORIZED_SUPER_ADMINS.includes(cleanEmail),
    };

    if (tokenLookupCache.size > 500) {
      const oldestKey = tokenLookupCache.keys().next().value;
      if (oldestKey) tokenLookupCache.delete(oldestKey);
    }
    tokenLookupCache.set(hashKey, { user: verifiedUser, expiresAt: Date.now() + 5 * 60 * 1000 });
    return verifiedUser;
  } catch {
    return null;
  }
}
