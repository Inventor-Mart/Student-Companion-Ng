import {
  BeninZone,
  ZoneTier,
  getZoneById,
  getAllBeninZones,
  normalizeZoneId,
  calculateCoordsRoadDistanceKm
} from './zonePricing';

interface LandmarkMatcherInput {
  houseNumber?: string;
  streetName?: string;
  address?: string;
  landmark?: string;
  city?: string;
  state?: string;
  institution?: string;
  school?: string;
  zoneId?: string;
  lat?: number;
  lng?: number;
}

export interface ZoneMatchResult {
  zone: BeninZone;
  confidence: 'high' | 'medium' | 'fallback';
  matchedOn: string;
  zoneId: string;
  zoneName: string;
  corridor: string;
  zoneTier: ZoneTier;
  lat: number;
  lng: number;
}

export interface ClassifiedLocationResult {
  zoneId: string;
  zoneName: string;
  corridor: string;
  zoneTier: ZoneTier;
  city: string;
  state: string;
  lat: number;
  lng: number;
  isBeninMicroZone: boolean;
  confidence: 'high' | 'medium' | 'fallback';
  matchedOn: string;
}

export function composeStructuredAddress(
  houseNumber?: string,
  streetName?: string,
  fallbackAddress?: string
): string {
  const cleanHouse = String(houseNumber || '').trim();
  const cleanStreet = String(streetName || '').trim();
  if (cleanHouse && cleanStreet) {
    const escapedHouse = cleanHouse.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`^${escapedHouse}\\b`, 'i').test(cleanStreet)) {
      return cleanStreet;
    }
    return `${cleanHouse} ${cleanStreet}`.replace(/\s+/g, ' ').trim();
  }
  if (cleanStreet) return cleanStreet;
  if (cleanHouse) return cleanHouse;
  return String(fallbackAddress || '').trim();
}

export function splitStructuredAddress(
  address?: string,
  houseNumber?: string,
  streetName?: string
): { houseNumber: string; streetName: string; fullAddress: string } {
  const rawHouse = String(houseNumber || '').trim();
  const rawStreet = String(streetName || '').trim();
  const rawAddr = String(address || '').trim();

  if (rawHouse && rawStreet) {
    return {
      houseNumber: rawHouse,
      streetName: rawStreet,
      fullAddress: composeStructuredAddress(rawHouse, rawStreet, rawAddr)
    };
  }

  const source = rawStreet || rawAddr;
  let parsedHouse = rawHouse;
  let parsedStreet = rawStreet || rawAddr;

  if (source && !parsedHouse) {
    const m = source.match(
      /^(?:(?:no\.?|number|plot|house|flat|blk|block)\s*)?(\d+[a-zA-Z]?(?:\/\d+)?(?:-\d+)?)\s*[, ]\s*(.+)$/i
    );
    if (m) {
      const prefixMatch = source.match(/^(no\.?|number|plot|house|flat|blk|block)\s+/i);
      parsedHouse = prefixMatch ? `${prefixMatch[1].trim()} ${m[1].trim()}` : m[1].trim();
      parsedStreet = m[2].trim();
    } else {
      const prefixOnly = source.match(/^((?:plot|house|blk|block)\s+[a-zA-Z0-9-]+)\s*[, ]\s*(.+)$/i);
      if (prefixOnly) {
        parsedHouse = prefixOnly[1].trim();
        parsedStreet = prefixOnly[2].trim();
      }
    }
  }

  return {
    houseNumber: parsedHouse,
    streetName: parsedStreet,
    fullAddress: composeStructuredAddress(parsedHouse, parsedStreet, rawAddr)
  };
}

function createMatchResult(
  zone: BeninZone,
  confidence: 'high' | 'medium' | 'fallback',
  matchedOn: string
): ZoneMatchResult {
  return {
    zone,
    confidence,
    matchedOn,
    zoneId: zone.id,
    zoneName: zone.name,
    corridor: zone.corridor,
    zoneTier: zone.zone_tier,
    lat: zone.lat,
    lng: zone.lng
  };
}

