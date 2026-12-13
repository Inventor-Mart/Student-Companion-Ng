import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  ExternalLink,
  HeartHandshake,
  MessageCircle,
  Send,
  Sparkles,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { FeedbackCategory } from '../../types';
import { playSound, triggerHaptic } from '../../utils/audioSynthesis';
import {
  SUPPORT_WHATSAPP_NUMBER,
  buildSupportWhatsAppUrl
} from '../../utils/shareUtils';
import { useBackHandler } from '../../lib/backNavigation';

const CATEGORIES: Array<{ id: FeedbackCategory; label: string }> = [
  { id: 'foundation_reset', label: 'Foundation Reset' },
  { id: 'suggestion', label: 'Suggestion' },
  { id: 'tutor_question', label: 'Catch-Up Mentor Help' },
  { id: 'issue', label: 'Report Issue' },
  { id: 'general', label: 'General Question' }
];

export const ContactFeedbackModal: React.FC = () => {
  const {
    isContactFeedbackOpen,
    closeContactFeedbackModal,
    contactFeedbackSource,
    submitUserFeedback,
    currentUserProfile,
    student
  } = useApp();

  const shouldReduceMotion = useReducedMotion();

  const [category, setCategory] = useState<FeedbackCategory>('suggestion');
  const [userName, setUserName] = useState<string>('');
  const [contactInfo, setContactInfo] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedOk, setSubmittedOk] = useState<boolean>(false);

  useBackHandler(
    isContactFeedbackOpen,
    () => closeContactFeedbackModal(),
    'contact-feedback-modal'
  );

  useEffect(() => {
    if (!isContactFeedbackOpen) return;
    setSubmittedOk(false);
    setErrorMsg(null);
    setMessage('');
    if (contactFeedbackSource?.includes('foundation')) {
      setCategory('foundation_reset');
    } else {
      setCategory('suggestion');
    }
    setUserName(currentUserProfile?.fullName || student?.name || '');
    setContactInfo(
      currentUserProfile?.phone ||
        currentUserProfile?.parentData?.phone ||
        currentUserProfile?.tutorData?.phone ||
        currentUserProfile?.email ||
        ''
    );
  }, [isContactFeedbackOpen, contactFeedbackSource, currentUserProfile, student?.name]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      playSound.buzz();
      setErrorMsg('Please type your message or suggestion first.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);
    playSound.tileTap();
    triggerHaptic('medium');

    try {
      const res = await submitUserFeedback({
        userName: userName.trim() || 'Student Companion Visitor',
        contactInfo: contactInfo.trim() || undefined,
        category,
        message: message.trim(),
        sourceScreen: contactFeedbackSource
      });
      if (res.success) {
        playSound.correct();
        setSubmittedOk(true);
      } else {
        playSound.buzz();
        setErrorMsg(res.error || 'Could not send message right now.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappPrefill = `Hello Student Companion Support (${SUPPORT_WHATSAPP_NUMBER}),\nTopic: ${
    CATEGORIES.find((c) => c.id === category)?.label || 'General'
  }${userName.trim() ? `\nFrom: ${userName.trim()}` : ''}\n\n${
    message.trim() || 'I would like to share feedback or ask about Student Companion.'
  }`;

  return (
    <AnimatePresence>
      {isContactFeedbackOpen && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-feedback-title"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 20 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring' as const, stiffness: 320, damping: 24 }}
            className="w-full max-w-md rounded-3xl bg-gradient-to-b from-[#111E38] to-[#0B1426] border-2 border-[#FF5B00]/60 shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden text-slate-100 max-h-[90vh] flex flex-col"
          >
            {/* Bright Orange & Lime Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-[#FF5B00] via-[#FF6E1A] to-[#84CC16] text-slate-950 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-slate-950/15 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5 text-slate-950" />
                </div>
                <div className="min-w-0">
                  <h2 id="contact-feedback-title" className="text-base font-black text-slate-950 leading-tight truncate">
                    Contact, Suggestion &amp; Feedback
                  </h2>
                  <p className="text-[11px] font-bold text-slate-950/85 truncate">
                    Reviewed by our team · Instant WhatsApp support
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  closeContactFeedbackModal();
                }}
                aria-label="Close contact and feedback modal"
                className="w-9 h-9 rounded-xl bg-slate-950/15 hover:bg-slate-950/25 flex items-center justify-center text-slate-950 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4">
              {/* Instant Direct WhatsApp Card */}
              <div className="p-3.5 rounded-2xl bg-[#142B22] border-2 border-[#84E000]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <div className="text-xs font-black text-[#84E000] flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Direct WhatsApp Support</span>
                  </div>
                  <p className="text-[11px] text-slate-200 leading-snug">
                    Message us directly on <strong className="font-mono text-white">{SUPPORT_WHATSAPP_NUMBER}</strong> for quick help.
                  </p>
                </div>
                <a
                  href={buildSupportWhatsAppUrl(whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound.correct()}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#84E000] hover:bg-[#9AF214] text-slate-950 text-xs font-black inline-flex items-center justify-center gap-1.5 shrink-0 transition-transform active:scale-95 shadow-lg shadow-[#84E000]/25"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {submittedOk ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-5 rounded-2xl bg-[#0D1629] border-2 border-[#84E000]/50 text-center space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#84E000]/20 border border-[#84E000]/50 flex items-center justify-center text-[#84E000] mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-black text-white">Message Sent to Team Inbox!</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Thank you for helping us make Student Companion and Foundation Reset better for every child.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 pt-1">
                    <a
                      href={buildSupportWhatsAppUrl(whatsappPrefill)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#84E000] hover:bg-[#9AF214] text-slate-950 text-xs font-black inline-flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Also Send on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        closeContactFeedbackModal();
                      }}
                      className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-slate-300 mb-1.5">
                      What is this about?
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {CATEGORIES.map((c) => {
                        const active = category === c.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              playSound.tileTap();
                              setCategory(c.id);
                            }}
                            className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              active
                                ? 'bg-[#FF5B00] border-orange-300/60 text-white shadow-md shadow-[#FF5B00]/30'
                                : 'bg-[#0B1426] border-slate-700 text-slate-300 hover:border-slate-500'
                            }`}
                          >
                            {c.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-200 mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="e.g. Mrs. Osagie"
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#081020] border border-slate-700 focus:border-[#84E000] text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-200 mb-1">
                        Phone / WhatsApp / Email (optional)
                      </label>
                      <input
                        type="text"
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder="080... or email"
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#081020] border border-slate-700 focus:border-[#84E000] text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-200 mb-1">
                      Your Suggestion, Question or Feedback
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="Tell us what you love, what needs fixing, or how we can help your child catch up..."
                      className="w-full p-3.5 rounded-2xl bg-[#081020] border border-slate-700 focus:border-[#FF5B00] text-xs text-white leading-relaxed focus:outline-none resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="p-2.5 rounded-xl bg-rose-950/80 border border-rose-700 text-rose-200 text-xs font-medium">
                      {errorMsg}
                    </div>
                  )}

                  <div className="flex items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        closeContactFeedbackModal();
                      }}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FF5B00] to-[#E04F00] hover:brightness-110 disabled:opacity-60 text-white text-xs font-black flex items-center justify-center gap-2 shadow-lg shadow-[#FF5B00]/30 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'Sending...' : 'Save for Admin Review'}</span>
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#84E000] shrink-0" />
                    <span>Messages are saved directly for Super Admin review, or you can tap Open WhatsApp above.</span>
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
