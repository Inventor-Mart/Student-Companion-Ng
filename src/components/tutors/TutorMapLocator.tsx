import React, { useState, useMemo, useCallback } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow
} from '@vis.gl/react-google-maps';
import { Tutor } from '../../types';
import {
  MapPin,
  Navigation,
  ShieldCheck,
  Star,
  BookOpen,
  Calendar,
  X,
  Compass,
  Layers,
  Sparkles
} from 'lucide-react';
import { NairaText } from '../../utils/currency';
import { formatDisplayLocationWithState } from '../../utils/nigerianSubjects';
import { calculateCoordsRoadDistanceKm } from '../../utils/zonePricing';
import { useApp } from '../../context/AppContext';
import { PersonaAvatar } from '../common/PersonaAvatar';

interface TutorMapLocatorProps {
  tutors: Tutor[];
  onSelectTutorForBooking: (tutor: Tutor) => void;
  onOpenChat: (tutorId: string) => void;
  onViewProfile?: (tutor: Tutor) => void;
}

// Nigerian Education Hubs
const NIGERIAN_HUBS = [
  { name: 'All Nigeria', center: { lat: 9.0820, lng: 8.6753 }, zoom: 6 },
  { name: 'Benin City (Edo)', center: { lat: 6.3350, lng: 5.6037 }, zoom: 12 },
  { name: 'Lagos', center: { lat: 6.5244, lng: 3.3792 }, zoom: 11 },
  { name: 'Abuja (FCT)', center: { lat: 9.0765, lng: 7.3986 }, zoom: 11 },
  { name: 'Ibadan (Oyo)', center: { lat: 7.3775, lng: 3.9470 }, zoom: 11 },
  { name: 'Port Harcourt', center: { lat: 4.8156, lng: 7.0498 }, zoom: 12 },
  { name: 'Enugu', center: { lat: 6.4584, lng: 7.5464 }, zoom: 12 },
  { name: 'Kano', center: { lat: 12.0022, lng: 8.5920 }, zoom: 11 },
];

function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  return calculateCoordsRoadDistanceKm(lat1, lon1, lat2, lon2);
}

