import React, { useState } from 'react';
import { Mail, Lock, ArrowLeft, CheckCircle2, AlertCircle, X, RefreshCw, Loader2, Phone, KeyRound } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { primeLoginAudio } from '../../utils/audioSynthesis';
import { LoginSuccessOverlay } from './LoginSuccessOverlay';

type AuthStatus = 'idle' | 'loading' | 'success' | 'error';

interface SignInPageProps {
  onBackToLanding: () => void;
  onSignInSuccess: () => void;
  onNavigateToSignUp?: () => void;
}

export const SignInPage: React.FC<SignInPageProps> = ({
  onBackToLanding,
  onSignInSuccess,
  onNavigateToSignUp
}) => {
  const {
    loginWithGoogle,
    authenticateUser,
    requestLoginOtp,
    verifyLoginOtp,
    signInWithPhonePin,
    requestPhonePinReset,
    completePhonePinReset,
    authLoading
  } = useApp();
  const [loginMode, setLoginMode] = useState<'password' | 'otp' | 'phone_pin'>('password');
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [pinPhone, setPinPhone] = useState('');
  const [pinDigits, setPinDigits] = useState('');
  const [pinResetMode, setPinResetMode] = useState<'none' | 'request' | 'verify'>('none');
  const [pinResetCode, setPinResetCode] = useState('');
  const [pinResetNewPin, setPinResetNewPin] = useState('');
  const [pinResetInfoMsg, setPinResetInfoMsg] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<AuthStatus>('idle');
  const [authenticatedName, setAuthenticatedName] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [suggestedOtpEmail, setSuggestedOtpEmail] = useState<string | null>(null);

  // Cross-Device Email Code (OTP) States
  const [otpEmail, setOtpEmail] = useState('');
  const [otpStep, setOtpStep] = useState<'email' | 'code'>('email');
  const [otpCode, setOtpCode] = useState('');
  const [otpDeliveredTo, setOtpDeliveredTo] = useState('');
  const [otpSending, setOtpSending] = useState(false);
  const [otpInfoMsg, setOtpInfoMsg] = useState<string | null>(null);

  const isSubmitting = authStatus === 'loading' || authStatus === 'success';

  // Live Firebase Password Recovery States
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetSuccessMsg, setResetSuccessMsg] = useState<string | null>(null);
  const [resetErrorMsg, setResetErrorMsg] = useState<string | null>(null);

  const handleSendPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const target = resetEmail.trim() || emailOrUsername.trim();
    if (!target || !target.includes('@')) {
      setResetErrorMsg('Please enter a valid email address for password recovery.');
      return;
    }
    setResetLoading(true);
    setResetErrorMsg(null);
    setResetSuccessMsg(null);
    try {
      await sendPasswordResetEmail(auth, target);
      setResetSuccessMsg(
        `Password reset link successfully sent to ${target}. Please check your inbox or spam.`
      );
    } catch (err: any) {
      console.warn('Firebase password reset error:', err);
      if (err.code === 'auth/user-not-found') {
        setResetErrorMsg('No registered account was found with that email address.');
      } else if (err.code === 'auth/invalid-email') {
        setResetErrorMsg('The email address format is invalid.');
      } else if (err.code === 'auth/too-many-requests') {
        setResetErrorMsg('Too many password reset requests. Please wait a few minutes and try again.');
      } else {
        setResetErrorMsg(err?.message || 'Failed to send password reset email. Please try again.');
      }
    } finally {
      setResetLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    primeLoginAudio();
    setErrorMsg(null);
    setSuggestedOtpEmail(null);

    if (!emailOrUsername.trim()) {
      setAuthStatus('error');
      setErrorMsg('Please enter your email or username');
      return;
    }

    if (!password) {
      setAuthStatus('error');
      setErrorMsg('Please enter your password');
      return;
    }

    setAuthStatus('loading');
    const result = await authenticateUser(emailOrUsername, password);

    if (result.success) {
      setAuthenticatedName(result.profile?.fullName || null);
      setAuthStatus('success');
    } else {
      setAuthStatus('error');
      setErrorMsg(result.error || 'Unable to sign in. Please verify your details.');
      if (result.useEmailOtp) {
        setSuggestedOtpEmail(
          result.email || (emailOrUsername.includes('@') ? emailOrUsername.trim().toLowerCase() : '')
        );
      }
    }
  };

  const handleSwitchToOtpMode = (prefillEmail?: string) => {
    const candidate =
      (prefillEmail || (emailOrUsername.includes('@') ? emailOrUsername : '') || otpEmail)
        .trim()
        .toLowerCase();
    setLoginMode('otp');
    setOtpStep('email');
    if (candidate) setOtpEmail(candidate);
    setOtpCode('');
    setOtpInfoMsg(null);
    setErrorMsg(null);
    setSuggestedOtpEmail(null);
    setAuthStatus('idle');
  };

  const handleSendLoginOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isSubmitting || otpSending) return;
    primeLoginAudio();
    setErrorMsg(null);
    setOtpInfoMsg(null);

    const target = otpEmail.trim().toLowerCase();
    if (!target || !target.includes('@')) {
      setAuthStatus('error');
      setErrorMsg('Please enter the email address you used to sign up.');
      return;
    }

    setOtpSending(true);
    const res = await requestLoginOtp(target);
    setOtpSending(false);

    if (res.success) {
      setAuthStatus('idle');
      setOtpDeliveredTo(res.deliveredTo || target);
      setOtpStep('code');
      setOtpInfoMsg(
        `6-digit login code sent to ${res.deliveredTo || target}${res.accountName ? ` (${res.accountName})` : ''}. Check inbox or spam.`
      );
    } else {
      setAuthStatus('error');
      setErrorMsg(res.error || 'Unable to send 6-digit login code.');
    }
  };

  const handleVerifyLoginOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || otpSending) return;
    primeLoginAudio();
    setErrorMsg(null);

    const target = (otpDeliveredTo || otpEmail).trim().toLowerCase();
    const cleanCode = otpCode.replace(/\D/g, '').slice(0, 6);
    if (!/^\d{6}$/.test(cleanCode)) {
      setAuthStatus('error');
      setErrorMsg('Please enter the 6-digit code from your email.');
      return;
    }

    setAuthStatus('loading');
    const result = await verifyLoginOtp(target, cleanCode);
    if (result.success) {
      setAuthenticatedName(result.profile?.fullName || null);
      setAuthStatus('success');
    } else {
      setAuthStatus('error');
      setErrorMsg(result.error || 'Invalid or expired login code.');
    }
  };

  const handlePhonePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    primeLoginAudio();
    setErrorMsg(null);
    setPinResetInfoMsg(null);

    if (pinResetMode === 'request') {
      setAuthStatus('loading');
      const res = await requestPhonePinReset(pinPhone);
      if (res.success) {
        setAuthStatus('idle');
        setPinResetMode('verify');
        setPinResetInfoMsg(`6-digit recovery code sent to ${res.maskedEmail || 'your recovery email'}.`);
      } else {
        setAuthStatus('error');
        setErrorMsg(res.error || 'Could not send recovery code.');
      }
      return;
    }

    if (pinResetMode === 'verify') {
      setAuthStatus('loading');
      const res = await completePhonePinReset({
        phone: pinPhone,
        code: pinResetCode,
        newPin: pinResetNewPin
      });
      if (res.success) {
        setAuthStatus('idle');
        setPinDigits(pinResetNewPin);
        setPinResetCode('');
        setPinResetNewPin('');
        setPinResetMode('none');
        setPinResetInfoMsg('PIN updated! Tap Sign In with Phone & PIN below.');
      } else {
        setAuthStatus('error');
        setErrorMsg(res.error || 'Could not reset PIN.');
      }
      return;
    }

    setAuthStatus('loading');
    const result = await signInWithPhonePin(pinPhone, pinDigits);
    if (result.success) {
      setAuthStatus('success');
    } else {
      setAuthStatus('error');
      setErrorMsg(result.error || 'Phone number or 4-digit PIN not recognized.');
    }
  };

  const handleGoogleSignIn = async () => {
    if (isSubmitting) return;
    primeLoginAudio();
    setErrorMsg(null);
    setSuggestedOtpEmail(null);
    setAuthStatus('loading');

    const result = await loginWithGoogle({ skipNavigate: true });
    if (result.success) {
      setAuthenticatedName(result.profile?.fullName || null);
      setAuthStatus('success');
    } else {
      setAuthStatus('error');
      setErrorMsg(result.error || 'Google sign in was cancelled. Please try again.');
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#101C34] text-white flex flex-col items-center justify-between font-sans selection:bg-[#FF5B00] selection:text-white relative overflow-x-hidden">
      {/* Background Neon Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-[#84E000]/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-2/3 left-1/2 -translate-x-1/2 w-[380px] h-[380px] bg-[#FF5B00]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-[420px] min-h-screen flex flex-col justify-between px-7 pt-6 pb-8 mx-auto relative z-10">
        {/* Top Back Button */}
        <div className="w-full flex items-center justify-between">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onBackToLanding}
            className="w-11 h-11 rounded-full bg-[#121E33] hover:bg-[#1A2A47] disabled:opacity-50 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            title="Back to Landing Page"
            aria-label="Back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="text-xs text-slate-400 font-medium">Student Companion</span>
          <div className="w-11" />
        </div>

        {/* --- Header & Brand Logo Section --- */}
        <div className="w-full flex flex-col items-center text-center mt-2">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-5">
            Welcome Back
          </h2>

          {/* Student Companion Logo */}
          <div className="flex flex-col items-center gap-2 mb-6">
            <div className="w-24 h-20 relative flex items-center justify-center">
              <svg viewBox="0 0 100 85" className="w-full h-full" fill="none">
                <path
                  d="M12 55L50 68L88 55V24L50 36L12 24V55Z"
                  stroke="#FF5B00"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  d="M20 50L50 62L80 50V30L50 42L20 30V50Z"
                  stroke="#84E000"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <path d="M50 42V62" stroke="#84E000" strokeWidth="3" />
                <polygon points="58,48 68,54 58,60" fill="#FF5B00" />
                <polygon points="50,4 78,16 50,28 22,16" fill="#84E000" />
                <path
                  d="M32 21C32 25 40 29 50 29C60 29 68 25 68 21"
                  stroke="#84E000"
                  strokeWidth="3"
                />
                <path d="M26 18V28" stroke="#FF5B00" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="26" cy="28.5" r="1.5" fill="#FF5B00" />
              </svg>
            </div>

            <div className="flex flex-col items-center leading-none mt-1">
              <span className="text-[32px] font-black text-white tracking-tight">Student</span>
              <span className="text-[32px] font-black text-[#84E000] tracking-tight">Companion</span>
            </div>
          </div>

          {/* Auth Method Segmented Switcher */}
          <div
            role="tablist"
            aria-label="Sign-in method"
            className="w-full grid grid-cols-3 p-1 rounded-full bg-[#0C172B] border border-[#1E304F] mb-5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={loginMode === 'password'}
              disabled={isSubmitting}
              onClick={() => {
                setLoginMode('password');
                setErrorMsg(null);
                setOtpInfoMsg(null);
                setAuthStatus('idle');
              }}
              className={`min-h-[44px] rounded-full text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                loginMode === 'password'
                  ? 'bg-[#84E000] text-[#070D18] shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Password
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={loginMode === 'phone_pin'}
              disabled={isSubmitting}
              onClick={() => {
                setLoginMode('phone_pin');
                setErrorMsg(null);
                setOtpInfoMsg(null);
                setAuthStatus('idle');
              }}
              className={`min-h-[44px] rounded-full text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                loginMode === 'phone_pin'
                  ? 'bg-[#FF5B00] text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Phone &amp; PIN
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={loginMode === 'otp'}
              disabled={isSubmitting}
              onClick={() => handleSwitchToOtpMode()}
              className={`min-h-[44px] rounded-full text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                loginMode === 'otp'
                  ? 'bg-[#84E000] text-[#070D18] shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Email Code
            </button>
          </div>
        </div>

        {/* --- Sign In Form --- */}
        {loginMode === 'password' ? (
          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
            {errorMsg && (
              <div role="alert" className="p-3.5 rounded-2xl bg-rose-950/85 border border-rose-700 text-rose-200 text-xs text-center font-medium space-y-2.5">
                <div className="flex items-center justify-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
                {suggestedOtpEmail !== null && (
                  <button
                    type="button"
                    onClick={() => handleSwitchToOtpMode(suggestedOtpEmail)}
                    className="w-full min-h-[40px] rounded-full bg-[#84E000] hover:bg-[#96F716] text-[#070D18] font-bold text-xs px-4 transition-colors cursor-pointer"
                  >
                    Switch to Email Code Sign-In
                  </button>
                )}
              </div>
            )}

            {/* Email or Username Input (Glowing Lime Green Border) */}
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-[#84E000]">
                <Mail className="w-5 h-5 stroke-[2.2]" />
              </div>
              <input
                id="sc-login-identifier"
                name="username"
                type="text"
                autoComplete="username"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                disabled={isSubmitting}
                value={emailOrUsername}
                onChange={(e) => {
                  setEmailOrUsername(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                  if (suggestedOtpEmail !== null) setSuggestedOtpEmail(null);
                }}
                placeholder="Email or Username"
                className="w-full min-h-[52px] bg-[#0C172B] text-white text-sm font-medium rounded-full py-4 pl-14 pr-5 border-2 border-[#84E000] shadow-[0_0_18px_rgba(132,224,0,0.22)] focus:outline-none focus:ring-2 focus:ring-[#84E000] placeholder-[#728198] disabled:opacity-60 transition-all"
              />
            </div>

            {/* Password Input (Glowing Electric Orange Border) */}
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-[#FF5B00]">
                <Lock className="w-5 h-5 stroke-[2.2]" />
              </div>
              <input
                id="sc-login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                disabled={isSubmitting}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Password"
                className="w-full min-h-[52px] bg-[#0C172B] text-white text-sm font-medium rounded-full py-4 pl-14 pr-5 border-2 border-[#FF5B00] shadow-[0_0_18px_rgba(255,91,0,0.22)] focus:outline-none focus:ring-2 focus:ring-[#FF5B00] placeholder-[#728198] disabled:opacity-60 transition-all"
              />
            </div>

            {/* Forgot? Link */}
            <div className="w-full flex items-center justify-between -mt-1 px-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleSwitchToOtpMode()}
                className="text-xs font-semibold text-slate-300 hover:text-[#84E000] disabled:opacity-50 cursor-pointer"
              >
                Use 6-digit email code instead
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  setResetEmail(emailOrUsername);
                  setResetErrorMsg(null);
                  setResetSuccessMsg(null);
                  setIsForgotModalOpen(true);
                }}
                className="text-sm font-semibold text-[#FF5B00] hover:underline disabled:opacity-50 cursor-pointer"
              >
                Forgot?
              </button>
            </div>

            {/* Solid Lime Green LOG IN Button with explicit Loading State */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[54px] py-4 px-6 rounded-full bg-[#84E000] hover:bg-[#96F716] active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed text-[#070D18] font-black text-base tracking-wider uppercase shadow-lg shadow-[#84E000]/30 transition-all cursor-pointer flex items-center justify-center gap-2 mt-1"
            >
              {authStatus === 'loading' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin stroke-[2.6]" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Log In</span>
              )}
            </button>
          </form>
        ) : loginMode === 'phone_pin' ? (
          <form onSubmit={handlePhonePinSubmit} className="w-full flex flex-col gap-5">
            {errorMsg && (
              <div role="alert" className="p-3.5 rounded-2xl bg-rose-950/85 border border-rose-700 text-rose-200 text-xs text-center font-medium flex items-center justify-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {pinResetInfoMsg && (
              <div className="p-3 rounded-2xl bg-emerald-950/80 border border-emerald-600/70 text-emerald-200 text-xs text-center font-medium flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#84E000] shrink-0" />
                <span>{pinResetInfoMsg}</span>
              </div>
            )}

            <div className="relative w-full">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-[#84E000]">
                <Phone className="w-5 h-5 stroke-[2.2]" />
              </div>
              <input
                id="sc-pin-phone"
                name="tel"
                type="tel"
                inputMode="tel"
                disabled={isSubmitting}
                value={pinPhone}
                onChange={(e) => {
                  setPinPhone(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Phone / WhatsApp (e.g. 08031234567)"
                className="w-full min-h-[52px] bg-[#0C172B] text-white text-sm font-medium rounded-full py-4 pl-14 pr-5 border-2 border-[#84E000] shadow-[0_0_18px_rgba(132,224,0,0.22)] focus:outline-none focus:ring-2 focus:ring-[#84E000] placeholder-[#728198] disabled:opacity-60 transition-all font-mono"
              />
            </div>

            {pinResetMode === 'none' ? (
              <>
                <div className="relative w-full">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-[#FF5B00]">
                    <KeyRound className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <input
                    id="sc-pin-code"
                    name="pin"
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    disabled={isSubmitting}
                    value={pinDigits}
                    onChange={(e) => {
                      setPinDigits(e.target.value.replace(/\D/g, '').slice(0, 4));
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="4-Digit Security PIN"
                    className="w-full min-h-[52px] bg-[#0C172B] text-white text-sm font-mono font-bold tracking-[0.3em] rounded-full py-4 pl-14 pr-5 border-2 border-[#FF5B00] shadow-[0_0_18px_rgba(255,91,0,0.22)] focus:outline-none focus:ring-2 focus:ring-[#FF5B00] placeholder-[#728198] placeholder:tracking-normal placeholder:font-sans disabled:opacity-60 transition-all"
                  />
                </div>

                <div className="flex justify-end -mt-2 px-2">
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => {
                      setPinResetMode('request');
                      setErrorMsg(null);
                      setPinResetInfoMsg(null);
                    }}
                    className="text-xs font-semibold text-[#FF5B00] hover:underline cursor-pointer"
                  >
                    Forgot 4-digit PIN?
                  </button>
                </div>
              </>
            ) : pinResetMode === 'verify' ? (
              <>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  disabled={isSubmitting}
                  value={pinResetCode}
                  onChange={(e) => setPinResetCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="6-Digit Email Recovery Code"
                  className="w-full min-h-[52px] bg-[#0C172B] text-white text-center text-base font-mono font-bold tracking-[0.3em] rounded-full py-3.5 px-5 border-2 border-[#84E000] focus:outline-none placeholder-[#728198] placeholder:tracking-normal placeholder:font-sans"
                />
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  disabled={isSubmitting}
                  value={pinResetNewPin}
                  onChange={(e) => setPinResetNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="Choose New 4-Digit PIN"
                  className="w-full min-h-[52px] bg-[#0C172B] text-white text-center text-base font-mono font-bold tracking-[0.3em] rounded-full py-3.5 px-5 border-2 border-[#FF5B00] focus:outline-none placeholder-[#728198] placeholder:tracking-normal placeholder:font-sans"
                />
              </>
            ) : (
              <p className="text-xs text-slate-300 text-center px-2">
                Enter your phone number above to email a 6-digit reset code to your saved recovery email.
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[54px] py-4 px-6 rounded-full bg-[#FF5B00] hover:bg-[#FF6E1A] active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed text-white font-black text-base tracking-wider uppercase shadow-lg shadow-[#FF5B00]/30 transition-all cursor-pointer flex items-center justify-center gap-2 mt-1"
            >
              {authStatus === 'loading' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin stroke-[2.6]" />
                  <span>
                    {pinResetMode === 'request'
                      ? 'Sending Code...'
                      : pinResetMode === 'verify'
                      ? 'Resetting PIN...'
                      : 'Signing In...'}
                  </span>
                </>
              ) : (
                <span>
                  {pinResetMode === 'request'
                    ? 'Send 6-Digit Email Code'
                    : pinResetMode === 'verify'
                    ? 'Verify & Set New PIN'
                    : 'Sign In with Phone & PIN'}
                </span>
              )}
            </button>

            {pinResetMode !== 'none' && (
              <button
                type="button"
                onClick={() => {
                  setPinResetMode('none');
                  setErrorMsg(null);
                  setPinResetInfoMsg(null);
                }}
                className="text-xs font-semibold text-slate-300 hover:text-white text-center cursor-pointer"
              >
                Back to Phone &amp; PIN Sign In
              </button>
            )}
          </form>
        ) : (
          <form
            onSubmit={otpStep === 'email' ? handleSendLoginOtp : handleVerifyLoginOtp}
            className="w-full flex flex-col gap-4"
          >
            {errorMsg && (
              <div role="alert" className="p-3 rounded-xl bg-rose-950/85 border border-rose-700 text-rose-200 text-xs text-center font-medium flex items-center justify-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {otpInfoMsg && (
              <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-600/70 text-emerald-200 text-xs text-center font-medium flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#84E000] shrink-0" />
                <span>{otpInfoMsg}</span>
              </div>
            )}

            {otpStep === 'email' ? (
              <>
                <div className="relative w-full">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-[#84E000]">
                    <Mail className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <input
                    id="sc-otp-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    disabled={isSubmitting || otpSending}
                    value={otpEmail}
                    onChange={(e) => {
                      setOtpEmail(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="Registered Email Address"
                    className="w-full min-h-[52px] bg-[#0C172B] text-white text-sm font-medium rounded-full py-4 pl-14 pr-5 border-2 border-[#84E000] shadow-[0_0_18px_rgba(132,224,0,0.22)] focus:outline-none focus:ring-2 focus:ring-[#84E000] placeholder-[#728198] disabled:opacity-60 transition-all"
                  />
                </div>

                <p className="text-[11px] text-slate-400 text-center leading-relaxed px-2">
                  Sign in across any phone or browser with a one-time 6-digit verification code sent to your signup email.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting || otpSending || !otpEmail.trim()}
                  className="w-full min-h-[54px] py-4 px-6 rounded-full bg-[#84E000] hover:bg-[#96F716] active:scale-[0.98] disabled:opacity-65 disabled:cursor-not-allowed text-[#070D18] font-black text-sm tracking-wider uppercase shadow-lg shadow-[#84E000]/30 transition-all cursor-pointer flex items-center justify-center gap-2 mt-1"
                >
                  {otpSending ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin stroke-[2.6]" />
                      <span>Sending Code...</span>
                    </>
                  ) : (
                    <span>Send 6-Digit Code</span>
                  )}
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs text-slate-300 px-2">
                  <span className="truncate font-mono">{otpDeliveredTo || otpEmail}</span>
                  <button
                    type="button"
                    disabled={isSubmitting || otpSending}
                    onClick={() => {
                      setOtpStep('email');
                      setOtpCode('');
                      setOtpInfoMsg(null);
                      setErrorMsg(null);
                    }}
                    className="text-[#FF5B00] font-semibold hover:underline shrink-0 ml-2 cursor-pointer"
                  >
                    Change email
                  </button>
                </div>

                <div className="relative w-full">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-[#FF5B00]">
                    <Lock className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <input
                    id="sc-otp-code"
                    name="one-time-code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    disabled={isSubmitting || otpSending}
                    value={otpCode}
                    onChange={(e) => {
                      setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="Enter 6-Digit Code"
                    className="w-full min-h-[52px] bg-[#0C172B] text-white text-center text-lg font-mono font-bold tracking-[0.35em] tabular-nums rounded-full py-3.5 pl-12 pr-5 border-2 border-[#FF5B00] shadow-[0_0_18px_rgba(255,91,0,0.22)] focus:outline-none focus:ring-2 focus:ring-[#FF5B00] placeholder-[#728198] placeholder:text-sm placeholder:tracking-normal placeholder:font-sans disabled:opacity-60 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || otpSending || otpCode.length !== 6}
                  className="w-full min-h-[54px] py-4 px-6 rounded-full bg-[#84E000] hover:bg-[#96F716] active:scale-[0.98] disabled:opacity-65 disabled:cursor-not-allowed text-[#070D18] font-black text-base tracking-wider uppercase shadow-lg shadow-[#84E000]/30 transition-all cursor-pointer flex items-center justify-center gap-2 mt-1"
                >
                  {authStatus === 'loading' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin stroke-[2.6]" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <span>Verify &amp; Log In</span>
                  )}
                </button>

                <button
                  type="button"
                  disabled={isSubmitting || otpSending}
                  onClick={() => void handleSendLoginOtp()}
                  className="w-full min-h-[44px] py-2 rounded-full border border-[#1E304F] hover:border-[#84E000]/60 text-xs font-semibold text-slate-300 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${otpSending ? 'animate-spin' : ''}`} />
                  <span>{otpSending ? 'Resending Code...' : 'Resend Code'}</span>
                </button>
              </>
            )}
          </form>
        )}

        {/* --- OR Divider & Social Options --- */}
        <div className="w-full flex flex-col items-center mt-6">
          <div className="w-full flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-[#1D2B44]" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">OR</span>
            <div className="flex-1 h-px bg-[#1D2B44]" />
          </div>

          <div className="flex items-center justify-center gap-5 my-2">
            {/* Google Icon with Lime Green Ring */}
            <button
              onClick={handleGoogleSignIn}
              disabled={authLoading || isSubmitting}
              className="w-full max-w-[240px] h-12 rounded-full bg-[#0C172B] border-2 border-[#84E000] shadow-[0_0_14px_rgba(132,224,0,0.22)] hover:scale-[1.02] active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2.5 transition-all cursor-pointer group px-5"
              title="Sign in with Google"
              type="button"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span className="text-xs font-bold text-white">Continue with Google</span>
            </button>
          </div>

          <div className="mt-6 text-center text-sm font-normal text-slate-300">
            Don't have an account?{' '}
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => {
                if (onNavigateToSignUp) {
                  onNavigateToSignUp();
                } else {
                  onBackToLanding();
                }
              }}
              className="text-[#FF5B00] font-bold hover:underline cursor-pointer"
            >
              Sign up
            </button>
          </div>
        </div>
      </div>

      {/* Live Firebase Password Reset Modal */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0C172B] border border-[#1E304F] rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between pb-2 border-b border-[#1E304F]">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-2xl bg-[#FF5B00]/15 text-[#FF5B00] border border-[#FF5B00]/25">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Reset Account Password</h3>
                  <p className="text-[11px] text-slate-400">Receive a secure password reset link via email</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsForgotModalOpen(false);
                  setResetErrorMsg(null);
                  setResetSuccessMsg(null);
                }}
                className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSendPasswordReset} className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Registered Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => {
                      setResetEmail(e.target.value);
                      if (resetErrorMsg) setResetErrorMsg(null);
                    }}
                    placeholder="you@domain.ng"
                    className="w-full bg-[#081220] border border-[#1E304F] focus:border-[#FF5B00] rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {resetSuccessMsg && (
                <div className="p-3 bg-emerald-950/80 border border-emerald-500/60 rounded-xl text-xs text-emerald-200 flex items-start gap-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{resetSuccessMsg}</p>
                </div>
              )}

              {resetErrorMsg && (
                <div className="p-3 bg-rose-950/80 border border-rose-500/60 rounded-xl text-xs text-rose-200 flex items-start gap-2 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{resetErrorMsg}</p>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsForgotModalOpen(false);
                    setResetErrorMsg(null);
                    setResetSuccessMsg(null);
                  }}
                  className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={resetLoading || !resetEmail.trim()}
                  className="py-2.5 px-5 rounded-xl bg-[#FF5B00] hover:bg-[#e05000] disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-[#FF5B00]/25 cursor-pointer"
                >
                  {resetLoading ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Mail className="w-3.5 h-3.5" />
                  )}
                  <span>Send Reset Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Lottie Login Success Animation + Audio Chime Overlay */}
      <LoginSuccessOverlay
        isVisible={authStatus === 'success'}
        userName={authenticatedName}
        onComplete={onSignInSuccess}
        durationMs={1500}
      />
    </div>
  );
};
