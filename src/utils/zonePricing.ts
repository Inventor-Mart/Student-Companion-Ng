import rateCardData from '../config/rateCard.json';
import beninZonesData from '../config/beninZones.json';

export type ZoneTier = 'COMMUNITY_ZONE' | 'STANDARD_URBAN';
export type LessonMode =
  | 'OFFLINE_POD'
  | 'ONLINE_POD'
  | 'OFFLINE_1ON1'
  | 'ONLINE_1ON1'
  | 'OFFLINE_EXAM_PREP'
  | 'ONLINE_EXAM_PREP';

export interface TransportBand {
  min_km: number;
  max_km: number;
  fee: number;
  platform_cut_pct: number;
  label: string;
}

export interface RateCardItem {
  id: string;
  grades: string[];
  mode: LessonMode;
  max_students?: number;
  duration_min: number;
  price_per_student: number;
  platform_fee_pct: number;
  host_credit_full_pod?: number;
  label?: string;
}

export interface BeninZone {
  id: string;
  name: string;
  corridor: string;
  zone_tier: ZoneTier;
  lat: number;
  lng: number;
  landmarks: string[];
}

export interface DynamicBookingSplit {
  rateCardId: string;
  zoneTier: ZoneTier;
  mode: LessonMode;
  durationMin: number;
  pricePerStudentNaira: number;
  tuitionGrossNaira: number;
  commissionRatePercent: number;
  platformFeeNaira: number;
  tutorTuitionNetNaira: number;
  transportFeeNaira: number;
  tutorTotalNetNaira: number;
  distanceKm: number;
  transportBandLabel: string;
  hostCreditFullPodNaira: number;
  bundleDiscountAppliedPct?: number;
}

export const RATE_CARD = rateCardData;
export const BENIN_ZONES_CONFIG = beninZonesData;

export const LEGACY_ZONE_ID_ALIASES: Record<string, string> = {
  comm_egbaen_market: 'egbaen_market_core',
  comm_egbaen_north: 'egbaen_north_iguedayi',
  comm_siluko_egor: 'siluko_egor_market',
  comm_siluko_uwelu: 'siluko_uwelu',
  comm_siluko_ogida: 'siluko_ogida',
  comm_ugbowo_uniben: 'ugbowo_uniben_main_gate',
  comm_ugbowo_bdpa: 'ugbowo_bdpa',
  comm_ugbowo_uselu: 'ugbowo_south_uselu',
  urb_sapele_country_home: 'sapele_rd_country_home',
  urb_gra_ihama: 'gra_ihama_core',
  urb_gra_boundary: 'gra_boundary_rd',
  urb_airport_central: 'airport_rd_central',
  urb_airport_irhirhi: 'airport_rd_irhirhi',
  urb_ring_road: 'ring_road_kings_square',
  urb_adesuwa: 'sapele_rd_adesuwa',
  ugbowo: 'ugbowo_uniben_main_gate',
  gra: 'gra_ihama_core',
  egbaen: 'egbaen_market_core',
  siluko: 'siluko_egor_market',
  ring_road: 'ring_road_kings_square',
  sapele_road: 'sapele_rd_adesuwa',
  airport_road: 'airport_rd_central'
};

export function normalizeZoneId(zoneId?: string | null): string {
  const clean = String(zoneId || '').trim();
  if (!clean) return '';
  return LEGACY_ZONE_ID_ALIASES[clean] || clean;
}

export function getAllBeninZones(): BeninZone[] {
  return beninZonesData.zones as BeninZone[];
}

export function getZoneById(zoneId: string): BeninZone | undefined {
  const normalized = normalizeZoneId(zoneId);
  if (!normalized) return undefined;
  return (beninZonesData.zones as BeninZone[]).find((z) => z.id === normalized);
}

export const getBeninZoneById = getZoneById;

export function getZonesByCorridor(corridorName: string): BeninZone[] {
  return (beninZonesData.zones as BeninZone[]).filter((z) => z.corridor === corridorName);
}

