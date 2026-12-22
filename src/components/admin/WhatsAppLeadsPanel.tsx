import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ExternalLink,
  MessageCircle,
  RefreshCw,
  Search
} from 'lucide-react';
import type { WhatsAppBookingLead, WhatsAppLeadStatus } from '../../types';
import { getFirebaseAuthHeaders } from '../../lib/firebase';
import { playSound } from '../../utils/audioSynthesis';
import { SUPPORT_WHATSAPP_NUMBER, buildSupportWhatsAppUrl } from '../../utils/shareUtils';
import {
  WA_LEAD_SOURCE_LABELS,
  buildWhatsAppFollowUpUrl,
  readCachedWhatsAppLeads
} from '../../utils/whatsappBooking';

interface WhatsAppLeadsPanelProps {
  onBack: () => void;
}

const STATUS_META: Record<
  WhatsAppLeadStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: 'New',
    badgeClass: 'bg-[#FF5B00]/20 text-orange-200 border-[#FF5B00]/50'
  },
  contacted: {
    label: 'Contacted',
    badgeClass: 'bg-sky-500/20 text-sky-200 border-sky-400/50'
  },
  booked: {
    label: 'Booked',
    badgeClass: 'bg-[#84E000]/20 text-lime-200 border-[#84E000]/50'
  },
  closed: {
    label: 'Closed',
    badgeClass: 'bg-slate-700/60 text-slate-300 border-slate-600'
  }
};

function mergeLeads(a: WhatsAppBookingLead[], b: WhatsAppBookingLead[]): WhatsAppBookingLead[] {
  const map = new Map<string, WhatsAppBookingLead>();
  for (const item of [...a, ...b]) {
    if (!item?.id) continue;
    const prev = map.get(item.id);
    if (!prev || Date.parse(item.updatedAt || item.createdAt || '') >= Date.parse(prev.updatedAt || prev.createdAt || '')) {
      map.set(item.id, item);
    }
  }
  return Array.from(map.values()).sort(
    (x, y) => Date.parse(y.createdAt || '') - Date.parse(x.createdAt || '')
  );
}

function formatRelativeTime(iso: string): string {
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return '—';
  const diffMin = Math.floor((Date.now() - ms) / 60000);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return new Date(ms).toLocaleDateString();
}