const LANDMARK_KEYWORD_RULES: Array<{
  keywords: string[];
  zoneId: string;
}> = [
  {
    keywords: ['uniben', 'main gate', 'ekosodin', 'ubth', 'university of benin', 'u.b.t.h', 'hall 2', 'hall 3', 'hall 4', 'jof biometric', 'keystone uniben', 'ugbowo'],
    zoneId: 'ugbowo_uniben_main_gate'
  },
  {
    keywords: ['bdpa', 'b.d.p.a', 'technical road', 'technical college', 'federal high court ugbowo', 'osasogie', 'faculty of pharmacy'],
    zoneId: 'ugbowo_bdpa'
  },
  {
    keywords: ['uselu', 'edaiken', 'uselu market', 'uselu shell', 'new lagos road', 'textile mill road', '5 junction', 'five junction', 'urubi'],
    zoneId: 'ugbowo_south_uselu'
  },
  {
    keywords: ['ihama', 'precious palm royal', 'government house', 'reservation area', 'ugbor', 'etete', 'benin club', 'gra'],
    zoneId: 'gra_ihama_core'
  },
  {
    keywords: ['boundary road', 'boundary rd', 'commercial avenue', 'commercial ave', 'house of assembly', 'golf course road'],
    zoneId: 'gra_boundary_rd'
  },
  {
    keywords: ['benin airport', 'airport terminal', 'airport road', 'airport rd', 'ogba zoo', 'akenzua', 'ezoti'],
    zoneId: 'airport_rd_central'
  },
  {
    keywords: ['irhirhi', 'winners chapel', 'paulson', 'faith way', 'winners central', 'irhirhi junction'],
    zoneId: 'airport_rd_irhirhi'
  },
  {
    keywords: ['ring road', 'kings square', "king's square", 'oba palace', "oba's palace", 'national museum', 'mission road', 'mission rd', 'sakponba road junction', 'akpakpava', 'forestry'],
    zoneId: 'ring_road_kings_square'
  },
  {
    keywords: ['country home', 'country home hotel', 'limit junction', 'limit road', 'st. saviour', 'saint saviour', 'st saviour', 'agip junction'],
    zoneId: 'sapele_rd_country_home'
  },
  {
    keywords: ['adesuwa', 'dumez', 'high court sapele', 'sapele road flyover', 'sapele rd flyover', 'sapele road', 'sapele rd', 'palm house'],
    zoneId: 'sapele_rd_adesuwa'
  },
  {
    keywords: ['egor market', 'egor secretariat', 'old tipper garage', 'tipper garage', 'egor'],
    zoneId: 'siluko_egor_market'
  },
  {
    keywords: ['uwelu', 'spare parts', 'uwelu motor park', 'uwelu spare parts', 'spare parts market'],
    zoneId: 'siluko_uwelu'
  },
  {
    keywords: ['teachers house', "teachers' house", 'ogida', 'ogida police barracks', 'ogida barracks', 'textile mill junction'],
    zoneId: 'siluko_ogida'
  },
  {
    keywords: ['egbaen', 'egbaen market', 'upper siluko junction', 'upper siluko', 'egbaen community'],
    zoneId: 'egbaen_market_core'
  },
  {
    keywords: ['iguedayi', 'new siluko extension', 'iguedayi primary school', 'iguedayi market'],
    zoneId: 'egbaen_north_iguedayi'
  }
];

function hasWordBoundaryMatch(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i');
  return regex.test(text);
}

export function matchBeninZoneByLandmark(input: LandmarkMatcherInput): ZoneMatchResult | null {
  const combinedText = [
    input.landmark || '',
    input.streetName || '',
    input.address || '',
    input.institution || '',
    input.school || ''
  ]
    .join(' ')
    .toLowerCase()
    .trim();

  const cityClean = String(input.city || '').toLowerCase().trim();
  const stateClean = String(input.state || '').toLowerCase().trim();
  const fullGeoText = `${combinedText} ${cityClean}`.trim();

  // Never force an explicit non-Edo state (e.g. Lagos, Abuja, Rivers) into Benin zones
  if (stateClean && !stateClean.includes('edo') && !cityClean.includes('benin')) {
    return null;
  }

  if (!combinedText) {
    if (/benin/i.test(cityClean)) {
      const defaultZone = getZoneById('ring_road_kings_square') || getAllBeninZones()[0];
      return defaultZone ? createMatchResult(defaultZone, 'fallback', 'Benin City Central Default') : null;
    }
    return null;
  }

  // 1. Direct Rule Matching with strict word-boundary checks
  for (const rule of LANDMARK_KEYWORD_RULES) {
    for (const kw of rule.keywords) {
      if (hasWordBoundaryMatch(fullGeoText, kw)) {
        const found = getZoneById(rule.zoneId);
        if (found) {
          return createMatchResult(found, 'high', kw);
        }
      }
    }
  }

  // 2. Scan every Benin zone's official landmarks list
  const allZones = getAllBeninZones();
  for (const zone of allZones) {
    for (const lm of zone.landmarks) {
      const lmClean = lm.toLowerCase();
      if (hasWordBoundaryMatch(fullGeoText, lmClean)) {
        return createMatchResult(zone, 'high', lm);
      }
      const words = lmClean.split(/\s+/).filter((w) => w.length > 4);
      for (const w of words) {
        if (hasWordBoundaryMatch(fullGeoText, w)) {
          return createMatchResult(zone, 'medium', w);
        }
      }
    }

    const zoneNameClean = zone.name.toLowerCase();
    if (hasWordBoundaryMatch(fullGeoText, zoneNameClean)) {
      return createMatchResult(zone, 'high', zone.name);
    }
  }

  // 3. Explicit Benin City fallback (but NOT out-of-Benin Edo towns like Ekpoma/Auchi)
  const nonBeninEdoTown = /\b(ekpoma|auchi|uromi|irrua|okada|abudu|ehor|igarra|fugar|sabongidda)\b/i.test(
    fullGeoText
  );
  const isBeninCity =
    !nonBeninEdoTown &&
    (/benin/i.test(cityClean) ||
      hasWordBoundaryMatch(combinedText, 'benin') ||
      stateClean === 'edo');

  if (isBeninCity && (/benin/i.test(cityClean) || hasWordBoundaryMatch(combinedText, 'benin'))) {
    const fallback = getZoneById('ring_road_kings_square') || getZoneById('ugbowo_uniben_main_gate') || allZones[0];
    if (fallback) {
      return createMatchResult(fallback, 'fallback', 'Benin City Default');
    }
  }

  return null;
}

