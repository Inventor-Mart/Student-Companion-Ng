import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  X,
  Share2,
  CheckCircle2,
  Plus,
  ShieldCheck,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  Filter
} from 'lucide-react';
import { playSound } from '../../utils/audioSynthesis';
import { getAllBeninZones, getZoneById, type ZoneTier } from '../../utils/zonePricing';
import type { StudyPod, StudyPodGradeBand } from '../../types';

interface StudyPodsExplorerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJoinPod?: (pod: StudyPod) => void;
  onCreatePod?: () => void;
  activeParentUserId?: string;
  activeParentName?: string;
}

export const StudyPodsExplorerModal: React.FC<StudyPodsExplorerModalProps> = ({
  isOpen,
  onClose,
  onJoinPod,
  onCreatePod,
  activeParentUserId = 'parent_demo',
  activeParentName = 'Parent'
}) => {
  const [selectedCorridor, setSelectedCorridor] = useState<string>('ALL');
  const [selectedGradeBand, setSelectedGradeBand] = useState<string>('ALL');
  const [copiedShareUrl, setCopiedShareUrl] = useState<string | null>(null);

  // Sample active study pods across Benin City micro-zones
  const [pods, setPods] = useState<StudyPod[]>([
    {
      podId: 'pod_siluko_math_1',
      tutorId: 'tutor_benin_verified_1',
      tutorName: 'Teacher Blessing (UNIBEN Grad)',
      zoneId: 'egbaen_market_core',
      zoneTier: 'COMMUNITY_ZONE',
      gradeBand: 'P3_P6',
      subject: 'Primary Mathematics & Mental Drills',
      hostType: 'HOST_PARENT',
      hostParentName: 'Mrs. Osas (Egbaen Market Junction)',
      hostAddress: 'Behind Egbaen Market, Upper Siluko Road',
      rateCardId: 'comm_lower_pod_off_60',
      pricePerStudent: 500,
      maxSeats: 4,
      seatsFilled: 3,
      startTimeIso: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
      endTimeIso: new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString(),
      status: 'CONFIRMED',
      commissionRatePercent: 20,
      hostCreditNaira: 100,
      createdAt: new Date().toISOString()
    },
    {
      podId: 'pod_ugbowo_phonics_2',
      tutorId: 'tutor_benin_verified_2',
      tutorName: 'Mr. Emmanuel (Early Years Specialist)',
      zoneId: 'ugbowo_uniben_main_gate',
      zoneTier: 'COMMUNITY_ZONE',
      gradeBand: 'KG_P2',
      subject: 'Foundational Phonics & Reading',
      hostType: 'TUTOR_HUB',
      hostAddress: 'UNIBEN Main Gate Hub, Ekosodin Junction',
      rateCardId: 'comm_lower_pod_off_60',
      pricePerStudent: 500,
      maxSeats: 4,
      seatsFilled: 2,
      startTimeIso: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
      endTimeIso: new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString(),
      status: 'OPEN',
      commissionRatePercent: 15, // Duo Fee Shield active for 2 seats!
      hostCreditNaira: 0,
      createdAt: new Date().toISOString()
    },
    {
      podId: 'pod_gra_science_3',
      tutorId: 'tutor_benin_verified_3',
      tutorName: 'Engr. Osaro (Senior Science Master)',
      zoneId: 'gra_ihama_core',
      zoneTier: 'STANDARD_URBAN',
      gradeBand: 'SENIOR',
      subject: 'WAEC Physics & Chemistry Practicals',
      hostType: 'TUTOR_HUB',
      hostAddress: 'Ihama Road Learning Studio, GRA',
      rateCardId: 'urb_senior_pod_off_60',
      pricePerStudent: 1500,
      maxSeats: 4,
      seatsFilled: 3,
      startTimeIso: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
      endTimeIso: new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString(),
      status: 'CONFIRMED',
      commissionRatePercent: 20,
      hostCreditNaira: 250,
      createdAt: new Date().toISOString()
    }
  ]);

  const filteredPods = pods.filter(pod => {
    const zone = getZoneById(pod.zoneId);
    if (selectedCorridor !== 'ALL' && zone?.corridor !== selectedCorridor) return false;
    if (selectedGradeBand !== 'ALL' && pod.gradeBand !== selectedGradeBand) return false;
    return true;
  });

  const handleShareWhatsApp = (pod: StudyPod) => {
    playSound.tileTap();
    const zone = getZoneById(pod.zoneId);
    const remaining = 4 - pod.seatsFilled;
    const text = `Join our ${pod.subject} Study Pod (${pod.gradeBand.replace(/_/g, ' ')}) in ${zone?.name || 'Benin City'}! Only ₦${pod.pricePerStudent.toLocaleString()} per student. ${remaining} seat${remaining === 1 ? '' : 's'} left on Student Companion: https://studentcompanion.com.ng/pods/${pod.podId}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleCopyShareLink = (podId: string) => {
    playSound.tileTap();
    const link = `https://studentcompanion.com.ng/pods/${podId}`;
    navigator.clipboard.writeText(link);
    setCopiedShareUrl(podId);
    setTimeout(() => setCopiedShareUrl(null), 2000);
  };

  const handleJoinSeatAction = (pod: StudyPod) => {
    playSound.tileTap();
    if (pod.seatsFilled >= 4) {
      alert('This pod is already full.');
      return;
    }

    // Optimistically update
    setPods(prev =>
      prev.map(p => {
        if (p.podId === pod.podId) {
          const newFilled = p.seatsFilled + 1;
          return {
            ...p,
            seatsFilled: newFilled,
            status: newFilled >= 3 ? 'CONFIRMED' : p.status
          };
        }
        return p;
      })
    );

    if (onJoinPod) {
      onJoinPod(pod);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-2xl bg-[#0F172A] border border-amber-500/40 rounded-3xl p-5 sm:p-6 shadow-2xl relative overflow-hidden text-white space-y-4 max-h-[90vh] flex flex-col"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between shrink-0 relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-300">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-base text-white">Neighborhood Study Pods</h3>
              <p className="text-[11px] text-slate-400">
                Max 4 learners · ₦500 Community / ₦1,200 Urban · Duo Fee Shield
              </p>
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

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 text-xs shrink-0">
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700/80 px-2.5 py-1.5 rounded-xl">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedCorridor}
              onChange={e => setSelectedCorridor(e.target.value)}
              className="bg-transparent text-white outline-none font-bold"
            >
              <option value="ALL">All Corridors</option>
              <option value="Siluko & Egbaen Corridor">Siluko &amp; Egbaen</option>
              <option value="Ugbowo Corridor">Ugbowo</option>
              <option value="GRA Corridor">GRA</option>
              <option value="Airport Road Corridor">Airport Road</option>
              <option value="Ring Road Corridor">Ring Road</option>
              <option value="Sapele Road Corridor">Sapele Road</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700/80 px-2.5 py-1.5 rounded-xl">
            <select
              value={selectedGradeBand}
              onChange={e => setSelectedGradeBand(e.target.value)}
              className="bg-transparent text-white outline-none font-bold"
            >
              <option value="ALL">All Grades</option>
              <option value="KG_P2">KG to Primary 2 (Offline Only)</option>
              <option value="P3_P6">Primary 3 to 6</option>
              <option value="JSS">JSS 1 to 3</option>
              <option value="SENIOR">Senior (SS1–SS3 / WAEC / JAMB)</option>
            </select>
          </div>
        </div>

        {/* Duo Fee Shield Info Banner */}
        <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-[11px] text-amber-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>Duo Fee Shield Protected:</strong> If only 2 seats fill by T-2 hours, the platform fee drops to 15% so the tutor still takes home ₦850 without raising the parent's ₦500 price!
            </span>
          </div>
        </div>

        {/* Pods List */}
        <div className="overflow-y-auto space-y-3 pr-1">
          {filteredPods.map(pod => {
            const zone = getZoneById(pod.zoneId);
            const remainingSeats = 4 - pod.seatsFilled;
            const isFull = remainingSeats <= 0;
            const isDuoProtected = pod.seatsFilled === 2 && pod.commissionRatePercent === 15;

            return (
              <div
                key={pod.podId}
                className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 transition space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase text-amber-400 tracking-wider">
                      <span>{pod.gradeBand.replace(/_/g, ' ')}</span>
                      <span>·</span>
                      <span>{pod.zoneTier.replace(/_/g, ' ')}</span>
                      {isDuoProtected && (
                        <span className="px-1.5 py-0.5 rounded bg-lime-500/20 text-lime-400 font-bold border border-lime-500/30">
                          Duo Shield 15%
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-black text-white mt-0.5">{pod.subject}</h4>
                    <p className="text-xs text-slate-300">
                      Tutor: <strong className="text-white">{pod.tutorName}</strong>
                    </p>
                  </div>

                  {/* Seat Counter Indicator */}
                  <div className="flex items-center gap-1.5 self-start sm:self-auto">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 rounded-full ${
                          i < pod.seatsFilled
                            ? 'bg-[#84CC16] shadow-[0_0_8px_#84CC16]'
                            : 'bg-slate-700 border border-slate-600'
                        }`}
                        title={i < pod.seatsFilled ? 'Filled Seat' : 'Open Seat'}
                      />
                    ))}
                    <span className="text-xs font-mono font-bold text-slate-300 ml-1">
                      {pod.seatsFilled}/4 Filled
                    </span>
                  </div>
                </div>

                {/* Location & Host Credit Info */}
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{pod.hostAddress} ({zone?.name})</span>
                  </div>

                  {pod.hostCreditNaira > 0 && (
                    <span className="text-[11px] text-lime-300 font-bold">
                      Host-Parent Credit: ₦{pod.hostCreditNaira} on 4/4 attendance
                    </span>
                  )}
                </div>

                {/* Actions & WhatsApp Share */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-slate-800/60">
                  <div className="text-xs font-mono">
                    <span className="text-slate-400">Price: </span>
                    <strong className="text-base font-black text-lime-400">
                      ₦{pod.pricePerStudent.toLocaleString()}
                    </strong>
                    <span className="text-slate-400"> / student</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleShareWhatsApp(pod)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                      title="Share Pod on WhatsApp to fill remaining seats"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Invite Friends</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyShareLink(pod.podId)}
                      className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
                      title="Copy link"
                    >
                      {copiedShareUrl === pod.podId ? (
                        <Check className="w-4 h-4 text-lime-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isFull}
                      onClick={() => handleJoinSeatAction(pod)}
                      className={`px-4 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${
                        isFull
                          ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          : 'bg-[#84CC16] hover:bg-lime-400 text-slate-950 shadow-md shadow-lime-500/20'
                      }`}
                    >
                      {isFull ? 'Pod Full' : 'Join Seat'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