export function getCorridorGroups(): string[] {
  return beninZonesData.corridor_groups;
}

/**
 * Great-circle distance between two GPS coordinates in kilometers.
 */
export function calculateHaversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

/**
 * Calculates estimated road distance (Haversine * 1.3) between two micro-zones.
 * If in the exact same zone, distance is 0.0 km.
 */
export function calculateZoneDistanceKm(originZoneId: string, destZoneId: string): number {
  if (!originZoneId || !destZoneId || originZoneId === destZoneId) {
    return 0.0;
  }
  const origin = getZoneById(originZoneId);
  const dest = getZoneById(destZoneId);
  if (!origin || !dest) {
    return 0.0;
  }
  const straightLine = calculateHaversineKm(origin.lat, origin.lng, dest.lat, dest.lng);
  // Empirical urban road factor in Nigerian cities (1.3)
  const roadKm = Math.round(straightLine * 1.3 * 10) / 10;
  return roadKm;
}

/**
 * Estimates road distance between GPS coordinates using Haversine * 1.3
 */
export function calculateCoordsRoadDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const straight = calculateHaversineKm(lat1, lon1, lat2, lon2);
  if (straight < 0.1) return 0.0;
  return Math.round(straight * 1.3 * 10) / 10;
}

/**
 * Resolves transport fee from distance bands (100% to tutor, 0% platform fee).
 * Online classes always have 0 transport.
 */
export function resolveTransportFee(
  distanceKm: number,
  isOnline: boolean
): { feeNaira: number; label: string; bandIndex: number } {
  if (isOnline || distanceKm <= 0.0) {
    return { feeNaira: 0, label: 'Walking Zone (0–1 km)', bandIndex: 0 };
  }
  const bands = rateCardData.transport_bands_km as TransportBand[];
  for (let i = 0; i < bands.length; i++) {
    const b = bands[i];
    if (distanceKm >= b.min_km && distanceKm <= b.max_km) {
      return { feeNaira: b.fee, label: b.label, bandIndex: i };
    }
  }
  // Fallback to highest band
  const last = bands[bands.length - 1];
  return { feeNaira: last.fee, label: last.label, bandIndex: bands.length - 1 };
}

/**
 * Normalizes grade text to matching rate card keys
 */
export function normalizeGradeToRateCardCategory(gradeStr: string): 'LOWER' | 'SS1' | 'SENIOR' {
  const g = (gradeStr || '').toUpperCase().trim();
  if (g.includes('SS1') || g === 'SS 1') {
    return 'SS1';
  }
  if (
    g.includes('SS2') ||
    g === 'SS 2' ||
    g.includes('SS3') ||
    g === 'SS 3' ||
    g.includes('WAEC') ||
    g.includes('NECO') ||
    g.includes('JAMB') ||
    g.includes('PUTME') ||
    g.includes('UNIVERSITY ASPIRANT')
  ) {
    return 'SENIOR';
  }
  // Nursery, KG, Primary 1-6, JSS 1-3
  return 'LOWER';
}

/**
 * Resolves rate card item from rateCard.json
 */
export function resolveRateCardItem(
  zoneTier: ZoneTier,
  gradeCategory: 'LOWER' | 'SS1' | 'SENIOR' | string,
  mode: LessonMode,
  durationMin: number = 60
): RateCardItem | null {
  const tierConfig = (rateCardData.zone_tiers as any)[zoneTier];
  if (!tierConfig || !Array.isArray(tierConfig.rates)) return null;

  const normalized = normalizeGradeToRateCardCategory(gradeCategory);

  const matched = (tierConfig.rates as RateCardItem[]).find((r) => {
    if (r.mode !== mode) return false;
    if (r.duration_min !== durationMin) return false;

    if (normalized === 'SS1') {
      return r.grades.includes('SS1');
    }
    if (normalized === 'SENIOR') {
      return r.grades.some((g) => ['SS2', 'SS3', 'WAEC', 'NECO', 'JAMB', 'PUTME'].includes(g));
    }
    // LOWER: Disallow exam prep for Nursery, KG, and Primary
    if (r.mode.includes('EXAM_PREP')) {
      const gUpper = String(gradeCategory).toUpperCase();
      if (!gUpper.includes('JSS')) return false;
      return r.grades.includes('JSS');
    }
    return r.grades.some((g) => ['NURSERY', 'KG', 'PRIMARY', 'JSS', 'PRIMARY_3_6'].includes(g));
  });

  return matched || null;
}