export const NIGERIAN_STATE_COORDS: Record<string, { state: string; capital: string; lat: number; lng: number }> = {
  abia: { state: 'Abia', capital: 'Umuahia', lat: 5.5249, lng: 7.4946 },
  adamawa: { state: 'Adamawa', capital: 'Yola', lat: 9.2035, lng: 12.4954 },
  'akwa ibom': { state: 'Akwa Ibom', capital: 'Uyo', lat: 5.0377, lng: 7.9128 },
  anambra: { state: 'Anambra', capital: 'Awka', lat: 6.2105, lng: 7.0741 },
  bauchi: { state: 'Bauchi', capital: 'Bauchi', lat: 10.3158, lng: 9.8442 },
  bayelsa: { state: 'Bayelsa', capital: 'Yenagoa', lat: 4.9267, lng: 6.2676 },
  benue: { state: 'Benue', capital: 'Makurdi', lat: 7.7322, lng: 8.5391 },
  borno: { state: 'Borno', capital: 'Maiduguri', lat: 11.8311, lng: 13.151 },
  'cross river': { state: 'Cross River', capital: 'Calabar', lat: 4.9757, lng: 8.3417 },
  delta: { state: 'Delta', capital: 'Asaba', lat: 6.1982, lng: 6.7318 },
  ebonyi: { state: 'Ebonyi', capital: 'Abakaliki', lat: 6.3249, lng: 8.1137 },
  edo: { state: 'Edo', capital: 'Benin City', lat: 6.335, lng: 5.6037 },
  ekiti: { state: 'Ekiti', capital: 'Ado-Ekiti', lat: 7.6211, lng: 5.2215 },
  enugu: { state: 'Enugu', capital: 'Enugu', lat: 6.4584, lng: 7.5464 },
  fct: { state: 'Abuja (FCT)', capital: 'Abuja', lat: 9.0765, lng: 7.3986 },
  abuja: { state: 'Abuja (FCT)', capital: 'Abuja', lat: 9.0765, lng: 7.3986 },
  gombe: { state: 'Gombe', capital: 'Gombe', lat: 10.2897, lng: 11.1711 },
  imo: { state: 'Imo', capital: 'Owerri', lat: 5.484, lng: 7.0351 },
  jigawa: { state: 'Jigawa', capital: 'Dutse', lat: 11.7562, lng: 9.3389 },
  kaduna: { state: 'Kaduna', capital: 'Kaduna', lat: 10.5105, lng: 7.4165 },
  kano: { state: 'Kano', capital: 'Kano', lat: 12.0022, lng: 8.592 },
  katsina: { state: 'Katsina', capital: 'Katsina', lat: 12.9894, lng: 7.6006 },
  kebbi: { state: 'Kebbi', capital: 'Birnin Kebbi', lat: 12.4539, lng: 4.1975 },
  kogi: { state: 'Kogi', capital: 'Lokoja', lat: 7.8023, lng: 6.7333 },
  kwara: { state: 'Kwara', capital: 'Ilorin', lat: 8.4966, lng: 4.5421 },
  lagos: { state: 'Lagos', capital: 'Ikeja', lat: 6.5244, lng: 3.3792 },
  nasarawa: { state: 'Nasarawa', capital: 'Lafia', lat: 8.4939, lng: 8.5153 },
  niger: { state: 'Niger', capital: 'Minna', lat: 9.5836, lng: 6.5463 },
  ogun: { state: 'Ogun', capital: 'Abeokuta', lat: 7.1475, lng: 3.3619 },
  ondo: { state: 'Ondo', capital: 'Akure', lat: 7.2571, lng: 5.2058 },
  osun: { state: 'Osun', capital: 'Osogbo', lat: 7.7827, lng: 4.5418 },
  oyo: { state: 'Oyo', capital: 'Ibadan', lat: 7.3775, lng: 3.947 },
  plateau: { state: 'Plateau', capital: 'Jos', lat: 9.8965, lng: 8.8583 },
  rivers: { state: 'Rivers', capital: 'Port Harcourt', lat: 4.8156, lng: 7.0498 },
  sokoto: { state: 'Sokoto', capital: 'Sokoto', lat: 13.0059, lng: 5.2476 },
  taraba: { state: 'Taraba', capital: 'Jalingo', lat: 8.8937, lng: 11.3596 },
  yobe: { state: 'Yobe', capital: 'Damaturu', lat: 11.747, lng: 11.9608 },
  zamfara: { state: 'Zamfara', capital: 'Gusau', lat: 12.1628, lng: 6.6745 }
};

