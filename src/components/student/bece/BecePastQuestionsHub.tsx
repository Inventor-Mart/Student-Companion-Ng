import React, { useState, useMemo } from 'react';
import { useApp } from '../../../context/AppContext';
import {
  ArrowLeft,
  BookOpen,
  Award,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Loader2,
  Filter,
  Users,
  Compass,
  FileText,
  Calculator,
  Atom,
  Wrench,
  Scale,
  Landmark,
  Briefcase,
  Wheat,
  Lock
} from 'lucide-react';
import {
  streamQuestionsBySubjectAndYear,
  type CloudPastQuestion
} from '../../../services/questionService';
import {
  BECE_ARCHIVE_YEARS,
  BECE_CORE_SUBJECTS
} from '../../../data/becePastQuestionsData';
import { MathText } from '../../../utils/mathFormatter';
import { playSound } from '../../../utils/audioSynthesis';
import { BecePassUnlockModal } from './BecePassUnlockModal';

const SUBJECT_METADATA: Record<string, { desc: string; icon: React.ComponentType<{ className?: string }> }> = {
  'Mathematics': { desc: 'Algebra, Geometry, Mensuration & Arithmetic', icon: Calculator },
  'English Studies': { desc: 'Grammar, Concord, Lexis & Reading Comprehension', icon: BookOpen },
  'Basic Science': { desc: 'Human Biology, Living Things, Matter & Energy', icon: Atom },
  'Basic Technology': { desc: 'Woodwork, Technical Drawing & Electrical Circuits', icon: Wrench },
  'Civic Education': { desc: 'Constitution, Rule of Law & National Integrity', icon: Scale },
  'Social Studies': { desc: 'Family, Socialization, Cultural Heritage & Safety', icon: Landmark },
  'Business Studies': { desc: 'Office Practice, Double-Entry Bookkeeping & Commerce', icon: Briefcase },
  'Agricultural Science': { desc: 'Crop Husbandry, Soil Management & Farm Animals', icon: Wheat }
};

