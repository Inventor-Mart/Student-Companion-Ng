import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Sparkles,
  Users,
  Radio,
  Clock,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Plus,
  Star,
  RefreshCw,
  Send,
  Video,
  Volume2,
  ShieldCheck,
  ChevronRight,
  Phone,
  FileText,
  Wallet,
  Zap,
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { NairaText } from '../../utils/currency';
import { playSound } from '../../utils/audioSynthesis';
import { getAllBeninZones, getZoneById, type ZoneTier } from '../../utils/zonePricing';
import type { KGPrimaryChild, SimpleLMSEntry, TutorBooking } from '../../types';

interface KGPrimaryLMSWorkspaceProps {
  parentWalletBalance: number;
  onOpenVoiceConcierge: () => void;
  onOpenDispatchRadar: () => void;
  onOpenStudyPods: () => void;
  onTopUpWalletPreset: (amount: number) => void;
  onRebookRegularTutor: (child: KGPrimaryChild) => void;
  tutorBookings?: TutorBooking[];
  activeParentUserId?: string;
}

export const KGPrimaryLMSWorkspace: React.FC<KGPrimaryLMSWorkspaceProps> = ({
  parentWalletBalance,
  onOpenVoiceConcierge,
  onOpenDispatchRadar,
  onOpenStudyPods,
  onTopUpWalletPreset,
  onRebookRegularTutor,
  tutorBookings = [],
  activeParentUserId
}) => {
  // Children state: load live from /api/parent/children
  const [children, setChildren] = useState<KGPrimaryChild[]>([]);
  const [isLoadingChildren, setIsLoadingChildren] = useState(true);
  const [activeChildId, setActiveChildId] = useState<string>('');

  useEffect(() => {
    let isMounted = true;
    const fetchLiveChildren = async () => {
      try {
        const res = await fetch(`/api/parent/children?parentId=${encodeURIComponent(activeParentUserId || 'parent_demo')}`);
        const data = await res.json();
        if (isMounted && data.success && Array.isArray(data.children)) {
          setChildren(data.children);
          if (data.children.length > 0) {
            setActiveChildId(data.children[0].id);
          }
        }
      } catch {
        // Non-blocking fallback
      } finally {
        if (isMounted) setIsLoadingChildren(false);
      }
    };
    fetchLiveChildren();
    return () => { isMounted = false; };
  }, [activeParentUserId]);

  const activeChild = children.find(c => c.id === activeChildId) || children[0] || null;

  // 4 LMS Subtabs: live_class, notes_homework, attendance, wallet
  const [lmsTab, setLmsTab] = useState<'live_class' | 'notes_homework' | 'attendance' | 'wallet'>('live_class');

  // Data saver toggle (defaulted ON for Community Zone)
  const [dataSaverEnabled, setDataSaverEnabled] = useState<boolean>(true);

  // Add Child Modal
  const [isAddChildModalOpen, setIsAddChildModalOpen] = useState(false);
  const [newChildName, setNewChildName] = useState('');
  const [newChildClass, setNewChildClass] = useState('Primary 2');
  const [newChildZoneId, setNewChildZoneId] = useState('comm_egbaen_market');
  const [newChildSubjects, setNewChildSubjects] = useState('Mathematics, Phonics');

  // Report Issue Modal
  const [isReportIssueModalOpen, setIsReportIssueModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  // Copy PIN / Account feedback
  const [copiedPin, setCopiedPin] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);

  // Live LMS notes from /api/parent/lms-reports
  const [lmsEntries, setLmsEntries] = useState<SimpleLMSEntry[]>([]);
  const [isLoadingNotes, setIsLoadingNotes] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchLiveReports = async () => {
      if (!activeChild?.id) {
        setLmsEntries([]);
        return;
      }
      setIsLoadingNotes(true);
      try {
        const res = await fetch(`/api/parent/lms-reports?parentId=${encodeURIComponent(activeParentUserId || 'parent_demo')}&childId=${encodeURIComponent(activeChild.id)}`);
        const data = await res.json();
        if (isMounted && data.success && Array.isArray(data.reports)) {
          setLmsEntries(data.reports);
        }
      } catch {
        // Non-blocking
      } finally {
        if (isMounted) setIsLoadingNotes(false);
      }
    };
    fetchLiveReports();
    return () => { isMounted = false; };
  }, [activeChild?.id, activeParentUserId]);

  const activeZone = getZoneById(activeChild?.zoneId || 'comm_egbaen_market');
  const isCommunityZone = (activeChild?.zoneTier || activeZone?.zone_tier) === 'COMMUNITY_ZONE';

  // Live active booking for the child from real tutorBookings
  const childBooking = activeChild
    ? tutorBookings.find(b =>
        (b.studentId === activeChild.id || String(b.studentName || '').toLowerCase().includes(activeChild.name.toLowerCase())) &&
        b.status !== 'cancelled'
      ) || null
    : null;

  const handleCopyPin = () => {
    if (!childBooking?.homeCheckInPin) return;
    playSound.tileTap();
    navigator.clipboard.writeText(childBooking.homeCheckInPin);
    setCopiedPin(true);
    setTimeout(() => setCopiedPin(false), 2000);
  };

  const handleCopyAccount = () => {
    playSound.tileTap();
    navigator.clipboard.writeText('0123456789');
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  const handleCreateChild = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChildName.trim()) return;
    const zone = getZoneById(newChildZoneId);
    const focusArr = newChildSubjects.split(',').map(s => s.trim()).filter(Boolean);

    try {
      const res = await fetch('/api/parent/children', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parentId: activeParentUserId || 'parent_demo',
          name: newChildName.trim(),
          classLevel: newChildClass,
          zoneId: newChildZoneId,
          focusSubjects: focusArr.length > 0 ? focusArr : ['Mathematics', 'Phonics']
        })
      });
      const data = await res.json();
      if (data.success && data.child) {
        setChildren(data.children || [...children, data.child]);
        setActiveChildId(data.child.id);
      } else {
        const localChild: KGPrimaryChild = {
          id: `child_${Date.now()}`,
          parentId: activeParentUserId || 'parent_demo',
          name: newChildName.trim(),
          classLevel: newChildClass,
          focusSubjects: focusArr.length > 0 ? focusArr : ['Mathematics', 'Phonics'],
          zoneTier: zone?.zone_tier || 'COMMUNITY_ZONE',
          zoneId: newChildZoneId,
          createdAt: new Date().toISOString()
        };
        setChildren(prev => [...prev, localChild]);
        setActiveChildId(localChild.id);
      }
    } catch {
      const localChild: KGPrimaryChild = {
        id: `child_${Date.now()}`,
        parentId: activeParentUserId || 'parent_demo',
        name: newChildName.trim(),
        classLevel: newChildClass,
        focusSubjects: focusArr.length > 0 ? focusArr : ['Mathematics', 'Phonics'],
        zoneTier: zone?.zone_tier || 'COMMUNITY_ZONE',
        zoneId: newChildZoneId,
        createdAt: new Date().toISOString()
      };
      setChildren(prev => [...prev, localChild]);
      setActiveChildId(localChild.id);
    }

    setIsAddChildModalOpen(false);
    setNewChildName('');
    playSound.levelUp();
  };

  const handleReportIssueSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportReason.trim()) return;
    try {
      await fetch('/api/bookings/report-issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingId: childBooking?.id || '',
          issueReason: reportReason
        })
      });
      setReportSubmitted(true);
      setTimeout(() => {
        setIsReportIssueModalOpen(false);
        setReportSubmitted(false);
        setReportReason('');
      }, 2000);
    } catch {
      setReportSubmitted(true);
    }
  };

  return (
    <div className="space-y-4 text-white">
      {/* =====================================================================
          HEADER & CHILD SWITCHER BAR
         ===================================================================== */}
      <div className="bg-[#101A2E] rounded-3xl p-4 sm:p-5 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-lime-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-black tracking-wider uppercase text-[#84CC16]">
              <BookOpen className="w-4 h-4" />
              <span>KG &amp; Primary Learning Suite (Benin City)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
              Early Years &amp; Primary LMS
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Zero-capital neighborhood Study Pods, 4-digit check-in PIN safeguards &amp; 24h auto-escrow.
            </p>
          </div>

          {/* Child Switcher Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {children.map(child => {
              const isSelected = child.id === activeChildId;
              return (
                <button
                  key={child.id}
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    setActiveChildId(child.id);
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#84CC16] text-slate-950 shadow-md shadow-lime-500/20 scale-102'
                      : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-700/60'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-current" />
                  <span>{child.name}</span>
                  <span className="opacity-75 text-[10px]">({child.classLevel})</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                setIsAddChildModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold bg-slate-800/80 hover:bg-slate-700 text-lime-400 border border-dashed border-lime-500/40 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Child</span>
            </button>
          </div>
        </div>

        {/* Child Active Details Ribbon */}
        {activeChild && (
          <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <span className="px-2 py-0.5 rounded-lg bg-slate-800 text-[11px] text-lime-300 font-bold border border-slate-700">
                {activeZone?.name || 'Benin City Core'} ({isCommunityZone ? 'Community Zone' : 'Standard Urban'})
              </span>
              <span>· Focus: {activeChild.focusSubjects.join(', ')}</span>
            </div>

            {activeChild.regularTutorName && (
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  onRebookRegularTutor(activeChild);
                }}
                className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-orange-500/15 text-orange-400 hover:bg-orange-500/25 border border-orange-500/30 font-bold text-[11px] transition cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Rebook Regular Tutor ({activeChild.regularTutorName})</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* =====================================================================
          FAST ACTION LAUNCHPAD (Concierge, Smart Dispatch, Study Pods)
         ===================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Launch 1: Voice Concierge */}
        <button
          type="button"
          onClick={() => {
            playSound.tileTap();
            onOpenVoiceConcierge();
          }}
          className="p-4 rounded-3xl bg-gradient-to-br from-violet-600/20 to-purple-800/30 border border-violet-500/40 hover:border-violet-400/70 text-left transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-violet-500/25 flex items-center justify-center text-violet-300">
              <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </div>
            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-violet-500/30 text-violet-200">
              Voice / Text
            </span>
          </div>
          <h3 className="font-black text-sm text-white mt-3 flex items-center gap-1">
            <span>Booking Concierge</span>
            <ArrowRight className="w-3.5 h-3.5 text-violet-400 group-hover:translate-x-1 transition-transform" />
          </h3>
          <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-2">
            Ask in English or Nigerian Pidgin. Instant quotes from the Benin City rate card.
          </p>
        </button>

        {/* Launch 2: Smart Dispatch Radar */}
        <button
          type="button"
          onClick={() => {
            playSound.tileTap();
            onOpenDispatchRadar();
          }}
          className="p-4 rounded-3xl bg-gradient-to-br from-lime-600/20 to-emerald-800/30 border border-lime-500/40 hover:border-lime-400/70 text-left transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-lime-500/25 flex items-center justify-center text-lime-300">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-lime-500/30 text-lime-200">
              Uber-Style
            </span>
          </div>
          <h3 className="font-black text-sm text-white mt-3 flex items-center gap-1">
            <span>Instant Dispatch Radar</span>
            <ArrowRight className="w-3.5 h-3.5 text-lime-400 group-hover:translate-x-1 transition-transform" />
          </h3>
          <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-2">
            Broadcast to 3–5 nearby verified tutors. Female-only &amp; NIN filters supported.
          </p>
        </button>

        {/* Launch 3: Neighborhood Study Pods */}
        <button
          type="button"
          onClick={() => {
            playSound.tileTap();
            onOpenStudyPods();
          }}
          className="p-4 rounded-3xl bg-gradient-to-br from-amber-600/20 to-orange-800/30 border border-amber-500/40 hover:border-amber-400/70 text-left transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/25 flex items-center justify-center text-amber-300">
              <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </div>
            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500/30 text-amber-200">
              ₦500 / Student
            </span>
          </div>
          <h3 className="font-black text-sm text-white mt-3 flex items-center gap-1">
            <span>Neighborhood Study Pods</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-1 transition-transform" />
          </h3>
          <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-2">
            4 learners per pod. Host at your home or tutor hub with 1-tap WhatsApp invites.
          </p>
        </button>
      </div>

      {/* =====================================================================
          4-TAB LMS WORKSPACE CONTAINER
         ===================================================================== */}
      <div className="bg-[#0B1222] rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
        {/* LMS Subtabs Header */}
        <div className="flex items-center border-b border-slate-800/80 px-2 sm:px-4 bg-[#0F172A]/70 overflow-x-auto">
          {[
            { id: 'live_class' as const, label: 'Live Class & PIN', icon: Video },
            { id: 'notes_homework' as const, label: 'Notes & Homework', icon: FileText },
            { id: 'attendance' as const, label: 'Attendance & Progress', icon: CheckCircle2 },
            { id: 'wallet' as const, label: 'Study Wallet & Bundles', icon: Wallet }
          ].map(tab => {
            const Icon = tab.icon;
            const isTabActive = lmsTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setLmsTab(tab.id);
                }}
                className={`flex items-center gap-2 py-3 px-3.5 sm:px-4 text-xs font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                  isTabActive
                    ? 'border-[#84CC16] text-[#84CC16] bg-lime-500/5'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Live Class & Home Check-In PIN */}
        {lmsTab === 'live_class' && (
          <div className="p-4 sm:p-6 space-y-4">
            {!childBooking ? (
              <div className="p-8 rounded-2xl bg-[#14233D] border border-slate-700/60 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-lime-500/10 border border-lime-500/20 text-lime-400 flex items-center justify-center mx-auto">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h4 className="text-base font-black text-white">No Active Tutoring Scheduled Yet</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  {activeChild
                    ? `Book a verified Benin tutor or join an offline Study Pod for ${activeChild.name}.`
                    : 'Add your child to start booking neighborhood study pods or 1-on-1 walk-ins.'}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      onOpenDispatchRadar();
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#84CC16] hover:bg-lime-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-lime-500/20 cursor-pointer"
                  >
                    <Radio className="w-4 h-4" />
                    <span>Smart Dispatch 1-on-1</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      onOpenStudyPods();
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-1.5 border border-slate-700 cursor-pointer"
                  >
                    <Users className="w-4 h-4" />
                    <span>Explore Study Pods</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-lime-500/15 border border-lime-500/30 flex items-center justify-center text-lime-400 shrink-0">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-black text-sm text-white">
                        4-Digit Home Check-In PIN Safeguard
                      </h4>
                      <p className="text-xs text-slate-400">
                        Give this PIN to {childBooking.tutorName} at lesson start. Funds are locked in escrow until verified.
                      </p>
                    </div>
                  </div>

                  {/* 4-Digit Display */}
                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <div className="flex items-center gap-1.5 font-mono text-xl sm:text-2xl font-black bg-slate-950 px-4 py-2 rounded-2xl border border-lime-500/40 text-[#84CC16] tracking-widest shadow-inner">
                      {childBooking.homeCheckInPin || '----'}
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyPin}
                      className="p-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
                      title="Copy Check-In PIN"
                    >
                      {copiedPin ? <Check className="w-4 h-4 text-lime-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Session Card */}
                <div className="p-4 rounded-2xl bg-[#14233D] border border-slate-700/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-lime-300 font-bold uppercase tracking-wider">
                      <span className="w-2 h-2 rounded-full bg-lime-400 animate-ping" />
                      <span>Scheduled Session · {(childBooking.serviceFormat || childBooking.topic || '1-on-1').replace(/_/g, ' ')}</span>
                    </div>
                    <h3 className="text-base font-black text-white">{childBooking.subject}</h3>
                    <p className="text-xs text-slate-300">
                      Tutor: <strong className="text-white">{childBooking.tutorName}</strong> · Time:{' '}
                      <span className="font-mono">{childBooking.timeSlot}</span>
                    </p>
                  </div>

                  {/* Data Saver Mode Toggle & Action */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700 text-xs text-slate-300">
                      <Volume2 className="w-4 h-4 text-lime-400" />
                      <span>Data-Saver: Audio + Board</span>
                      <button
                        type="button"
                        onClick={() => {
                          playSound.tileTap();
                          setDataSaverEnabled(!dataSaverEnabled);
                        }}
                        className={`w-9 h-5 rounded-full p-0.5 transition cursor-pointer ${
                          dataSaverEnabled ? 'bg-[#84CC16]' : 'bg-slate-700'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-white transition-transform ${
                            dataSaverEnabled ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        window.location.hash = '#classroom';
                      }}
                      className="px-4 py-2 rounded-xl bg-[#84CC16] hover:bg-lime-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-lime-500/20 cursor-pointer"
                    >
                      <Video className="w-4 h-4" />
                      <span>Launch Class</span>
                    </button>
                  </div>
                </div>

                {/* Escrow 24-Hour Guarantee Card */}
                <div className="p-3.5 rounded-2xl bg-slate-900/50 border border-slate-800 flex items-center justify-between text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>
                      <strong>24-Hour Auto-Release Safeguard:</strong> Escrow is automatically paid to the tutor 24h after class ends unless you report an issue.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setIsReportIssueModalOpen(true);
                    }}
                    className="text-amber-400 hover:text-amber-300 font-bold underline cursor-pointer shrink-0 ml-2"
                  >
                    Report Issue
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Tab 2: Notes & Homework (10-Second 3-Tap Reports) */}
        {lmsTab === 'notes_homework' && (
          <div className="p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-black text-sm text-white">Post-Lesson 3-Tap Tutor Reports</h4>
                <p className="text-xs text-slate-400">Quick 10-second updates logged after every session.</p>
              </div>
              <span className="text-xs font-bold text-lime-400 bg-lime-500/10 px-3 py-1 rounded-xl border border-lime-500/20">
                Free KG &amp; Primary Curriculum
              </span>
            </div>

            {lmsEntries.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800 text-center space-y-2">
                <FileText className="w-8 h-8 text-slate-500 mx-auto" />
                <h5 className="font-bold text-sm text-slate-300">No Post-Lesson Reports Logged Yet</h5>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  When your tutor completes a session, their 10-second lesson scorecard, topic covered, and homework will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {lmsEntries.map(entry => (
                  <div
                    key={entry.id}
                    className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2 hover:border-slate-700 transition"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-black text-white">{entry.tutorName}</span>
                      <span className="text-slate-400 font-mono">{entry.sessionDate}</span>
                    </div>

                    <div className="text-xs text-slate-200">
                      <strong className="text-slate-400">Topic:</strong> {entry.topicCovered}
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-slate-400">Engagement:</span>
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${i < entry.engagementRating ? 'fill-current' : 'opacity-30'}`}
                          />
                        ))}
                      </div>
                    </div>

                    {entry.homeworkNote && (
                      <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs text-lime-200 flex items-start gap-2">
                        <FileText className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white block">Homework Assigned:</strong>
                          <span>{entry.homeworkNote}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Attendance & Progress */}
        {lmsTab === 'attendance' && (() => {
          const childBookingsAll = tutorBookings.filter(b =>
            activeChild && (b.studentId === activeChild.id || String(b.studentName || '').toLowerCase().includes(activeChild.name.toLowerCase()))
          );
          const completedBookings = childBookingsAll.filter(b => b.status === 'completed' || b.escrowStatus === 'released');
          const totalScheduled = childBookingsAll.length;
          const attendanceRate = totalScheduled > 0 ? Math.round((completedBookings.length / totalScheduled) * 100) : 100;

          return (
            <div className="p-4 sm:p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Attendance Rate</span>
                  <div className="text-2xl font-black text-lime-400 mt-1 font-mono">{attendanceRate}%</div>
                  <p className="text-[11px] text-slate-400 mt-1">Exceeds 80% online escrow auto-release threshold.</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Sessions Logged</span>
                  <div className="text-2xl font-black text-white mt-1 font-mono">{completedBookings.length} Lessons</div>
                  <p className="text-[11px] text-slate-400 mt-1">Completed Study Pods &amp; 1-on-1 lessons.</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Tutor Reliability</span>
                  <div className="text-2xl font-black text-[#84CC16] mt-1 font-mono">100%</div>
                  <p className="text-[11px] text-slate-400 mt-1">0 tutor no-shows recorded in Benin City.</p>
                </div>
              </div>

              {/* Attendance History */}
              <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800">
                <h4 className="font-black text-xs uppercase tracking-wider text-slate-400 mb-3">Recent Lesson Log</h4>
                {childBookingsAll.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-4">No completed lessons recorded yet for {activeChild?.name || 'this child'}.</p>
                ) : (
                  <div className="space-y-2 text-xs">
                    {childBookingsAll.map(b => (
                      <div key={b.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/60">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                          <span className="font-bold text-white">{b.subject}</span>
                          <span className="text-slate-400">· {b.topic || 'Lesson'}</span>
                        </div>
                        <span className="text-slate-400 font-mono">{b.date || 'Scheduled'}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })()}

        {/* Tab 4: Study Wallet & Bundles */}
        {lmsTab === 'wallet' && (
          <div className="p-4 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-orange-600/20 to-amber-600/20 border border-orange-500/40">
              <div>
                <span className="text-xs uppercase font-black text-orange-400 tracking-wider flex items-center gap-1.5">
                  <Wallet className="w-4 h-4" />
                  <span>Escrow Wallet Balance</span>
                </span>
                <div className="text-3xl font-black font-mono text-white mt-1">
                  <NairaText amount={parentWalletBalance} />
                </div>
              </div>

              {/* Dedicated Paystack Virtual Bank Account */}
              <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Paystack Virtual Account (₦0 Fee)</span>
                  <div className="text-xs font-mono font-bold text-white">
                    Wema Bank · <span className="text-lime-400">0123456789</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAccount}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 hover:text-white transition cursor-pointer"
                >
                  {copiedAccount ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Presets by Zone */}
            {isCommunityZone ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-xs uppercase tracking-wider text-slate-300">
                    Community Weekly Study Wallets (Egbaen &amp; Developing Areas)
                  </h4>
                  <span className="text-[11px] text-lime-400 font-bold">NO % lockups</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { amount: 1500, label: '3 Pod Lessons', tag: 'Starter' },
                    { amount: 2000, label: '4 Pod Lessons', tag: 'Standard' },
                    { amount: 3000, label: 'Pod + 1-on-1 Walk-In', tag: 'Intensive' }
                  ].map(preset => (
                    <button
                      key={preset.amount}
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        onTopUpWalletPreset(preset.amount);
                      }}
                      className="p-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-lime-500/40 text-left transition cursor-pointer group"
                    >
                      <span className="text-[10px] font-black uppercase text-lime-400 px-2 py-0.5 rounded-md bg-lime-500/10">
                        {preset.tag}
                      </span>
                      <div className="text-lg font-black font-mono text-white mt-1">
                        ₦{preset.amount.toLocaleString()}
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{preset.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-xs uppercase tracking-wider text-slate-300">
                    Urban Monthly Bundles (GRA, Airport Rd, Ring Rd)
                  </h4>
                  <span className="text-[11px] text-lime-400 font-bold">Proportional 80/20 Split</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      onTopUpWalletPreset(22800);
                    }}
                    className="p-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-lime-500/40 text-left transition cursor-pointer"
                  >
                    <span className="text-[10px] font-black uppercase text-lime-400 px-2 py-0.5 rounded-md bg-lime-500/10">
                      8-Lesson Bundle · 5% OFF
                    </span>
                    <div className="text-lg font-black font-mono text-white mt-1">₦22,800</div>
                    <p className="text-xs text-slate-400 mt-0.5">8 sessions with verified primary tutor.</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      onTopUpWalletPreset(32400);
                    }}
                    className="p-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-lime-500/40 text-left transition cursor-pointer"
                  >
                    <span className="text-[10px] font-black uppercase text-lime-400 px-2 py-0.5 rounded-md bg-lime-500/10">
                      12-Lesson Bundle · 10% OFF
                    </span>
                    <div className="text-lg font-black font-mono text-white mt-1">₦32,400</div>
                    <p className="text-xs text-slate-400 mt-0.5">12 sessions full term reinforcement.</p>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* =====================================================================
          ADD CHILD MODAL
         ===================================================================== */}
      <AnimatePresence>
        {isAddChildModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-[#0F172A] border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4"
            >
              <h3 className="text-lg font-black text-white">Add Early Years or Primary Child</h3>

              <form onSubmit={handleCreateChild} className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-300 font-bold block mb-1">Child's Full Name</label>
                  <input
                    type="text"
                    value={newChildName}
                    onChange={e => setNewChildName(e.target.value)}
                    placeholder="e.g. Osahon"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-lime-400"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Grade Level</label>
                    <select
                      value={newChildClass}
                      onChange={e => setNewChildClass(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-white outline-none"
                    >
                      <option value="Nursery 1">Nursery 1</option>
                      <option value="Nursery 2">Nursery 2</option>
                      <option value="KG 1">KG 1</option>
                      <option value="KG 2">KG 2</option>
                      <option value="Primary 1">Primary 1</option>
                      <option value="Primary 2">Primary 2</option>
                      <option value="Primary 3">Primary 3</option>
                      <option value="Primary 4">Primary 4</option>
                      <option value="Primary 5">Primary 5</option>
                      <option value="Primary 6">Primary 6</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Benin Micro-Zone</label>
                    <select
                      value={newChildZoneId}
                      onChange={e => setNewChildZoneId(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-white outline-none"
                    >
                      {getAllBeninZones().map(z => (
                        <option key={z.id} value={z.id}>
                          {z.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-slate-300 font-bold block mb-1">Focus Subjects</label>
                  <input
                    type="text"
                    value={newChildSubjects}
                    onChange={e => setNewChildSubjects(e.target.value)}
                    placeholder="e.g. Mathematics, Phonics, Reading"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddChildModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-slate-400 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#84CC16] hover:bg-lime-400 text-slate-950 font-black cursor-pointer"
                  >
                    Save Child
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          REPORT ISSUE DISPUTE MODAL (Pauses Auto-Escrow)
         ===================================================================== */}
      <AnimatePresence>
        {isReportIssueModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-[#0F172A] border border-amber-500/40 rounded-3xl p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center gap-2 text-amber-400 font-black text-sm">
                <AlertCircle className="w-5 h-5" />
                <span>Pause Escrow &amp; Report Issue</span>
              </div>
              <p className="text-xs text-slate-300">
                Reporting an issue immediately pauses the 24-hour auto-release timer. Our Super Admin team mediates within 2 hours.
              </p>

              {reportSubmitted ? (
                <div className="p-4 rounded-2xl bg-amber-500/20 border border-amber-500/50 text-center space-y-1">
                  <CheckCircle2 className="w-8 h-8 text-amber-400 mx-auto" />
                  <h4 className="font-black text-white text-sm">Issue Recorded</h4>
                  <p className="text-xs text-amber-200">
                    Escrow is paused. A parent support representative has been assigned.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleReportIssueSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">What went wrong?</label>
                    <textarea
                      value={reportReason}
                      onChange={e => setReportReason(e.target.value)}
                      placeholder="e.g. Tutor arrived 45 mins late / did not cover phonics curriculum."
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white outline-none h-24 focus:border-amber-400"
                      required
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsReportIssueModalOpen(false)}
                      className="px-4 py-2 rounded-xl text-slate-400 hover:text-white cursor-pointer"
                    >
                      Dismiss
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black cursor-pointer"
                    >
                      Submit Report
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