const CITY_COORDS_AND_TIER: Array<{
  keywords: string[];
  state: string;
  city: string;
  zoneTier: ZoneTier;
  lat: number;
  lng: number;
}> = [
  // Lagos Metro & Outskirts
  { keywords: ['victoria island', 'vi ', 'ikoyi', 'lekki phase 1', 'banana island', 'oniru'], state: 'Lagos', city: 'Lekki / Victoria Island', zoneTier: 'STANDARD_URBAN', lat: 6.4281, lng: 3.4219 },
  { keywords: ['ikeja', 'gra ikeja', 'allen avenue', 'oregun', 'alausa'], state: 'Lagos', city: 'Ikeja', zoneTier: 'STANDARD_URBAN', lat: 6.6018, lng: 3.3515 },
  { keywords: ['surulere', 'yaba', 'gbagada', 'magodo', 'omole', 'festac', 'amuwo', 'ogba'], state: 'Lagos', city: 'Lagos Mainland', zoneTier: 'STANDARD_URBAN', lat: 6.5095, lng: 3.3711 },
  { keywords: ['ajah', 'sangotedo', 'ibeju', 'badagry', 'epe', 'ikorodu', 'alimosho', 'igando', 'ipaja', 'agege', 'mushin', 'ojodu'], state: 'Lagos', city: 'Lagos Community Axis', zoneTier: 'COMMUNITY_ZONE', lat: 6.6194, lng: 3.5105 },
  // Abuja FCT
  { keywords: ['maitama', 'wuse', 'asokoro', 'garki', 'gwarinpa', 'jabi', 'utako', 'central area'], state: 'Abuja (FCT)', city: 'Abuja Central', zoneTier: 'STANDARD_URBAN', lat: 9.0765, lng: 7.425 },
  { keywords: ['kubwa', 'lugbe', 'karu', 'nyanya', 'kuje', 'gwagwalada', 'bwari', 'dutse alhaji', 'mpape', 'mararaba'], state: 'Abuja (FCT)', city: 'Abuja Satellite Community', zoneTier: 'COMMUNITY_ZONE', lat: 9.1538, lng: 7.322 },
  // Rivers / Port Harcourt
  { keywords: ['new gra', 'gra port harcourt', 'old gra', 'd-line', 'peter odili', 'trans amadi'], state: 'Rivers', city: 'Port Harcourt GRA', zoneTier: 'STANDARD_URBAN', lat: 4.8242, lng: 7.0138 },
  { keywords: ['choba', 'alakahia', 'ruomokoro', 'eleme', 'oyigbo', 'obio', 'ikwerre', 'bonny', 'ahoada', 'omoku'], state: 'Rivers', city: 'Rivers Developing Community', zoneTier: 'COMMUNITY_ZONE', lat: 4.892, lng: 6.915 },
  // Oyo / Ibadan
  { keywords: ['bodija', 'jericho', 'iyaganku', 'akobo', 'ring road ibadan', 'oluyole'], state: 'Oyo', city: 'Ibadan Urban', zoneTier: 'STANDARD_URBAN', lat: 7.421, lng: 3.908 },
  { keywords: ['moniya', 'ogbomoso', 'oyo town', 'iseyin', 'saki', 'egbeda', 'ona ara', 'akinyele', 'apata'], state: 'Oyo', city: 'Oyo Community Axis', zoneTier: 'COMMUNITY_ZONE', lat: 7.479, lng: 3.913 },
  // Non-Benin Edo Towns
  { keywords: ['ekpoma', 'ambrose alli', 'aau'], state: 'Edo', city: 'Ekpoma', zoneTier: 'COMMUNITY_ZONE', lat: 6.743, lng: 6.1403 },
  { keywords: ['auchi', 'auchi poly'], state: 'Edo', city: 'Auchi', zoneTier: 'COMMUNITY_ZONE', lat: 7.0676, lng: 6.2636 },
  { keywords: ['uromi', 'irrua', 'okada', 'igbinedion', 'abudu', 'ehor', 'ologbo'], state: 'Edo', city: 'Edo Community Town', zoneTier: 'COMMUNITY_ZONE', lat: 6.701, lng: 6.329 },
  // Delta
  { keywords: ['asaba', 'okpanam', 'warri gra', 'effurun gra'], state: 'Delta', city: 'Asaba / Warri Urban', zoneTier: 'STANDARD_URBAN', lat: 6.1982, lng: 6.7318 },
  { keywords: ['ughelli', 'sapele', 'abraka', 'ozoro', 'agbor', 'ole', 'kwale', 'okuokoko'], state: 'Delta', city: 'Delta Community Axis', zoneTier: 'COMMUNITY_ZONE', lat: 5.5002, lng: 5.9938 },
  // Enugu / Anambra / Imo
  { keywords: ['independence layout', 'new haven', 'gra enugu', 'trans ekulu'], state: 'Enugu', city: 'Enugu Urban', zoneTier: 'STANDARD_URBAN', lat: 6.4402, lng: 7.52 },
  { keywords: ['nsukka', 'agbani', 'awgu', 'udi', 'oji river'], state: 'Enugu', city: 'Nsukka / Enugu Community', zoneTier: 'COMMUNITY_ZONE', lat: 6.8578, lng: 7.3958 },
  { keywords: ['awka', 'onitsha', 'nnewi'], state: 'Anambra', city: 'Anambra Urban', zoneTier: 'STANDARD_URBAN', lat: 6.2105, lng: 7.0741 },
  { keywords: ['owerri', 'new owerri', 'orlu', 'okigwe'], state: 'Imo', city: 'Owerri', zoneTier: 'STANDARD_URBAN', lat: 5.484, lng: 7.0351 },
  // Ogun / Kano / Kaduna / Plateau / Kwara
  { keywords: ['abeokuta', 'sagamu', 'ota', 'sango ota', 'mowe', 'ibafo', 'redeemer'], state: 'Ogun', city: 'Ogun Community / Metro', zoneTier: 'COMMUNITY_ZONE', lat: 6.817, lng: 3.438 },
  { keywords: ['nassarawa gra', 'bompai', 'sabon gari kano', 'kano'], state: 'Kano', city: 'Kano Metro', zoneTier: 'STANDARD_URBAN', lat: 12.0022, lng: 8.592 },
  { keywords: ['barnawa', 'malali', 'ungwan rimi', 'kaduna'], state: 'Kaduna', city: 'Kaduna Metro', zoneTier: 'STANDARD_URBAN', lat: 10.5105, lng: 7.4165 }
];

const DEVELOPING_COMMUNITY_HINTS = [
  'village', 'community', 'camp', 'farm', 'settlement', 'outskirt', 'extension', 'phase 2', 'phase 3',
  'junction', 'market', 'motor park', 'barracks', 'rural', 'township', 'lga', 'ekpoma', 'auchi',
  'uromi', 'okada', 'ologbo', 'abudu', 'nsukka', 'ughelli', 'abraka', 'mowe', 'ibafo', 'ikorodu',
  'badagry', 'epe', 'kubwa', 'lugbe', 'gwagwalada', 'karu', 'nyanya', 'kuje', 'choba', 'oyigbo',
  'egbaen', 'iguedayi', 'siluko', 'ugbowo', 'ekosodin', 'bdpa', 'uselu', 'egor', 'uwelu', 'ogida'
];

