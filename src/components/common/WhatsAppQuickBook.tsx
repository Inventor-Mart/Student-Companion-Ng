import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, ExternalLink, MessageCircle, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { playSound } from '../../utils/audioSynthesis';
import { SUPPORT_WHATSAPP_NUMBER } from '../../utils/shareUtils';
import {
  launchWhatsAppTutorBooking,
  WA_BOOKING_TOAST_EVENT
} from '../../utils/whatsappBooking';
import type { WhatsAppLeadSource } from '../../types';
import { useBackHandler } from '../../lib/backNavigation';

const LEVEL_OPTIONS = ['Nursery / Primary', 'JSS 1–3', 'SS 1–3', 'WAEC / NECO / JAMB'];
const SUBJECT_OPTIONS = [
  'Reading & Literacy',
  'Basic Maths',
  'Mathematics',
  'English Language',
  'Sciences',
  'Other Subject'
];

interface WhatsAppQuickBookSheetProps {
  isOpen: boolean;
  source: WhatsAppLeadSource;
  initialSubject?: string;
  initialLevelBand?: string;
  onClose: () => void;
}

export const WhatsAppQuickBookSheet: React.FC<WhatsAppQuickBookSheetProps> = ({
  isOpen,
  source,
  initialSubject,
  initialLevelBand,
  onClose
}) => {
  const { currentUserProfile, student, currentRole, isAuthenticated } = useApp();
  const shouldReduceMotion = useReducedMotion();

  const [levelBand, setLevelBand] = useState<string>(initialLevelBand || '');
  const [subject, setSubject] = useState<string>(initialSubject || '');
  const [sessionMode, setSessionMode] = useState<'online' | 'physical' | 'either'>('either');
  const [requesterName, setRequesterName] = useState<string>('');
  const [requesterContact, setRequesterContact] = useState<string>('');
  const [note, setNote] = useState<string>('');

  useBackHandler(isOpen, onClose, 'wa-quick-book-sheet');

  useEffect(() => {
    if (!isOpen) return;
    setLevelBand(initialLevelBand || '');
    setSubject(initialSubject || '');
    setSessionMode('either');
    setNote('');
    setRequesterName(currentUserProfile?.fullName || student?.name || '');
    setRequesterContact(
      currentUserProfile?.phone ||
        currentUserProfile?.parentData?.phone ||
        currentUserProfile?.email ||
        ''
    );
  }, [isOpen, initialLevelBand, initialSubject, currentUserProfile, student?.name]);

  const handleLaunch = (skipDetails = false) => {
    launchWhatsAppTutorBooking({
      source,
      levelBand: skipDetails ? undefined : levelBand || undefined,
      subject: skipDetails ? undefined : subject || undefined,
      sessionMode: skipDetails ? 'either' : sessionMode,
      requesterName: requesterName.trim() || currentUserProfile?.fullName || student?.name || 'Visitor',
      requesterRole: isAuthenticated ? currentUserProfile?.role || currentRole : 'guest',
      requesterContact: requesterContact.trim() || undefined,
      note: skipDetails ? undefined : note.trim() || undefined
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[140] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-quick-book-title"
          onClick={onClose}
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-[#0B1526] border border-[#25D366]/45 text-slate-100 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="px-5 py-4 bg-[#142B22] border-b border-[#25D366]/30 flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <h2 id="wa-quick-book-title" className="text-base font-black text-white leading-tight">
                  Book a Tutor on WhatsApp
                </h2>
                <p className="text-xs text-emerald-200/90 mt-0.5 truncate">
                  Official SC Desk · {SUPPORT_WHATSAPP_NUMBER}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  onClose();
                }}
                aria-label="Close WhatsApp booking sheet"
                className="w-9 h-9 rounded-xl bg-black/25 hover:bg-black/40 text-emerald-100 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-xs">
              <p className="text-slate-300 leading-relaxed">
                Pick optional details below so our team matches you faster—or skip straight to WhatsApp in one tap.
              </p>

              {/* Class / Level */}
              <div className="space-y-1.5">
                <span className="font-bold text-slate-200 block">Class / Level (optional)</span>
                <div className="flex flex-wrap gap-1.5">
                  {LEVEL_OPTIONS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setLevelBand(levelBand === lvl ? '' : lvl);
                      }}
                      className={`min-h-[36px] px-3 py-1.5 rounded-xl border font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        levelBand === lvl
                          ? 'bg-[#25D366] border-[#25D366] text-slate-950'
                          : 'bg-[#101C34] border-slate-700 text-slate-200 hover:border-emerald-500/60'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <span className="font-bold text-slate-200 block">Subject or Focus (optional)</span>
                <div className="flex flex-wrap gap-1.5">
                  {SUBJECT_OPTIONS.map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setSubject(subject === sub ? '' : sub);
                      }}
                      className={`min-h-[36px] px-3 py-1.5 rounded-xl border font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        subject === sub
                          ? 'bg-[#84E000] border-[#84E000] text-slate-950'
                          : 'bg-[#101C34] border-slate-700 text-slate-200 hover:border-lime-500/60'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>

              {/* Format */}
              <div className="space-y-1.5">
                <span className="font-bold text-slate-200 block">Preferred Format</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'either', label: 'Either' },
                      { id: 'online', label: 'Online Live' },
                      { id: 'physical', label: 'In-Person' }
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setSessionMode(opt.id);
                      }}
                      className={`min-h-[40px] px-2 rounded-xl border font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        sessionMode === opt.id
                          ? 'bg-[#183329] border-[#25D366] text-emerald-200'
                          : 'bg-[#101C34] border-slate-700 text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="wa-quick-name" className="font-bold text-slate-300 block mb-1">
                    Your Name (optional)
                  </label>
                  <input
                    id="wa-quick-name"
                    type="text"
                    value={requesterName}
                    onChange={(e) => setRequesterName(e.target.value)}
                    placeholder="e.g. Mrs. Okafor"
                    maxLength={120}
                    className="w-full min-h-[40px] px-3 rounded-xl bg-[#101C34] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#25D366]"
                  />
                </div>
                <div>
                  <label htmlFor="wa-quick-contact" className="font-bold text-slate-300 block mb-1">
                    Phone / Email (optional)
                  </label>
                  <input
                    id="wa-quick-contact"
                    type="text"
                    value={requesterContact}
                    onChange={(e) => setRequesterContact(e.target.value)}
                    placeholder="0803..."
                    maxLength={150}
                    className="w-full min-h-[40px] px-3 rounded-xl bg-[#101C34] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#25D366]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="wa-quick-note" className="font-bold text-slate-300 block mb-1">
                  Area or Preferred Day/Time (optional)
                </label>
                <input
                  id="wa-quick-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. GRA Benin City, weekday evenings"
                  maxLength={300}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-[#101C34] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#25D366]"
                />
              </div>

              <div className="pt-1 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleLaunch(false)}
                  className="w-full min-h-[46px] px-4 rounded-2xl bg-[#25D366] hover:bg-[#20c05c] text-slate-950 font-black text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20 cursor-pointer active:scale-[0.98] transition-transform"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Continue on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleLaunch(true)}
                  className="w-full min-h-[40px] px-4 rounded-xl bg-transparent hover:bg-white/5 text-slate-300 font-semibold text-xs cursor-pointer"
                >
                  Skip &amp; Open WhatsApp Now
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

interface WhatsAppFloatingQuickButtonProps {
  onOpenSheet: () => void;
  /** Offset slightly higher when bottom nav bar is visible */
  elevated?: boolean;
}

export const WhatsAppFloatingQuickButton: React.FC<WhatsAppFloatingQuickButtonProps> = ({
  onOpenSheet,
  elevated = false
}) => {
  return (
    <button
      type="button"
      onClick={() => {
        playSound.tileTap();
        onOpenSheet();
      }}
      aria-label="Book a tutor on WhatsApp"
      title={`Book a tutor on WhatsApp (${SUPPORT_WHATSAPP_NUMBER})`}
      className={`fixed right-3 sm:right-5 z-[60] min-h-[46px] h-[46px] pl-3.5 pr-4 rounded-full bg-[#142B22] hover:bg-[#19382c] border border-[#25D366]/70 text-emerald-100 shadow-[0_10px_28px_rgba(0,0,0,0.45)] flex items-center gap-2 text-xs font-black transition-transform active:scale-95 cursor-pointer whitespace-nowrap ${
        elevated ? 'bottom-[78px] sm:bottom-6' : 'bottom-4 sm:bottom-6'
      }`}
    >
      <span className="w-6 h-6 rounded-full bg-[#25D366] text-slate-950 flex items-center justify-center shrink-0">
        <MessageCircle className="w-3.5 h-3.5 fill-current" />
      </span>
      <span className="hidden sm:inline">Book Tutor</span>
      <span className="sm:hidden">Tutor</span>
    </button>
  );
};

export const WhatsAppBookingToastHost: React.FC = () => {
  const [toast, setToast] = useState<{ referenceCode: string; tutorName?: string } | null>(null);

  useEffect(() => {
    let timer: number | undefined;
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ referenceCode: string; tutorName?: string }>).detail;
      if (!detail?.referenceCode) return;
      setToast(detail);
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => setToast(null), 4200);
    };
    window.addEventListener(WA_BOOKING_TOAST_EVENT, handler);
    return () => {
      window.removeEventListener(WA_BOOKING_TOAST_EVENT, handler);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[160] max-w-[92vw] px-4 py-2.5 rounded-2xl bg-[#10261E] border border-[#25D366]/65 text-emerald-100 text-xs font-bold shadow-2xl flex items-center gap-2 pointer-events-none"
        >
          <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
          <span className="truncate">
            Opening WhatsApp{toast.tutorName ? ` for ${toast.tutorName}` : ''} · Ref{' '}
            <span className="font-mono text-white">{toast.referenceCode}</span> saved
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