export const BecePastQuestionsHub: React.FC = () => {
  const {
    setActiveStudentTab,
    saveExamResult,
    student,
    isBeceUnlocked
  } = useApp();

  const [selectedSubject, setSelectedSubject] = useState<string>('Mathematics');
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [practiceMode, setPracticeMode] = useState<'study' | 'drill'>('study');
  const [isUnlockModalOpen, setIsUnlockModalOpen] = useState(false);

  // Active session state
  const [isLoadingPaper, setIsLoadingPaper] = useState(false);
  const [paperQuestions, setPaperQuestions] = useState<CloudPastQuestion[]>([]);
  const [paperSource, setPaperSource] = useState<'firestore' | 'cache' | 'bundled'>('bundled');
  const [activeSession, setActiveSession] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [revealedMap, setRevealedMap] = useState<Record<number, boolean>>({});
  const [showSummary, setShowSummary] = useState(false);
  const [sessionStartMs, setSessionStartMs] = useState<number>(Date.now());

  const handleOpenBecePaper = async (subjectToLoad = selectedSubject, yearToLoad = selectedYear) => {
    if (!isBeceUnlocked) {
      playSound.buzz();
      setIsUnlockModalOpen(true);
      return;
    }

    setIsLoadingPaper(true);
    setSelectedSubject(subjectToLoad);
    setSelectedYear(yearToLoad);
    try {
      const result = await streamQuestionsBySubjectAndYear(
        'BECE',
        subjectToLoad,
        yearToLoad
      );
      // Deduplicate by stem so past question sessions never repeat a question
      const seen = new Set<string>();
      const uniqueQuestions: CloudPastQuestion[] = [];
      for (const q of result.questions) {
        const key = String(q.question || '').trim().toLowerCase();
        if (key && !seen.has(key)) {
          seen.add(key);
          uniqueQuestions.push(q);
        }
      }
      setPaperQuestions(uniqueQuestions);
      setPaperSource(result.source);
      setCurrentIdx(0);
      setAnswers({});
      setRevealedMap({});
      setShowSummary(false);
      setSessionStartMs(Date.now());
      setActiveSession(true);
    } finally {
      setIsLoadingPaper(false);
    }
  };

  const scoreStats = useMemo(() => {
    let correct = 0;
    let answered = 0;
    paperQuestions.forEach((q, idx) => {
      if (answers[idx] !== undefined) {
        answered += 1;
        if (answers[idx] === q.correctAnswer) correct += 1;
      }
    });
    const total = paperQuestions.length || 1;
    const percentage = Math.round((correct / total) * 100);
    return { correct, answered, total: paperQuestions.length, percentage };
  }, [paperQuestions, answers]);

  const handleFinishSession = () => {
    setShowSummary(true);
    const elapsedSec = Math.max(10, Math.round((Date.now() - sessionStartMs) / 1000));
    const xpAwarded = Math.min(200, Math.max(20, scoreStats.correct * 10));
    saveExamResult({
      id: `bece_${selectedSubject.replace(/\s+/g, '_')}_${selectedYear}_${Date.now()}`,
      examId: `bece_${selectedYear}`,
      examTitle: `BECE ${selectedYear} ${selectedSubject} Junior WAEC`,
      subject: selectedSubject,
      score: scoreStats.correct,
      totalQuestions: paperQuestions.length,
      percentage: scoreStats.percentage,
      timeSpentSeconds: elapsedSec,
      xpAwarded,
      date: new Date().toISOString(),
      answers: {}
    });
  };

  // ---------------------------------------------------------------------------
  // ACTIVE BECE PRACTICE / STUDY SESSION VIEW
  // ---------------------------------------------------------------------------
  if (activeSession) {
    const currentQ = paperQuestions[currentIdx];

    if (showSummary) {
      return (
        <div className="h-full overflow-y-auto bg-[#080F1E] text-white pb-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            <div className="rounded-3xl bg-[#0F192E] border border-slate-800 p-6 sm:p-8 text-center shadow-xl">
              <div className="w-16 h-16 rounded-2xl bg-[#84CC16]/15 border border-[#84CC16]/40 text-[#84CC16] flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8" />
              </div>
              <span className="text-[11px] font-bold text-amber-300">
                BECE {selectedYear} · {selectedSubject}
              </span>
              <h2 className="text-2xl font-black text-white mt-1">Junior WAEC Practice Complete</h2>
              <div className="text-4xl font-black text-[#84CC16] mt-4 font-mono tabular-nums">
                {scoreStats.correct} / {scoreStats.total}{' '}
                <span className="text-lg text-slate-400">({scoreStats.percentage}%)</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Study the Chief Examiner solutions below to master each Junior Secondary concept.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
                <button
                  onClick={() => {
                    setShowSummary(false);
                    setCurrentIdx(0);
                    setAnswers({});
                    setRevealedMap({});
                    setSessionStartMs(Date.now());
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Retake Paper
                </button>
                <button
                  onClick={() => setActiveSession(false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#84CC16] hover:bg-[#95E022] text-slate-950 text-xs font-bold cursor-pointer transition-colors"
                >
                  Choose Another Subject
                </button>
                <button
                  onClick={() => setActiveStudentTab('tutors')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  <Users className="w-3.5 h-3.5" />
                  Hire 1-on-1 BECE Tutor
                </button>
              </div>
            </div>

            {/* Step-by-Step Questions Review */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                Review Questions &amp; Marking Scheme
              </h3>
              {paperQuestions.map((q, idx) => {
                const userAns = answers[idx];
                const isCorrect = userAns === q.correctAnswer;
                const isAnswered = userAns !== undefined;

                return (
                  <div
                    key={q.id || idx}
                    className={`rounded-2xl p-5 border transition-all ${
                      isCorrect
                        ? 'bg-[#0E1D2A] border-emerald-500/40'
                        : isAnswered
                        ? 'bg-[#20141E] border-rose-500/40'
                        : 'bg-[#0F192E] border-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <span className="text-xs font-mono font-bold text-slate-400">
                        Question {idx + 1}
                      </span>
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                        </span>
                      ) : isAnswered ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-400">
                          <XCircle className="w-3.5 h-3.5" /> Incorrect
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-500">Unanswered</span>
                      )}
                    </div>

                    <div className="text-sm font-medium text-slate-100 leading-relaxed">
                      <MathText text={q.question} />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 text-xs">
                      {q.options.map((opt, optIdx) => {
                        const isThisCorrect = optIdx === q.correctAnswer;
                        const isThisUserChoice = optIdx === userAns;

                        let style = 'bg-slate-900/60 border-slate-800 text-slate-400';
                        if (isThisCorrect) {
                          style = 'bg-emerald-950/70 border-emerald-500/60 text-emerald-300 font-bold';
                        } else if (isThisUserChoice && !isThisCorrect) {
                          style = 'bg-rose-950/70 border-rose-500/60 text-rose-300 line-through';
                        }

                        return (
                          <div
                            key={optIdx}
                            className={`p-2.5 rounded-xl border flex items-center gap-2 ${style}`}
                          >
                            <span className="w-5 h-5 rounded-lg bg-black/40 flex items-center justify-center font-mono text-[10px] shrink-0 font-bold">
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span>{opt}</span>
                          </div>
                        );
                      })}
                    </div>

                    {q.explanation && (
                      <div className="mt-3 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                        <strong className="text-amber-400 font-bold block mb-1">
                          Chief Examiner Derivation:
                        </strong>
                        <MathText text={q.explanation} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    if (!currentQ) {
      return (
        <div className="h-full flex items-center justify-center bg-[#080F1E] text-white p-6">
          <div className="text-center space-y-3">
            <p className="text-sm text-slate-300">No questions available for this paper.</p>
            <button
              onClick={() => setActiveSession(false)}
              className="px-4 py-2 rounded-xl bg-[#84CC16] text-slate-950 font-bold text-xs"
            >
              Return to Catalog
            </button>
          </div>
        </div>
      );
    }

    const currentAnswer = answers[currentIdx];
    const isRevealed = practiceMode === 'study' ? currentAnswer !== undefined : revealedMap[currentIdx];

    return (
      <div className="h-full overflow-y-auto bg-[#080F1E] text-white pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-4 pb-8 space-y-4">
          {/* Top Session Bar */}
          <div className="flex items-center justify-between gap-3 bg-[#0F192E] border border-slate-800 rounded-2xl p-3">
            <button
              onClick={() => setActiveSession(false)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-white cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Catalog</span>
            </button>

            <div className="text-center">
              <div className="text-xs font-bold text-white">
                BECE {selectedYear} · {selectedSubject}
              </div>
              <div className="text-[10px] text-slate-400">
                Question {currentIdx + 1} of {paperQuestions.length}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded-lg">
                {practiceMode === 'study' ? 'Study Mode' : 'Drill Mode'}
              </span>
              <button
                onClick={handleFinishSession}
                className="px-3 py-1 rounded-lg bg-[#84CC16] hover:bg-[#95E022] text-slate-950 font-bold text-xs cursor-pointer transition-colors"
              >
                Submit Paper
              </button>
            </div>
          </div>

          {/* Question Stem Card */}
          <div className="rounded-3xl bg-[#0F192E] border border-slate-800 p-6 space-y-4 shadow-xl">
            {currentQ.passage && (
              <div className="p-4 rounded-2xl bg-[#080F1E] border border-slate-800/80 text-xs text-slate-300 leading-relaxed space-y-1">
                <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block">
                  Comprehension Passage:
                </span>
                <p>{currentQ.passage}</p>
              </div>
            )}

            <div className="text-base sm:text-lg font-semibold text-white leading-relaxed">
              <MathText text={currentQ.question} />
            </div>

            {/* Options */}
            <div className="space-y-2.5 pt-2">
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = currentAnswer === optIdx;
                const isCorrect = optIdx === currentQ.correctAnswer;

                let optClass = 'bg-[#14203D] hover:bg-[#1A2A4E] border-slate-800 text-slate-200';
                if (isRevealed) {
                  if (isCorrect) {
                    optClass = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold';
                  } else if (isSelected && !isCorrect) {
                    optClass = 'bg-rose-950/80 border-rose-500 text-rose-200 line-through';
                  }
                } else if (isSelected) {
                  optClass = 'bg-blue-600 border-blue-400 text-white font-bold';
                }

                return (
                  <button
                    key={optIdx}
                    onClick={() => {
                      if (!isRevealed || practiceMode === 'drill') {
                        setAnswers(prev => ({ ...prev, [currentIdx]: optIdx }));
                      }
                    }}
                    className={`w-full text-left p-3.5 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${optClass}`}
                  >
                    <span className="w-6 h-6 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center font-mono text-xs font-bold shrink-0">
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="text-xs sm:text-sm leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Chief Examiner Explanation Reveal (Study Mode) */}
            {isRevealed && currentQ.explanation && (
              <div className="mt-4 p-4 rounded-2xl bg-[#0B1527] border border-[#84CC16]/40 text-xs text-slate-200 leading-relaxed space-y-1 animate-in fade-in duration-200">
                <div className="flex items-center gap-1.5 text-[#84CC16] font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Official BECE Marking Guide</span>
                </div>
                <div className="pt-1 text-slate-300">
                  <MathText text={currentQ.explanation} />
                </div>
                {currentQ.topic && (
                  <div className="pt-2 text-[10px] text-slate-400 border-t border-slate-800/80">
                    NERDC Syllabus Topic: <span className="text-amber-300 font-semibold">{currentQ.topic}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
              disabled={currentIdx === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-800 text-xs font-bold cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            {/* Quick Question Jump Pill Strip */}
            <div className="hidden sm:flex items-center gap-1 overflow-x-auto max-w-[280px] p-1">
              {paperQuestions.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-6 h-6 rounded-lg text-[10px] font-mono font-bold flex items-center justify-center cursor-pointer transition-all ${
                    idx === currentIdx
                      ? 'bg-[#84CC16] text-slate-950 font-black scale-110'
                      : answers[idx] !== undefined
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            {currentIdx < paperQuestions.length - 1 ? (
              <button
                onClick={() => setCurrentIdx(prev => prev + 1)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold cursor-pointer transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleFinishSession}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#84CC16] hover:bg-[#95E022] text-slate-950 text-xs font-bold cursor-pointer transition-colors shadow-md"
              >
                Finish &amp; Score
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // MAIN CATALOG & PAPER BROWSER VIEW
  // ---------------------------------------------------------------------------
  return (
    <div className="h-full overflow-y-auto bg-[#080F1E] text-white pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-10 space-y-6">
        {/* Top Header */}
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => setActiveStudentTab('dashboard')}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white bg-slate-900/90 border border-slate-800 px-3.5 py-2 rounded-xl cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Student Dashboard
          </button>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-amber-300 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full uppercase tracking-wider">
              JSS 3 Certification Hub
            </span>
          </div>
        </div>

        {/* Hero Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#121E38] via-[#0E182E] to-[#091022] border border-blue-500/30 p-6 sm:p-8 shadow-2xl">
          <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/15 border border-blue-400/30 text-blue-300 text-[11px] font-bold uppercase tracking-wider mb-4">
              <Award className="w-3.5 h-3.5" />
              10-Year BECE / Junior WAEC Archive (2015 – 2024)
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
              Master National NECO &amp; State BECE Examinations
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
              Authentic Junior Secondary certification past questions across 8 core subjects with official Chief Examiner step-by-step solutions and NERDC syllabus references.
            </p>

            {/* Mode Selector */}
            <div className="flex flex-wrap items-center gap-2.5 mt-6">
              <span className="text-xs text-slate-400 font-semibold mr-1">Practice Mode:</span>
              <button
                onClick={() => setPracticeMode('study')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  practiceMode === 'study'
                    ? 'bg-[#84CC16] text-slate-950 shadow-md shadow-[#84CC16]/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                Study Mode (Instant Worked Solutions)
              </button>
              <button
                onClick={() => setPracticeMode('drill')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  practiceMode === 'drill'
                    ? 'bg-[#84CC16] text-slate-950 shadow-md shadow-[#84CC16]/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                Drill Mode (Timed Exam Simulation)
              </button>
            </div>
          </div>
        </div>

        {/* 1-on-1 BECE Tutor Booking Callout */}
        <div className="rounded-2xl bg-gradient-to-r from-purple-950/40 via-indigo-950/30 to-slate-900 border border-purple-500/30 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-300 flex items-center justify-center shrink-0 mt-0.5">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Stuck on Complex Mathematics or Basic Technology?</h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Book a verified 1-on-1 Junior Secondary tutor on our live marketplace. Free-tier students have full access with pay-per-session escrow!
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveStudentTab('tutors')}
            className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs whitespace-nowrap shrink-0 transition-colors shadow-md cursor-pointer"
          >
            Find a BECE Tutor →
          </button>
        </div>

        {/* Non-JSS 3 Pass Alert Card */}
        {!isBeceUnlocked && (
          <div className="rounded-2xl bg-gradient-to-r from-amber-950/60 via-orange-950/40 to-slate-900 border border-amber-500/50 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white">Non-JSS 3 BECE Access Pass Required</h3>
                  <span className="text-[10px] font-black bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full uppercase">
                    ₦5,000 / Term
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  You are currently enrolled in <strong>{student.classLevel}</strong>. Non-JSS 3 students can unlock full termly access to the 10-year BECE archive with Chief Examiner worked solutions for ₦5,000.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                playSound.tileTap();
                setIsUnlockModalOpen(true);
              }}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs whitespace-nowrap shrink-0 transition-colors shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              Unlock 10-Year BECE · ₦5,000
            </button>
          </div>
        )}

        {/* Year Selector */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Select Exam Year (2015 – 2024)
            </h2>
            <span className="text-[11px] text-slate-400">
              Active Year: <strong className="text-white font-mono">{selectedYear}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {BECE_ARCHIVE_YEARS.map(year => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedYear === year
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                    : 'bg-[#0F192E] border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                }`}
              >
                BECE {year}
              </button>
            ))}
          </div>
        </div>

        {/* Subjects Grid */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Choose Core BECE Subject
            </h2>
            <span className="text-[11px] text-slate-400">
              8 Standard Junior WAEC Subjects
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {BECE_CORE_SUBJECTS.map(sub => {
              const meta = SUBJECT_METADATA[sub] || { desc: 'Standard BECE Paper', icon: BookOpen };
              const IconComp = meta.icon;
              const isSelected = selectedSubject === sub;

              return (
                <button
                  key={sub}
                  onClick={() => {
                    handleOpenBecePaper(sub, selectedYear);
                  }}
                  disabled={isLoadingPaper}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer group flex flex-col justify-between ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#16274D] to-[#0E1B38] border-blue-500 shadow-lg'
                      : 'bg-[#0F192E] border-slate-800 hover:border-blue-500/50'
                  }`}
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-300 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-white text-sm group-hover:text-blue-300 transition-colors">
                      {sub}
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {meta.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-bold text-blue-400">
                    <span>BECE {selectedYear}</span>
                    <span className="flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      Start Paper →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <BecePassUnlockModal
        isOpen={isUnlockModalOpen}
        onClose={() => setIsUnlockModalOpen(false)}
        onSuccess={() => handleOpenBecePaper(selectedSubject, selectedYear)}
      />
    </div>
  );
};