const URBAN_DISTRICT_HINTS = [
  'gra', 'g.r.a', 'government house', 'victoria island', 'ikoyi', 'lekki phase 1', 'maitama',
  'asokoro', 'wuse', 'ikeja', 'bodija', 'independence layout', 'ihama', 'boundary road',
  'airport road', 'ring road', 'adesuwa', 'country home', 'central business district', 'cbd'
];

function slugifyZonePart(val: string): string {
  return String(val || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32) || 'central';
}

function resolveStateRecord(stateRaw?: string, cityRaw?: string, fullText?: string) {
  const sClean = String(stateRaw || '').toLowerCase().trim();
  const cClean = String(cityRaw || '').toLowerCase().trim();
  const combined = `${sClean} ${cClean} ${fullText || ''}`.toLowerCase();

  for (const [key, info] of Object.entries(NIGERIAN_STATE_COORDS)) {
    if (sClean && (sClean === key || sClean.includes(key) || info.state.toLowerCase() === sClean)) {
      return info;
    }
  }
  for (const [key, info] of Object.entries(NIGERIAN_STATE_COORDS)) {
    if (hasWordBoundaryMatch(combined, key) || hasWordBoundaryMatch(combined, info.capital.toLowerCase())) {
      return info;
    }
  }
  return NIGERIAN_STATE_COORDS.edo;
}

/**
 * Unified nationwide location classifier covering Benin City's 15 micro-zones AND
 * automatic URBAN vs COMMUNITY_ZONE tiering across all 36 Nigerian states + FCT.
 */
export function classifyNigerianZoneAndTier(input: LandmarkMatcherInput): ClassifiedLocationResult {
  const normalizedIncomingZone = normalizeZoneId(input.zoneId);
  const stateClean = String(input.state || '').trim();
  const cityClean = String(input.city || '').trim();
  const combinedText = [
    input.houseNumber || '',
    input.streetName || '',
    input.address || '',
    input.landmark || '',
    cityClean,
    stateClean,
    input.institution || '',
    input.school || ''
  ]
    .join(' ')
    .toLowerCase()
    .trim();

  // 1. Respect valid Benin micro-zone if explicit and not contradicted by an out-of-state location
  const isOutOfEdoState =
    Boolean(stateClean) && !/edo/i.test(stateClean) && !/benin/i.test(cityClean);

  if (normalizedIncomingZone && !isOutOfEdoState) {
    const existingBenin = getZoneById(normalizedIncomingZone);
    if (existingBenin) {
      return {
        zoneId: existingBenin.id,
        zoneName: existingBenin.name,
        corridor: existingBenin.corridor,
        zoneTier: existingBenin.zone_tier,
        city: cityClean || 'Benin City',
        state: stateClean || 'Edo',
        lat: typeof input.lat === 'number' ? input.lat : existingBenin.lat,
        lng: typeof input.lng === 'number' ? input.lng : existingBenin.lng,
        isBeninMicroZone: true,
        confidence: 'high',
        matchedOn: 'Canonical Benin Micro-Zone'
      };
    }
  }

  // 2. Benin City micro-zone landmark/street detection
  if (!isOutOfEdoState) {
    const beninMatch = matchBeninZoneByLandmark(input);
    if (beninMatch) {
      return {
        zoneId: beninMatch.zone.id,
        zoneName: beninMatch.zone.name,
        corridor: beninMatch.zone.corridor,
        zoneTier: beninMatch.zone.zone_tier,
        city: cityClean || 'Benin City',
        state: stateClean || 'Edo',
        lat: beninMatch.lat,
        lng: beninMatch.lng,
        isBeninMicroZone: true,
        confidence: beninMatch.confidence,
        matchedOn: beninMatch.matchedOn
      };
    }
  }

  // 3. Nationwide city/district/tier classification (36 states + FCT)
  for (const entry of CITY_COORDS_AND_TIER) {
    for (const kw of entry.keywords) {
      if (hasWordBoundaryMatch(combinedText, kw)) {
        const isCommunity =
          entry.zoneTier === 'COMMUNITY_ZONE' ||
          DEVELOPING_COMMUNITY_HINTS.some((hint) => hasWordBoundaryMatch(combinedText, hint));
        const resolvedTier: ZoneTier =
          URBAN_DISTRICT_HINTS.some((hint) => hasWordBoundaryMatch(combinedText, hint))
            ? 'STANDARD_URBAN'
            : isCommunity
              ? 'COMMUNITY_ZONE'
              : entry.zoneTier;
        const resolvedCity = cityClean || entry.city;
        return {
          zoneId: `ng_${slugifyZonePart(entry.state)}_${slugifyZonePart(resolvedCity)}_${resolvedTier === 'COMMUNITY_ZONE' ? 'community' : 'urban'}`,
          zoneName: `${resolvedCity}, ${entry.state}`,
          corridor:
            resolvedTier === 'COMMUNITY_ZONE'
              ? `${entry.state} Developing Community Axis`
              : `${entry.state} Urban Metro`,
          zoneTier: resolvedTier,
          city: resolvedCity,
          state: stateClean || entry.state,
          lat: typeof input.lat === 'number' ? input.lat : entry.lat,
          lng: typeof input.lng === 'number' ? input.lng : entry.lng,
          isBeninMicroZone: false,
          confidence: 'high',
          matchedOn: kw
        };
      }
    }
  }

  // 4. State-level fallback (never collapses Lagos/Abuja/Rivers into Benin!)
  const stateInfo = resolveStateRecord(stateClean, cityClean, combinedText);
  const resolvedCity = cityClean || stateInfo.capital;
  const hasUrbanHint =
    URBAN_DISTRICT_HINTS.some((h) => hasWordBoundaryMatch(combinedText, h)) ||
    hasWordBoundaryMatch(combinedText, stateInfo.capital.toLowerCase());
  const hasCommunityHint = DEVELOPING_COMMUNITY_HINTS.some((h) =>
    hasWordBoundaryMatch(combinedText, h)
  );

  // If user is in Edo/Benin without an exact landmark matched earlier, default to Benin Ring Road if Benin, else Community Zone if outside capital
  if (stateInfo.state === 'Edo' && /benin/i.test(resolvedCity)) {
    const beninDefault = getZoneById('ring_road_kings_square') || getAllBeninZones()[0];
    if (beninDefault) {
      return {
        zoneId: beninDefault.id,
        zoneName: beninDefault.name,
        corridor: beninDefault.corridor,
        zoneTier: beninDefault.zone_tier,
        city: 'Benin City',
        state: 'Edo',
        lat: beninDefault.lat,
        lng: beninDefault.lng,
        isBeninMicroZone: true,
        confidence: 'fallback',
        matchedOn: 'Benin City Default'
      };
    }
  }

  const tier: ZoneTier = hasCommunityHint && !hasUrbanHint
    ? 'COMMUNITY_ZONE'
    : hasUrbanHint
      ? 'STANDARD_URBAN'
      : 'COMMUNITY_ZONE';

  return {
    zoneId: `ng_${slugifyZonePart(stateInfo.state)}_${slugifyZonePart(resolvedCity)}_${tier === 'COMMUNITY_ZONE' ? 'community' : 'urban'}`,
    zoneName: `${resolvedCity}, ${stateInfo.state}`,
    corridor:
      tier === 'COMMUNITY_ZONE'
        ? `${stateInfo.state} Developing Community Axis`
        : `${stateInfo.state} Urban Metro`,
    zoneTier: tier,
    city: resolvedCity,
    state: stateInfo.state,
    lat: typeof input.lat === 'number' ? input.lat : stateInfo.lat,
    lng: typeof input.lng === 'number' ? input.lng : stateInfo.lng,
    isBeninMicroZone: false,
    confidence: 'fallback',
    matchedOn: `${stateInfo.state} Regional Classifier`
  };
}

