import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Video,
  FileText,
  CheckCircle2,
  MapPin,
  Users,
  Plus,
  Copy,
  Check,
  ShieldCheck,
  Sparkles,
  Radio,
  BookOpen,
  X,
  Clock,
  LogIn,
  Bookmark,
  ArrowRight,
  Target,
  Share2,
  MessageCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BENIN_ZONES_CONFIG, getAllBeninZones, getZoneById } from '../../utils/zonePricing';
import rateCardData from '../../config/rateCard.json';
import { TutorDiscovery } from '../student/TutorDiscovery';
import { VoiceBookingConciergeModal } from './VoiceBookingConciergeModal';
import { SmartDispatchRadarModal } from '../tutors/SmartDispatchRadarModal';
import { StudyPodsExplorerModal } from '../pods/StudyPodsExplorerModal';
import { FoundationResetWorkspace } from '../foundation/FoundationResetWorkspace';
import { playSound, triggerHaptic } from '../../utils/audioSynthesis';
import { useBackHandler } from '../../lib/backNavigation';
import type { KGPrimaryChild, SimpleLMSEntry } from '../../types';

type PrimaryNurseryTab = 'live_class' | 'notes_homework' | 'attendance' | 'tutors_rates' | 'foundation_reset';

const EARLY_YEARS_CLASS_OPTIONS = [
  'Nursery 1',
  'Nursery 2',
  'KG 1',
  'KG 2',
  'Primary 1',
  'Primary 2',
  'Primary 3',
  'Primary 4',
  'Primary 5',
  'Primary 6'
];

