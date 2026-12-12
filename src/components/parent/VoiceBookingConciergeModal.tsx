import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mic,
  MicOff,
  Send,
  X,
  Volume2,
  VolumeX,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  ChevronRight,
  Radio,
  MapPin,
  Clock,
  Wallet
} from 'lucide-react';
import { playSound } from '../../utils/audioSynthesis';
import { NairaText } from '../../utils/currency';
import { calculateDynamicBookingSplit, type LessonMode } from '../../utils/zonePricing';

interface VoiceBookingConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookingConfirmed?: (quote: any) => void;
  defaultZoneId?: string;
}

export const VoiceBookingConciergeModal: React.FC<VoiceBookingConciergeModalProps> = ({
  isOpen,
  onClose,
  onBookingConfirmed,
  defaultZoneId = 'egbaen_market_core'
}) => {
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [spokenResponse, setSpokenResponse] = useState<string | null>(null);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [quote, setQuote] = useState<any>(null);
  const [readAloud, setReadAloud] = useState(true);

  // Web Speech Recognition reference
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-NG'; // Nigerian English locale

        recognition.onresult = (event: any) => {
          const transcript = Array.from(event.results)
            .map((r: any) => r[0].transcript)
            .join('');
          setInputText(transcript);
        };

        recognition.onerror = (err: any) => {
          console.warn('[SpeechRecognition] error:', err);
          setIsRecording(false);
        };

        recognition.onend = () => {
          setIsRecording(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  const toggleRecording = () => {
    playSound.tileTap();
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in this browser. Please type your request.');
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      setInputText('');
      setSpokenResponse(null);
      setQuote(null);
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (err) {
        console.warn('Speech recognition start failed:', err);
      }
    }
  };

  const handleSend = async (messageText?: string) => {
    const query = (messageText || inputText).trim();
    if (!query) return;

    playSound.tileTap();
    setIsProcessing(true);
    setSpokenResponse(null);

    try {
      const response = await fetch('/api/parent/booking-concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          parentContext: {
            zoneId: defaultZoneId
          }
        })
      });

      const data = await response.json();
      if (data.success) {
        setExtractedData(data.extracted);
        setQuote(data.quote);
        setSpokenResponse(data.spokenResponse);

        // Read aloud with Web Speech Synthesis if enabled
        if (readAloud && typeof window !== 'undefined' && window.speechSynthesis) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(data.spokenResponse);
          utterance.rate = 1.0;
          utterance.pitch = 1.0;
          window.speechSynthesis.speak(utterance);
        }
      }
    } catch (err) {
      console.error('[Concierge Error]', err);
      setSpokenResponse('Sorry, I could not process your request right now. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleToggleDuration = (newDuration: 30 | 60) => {
    playSound.tileTap();
    if (!extractedData || !quote) return;
    const isOnline = Boolean(extractedData.serviceFormat?.startsWith('ONLINE'));
    const newQuote = calculateDynamicBookingSplit({
      zoneTier: quote.zoneTier,
      gradeCategory: extractedData.classLevel,
      mode: extractedData.serviceFormat as LessonMode,
      distanceKm: quote.distanceKm || 0.0,
      isOnline,
      durationMin: newDuration
    });
    setQuote({
      ...quote,
      durationMin: newQuote.durationMin,
      pricePerStudentNaira: newQuote.pricePerStudentNaira,
      tuitionGrossNaira: newQuote.tuitionGrossNaira,
      transportFeeNaira: newQuote.transportFeeNaira,
      commissionRatePercent: newQuote.commissionRatePercent,
      platformFeeNaira: newQuote.platformFeeNaira,
      tutorNetNaira: newQuote.tutorTotalNetNaira,
      rateCardId: newQuote.rateCardId
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-lg bg-[#0F172A] border border-violet-500/40 rounded-3xl p-5 sm:p-6 shadow-2xl relative overflow-hidden text-white space-y-4"
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-violet-300">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-black text-base text-white">Voice &amp; Text Booking Concierge</h3>
              <p className="text-[11px] text-slate-400">Speak in English or Pidgin · Instant Benin rate card quote</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                setReadAloud(!readAloud);
              }}
              className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white transition cursor-pointer"
              title={readAloud ? 'Mute Speech Read-Aloud' : 'Enable Speech Read-Aloud'}
            >
              {readAloud ? <Volume2 className="w-4 h-4 text-violet-400" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                if (typeof window !== 'undefined' && window.speechSynthesis) {
                  window.speechSynthesis.cancel();
                }
                onClose();
              }}
              className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Query Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-[11px]">
          {[
            'Primary 3 Maths Pod near Egbaen Market',
            'Female tutor for KG 2 Phonics in Ugbowo',
            'Offline 1-on-1 Walk-In for Primary 5',
            'WAEC Exam Prep in GRA'
          ].map(chip => (
            <button
              key={chip}
              type="button"
              onClick={() => {
                setInputText(chip);
                handleSend(chip);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-violet-500/60 text-slate-300 hover:text-white transition whitespace-nowrap cursor-pointer shrink-0"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Spoken Response Banner */}
        {spokenResponse && (
          <div className="p-3.5 rounded-2xl bg-violet-950/60 border border-violet-500/40 text-xs text-violet-100 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-white block">Concierge Advice:</span>
              <p className="leading-relaxed">{spokenResponse}</p>
            </div>
          </div>
        )}

        {/* Structured Rate Card Quote */}
        {quote && extractedData && (() => {
          const modeStr = String(quote.mode || extractedData.serviceFormat || '');
          const isPod = modeStr.includes('POD');
          const isExam = modeStr.includes('EXAM_PREP');
          const allowDurationToggle = !isPod && !isExam;

          let quote30 = null;
          let quote60 = null;
          if (allowDurationToggle) {
            try {
              quote30 = calculateDynamicBookingSplit({
                zoneTier: quote.zoneTier,
                gradeCategory: extractedData.classLevel,
                mode: extractedData.serviceFormat as LessonMode,
                distanceKm: quote.distanceKm || 0.0,
                isOnline: Boolean(extractedData.serviceFormat?.startsWith('ONLINE')),
                durationMin: 30
              });
              quote60 = calculateDynamicBookingSplit({
                zoneTier: quote.zoneTier,
                gradeCategory: extractedData.classLevel,
                mode: extractedData.serviceFormat as LessonMode,
                distanceKm: quote.distanceKm || 0.0,
                isOnline: Boolean(extractedData.serviceFormat?.startsWith('ONLINE')),
                durationMin: 60
              });
            } catch (err) {
              console.warn('[Concierge Duration Quote Error]', err);
            }
          }

          return (
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-black text-white">{extractedData.childName} · {extractedData.classLevel}</span>
                <span className="px-2 py-0.5 rounded-lg bg-lime-500/15 text-lime-400 border border-lime-500/30 font-bold uppercase text-[10px]">
                  {quote.zoneTier.replace(/_/g, ' ')}
                </span>
              </div>

              {/* 30m vs 60m interactive duration chips */}
              {allowDurationToggle && quote30 && quote60 && (
                <div className="space-y-1.5 pt-0.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-300">
                    <span className="font-bold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-lime-400" />
                      <span>Session Duration:</span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      30m = ₦{quote30.pricePerStudentNaira.toLocaleString()} · 60m = ₦{quote60.pricePerStudentNaira.toLocaleString()}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleDuration(30)}
                      className={`py-2 px-3 rounded-xl border text-xs font-black transition cursor-pointer flex items-center justify-between ${
                        quote.durationMin === 30
                          ? 'bg-lime-500/20 border-lime-500 text-lime-300 shadow-sm shadow-lime-500/20'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span>30 Minutes</span>
                      <span className="font-mono">₦{quote30.pricePerStudentNaira.toLocaleString()}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleDuration(60)}
                      className={`py-2 px-3 rounded-xl border text-xs font-black transition cursor-pointer flex items-center justify-between ${
                        quote.durationMin === 60
                          ? 'bg-lime-500/20 border-lime-500 text-lime-300 shadow-sm shadow-lime-500/20'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span>60 Minutes</span>
                      <span className="font-mono">₦{quote60.pricePerStudentNaira.toLocaleString()}</span>
                    </button>
                  </div>
                </div>
              )}

              {isPod && (
                <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5 font-bold text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Study Pod Duration</span>
                  </span>
                  <span className="font-mono text-amber-300 font-bold">60 Mins Standard (₦{quote.pricePerStudentNaira.toLocaleString()}/kid)</span>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Tuition Rate</span>
                  <span className="font-black text-white font-mono">
                    ₦{quote.pricePerStudentNaira.toLocaleString()}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Transport</span>
                  <span className="font-black text-lime-400 font-mono">
                    ₦{quote.transportFeeNaira.toLocaleString()}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Duration</span>
                  <span className="font-black text-white">{quote.durationMin} mins</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Platform Fee</span>
                  <span className="font-black text-white">{quote.commissionRatePercent}%</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-lime-400" />
                  <span>4-Digit Check-In PIN Required at Start</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    if (onBookingConfirmed) onBookingConfirmed(quote);
                    onClose();
                  }}
                  className="px-4 py-2 rounded-xl bg-[#84CC16] hover:bg-lime-400 text-slate-950 font-black text-xs transition cursor-pointer flex items-center gap-1"
                >
                  <span>Proceed to Escrow Hold</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })()}

        {/* Input Bar with Mic & Send */}
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-2xl p-2 relative">
          <button
            type="button"
            onClick={toggleRecording}
            className={`p-3 rounded-xl transition cursor-pointer shrink-0 ${
              isRecording
                ? 'bg-rose-500 text-white animate-pulse'
                : 'bg-slate-800 text-violet-400 hover:bg-slate-700'
            }`}
            title={isRecording ? 'Stop Recording' : 'Start Voice Input'}
          >
            {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <input
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') handleSend();
            }}
            placeholder={
              isRecording
                ? 'Listening to your voice...'
                : 'Speak or type e.g. "Primary 2 Maths tutor near Egbaen"'
            }
            className="w-full bg-transparent text-sm text-white placeholder-slate-400 outline-none px-2"
          />

          <button
            type="button"
            onClick={() => handleSend()}
            disabled={!inputText.trim() || isProcessing}
            className="p-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white transition cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
