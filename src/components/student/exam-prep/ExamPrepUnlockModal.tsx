import React, { useState, useEffect } from 'react';
import { useApp } from '../../../context/AppContext';
import {
  UNLOCK_FEE_NAIRA,
  SINGLE_SUBJECT_EXAM_FEE_NAIRA,
  INCLUDED_TUTOR_CREDITS_NAIRA,
  SECONDARY_SUBJECT_CATALOG
} from '../../../data/examPrepCurriculumData';
import { NairaText } from '../../../utils/currency';
import { playSound } from '../../../utils/audioSynthesis';
import { fetchLivePaystackConfig, prewarmLivePaystackConfig } from '../../../utils/paystackConfig';
import {
  ReceiptEmailField,
  getSavedGuestReceiptEmail,
  saveGuestReceiptEmail,
  isValidReceiptEmail
} from '../../common/ReceiptEmailField';
import {
  Lock,
  Sparkles,
  CheckCircle2,
  X,
  CreditCard,
  Building2,
  Wallet,
  Clock,
  Copy,
  Check,
  AlertCircle,
  ArrowRight,
  BookOpen
} from 'lucide-react';

interface ExamPrepUnlockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  targetStudentName?: string;
  initialPlanType?: 'full' | 'single_subject';
  initialSubject?: string;
}

