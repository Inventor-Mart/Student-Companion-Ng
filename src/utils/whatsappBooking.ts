import type { WhatsAppBookingLead, WhatsAppLeadSource } from '../types';
import { buildSupportWhatsAppUrl, SUPPORT_WHATSAPP_NUMBER } from './shareUtils';
import { playSound, triggerHaptic } from './audioSynthesis';
import { getFirebaseAuthHeaders } from '../lib/firebase';

export const WA_LEADS_LOCAL_CACHE_KEY = 'sc_wa_booking_leads_v1';
export const WA_BOOKING_TOAST_EVENT = 'sc:wa-booking-toast';

export interface LaunchWhatsAppBookingParams {
  source: WhatsAppLeadSource;
  tutorId?: string;
  tutorName?: string;
  subject?: string;
  levelBand?: string;
  sessionMode?: 'online' | 'physical' | 'either';
  hourlyRateNaira?: number;
  requesterName?: string;
  requesterRole?: string;
  requesterContact?: string;
  note?: string;
}

export function generateWhatsAppLeadRef(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `SC-WA-${code}`;
}

export function normalizeWhatsAppDigits(rawPhone?: string): string | null {
  if (!rawPhone) return null;
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) return null;
  if (digits.startsWith('234') && digits.length >= 13) return digits;
  if (digits.startsWith('0') && digits.length === 11) return `234${digits.slice(1)}`;
  if (digits.length === 10 && /^[789]/.test(digits)) return `234${digits}`;
  if (digits.length >= 11 && digits.length <= 15) return digits;
  return null;
}

export function buildWhatsAppFollowUpUrl(lead: WhatsAppBookingLead): string {
  const phoneDigits = normalizeWhatsAppDigits(lead.requesterContact);
  const message = [
    `Hello ${lead.requesterName || 'there'}, this is the Student Companion team following up on your tutor booking request (${lead.referenceCode}).`,
    lead.tutorName ? `Tutor/Coach: ${lead.tutorName}` : '',
    lead.subject ? `Subject: ${lead.subject}` : '',
    lead.levelBand ? `Level: ${lead.levelBand}` : '',
    lead.sessionMode ? `Format: ${lead.sessionMode === 'physical' ? 'In-Person / Home Tutoring' : lead.sessionMode === 'online' ? 'Online Live' : 'Online or In-Person'}` : '',
    'How can we help confirm your preferred schedule today?'
  ]
    .filter(Boolean)
    .join('\n');

  if (phoneDigits) {
    return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
  }
  return buildSupportWhatsAppUrl(message);
}

export function buildWhatsAppTutorBookingMessage(
  params: LaunchWhatsAppBookingParams,
  referenceCode: string
): string {
  const modeLabel =
    params.sessionMode === 'physical'
      ? 'Home Tutoring / In-Person'
      : params.sessionMode === 'online'
      ? 'Online Live Classroom'
      : params.sessionMode === 'either'
      ? 'Online or In-Person'
      : undefined;

  const lines = [
    `Hello Student Companion (${SUPPORT_WHATSAPP_NUMBER}), I would like to book a tutor.`,
    '',
    params.tutorName ? `Tutor / Coach: ${params.tutorName}` : '',
    params.subject ? `Subject / Focus: ${params.subject}` : '',
    params.levelBand ? `Class / Level: ${params.levelBand}` : '',
    modeLabel ? `Preferred Mode: ${modeLabel}` : '',
    typeof params.hourlyRateNaira === 'number' && params.hourlyRateNaira > 0
      ? `Listed Rate: ₦${Math.round(params.hourlyRateNaira).toLocaleString()} / hr`
      : '',
    params.requesterName ? `Name: ${params.requesterName}` : '',
    params.requesterContact ? `Phone / Email: ${params.requesterContact}` : '',
    params.note ? `Notes / Slot: ${params.note}` : '',
    '',
    `Ref: ${referenceCode}`
  ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

  return lines.join('\n');
}

function cacheLeadLocally(lead: WhatsAppBookingLead): void {
  try {
    const raw = window.localStorage.getItem(WA_LEADS_LOCAL_CACHE_KEY);
    const list: WhatsAppBookingLead[] = raw ? JSON.parse(raw) : [];
    const next = [lead, ...list.filter((item) => item.id !== lead.id)].slice(0, 60);
    window.localStorage.setItem(WA_LEADS_LOCAL_CACHE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

export function readCachedWhatsAppLeads(): WhatsAppBookingLead[] {
  try {
    const raw = window.localStorage.getItem(WA_LEADS_LOCAL_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Opens Official Student Companion WhatsApp synchronously in the user's click gesture
 * (so mobile browsers never block the popup) and logs the booking lead in the background.
 */
export function launchWhatsAppTutorBooking(params: LaunchWhatsAppBookingParams): {
  referenceCode: string;
  url: string;
  lead: WhatsAppBookingLead;
} {
  const referenceCode = generateWhatsAppLeadRef();
  const id = `wa_lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const nowIso = new Date().toISOString();

  const lead: WhatsAppBookingLead = {
    id,
    referenceCode,
    source: params.source,
    status: 'new',
    tutorId: params.tutorId,
    tutorName: params.tutorName?.trim().slice(0, 120) || undefined,
    subject: params.subject?.trim().slice(0, 100) || undefined,
    levelBand: params.levelBand?.trim().slice(0, 60) || undefined,
    sessionMode: params.sessionMode,
    hourlyRateNaira:
      typeof params.hourlyRateNaira === 'number' && Number.isFinite(params.hourlyRateNaira)
        ? Math.round(params.hourlyRateNaira)
        : undefined,
    requesterName: params.requesterName?.trim().slice(0, 120) || 'Student Companion Visitor',
    requesterRole: params.requesterRole?.trim().slice(0, 40) || 'guest',
    requesterContact: params.requesterContact?.trim().slice(0, 150) || undefined,
    note: params.note?.trim().slice(0, 800) || undefined,
    createdAt: nowIso,
    updatedAt: nowIso
  };

  const message = buildWhatsAppTutorBookingMessage(params, referenceCode);
  const url = buildSupportWhatsAppUrl(message);

  playSound.tileTap();
  triggerHaptic('light');
  cacheLeadLocally(lead);

  // Dispatch toast immediately for reassuring feedback
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent(WA_BOOKING_TOAST_EVENT, {
        detail: {
          referenceCode,
          tutorName: lead.tutorName
        }
      })
    );
  }

  // Background keepalive log (never blocks WhatsApp navigation)
  if (typeof window !== 'undefined') {
    const sendLog = async () => {
      try {
        const authHeaders = await getFirebaseAuthHeaders({ 'Content-Type': 'application/json' }).catch(
          () => ({ 'Content-Type': 'application/json' })
        );
        await fetch('/api/whatsapp/booking-leads', {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify(lead),
          keepalive: true
        });
      } catch {
        // Already cached locally if offline
      }
    };
    void sendLog();
  }

  // Synchronous popup/navigation on the user gesture
  if (typeof window !== 'undefined') {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }

  return { referenceCode, url, lead };
}

export const WA_LEAD_SOURCE_LABELS: Record<WhatsAppLeadSource, string> = {
  tutor_discovery_card: 'Tutor Card',
  tutor_discovery_modal: 'Tutor Checkout',
  catch_up_coach: 'Catch-Up Coach',
  exam_prep_modal: 'Exam Prep Modal',
  landing_quick: 'Landing Page',
  floating_quick: 'Quick Button'
};
