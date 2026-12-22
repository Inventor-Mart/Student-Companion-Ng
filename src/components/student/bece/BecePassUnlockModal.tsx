import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { fetchLivePaystackConfig } from '../../../utils/paystackConfig';
import {
  ReceiptEmailField,
  getSavedGuestReceiptEmail,
  saveGuestReceiptEmail,
  isValidReceiptEmail
} from '../../common/ReceiptEmailField';
import { playSound } from '../../../utils/audioSynthesis';
import { useBackHandler } from '../../../lib/backNavigation';
import {
  X,
  Award,
  Wallet,
  CreditCard,
  CheckCircle2,
  Lock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  BookOpen
} from 'lucide-react';

interface BecePassUnlockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const BecePassUnlockModal: React.FC<BecePassUnlockModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  useBackHandler(isOpen, onClose, 'bece-pass-unlock-modal');

  const {
    student,
    currentUserProfile,
    parentWallet,
    unlockBecePass
  } = useApp();

  const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'paystack'>('wallet');
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [guestReceiptEmail, setGuestReceiptEmail] = useState<string>(() => getSavedGuestReceiptEmail());

  if (!isOpen) return null;

  const PASS_FEE_NAIRA = 5000;
  const currentWalletBalance = parentWallet?.balanceNaira || 0;
  const hasSufficientWalletBalance = currentWalletBalance >= PASS_FEE_NAIRA;

  const handlePaystackCheckout = async () => {
    setCheckoutError(null);
    setIsProcessing(true);

    try {
      if (typeof (window as any).PaystackPop === 'undefined') {
        setIsProcessing(false);
        setCheckoutError('Paystack Live checkout SDK is loading. Check your internet connection and retry.');
        return;
      }

      const paystackCfg = await fetchLivePaystackConfig();
      if (paystackCfg.status !== 'live' || !paystackCfg.publicKey) {
        setIsProcessing(false);
        setCheckoutError(paystackCfg.errorMessage || 'Live Paystack gateway temporarily unavailable. Please retry.');
        return;
      }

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

      const txRef = `BECE_PASS_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
      const handler = (window as any).PaystackPop.setup({
        key: paystackCfg.publicKey,
        email: payerEmail,
        amount: Math.round(PASS_FEE_NAIRA * 100), // kobo
        currency: 'NGN',
        ref: txRef,
        metadata: {
          custom_fields: [
            { display_name: 'Student Name', variable_name: 'student_name', value: student.name || 'Scholar' },
            { display_name: 'Current Class', variable_name: 'class_level', value: student.classLevel || 'JSS' },
            { display_name: 'Pass Type', variable_name: 'pass_type', value: 'BECE 10-Year Archive Termly Pass' }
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
                  amountNaira: PASS_FEE_NAIRA,
                  email: payerEmail,
                  studentName: student.name,
                  purpose: 'bece_pass_unlock',
                  plan: 'BECE 10-Year Termly Pass'
                })
              });

              const verifyData = await verifyRes.json();
              if (!verifyRes.ok || !verifyData.success) {
                setCheckoutError(verifyData.error || 'Payment verification failed at server.');
                setIsProcessing(false);
                return;
              }

              const success = await unlockBecePass('direct_paystack', response.reference);
              if (success) {
                playSound.levelUp();
                setIsProcessing(false);
                if (onSuccess) onSuccess();
                onClose();
              } else {
                setCheckoutError('Failed to activate pass after verification. Please contact support.');
                setIsProcessing(false);
              }
            } catch (err: any) {
              setCheckoutError(err?.message || 'Network error verifying Paystack payment.');
              setIsProcessing(false);
            }
          })();
        },
        onClose: function () {
          setIsProcessing(false);
        }
      });

      handler.openIframe();
    } catch (err: any) {
      setCheckoutError(err?.message || 'Failed to initialize Paystack checkout.');
      setIsProcessing(false);
    }
  };

  const handleWalletCheckout = async () => {
    setCheckoutError(null);
    if (!hasSufficientWalletBalance) {
      setCheckoutError(
        `Insufficient Parent Escrow Wallet balance (₦${currentWalletBalance.toLocaleString()} available, ₦${PASS_FEE_NAIRA.toLocaleString()} required). Please fund wallet or pay via Paystack.`
      );
      return;
    }

    setIsProcessing(true);
    try {
      const success = await unlockBecePass('escrow_wallet');
      if (success) {
        playSound.levelUp();
        setIsProcessing(false);
        if (onSuccess) onSuccess();
        onClose();
      } else {
        setCheckoutError('Wallet payment failed. Please check wallet authorization.');
        setIsProcessing(false);
      }
    } catch (err: any) {
      setCheckoutError(err?.message || 'Failed to process wallet deduction.');
      setIsProcessing(false);
    }
  };

  const handleSubmit = () => {
    playSound.tileTap();
    if (paymentMethod === 'wallet') {
      void handleWalletCheckout();
    } else {
      void handlePaystackCheckout();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#101C34] border-2 border-amber-500/40 rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative my-auto">
        {/* Top Header */}
        <div className="flex items-start justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                  Junior Secondary Pass · {student.classLevel}
                </span>
                <span className="text-[10px] font-bold text-slate-400">· Termly Access</span>
              </div>
              <h2 className="text-xl font-black text-white tracking-tight">
                BECE 10-Year Archive Access
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              onClose();
            }}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notice for non-JSS3 students */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-black">
            <Lock className="w-4 h-4" />
            <span>Accelerated BECE Preparation Access</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            While JSS 3 students receive complimentary BECE mock access for certification, earlier scholars ({student.classLevel}) and secondary revision candidates can unlock full termly access to authentic 2015–2024 past papers for <strong>₦5,000 / term</strong>.
          </p>
        </div>

        {/* Value Proposition Grid */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-[#0D1527] border border-slate-800 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block">10 Full Years (2015–2024)</span>
              <span className="text-[10px] text-slate-400">Official National NECO & State papers</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[#0D1527] border border-slate-800 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block">8 Core Subjects</span>
              <span className="text-[10px] text-slate-400">Maths, English, Basic Science & Tech</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[#0D1527] border border-slate-800 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block">Chief Examiner Solutions</span>
              <span className="text-[10px] text-slate-400">Step-by-step worked derivations</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[#0D1527] border border-slate-800 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block">Study & Timed Drill Modes</span>
              <span className="text-[10px] text-slate-400">Interactive practice with XP rewards</span>
            </div>
          </div>
        </div>

        {/* Price & Termly Duration Strip */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-amber-600/20 via-orange-600/20 to-slate-900 border border-amber-500/40">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 block">
              One-Time Academic Term Fee
            </span>
            <span className="text-2xl font-black text-white font-mono">
              ₦5,000 <span className="text-xs font-normal text-slate-300">/ term (90 days)</span>
            </span>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-bold text-emerald-400 block flex items-center justify-end gap-1">
              <Clock className="w-3 h-3" /> Full Term Pass
            </span>
            <span className="text-[10px] text-slate-400">Zero recurring auto-charge</span>
          </div>
        </div>

        {/* Payment Channel Selection */}
        <div className="space-y-2">
          <label className="text-xs font-black text-slate-300 uppercase tracking-wider block">
            Select Payment Method:
          </label>

          <div className="grid grid-cols-2 gap-3">
            {/* Option 1: Escrow Wallet */}
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                setPaymentMethod('wallet');
              }}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                paymentMethod === 'wallet'
                  ? 'bg-amber-500/10 border-amber-500 shadow-md ring-2 ring-amber-500/20'
                  : 'bg-[#0D1527] border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <Wallet className={`w-5 h-5 ${paymentMethod === 'wallet' ? 'text-amber-400' : 'text-slate-400'}`} />
                <span className={`text-[10px] font-black ${hasSufficientWalletBalance ? 'text-emerald-400' : 'text-amber-400'}`}>
                  ₦{currentWalletBalance.toLocaleString()} bal
                </span>
              </div>
              <div className="mt-2">
                <span className="text-xs font-black text-white block">Parent Wallet</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  {hasSufficientWalletBalance ? 'Instant deduction' : 'Low balance'}
                </span>
              </div>
            </button>

            {/* Option 2: Live Paystack */}
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                setPaymentMethod('paystack');
              }}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                paymentMethod === 'paystack'
                  ? 'bg-amber-500/10 border-amber-500 shadow-md ring-2 ring-amber-500/20'
                  : 'bg-[#0D1527] border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <CreditCard className={`w-5 h-5 ${paymentMethod === 'paystack' ? 'text-amber-400' : 'text-slate-400'}`} />
                <span className="text-[10px] font-black text-emerald-400">Instant</span>
              </div>
              <div className="mt-2">
                <span className="text-xs font-black text-white block">Paystack Live</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Card / Bank / USSD</span>
              </div>
            </button>
          </div>
        </div>

        {paymentMethod === 'paystack' && !currentUserProfile?.email && (
          <ReceiptEmailField
            id="bece-pass-receipt-email"
            value={guestReceiptEmail}
            onChange={(val) => {
              setGuestReceiptEmail(val);
              if (checkoutError) setCheckoutError(null);
            }}
          />
        )}

        {checkoutError && (
          <div className="p-3 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs font-medium">
            {checkoutError}
          </div>
        )}

        {/* Action Button */}
        <button
          type="button"
          disabled={isProcessing}
          onClick={handleSubmit}
          className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 active:scale-98 text-slate-950 font-black text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/20 cursor-pointer disabled:opacity-50"
        >
          {isProcessing ? (
            <span>Processing Authorization...</span>
          ) : (
            <>
              <span>Unlock BECE Archive · ₦5,000</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </>
          )}
        </button>

        <p className="text-[10px] text-center text-slate-400">
          Secured by Nigerian Banking Standards · Verified Central Ledger
        </p>
      </div>
    </div>
  );
};