/**
 * Ensures an existing or incoming tutor record has structured address fields, normalized zoneId,
 * urban vs developing community zoneTier, and realistic lat/lng.
 */
export function assignTutorAppropriateZone<T extends Record<string, any>>(tutorData: T | undefined): T {
  if (!tutorData || typeof tutorData !== 'object') {
    return tutorData as unknown as T;
  }

  const split = splitStructuredAddress(
    tutorData.address,
    tutorData.houseNumber,
    tutorData.streetName
  );
  const classified = classifyNigerianZoneAndTier({
    houseNumber: split.houseNumber,
    streetName: split.streetName,
    address: split.fullAddress,
    landmark: tutorData.landmark,
    institution: tutorData.institution,
    city: tutorData.city || (tutorData.state && !/edo/i.test(tutorData.state) ? '' : 'Benin City'),
    state: tutorData.state || 'Edo',
    zoneId: tutorData.zoneId,
    lat: tutorData.lat,
    lng: tutorData.lng
  });

  const beninZone = classified.isBeninMicroZone ? getZoneById(classified.zoneId) : undefined;
  const fallbackLandmark =
    beninZone?.landmarks?.[0] || `${classified.city} Central Junction`;

  return {
    ...tutorData,
    city: String(tutorData.city || classified.city).trim(),
    state: String(tutorData.state || classified.state).trim(),
    houseNumber: split.houseNumber || tutorData.houseNumber || '',
    streetName: split.streetName || tutorData.streetName || '',
    address:
      split.fullAddress ||
      tutorData.address ||
      (classified.isBeninMicroZone ? `${classified.zoneName}, Benin City` : classified.zoneName),
    landmark: String(tutorData.landmark || fallbackLandmark).trim(),
    zoneId: classified.zoneId,
    zoneName: classified.zoneName,
    corridor: classified.corridor,
    zoneTier: classified.zoneTier,
    lat: typeof tutorData.lat === 'number' && Number.isFinite(tutorData.lat) ? tutorData.lat : classified.lat,
    lng: typeof tutorData.lng === 'number' && Number.isFinite(tutorData.lng) ? tutorData.lng : classified.lng,
    locationSource: tutorData.locationSource || 'auto_allocated'
  };
}

/**
 * Automatic backfill for existing ("old") and new Students, Parents, Tutors, and KG/Primary children
 * so everyone has a classified zoneId, zoneTier (COMMUNITY_ZONE vs STANDARD_URBAN), and structured address.
 */