export const ExamPrepUnlockModal: React.FC<ExamPrepUnlockModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  targetStudentName,
  initialPlanType = 'full',
  initialSubject
}) => {
  const { parentWallet, unlockExamPrep, unlockSingleSubjectExam, student, currentUserProfile } = useApp();

  const [planType, setPlanType] = useState<'full' | 'single_subject'>(initialPlanType);
  const [selectedSubject, setSelectedSubject] = useState<string>(() => {
    if (initialSubject) return initialSubject;
    const isJunior = student.classLevel.startsWith('JSS');
    return isJunior ? 'Mathematics' : 'General Mathematics';
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<'wallet' | 'paystack'>('paystack');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [guestReceiptEmail, setGuestReceiptEmail] = useState<string>(() => getSavedGuestReceiptEmail());

  // Sync initial props when opened
  useEffect(() => {
    if (isOpen) {
      if (initialPlanType) setPlanType(initialPlanType);
      if (initialSubject) setSelectedSubject(initialSubject);
      setCheckoutError(null);
      prewarmLivePaystackConfig();
    }
  }, [isOpen, initialPlanType, initialSubject]);

  if (!isOpen) return null;

  const activeFee = planType === 'full' ? UNLOCK_FEE_NAIRA : SINGLE_SUBJECT_EXAM_FEE_NAIRA;
  const currentBalance = parentWallet.balanceNaira;
  const hasSufficientWalletBalance = currentBalance >= activeFee;
  const wardDisplayName = targetStudentName || student.name || 'Your Ward';

  // Gather secondary subjects list for student stream
  const isJunior = student.classLevel.startsWith('JSS');
  const classSubjects = isJunior
    ? SECONDARY_SUBJECT_CATALOG['Junior']
    : Array.from(new Set([...SECONDARY_SUBJECT_CATALOG['Science'], ...SECONDARY_SUBJECT_CATALOG['Non-Science']]));

  const handleConfirmUnlock = async () => {
    setCheckoutError(null);
    setIsProcessing(true);
    try {
      if (selectedMethod === 'paystack') {
        if (typeof (window as any).PaystackPop === 'undefined') {
          setIsProcessing(false);
          setCheckoutError('Paystack Live SDK is loading. Verify internet connectivity and retry.');
          return;
        }

        const paystackCfg = await fetchLivePaystackConfig();
        if (paystackCfg.status !== 'live' || !paystackCfg.publicKey) {
          setIsProcessing(false);
          setCheckoutError(
            paystackCfg.errorMessage ||
              'Live Paystack checkout is temporarily unavailable. Please retry in a moment.'
          );
          return;
        }
        const activeKey = paystackCfg.publicKey;

        const profileEmail = (currentUserProfile?.email || '').trim();
        const payerEmail = profileEmail || guestReceiptEmail.trim();
        if (!isValidReceiptEmail(payerEmail)) {
          setIsProcessing(false);
          setCheckoutError('Please enter a valid receipt email address below for Paystack checkout.');
          return;
        }
        if (!profileEmail) {
          saveGuestReceiptEmail(payerEmail);
        }

        const txRef = `PSTK_EXAM_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
        const handler = (window as any).PaystackPop.setup({
          key: activeKey,
          email: payerEmail,
          amount: Math.round(activeFee * 100), // kobo
          currency: 'NGN',
          ref: txRef,
          metadata: {
            custom_fields: [
              { display_name: 'Student Name', variable_name: 'student_name', value: student.name || 'Student' },
              { display_name: 'Plan', variable_name: 'plan', value: planType === 'full' ? 'Full Exam Prep Pass' : `Single Subject: ${selectedSubject}` }
            ]
          },
          callback: function (response: { reference: string }) {
            (async () => {
              try {
                const verifyRes = await fetch('/api/paystack/verify-payment', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    reference: response.reference,
                    amountNaira: activeFee,
                    email: payerEmail,
                    studentName: student.name,
                    purpose: 'exam_prep_unlock',
                    plan: planType === 'full' ? 'Full Exam Prep' : `Single Subject: ${selectedSubject}`
                  })
                });
                const verifyData = await verifyRes.json();
                if (!verifyRes.ok || !verifyData.success) {
                  setCheckoutError(verifyData.error || 'Paystack Live verification failed at server.');
                  setIsProcessing(false);
                  return;
                }

                let success = false;
                if (planType === 'full') {
                  success = unlockExamPrep('paystack', response.reference);
                } else {
                  success = unlockSingleSubjectExam(selectedSubject, 'paystack', response.reference);
                }

                if (success) {
                  playSound.levelUp();
                  setIsProcessing(false);
                  if (onSuccess) onSuccess();
                  onClose();
                } else {
                  setCheckoutError('Failed to unlock plan after payment verification.');
                  setIsProcessing(false);
                }
              } catch (e: any) {
                setCheckoutError(e?.message || 'Network error verifying Paystack transaction.');
                setIsProcessing(false);
              }
            })();
          },
          onClose: function () {
            setIsProcessing(false);
          }
        });

        handler.openIframe();
        return;
      }

      // Funded Parent Escrow Wallet flow
      if (!hasSufficientWalletBalance) {
        setCheckoutError(
          `Insufficient Parent Escrow Wallet balance (₦${currentBalance.toLocaleString()} available, ₦${activeFee.toLocaleString()} required). Please pay via Paystack Live.`
        );
        setIsProcessing(false);
        return;
      }

      let success = false;
      if (planType === 'full') {
        success = unlockExamPrep('wallet');
      } else {
        success = unlockSingleSubjectExam(selectedSubject, 'wallet');
      }

      if (success) {
        playSound.levelUp();
        setIsProcessing(false);
        if (onSuccess) onSuccess();
        onClose();
      } else {
        setCheckoutError('Could not deduct Parent Escrow Wallet balance.');
        setIsProcessing(false);
      }
    } catch (err: any) {
      setCheckoutError(err?.message || 'Payment initiation failed.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl relative overflow-hidden text-slate-100 flex flex-col max-h-[92vh]">
        {/* Decorative ambient gradient */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-slate-950 font-black shadow-md shadow-emerald-500/20">
              <Lock className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-base font-bold text-slate-100 leading-tight">
                  {planType === 'full' ? "Unlock 'Prepare For Exam'" : 'Take Exam · Single Subject Pass'}
                </h2>
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800/80">
                  {planType === 'full' ? 'Full Pass' : '₦1,000 / Subj'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {wardDisplayName} · Class {student.classLevel} · NERDC Curriculum
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto py-3.5 space-y-4 pr-1">
          {/* Plan Tier Selector */}
          <div>
            <div className="flex items-center justify-between text-xs text-slate-300 font-semibold mb-2">
              <span>Choose Your Exam Access:</span>
              <span className="text-[11px] text-emerald-400">Term Pass Guaranteed</span>
            </div>
            <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
              <button
                type="button"
                onClick={() => setPlanType('full')}
                className={`p-2.5 rounded-xl text-left transition-all cursor-pointer ${
                  planType === 'full'
                    ? 'bg-emerald-950/80 border border-emerald-500/80 shadow-md text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-100">Full Prepare Plan</span>
                  <span className="text-[10px] font-mono font-bold text-emerald-400">₦15,000</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">All subjects + SC AI Timetable + ₦4k tutor credits</p>
              </button>

              <button
                type="button"
                onClick={() => setPlanType('single_subject')}
                className={`p-2.5 rounded-xl text-left transition-all cursor-pointer ${
                  planType === 'single_subject'
                    ? 'bg-emerald-950/80 border border-emerald-500/80 shadow-md text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-100">Single Subject Pass</span>
                  <span className="text-[10px] font-mono font-bold text-emerald-400">₦1,000</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">Pick any 1 subject with unlimited CBT retakes</p>
              </button>
            </div>
          </div>

          {/* Single Subject Selection Dropdown (Only when in single_subject mode) */}
          {planType === 'single_subject' && (
            <div className="bg-slate-950/70 border border-emerald-500/40 rounded-2xl p-3.5 space-y-2 animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Select Subject to Unlock (₦1,000):</span>
                </label>
                <span className="text-[10px] text-emerald-400 font-medium">Unlimited Retakes</span>
              </div>

              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full text-xs font-medium bg-slate-900 border border-slate-700 text-slate-100 rounded-xl p-2.5 focus:border-emerald-500 focus:outline-none"
              >
                {classSubjects.map((sub) => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                Unlocks full term access for <strong className="text-emerald-300 font-semibold">{selectedSubject}</strong> CBT exams with timer, question matrix, and Chief Examiner explanations.
              </p>
            </div>
          )}

          {/* Price & Value Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-b from-slate-800/90 to-slate-900/90 border border-emerald-500/40 flex items-center justify-between shadow-inner">
            <div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-400">
                {planType === 'full' ? 'One-Time Lifetime Access' : 'Full Term Single Subject Pass'}
              </span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-2xl font-black text-slate-50 font-mono tracking-tight">
                  <NairaText amount={activeFee} />
                </span>
                <span className="text-xs text-slate-400">
                  {planType === 'full' ? '/ all subjects' : `/ ${selectedSubject}`}
                </span>
              </div>
            </div>
            <div className="text-right">
              {planType === 'full' ? (
                <>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold shadow-sm">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>+ ₦4,000 Tutor Credits</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">Included free for 1-on-1 sessions</p>
                </>
              ) : (
                <>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Unlimited CBT Retakes</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">Full term access & explanations</p>
                </>
              )}
            </div>
          </div>

          {/* Included Features */}
          <div className="space-y-2 text-xs">
            <h3 className="text-slate-300 font-bold text-xs tracking-wide uppercase">
              {planType === 'full' ? 'Included in Full Plan:' : `Included for ${selectedSubject}:`}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300">
              {planType === 'full' ? (
                <>
                  <div className="flex items-start gap-2 p-2 rounded-xl bg-slate-950/40 border border-slate-800/70">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-100 font-medium">Daily SC AI Timetable</strong> — syllabus pacing for {student.classLevel}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 p-2 rounded-xl bg-slate-950/40 border border-slate-800/70">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-100 font-medium">₦4,000 Tutor Voucher</strong> — applied to vetted 1-on-1 classes
                    </span>
                  </div>
                  <div className="flex items-start gap-2 p-2 rounded-xl bg-slate-950/40 border border-slate-800/70">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-100 font-medium">CBT Drill Shortcuts</strong> — instant question launch on each day
                    </span>
                  </div>
                  <div className="flex items-start gap-2 p-2 rounded-xl bg-slate-950/40 border border-slate-800/70">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-100 font-medium">Weakness Profiler</strong> — target Maths, English, Sciences
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start gap-2 p-2 rounded-xl bg-slate-950/40 border border-slate-800/70">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-100 font-medium">Full Term Retakes</strong> — practice {selectedSubject} without limits
                    </span>
                  </div>
                  <div className="flex items-start gap-2 p-2 rounded-xl bg-slate-950/40 border border-slate-800/70">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-100 font-medium">Step-by-Step Solutions</strong> — Chief Examiner verified working
                    </span>
                  </div>
                  <div className="flex items-start gap-2 p-2 rounded-xl bg-slate-950/40 border border-slate-800/70">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-100 font-medium">Authentic CBT Timer</strong> — build exam hall speed & accuracy
                    </span>
                  </div>
                  <div className="flex items-start gap-2 p-2 rounded-xl bg-slate-950/40 border border-slate-800/70">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-100 font-medium">Score Analytics</strong> — track improvements in student profile
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-2 pt-1 border-t border-slate-800">
            <h3 className="text-slate-300 font-bold text-xs tracking-wide uppercase">Select Payment Option:</h3>

            {/* Option 1: Parent Escrow Wallet */}
            <button
              type="button"
              onClick={() => setSelectedMethod('wallet')}
              className={`w-full p-3 rounded-2xl border transition-all text-left flex items-center justify-between cursor-pointer ${
                selectedMethod === 'wallet'
                  ? 'bg-emerald-950/50 border-emerald-500/70 ring-1 ring-emerald-500/40'
                  : 'bg-slate-800/50 border-slate-700/60 hover:bg-slate-800/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${selectedMethod === 'wallet' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-300'}`}>
                  <Wallet className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-100">Parent Escrow Wallet</div>
                  <div className="text-[11px] text-slate-400">
                    Available Balance: <strong className="text-slate-200 font-mono"><NairaText amount={currentBalance} /></strong>
                  </div>
                </div>
              </div>
              {hasSufficientWalletBalance ? (
                <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/70 px-2 py-0.5 rounded border border-emerald-800">
                  Instant Debit
                </span>
              ) : (
                <span className="text-[10px] text-rose-300 font-bold bg-rose-950/70 px-2 py-0.5 rounded border border-rose-800">
                  Insufficient Balance
                </span>
              )}
            </button>

            {/* Option 2: Direct Live Paystack Checkout */}
            <button
              type="button"
              onClick={() => setSelectedMethod('paystack')}
              className={`w-full p-3 rounded-2xl border transition-all text-left flex items-center justify-between cursor-pointer ${
                selectedMethod === 'paystack'
                  ? 'bg-emerald-950/50 border-emerald-500/70 ring-1 ring-emerald-500/40'
                  : 'bg-slate-800/50 border-slate-700/60 hover:bg-slate-800/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${selectedMethod === 'paystack' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-300'}`}>
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-100">Paystack Live Checkout</div>
                  <div className="text-[11px] text-slate-400">Debit Card · Bank Transfer · USSD (*737#, *919#)</div>
                </div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/70 px-2 py-0.5 rounded border border-emerald-800">
                Verified Live
              </span>
            </button>
          </div>

          {selectedMethod === 'paystack' && !currentUserProfile?.email && (
            <ReceiptEmailField
              id="exam-prep-receipt-email"
              value={guestReceiptEmail}
              onChange={(val) => {
                setGuestReceiptEmail(val);
                if (checkoutError) setCheckoutError(null);
              }}
            />
          )}

          {checkoutError && (
            <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-700 text-xs text-rose-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{checkoutError}</span>
            </div>
          )}

          {/* Insufficient balance notice for wallet */}
          {selectedMethod === 'wallet' && !hasSufficientWalletBalance && (
            <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-800/50 text-[11px] text-amber-200 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Wallet Balance Insufficient</span>
              </div>
              <p>
                Your balance is <strong className="font-mono text-slate-100"><NairaText amount={currentBalance} /></strong>. Top up in Parent Portal or select <strong>Paystack Live Checkout</strong> above.
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-slate-800 shrink-0 flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isProcessing}
            className="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirmUnlock}
            disabled={isProcessing}
            className="flex-[2] py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-xs font-black text-slate-950 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer disabled:opacity-60"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>Verifying Live Payment...</span>
              </>
            ) : (
              <>
                <span>Pay ₦{activeFee.toLocaleString()} &amp; Unlock</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
