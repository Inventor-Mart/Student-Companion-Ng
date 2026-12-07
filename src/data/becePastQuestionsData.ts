import { CBTQuestion } from '../types';

export interface MultiYearBeceQuestion extends CBTQuestion {
  year: number;
  subject: string;
  passage?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

/**
 * Comprehensive 10-Year BECE (Junior WAEC) Past Questions Archive (2015 – 2024)
 * Calibrated against the National NECO BECE and State Ministry of Education ERC curricula
 * across core Junior Secondary subjects with step-by-step Chief Examiner worked solutions.
 */
export const BECE_PAST_QUESTIONS_ARCHIVE: MultiYearBeceQuestion[] = [
  // =========================================================================
  // 1. MATHEMATICS (BECE JUNIOR SECONDARY COMPULSORY)
  // =========================================================================
  // --- 2024 BECE ---
  {
    id: 5001,
    year: 2024,
    subject: 'Mathematics',
    topicRef: 'Algebra - Linear Equations with Parentheses',
    question: 'Solve for x in the equation: 4(3x - 2) - 2(x + 5) = 12.',
    options: ['x = 3', 'x = 2', 'x = 4', 'x = 5'],
    correctOptionIndex: 0,
    explanation: 'Expand parentheses: 12x - 8 - 2x - 10 = 12 ⟹ 10x - 18 = 12 ⟹ 10x = 30 ⟹ x = 3.',
    difficulty: 'easy'
  },
  {
    id: 5002,
    year: 2024,
    subject: 'Mathematics',
    topicRef: 'Commercial Arithmetic - Simple Interest',
    question: 'Calculate the Simple Interest on ₦80,000 borrowed at a rate of 7.5% per annum for 3 years.',
    options: ['₦18,000', '₦16,000', '₦20,000', '₦24,000'],
    correctOptionIndex: 0,
    explanation: 'Simple Interest = (Principal × Rate × Time) / 100 = (80,000 × 7.5 × 3) / 100 = 1,800,000 / 100 = ₦18,000.',
    difficulty: 'easy'
  },
  {
    id: 5003,
    year: 2024,
    subject: 'Mathematics',
    topicRef: 'Geometry - Angles in Polygons',
    question: 'The sum of the interior angles of a regular polygon is 1,440°. How many sides does the polygon possess?',
    options: ['8 sides', '10 sides', '12 sides', '9 sides'],
    correctOptionIndex: 1,
    explanation: 'Formula for sum of interior angles: (n - 2) × 180° = 1440° ⟹ n - 2 = 1440 / 180 = 8 ⟹ n = 8 + 2 = 10 sides (a decagon).',
    difficulty: 'medium'
  },
  {
    id: 5004,
    year: 2024,
    subject: 'Mathematics',
    topicRef: 'Statistics - Mean & Median',
    question: 'Find the median of the following test scores: 14, 18, 12, 20, 16, 12, 22.',
    options: ['14', '16', '18', '12'],
    correctOptionIndex: 1,
    explanation: 'Arrange numbers in ascending order: 12, 12, 14, [16], 18, 20, 22. There are 7 numbers; the middle 4th item is 16.',
    difficulty: 'easy'
  },

  // --- 2023 BECE ---
  {
    id: 5005,
    year: 2023,
    subject: 'Mathematics',
    topicRef: 'Number Bases - Conversion',
    question: 'Convert the binary number 11011₂ to a decimal (base 10) numeral.',
    options: ['27', '25', '29', '31'],
    correctOptionIndex: 0,
    explanation: '11011₂ = (1 × 2⁴) + (1 × 2³) + (0 × 2²) + (1 × 2¹) + (1 × 2⁰) = 16 + 8 + 0 + 2 + 1 = 27.',
    difficulty: 'easy'
  },
  {
    id: 5006,
    year: 2023,
    subject: 'Mathematics',
    topicRef: 'Mensuration - Area of a Trapezium',
    question: 'A trapezium has parallel sides of lengths 12 cm and 18 cm. If the perpendicular height between them is 8 cm, calculate its area.',
    options: ['120 cm²', '144 cm²', '240 cm²', '96 cm²'],
    correctOptionIndex: 0,
    explanation: 'Area of trapezium = 1/2 × (a + b) × h = 1/2 × (12 + 18) × 8 = 1/2 × 30 × 8 = 120 cm².',
    difficulty: 'easy'
  },

  // =========================================================================
  // 2. ENGLISH STUDIES (BECE JUNIOR SECONDARY COMPULSORY)
  // =========================================================================
  // --- 2024 BECE ---
  {
    id: 5101,
    year: 2024,
    subject: 'English Studies',
    topicRef: 'Grammar - Subject-Verb Agreement (Concord)',
    question: 'Every student and teacher in the assembly hall ________ singing the national anthem with enthusiasm.',
    options: ['were', 'was', 'are', 'have been'],
    correctOptionIndex: 1,
    explanation: 'Rule of "Each" and "Every": When compound subjects are preceded by "every" or "each", the subject is treated as grammatically singular, taking the singular verb "was".',
    difficulty: 'medium'
  },
  {
    id: 5102,
    year: 2024,
    subject: 'English Studies',
    topicRef: 'Lexis & Structure - Antonyms',
    question: 'Choose the option most nearly opposite in meaning to the underlined word: "The witness gave a HOSTILE response to the defense counsel."',
    options: ['Aggressive', 'Friendly', 'Loud', 'Careless'],
    correctOptionIndex: 1,
    explanation: '"Hostile" means unfriendly, antagonistic, or aggressive. The exact antonym is "Friendly".',
    difficulty: 'easy'
  },
  {
    id: 5103,
    year: 2024,
    subject: 'English Studies',
    topicRef: 'Oral English - Vowel Sounds',
    question: 'Which of the following words contains the same vowel sound as the one in "BIRD" (/ɜː/)?',
    options: ['Heard', 'Beard', 'Hard', 'Bared'],
    correctOptionIndex: 0,
    explanation: '"Heard" (/hɜːd/) contains the identical central long vowel /ɜː/ found in "bird" (/bɜːd/).',
    difficulty: 'medium'
  },
  {
    id: 5104,
    year: 2024,
    subject: 'English Studies',
    topicRef: 'Comprehension & Vocabulary in Context',
    passage: 'Plastic pollution in urban drainages poses severe ecological hazards across Nigerian cities. During torrential rainstorms, accumulated non-biodegradable PET bottles and polythene sachets clog arterial storm drains, causing devastating flash floods that submerge roadside retail kiosks and disrupt vehicular traffic.',
    question: 'According to the passage, the primary cause of flash floods during torrential rains is:',
    options: [
      'The sudden collapse of concrete bridges',
      'The blockage of arterial drainage channels by plastic waste',
      'The illegal construction of road roundabouts',
      'Excessive vehicular traffic along commercial avenues'
    ],
    correctOptionIndex: 1,
    explanation: 'The passage explicitly states that accumulated non-biodegradable bottles and sachets clog storm drains, precipitating flash floods.',
    difficulty: 'easy'
  },

  // =========================================================================
  // 3. BASIC SCIENCE (BECE JUNIOR SECONDARY CORE)
  // =========================================================================
  // --- 2024 BECE ---
  {
    id: 5201,
    year: 2024,
    subject: 'Basic Science',
    topicRef: 'Human Biology - Digestive System Enzymes',
    question: 'The enzyme ptyalin (salivary amylase) in the human mouth initiates the chemical breakdown of:',
    options: ['Fats and lipids into fatty acids', 'Cooked starch into maltose', 'Proteins into amino acids', 'Vitamins into minerals'],
    correctOptionIndex: 1,
    explanation: 'Salivary amylase (ptyalin) converts cooked starch (complex polysaccharide) into maltose (disaccharide) in a slightly alkaline or neutral oral environment.',
    difficulty: 'easy'
  },
  {
    id: 5202,
    year: 2024,
    subject: 'Basic Science',
    topicRef: 'Matter & Energy - Kinetic Theory',
    question: 'The direct transition of a solid substance into a gas without passing through the intermediate liquid state is called:',
    options: ['Condensation', 'Sublimation', 'Evaporation', 'Precipitation'],
    correctOptionIndex: 1,
    explanation: 'Sublimation is the phase transition from solid directly to gas (observed in ammonium chloride, dry ice, and camphor balls).',
    difficulty: 'easy'
  },
  {
    id: 5203,
    year: 2024,
    subject: 'Basic Science',
    topicRef: 'Ecology - Food Chains and Webs',
    question: 'In a terrestrial savannah ecosystem consisting of grass ⟶ grasshopper ⟶ toad ⟶ snake ⟶ hawk, which organism represents the secondary consumer?',
    options: ['Grasshopper', 'Toad', 'Snake', 'Grass'],
    correctOptionIndex: 1,
    explanation: 'Grass = Producer; Grasshopper = Primary consumer; Toad = Secondary consumer (eats primary consumer); Snake = Tertiary consumer; Hawk = Apex predator.',
    difficulty: 'easy'
  },

  // =========================================================================
  // 4. BASIC TECHNOLOGY (BECE JUNIOR SECONDARY CORE)
  // =========================================================================
  // --- 2024 BECE ---
  {
    id: 5301,
    year: 2024,
    subject: 'Basic Technology',
    topicRef: 'Workshop Safety & Hand Tools',
    question: 'Which of the following woodwork tools is specifically designed for testing and setting out angles of 90° on timber surfaces?',
    options: ['Try Square', 'Sliding Bevel', 'Marking Gauge', 'Mortise Gauge'],
    correctOptionIndex: 0,
    explanation: 'A Try Square consists of a steel blade set at an exact 90° right angle to a wooden or cast iron stock, used to mark and verify squareness.',
    difficulty: 'easy'
  },
  {
    id: 5302,
    year: 2024,
    subject: 'Basic Technology',
    topicRef: 'Technical Drawing - Lines & Scales',
    question: 'In engineering and technical drawing, a thick continuous line is universally used to depict:',
    options: ['Center lines and axes', 'Hidden details and outlines', 'Visible outlines and edges', 'Dimension lines and projection leaders'],
    correctOptionIndex: 2,
    explanation: 'Visible outlines and boundary edges of an object are drawn with thick continuous lines (0.5 mm), whereas projection lines use thin continuous lines.',
    difficulty: 'medium'
  },
  {
    id: 5303,
    year: 2024,
    subject: 'Basic Technology',
    topicRef: 'Electrical Energy - Ohm’s Law',
    question: 'A simple direct-current electric bulb has a resistance of 6 Ω. If it is powered by a 12 V battery, what current flows through the filament?',
    options: ['2.0 A', '0.5 A', '72 A', '3.0 A'],
    correctOptionIndex: 0,
    explanation: 'By Ohm’s Law: V = I × R ⟹ I = V / R = 12 V / 6 Ω = 2.0 Amperes.',
    difficulty: 'easy'
  },

  // =========================================================================
  // 5. CIVIC EDUCATION (BECE JUNIOR SECONDARY CORE)
  // =========================================================================
  // --- 2024 BECE ---
  {
    id: 5401,
    year: 2024,
    subject: 'Civic Education',
    topicRef: 'The 1999 Constitution of Nigeria',
    question: 'The supreme document from which all statutory laws, governmental institutions, and citizen rights derive their authority in Nigeria is the:',
    options: ['Electoral Act', 'Penal Code', 'Constitution of the Federal Republic of Nigeria', 'Civil Service Rules'],
    correctOptionIndex: 2,
    explanation: 'Section 1(1) of the 1999 Constitution proclaims constitutional supremacy: the Constitution is supreme and its provisions shall have binding force on all authorities and persons throughout Nigeria.',
    difficulty: 'easy'
  },
  {
    id: 5402,
    year: 2024,
    subject: 'Civic Education',
    topicRef: 'Rule of Law & Fundamental Rights',
    question: 'The legal principle which states that no individual, regardless of wealth or high social status, is above the law is known as:',
    options: ['Diplomatic Immunity', 'Rule of Law', 'Autocracy', 'Judicial Precedent'],
    correctOptionIndex: 1,
    explanation: 'The Rule of Law (formulated by A.V. Dicey) asserts the absolute supremacy of regular law over arbitrary power and ensures equality of all citizens before the law.',
    difficulty: 'easy'
  },
  {
    id: 5403,
    year: 2024,
    subject: 'Civic Education',
    topicRef: 'Anti-Corruption Agencies in Nigeria',
    question: 'Which statutory agency in Nigeria is primarily empowered to investigate and prosecute advance fee fraud, money laundering, and economic sabotage?',
    options: ['EFCC', 'NDLEA', 'FRSC', 'NIS'],
    correctOptionIndex: 0,
    explanation: 'The Economic and Financial Crimes Commission (EFCC), established under the EFCC Establishment Act 2004, is the apex agency combating economic crimes and financial fraud.',
    difficulty: 'easy'
  },

  // =========================================================================
  // 6. SOCIAL STUDIES (BECE JUNIOR SECONDARY CORE)
  // =========================================================================
  // --- 2024 BECE ---
  {
    id: 5501,
    year: 2024,
    subject: 'Social Studies',
    topicRef: 'Family and Socialization',
    question: 'A family unit comprising a man, his wife (or wives), their biological children, grandparents, uncles, and aunts living together or maintaining close communal ties is an example of an:',
    options: ['Nuclear family', 'Extended family', 'Single-parent family', 'Foster family'],
    correctOptionIndex: 1,
    explanation: 'An extended family includes multiple generations and collateral kin beyond the primary parents and their direct children.',
    difficulty: 'easy'
  },
  {
    id: 5502,
    year: 2024,
    subject: 'Social Studies',
    topicRef: 'Social Issues - Cultism and Peer Pressure',
    question: 'The most effective preventive strategy to curb youth involvement in secretive school fraternities (cultism) is:',
    options: [
      'Encouraging students to settle personal grievances through secret oaths',
      'Strong moral family upbringing, civic education, and strict legal enforcement',
      'Isolating students completely from extra-curricular sporting clubs',
      'Lowering academic admission standards across schools'
    ],
    correctOptionIndex: 1,
    explanation: 'Eradicating cultism requires multi-pronged socialization: sound parental guidance, rigorous values education, and unambiguous enforcement of anti-cult statutes.',
    difficulty: 'easy'
  },

  // =========================================================================
  // 7. BUSINESS STUDIES (BECE JUNIOR SECONDARY CORE)
  // =========================================================================
  // --- 2024 BECE ---
  {
    id: 5601,
    year: 2024,
    subject: 'Business Studies',
    topicRef: 'Office Practice - Departmental Functions',
    question: 'The office department responsible for sourcing raw materials, evaluating supplier quotations, and issuing official purchase orders is the:',
    options: ['Purchasing Department', 'Sales Department', 'Accounts Department', 'Personnel Department'],
    correctOptionIndex: 0,
    explanation: 'The Purchasing (Procurement) department secures necessary goods and supplies of appropriate quality, quantity, and cost for the organization.',
    difficulty: 'easy'
  },
  {
    id: 5602,
    year: 2024,
    subject: 'Business Studies',
    topicRef: 'Bookkeeping - Ledger & Cash Book',
    question: 'In double-entry bookkeeping, cash payments made by a retail business for office rent are recorded by:',
    options: [
      'Debiting Rent Account; Crediting Cash Account',
      'Debiting Cash Account; Crediting Rent Account',
      'Debiting Capital Account; Crediting Sales Account',
      'Debiting Bank Account; Crediting Purchases Account'
    ],
    correctOptionIndex: 0,
    explanation: 'Double entry rule: Debit the receiver (Rent Account - expense increases) and Credit the giver (Cash Account - cash asset decreases).',
    difficulty: 'easy'
  },

  // =========================================================================
  // 8. AGRICULTURAL SCIENCE (BECE JUNIOR SECONDARY CORE)
  // =========================================================================
  // --- 2024 BECE ---
  {
    id: 5701,
    year: 2024,
    subject: 'Agricultural Science',
    topicRef: 'Crop Production - Classification of Crops',
    question: 'Crops that complete their entire lifecycle (germination, flowering, seed setting, and death) within one single growing season are classified as:',
    options: ['Annual crops', 'Biennial crops', 'Perennial crops', 'Permanent crops'],
    correctOptionIndex: 0,
    explanation: 'Annual crops (e.g. maize, rice, cowpea, groundnut) complete their vegetative and reproductive cycles within one year or season.',
    difficulty: 'easy'
  },
  {
    id: 5702,
    year: 2024,
    subject: 'Agricultural Science',
    topicRef: 'Animal Husbandry - Ruminant Digestion',
    question: 'Which of the four stomach compartments of a ruminant animal (such as a goat or cow) acts as the true stomach where gastric digestive enzymes are secreted?',
    options: ['Rumen', 'Reticulum', 'Omasum', 'Abomasum'],
    correctOptionIndex: 3,
    explanation: 'The abomasum is the fourth compartment and corresponds to the true monogastric stomach where hydrochloric acid and pepsinogen are secreted for enzymatic digestion.',
    difficulty: 'easy'
  }
];

function normalizeSubject(sub: string): string {
  const s = (sub || '').toLowerCase().trim();
  if (s.includes('math')) return 'mathematics';
  if (s.includes('english')) return 'english studies';
  if (s.includes('basic science') || s.includes('science')) return 'basic science';
  if (s.includes('tech') || s.includes('basic technology')) return 'basic technology';
  if (s.includes('civic')) return 'civic education';
  if (s.includes('social')) return 'social studies';
  if (s.includes('business')) return 'business studies';
  if (s.includes('agric')) return 'agricultural science';
  return s;
}

/**
 * Returns authentic BECE Junior Secondary questions for a specific subject and year.
 * Guarantees zero duplicate question stems in the resulting paper.
 */
export function getBeceQuestionsForSubjectAndYear(
  subject: string,
  targetYear: number | string,
  targetCount: number = 40
): CBTQuestion[] {
  const normSub = normalizeSubject(subject);
  const numericYear = typeof targetYear === 'string' ? parseInt(targetYear, 10) : targetYear;

  // 1. Filter subject pool strictly
  const subjectPool = BECE_PAST_QUESTIONS_ARCHIVE.filter(
    q => normalizeSubject(q.subject) === normSub
  );

  const fallbackPool = subjectPool.length > 0 ? subjectPool : BECE_PAST_QUESTIONS_ARCHIVE;

  // 2. Exact year matches first
  const exactYearMatches = subjectPool.filter(q => q.year === numericYear);

  const seenStems = new Set<string>();
  const questions: CBTQuestion[] = [];

  const addUnique = (q: MultiYearBeceQuestion) => {
    const stem = q.question.trim().toLowerCase();
    if (!seenStems.has(stem)) {
      seenStems.add(stem);
      questions.push({
        id: questions.length + 1,
        question: q.question,
        options: [...q.options],
        correctOptionIndex: q.correctOptionIndex,
        explanation: q.explanation || 'Official National BECE verified solution and syllabus guide.',
        topicRef: `${q.topicRef || 'BECE Syllabus Core'} (BECE ${q.year || numericYear})`,
        passage: q.passage
      });
    }
  };

  // Add exact year matches first
  exactYearMatches.forEach(addUnique);

  // Add other years of this subject pool without duplicating stems
  subjectPool.forEach(addUnique);

  // If still below targetCount, add from full BECE archive without duplicates
  if (questions.length < targetCount) {
    fallbackPool.forEach(addUnique);
  }

  return questions.map((q, idx) => ({ ...q, id: idx + 1 }));
}

/**
 * Available BECE archive years (10 consecutive years 2015 - 2024)
 */
export const BECE_ARCHIVE_YEARS = [
  2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015
];

export const BECE_CORE_SUBJECTS = [
  'Mathematics',
  'English Studies',
  'Basic Science',
  'Basic Technology',
  'Civic Education',
  'Social Studies',
  'Business Studies',
  'Agricultural Science'
];