export function autoAllocateUserLocation<T extends Record<string, any>>(
  user: T
): { user: T; changed: boolean } {
  if (!user || typeof user !== 'object') {
    return { user, changed: false };
  }

  let changed = false;
  const next: Record<string, any> = { ...user };

  if (user.role === 'tutor') {
    const currentTd = (user.tutorData && typeof user.tutorData === 'object' ? user.tutorData : {}) as Record<string, any>;
    const normalized = assignTutorAppropriateZone(currentTd);
    if (
      normalized.zoneId !== currentTd.zoneId ||
      normalized.zoneTier !== currentTd.zoneTier ||
      normalized.zoneName !== currentTd.zoneName ||
      normalized.corridor !== currentTd.corridor ||
      normalized.houseNumber !== currentTd.houseNumber ||
      normalized.streetName !== currentTd.streetName ||
      typeof currentTd.lat !== 'number' ||
      typeof currentTd.lng !== 'number'
    ) {
      next.tutorData = normalized;
      changed = true;
    }
  } else if (user.role === 'student' && user.studentData && typeof user.studentData === 'object') {
    const sd = user.studentData as Record<string, any>;
    const split = splitStructuredAddress(sd.address, sd.houseNumber, sd.streetName);
    const needsBackfill =
      !sd.zoneId ||
      !sd.zoneTier ||
      normalizeZoneId(sd.zoneId) !== sd.zoneId ||
      typeof sd.lat !== 'number' ||
      typeof sd.lng !== 'number' ||
      (split.fullAddress && (!sd.houseNumber || !sd.streetName));

    if (needsBackfill) {
      const classified = classifyNigerianZoneAndTier({
        houseNumber: split.houseNumber,
        streetName: split.streetName,
        address: split.fullAddress,
        landmark: sd.landmark,
        school: sd.school,
        city: sd.city,
        state: sd.state,
        zoneId: sd.zoneId,
        lat: sd.lat,
        lng: sd.lng
      });
      next.studentData = {
        ...sd,
        houseNumber: split.houseNumber || sd.houseNumber || '',
        streetName: split.streetName || sd.streetName || '',
        address: split.fullAddress || sd.address || '',
        city: sd.city || classified.city,
        state: sd.state || classified.state,
        zoneId: classified.zoneId,
        zoneName: classified.zoneName,
        corridor: classified.corridor,
        zoneTier: classified.zoneTier,
        lat: typeof sd.lat === 'number' ? sd.lat : classified.lat,
        lng: typeof sd.lng === 'number' ? sd.lng : classified.lng,
        locationSource: sd.locationSource || 'auto_allocated'
      };
      changed = true;
    }
  } else if (user.role === 'parent' && user.parentData && typeof user.parentData === 'object') {
    const pd = user.parentData as Record<string, any>;
    const split = splitStructuredAddress(
      pd.address?.street || (typeof pd.address === 'string' ? pd.address : ''),
      pd.houseNumber || pd.address?.houseNumber,
      pd.streetName || pd.address?.streetName
    );
    const needsBackfill =
      !pd.zoneId ||
      !pd.zoneTier ||
      normalizeZoneId(pd.zoneId) !== pd.zoneId ||
      typeof pd.lat !== 'number' ||
      typeof pd.lng !== 'number' ||
      (split.fullAddress && (!pd.houseNumber || !pd.streetName));

    let nextChildren = pd.kgPrimaryChildren;
    let childrenChanged = false;
    const classified = classifyNigerianZoneAndTier({
      houseNumber: split.houseNumber,
      streetName: split.streetName,
      address: split.fullAddress,
      landmark: pd.landmark || pd.address?.landmark,
      city: pd.cityOrLga || pd.address?.city || pd.address?.lga,
      state: pd.stateOfResidence || pd.address?.state,
      zoneId: pd.zoneId || pd.address?.zoneId,
      lat: pd.lat ?? pd.address?.lat,
      lng: pd.lng ?? pd.address?.lng
    });

    if (Array.isArray(pd.kgPrimaryChildren)) {
      nextChildren = pd.kgPrimaryChildren.map((child: any) => {
        if (!child || typeof child !== 'object') return child;
        const normChildZone = normalizeZoneId(child.zoneId);
        if (!child.zoneId || !child.zoneTier || normChildZone !== child.zoneId) {
          childrenChanged = true;
          const childClassified = child.school
            ? classifyNigerianZoneAndTier({
                school: child.school,
                city: child.city || classified.city,
                state: child.state || classified.state,
                zoneId: normChildZone || classified.zoneId
              })
            : classified;
          return {
            ...child,
            zoneId: childClassified.zoneId,
            zoneTier: childClassified.zoneTier,
            zoneName: childClassified.zoneName,
            corridor: childClassified.corridor,
            city: child.city || childClassified.city,
            state: child.state || childClassified.state
          };
        }
        return child;
      });
    }

    if (needsBackfill || childrenChanged) {
      next.parentData = {
        ...pd,
        houseNumber: split.houseNumber || pd.houseNumber || '',
        streetName: split.streetName || pd.streetName || '',
        landmark: pd.landmark || pd.address?.landmark || '',
        cityOrLga: pd.cityOrLga || classified.city,
        stateOfResidence: pd.stateOfResidence || classified.state,
        zoneId: classified.zoneId,
        zoneName: classified.zoneName,
        corridor: classified.corridor,
        zoneTier: classified.zoneTier,
        lat: typeof pd.lat === 'number' ? pd.lat : classified.lat,
        lng: typeof pd.lng === 'number' ? pd.lng : classified.lng,
        locationSource: pd.locationSource || 'auto_allocated',
        ...(Array.isArray(nextChildren) ? { kgPrimaryChildren: nextChildren } : {})
      };
      changed = true;
    }
  }

  return { user: (changed ? next : user) as T, changed };
}

export interface LearnerLocationSignal {
  zoneId?: string;
  corridor?: string;
  zoneTier?: ZoneTier;
  city?: string;
  state?: string;
  lat?: number;
  lng?: number;
}

export interface RankedTutorMatchMeta {
  distanceKm: number | null;
  sameZone: boolean;
  sameCorridor: boolean;
  sameTier: boolean;
  sameState: boolean;
  subjectMatch: boolean;
  matchLabel: string;
  matchScore: number;
}

export type RankedTutorResult<T> = T & {
  _locationMatch: RankedTutorMatchMeta;
};