export const WhatsAppLeadsPanel: React.FC<WhatsAppLeadsPanelProps> = ({ onBack }) => {
  const [leads, setLeads] = useState<WhatsAppBookingLead[]>(() => readCachedWhatsAppLeads());
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | WhatsAppLeadStatus>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const fetchLeads = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const headers = await getFirebaseAuthHeaders();
      const res = await fetch('/api/whatsapp/booking-leads', { headers });
      if (!res.ok) {
        const errBody = await res.json().catch(() => null);
        throw new Error(errBody?.error || `Could not load leads (${res.status}).`);
      }
      const data = await res.json();
      if (Array.isArray(data?.items)) {
        setLeads((prev) => mergeLeads(prev, data.items));
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to sync WhatsApp leads from server right now.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchLeads();
  }, [fetchLeads]);

  const handleUpdateLead = async (
    lead: WhatsAppBookingLead,
    patch: { status?: WhatsAppLeadStatus; adminNote?: string }
  ) => {
    setSavingId(lead.id);
    setErrorMsg(null);
    const optimistic: WhatsAppBookingLead = {
      ...lead,
      status: patch.status ?? lead.status,
      adminNote: patch.adminNote !== undefined ? patch.adminNote : lead.adminNote,
      updatedAt: new Date().toISOString()
    };
    setLeads((prev) => prev.map((item) => (item.id === lead.id ? optimistic : item)));

    try {
      const headers = await getFirebaseAuthHeaders({ 'Content-Type': 'application/json' });
      const res = await fetch(`/api/whatsapp/booking-leads/${encodeURIComponent(lead.id)}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify(patch)
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || 'Could not save lead update.');
      }
      const data = await res.json().catch(() => null);
      if (data?.lead) {
        setLeads((prev) => prev.map((item) => (item.id === lead.id ? data.lead : item)));
      }
      playSound.correct();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Update saved locally only; sync failed.');
      playSound.buzz();
    } finally {
      setSavingId(null);
    }
  };

  const counts = useMemo(() => {
    return {
      new: leads.filter((l) => l.status === 'new').length,
      contacted: leads.filter((l) => l.status === 'contacted').length,
      booked: leads.filter((l) => l.status === 'booked').length,
      total: leads.length
    };
  }, [leads]);

  const visibleLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== 'all' && lead.status !== statusFilter) return false;
      if (sourceFilter !== 'all' && lead.source !== sourceFilter) return false;
      if (!q) return true;
      return [
        lead.referenceCode,
        lead.requesterName,
        lead.requesterContact,
        lead.tutorName,
        lead.subject,
        lead.levelBand,
        lead.note
      ]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q));
    });
  }, [leads, statusFilter, sourceFilter, searchQuery]);

  return (
    <div className="flex-1 w-full flex flex-col overflow-y-auto px-3 sm:px-6 py-4 space-y-4 touch-pan-y text-slate-100 pb-16">
      <div className="bg-gradient-to-br from-[#0F1E36] via-[#0B1526] to-[#10261E] px-4 py-4 rounded-2xl border border-[#25D366]/45 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <MessageCircle className="w-5 h-5 text-[#25D366]" />
            <h2 className="font-black text-white text-sm sm:text-base">
              WhatsApp Tutor Booking Leads
            </h2>
            <span className="text-xs font-semibold text-emerald-200 tabular-nums">
              {counts.new} new
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Every tutor booking tap routes to {SUPPORT_WHATSAPP_NUMBER} and logs here for fast follow-up.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={buildSupportWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20c05c] text-slate-950 font-black text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Open Desk</span>
          </a>
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              void fetchLeads();
            }}
            disabled={isLoading}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#84E000] ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={onBack}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-amber-300 font-bold text-xs cursor-pointer whitespace-nowrap"
          >
            &larr; Directory
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <span className="text-xs text-slate-400 block">New Leads</span>
          <div className="text-2xl font-black text-[#FF5B00] font-mono tabular-nums mt-1">
            {counts.new}
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <span className="text-xs text-slate-400 block">Contacted</span>
          <div className="text-2xl font-black text-sky-300 font-mono tabular-nums mt-1">
            {counts.contacted}
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <span className="text-xs text-slate-400 block">Booked</span>
          <div className="text-2xl font-black text-[#84E000] font-mono tabular-nums mt-1">
            {counts.booked}
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <span className="text-xs text-slate-400 block">Total Logged</span>
          <div className="text-2xl font-black text-white font-mono tabular-nums mt-1">
            {counts.total}
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-950/50 px-3.5 py-2.5 text-xs text-amber-100">
          {errorMsg}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 bg-slate-900/70 border border-slate-800 rounded-2xl p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', 'new', 'contacted', 'booked', 'closed'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => {
                playSound.tileTap();
                setStatusFilter(status);
              }}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold capitalize cursor-pointer whitespace-nowrap transition-colors ${
                statusFilter === status
                  ? 'bg-[#25D366] text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 flex-1 sm:flex-initial justify-end">
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            aria-label="Filter leads by source"
            className="min-h-[36px] px-2.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-[#25D366]"
          >
            <option value="all">All Sources</option>
            {Object.entries(WA_LEAD_SOURCE_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>

          <div className="relative min-w-[180px] flex-1 sm:flex-initial">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ref, tutor, name..."
              className="w-full min-h-[36px] pl-8 pr-3 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#25D366]"
            />
          </div>
        </div>
      </div>

      {/* Lead Rows */}
      {visibleLeads.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center space-y-1.5">
          <p className="text-sm font-bold text-slate-200">No WhatsApp booking leads yet</p>
          <p className="text-xs text-slate-400">
            Whenever a parent or student taps a WhatsApp tutor booking button, the lead and reference code appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleLeads.map((lead) => {
            const meta = STATUS_META[lead.status] || STATUS_META.new;
            const noteValue = noteDrafts[lead.id] ?? lead.adminNote ?? '';
            return (
              <div
                key={lead.id}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-black text-white">
                      <span>{lead.requesterName}</span>
                      <span className="font-mono text-xs font-bold text-emerald-300 tabular-nums">
                        {lead.referenceCode}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${meta.badgeClass}`}>
                        {meta.label}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 flex flex-wrap items-center gap-1.5 tabular-nums">
                      <span>{WA_LEAD_SOURCE_LABELS[lead.source] || lead.source}</span>
                      {lead.tutorName && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-200 font-semibold">{lead.tutorName}</span>
                        </>
                      )}
                      {lead.subject && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{lead.subject}</span>
                        </>
                      )}
                      {lead.levelBand && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{lead.levelBand}</span>
                        </>
                      )}
                      {lead.sessionMode && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="capitalize">{lead.sessionMode === 'physical' ? 'In-Person' : lead.sessionMode}</span>
                        </>
                      )}
                      {typeof lead.hourlyRateNaira === 'number' && lead.hourlyRateNaira > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#84E000] font-mono">₦{lead.hourlyRateNaira.toLocaleString()}/hr</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>{formatRelativeTime(lead.createdAt)}</span>
                    </div>
                    {(lead.requesterContact || lead.note) && (
                      <div className="text-xs text-slate-300 pt-0.5 space-y-0.5">
                        {lead.requesterContact && (
                          <p>
                            Contact: <span className="font-mono text-white">{lead.requesterContact}</span>
                          </p>
                        )}
                        {lead.note && <p className="text-slate-300">{lead.note}</p>}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={buildWhatsAppFollowUpUrl(lead)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playSound.tileTap()}
                      className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#142B22] hover:bg-[#19382c] border border-[#25D366]/60 text-emerald-200 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>Follow Up</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <select
                      value={lead.status}
                      disabled={savingId === lead.id}
                      onChange={(e) =>
                        void handleUpdateLead(lead, { status: e.target.value as WhatsAppLeadStatus })
                      }
                      aria-label={`Status for ${lead.referenceCode}`}
                      className="min-h-[36px] px-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-white cursor-pointer focus:outline-none focus:border-[#25D366]"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="booked">Booked</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                </div>

                {/* Admin Note */}
                <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                  <input
                    type="text"
                    value={noteValue}
                    onChange={(e) =>
                      setNoteDrafts((prev) => ({ ...prev, [lead.id]: e.target.value }))
                    }
                    placeholder="Add follow-up note (optional)..."
                    maxLength={800}
                    className="flex-1 min-h-[36px] px-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-[#25D366]"
                  />
                  <button
                    type="button"
                    disabled={savingId === lead.id}
                    onClick={() => void handleUpdateLead(lead, { adminNote: noteValue.trim() })}
                    className="min-h-[36px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white cursor-pointer disabled:opacity-50 whitespace-nowrap"
                  >
                    {savingId === lead.id ? 'Saving...' : 'Save Note'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
