import React, { useState, useEffect, useMemo } from 'react';
import { MapPin, Check, Edit3, Sparkles, Lock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  classifyNigerianZoneAndTier,
  NIGERIAN_STATE_COORDS
} from '../../utils/beninZoneMatcher';
import { BENIN_ZONES_CONFIG, getAllBeninZones, getBeninZoneById } from '../../utils/zonePricing';
import { playSound } from '../../utils/audioSynthesis';

interface LocationConfirmationCardProps {
  role: 'student' | 'parent';
}

const ALL_NIGERIAN_STATES = Array.from(
  new Set(Object.values(NIGERIAN_STATE_COORDS).map((s) => s.state))
).sort();

export const LocationConfirmationCard: React.FC<LocationConfirmationCardProps> = ({ role }) => {
  const {
    student,
    currentUserProfile,
    verifiedAddress,
    updateUserLocationProfile
  } = useApp();

  const initialSource = useMemo(() => {
    if (role === 'parent') {
      const pd = currentUserProfile?.parentData;
      return {
        houseNumber: pd?.houseNumber || verifiedAddress?.houseNumber || '',
        streetName: pd?.streetName || verifiedAddress?.streetName || '',
        landmark: pd?.landmark || verifiedAddress?.landmark || '',
        city: pd?.cityOrLga || verifiedAddress?.city || verifiedAddress?.lga || 'Benin City',
        state: pd?.stateOfResidence || verifiedAddress?.state || 'Edo',
        zoneId: pd?.zoneId || verifiedAddress?.zoneId || '',
        zoneName: pd?.zoneName || verifiedAddress?.zoneName || '',
        zoneTier: pd?.zoneTier || verifiedAddress?.zoneTier,
        locationConfirmedAt: pd?.locationConfirmedAt || verifiedAddress?.locationConfirmedAt
      };
    }
    return {
      houseNumber: student.houseNumber || '',
      streetName: student.streetName || '',
      landmark: student.landmark || '',
      city: student.city || 'Benin City',
      state: student.state || 'Edo',
      zoneId: student.zoneId || '',
      zoneName: student.zoneName || '',
      zoneTier: student.zoneTier,
      locationConfirmedAt: student.locationConfirmedAt
    };
  }, [role, currentUserProfile?.parentData, verifiedAddress, student]);

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [houseNumber, setHouseNumber] = useState(initialSource.houseNumber);
  const [streetName, setStreetName] = useState(initialSource.streetName);
  const [landmark, setLandmark] = useState(initialSource.landmark);
  const [city, setCity] = useState(initialSource.city);
  const [state, setState] = useState(initialSource.state);
  const [zoneId, setZoneId] = useState(initialSource.zoneId);
  const [manualZoneOverride, setManualZoneOverride] = useState(false);

  useEffect(() => {
    setHouseNumber(initialSource.houseNumber);
    setStreetName(initialSource.streetName);
    setLandmark(initialSource.landmark);
    setCity(initialSource.city);
    setState(initialSource.state);
    setZoneId(initialSource.zoneId);
  }, [
    initialSource.houseNumber,
    initialSource.streetName,
    initialSource.landmark,
    initialSource.city,
    initialSource.state,
    initialSource.zoneId
  ]);

  const previewClassification = useMemo(() => {
    return classifyNigerianZoneAndTier({
      houseNumber,
      streetName,
      landmark,
      school: role === 'student' ? student.school : undefined,
      city,
      state,
      zoneId: manualZoneOverride ? zoneId : undefined
    });
  }, [houseNumber, streetName, landmark, role, student.school, city, state, manualZoneOverride, zoneId]);

  const isBeninInput =
    (!state.trim() || /edo/i.test(state)) && /benin/i.test(city || 'Benin City');

  if (initialSource.locationConfirmedAt) {
    return null;
  }

  const handleConfirm = async () => {
    playSound.tileTap();
    setIsSaving(true);
    try {
      await updateUserLocationProfile({
        houseNumber: houseNumber.trim(),
        streetName: streetName.trim(),
        landmark: landmark.trim(),
        city: city.trim() || previewClassification.city,
        state: state.trim() || previewClassification.state,
        zoneId: manualZoneOverride ? zoneId : previewClassification.zoneId,
        confirm: true
      });
      playSound.correct();
      setIsEditing(false);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="rounded-2xl p-4 bg-[#14203D] border border-[#84CC16]/45 shadow-lg space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#84CC16]/15 border border-[#84CC16]/40 flex items-center justify-center text-[#84CC16] shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="text-xs sm:text-sm font-black text-white tracking-tight">
              Confirm Your Residential Zone &amp; Private Address
            </h3>
            <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
              Auto-assigned:{' '}
              <strong className="text-[#84CC16]">{previewClassification.zoneName}</strong>
              {' · '}
              <span className="font-mono text-slate-200">
                {previewClassification.zoneTier === 'COMMUNITY_ZONE'
                  ? 'Developing Community Tier'
                  : 'Urban Metro Tier'}
              </span>
              {landmark && <> · Near {landmark}</>}
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
              <Lock className="w-3 h-3 text-slate-400 shrink-0" />
              <span>House number &amp; street stay private until you confirm a physical tutor session.</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!isEditing && (
            <button
              type="button"
              onClick={handleConfirm}
              disabled={isSaving}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#84CC16] hover:bg-[#A3E635] text-slate-950 font-black text-xs cursor-pointer flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{isSaving ? 'Saving...' : 'Confirm Zone'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              setIsEditing((prev) => !prev);
            }}
            className="min-h-[44px] px-3 py-2 rounded-xl bg-[#0D1527] hover:bg-slate-900 border border-slate-700 text-slate-200 font-bold text-xs cursor-pointer flex items-center gap-1.5"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#FF5B00]" />
            <span>{isEditing ? 'Close' : 'Edit Address'}</span>
          </button>
        </div>
      </div>

      {isEditing && (
        <div className="pt-3 border-t border-slate-800 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label className="text-[11px] font-bold text-slate-300 block mb-1">
                House / Flat No.
              </label>
              <input
                type="text"
                value={houseNumber}
                onChange={(e) => setHouseNumber(e.target.value)}
                placeholder="e.g. No. 14"
                className="w-full min-h-[44px] bg-[#0D1527] border border-slate-700 focus:border-[#84CC16] rounded-xl px-3 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-[11px] font-bold text-slate-300 block mb-1">
                Street Name
              </label>
              <input
                type="text"
                value={streetName}
                onChange={(e) => setStreetName(e.target.value)}
                placeholder="e.g. Boundary Road, GRA"
                className="w-full min-h-[44px] bg-[#0D1527] border border-slate-700 focus:border-[#84CC16] rounded-xl px-3 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label className="text-[11px] font-bold text-slate-300 block mb-1">
                Closest Landmark / Bus Stop
              </label>
              <input
                type="text"
                value={landmark}
                onChange={(e) => {
                  setLandmark(e.target.value);
                  setManualZoneOverride(false);
                }}
                placeholder="e.g. Opposite UNIBEN Main Gate"
                className="w-full min-h-[44px] bg-[#0D1527] border border-slate-700 focus:border-[#84CC16] rounded-xl px-3 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-300 block mb-1">
                City / LGA
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setManualZoneOverride(false);
                }}
                placeholder="e.g. Benin City, Ikeja, Kubwa"
                className="w-full min-h-[44px] bg-[#0D1527] border border-slate-700 focus:border-[#84CC16] rounded-xl px-3 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-300 block mb-1">
                State
              </label>
              <select
                value={state}
                onChange={(e) => {
                  setState(e.target.value);
                  setManualZoneOverride(false);
                }}
                className="w-full min-h-[44px] bg-[#0D1527] border border-slate-700 focus:border-[#84CC16] rounded-xl px-3 text-xs text-white focus:outline-none"
              >
                {ALL_NIGERIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {isBeninInput && (
            <div>
              <label className="text-[11px] font-bold text-slate-300 block mb-1">
                Benin City Micro-Zone
              </label>
              <select
                value={getBeninZoneById(zoneId) ? zoneId : previewClassification.zoneId}
                onChange={(e) => {
                  setZoneId(e.target.value);
                  setManualZoneOverride(true);
                }}
                className="w-full min-h-[44px] bg-[#0D1527] border border-slate-700 focus:border-[#84CC16] rounded-xl px-3 text-xs text-white focus:outline-none"
              >
                {BENIN_ZONES_CONFIG.corridor_groups.map((corridor) => (
                  <optgroup key={corridor} label={corridor}>
                    {getAllBeninZones()
                      .filter((z) => z.corridor === corridor)
                      .map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.name} ({z.zone_tier === 'COMMUNITY_ZONE' ? 'Community' : 'Urban'})
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-300">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>
                Classified as <strong>{previewClassification.zoneName}</strong> (
                {previewClassification.zoneTier === 'COMMUNITY_ZONE'
                  ? 'Developing Community Tier'
                  : 'Urban Metro Tier'}
                )
              </span>
            </div>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={isSaving}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FF5B00] hover:bg-[#e05000] text-white font-black text-xs cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>{isSaving ? 'Saving Location...' : 'Save & Confirm Location'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