export const TutorMapLocator: React.FC<TutorMapLocatorProps> = ({
  tutors,
  onSelectTutorForBooking,
  onOpenChat,
  onViewProfile
}) => {
  const buildApiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();
  const [runtimeApiKey, setRuntimeApiKey] = useState<string>(buildApiKey);
  const [isCheckingMapKey, setIsCheckingMapKey] = useState<boolean>(!buildApiKey);

  React.useEffect(() => {
    if (buildApiKey) {
      setRuntimeApiKey(buildApiKey);
      setIsCheckingMapKey(false);
      return;
    }
    let active = true;
    fetch('/api/public-config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        const remoteKey = typeof data?.googleMapsApiKey === 'string' ? data.googleMapsApiKey.trim() : '';
        if (remoteKey) {
          setRuntimeApiKey(remoteKey);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setIsCheckingMapKey(false);
      });
    return () => {
      active = false;
    };
  }, [buildApiKey]);

  const { verifiedAddress, student, currentUserProfile } = useApp();

  const learnerFallbackCoords = useMemo(() => {
    const lat =
      verifiedAddress?.lat ??
      student?.lat ??
      currentUserProfile?.parentData?.lat ??
      currentUserProfile?.studentData?.lat;
    const lng =
      verifiedAddress?.lng ??
      student?.lng ??
      currentUserProfile?.parentData?.lng ??
      currentUserProfile?.studentData?.lng;
    const state =
      verifiedAddress?.state ||
      student?.state ||
      currentUserProfile?.parentData?.stateOfResidence ||
      currentUserProfile?.studentData?.state ||
      '';
    const city =
      verifiedAddress?.city ||
      student?.city ||
      currentUserProfile?.parentData?.cityOrLga ||
      currentUserProfile?.studentData?.city ||
      '';
    if (typeof lat === 'number' && typeof lng === 'number') {
      return { lat, lng, label: city ? `${city}${state ? `, ${state}` : ''}` : state || 'Your Saved Zone' };
    }
    return { lat: 6.3350, lng: 5.6037, label: 'Benin City hub' };
  }, [verifiedAddress, student, currentUserProfile]);

  const initialHub = useMemo(() => {
    const stateLower = String(
      verifiedAddress?.state ||
        student?.state ||
        currentUserProfile?.parentData?.stateOfResidence ||
        currentUserProfile?.studentData?.state ||
        ''
    ).toLowerCase();
    const cityLower = String(
      verifiedAddress?.city ||
        student?.city ||
        currentUserProfile?.parentData?.cityOrLga ||
        currentUserProfile?.studentData?.city ||
        ''
    ).toLowerCase();
    if (stateLower.includes('edo') || cityLower.includes('benin')) return NIGERIAN_HUBS[1];
    if (stateLower.includes('lagos')) return NIGERIAN_HUBS[2];
    if (stateLower.includes('abuja') || stateLower.includes('fct')) return NIGERIAN_HUBS[3];
    if (stateLower.includes('oyo') || cityLower.includes('ibadan')) return NIGERIAN_HUBS[4];
    if (stateLower.includes('rivers') || cityLower.includes('port harcourt')) return NIGERIAN_HUBS[5];
    if (stateLower.includes('enugu')) return NIGERIAN_HUBS[6];
    if (stateLower.includes('kano')) return NIGERIAN_HUBS[7];
    return NIGERIAN_HUBS[1];
  }, [verifiedAddress, student, currentUserProfile]);

  const [selectedHub, setSelectedHub] = useState(initialHub);
  const [selectedTutor, setSelectedTutor] = useState<Tutor | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(() => {
    const lat =
      verifiedAddress?.lat ??
      student?.lat ??
      currentUserProfile?.parentData?.lat ??
      currentUserProfile?.studentData?.lat;
    const lng =
      verifiedAddress?.lng ??
      student?.lng ??
      currentUserProfile?.parentData?.lng ??
      currentUserProfile?.studentData?.lng;
    return typeof lat === 'number' && typeof lng === 'number' ? { lat, lng } : null;
  });
  const [locationStatus, setLocationStatus] = useState<string>('');
  const [maxDistanceKm, setMaxDistanceKm] = useState<number>(100);
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>('All');

  // Handle Geolocation
  const handleDetectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setUserLocation({ lat: learnerFallbackCoords.lat, lng: learnerFallbackCoords.lng });
      setLocationStatus(`Centered on ${learnerFallbackCoords.label} (browser GPS unavailable).`);
      return;
    }

    setLocationStatus('Locating your position in Nigeria...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setUserLocation(coords);
        setSelectedHub({ name: 'Your Location', center: coords, zoom: 13 });
        setLocationStatus('GPS Located! Showing closest home tutors.');
      },
      (_err) => {
        setUserLocation({ lat: learnerFallbackCoords.lat, lng: learnerFallbackCoords.lng });
        setSelectedHub({
          name: learnerFallbackCoords.label,
          center: { lat: learnerFallbackCoords.lat, lng: learnerFallbackCoords.lng },
          zoom: 12,
        });
        setLocationStatus(`Centered on ${learnerFallbackCoords.label} (GPS permission denied or timeout).`);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  }, [learnerFallbackCoords]);

  // Filter and sort tutors nearest-first by subject and distance
  const filteredTutors = useMemo(() => {
    const matching = tutors.filter((t) => {
      const matchSubject =
        selectedSubjectFilter === 'All' || t.subjects.includes(selectedSubjectFilter);

      if (!userLocation) return matchSubject;

      const dist = calculateDistanceKm(userLocation.lat, userLocation.lng, t.lat, t.lng);
      return matchSubject && dist <= maxDistanceKm;
    });
    if (!userLocation) return matching;
    return [...matching].sort(
      (a, b) =>
        calculateDistanceKm(userLocation.lat, userLocation.lng, a.lat, a.lng) -
        calculateDistanceKm(userLocation.lat, userLocation.lng, b.lat, b.lng)
    );
  }, [tutors, selectedSubjectFilter, userLocation, maxDistanceKm]);

  // Unique subjects for filter
  const subjects = useMemo(() => {
    const set = new Set<string>();
    tutors.forEach((t) => t.subjects.forEach((s) => set.add(s)));
    return ['All', ...Array.from(set)];
  }, [tutors]);

  return (
    <div className="w-full flex flex-col space-y-3">
      {/* Controls Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 space-y-2.5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-white">Live Verified Tutor Map</span>
            <span className="text-[10px] bg-emerald-950 text-emerald-300 font-semibold px-2 py-0.5 rounded-full border border-emerald-800">
              {filteredTutors.length} Available
            </span>
          </div>

          <button
            onClick={handleDetectLocation}
            className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold transition-colors cursor-pointer shadow-sm"
          >
            <Navigation className="w-3 h-3" />
            <span>Find Tutors Near Me</span>
          </button>
        </div>

        {locationStatus && (
          <p className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-1 rounded-lg border border-emerald-900">
            {locationStatus}
          </p>
        )}

        {/* State / Hub Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {NIGERIAN_HUBS.map((hub) => (
            <button
              key={hub.name}
              onClick={() => {
                setSelectedHub(hub);
                setSelectedTutor(null);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedHub.name === hub.name
                  ? 'bg-emerald-600 text-white font-semibold'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {hub.name}
            </button>
          ))}
        </div>

        {/* Subject & Radius Filter */}
        <div className="flex items-center gap-2 pt-1 border-t border-slate-800/80">
          <select
            value={selectedSubjectFilter}
            onChange={(e) => setSelectedSubjectFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-slate-300 focus:outline-none focus:border-emerald-500"
          >
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s === 'All' ? 'All Subjects' : s}
              </option>
            ))}
          </select>

          {userLocation && (
            <div className="flex items-center gap-1 text-[11px] text-slate-400 ml-auto">
              <span>Radius:</span>
              <select
                value={maxDistanceKm}
                onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-slate-300 focus:outline-none focus:border-emerald-500"
              >
                <option value={15}>Within 15 km</option>
                <option value={30}>Within 30 km</option>
                <option value={50}>Within 50 km</option>
                <option value={100}>Within 100 km</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Map Container */}
      <div className="w-full h-[360px] md:h-[420px] rounded-2xl overflow-hidden border border-slate-800 relative bg-slate-950 shadow-inner">
        {runtimeApiKey ? (
          <APIProvider apiKey={runtimeApiKey}>
            <Map
              mapId="DEMO_MAP_ID"
              center={selectedHub.center}
              zoom={selectedHub.zoom}
              gestureHandling="greedy"
              disableDefaultUI={false}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              className="w-full h-full"
            >
              {/* User Location Marker if available */}
              {userLocation && (
                <AdvancedMarker position={userLocation}>
                  <div className="relative flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white shadow-lg" />
                    <div className="w-7 h-7 rounded-full bg-blue-500/25 absolute" />
                  </div>
                </AdvancedMarker>
              )}

            {/* Verified Tutors Markers */}
            {filteredTutors.map((tutor) => {
              const isSelected = selectedTutor?.id === tutor.id;
              const dist = userLocation
                ? calculateDistanceKm(userLocation.lat, userLocation.lng, tutor.lat, tutor.lng)
                : null;

              return (
                <AdvancedMarker
                  key={tutor.id}
                  position={{ lat: tutor.lat, lng: tutor.lng }}
                  onClick={() => setSelectedTutor(tutor)}
                >
                  <Pin
                    background={isSelected ? '#10B981' : '#047857'}
                    borderColor="#ffffff"
                    glyphColor="#ffffff"
                    scale={isSelected ? 1.2 : 1.0}
                  />
                </AdvancedMarker>
              );
            })}

            {/* Selected Tutor InfoWindow */}
            {selectedTutor && (
              <InfoWindow
                position={{ lat: selectedTutor.lat, lng: selectedTutor.lng }}
                onCloseClick={() => setSelectedTutor(null)}
              >
                <div className="p-1 max-w-[220px] text-slate-900 font-sans">
                  <div className="flex items-center gap-2">
                    <PersonaAvatar
                      name={selectedTutor.name}
                      src={selectedTutor.avatarUrl}
                      alt={selectedTutor.name}
                      className="w-8 h-8 rounded-full"
                      textClassName="text-[11px]"
                    />
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold truncate leading-tight">
                        {selectedTutor.name}
                      </h4>
                      <p className="text-[10px] text-slate-600 truncate">{selectedTutor.location}</p>
                    </div>
                  </div>

                  <div className="mt-1.5 flex items-center justify-between text-[10px]">
                    <span className="font-bold text-emerald-700">
                      <NairaText amount={selectedTutor.hourlyRateNaira} />/hr
                    </span>
                    <span className="flex items-center gap-0.5 text-amber-600 font-semibold">
                      <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                      {selectedTutor.rating}
                    </span>
                  </div>

                  <button
                    onClick={() => onSelectTutorForBooking(selectedTutor)}
                    className="mt-2 w-full py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold text-center transition-colors cursor-pointer"
                  >
                    Book Home Lesson
                  </button>
                </div>
              </InfoWindow>
            )}
            </Map>
          </APIProvider>
        ) : (
          <div className="w-full h-full flex flex-col justify-between p-4 bg-[#081221] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 border-b border-slate-800/80 pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{selectedHub.name} Verified Tutor Directory</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {isCheckingMapKey
                    ? 'Connecting to live map configuration...'
                    : 'Interactive map tiles activate once VITE_GOOGLE_MAPS_API_KEY is configured in Secrets. You can browse verified Nigerian tutors by hub and distance below.'}
                </p>
              </div>
              <span className="text-[11px] font-mono text-slate-400 shrink-0 tabular-nums">
                {selectedHub.center.lat.toFixed(2)}°N, {selectedHub.center.lng.toFixed(2)}°E
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 py-3 flex-1 overflow-y-auto content-start">
              {filteredTutors.length > 0 ? (
                filteredTutors.map((tutor) => {
                  const dist = userLocation
                    ? calculateDistanceKm(userLocation.lat, userLocation.lng, tutor.lat, tutor.lng)
                    : null;
                  const isSelected = selectedTutor?.id === tutor.id;
                  return (
                    <button
                      key={tutor.id}
                      type="button"
                      onClick={() => setSelectedTutor(tutor)}
                      className={`text-left p-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-2.5 ${
                        isSelected
                          ? 'bg-emerald-950/50 border-emerald-500 text-white'
                          : 'bg-slate-900/80 hover:bg-slate-900 border-slate-800 text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <PersonaAvatar
                          name={tutor.name}
                          src={tutor.avatarUrl}
                          alt={tutor.name}
                          className="w-9 h-9 rounded-xl shrink-0"
                          textClassName="text-xs"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">{tutor.name}</div>
                          <div className="text-[11px] text-slate-400 truncate">
                            {formatDisplayLocationWithState(tutor.location, tutor.state)}
                            {dist !== null ? ` · ${dist} km` : ''}
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-[11px] font-bold text-emerald-400">
                          <NairaText amount={tutor.hourlyRateNaira} />
                        </div>
                        <div className="text-[10px] text-amber-400 flex items-center justify-end gap-0.5">
                          <Star className="w-2.5 h-2.5 fill-amber-400" />
                          <span>{tutor.rating}</span>
                        </div>
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="col-span-full py-10 text-center text-xs text-slate-400">
                  No tutors matched the selected subject or radius. Widen your filter above to view all verified tutors.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Selected Tutor Drawer Card Overlay */}
        {selectedTutor && (
          <div className="absolute bottom-3 left-3 right-3 bg-slate-900/95 backdrop-blur-md border border-slate-700 rounded-2xl p-3 shadow-xl z-20 flex flex-col gap-2">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <PersonaAvatar
                  name={selectedTutor.name}
                  src={selectedTutor.avatarUrl}
                  alt={selectedTutor.name}
                  className="w-11 h-11 rounded-xl ring-1 ring-emerald-500/50"
                  textClassName="text-xs"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-xs font-bold text-white">{selectedTutor.name}</h4>
                    {selectedTutor.isNinVerified && (
                      <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1.5 py-0.2 rounded border border-emerald-800 font-semibold">
                        NIN Verified
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {formatDisplayLocationWithState(selectedTutor.location, selectedTutor.state)}
                    {userLocation && (
                      <span className="text-emerald-400 font-bold ml-1">
                        · {calculateDistanceKm(userLocation.lat, userLocation.lng, selectedTutor.lat, selectedTutor.lng)} km away
                      </span>
                    )}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTutor(null)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1">
              {selectedTutor.subjects.map((sub, i) => (
                <span
                  key={i}
                  className="text-[9px] bg-slate-950 text-slate-300 px-1.5 py-0.5 rounded border border-slate-800"
                >
                  {sub}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-slate-800">
              <span className="text-xs font-bold text-emerald-400">
                <NairaText amount={selectedTutor.hourlyRateNaira} /> / hr
              </span>
              <div className="flex items-center gap-1.5">
                {onViewProfile && (
                  <button
                    onClick={() => onViewProfile(selectedTutor)}
                    className="px-2.5 py-1 text-[11px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors cursor-pointer"
                  >
                    Profile
                  </button>
                )}
                <button
                  onClick={() => onOpenChat(selectedTutor.id)}
                  className="px-2.5 py-1 text-[11px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium transition-colors cursor-pointer"
                >
                  Chat
                </button>
                <button
                  onClick={() => onSelectTutorForBooking(selectedTutor)}
                  className="px-3 py-1 text-[11px] rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-colors cursor-pointer shadow-sm"
                >
                  Book Session
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
