import React, { useState } from 'react';
import {
  MapPin,
  Users,
  BookOpen,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  Bookmark,
  Sparkles,
  LogIn,
  Target,
  Share2,
  MessageCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BENIN_ZONES_CONFIG, getAllBeninZones } from '../../utils/zonePricing';
import rateCardData from '../../config/rateCard.json';
import { TutorDiscovery } from '../student/TutorDiscovery';
import { FoundationResetWorkspace } from '../foundation/FoundationResetWorkspace';
import { playSound, triggerHaptic } from '../../utils/audioSynthesis';

type ParentBrowseTab = 'tutors' | 'foundation_reset' | 'zones_rates' | 'sample_preview';

const SAMPLE_QUIZ = [
  {
    q: 'If 3x + 7 = 22, what is the value of x?',
    options: ['3', '5', '7', '9'],
    answer: 1,
    explanation: 'Subtract 7 from both sides: 3x = 15, then divide by 3 to get x = 5.'
  },
  {
    q: 'Which organ in the human body pumps oxygenated blood to all tissues?',
    options: ['Lungs', 'Liver', 'Heart', 'Kidney'],
    answer: 2,
    explanation: 'The heart acts as the muscular pump driving systemic and pulmonary circulation.'
  },
  {
    q: 'Choose the correct sentence concord: "Neither the teacher nor the students ___ late."',
    options: ['was', 'were', 'is', 'has been'],
    answer: 1,
    explanation: 'With "neither...nor", the verb agrees with the nearer subject ("students" -> plural "were").'
  }
];

