import beninZonesData from '../config/beninZones.json';
import { BeninZone, getZoneById, getAllBeninZones } from './zonePricing';

interface LandmarkMatcherInput {
  address?: string;
  landmark?: string;
  city?: string;
  state?: string;
  institution?: string;
}

export interface ZoneMatchResult {
  zone: BeninZone;
  confidence: 'high' | 'medium' | 'fallback';
  matchedOn: string;
  zoneId: string;
  zoneName: string;
  corridor: string;
  lat: number;
  lng: number;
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
    lat: zone.lat,
    lng: zone.lng
  };
}

// Synonyms, abbreviations, and common colloquial terms in Benin City
const LANDMARK_KEYWORD_RULES: Array<{
  keywords: string[];
  zoneId: string;
}> = [
  // Ugbowo / UNIBEN Corridor
  {
    keywords: ['uniben', 'main gate', 'ekosodin', 'ubth', 'university of benin', 'u.b.t.h', 'hall 2', 'hall 3', 'hall 4', 'jof biometric', 'keystone uniben'],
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

  // GRA / Airport Road Corridor
  {
    keywords: ['ihama', 'precious palm royal', 'government house', 'reservation area', 'ugbor', 'etete', 'benin club'],
    zoneId: 'gra_ihama_core'
  },
  {
    keywords: ['boundary road', 'boundary rd', 'commercial avenue', 'commercial ave', 'house of assembly', 'reservation', 'golf course road'],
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

  // Ring Road / King's Square Corridor
  {
    keywords: ['ring road', 'kings square', "king's square", 'oba palace', "oba's palace", 'national museum', 'mission road', 'mission rd', 'sakponba road junction', 'akpakpava', 'forestry', 'sylva'],
    zoneId: 'ring_road_kings_square'
  },

  // Sapele Road Corridor
  {
    keywords: ['country home', 'country home hotel', 'limit junction', 'limit road', 'st. saviour', 'saint saviour', 'st saviour', 'agip junction'],
    zoneId: 'sapele_rd_country_home'
  },
  {
    keywords: ['adesuwa', 'dumez', 'high court sapele', 'sapele road flyover', 'sapele rd flyover', 'sapele road', 'sapele rd', 'palm house'],
    zoneId: 'sapele_rd_adesuwa'
  },

  // Siluko / Egor Corridor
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

  // Upper Siluko / Egbaen Corridor
  {
    keywords: ['egbaen', 'egbaen market', 'upper siluko junction', 'upper siluko', 'egbaen community'],
    zoneId: 'egbaen_market_core'
  },
  {
    keywords: ['iguedayi', 'new siluko extension', 'iguedayi primary school', 'iguedayi market'],
    zoneId: 'egbaen_north_iguedayi'
  }
];

export function matchBeninZoneByLandmark(input: LandmarkMatcherInput): ZoneMatchResult | null {
  const combinedText = [
    input.landmark || '',
    input.address || '',
    input.institution || ''
  ]
    .join(' ')
    .toLowerCase()
    .trim();

  if (!combinedText) {
    // If only city is Benin City, fallback to central hub
    if (input.city && /benin/i.test(input.city)) {
      const defaultZone = getZoneById('ring_road_kings_square') || getAllBeninZones()[0];
      return defaultZone ? createMatchResult(defaultZone, 'fallback', 'Benin City Central Default') : null;
    }
    return null;
  }

  // 1. Direct Rule Matching with exact/word-boundary check
  for (const rule of LANDMARK_KEYWORD_RULES) {
    for (const kw of rule.keywords) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`\\b${escaped}\\b`, 'i');
      if (regex.test(combinedText) || combinedText.includes(kw)) {
        const found = getZoneById(rule.zoneId);
        if (found) {
          return createMatchResult(found, 'high', kw);
        }
      }
    }
  }

  // 2. Scan every zone's official landmarks list
  const allZones = getAllBeninZones();
  for (const zone of allZones) {
    for (const lm of zone.landmarks) {
      const lmClean = lm.toLowerCase();
      if (combinedText.includes(lmClean)) {
        return createMatchResult(zone, 'high', lm);
      }
      // Check individual words in multi-word landmarks (length > 4)
      const words = lmClean.split(/\s+/).filter(w => w.length > 4);
      for (const w of words) {
        if (combinedText.includes(w)) {
          return createMatchResult(zone, 'medium', w);
        }
      }
    }

    // Check Zone Name itself
    const zoneNameClean = zone.name.toLowerCase();
    if (combinedText.includes(zoneNameClean)) {
      return createMatchResult(zone, 'high', zone.name);
    }
  }

  // 3. If in Benin City but no landmark matched, fallback to UNIBEN / Ugbowo or Ring Road
  const isBenin = /benin/i.test(input.city || '') || /edo/i.test(input.state || '') || combinedText.includes('benin');
  if (isBenin) {
    const fallback = getZoneById('ugbowo_uniben_main_gate') || getZoneById('ring_road_kings_square') || allZones[0];
    if (fallback) {
      return createMatchResult(fallback, 'fallback', 'Edo State / Benin City Default');
    }
  }

  return null;
}

/**
 * Ensures an existing or incoming tutor record is assigned to the appropriate Benin City micro-zone.
 */
export function assignTutorAppropriateZone<T extends Record<string, any>>(tutorData: T | undefined): T {
  if (!tutorData || typeof tutorData !== 'object') {
    return tutorData as unknown as T;
  }

  // If already assigned to an authentic micro-zone, verify valid zone details
  if (tutorData.zoneId) {
    const existingZone = getZoneById(tutorData.zoneId);
    if (existingZone) {
      return {
        ...tutorData,
        zoneName: tutorData.zoneName || existingZone.name,
        corridor: tutorData.corridor || existingZone.corridor,
        lat: typeof tutorData.lat === 'number' ? tutorData.lat : existingZone.lat,
        lng: typeof tutorData.lng === 'number' ? tutorData.lng : existingZone.lng,
        address: tutorData.address || `${existingZone.name}, Benin City`,
        landmark: tutorData.landmark || existingZone.landmarks[0]
      };
    }
  }

  // Auto-match based on address, landmark, institution, or city
  const matched = matchBeninZoneByLandmark({
    address: tutorData.address,
    landmark: tutorData.landmark,
    institution: tutorData.institution,
    city: tutorData.city || 'Benin City',
    state: tutorData.state || 'Edo'
  });

  if (matched) {
    return {
      ...tutorData,
      zoneId: matched.zone.id,
      zoneName: matched.zone.name,
      corridor: matched.zone.corridor,
      lat: matched.zone.lat,
      lng: matched.zone.lng,
      address: tutorData.address || `${matched.zone.name}, Benin City`,
      landmark: tutorData.landmark || matched.zone.landmarks[0]
    };
  }

  // Default fallback for any Benin City educator
  const defaultZone = getZoneById('ugbowo_uniben_main_gate') || getAllBeninZones()[0];
  if (defaultZone) {
    return {
      ...tutorData,
      zoneId: defaultZone.id,
      zoneName: defaultZone.name,
      corridor: defaultZone.corridor,
      lat: defaultZone.lat,
      lng: defaultZone.lng,
      address: tutorData.address || 'Ugbowo Axis, Benin City',
      landmark: tutorData.landmark || 'UNIBEN Main Gate'
    };
  }

  return tutorData;
}
