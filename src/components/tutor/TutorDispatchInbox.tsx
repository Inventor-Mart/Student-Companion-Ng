import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Radio,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Star,
  Users,
  Send,
  X,
  Sparkles,
  KeyRound,
  FileText,
  Volume2,
  ArrowRight,
  Filter
} from 'lucide-react';
import { playSound } from '../../utils/audioSynthesis';
import { getAllBeninZones, getZoneById, normalizeZoneId } from '../../utils/zonePricing';
import { getFirebaseAuthHeaders } from '../../lib/firebase';
import { useApp } from '../../context/AppContext';
import type { TutorBooking } from '../../types';

interface TutorDispatchInboxProps {
  tutorBookings: TutorBooking[];
  activeTutorId?: string;
  activeTutorName?: string;
  onRefreshBookings?: () => void;
}

export const TutorDispatchInbox: React.FC<TutorDispatchInboxProps> = ({
  tutorBookings,
  activeTutorId,
  activeTutorName,
  onRefreshBookings
}) => {
  const { currentUserProfile } = useApp();
  const tutorData = currentUserProfile?.tutorData;
  const resolvedTutorId = activeTutorId || currentUserProfile?.id || '';
  const resolvedTutorName = activeTutorName || currentUserProfile?.fullName || 'Verified Tutor';
  const resolvedIsNinVerified = Boolean(tutorData?.nin || tutorData?.verification?.isVerified);
  const resolvedGender = tutorData?.gender || 'Not set';
  const resolvedSubjects: string[] =
    Array.isArray(tutorData?.proficientSubjects) && tutorData.proficientSubjects.length > 0
      ? tutorData.proficientSubjects
      : tutorData?.subjectSpecialization
        ? [tutorData.subjectSpecialization]
        : [];

  // Tutor availability & zone preferences
  const [isAvailableForRadar, setIsAvailableForRadar] = useState(
    tutorData?.availableForDispatch !== false
  );
  const [selectedHomeZoneId, setSelectedHomeZoneId] = useState<string>(
    () => normalizeZoneId(tutorData?.zoneId) || 'egbaen_market_core'
  );
  const [canHostPods, setCanHostPods] = useState(
    tutorData?.supportsStudyPods !== false
  );

  // Sync zone when tutor profile updates
  React.useEffect(() => {
    const norm = normalizeZoneId(tutorData?.zoneId);
    if (norm && getZoneById(norm)) {
      setSelectedHomeZoneId(norm);
    }
  }, [tutorData?.zoneId]);

  // Live incoming dispatch wave (empty until real broadcast arrives)
  const [incomingAlert, setIncomingAlert] = useState<any | null>(null);
  const [claimedPrivateBanner, setClaimedPrivateBanner] = useState<{
    studentName: string;
    parentName: string;
    parentPhone: string;
    exactAddress: string;
    landmark: string;
  } | null>(null);

  // Check-In PIN Modal state
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
  const [selectedBookingForCheckIn, setSelectedBookingForCheckIn] = useState<any>(null);
  const [enteredPin, setEnteredPin] = useState('');
  const [pinVerificationStatus, setPinVerificationStatus] = useState<'idle' | 'verifying' | 'success' | 'error'>('idle');
  const [pinErrorMessage, setPinErrorMessage] = useState('');

  // 10-Second 3-Tap Lesson Report Modal state
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [selectedBookingForReport, setSelectedBookingForReport] = useState<any>(null);
  const [reportTopic, setReportTopic] = useState('Core Concept Mastery & Worked Examples');
  const [reportStars, setReportStars] = useState(5);
  const [reportHomework, setReportHomework] = useState('Complete practice exercises 1–5');
  const [reportSaved, setReportSaved] = useState(false);

  const homeZone = getZoneById(selectedHomeZoneId) || getAllBeninZones()[0];

  // Poll for live active dispatch waves from broadcasting parents
  React.useEffect(() => {
    if (!isAvailableForRadar) return;
    let isMounted = true;
    const fetchActiveWaves = async () => {
      try {
        const headers = await getFirebaseAuthHeaders().catch(() => ({} as Record<string, string>));
        const params = new URLSearchParams();
        if (resolvedTutorId) params.set('tutorId', resolvedTutorId);
        if (selectedHomeZoneId) params.set('zoneId', selectedHomeZoneId);
        if (homeZone?.corridor || tutorData?.corridor) {
          params.set('corridor', String(tutorData?.corridor || homeZone?.corridor || ''));
        }
        params.set('isNinVerified', String(resolvedIsNinVerified));
        if (resolvedGender && resolvedGender !== 'Not set') {
          params.set('gender', resolvedGender);
        }
        if (resolvedSubjects.length > 0) {
          params.set('subjects', resolvedSubjects.join(','));
        }

        const res = await fetch(`/api/dispatch/active-waves?${params.toString()}`, { headers });
        const data = await res.json();
        if (isMounted && data.success && Array.isArray(data.dispatches) && data.dispatches.length > 0) {
          const live = data.dispatches[0];
          const remainingSec = Math.max(
            0,
            Math.round((new Date(live.expiresAt).getTime() - Date.now()) / 1000)
          );
          setIncomingAlert({
            id: live.id,
            childName: live.childName,
            classLevel: live.classLevel,
            subject: live.subject,
            serviceFormat: live.serviceFormat,
            zoneName: live.zoneName || live.maskedLandmark,
            landmark: live.maskedLandmark,
            distanceKm: live.estimatedDistanceKm || 0,
            tuitionGrossNaira: live.tuitionGrossNaira,
            durationMin: live.durationMin || 60,
            transportFeeNaira: live.transportFeeNaira,
            commissionRatePercent: live.commissionRatePercent,
            tutorNetNaira: live.tutorNetNaira,
            secondsRemaining: remainingSec || 780
          });
        } else if (isMounted && data.success && Array.isArray(data.dispatches) && data.dispatches.length === 0) {
          setIncomingAlert(null);
        }
      } catch {
        // Non-blocking
      }
    };
    fetchActiveWaves();
    const interval = setInterval(fetchActiveWaves, 5000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [
    isAvailableForRadar,
    resolvedTutorId,
    selectedHomeZoneId,
    homeZone?.corridor,
    tutorData?.corridor,
    resolvedIsNinVerified,
    resolvedGender,
    resolvedSubjects.join(',')
  ]);

  const handleAcceptIncomingAlert = async () => {
    if (!incomingAlert) return;
    playSound.levelUp();
    try {
      const headers = await getFirebaseAuthHeaders().catch(() => ({} as Record<string, string>));
      const res = await fetch('/api/dispatch/accept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({
          requestId: incomingAlert.id,
          tutorId: resolvedTutorId,
          tutorName: resolvedTutorName
        })
      });
      const data = await res.json().catch(() => null);
      if (data?.success) {
        setClaimedPrivateBanner({
          studentName: data.studentName || incomingAlert.childName,
          parentName: data.parentName || 'Parent',
          parentPhone: data.parentPhone || '',
          exactAddress:
            data.exactAddress ||
            [data.houseNumber, data.streetName].filter(Boolean).join(' ') ||
            'Confirmed in booking details',
          landmark: data.landmark || incomingAlert.landmark
        });
      }
    } catch {
      // Non-blocking
    }
    setIncomingAlert(null);
    if (onRefreshBookings) onRefreshBookings();
  };

  const handleVerifyPinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (enteredPin.length !== 4) {
      setPinErrorMessage('Please enter a valid 4-digit PIN.');
      setPinVerificationStatus('error');
      return;
    }

    setPinVerificationStatus('verifying');
    setPinErrorMessage('');

    try {
      const headers = await getFirebaseAuthHeaders().catch(() => ({} as Record<string, string>));
      const res = await fetch('/api/bookings/verify-checkin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({
          bookingId: selectedBookingForCheckIn?.id || '',
          enteredPin
        })
      });

      const data = await res.json();
      if (data.success) {
        playSound.correct();
        setPinVerificationStatus('success');
        setTimeout(() => {
          setIsCheckInModalOpen(false);
          setPinVerificationStatus('idle');
          setEnteredPin('');
        }, 1800);
      } else {
        playSound.buzz();
        setPinVerificationStatus('error');
        setPinErrorMessage(data.error || 'Incorrect PIN. Please re-check with parent.');
      }
    } catch {
      playSound.buzz();
      setPinVerificationStatus('error');
      setPinErrorMessage('Unable to reach server to verify Check-In PIN.');
    }
  };

  const handleSave10SecReport = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const headers = await getFirebaseAuthHeaders().catch(() => ({} as Record<string, string>));
      await fetch('/api/tutors/submit-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({
          bookingId: selectedBookingForReport?.id,
          childId: selectedBookingForReport?.childId || 'child_default',
          childName: selectedBookingForReport?.childName || 'Student',
          parentId: selectedBookingForReport?.parentId || selectedBookingForReport?.studentId || '',
          tutorName: resolvedTutorName,
          topicCovered: reportTopic,
          engagementRating: reportStars,
          homeworkNote: reportHomework
        })
      });
    } catch {
      // Non-blocking
    }
    playSound.correct();
    setReportSaved(true);
    setTimeout(() => {
      setIsReportModalOpen(false);
      setReportSaved(false);
      setSelectedBookingForReport(null);
    }, 1500);
  };

  return (
    <div className="space-y-4 text-white">
      {/* =====================================================================
          HEADER & DISPATCH AVAILABILITY TOGGLE
         ===================================================================== */}
      <div className="p-4 sm:p-5 rounded-3xl bg-[#101A2E] border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#84CC16]">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>Benin City Smart Dispatch Radar</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
            Nearby Lesson Alerts &amp; Check-In
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Auto-broadcasted lessons within your corridor. 100% transport fee kept with 0% platform cut.
          </p>
        </div>

        {/* Radar Availability Switch */}
        <div className="flex items-center gap-3 self-start sm:self-auto bg-slate-900/90 p-2 rounded-2xl border border-slate-800">
          <span className="text-xs font-bold text-slate-300">
            {isAvailableForRadar ? 'Radar Active (ON)' : 'Radar Paused'}
          </span>
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              setIsAvailableForRadar(!isAvailableForRadar);
            }}
            className={`w-11 h-6 rounded-full p-0.5 transition cursor-pointer ${
              isAvailableForRadar ? 'bg-[#84CC16]' : 'bg-slate-700'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                isAvailableForRadar ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* =====================================================================
          TUTOR CORRIDOR & MICRO-ZONE PREFERENCES
         ===================================================================== */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div>
          <label className="text-slate-400 block mb-1 font-bold">Your Primary Benin Zone</label>
          <select
            value={selectedHomeZoneId}
            onChange={e => setSelectedHomeZoneId(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none"
          >
            {getAllBeninZones().map(z => (
              <option key={z.id} value={z.id}>
                {z.name} ({z.zone_tier === 'COMMUNITY_ZONE' ? 'Community ₦500' : 'Urban'})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-slate-400 block mb-1 font-bold">Identity &amp; Vetting Status</label>
          <div className="flex items-center gap-2 py-2 px-3 rounded-xl bg-slate-950 border border-slate-800 font-bold text-slate-200">
            <ShieldCheck className={`w-4 h-4 shrink-0 ${resolvedIsNinVerified ? 'text-lime-400' : 'text-amber-400'}`} />
            <span className="truncate">
              {resolvedIsNinVerified ? 'NIN Verified' : 'Pending NIN'} · {resolvedGender}
            </span>
          </div>
        </div>

        <div>
          <label className="text-slate-400 block mb-1 font-bold">Study Pod Host Status</label>
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              setCanHostPods(!canHostPods);
            }}
            className={`w-full py-2 px-3 rounded-xl border text-left font-bold transition cursor-pointer flex items-center justify-between ${
              canHostPods
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            <span>Host Pods (Tutor Hub)</span>
            <span className="text-[10px] font-black">{canHostPods ? 'ACTIVE' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {claimedPrivateBanner && (
        <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-xs space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-black text-emerald-300 uppercase tracking-wider">
              Lesson Claimed · Home Details Revealed
            </span>
            <button
              type="button"
              onClick={() => setClaimedPrivateBanner(null)}
              className="text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-white font-bold">
            {claimedPrivateBanner.studentName} · Parent: {claimedPrivateBanner.parentName}
            {claimedPrivateBanner.parentPhone ? ` (${claimedPrivateBanner.parentPhone})` : ''}
          </p>
          <p className="text-emerald-200">
            Address: <strong>{claimedPrivateBanner.exactAddress}</strong> · Landmark: {claimedPrivateBanner.landmark}
          </p>
        </div>
      )}

      {/* =====================================================================
          INCOMING DISPATCH BROADCAST CARD (Live Wave Alert)
         ===================================================================== */}
      {isAvailableForRadar && incomingAlert ? (
        <motion.div
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="p-5 rounded-3xl bg-gradient-to-r from-lime-600/20 via-emerald-600/15 to-slate-900 border-2 border-lime-500/60 shadow-xl space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-xl bg-lime-500 text-slate-950 font-black text-xs uppercase tracking-wider tabular-nums">
                Nearby Lesson Alert · {incomingAlert.distanceKm} km away · {incomingAlert.durationMin || 60} mins
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-lime-300 tabular-nums">
              <Clock className="w-4 h-4" />
              <span>
                Expires in {Math.floor(incomingAlert.secondsRemaining / 60)}m{' '}
                {String(incomingAlert.secondsRemaining % 60).padStart(2, '0')}s
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <h3 className="text-lg font-black text-white">
              {incomingAlert.childName} ({incomingAlert.classLevel}) · {incomingAlert.subject}
            </h3>
            <p className="text-xs text-slate-300 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-lime-400 shrink-0" />
              <span>{incomingAlert.landmark} ({incomingAlert.zoneName}) · Duration: <strong className="text-lime-300">{incomingAlert.durationMin || 60} mins</strong></span>
            </p>
          </div>

          {/* Earnings Breakdown */}
          <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs tabular-nums">
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Tuition Gross</span>
              <span className="font-bold text-white font-mono">₦{incomingAlert.tuitionGrossNaira}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Transport (100% to You)</span>
              <span className="font-bold text-lime-400 font-mono">+₦{incomingAlert.transportFeeNaira}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Platform Cut</span>
              <span className="font-bold text-slate-400">{incomingAlert.commissionRatePercent}%</span>
            </div>
            <div>
              <span className="text-[10px] text-lime-400 font-bold block uppercase">Your Net Take-Home</span>
              <span className="font-black text-lg text-[#84CC16] font-mono">
                ₦{incomingAlert.tutorNetNaira.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Accept / Skip Action Buttons */}
          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                setIncomingAlert(null);
              }}
              className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-xs font-bold transition cursor-pointer"
            >
              Skip
            </button>

            <button
              type="button"
              onClick={handleAcceptIncomingAlert}
              className="flex-1 py-2.5 rounded-2xl bg-[#84CC16] hover:bg-lime-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-lime-500/25 transition cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Accept &amp; Claim Lesson (₦{incomingAlert.tutorNetNaira.toLocaleString()} · {incomingAlert.durationMin || 60}m)</span>
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <Radio className="w-4 h-4 text-[#84CC16] shrink-0" />
            <span>
              {isAvailableForRadar
                ? `Listening for live parent dispatch waves near ${homeZone.name}...`
                : 'Radar is paused. Toggle Radar Active (ON) above to receive corridor lesson waves.'}
            </span>
          </div>
        </div>
      )}

      {/* =====================================================================
          ACTIVE TUTORING SESSIONS (Check-In PIN Verification & 10-Sec Note)
         ===================================================================== */}
      <div className="p-4 sm:p-5 rounded-3xl bg-[#0B1222] border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-wider text-slate-300">
            Active Lessons Requiring Check-In or 10-Sec Report
          </h3>
          <span className="text-xs text-lime-400 font-bold">24h Auto-Escrow Protection</span>
        </div>

        <div className="space-y-3">
          {tutorBookings && tutorBookings.length > 0 ? (
            tutorBookings.map((b: any) => (
              <div
                key={b.id}
                className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[11px] text-lime-400 font-bold uppercase">
                    <span className="w-2 h-2 rounded-full bg-lime-400" />
                    <span>
                      {b.date || 'Today'} · {b.timeSlot || 'Session'} · {b.durationMin || (String(b.topic || '').includes('30m') ? 30 : 60)} mins
                    </span>
                  </div>
                  <h4 className="text-base font-black text-white">{b.studentName || 'Student'} · {b.subject}</h4>
                  <p className="text-slate-400">
                    {b.topic} · Escrow: <strong className="text-white">₦{b.amountNaira?.toLocaleString()}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start md:self-auto">
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setSelectedBookingForCheckIn({ id: b.id, childName: b.studentName || 'Student' });
                      setIsCheckInModalOpen(true);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-lime-500/15 hover:bg-lime-500/25 text-lime-300 border border-lime-500/30 font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>Enter Parent PIN</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setSelectedBookingForReport({ id: b.id, childName: b.studentName || 'Student' });
                      setIsReportModalOpen(true);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>10-Sec Note</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-center space-y-1.5 text-xs">
              <p className="font-bold text-white">No active lesson sessions requiring check-in yet.</p>
              <p className="text-slate-400">
                Accepted dispatch requests and confirmed parent bookings will appear here for Check-In PIN entry and 10-second progress notes.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* =====================================================================
          CHECK-IN PIN VERIFICATION MODAL
         ===================================================================== */}
      <AnimatePresence>
        {isCheckInModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm bg-[#0F172A] border border-lime-500/40 rounded-3xl p-6 shadow-2xl text-white space-y-4 text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-lime-500/20 border border-lime-500/30 flex items-center justify-center text-lime-400 mx-auto">
                <KeyRound className="w-6 h-6" />
              </div>

              <div>
                <h3 className="font-black text-lg text-white">Enter Parent's Check-In PIN</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Ask {selectedBookingForCheckIn?.childName}'s parent for their 4-digit code to verify lesson arrival.
                </p>
              </div>

              {pinVerificationStatus === 'success' ? (
                <div className="p-4 rounded-2xl bg-lime-500/20 border border-lime-500/40 text-xs text-lime-300 space-y-1">
                  <CheckCircle2 className="w-6 h-6 text-lime-400 mx-auto" />
                  <span className="font-black text-white block">PIN Verified!</span>
                  <span>Lesson check-in confirmed. 24h auto-escrow countdown started.</span>
                </div>
              ) : (
                <form onSubmit={handleVerifyPinSubmit} className="space-y-4">
                  <input
                    type="text"
                    maxLength={4}
                    value={enteredPin}
                    onChange={e => setEnteredPin(e.target.value.replace(/\D/g, ''))}
                    placeholder="• • • •"
                    className="w-44 text-center font-mono text-3xl font-black bg-slate-900 border-2 border-lime-500/40 rounded-2xl py-3 text-white tracking-widest outline-none mx-auto block focus:border-lime-400"
                    autoFocus
                  />

                  {pinErrorMessage && (
                    <p className="text-xs text-rose-400 font-bold">{pinErrorMessage}</p>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsCheckInModalOpen(false)}
                      className="flex-1 py-2 rounded-xl text-xs text-slate-400 hover:text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={enteredPin.length !== 4 || pinVerificationStatus === 'verifying'}
                      className="flex-1 py-2.5 rounded-xl bg-[#84CC16] hover:bg-lime-400 disabled:opacity-40 text-slate-950 font-black text-xs cursor-pointer"
                    >
                      {pinVerificationStatus === 'verifying' ? 'Verifying...' : 'Confirm Start'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          10-SECOND 3-TAP LESSON REPORT MODAL
         ===================================================================== */}
      <AnimatePresence>
        {isReportModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-[#0F172A] border border-slate-800 rounded-3xl p-6 shadow-2xl text-white space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-black text-base text-white">10-Second Lesson Update</h3>
                  <p className="text-xs text-slate-400">Quick 3-tap scorecard for {selectedBookingForReport?.childName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsReportModalOpen(false)}
                  className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {reportSaved ? (
                <div className="p-4 rounded-2xl bg-lime-500/20 border border-lime-500/40 text-center space-y-1">
                  <CheckCircle2 className="w-6 h-6 text-lime-400 mx-auto" />
                  <span className="font-black text-white block">Report Saved to Parent's LMS</span>
                </div>
              ) : (
                <form onSubmit={handleSave10SecReport} className="space-y-3.5 text-xs">
                  {/* Tap 1: Topic */}
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">1. Topic Covered</label>
                    <input
                      type="text"
                      value={reportTopic}
                      onChange={e => setReportTopic(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none"
                    />
                  </div>

                  {/* Tap 2: Engagement Stars */}
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">2. Engagement (1 to 5 Stars)</label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => {
                            playSound.tileTap();
                            setReportStars(star);
                          }}
                          className={`p-2 rounded-xl transition cursor-pointer ${
                            star <= reportStars
                              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                              : 'bg-slate-900 text-slate-600'
                          }`}
                        >
                          <Star className="w-5 h-5 fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tap 3: Homework Note */}
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">3. Homework Assignment (Optional)</label>
                    <input
                      type="text"
                      value={reportHomework}
                      onChange={e => setReportHomework(e.target.value)}
                      placeholder="e.g. Complete questions 1 to 5 in Textbook."
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsReportModalOpen(false)}
                      className="px-4 py-2 rounded-xl text-slate-400 hover:text-white cursor-pointer"
                    >
                      Dismiss
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-[#84CC16] hover:bg-lime-400 text-slate-950 font-black cursor-pointer"
                    >
                      Submit Update
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