export const ParentGuestPreview: React.FC = () => {
  const {
    setCurrentScreen,
    openSaveProgressModal,
    registeredTutors,
    openShareModal,
    openContactFeedbackModal
  } = useApp();
  const [activeTab, setActiveTab] = useState<ParentBrowseTab>('tutors');
  const [zoneTierTab, setZoneTierTab] = useState<'COMMUNITY_ZONE' | 'STANDARD_URBAN'>('STANDARD_URBAN');
  const [sampleAnswers, setSampleAnswers] = useState<Record<number, number>>({});

  const allZones = getAllBeninZones();
  const selectedTierRates =
    zoneTierTab === 'COMMUNITY_ZONE'
      ? rateCardData.zone_tiers.COMMUNITY_ZONE
      : rateCardData.zone_tiers.STANDARD_URBAN;

  return (
    <div className="flex-1 min-h-0 w-full flex flex-col bg-[#081020] text-white overflow-hidden">
      <header className="px-4 py-3 bg-[#0E1A33] border-b border-slate-800 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              setCurrentScreen('landing');
            }}
            aria-label="Back to portal grid"
            className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-black text-white truncate">
              Parent Discovery · Instant Preview
            </h1>
            <p className="text-[11px] text-slate-400 truncate">
              Browse Tutors · Benin Zones · Official Rate Cards · Sample Quizzes
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              openShareModal({ mode: 'app', sourceContext: 'parent_guest_preview' });
            }}
            aria-label="Share App"
            title="Share App"
            className="min-h-[38px] px-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-[#84E000]/40 text-[#84E000] text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Share</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              openContactFeedbackModal('parent_guest_preview');
            }}
            aria-label="Contact or Feedback"
            title="Contact & Feedback"
            className="min-h-[38px] px-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-[#FF5B00]/40 text-orange-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#FF5B00]" />
            <span className="hidden sm:inline">Feedback</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              openSaveProgressModal(
                'Save your favourite tutors, track your child’s progress, and book lessons with just your Phone/WhatsApp and a 4-digit PIN.',
                'parent'
              );
            }}
            className="px-3.5 py-2 rounded-xl bg-[#84E000] hover:bg-[#A3E635] text-slate-950 text-xs font-black flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Save / Sign In</span>
          </button>
        </div>
      </header>

      <div className="px-4 py-2.5 bg-[#0B1426] border-b border-slate-800/80 shrink-0">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-[#060C18] rounded-2xl border border-slate-800">
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              setActiveTab('tutors');
            }}
            className={`py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'tutors' ? 'bg-[#FF5B00] text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Tutors ({registeredTutors.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              setActiveTab('foundation_reset');
            }}
            className={`py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'foundation_reset'
                ? 'bg-gradient-to-r from-[#FF5B00] to-[#84E000] text-slate-950 font-black shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Target className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Foundation Reset</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              setActiveTab('zones_rates');
            }}
            className={`py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'zones_rates' ? 'bg-[#84E000] text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Zones &amp; Rates</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              setActiveTab('sample_preview');
            }}
            className={`py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'sample_preview' ? 'bg-[#FF5B00] text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Sample Quiz</span>
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto">
        {activeTab === 'tutors' && <TutorDiscovery />}
        {activeTab === 'foundation_reset' && (
          <FoundationResetWorkspace sourceContext="parent_guest_foundation" />
        )}

        {activeTab === 'zones_rates' && (
          <div className="max-w-3xl mx-auto p-4 sm:p-5 space-y-5 pb-12">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-black text-white">Official Benin City Tutor Rate Cards</h2>
                  <p className="text-xs text-slate-400">
                    Transparent hourly &amp; study-pod pricing across Nursery/KG, Primary, JSS 1–SS 3, and WAEC/NECO/JAMB.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 p-1 bg-slate-900 rounded-xl border border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setZoneTierTab('STANDARD_URBAN');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      zoneTierTab === 'STANDARD_URBAN' ? 'bg-[#FF5B00] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Standard Urban
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setZoneTierTab('COMMUNITY_ZONE');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      zoneTierTab === 'COMMUNITY_ZONE' ? 'bg-[#84E000] text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Community Zone
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#0E1A33] border border-slate-800 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-black text-[#84E000]">{selectedTierRates.label}</span>
                  <span className="text-slate-400 font-mono">
                    Max dispatch: {selectedTierRates.max_offline_dispatch_km} km
                  </span>
                </div>

                <div className="divide-y divide-slate-800/80">
                  {selectedTierRates.rates.map((r: any) => (
                    <div key={r.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                      <div className="space-y-0.5">
                        <div className="font-bold text-white">
                          {r.label || `${r.grades.join(' / ')} · ${r.mode.replace(/_/g, ' ')}`}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {r.duration_min} mins {r.max_students ? `· Up to ${r.max_students} students` : '· 1-on-1 Session'}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-sm font-black font-mono text-[#84E000]">
                          ₦{Number(r.price_per_student).toLocaleString()}
                        </span>
                        <span className="block text-[10px] text-slate-400">per student</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <h3 className="text-base font-black text-white">
                  Benin City Coverage Corridors ({allZones.length} Micro-Zones)
                </h3>
                <p className="text-xs text-slate-400">
                  Tutors are auto-matched to parents living along the same corridor for safe, punctual sessions.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BENIN_ZONES_CONFIG.corridor_groups.map((corridor) => {
                  const zones = allZones.filter((z) => z.corridor === corridor);
                  return (
                    <div key={corridor} className="p-3.5 rounded-2xl bg-[#0E1A33] border border-slate-800 space-y-1.5">
                      <div className="text-xs font-black text-[#FF5B00]">{corridor}</div>
                      <div className="space-y-1">
                        {zones.map((z) => (
                          <div key={z.id} className="text-[11px] text-slate-300 flex items-center justify-between gap-2">
                            <span>{z.name}</span>
                            <span className="text-[10px] text-slate-500 font-mono">
                              {z.zone_tier === 'STANDARD_URBAN' ? 'Urban' : 'Community'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sample_preview' && (
          <div className="max-w-2xl mx-auto p-4 sm:p-5 space-y-4 pb-12">
            <div className="p-4 rounded-2xl bg-[#0E1A33] border border-[#84CC16]/40 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#84E000]">
                <Sparkles className="w-4 h-4" />
                <span>Interactive NERDC &amp; WAEC Sample Preview</span>
              </div>
              <h2 className="text-lg font-black text-white">
                Try how Student Companion teaches &amp; grades instantly
              </h2>
              <p className="text-xs text-slate-300">
                Tap an answer below to test instant Chief Examiner explanations—no sign-up required.
              </p>
            </div>

            {SAMPLE_QUIZ.map((item, idx) => {
              const picked = sampleAnswers[idx];
              const answered = picked !== undefined;
              const isRight = picked === item.answer;

              return (
                <div key={idx} className="p-4 rounded-2xl bg-[#0E1A33] border border-slate-800 space-y-3">
                  <p className="text-sm font-bold text-white">
                    {idx + 1}. {item.q}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {item.options.map((opt, optIdx) => {
                      const isSelected = picked === optIdx;
                      const showCorrect = answered && optIdx === item.answer;
                      const showWrong = answered && isSelected && !isRight;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => {
                            if (optIdx === item.answer) {
                              playSound.correct();
                              triggerHaptic('light');
                            } else {
                              playSound.buzz();
                            }
                            setSampleAnswers((prev) => ({ ...prev, [idx]: optIdx }));
                          }}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold text-left border transition-all cursor-pointer ${
                            showCorrect
                              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                              : showWrong
                              ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                              : 'bg-[#081020] border-slate-700 hover:border-[#FF5B00] text-slate-200'
                          }`}
                        >
                          {String.fromCharCode(65 + optIdx)}. {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#84E000] shrink-0 mt-0.5" />
                      <span>{item.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}

            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FF5B00]/15 to-[#84CC16]/15 border border-[#84CC16]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="text-sm font-black text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#84E000]" />
                  <span>Ready to save tutor bookmarks or link your ward?</span>
                </div>
                <p className="text-xs text-slate-300">
                  Save your Parent account in 10 seconds with Phone/WhatsApp + 4-digit PIN.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  openSaveProgressModal(
                    'Create your lightweight Parent profile with Phone/WhatsApp + 4-digit PIN to save bookmarks and book verified tutors.',
                    'parent'
                  );
                }}
                className="px-4 py-2.5 rounded-xl bg-[#84E000] hover:bg-[#A3E635] text-slate-950 text-xs font-black flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Save with Phone &amp; PIN</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
