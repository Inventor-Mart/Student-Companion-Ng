import type { AcademicStream, SchoolCurriculumSettings } from '../types';

export const NERDC_2025_JSS_CORE_ADDITIONS = [
  'Livestock Farming',
  'Digital Technologies',
  'Social and Citizenship Studies'
] as const;

export const NERDC_2025_SS_CORE_ADDITIONS = [
  'Citizenship and Heritage Studies (CHS)',
  'Digital Technologies',
  'Livestock Farming'
] as const;

export const NERDC_2025_OPTIONAL_TRADES = [
  'Solar PV Installation and Maintenance',
  'Computer Hardware and GSM Repairs',
  'Fashion Design and Garment Making',
  'Beauty and Cosmetology',
  'Horticulture and Crop Production'
] as const;

export const NERDC_2025_OPTIONAL_TRADE_META: Record<
  string,
  {
    shortLabel: string;
    tierSummary: string;
    description: string;
  }
> = {
  'Solar PV Installation and Maintenance': {
    shortLabel: 'Solar PV Installation',
    tierSummary: 'JSS 1–3 & SS 1–3',
    description: 'Off-grid solar panels, inverters, charge controllers, and battery sizing.'
  },
  'Computer Hardware and GSM Repairs': {
    shortLabel: 'Hardware & GSM Repairs',
    tierSummary: 'JSS 1–3 & SS 1–3',
    description: 'PC assembly, motherboard diagnostics, phone flashing, and SMD soldering.'
  },
  'Fashion Design and Garment Making': {
    shortLabel: 'Fashion & Garment Making',
    tierSummary: 'JSS 1–3 & SS 1–3',
    description: 'Pattern drafting, sewing machine operation, Nigerian textiles, and finishing.'
  },
  'Beauty and Cosmetology': {
    shortLabel: 'Beauty & Cosmetology',
    tierSummary: 'JSS 1–3 & SS 1–3',
    description: 'Skincare hygiene, hair styling, natural oil formulation, and salon management.'
  },
  'Horticulture and Crop Production': {
    shortLabel: 'Horticulture & Crops',
    tierSummary: 'JSS 1–3 & SS 1–3',
    description: 'Vegetable nurseries, greenhouse irrigation, grafting, and agro-marketing.'
  }
};

export const LEGACY_OVERLAP_SUBJECTS = new Set([
  'Civic Education',
  'Social Studies (SOS)',
  'Social Studies',
  'Computer Studies',
  'Data Processing'
]);

export const NERDC_2025_NEW_CORE_SUBJECTS = new Set([
  'Livestock Farming',
  'Citizenship and Heritage Studies (CHS)',
  'Digital Technologies',
  'Social and Citizenship Studies'
]);

export const NERDC_2025_OPTIONAL_TRADE_SET = new Set<string>(NERDC_2025_OPTIONAL_TRADES);

export const ALL_PUBLISHABLE_SECONDARY_SUBJECTS: string[] = [
  'Mathematics',
  'English Language',
  'Livestock Farming',
  'Citizenship and Heritage Studies (CHS)',
  'Digital Technologies',
  'Social and Citizenship Studies',
  'Agricultural Science',
  'Basic Science',
  'Basic Technology',
  'Business Studies',
  'Computer Studies',
  'Christian Religious Studies (CRS)',
  'Civic Education',
  'Social Studies (SOS)',
  'History',
  'Home Economics',
  'Cultural and Creative Arts (CCA)',
  'Physical and Health Education (PHE)',
  'Literature-in-English',
  'Physics',
  'Chemistry',
  'Biology',
  'Further Mathematics',
  'Data Processing',
  'Geography',
  'Economics',
  'Commerce',
  'Government',
  ...NERDC_2025_OPTIONAL_TRADES
];

export function getSubjectCurriculumTag(subjectName: string): string | null {
  if (NERDC_2025_OPTIONAL_TRADE_SET.has(subjectName)) {
    return '2025 NERDC Trade';
  }
  if (NERDC_2025_NEW_CORE_SUBJECTS.has(subjectName)) {
    return '2025 NERDC';
  }
  return null;
}

export function applySchoolCurriculumToSubjectList(
  items: { subject: string; stream: AcademicStream }[],
  targetClass: string,
  schoolSettings?: SchoolCurriculumSettings | null,
  showOptionalTradesForSoloStudent = false
): { subject: string; stream: AcademicStream }[] {
  const defaultStream: AcademicStream = targetClass.startsWith('JSS') ? 'Junior' : 'Science';
  const track = schoolSettings?.curriculumTrack || 'both';
  const hiddenSet = new Set(
    (schoolSettings?.hiddenSubjects || []).map(s => s.trim().toLowerCase())
  );
  const enabledOptionals = schoolSettings
    ? schoolSettings.enabledOptionalSubjects || []
    : showOptionalTradesForSoloStudent
    ? [...NERDC_2025_OPTIONAL_TRADES]
    : [];

  const merged = [...items];
  for (const optSub of enabledOptionals) {
    if (!merged.some(entry => entry.subject.toLowerCase() === optSub.toLowerCase())) {
      merged.push({ subject: optSub, stream: defaultStream });
    }
  }

  return merged.filter(entry => {
    if (hiddenSet.has(entry.subject.toLowerCase())) {
      return false;
    }
    if (track === 'nerdc_2025' && LEGACY_OVERLAP_SUBJECTS.has(entry.subject)) {
      return false;
    }
    if (track === 'legacy' && NERDC_2025_NEW_CORE_SUBJECTS.has(entry.subject)) {
      return false;
    }
    return true;
  });
}
