import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  Instagram,
  MessageCircle,
  Share2,
  Sparkles,
  Users,
  Video,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { SharePayload } from '../../types';
import { playSound, triggerHaptic } from '../../utils/audioSynthesis';
import {
  buildAppInviteShareText,
  buildFacebookShareUrl,
  buildShareMessageText,
  buildWhatsAppShareUrl,
  buildXShareUrl,
  generateVibrantShareCardDataUrl,
  getAppShareUrl
} from '../../utils/shareUtils';
import { useBackHandler } from '../../lib/backNavigation';

export const ShareProgressModal: React.FC = () => {
  const { isShareModalOpen, activeSharePayload, closeShareModal } = useApp();
  const shouldReduceMotion = useReducedMotion();

  const [shareMode, setShareMode] = useState<'progress' | 'app'>('app');
  const [customNote, setCustomNote] = useState<string>('');
  const [cardPreviewUrl, setCardPreviewUrl] = useState<string | null>(null);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);
  const [copiedFlag, setCopiedFlag] = useState<boolean>(false);

  useBackHandler(isShareModalOpen, () => closeShareModal(), 'share-progress-modal');

  useEffect(() => {
    if (!isShareModalOpen) return;
    setFeedbackToast(null);
    setCopiedFlag(false);
    if (activeSharePayload?.mode === 'progress') {
      setShareMode('progress');
      setCustomNote(activeSharePayload.customMessage || '');
    } else {
      setShareMode('app');
      setCustomNote(activeSharePayload?.customMessage || '');
    }
  }, [isShareModalOpen, activeSharePayload]);

  const effectivePayload: SharePayload = useMemo(() => {
    if (shareMode === 'app') {
      return {
        mode: 'app',
        title: activeSharePayload?.title || 'Invite Friends to Student Companion',
        headline: 'Join Student Companion — Learn, Catch Up & Shine!',
        subtitle:
          'NERDC Lesson Notes, Foundation Reset catch-up milestones in Reading & Maths, CBT practice & vetted Catch-Up Coaches.',
        highlightStat: '7-Day Free Preview · Primary to SS 3',
        customMessage: customNote.trim() || undefined,
        sourceContext: activeSharePayload?.sourceContext || 'share_modal_app'
      };
    }

    return {
      mode: 'progress',
      title: activeSharePayload?.title || 'Share My Learning Progress',
      headline: activeSharePayload?.headline || 'New Learning Milestone Reached!',
      subtitle:
        activeSharePayload?.subtitle ||
        'Building stronger Reading & Basic Maths foundations step by step on Student Companion.',
      highlightStat: activeSharePayload?.highlightStat,
      customMessage: customNote.trim() || undefined,
      sourceContext: activeSharePayload?.sourceContext || 'share_modal_progress'
    };
  }, [shareMode, activeSharePayload, customNote]);

  const messageText = useMemo(
    () => buildShareMessageText(effectivePayload, getAppShareUrl()),
    [effectivePayload]
  );

  useEffect(() => {
    if (!isShareModalOpen) return;
    const url = generateVibrantShareCardDataUrl(effectivePayload);
    setCardPreviewUrl(url);
  }, [isShareModalOpen, effectivePayload]);

  const copyTextSafe = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }
    try {
      const el = document.createElement('textarea');
      el.value = text;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      return true;
    } catch {
      return false;
    }
  };

  const triggerDownloadCard = () => {
    const dataUrl = cardPreviewUrl || generateVibrantShareCardDataUrl(effectivePayload);
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `student-companion-${shareMode === 'app' ? 'invite' : 'milestone'}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleCopyAll = async () => {
    playSound.correct();
    triggerHaptic('light');
    await copyTextSafe(messageText);
    setCopiedFlag(true);
    setFeedbackToast('Invite note & link copied! Paste into any chat or post.');
    setTimeout(() => setCopiedFlag(false), 2500);
  };

  const handleInstagramOrTikTokShare = async (platform: 'Instagram' | 'TikTok') => {
    playSound.correct();
    triggerHaptic('medium');
    await copyTextSafe(messageText);
    triggerDownloadCard();
    setCopiedFlag(true);
    setFeedbackToast(
      `Caption copied & bright 1080x1080 share card downloaded! Open ${platform} to post it in one tap.`
    );
  };

  const handleNativeShare = async () => {
    playSound.tileTap();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: effectivePayload.headline,
          text: messageText,
          url: getAppShareUrl()
        });
        playSound.correct();
        return;
      } catch {
        // User cancelled or unsupported
      }
    }
    await handleCopyAll();
  };

  return (
    <AnimatePresence>
      {isShareModalOpen && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-progress-title"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 20 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring' as const, stiffness: 320, damping: 24 }}
            className="w-full max-w-lg rounded-3xl bg-gradient-to-b from-[#111E38] to-[#081020] border-2 border-[#84E000]/65 shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden text-slate-100 max-h-[92vh] flex flex-col"
          >
            {/* Bright Electric Lime + Orange Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-[#84E000] via-[#A3E635] to-[#FF5B00] text-slate-950 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-slate-950/15 flex items-center justify-center shrink-0">
                  <Share2 className="w-5 h-5 text-slate-950" />
                </div>
                <div className="min-w-0">
                  <h2 id="share-progress-title" className="text-base font-black text-slate-950 leading-tight truncate">
                    Share Wins &amp; Invite Friends
                  </h2>
                  <p className="text-[11px] font-bold text-slate-950/85 truncate">
                    WhatsApp · TikTok · Instagram · Facebook · X
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  closeShareModal();
                }}
                aria-label="Close share modal"
                className="w-9 h-9 rounded-xl bg-slate-950/15 hover:bg-slate-950/25 flex items-center justify-center text-slate-950 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4">
              {/* Toggle: Share Progress Win vs Share App Alone */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#070E1C] border border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    setShareMode('progress');
                  }}
                  className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    shareMode === 'progress'
                      ? 'bg-gradient-to-r from-[#FF5B00] to-[#FF7A00] text-white shadow-md'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Award className="w-4 h-4 shrink-0" />
                  <span>Share Progress Win</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    setShareMode('app');
                  }}
                  className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    shareMode === 'app'
                      ? 'bg-[#84E000] text-slate-950 shadow-md'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Share App Invite</span>
                </button>
              </div>

              {/* Vibrant Share Card Preview */}
              <div className="rounded-2xl bg-[#0B1426] border border-slate-800 p-3 flex flex-col sm:flex-row items-center gap-3.5">
                {cardPreviewUrl && (
                  <img
                    src={cardPreviewUrl}
                    alt="Student Companion share card preview"
                    className="w-28 h-28 rounded-2xl border-2 border-[#84E000]/50 object-cover shrink-0 shadow-lg"
                  />
                )}
                <div className="flex-1 min-w-0 space-y-1.5 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-[#84E000] bg-[#84E000]/15 border border-[#84E000]/40 px-2 py-0.5 rounded-lg">
                    <Sparkles className="w-3 h-3" />
                    <span>{shareMode === 'app' ? 'Invite Note + Join Link' : 'Progress Card Ready'}</span>
                  </div>
                  <h3 className="text-sm font-black text-white leading-snug">
                    {effectivePayload.headline}
                  </h3>
                  <p className="text-[11px] text-slate-300 line-clamp-2 leading-snug">
                    {effectivePayload.subtitle}
                  </p>
                </div>
              </div>

              {/* Editable Share Note Preview */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[11px] font-black uppercase tracking-wider text-slate-300">
                    WhatsApp &amp; Social Message Preview
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setCustomNote(shareMode === 'app' ? buildAppInviteShareText() : '');
                    }}
                    className="text-[11px] font-bold text-[#84E000] hover:underline cursor-pointer"
                  >
                    Reset Default Note
                  </button>
                </div>
                <textarea
                  rows={4}
                  value={customNote || messageText}
                  onChange={(e) => setCustomNote(e.target.value)}
                  className="w-full p-3 rounded-2xl bg-[#070E1C] border border-slate-700 focus:border-[#84E000] text-xs text-slate-200 leading-relaxed focus:outline-none resize-none"
                />
              </div>

              {/* Bright Channel Share Grid */}
              <div className="space-y-2">
                <div className="text-[11px] font-black uppercase tracking-wider text-slate-300">
                  Choose Where to Share
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {/* WhatsApp (Primary bright lime) */}
                  <a
                    href={buildWhatsAppShareUrl(effectivePayload)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      playSound.correct();
                      triggerHaptic('medium');
                    }}
                    className="min-h-[46px] px-3 py-2.5 rounded-2xl bg-[#25D366] hover:bg-[#2be06f] text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-[#25D366]/25 transition-transform active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>WhatsApp</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>

                  {/* X / Twitter */}
                  <a
                    href={buildXShareUrl(effectivePayload)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playSound.tilePop(1)}
                    className="min-h-[46px] px-3 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border-2 border-slate-600 text-white font-black text-xs flex items-center justify-center gap-1.5 transition-transform active:scale-95"
                  >
                    <span className="font-mono font-black">𝕏</span>
                    <span>Post on X</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>

                  {/* Facebook */}
                  <a
                    href={buildFacebookShareUrl(effectivePayload)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playSound.tilePop(2)}
                    className="min-h-[46px] px-3 py-2.5 rounded-2xl bg-[#1877F2] hover:bg-[#2884fa] text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md transition-transform active:scale-95"
                  >
                    <span>Facebook</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>

                  {/* Instagram (Caption Copy + Card PNG Download) */}
                  <button
                    type="button"
                    onClick={() => void handleInstagramOrTikTokShare('Instagram')}
                    className="min-h-[46px] px-3 py-2.5 rounded-2xl bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:brightness-110 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-transform active:scale-95"
                  >
                    <Instagram className="w-4 h-4 shrink-0" />
                    <span>Instagram Card</span>
                  </button>

                  {/* TikTok (Caption Copy + Card PNG Download) */}
                  <button
                    type="button"
                    onClick={() => void handleInstagramOrTikTokShare('TikTok')}
                    className="min-h-[46px] px-3 py-2.5 rounded-2xl bg-gradient-to-r from-[#00F2EA] to-[#FF0050] hover:brightness-110 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-transform active:scale-95"
                  >
                    <Video className="w-4 h-4 shrink-0" />
                    <span>TikTok Card</span>
                  </button>

                  {/* Download Card PNG */}
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      triggerDownloadCard();
                      setFeedbackToast('1080x1080 share card image saved!');
                    }}
                    className="min-h-[46px] px-3 py-2.5 rounded-2xl bg-[#FF5B00] hover:bg-[#FF6E1A] text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-transform active:scale-95"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>Save Image</span>
                  </button>
                </div>

                {/* Copy Note & Native Share Row */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => void handleCopyAll()}
                    className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {copiedFlag ? <Check className="w-4 h-4 text-[#84E000]" /> : <Copy className="w-4 h-4 text-[#84E000]" />}
                    <span>{copiedFlag ? 'Copied Note & Link!' : 'Copy Invite Note & Link'}</span>
                  </button>

                  {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                    <button
                      type="button"
                      onClick={() => void handleNativeShare()}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-[#84E000] hover:bg-[#9AF214] text-slate-950 text-xs font-black inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>Device Share</span>
                    </button>
                  )}
                </div>
              </div>

              {feedbackToast && (
                <div className="p-3 rounded-xl bg-[#142B22] border border-[#84E000]/60 text-xs text-[#84E000] font-bold flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{feedbackToast}</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