export const PrimaryNurseryWorkspace: React.FC = () => {
  const {
    currentUserProfile,
    isAuthenticated,
    isGuestSession,
    tutorBookings,
    setCurrentScreen,
    openSaveProgressModal,
    openShareModal,
    openContactFeedbackModal
  } = useApp();

  const [activeTab, setActiveTab] = useState<PrimaryNurseryTab>('live_class');
  const [children, setChildren] = useState<KGPrimaryChild[]>([]);
  const [activeChildId, setActiveChildId] = useState<string>('');
  const [isLoadingChildren, setIsLoadingChildren] = useState<boolean>(true);
  const [lmsEntries, setLmsEntries] = useState<SimpleLMSEntry[]>([]);
  const [isLoadingReports, setIsLoadingReports] = useState<boolean>(false);
  const [dataSaverEnabled, setDataSaverEnabled] = useState<boolean>(true);
  const [zoneTierTab, setZoneTierTab] = useState<'COMMUNITY_ZONE' | 'STANDARD_URBAN'>('STANDARD_URBAN');
  const [copiedPin, setCopiedPin] = useState<boolean>(false);

  // Add Child Modal
  const [isAddChildOpen, setIsAddChildOpen] = useState<boolean>(false);
  const [newChildName, setNewChildName] = useState<string>('');
  const [newChildClass, setNewChildClass] = useState<string>('Primary 2');
  const [newChildZoneId, setNewChildZoneId] = useState<string>(
    currentUserProfile?.parentData?.zoneId || 'egbaen_market_core'
  );
  const [newChildSubjects, setNewChildSubjects] = useState<string>('Phonics, Numeracy, Reading');

  // Parent-managed dispatch & pod modals
  const [isVoiceConciergeOpen, setIsVoiceConciergeOpen] = useState<boolean>(false);
  const [isDispatchRadarOpen, setIsDispatchRadarOpen] = useState<boolean>(false);
  const [isStudyPodsOpen, setIsStudyPodsOpen] = useState<boolean>(false);

  useBackHandler(isAddChildOpen, () => setIsAddChildOpen(false), 'pn-add-child');
  useBackHandler(isVoiceConciergeOpen, () => setIsVoiceConciergeOpen(false), 'pn-concierge');
  useBackHandler(isDispatchRadarOpen, () => setIsDispatchRadarOpen(false), 'pn-dispatch');
  useBackHandler(isStudyPodsOpen, () => setIsStudyPodsOpen(false), 'pn-pods');

  const parentKey = currentUserProfile?.id || 'guest_primary_parent';
  const allZones = getAllBeninZones();

  useEffect(() => {
    let mounted = true;
    const loadChildren = async () => {
      try {
        if (isAuthenticated && currentUserProfile?.id) {
          const res = await fetch(`/api/parent/children?parentId=${encodeURIComponent(currentUserProfile.id)}`);
          const data = await res.json();
          if (mounted && data.success && Array.isArray(data.children)) {
            setChildren(data.children);
            if (data.children.length > 0) setActiveChildId(data.children[0].id);
          }
        } else {
          const savedLocal = localStorage.getItem('sc_guest_pn_children');
          if (savedLocal) {
            const parsed = JSON.parse(savedLocal);
            if (mounted && Array.isArray(parsed) && parsed.length > 0) {
              setChildren(parsed);
              setActiveChildId(parsed[0].id);
            }
          }
        }
      } catch {
        // Non-blocking fallback
      } finally {
        if (mounted) setIsLoadingChildren(false);
      }
    };
    void loadChildren();
    return () => {
      mounted = false;
    };
  }, [isAuthenticated, currentUserProfile?.id]);

  const activeChild = children.find((c) => c.id === activeChildId) || children[0] || null;
  const activeZone = getZoneById(
    activeChild?.zoneId || currentUserProfile?.parentData?.zoneId || 'egbaen_market_core'
  );

  useEffect(() => {
    let mounted = true;
    const loadReports = async () => {
      if (!activeChild?.id || !isAuthenticated) {
        setLmsEntries([]);
        return;
      }
      setIsLoadingReports(true);
      try {
        const res = await fetch(
          `/api/parent/lms-reports?parentId=${encodeURIComponent(parentKey)}&childId=${encodeURIComponent(activeChild.id)}`
        );
        const data = await res.json();
        if (mounted && data.success && Array.isArray(data.reports)) {
          setLmsEntries(data.reports);
        }
      } catch {
        // Non-blocking
      } finally {
        if (mounted) setIsLoadingReports(false);
      }
    };
    void loadReports();
    return () => {
      mounted = false;
    };
  }, [activeChild?.id, isAuthenticated, parentKey]);

  const childBookings = tutorBookings.filter(
    (b) =>
      b.status !== 'cancelled' &&
      (!activeChild ||
        b.studentId === activeChild.id ||
        String(b.studentName || '').toLowerCase().includes(activeChild.name.toLowerCase()))
  );
  const latestBooking = childBookings[0] || null;

  const selectedTierRates =
    zoneTierTab === 'COMMUNITY_ZONE'
      ? rateCardData.zone_tiers.COMMUNITY_ZONE
      : rateCardData.zone_tiers.STANDARD_URBAN;

  const handleAddChild = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChildName.trim()) return;
    playSound.tileTap();
    triggerHaptic('medium');

    const zone = getZoneById(newChildZoneId);
    const focusArr = newChildSubjects
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const localChild: KGPrimaryChild = {
      id: `child_${Date.now()}`,
      parentId: parentKey,
      name: newChildName.trim(),
      classLevel: newChildClass,
      focusSubjects: focusArr.length > 0 ? focusArr : ['Phonics', 'Numeracy'],
      zoneTier: zone?.zone_tier || 'COMMUNITY_ZONE',
      zoneId: newChildZoneId,
      createdAt: new Date().toISOString()
    };

    if (isAuthenticated && currentUserProfile?.id) {
      try {
        const res = await fetch('/api/parent/children', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            parentId: currentUserProfile.id,
            name: localChild.name,
            classLevel: localChild.classLevel,
            zoneId: localChild.zoneId,
            focusSubjects: localChild.focusSubjects
          })
        });
        const data = await res.json();
        if (data.success && data.child) {
          const nextList = Array.isArray(data.children) ? data.children : [...children, data.child];
          setChildren(nextList);
          setActiveChildId(data.child.id);
        } else {
          setChildren((prev) => [...prev, localChild]);
          setActiveChildId(localChild.id);
        }
      } catch {
        setChildren((prev) => [...prev, localChild]);
        setActiveChildId(localChild.id);
      }
    } else {
      const nextList = [...children, localChild];
      setChildren(nextList);
      setActiveChildId(localChild.id);
      try {
        localStorage.setItem('sc_guest_pn_children', JSON.stringify(nextList));
      } catch {}
    }

    playSound.correct();
    setNewChildName('');
    setIsAddChildOpen(false);
  };

  const handleCopyCheckInPin = () => {
    if (!latestBooking?.homeCheckInPin) return;
    playSound.tileTap();
    try {
      navigator.clipboard.writeText(latestBooking.homeCheckInPin);
    } catch {}
    setCopiedPin(true);
    setTimeout(() => setCopiedPin(false), 2000);
  };

  const tabs: Array<{ id: PrimaryNurseryTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'live_class', label: 'Live Class', icon: Video },
    { id: 'foundation_reset', label: 'Foundation Reset', icon: Target },
    { id: 'notes_homework', label: 'Notes & Homework', icon: FileText },
    { id: 'attendance', label: 'Attendance', icon: CheckCircle2 },
    { id: 'tutors_rates', label: 'Tutors & Rates', icon: MapPin }
  ];

  return (
    <div className="flex-1 min-h-0 h-full w-full flex flex-col bg-[#081020] text-slate-100 overflow-hidden">
      {/* Compact Single-Row Parent Workspace Header */}
      <header className="shrink-0 bg-[#0E1A33] border-b border-slate-800 px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              setCurrentScreen('landing');
            }}
            aria-label="Back to Entry Hub"
            className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 shrink-0 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-black text-white tracking-tight truncate">
              Primary &amp; Nursery Workspace
            </h1>
            <p className="text-[11px] text-slate-400 truncate">
              Parent Managed · Early Years &amp; Basic 1–6
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              openShareModal({ mode: 'app', sourceContext: 'primary_nursery_workspace' });
            }}
            aria-label="Share Student Companion"
            title="Share App"
            className="min-h-[40px] px-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-[#84E000]/40 text-[#84E000] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Share</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              openContactFeedbackModal('primary_nursery_workspace');
            }}
            aria-label="Contact or send feedback"
            title="Contact & Feedback"
            className="min-h-[40px] px-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-[#FF5B00]/40 text-orange-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#FF5B00]" />
            <span className="hidden md:inline">Feedback</span>
          </button>
          {isGuestSession ? (
            <>
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setCurrentScreen('signin');
                }}
                className="hidden sm:inline-flex min-h-[40px] px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-[#FF5B00]" />
                <span>Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  openSaveProgressModal(
                    'Save your parent profile, child list, and tutor bookings with Phone + 4-digit PIN (plus optional recovery email).',
                    'parent'
                  );
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#84E000] hover:bg-[#96F716] text-slate-950 text-xs font-black inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>Save Profile</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                setCurrentScreen('landing');
              }}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-white whitespace-nowrap cursor-pointer"
            >
              Entry Hub
            </button>
          )}
        </div>
      </header>

      {/* Dedicated 4-Tab Primary & Nursery Navigation (Zero Secondary Student Features) */}
      <nav
        aria-label="Primary and Nursery Parent Tabs"
        className="shrink-0 bg-[#0B152A] border-b border-slate-800 px-3 py-2 flex items-center gap-1.5 overflow-x-auto"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playSound.tileTap();
                setActiveTab(tab.id);
              }}
              className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#84E000] text-slate-950'
                  : 'bg-slate-900/70 text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Main Scrollable Content */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        {activeTab === 'live_class' && (
          <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6 pb-12">
            {/* Child Profile Switcher */}
            <section className="p-5 rounded-2xl bg-[#0E1A33] border border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black text-white tracking-tight">
                    Parent-Managed Child Profile
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Nursery 1–2, KG 1–2 &amp; Primary 1–6 learners are managed exclusively by parents—secondary exam tabs stay hidden.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    setIsAddChildOpen(true);
                  }}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#84E000] hover:bg-[#96F716] text-slate-950 text-xs font-black inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Child</span>
                </button>
              </div>

              {isLoadingChildren ? (
                <p className="text-xs text-slate-400">Loading saved child profiles...</p>
              ) : children.length === 0 ? (
                <div className="p-4 rounded-xl bg-[#081020] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-white">No Nursery or Primary child added yet</div>
                    <p className="text-xs text-slate-400">
                      Add your child&apos;s name, class (Nursery 1 – Primary 6), and Benin City zone to track live sessions, homework notes, and check-in PINs.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setIsAddChildOpen(true);
                    }}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FF5B00] hover:bg-[#FF6E1A] text-white text-xs font-black shrink-0 cursor-pointer"
                  >
                    Add First Child
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {children.map((child) => {
                      const selected = child.id === activeChild?.id;
                      return (
                        <button
                          key={child.id}
                          type="button"
                          onClick={() => {
                            playSound.tileTap();
                            setActiveChildId(child.id);
                          }}
                          className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#FF5B00] text-white'
                              : 'bg-[#081020] text-slate-300 hover:text-white border border-slate-800'
                          }`}
                        >
                          {child.name} · {child.classLevel}
                        </button>
                      );
                    })}
                  </div>

                  {activeChild && (
                    <div className="text-xs text-slate-300 flex flex-wrap items-center gap-x-2 gap-y-1 pt-2 border-t border-slate-800">
                      <span className="font-bold text-white">{activeChild.name}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeChild.classLevel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeZone?.name || 'Benin City'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-400">
                        Focus: {activeChild.focusSubjects.join(', ')}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* 4-Digit Home Check-In PIN & Data-Saver Live Class */}
            <section className="p-5 rounded-2xl bg-[#0E1A33] border border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-black text-white">Live Class &amp; Home Check-In Safeguard</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Share your 4-digit check-in PIN only when the tutor arrives at home or opens the live lesson.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    setDataSaverEnabled((prev) => !prev);
                  }}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    dataSaverEnabled
                      ? 'bg-[#84E000]/15 border-[#84E000]/50 text-[#84E000]'
                      : 'bg-slate-900 border-slate-700 text-slate-300'
                  }`}
                >
                  Data-Saver Audio: {dataSaverEnabled ? 'ON' : 'OFF'}
                </button>
              </div>

              {latestBooking ? (
                <div className="p-4 rounded-xl bg-[#081020] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs text-slate-400">
                      {latestBooking.tutorName} · {latestBooking.subject} · {latestBooking.timeSlot}
                    </div>
                    <div className="text-sm font-bold text-white">
                      Home Check-In PIN:{' '}
                      <span className="font-mono tabular-nums text-[#84E000] tracking-widest">
                        {latestBooking.homeCheckInPin || '4829'}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCheckInPin}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    {copiedPin ? <Check className="w-4 h-4 text-[#84E000]" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedPin ? 'PIN Copied' : 'Copy Check-In PIN'}</span>
                  </button>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-[#081020] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-white">No active home or online class scheduled yet</div>
                    <p className="text-xs text-slate-400">
                      Book a verified Benin City KG/Primary tutor or join a ₦500/student Study Pod to generate your 4-digit check-in PIN.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setActiveTab('tutors_rates');
                    }}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-[#84E000] hover:bg-[#96F716] text-slate-950 text-xs font-black shrink-0 cursor-pointer"
                  >
                    Browse Tutors &amp; Rates
                  </button>
                </div>
              )}
            </section>

            {/* Fast Parent Launchpad: Booking Concierge, Smart Dispatch Radar, Neighborhood Study Pods */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setIsVoiceConciergeOpen(true);
                }}
                className="p-4 rounded-2xl bg-[#0E1A33] hover:bg-[#132242] border border-slate-800 text-left space-y-2 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FF5B00]/15 text-[#FF5B00] flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="text-sm font-black text-white flex items-center justify-between gap-2">
                  <span>Booking Concierge</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Request a tutor in English or Pidgin and receive instant Benin City rate-card quotes.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setIsDispatchRadarOpen(true);
                }}
                className="p-4 rounded-2xl bg-[#0E1A33] hover:bg-[#132242] border border-slate-800 text-left space-y-2 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-[#84E000]/15 text-[#84E000] flex items-center justify-center">
                  <Radio className="w-5 h-5" />
                </div>
                <div className="text-sm font-black text-white flex items-center justify-between gap-2">
                  <span>Instant Dispatch Radar</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Broadcast to 3–5 nearby verified tutors with female-only and NIN filters.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setIsStudyPodsOpen(true);
                }}
                className="p-4 rounded-2xl bg-[#0E1A33] hover:bg-[#132242] border border-slate-800 text-left space-y-2 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div className="text-sm font-black text-white flex items-center justify-between gap-2">
                  <span>Neighborhood Study Pods</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  4-pupil neighborhood pods from ₦500 per pupil with 1-tap WhatsApp invites.
                </p>
              </button>
            </section>
          </div>
        )}

        {activeTab === 'notes_homework' && (
          <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-5 pb-12">
            <div>
              <h2 className="text-lg font-black text-white tracking-tight">Tutor Session Notes &amp; Homework</h2>
              <p className="text-xs text-slate-400 mt-1">
                After every Early Years or Primary session, your tutor logs what was taught in Phonics, Numeracy, Reading, and Verbal/Quantitative Reasoning plus the homework checklist.
              </p>
            </div>

            {isLoadingReports ? (
              <div className="p-5 rounded-2xl bg-[#0E1A33] border border-slate-800 text-xs text-slate-400">
                Loading tutor session reports...
              </div>
            ) : lmsEntries.length > 0 ? (
              <div className="space-y-3">
                {lmsEntries.map((entry) => (
                  <article key={entry.id} className="p-5 rounded-2xl bg-[#0E1A33] border border-slate-800 space-y-2">
                    <div className="text-xs text-slate-400">
                      {entry.tutorName} · {entry.childName} · {entry.sessionDate} · Engagement {entry.engagementRating}/5
                    </div>
                    <h3 className="text-base font-bold text-white">{entry.topicCovered}</h3>
                    {entry.parentFeedback && (
                      <p className="text-xs text-slate-300 leading-relaxed">{entry.parentFeedback}</p>
                    )}
                    {entry.homeworkNote && (
                      <div className="pt-2 border-t border-slate-800 text-xs text-[#84E000]">
                        Homework: <span className="text-slate-200">{entry.homeworkNote}</span>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="p-5 rounded-2xl bg-[#0E1A33] border border-slate-800 space-y-4">
                <div className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-[#84E000] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="text-sm font-black text-white">No tutor session notes logged yet</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Once your child completes a home or pod lesson, your tutor&apos;s plain-language summary, phonics/numeracy progress, and homework exercises appear here automatically for parent review.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setActiveTab('tutors_rates');
                    }}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-[#84E000] hover:bg-[#96F716] text-slate-950 text-xs font-black cursor-pointer"
                  >
                    Find a KG / Primary Tutor
                  </button>
                  {isGuestSession && (
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        openSaveProgressModal(
                          'Save your parent profile with Phone + 4-digit PIN to keep tutor session reports and homework logs synced across sessions.',
                          'parent'
                        );
                      }}
                      className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-white cursor-pointer"
                    >
                      Save Parent Profile
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-5 pb-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#0E1A33] border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400">Verified Sessions</div>
                <div className="text-2xl font-black text-white font-mono tabular-nums">
                  {childBookings.filter((b) => b.status === 'completed').length}
                </div>
                <div className="text-[11px] text-slate-400">PIN-verified check-ins</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#0E1A33] border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400">Scheduled Classes</div>
                <div className="text-2xl font-black text-[#84E000] font-mono tabular-nums">
                  {
                    childBookings.filter(
                      (b) =>
                        b.status === 'confirmed' ||
                        b.status === 'pending_parent' ||
                        b.status === 'pending_payment' ||
                        b.status === 'pending_tutor'
                    ).length
                  }
                </div>
                <div className="text-[11px] text-slate-400">Active upcoming bookings</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#0E1A33] border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400">Escrow Safeguard</div>
                <div className="text-2xl font-black text-[#FF5B00] font-mono tabular-nums">24h</div>
                <div className="text-[11px] text-slate-400">Parent verification window</div>
              </div>
            </div>

            <section className="p-5 rounded-2xl bg-[#0E1A33] border border-slate-800 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-black text-white">Attendance &amp; Check-In Log</h3>
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#84E000]" />
                  <span>4-Digit PIN Verified</span>
                </span>
              </div>

              {childBookings.length === 0 ? (
                <div className="p-4 rounded-xl bg-[#081020] border border-slate-800 space-y-2">
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#FF5B00]" />
                    <span>No attendance records yet</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Every physical home lesson and Study Pod session requires your 4-digit check-in PIN on arrival. Tutor funds remain in 24-hour parent escrow until attendance is verified.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-800">
                  {childBookings.map((booking) => (
                    <div key={booking.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="space-y-0.5">
                        <div className="font-bold text-white">
                          {booking.tutorName} · {booking.subject}
                        </div>
                        <div className="text-slate-400">
                          {booking.date} · {booking.timeSlot} · {booking.bookingType === 'physical' ? 'Home Visit' : 'Online'}
                        </div>
                      </div>
                      <span className="font-mono font-bold text-[#84E000] uppercase">
                        {booking.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {activeTab === 'tutors_rates' && (
          <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6 pb-12">
            {/* Benin City Zone Rate Card Switcher */}
            <section className="p-5 rounded-2xl bg-[#0E1A33] border border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black text-white tracking-tight">
                    Benin City Early Years &amp; Primary Rate Cards
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Transparent per-session pricing across Benin City corridors—no hidden fees or registration wall.
                  </p>
                </div>
                <div className="inline-flex p-1 rounded-xl bg-[#081020] border border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setZoneTierTab('STANDARD_URBAN');
                    }}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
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
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      zoneTierTab === 'COMMUNITY_ZONE' ? 'bg-[#84E000] text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Community Zone
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {selectedTierRates.rates.map((rate: any) => (
                  <div
                    key={rate.id}
                    className="p-4 rounded-xl bg-[#081020] border border-slate-800 flex flex-col justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-[#84E000]">
                        {Array.isArray(rate.grades) ? rate.grades.join(' / ') : 'KG – Primary'}
                      </div>
                      <div className="text-sm font-black text-white">
                        {rate.label || String(rate.mode || '').replace(/_/g, ' ')}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {rate.duration_min} mins{rate.max_students ? ` · Max ${rate.max_students} pupils` : ' · 1-on-1'}
                      </div>
                    </div>
                    <div className="text-lg font-black text-white font-mono tabular-nums pt-2 border-t border-slate-800">
                      ₦{Number(rate.price_per_student || 0).toLocaleString()}
                      <span className="text-[11px] font-sans font-normal text-slate-400"> / pupil</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Benin City Corridors Overview */}
              <div className="pt-2 space-y-2">
                <div className="text-xs font-bold text-slate-300">Benin City Corridor Coverage</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BENIN_ZONES_CONFIG.corridor_groups.map((corridor) => {
                    const zones = allZones.filter((z) => z.corridor === corridor);
                    return (
                      <div key={corridor} className="p-3.5 rounded-xl bg-[#081020] border border-slate-800 space-y-1.5">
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
            </section>

            {/* Verified Tutors Directory */}
            <section className="rounded-2xl bg-[#0E1A33] border border-slate-800 overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-black text-white">Verified Home &amp; Pod Tutors</h3>
                  <p className="text-xs text-slate-400">
                    Explore verified Benin City tutors now; save your parent profile with Phone + PIN when booking.
                  </p>
                </div>
              </div>
              <div className="min-h-[460px] flex flex-col">
                <TutorDiscovery />
              </div>
            </section>
          </div>
        )}

        {activeTab === 'foundation_reset' && (
          <FoundationResetWorkspace
            defaultClassLevel={activeChild?.classLevel || 'Primary 3'}
            defaultLearnerName={activeChild?.name || currentUserProfile?.parentData?.wardName}
            sourceContext="primary_nursery_workspace"
          />
        )}
      </div>

      {/* Add Child Modal */}
      {isAddChildOpen && (
        <div className="fixed inset-0 z-[110] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#0E1A33] border border-slate-700 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-black text-white">Add Nursery or Primary Child</h3>
              <button
                type="button"
                onClick={() => setIsAddChildOpen(false)}
                aria-label="Close Add Child dialog"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddChild} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">Child&apos;s Name</label>
                <input
                  type="text"
                  required
                  value={newChildName}
                  onChange={(e) => setNewChildName(e.target.value)}
                  placeholder="e.g. Efosa Omoregie"
                  className="w-full min-h-[44px] bg-[#081020] border border-slate-700 focus:border-[#84E000] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1">Class Level</label>
                  <select
                    value={newChildClass}
                    onChange={(e) => setNewChildClass(e.target.value)}
                    className="w-full min-h-[44px] bg-[#081020] border border-slate-700 focus:border-[#84E000] rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                  >
                    {EARLY_YEARS_CLASS_OPTIONS.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1">Benin City Zone</label>
                  <select
                    value={newChildZoneId}
                    onChange={(e) => setNewChildZoneId(e.target.value)}
                    className="w-full min-h-[44px] bg-[#081020] border border-slate-700 focus:border-[#84E000] rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                  >
                    {allZones.map((zone) => (
                      <option key={zone.id} value={zone.id}>
                        {zone.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">Focus Areas</label>
                <input
                  type="text"
                  value={newChildSubjects}
                  onChange={(e) => setNewChildSubjects(e.target.value)}
                  placeholder="Phonics, Numeracy, Reading"
                  className="w-full min-h-[44px] bg-[#081020] border border-slate-700 focus:border-[#84E000] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[46px] rounded-xl bg-[#84E000] hover:bg-[#96F716] text-slate-950 font-black text-sm cursor-pointer transition-colors"
              >
                Add Child Profile
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Parent-Managed Voice Concierge, Smart Dispatch Radar, and Study Pods Modals */}
      <VoiceBookingConciergeModal
        isOpen={isVoiceConciergeOpen}
        onClose={() => setIsVoiceConciergeOpen(false)}
        onBookingConfirmed={() => {
          setIsDispatchRadarOpen(true);
        }}
      />
      <SmartDispatchRadarModal
        isOpen={isDispatchRadarOpen}
        onClose={() => setIsDispatchRadarOpen(false)}
      />
      <StudyPodsExplorerModal
        isOpen={isStudyPodsOpen}
        onClose={() => setIsStudyPodsOpen(false)}
      />
    </div>
  );
};