/**
 * Ranks public tutor listings strictly by learner micro-zone, corridor,
 * developing/urban tier, road distance (km), subject relevance, NIN vetting, and rating.
 * Never exposes or inspects private houseNumber/streetName/address fields.
 */
export function rankTutorsForLearnerLocation<
  T extends {
    id: string;
    subjects?: string[];
    zoneId?: string;
    corridor?: string;
    zoneTier?: ZoneTier;
    state?: string;
    location?: string;
    lat?: number;
    lng?: number;
    isNinVerified?: boolean;
    rating?: number;
  }
>(
  tutors: T[],
  learnerLoc?: LearnerLocationSignal | null,
  preferredSubjects?: string[]
): Array<RankedTutorResult<T>> {
  const learnerZoneId = normalizeZoneId(learnerLoc?.zoneId);
  const learnerBeninZone = learnerZoneId ? getZoneById(learnerZoneId) : undefined;
  const learnerCorridor = String(learnerLoc?.corridor || learnerBeninZone?.corridor || '')
    .trim()
    .toLowerCase();
  const learnerTier = learnerLoc?.zoneTier || learnerBeninZone?.zone_tier;
  const learnerState = String(learnerLoc?.state || '').trim().toLowerCase();
  const learnerLat =
    typeof learnerLoc?.lat === 'number' && Number.isFinite(learnerLoc.lat)
      ? learnerLoc.lat
      : learnerBeninZone?.lat;
  const learnerLng =
    typeof learnerLoc?.lng === 'number' && Number.isFinite(learnerLoc.lng)
      ? learnerLoc.lng
      : learnerBeninZone?.lng;

  const normalizedWantedSubjects = (preferredSubjects || [])
    .map((s) => String(s || '').trim().toLowerCase())
    .filter((s) => s && s !== 'all');

  const ranked = tutors.map((tutor) => {
    const tutorZoneId = normalizeZoneId(tutor.zoneId);
    const tutorBeninZone = tutorZoneId ? getZoneById(tutorZoneId) : undefined;
    const tutorCorridor = String(tutor.corridor || tutorBeninZone?.corridor || '')
      .trim()
      .toLowerCase();
    const tutorTier = tutor.zoneTier || tutorBeninZone?.zone_tier;
    const tutorState = String(tutor.state || '').trim().toLowerCase();

    const tutorLat =
      typeof tutor.lat === 'number' && Number.isFinite(tutor.lat)
        ? tutor.lat
        : tutorBeninZone?.lat;
    const tutorLng =
      typeof tutor.lng === 'number' && Number.isFinite(tutor.lng)
        ? tutor.lng
        : tutorBeninZone?.lng;

    const sameZone = Boolean(learnerZoneId && tutorZoneId && learnerZoneId === tutorZoneId);
    const sameCorridor = Boolean(
      learnerCorridor && tutorCorridor && learnerCorridor === tutorCorridor
    );
    const sameTier = Boolean(learnerTier && tutorTier && learnerTier === tutorTier);
    const sameState = Boolean(
      learnerState &&
        tutorState &&
        (learnerState === tutorState ||
          tutorState.includes(learnerState) ||
          learnerState.includes(tutorState))
    );

    let distanceKm: number | null = null;
    if (
      typeof learnerLat === 'number' &&
      typeof learnerLng === 'number' &&
      typeof tutorLat === 'number' &&
      typeof tutorLng === 'number'
    ) {
      distanceKm = sameZone
        ? 0.0
        : calculateCoordsRoadDistanceKm(learnerLat, learnerLng, tutorLat, tutorLng);
    }

    const tutorSubjectsLower = (tutor.subjects || []).map((s) => String(s || '').toLowerCase());
    const subjectMatch =
      normalizedWantedSubjects.length > 0 &&
      normalizedWantedSubjects.some((wanted) =>
        tutorSubjectsLower.some((ts) => ts.includes(wanted) || wanted.includes(ts))
      );

    let matchScore = 0;
    if (sameZone) matchScore += 1000;
    if (sameCorridor) matchScore += 500;
    if (sameTier) matchScore += 250;
    if (sameState) matchScore += 200;
    if (distanceKm !== null) {
      if (distanceKm <= 25) {
        matchScore += Math.max(0, 200 - distanceKm * 8);
      } else {
        matchScore -= Math.min(200, distanceKm * 0.5);
      }
    }
    if (subjectMatch) matchScore += 150;
    if (tutor.isNinVerified) matchScore += 80;
    matchScore += (typeof tutor.rating === 'number' ? tutor.rating : 5.0) * 15;

    let matchLabel = '';
    if (sameZone) {
      matchLabel = distanceKm !== null ? `Same Zone · ~${distanceKm.toFixed(1)} km` : 'Same Micro-Zone';
    } else if (sameCorridor) {
      matchLabel =
        distanceKm !== null ? `Same Corridor · ~${distanceKm.toFixed(1)} km` : 'Same Corridor';
    } else if (distanceKm !== null) {
      matchLabel = `~${distanceKm.toFixed(1)} km away`;
    } else if (tutorTier === 'COMMUNITY_ZONE') {
      matchLabel = 'Community Zone';
    } else if (tutorTier === 'STANDARD_URBAN') {
      matchLabel = 'Urban Tier';
    }

    return {
      ...tutor,
      _locationMatch: {
        distanceKm,
        sameZone,
        sameCorridor,
        sameTier,
        sameState,
        subjectMatch,
        matchLabel,
        matchScore
      }
    };
  });

  ranked.sort((a, b) => b._locationMatch.matchScore - a._locationMatch.matchScore);
  return ranked;
}