/**
 * Calculates full dynamic financial split from rate card configuration
 */
export function calculateDynamicBookingSplit(params: {
  zoneTier: ZoneTier;
  gradeCategory: string;
  mode: LessonMode;
  durationMin?: number;
  distanceKm?: number;
  isOnline?: boolean;
  studentCount?: number;
  isDuoShieldActive?: boolean;
  bundleLessonsCount?: number;
}): DynamicBookingSplit {
  const zoneTier = params.zoneTier || 'COMMUNITY_ZONE';
  const durationMin = params.durationMin || (params.mode.includes('EXAM_PREP') ? 90 : 60);
  const isOnline =
    params.isOnline !== undefined
      ? params.isOnline
      : params.mode.startsWith('ONLINE');
  const distanceKm = isOnline ? 0.0 : Math.max(0, params.distanceKm || 0.0);
  const studentCount = Math.max(1, params.studentCount || 1);

  // Look up rate item
  const rateItem = resolveRateCardItem(zoneTier, params.gradeCategory, params.mode, durationMin);

  let pricePerStudent = rateItem ? rateItem.price_per_student : 1000;
  let commissionPct = rateItem ? rateItem.platform_fee_pct : 20;
  let hostCredit = rateItem?.host_credit_full_pod || 0;
  let rateCardId = rateItem?.id || 'custom_rate';

  // Duo Fee Shield on Community Lower 2-seat Pods: commission drops to 15%
  if (params.isDuoShieldActive && rateCardId === 'comm_lower_pod_off_60') {
    commissionPct = 15;
  }

  // Monthly bundle discount (Urban only)
  let bundleDiscountAppliedPct = 0;
  if (zoneTier === 'STANDARD_URBAN' && params.bundleLessonsCount) {
    if (params.bundleLessonsCount >= 12) {
      bundleDiscountAppliedPct = 10;
    } else if (params.bundleLessonsCount >= 8) {
      bundleDiscountAppliedPct = 5;
    }
    if (bundleDiscountAppliedPct > 0) {
      pricePerStudent = Math.round(pricePerStudent * (1 - bundleDiscountAppliedPct / 100));
    }
  }

  const tuitionGross = pricePerStudent * studentCount;
  const platformFee = Math.round((tuitionGross * commissionPct) / 100);
  const tutorTuitionNet = Math.max(0, tuitionGross - platformFee);

  const transport = resolveTransportFee(distanceKm, isOnline);
  const transportFee = transport.feeNaira;
  const tutorTotalNet = tutorTuitionNet + transportFee;

  return {
    rateCardId,
    zoneTier,
    mode: params.mode,
    durationMin,
    pricePerStudentNaira: pricePerStudent,
    tuitionGrossNaira: tuitionGross,
    commissionRatePercent: commissionPct,
    platformFeeNaira: platformFee,
    tutorTuitionNetNaira: tutorTuitionNet,
    transportFeeNaira: transportFee,
    tutorTotalNetNaira: tutorTotalNet,
    distanceKm,
    transportBandLabel: transport.label,
    hostCreditFullPodNaira: hostCredit,
    bundleDiscountAppliedPct: bundleDiscountAppliedPct > 0 ? bundleDiscountAppliedPct : undefined
  };
}

/**
 * Returns whether an offline booking in Community Zone is allowed (capped at 7.0 km)
 */
export function isCommunityZoneOfflineDistanceAllowed(distanceKm: number): boolean {
  const maxAllowed = rateCardData.zone_tiers.COMMUNITY_ZONE.max_offline_dispatch_km || 7.0;
  return distanceKm <= maxAllowed;
}
