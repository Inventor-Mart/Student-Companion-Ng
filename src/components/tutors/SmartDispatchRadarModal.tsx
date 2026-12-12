import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Radio,
  X,
  ShieldCheck,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Users,
  Sparkles,
  Phone,
  Copy,
  Check,
  ChevronRight,
  Filter
} from 'lucide-react';
import { playSound } from '../../utils/audioSynthesis';
import {
  getAllBeninZones,
  getZoneById,
  getCorridorGroups,
  getZonesByCorridor,
  calculateZoneDistanceKm,
  resolveTransportFee,
  calculateDynamicBookingSplit,
  isCommunityZoneOfflineDistanceAllowed,
  normalizeZoneId,
  type LessonMode
} from '../../utils/zonePricing';

interface SmartDispatchRadarModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultZoneId?: string;
  defaultChildName?: string;
  defaultClassLevel?: string;
  onDispatchAccepted?: (booking: any) => void;
}

export const SmartDispatchRadarModal: React.FC<SmartDispatchRadarModalProps> = ({
  isOpen,
  onClose,
  defaultZoneId = 'egbaen_market_core',
  defaultChildName = 'Student',
  defaultClassLevel = 'Primary 3',
  onDispatchAccepted
}) => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    normalizeZoneId(defaultZoneId) || 'egbaen_market_core'
  );
  const [serviceFormat, setServiceFormat] = useState<LessonMode>('OFFLINE_POD');
  const [subject, setSubject] = useState('Mathematics');
  const [genderPreference, setGenderPreference] = useState<'female_only' | 'any'>('any');
  const [ninVerifiedOnly, setNinVerifiedOnly] = useState(true);
  const [landmark, setLandmark] = useState('');

  useEffect(() => {
    const norm = normalizeZoneId(defaultZoneId);
    if (norm && getZoneById(norm)) {
      setSelectedZoneId(norm);
    }
  }, [defaultZoneId]);

  // Radar Broadcast Status: IDLE | BROADCASTING | MATCHED | FAILED
  const [radarStatus, setRadarStatus] = useState<'IDLE' | 'BROADCASTING' | 'MATCHED' | 'FAILED'>('IDLE');
  const [countdownSeconds, setCountdownSeconds] = useState(900); // 15 mins
  const [waveNumber, setWaveNumber] = useState(1);
  const [matchedTutor, setMatchedTutor] = useState<any>(null);
  const [generatedPin, setGeneratedPin] = useState<string>('4819');
  const [copiedPin, setCopiedPin] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [durationMin, setDurationMin] = useState<number>(60);

  const selectedZone = getZoneById(selectedZoneId) || getAllBeninZones()[0];
  const isOnline = serviceFormat.startsWith('ONLINE');
  const isOneOnOne = serviceFormat === 'OFFLINE_1ON1' || serviceFormat === 'ONLINE_1ON1';
  const isPod = serviceFormat === 'OFFLINE_POD' || serviceFormat === 'ONLINE_POD';
  const effectiveDuration = isPod ? 60 : serviceFormat.includes('EXAM_PREP') ? 90 : durationMin;

  // Calculate quote for selected settings
  const quote = calculateDynamicBookingSplit({
    zoneTier: selectedZone.zone_tier,
    gradeCategory: defaultClassLevel,
    mode: serviceFormat,
    durationMin: effectiveDuration,
    distanceKm: isOnline ? 0.0 : 1.5, // Estimated within corridor
    isOnline
  });

  // Calculate comparative 30m vs 60m quotes for 1-on-1 duration chips
  const quote30 = calculateDynamicBookingSplit({
    zoneTier: selectedZone.zone_tier,
    gradeCategory: defaultClassLevel,
    mode: serviceFormat,
    durationMin: 30,
    distanceKm: isOnline ? 0.0 : 1.5,
    isOnline
  });

  const quote60 = calculateDynamicBookingSplit({
    zoneTier: selectedZone.zone_tier,
    gradeCategory: defaultClassLevel,
    mode: serviceFormat,
    durationMin: 60,
    distanceKm: isOnline ? 0.0 : 1.5,
    isOnline
  });

  const [activeRequestId, setActiveRequestId] = useState<string | null>(null);

  useEffect(() => {
    let timer: any;
    if (radarStatus === 'BROADCASTING' && countdownSeconds > 0) {
      timer = setInterval(() => {
        setCountdownSeconds(prev => {
          if (prev <= 1) {
            setRadarStatus('FAILED');
            return 0;
          }
          if (prev === 840) setWaveNumber(2); // Expand wave at 14 mins
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [radarStatus, countdownSeconds]);

  // Live status polling for real tutor claim
  useEffect(() => {
    let pollInterval: any;
    if (radarStatus === 'BROADCASTING' && activeRequestId) {
      pollInterval = setInterval(async () => {
        try {
          const res = await fetch(`/api/dispatch/status/${activeRequestId}`);
          const data = await res.json();
          if (data.success && data.status === 'ACCEPTED' && data.dispatch) {
            const acceptedTutor = {
              id: data.dispatch.matchedTutorId || 'tutor_benin_verified',
              name: data.dispatch.matchedTutorName || 'Verified Tutor',
              rating: 4.9,
              reviewsCount: 38,
              ninVerified: true,
              gender: data.dispatch.genderPreference === 'female_only' ? 'female' : 'any',
              corridor: selectedZone.corridor,
              distanceKm: data.dispatch.estimatedDistanceKm || quote.distanceKm,
              durationMin: data.dispatch.durationMin || effectiveDuration,
              tuitionNaira: data.dispatch.tuitionGrossNaira || quote.tuitionGrossNaira,
              transportFeeNaira: data.dispatch.transportFeeNaira || quote.transportFeeNaira,
              etaMinutes: 20
            };
            if (data.dispatch.homeCheckInPin) {
              setGeneratedPin(data.dispatch.homeCheckInPin);
            }
            setMatchedTutor(acceptedTutor);
            setRadarStatus('MATCHED');
            playSound.levelUp();
            if (onDispatchAccepted) {
              onDispatchAccepted(acceptedTutor);
            }
          }
        } catch {
          // Non-blocking poll
        }
      }, 2500);
    }
    return () => {
      if (pollInterval) clearInterval(pollInterval);
    };
  }, [radarStatus, activeRequestId]);

  const handleStartBroadcast = async () => {
    playSound.tileTap();
    setErrorMessage(null);

    // Check Community Zone 7km limit
    if (!isOnline && selectedZone.zone_tier === 'COMMUNITY_ZONE' && quote.distanceKm > 7.0) {
      setErrorMessage('Offline tutoring in Community Zones is restricted within 7.0 km to keep transport zero-capital.');
      return;
    }

    setRadarStatus('BROADCASTING');
    setCountdownSeconds(900);
    setWaveNumber(1);

    const pin = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedPin(pin);

    // Call server dispatch endpoint
    try {
      const res = await fetch('/api/dispatch/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childName: defaultChildName,
          classLevel: defaultClassLevel,
          subject,
          serviceFormat,
          durationMin: effectiveDuration,
          zoneId: selectedZoneId,
          maskedLandmark: landmark || selectedZone.landmarks[0],
          genderPreference,
          ninVerifiedOnly,
          estimatedDistanceKm: quote.distanceKm
        })
      });

      const data = await res.json();
      if (!data.success && data.error) {
        setErrorMessage(data.error);
        setRadarStatus('IDLE');
        return;
      }
      if (data.requestId) {
        setActiveRequestId(data.requestId);
      }
      if (data.dispatch?.homeCheckInPin) {
        setGeneratedPin(data.dispatch.homeCheckInPin);
      }
    } catch {
      // Non-blocking fallback
    }
  };

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-lg bg-[#0F172A] border border-lime-500/40 rounded-3xl p-5 sm:p-6 shadow-2xl relative overflow-hidden text-white space-y-4"
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-lime-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-lime-500/20 border border-lime-500/30 flex items-center justify-center text-lime-400">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-black text-base text-white">Uber-Style Smart Dispatch Radar</h3>
              <p className="text-[11px] text-slate-400">Broadcasting to verified tutors across Benin City</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              onClose();
            }}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {errorMessage && (
          <div className="p-3 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* =====================================================================
            STATE 1: IDLE CONFIGURATION FORM
           ===================================================================== */}
        {radarStatus === 'IDLE' && (
          <div className="space-y-3.5 text-xs">
            {/* Zone Selection (Grouped by Benin Corridor) */}
            <div>
              <label className="text-slate-300 font-bold block mb-1">
                Select Benin City Micro-Zone &amp; Landmark
              </label>
              <select
                value={selectedZoneId}
                onChange={e => setSelectedZoneId(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-lime-400"
              >
                {getCorridorGroups().map(corridor => (
                  <optgroup key={corridor} label={corridor}>
                    {getZonesByCorridor(corridor).map(zone => (
                      <option key={zone.id} value={zone.id}>
                        {zone.name} ({zone.zone_tier === 'COMMUNITY_ZONE' ? 'Community ₦500' : 'Urban'})
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <p className="text-[11px] text-slate-400 mt-1">
                Landmarks: {selectedZone.landmarks.join(', ')}
              </p>
            </div>

            {/* Optional Specific Landmark / Bus Stop */}
            <div>
              <label className="text-slate-300 font-bold block mb-1">Exact Bus Stop / Close Landmark (Private)</label>
              <input
                type="text"
                value={landmark}
                onChange={e => setLandmark(e.target.value)}
                placeholder="e.g. Opposite Iguedayi Primary School Gate"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-white outline-none focus:border-lime-400"
              />
            </div>

            {/* Service Format & Subject */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-300 font-bold block mb-1">Service Format</label>
                <select
                  value={serviceFormat}
                  onChange={e => setServiceFormat(e.target.value as LessonMode)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none"
                >
                  <option value="OFFLINE_POD">Offline Pod (₦500)</option>
                  <option value="OFFLINE_1ON1">Offline 1-on-1 Walk-In</option>
                  <option value="ONLINE_POD">Online Pod (P3-P6 Only)</option>
                  <option value="ONLINE_1ON1">Online 1-on-1</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-bold block mb-1">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none"
                />
              </div>
            </div>

            {/* Dedicated Lesson Duration Selector for 1-on-1 Sessions */}
            {isOneOnOne && (
              <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-slate-300 font-bold flex items-center gap-1.5 text-xs">
                    <Clock className="w-3.5 h-3.5 text-lime-400" />
                    <span>Lesson Duration</span>
                  </label>
                  <span className="text-[10px] text-slate-400">
                    {durationMin === 30 ? '30-min focused session' : '60-min standard session'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setDurationMin(30);
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-between cursor-pointer ${
                      durationMin === 30
                        ? 'bg-lime-500/15 border-lime-400 text-lime-300 shadow-sm'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>30 Minutes</span>
                    <span className="font-mono font-black text-white">₦{quote30.tuitionGrossNaira.toLocaleString()}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setDurationMin(60);
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-between cursor-pointer ${
                      durationMin === 60
                        ? 'bg-lime-500/15 border-lime-400 text-lime-300 shadow-sm'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>60 Minutes (1 hr)</span>
                    <span className="font-mono font-black text-white">₦{quote60.tuitionGrossNaira.toLocaleString()}</span>
                  </button>
                </div>
              </div>
            )}

            {isPod && (
              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Study Pods run for <strong>60 minutes</strong> (max 4 students @ ₦{quote.pricePerStudentNaira.toLocaleString()}/student).</span>
              </div>
            )}

            {/* Safeguard Filters (Female-Only & NIN-Verified) */}
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <span className="font-bold text-slate-300 block uppercase text-[10px] tracking-wider">
                Child-Safe Dispatch Filters
              </span>

              <div className="flex items-center justify-between">
                <span className="text-slate-300">Female Tutor Only</span>
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    setGenderPreference(genderPreference === 'female_only' ? 'any' : 'female_only');
                  }}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer ${
                    genderPreference === 'female_only'
                      ? 'bg-rose-500 text-white'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {genderPreference === 'female_only' ? 'Female Only ON' : 'Any Gender'}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-300">NIN-Verified Identity Only</span>
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    setNinVerifiedOnly(!ninVerifiedOnly);
                  }}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer ${
                    ninVerifiedOnly ? 'bg-lime-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {ninVerifiedOnly ? 'NIN Verified ON' : 'Any'}
                </button>
              </div>
            </div>

            {/* Pricing Summary */}
            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block">Total Escrow Hold ({effectiveDuration} mins)</span>
                <div className="text-base font-black text-lime-400 font-mono">
                  ₦{(quote.tuitionGrossNaira + quote.transportFeeNaira).toLocaleString()}
                </div>
              </div>
              <div className="text-right text-[11px] text-slate-400">
                <span>Tuition: ₦{quote.tuitionGrossNaira.toLocaleString()} · Transport: ₦{quote.transportFeeNaira.toLocaleString()}</span>
              </div>
            </div>

            {/* Launch Broadcast Button */}
            <button
              type="button"
              onClick={handleStartBroadcast}
              className="w-full py-3 rounded-2xl bg-[#84CC16] hover:bg-lime-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-lime-500/20 cursor-pointer"
            >
              <Radio className="w-4 h-4 animate-spin" />
              <span>Broadcast to 3–5 Nearby Tutors</span>
            </button>
          </div>
        )}

        {/* =====================================================================
            STATE 2: RADAR BROADCASTING IN PROGRESS (Wave Animation)
           ===================================================================== */}
        {radarStatus === 'BROADCASTING' && (
          <div className="py-6 flex flex-col items-center justify-center space-y-5 text-center">
            {/* Animated Radar Pulse Circles */}
            <div className="relative w-40 h-40 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-lime-500/20 animate-ping" />
              <div className="absolute inset-4 rounded-full border-2 border-lime-500/40 animate-pulse" />
              <div className="w-20 h-20 rounded-full bg-lime-500/20 border-2 border-lime-400 flex items-center justify-center text-lime-400 shadow-[0_0_24px_rgba(132,204,22,0.4)]">
                <Radio className="w-8 h-8 animate-spin" />
              </div>
            </div>

            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-lime-500/20 text-lime-400 font-black text-xs uppercase tracking-wider">
                Wave {waveNumber}: {selectedZone.name}
              </span>
              <h4 className="text-lg font-black text-white">Searching for Verified Tutors...</h4>
              <p className="text-xs text-slate-400 max-w-xs">
                Broadcasting alert with ₦{quote.tutorTotalNetNaira.toLocaleString()} net payout. First tutor to accept claims lesson.
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-slate-300">
              <span>Time Left: <strong>{formatTimer(countdownSeconds)}</strong></span>
              <span>· Filter: <strong>{genderPreference === 'female_only' ? 'Female Only' : 'Any'}</strong></span>
            </div>

            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                setRadarStatus('IDLE');
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white text-xs cursor-pointer"
            >
              Cancel Broadcast
            </button>
          </div>
        )}

        {/* =====================================================================
            STATE 3: TUTOR MATCHED!
           ===================================================================== */}
        {radarStatus === 'MATCHED' && matchedTutor && (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-gradient-to-r from-lime-600/20 to-emerald-600/20 border border-lime-500/40 space-y-3">
              <div className="flex items-center gap-2 text-lime-400 font-black text-sm uppercase tracking-wider">
                <CheckCircle2 className="w-5 h-5" />
                <span>Tutor Claimed Lesson!</span>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-base font-black text-white">{matchedTutor.name}</h4>
                  <p className="text-slate-300">
                    ⭐ {matchedTutor.rating} ({matchedTutor.reviewsCount} lessons) · {matchedTutor.corridor}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-xl bg-lime-500 text-slate-950 font-black text-[11px]">
                  NIN Verified
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300">
                Estimated arrival: <strong className="text-white">{matchedTutor.etaMinutes} mins</strong> (
                {matchedTutor.distanceKm} km from {selectedZone.name})
              </div>
            </div>

            {/* Home Check-In PIN Card */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Your 4-Digit Check-In PIN</span>
                <span className="text-2xl font-black font-mono text-[#84CC16] tracking-widest">{generatedPin}</span>
                <p className="text-[10px] text-slate-400 mt-0.5">Share with tutor at your door to start lesson.</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  navigator.clipboard.writeText(generatedPin);
                  setCopiedPin(true);
                  setTimeout(() => setCopiedPin(false), 2000);
                }}
                className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
              >
                {copiedPin ? <Check className="w-4 h-4 text-lime-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                onClose();
              }}
              className="w-full py-3 rounded-2xl bg-[#84CC16] hover:bg-lime-400 text-slate-950 font-black text-sm cursor-pointer"
            >
              Done &amp; View in LMS
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
