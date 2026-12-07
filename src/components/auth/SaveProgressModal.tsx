import React, { useState } from 'react';
import {
  X,
  Phone,
  KeyRound,
  User,
  Mail,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Lock,
  Sparkles,
  LogIn,
  ArrowLeft
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../../context/AppContext';
import { NEW_STUDENT_TRIAL_DAYS } from '../../config/trialPolicy';
import { normalizeNigerianPhone } from '../../utils/referralPromoPolicy';
import { playSound, triggerHaptic } from '../../utils/audioSynthesis';
import { useBackHandler } from '../../lib/backNavigation';

interface SaveProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
  reason?: string;
  initialMode?: 'claim' | 'signin';
  roleOverride?: 'student' | 'parent';
}

export const SaveProgressModal: React.FC<SaveProgressModalProps> = ({
  isOpen,
  onClose,
  reason,
  initialMode = 'claim',
  roleOverride
}) => {
  const {
    student,
    currentRole,
    guestTrial,
    trialStatus,
    claimGuestTrialWithPhonePin,
    signInWithPhonePin,
    requestPhonePinReset,
    completePhonePinReset
  } = useApp();

  const [mode, setMode] = useState<'claim' | 'signin' | 'reset_pin'>(initialMode);
  const [fullName, setFullName] = useState<string>(
    student.name && student.name !== 'Guest Scholar' ? student.name : ''
  );
  const [phone, setPhone] = useState<string>('');
  const [recoveryEmail, setRecoveryEmail] = useState<string>('');
  const [pin, setPin] = useState<string>('');
  const [confirmPin, setConfirmPin] = useState<string>('');

  // Forgot PIN (Email Recovery) states
  const [resetStep, setResetStep] = useState<'request' | 'verify'>('request');
  const [resetCode, setResetCode] = useState<string>('');
  const [newPin, setNewPin] = useState<string>('');
  const [maskedEmail, setMaskedEmail] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useBackHandler(isOpen, onClose, 'save-progress-modal');

  if (!isOpen) return null;

  const targetRole: 'student' | 'parent' =
    roleOverride || (currentRole === 'parent' ? 'parent' : 'student');
  const lockedClass = guestTrial?.lockedClassLevel || student.classLevel || 'JSS 1';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const normalizedPhone = normalizeNigerianPhone(phone);
    if (!normalizedPhone) {
      playSound.buzz();
      setErrorMsg('Enter a valid 11-digit Nigerian phone or WhatsApp number (e.g. 08031234567).');
      return;
    }

    if (mode === 'reset_pin') {
      if (resetStep === 'request') {
        setIsSubmitting(true);
        const res = await requestPhonePinReset(normalizedPhone);
        setIsSubmitting(false);
        if (res.success) {
          playSound.correct();
          setMaskedEmail(res.maskedEmail || 'your recovery email');
          setResetStep('verify');
          setSuccessMsg(`6-digit recovery code sent to ${res.maskedEmail || 'your recovery email'}.`);
        } else {
          playSound.buzz();
          setErrorMsg(res.error || 'Unable to send recovery code.');
        }
      } else {
        if (!/^\d{6}$/.test(resetCode.trim())) {
          playSound.buzz();
          setErrorMsg('Enter the 6-digit recovery code sent to your email.');
          return;
        }
        if (!/^\d{4}$/.test(newPin.trim())) {
          playSound.buzz();
          setErrorMsg('Choose a new 4-digit numeric PIN.');
          return;
        }
        setIsSubmitting(true);
        const res = await completePhonePinReset({
          phone: normalizedPhone,
          code: resetCode.trim(),
          newPin: newPin.trim()
        });
        setIsSubmitting(false);
        if (res.success) {
          playSound.correct();
          triggerHaptic('medium');
          setPin(newPin.trim());
          setResetCode('');
          setNewPin('');
          setResetStep('request');
          setMode('signin');
          setSuccessMsg('Your 4-digit PIN has been reset! Tap Sign In below to continue.');
        } else {
          playSound.buzz();
          setErrorMsg(res.error || 'Could not reset PIN. Check your 6-digit code and try again.');
        }
      }
      return;
    }

    if (!/^\d{4}$/.test(pin.trim())) {
      playSound.buzz();
      setErrorMsg('Enter a 4-digit numeric PIN (e.g. 2468).');
      return;
    }

    if (mode === 'claim') {
      if (fullName.trim().length < 2) {
        playSound.buzz();
        setErrorMsg('Enter your full name so we can personalize your profile.');
        return;
      }
      if (confirmPin && confirmPin.trim() !== pin.trim()) {
        playSound.buzz();
        setErrorMsg('Your 4-digit PIN confirmation does not match.');
        return;
      }
      const cleanEmail = recoveryEmail.trim().toLowerCase();
      if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        playSound.buzz();
        setErrorMsg('Enter a valid recovery email address or leave it blank.');
        return;
      }

      setIsSubmitting(true);
      const res = await claimGuestTrialWithPhonePin({
        fullName: fullName.trim(),
        phone: normalizedPhone,
        pin: pin.trim(),
        recoveryEmail: cleanEmail || undefined,
        role: targetRole,
        classLevel: lockedClass
      });
      setIsSubmitting(false);

      if (res.success) {
        playSound.correct();
        triggerHaptic('medium');
        try {
          confetti({ particleCount: 70, spread: 65, origin: { y: 0.6 } });
        } catch {}
        setSuccessMsg(
          targetRole === 'parent'
            ? 'Parent profile saved! Your child list and bookings are now linked to your phone & PIN.'
            : `Progress saved! Your ${NEW_STUDENT_TRIAL_DAYS}-day trial (${lockedClass}) and ${student.xp} XP are safely backed up.`
        );
        setTimeout(() => onClose(), 1200);
      } else {
        playSound.buzz();
        setErrorMsg(res.error || 'Could not save progress right now. Please try again.');
      }
    } else {
      setIsSubmitting(true);
      const res = await signInWithPhonePin(normalizedPhone, pin.trim());
      setIsSubmitting(false);

      if (res.success) {
        playSound.correct();
        triggerHaptic('medium');
        setSuccessMsg('Welcome back! Your saved progress has been restored.');
        setTimeout(() => onClose(), 900);
      } else {
        playSound.buzz();
        setErrorMsg(res.error || 'Phone number or 4-digit PIN not recognized.');
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[120] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-md bg-[#0E1A33] border-2 border-[#84CC16]/50 rounded-3xl p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] space-y-4 relative my-auto">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#84E000]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {mode === 'reset_pin'
                  ? 'Email PIN Recovery'
                  : mode === 'claim'
                  ? targetRole === 'parent'
                    ? 'Quick Parent Save · No SMS Needed'
                    : `${NEW_STUDENT_TRIAL_DAYS}-Day Trial · ${trialStatus.daysRemaining || NEW_STUDENT_TRIAL_DAYS} Days Remaining`
                  : 'Returning Scholar or Parent'}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">
              {mode === 'reset_pin'
                ? 'Reset Forgotten 4-Digit PIN'
                : mode === 'claim'
                ? 'Save My Progress & Claim Trial'
                : 'Sign In with Phone & PIN'}
            </h3>
            {reason && mode !== 'reset_pin' && (
              <p className="text-xs text-slate-300 leading-relaxed">{reason}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              onClose();
            }}
            aria-label="Close modal"
            className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {mode !== 'reset_pin' ? (
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#081020] rounded-2xl border border-slate-800">
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                setMode('claim');
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`py-2 px-3 rounded-xl text-xs font-black transition-all cursor-pointer ${
                mode === 'claim' ? 'bg-[#84E000] text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Save Progress
            </button>
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                setMode('signin');
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`py-2 px-3 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                mode === 'signin' ? 'bg-[#FF5B00] text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Phone &amp; PIN Sign In</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              setMode('signin');
              setResetStep('request');
              setErrorMsg(null);
              setSuccessMsg(null);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#84E000] hover:text-[#A3E635] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Phone &amp; PIN Sign In</span>
          </button>
        )}

        {mode === 'claim' && targetRole === 'student' && (
          <div className="p-3 rounded-2xl bg-[#081020] border border-slate-800 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-slate-200">
              <Lock className="w-4 h-4 text-[#FF5B00] shrink-0" />
              <span>
                Locked Class: <strong className="text-white">{lockedClass}</strong>
              </span>
            </div>
            <span className="font-mono text-[11px] font-bold text-[#84E000] tabular-nums">
              {student.xp} XP · {student.completedQuizIds.length} Quizzes
            </span>
          </div>
        )}

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/50 text-emerald-200 text-xs flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'claim' && (
            <div>
              <label className="text-xs font-bold text-slate-200 block mb-1">
                {targetRole === 'parent' ? 'Parent / Guardian Name' : 'Student Full Name'}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={targetRole === 'parent' ? 'e.g. Mrs. Adesuwa Ogbemudia' : 'e.g. Osasogie Ighodaro'}
                  className="w-full min-h-[44px] bg-[#081020] border border-slate-700 focus:border-[#84E000] rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-bold text-slate-200 block mb-1">Phone / WhatsApp Number</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                inputMode="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 0803 123 4567"
                className="w-full min-h-[44px] bg-[#081020] border border-slate-700 focus:border-[#84E000] rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none font-mono"
              />
            </div>
          </div>

          {mode === 'reset_pin' ? (
            resetStep === 'verify' ? (
              <div className="space-y-3">
                {maskedEmail && (
                  <p className="text-[11px] text-slate-300">
                    Enter the 6-digit code emailed to <strong className="text-white">{maskedEmail}</strong> and choose a new 4-digit PIN.
                  </p>
                )}
                <div>
                  <label className="text-xs font-bold text-slate-200 block mb-1">6-Digit Email Code</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={resetCode}
                    onChange={(e) => setResetCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="123456"
                    className="w-full min-h-[44px] bg-[#081020] border border-slate-700 focus:border-[#84E000] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none font-mono tracking-[0.35em] text-center"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-200 block mb-1">New 4-Digit Security PIN</label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      required
                      value={newPin}
                      onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="••••"
                      className="w-full min-h-[44px] bg-[#081020] border border-slate-700 focus:border-[#84E000] rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none font-mono tracking-[0.35em]"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400 leading-relaxed">
                We&apos;ll send a 6-digit reset code to the recovery email you saved with this phone number.
              </p>
            )
          ) : (
            <>
              <div className={mode === 'claim' ? 'grid grid-cols-2 gap-3' : ''}>
                <div>
                  <label className="text-xs font-bold text-slate-200 block mb-1">4-Digit Security PIN</label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      required
                      value={pin}
                      onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="••••"
                      className="w-full min-h-[44px] bg-[#081020] border border-slate-700 focus:border-[#84E000] rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none font-mono tracking-[0.35em]"
                    />
                  </div>
                </div>

                {mode === 'claim' && (
                  <div>
                    <label className="text-xs font-bold text-slate-200 block mb-1">Confirm PIN</label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        inputMode="numeric"
                        maxLength={4}
                        required
                        value={confirmPin}
                        onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        placeholder="••••"
                        className="w-full min-h-[44px] bg-[#081020] border border-slate-700 focus:border-[#84E000] rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none font-mono tracking-[0.35em]"
                      />
                    </div>
                  </div>
                )}
              </div>

              {mode === 'claim' && (
                <div>
                  <label className="text-xs font-bold text-slate-200 block mb-1">
                    Recovery Email <span className="text-slate-400 font-normal">(Optional — for PIN reset)</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={recoveryEmail}
                      onChange={(e) => setRecoveryEmail(e.target.value)}
                      placeholder="e.g. parent@gmail.com (optional)"
                      className="w-full min-h-[44px] bg-[#081020] border border-slate-700 focus:border-[#84E000] rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {mode === 'signin' && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setMode('reset_pin');
                      setResetStep('request');
                      setErrorMsg(null);
                      setSuccessMsg(null);
                    }}
                    className="text-xs font-bold text-[#FF5B00] hover:underline cursor-pointer"
                  >
                    Forgot 4-digit PIN?
                  </button>
                </div>
              )}
            </>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full min-h-[48px] rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer shadow-lg ${
              mode === 'claim'
                ? 'bg-gradient-to-r from-[#84E000] to-[#65A30D] hover:from-[#A3E635] text-slate-950'
                : 'bg-gradient-to-r from-[#FF5B00] to-[#E04F00] hover:from-[#FF6E1A] text-white'
            } disabled:opacity-60`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>
                  {mode === 'reset_pin'
                    ? resetStep === 'request'
                      ? 'Sending Email Code...'
                      : 'Updating PIN...'
                    : mode === 'claim'
                    ? 'Saving Your Progress...'
                    : 'Signing In...'}
                </span>
              </>
            ) : (
              <span>
                {mode === 'reset_pin'
                  ? resetStep === 'request'
                    ? 'Send 6-Digit Email Code'
                    : 'Verify Code & Reset PIN'
                  : mode === 'claim'
                  ? 'Save Progress & Keep Trial'
                  : 'Sign In to Saved Progress'}
              </span>
            )}
          </button>

          <p className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1.5 pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#84E000] shrink-0" />
            <span>No SMS wait or email verification link required to save.</span>
          </p>
        </form>
      </div>
    </div>
  );
};
