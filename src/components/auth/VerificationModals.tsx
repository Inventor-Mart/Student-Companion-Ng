import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  MapPin,
  ShieldCheck,
  Building,
  CreditCard,
  X,
  CheckCircle2,
  Lock,
  AlertCircle
} from 'lucide-react';
import { playSound } from '../../utils/audioSynthesis';
import {
  classifyNigerianZoneAndTier,
  composeStructuredAddress,
  splitStructuredAddress
} from '../../utils/beninZoneMatcher';

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const ParentAddressVerificationModal: React.FC<AddressModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const { verifiedAddress, saveVerifiedAddress, currentUserProfile } = useApp();

  const existingParentData = currentUserProfile?.parentData;
  const initialSplit = splitStructuredAddress(
    verifiedAddress?.street,
    verifiedAddress?.houseNumber || existingParentData?.houseNumber,
    verifiedAddress?.streetName || existingParentData?.streetName
  );

  const [houseNumber, setHouseNumber] = useState(initialSplit.houseNumber || '');
  const [streetName, setStreetName] = useState(initialSplit.streetName || '');
  const [lga, setLga] = useState(
    verifiedAddress?.lga || existingParentData?.cityOrLga || ''
  );
  const [state, setState] = useState(
    verifiedAddress?.state || existingParentData?.stateOfResidence || 'Edo'
  );
  const [landmark, setLandmark] = useState(
    verifiedAddress?.landmark || existingParentData?.landmark || ''
  );
  const [phone, setPhone] = useState(
    verifiedAddress?.phone || existingParentData?.phone || ''
  );

  const liveZonePreview = classifyNigerianZoneAndTier({
    houseNumber,
    streetName,
    address: composeStructuredAddress(houseNumber, streetName),
    landmark,
    city: lga,
    state
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const composedStreet = composeStructuredAddress(houseNumber, streetName);
    const classified = classifyNigerianZoneAndTier({
      houseNumber: houseNumber.trim(),
      streetName: streetName.trim(),
      address: composedStreet,
      landmark: landmark.trim(),
      city: lga.trim(),
      state: state.trim()
    });
    saveVerifiedAddress({
      houseNumber: houseNumber.trim(),
      streetName: streetName.trim(),
      street: composedStreet,
      lga: lga.trim() || classified.city,
      state: state.trim() || classified.state,
      landmark: landmark.trim(),
      phone: phone.trim(),
      zoneId: classified.zoneId,
      zoneName: classified.zoneName,
      corridor: classified.corridor,
      zoneTier: classified.zoneTier,
      lat: classified.lat,
      lng: classified.lng,
      locationSource: 'user_confirmed',
      locationConfirmedAt: new Date().toISOString()
    });
    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-[#0D1829] border border-[#1E304F] rounded-3xl p-6 text-white shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FF5B00]/20 border border-[#FF5B00]/40 flex items-center justify-center text-[#FF5B00]">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Physical Lesson Address</h3>
              <p className="text-[11px] text-slate-400">Private residential details shared only after booking confirmation</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close address verification modal"
            className="w-10 h-10 rounded-lg bg-[#14233C] hover:bg-[#1D3254] flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                House / Plot No.
              </label>
              <input
                type="text"
                required
                value={houseNumber}
                onChange={(e) => setHouseNumber(e.target.value)}
                placeholder="e.g. No. 14"
                className="w-full min-h-[44px] bg-[#081220] border border-[#1E304F] focus:border-[#FF5B00] rounded-xl py-2 px-3 text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                Street Name
              </label>
              <input
                type="text"
                required
                value={streetName}
                onChange={(e) => setStreetName(e.target.value)}
                placeholder="e.g. Ihama Road, GRA"
                className="w-full min-h-[44px] bg-[#081220] border border-[#1E304F] focus:border-[#FF5B00] rounded-xl py-2 px-3 text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                City / LGA
              </label>
              <input
                type="text"
                required
                value={lga}
                onChange={(e) => setLga(e.target.value)}
                placeholder="e.g. Benin City / Oredo"
                className="w-full min-h-[44px] bg-[#081220] border border-[#1E304F] focus:border-[#FF5B00] rounded-xl py-2 px-3 text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                State
              </label>
              <input
                type="text"
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="e.g. Edo"
                className="w-full min-h-[44px] bg-[#081220] border border-[#1E304F] focus:border-[#FF5B00] rounded-xl py-2 px-3 text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 block mb-1">
              Closest Landmark / Bus Stop
            </label>
            <input
              type="text"
              required
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="e.g. Opposite Total Filling Station"
              className="w-full min-h-[44px] bg-[#081220] border border-[#1E304F] focus:border-[#FF5B00] rounded-xl py-2 px-3 text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 block mb-1">
              Parent Contact Phone (Day of Session)
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+234 802 345 6789"
              className="w-full min-h-[44px] bg-[#081220] border border-[#1E304F] focus:border-[#FF5B00] rounded-xl py-2 px-3 text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#081220] border border-[#1E304F] text-[11px] text-slate-300 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Detected Zone</span>
              <span className="font-bold text-white">{liveZonePreview.zoneName}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Pricing &amp; Dispatch Tier</span>
              <span className={liveZonePreview.zoneTier === 'COMMUNITY_ZONE' ? 'font-bold text-[#84E000]' : 'font-bold text-sky-400'}>
                {liveZonePreview.zoneTier === 'COMMUNITY_ZONE' ? 'Developing Community Zone' : 'Urban Metro Zone'}
              </span>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-1/3 min-h-[44px] py-2.5 rounded-xl bg-[#14233C] hover:bg-[#1C3052] text-slate-300 font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-2/3 min-h-[44px] py-2.5 rounded-xl bg-[#FF5B00] hover:bg-[#e05000] active:scale-[0.98] text-white font-bold shadow-lg shadow-[#FF5B00]/30 transition-all cursor-pointer"
            >
              Confirm Address &amp; Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface TutorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const TutorSecurityVerificationModal: React.FC<TutorModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const { tutorVerification, saveTutorVerification } = useApp();

  const [nin, setNin] = useState(tutorVerification?.nin || '');
  const [bankName, setBankName] = useState(tutorVerification?.bankName || 'GTBank');
  const [accountNumber, setAccountNumber] = useState(tutorVerification?.accountNumber || '');
  const [accountName, setAccountName] = useState(tutorVerification?.accountName || '');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSound.correct();
    saveTutorVerification({
      nin,
      bankName,
      accountNumber,
      accountName: accountName || 'Adewale Adeyemi',
      isVerified: true
    });
    onSuccess();
  };

  const NIGERIAN_BANKS = [
    'Access Bank',
    'First Bank of Nigeria',
    'Guaranty Trust Bank (GTBank)',
    'United Bank for Africa (UBA)',
    'Zenith Bank',
    'Stanbic IBTC Bank',
    'Fidelity Bank',
    'Kuda Microfinance Bank',
    'OPay Digital Services',
    'Palmpay Limited'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-[#101C34] border-2 border-[#84CC16]/50 rounded-3xl p-6 text-white shadow-2xl relative">
        <div className="flex items-start justify-between mb-4 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#84CC16]/20 border border-[#84CC16]/50 flex items-center justify-center text-[#84CC16]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">Tutor Trust &amp; Payout Setup</h3>
              <p className="text-[11px] text-slate-300">NIN Identity &amp; Bank Settlement (NUBAN)</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              onClose();
            }}
            className="w-8 h-8 rounded-xl bg-[#14203D] hover:bg-[#1C2C52] flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          {/* NIN Field */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] font-bold text-slate-200">
                11-Digit National Identification Number (NIN)
              </label>
              <span className="text-[10px] text-[#84CC16] font-mono font-bold">NIMC Secure</span>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#FF5B00] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                maxLength={11}
                value={nin}
                onChange={(e) => setNin(e.target.value.replace(/\D/g, ''))}
                placeholder="e.g. 12345678901"
                className="w-full bg-[#0D1527] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 pl-9 pr-3 text-white font-mono tracking-wider placeholder-slate-500 focus:outline-none"
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              Required by Nigerian security guidelines for all home &amp; verified online educators.
            </p>
          </div>

          {/* Bank Selection */}
          <div>
            <label className="text-[11px] font-bold text-slate-200 block mb-1">
              Settlement Bank
            </label>
            <select
              value={bankName}
              onChange={(e) => {
                playSound.tileTap();
                setBankName(e.target.value);
              }}
              className="w-full bg-[#0D1527] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-white focus:outline-none"
            >
              {NIGERIAN_BANKS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-bold text-slate-200 block mb-1">
                Account Number (NUBAN)
              </label>
              <input
                type="text"
                required
                maxLength={10}
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
                placeholder="10 Digits"
                className="w-full bg-[#0D1527] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-white font-mono placeholder-slate-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-200 block mb-1">
                Account Name
              </label>
              <input
                type="text"
                required
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                placeholder="As on Bank Record"
                className="w-full bg-[#0D1527] border-2 border-slate-700 focus:border-[#84CC16] rounded-xl py-2 px-3 text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#14203D] border border-[#84CC16]/40 flex items-center gap-2 text-lime-200 text-[11px]">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#84CC16]" />
            <span>Instant weekly earnings payout to this verified Nigerian bank account.</span>
          </div>

          <div className="pt-2 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                playSound.tileTap();
                onClose();
              }}
              className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-[2] py-2.5 rounded-xl bg-[#84CC16] hover:bg-[#A3E635] active:scale-[0.98] text-slate-950 font-black tracking-wide shadow-lg shadow-[#84CC16]/25 transition-all cursor-pointer"
            >
              Verify &amp; Enable Payouts
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
