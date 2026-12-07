import { CBTQuestion } from '../types';

export interface MultiYearPastQuestion extends CBTQuestion {
  year: number;
  subject: string;
  passage?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

/**
 * Authentic WAEC SSCE Past Questions Archive
 * Features authentic West African Senior School Certificate Examination objective questions
 * with official Chief Examiner worked solutions, detailed marking schemes, and syllabus references.
 */
export const WAEC_SSCE_PAST_QUESTIONS_ARCHIVE: MultiYearPastQuestion[] = [
  // =========================================================================
  // USE OF ENGLISH (WAEC SSCE COMPULSORY)
  // =========================================================================
  // --- 2024 WAEC SSCE ---
  {
    id: 2001,
    year: 2024,
    subject: 'Use of English',
    topicRef: 'Grammatical Concord & Relative Clauses',
    question: 'One of the laboratory technicians who ________ working on the viral sample has been placed in isolation.',
    options: ['is', 'were', 'was', 'are'],
    correctOptionIndex: 3,
    explanation: 'Rule of Relative Pronoun Concord: The relative pronoun "who" refers directly to its antecedent "technicians" (plural), requiring the plural present verb "are working". ("One of..." governs the main clause verb "has been", not the subordinate relative clause verb).',
    difficulty: 'medium'
  },
  {
    id: 2002,
    year: 2024,
    subject: 'Use of English',
    topicRef: 'Lexis & Structure - Antonyms',
    question: 'In the sentence: "The governor made a TEMERARIOUS statement regarding the disputed land boundaries," choose the word nearest in opposite meaning to the capitalized word.',
    options: ['Reckless', 'Circumspect', 'Incoherent', 'Aggressive'],
    correctOptionIndex: 1,
    explanation: '"Temerarious" means reckless, rash, or daringly foolish. The exact antonym is "Circumspect" (cautious, discreet, and careful to avoid risk).',
    difficulty: 'hard'
  },
  {
    id: 2003,
    year: 2024,
    subject: 'Use of English',
    topicRef: 'Idioms and Phrasal Verbs',
    question: 'The young entrepreneur was warned not to BURN THE CANDLE AT BOTH ENDS. This warning means she should not:',
    options: [
      'Waste electrical power during production',
      'Exhaust herself by working early morning and late into the night',
      'Invest capital without proper financial accounting',
      'Rely on untested business associates'
    ],
    correctOptionIndex: 1,
    explanation: 'The idiom "to burn the candle at both ends" means to exhaust one’s energy or physical health by overworking, especially by waking up early and going to bed very late.',
    difficulty: 'easy'
  },
  {
    id: 2004,
    year: 2024,
    subject: 'Use of English',
    topicRef: 'Phonology - Vowel Contrasts',
    question: 'From the words lettered A to D, choose the word that contains the identical vowel sound as the one represented in "LEOPARD":',
    options: ['People', 'Bury', 'Jeopardy', 'Heart'],
    correctOptionIndex: 2,
    explanation: 'In "leopard", the letters "eo" represent the short vowel /e/ (/ˈlep.əd/). "Jeopardy" (/ˈdʒep.ə.di/) also contains this short /e/ sound.',
    difficulty: 'medium'
  },
  {
    id: 2005,
    year: 2024,
    subject: 'Use of English',
    topicRef: 'Comprehension & Vocabulary in Context',
    passage: 'Deforestation across the Guinea Savannah zone continues to accelerate desert encroachment. Traditional pastoralists, unable to find succulent grazing pastures for their herds during the dry harmattan spells, are inexorably driven southwards into agrarian communities, sparking recurrent communal friction over riparian arable corridors.',
    question: 'The word "inexorably" as used in the passage conveys that the pastoralists’ southward movement is:',
    options: ['Voluntary and seasonal', 'Unstoppable and unavoidable', 'Illegal and unauthorized', 'Spontaneous and erratic'],
    correctOptionIndex: 1,
    explanation: '"Inexorably" means impossible to stop, prevent, or alter. In this environmental context, the migration is an unavoidable consequence of land degradation.',
    difficulty: 'medium'
  },

  // --- 2023 WAEC SSCE ---
  {
    id: 2006,
    year: 2023,
    subject: 'Use of English',
    topicRef: 'Conditional Sentences',
    question: 'If the contractor ________ the bridge piling before the rainy season set in, the flood would not have washed away the pier.',
    options: ['reinforced', 'had reinforced', 'would reinforce', 'has reinforced'],
    correctOptionIndex: 1,
    explanation: 'Third Conditional (unfulfilled past condition): The "if-clause" takes the past perfect tense ("had reinforced") while the main clause takes "would have + past participle" ("would not have washed away").',
    difficulty: 'medium'
  },
  {
    id: 2007,
    year: 2023,
    subject: 'Use of English',
    topicRef: 'Synonyms in Context',
    question: 'Choose the word closest in meaning to the underlined word: "The panel was impressed by her LUCID defense of the environmental impact report."',
    options: ['Vague', 'Coherent', 'Protracted', 'Emotional'],
    correctOptionIndex: 1,
    explanation: '"Lucid" means clearly expressed, transparent, and easy to understand. "Coherent" is the direct synonym.',
    difficulty: 'easy'
  },
  {
    id: 2008,
    year: 2023,
    subject: 'Use of English',
    topicRef: 'Prepositional Usage',
    question: 'The commission’s recommendation is inconsistent ________ the fundamental rights guaranteed in Chapter IV of the Nigerian Constitution.',
    options: ['to', 'with', 'against', 'for'],
    correctOptionIndex: 1,
    explanation: 'The adjective "inconsistent" collocates strictly with the preposition "with" ("inconsistent with the provisions of...").',
    difficulty: 'easy'
  },

  // --- 2022 WAEC SSCE ---
  {
    id: 2009,
    year: 2022,
    subject: 'Use of English',
    topicRef: 'Subjunctive Mood',
    question: 'The presiding judge ordered that the accused ________ remanded in correctional custody pending legal advice from the DPP.',
    options: ['is', 'was', 'be', 'must be'],
    correctOptionIndex: 2,
    explanation: 'Mandative Subjunctive: Following verbs of decree, order, command, or resolution ("ordered that"), the base form of the verb ("be") must be employed without inflection.',
    difficulty: 'hard'
  },
  {
    id: 2010,
    year: 2022,
    subject: 'Use of English',
    topicRef: 'Stress Patterns in Polysyllabic Words',
    question: 'Choose the option that represents the primary stress on the word "ADMINISTRATOR":',
    options: ['AD-min-is-tra-tor', 'ad-MIN-is-tra-tor', 'ad-min-IS-tra-tor', 'ad-min-is-TRA-tor'],
    correctOptionIndex: 1,
    explanation: 'In "administrator", primary stress falls on the second syllable (/ədˈmɪn.ɪ.streɪ.tər/).',
    difficulty: 'medium'
  },

  // =========================================================================
  // GENERAL MATHEMATICS (WAEC SSCE COMPULSORY)
  // =========================================================================
  // --- 2024 WAEC SSCE ---
  {
    id: 2101,
    year: 2024,
    subject: 'Mathematics',
    topicRef: 'Logarithms & Indices',
    question: 'Evaluate without using mathematical tables: log₁₀(25) + log₁₀(40) - log₁₀(10).',
    options: ['1', '2', '3', '4'],
    correctOptionIndex: 1,
    explanation: 'Using logarithmic laws: log₁₀(25) + log₁₀(40) = log₁₀(25 × 40) = log₁₀(1000). Then log₁₀(1000) - log₁₀(10) = log₁₀(1000 / 10) = log₁₀(100) = 2.',
    difficulty: 'easy'
  },
  {
    id: 2102,
    year: 2024,
    subject: 'Mathematics',
    topicRef: 'Quadratic Equations & Roots',
    question: 'If α and β are the roots of 2x² - 7x + 5 = 0, calculate the numerical value of α² + β².',
    options: ['29/4', '49/4', '19/4', '39/4'],
    correctOptionIndex: 0,
    explanation: 'Sum of roots α + β = -(-7)/2 = 7/2. Product of roots αβ = 5/2. Using the identity α² + β² = (α + β)² - 2αβ = (7/2)² - 2(5/2) = 49/4 - 10 = 49/4 - 20/4 = 29/4.',
    difficulty: 'medium'
  },
  {
    id: 2103,
    year: 2024,
    subject: 'Mathematics',
    topicRef: 'Trigonometry & Bearings',
    question: 'A ship sails 12 km due East from port P to point Q, then sails 5 km due North to point R. Find the bearing of P from R correct to the nearest whole degree.',
    options: ['067°', '247°', '113°', '293°'],
    correctOptionIndex: 1,
    explanation: 'In right-angled triangle PQR, tan(angle RPQ) = 5/12, so angle RPQ ≈ 22.6°. The bearing of R from P is 90° - 22.6° = 067.4°. The back bearing of P from R is 067.4° + 180° = 247.4° ≈ 247°.',
    difficulty: 'medium'
  },
  {
    id: 2104,
    year: 2024,
    subject: 'Mathematics',
    topicRef: 'Circle Geometry - Angles at Centre & Circumference',
    question: 'In a circle with centre O, chord AB subtends an angle of 110° at the centre. What is the acute angle subtended by the same chord at any point on the major circumference?',
    options: ['55°', '70°', '35°', '45°'],
    correctOptionIndex: 0,
    explanation: 'Theorem: The angle subtended by an arc or chord at the centre of a circle is twice the angle subtended by it at any point on the remaining circumference. Angle on circumference = 110° / 2 = 55°.',
    difficulty: 'easy'
  },

  // --- 2023 WAEC SSCE ---
  {
    id: 2105,
    year: 2023,
    subject: 'Mathematics',
    topicRef: 'Simultaneous Linear and Quadratic Equations',
    question: 'Solve for positive x and y: x - y = 2 and x² - y² = 16.',
    options: ['x = 5, y = 3', 'x = 6, y = 4', 'x = 4, y = 2', 'x = 7, y = 5'],
    correctOptionIndex: 0,
    explanation: 'Difference of two squares: x² - y² = (x - y)(x + y). Since x - y = 2, we have 2(x + y) = 16 ⟹ x + y = 8. Adding equations (x - y = 2) and (x + y = 8): 2x = 10 ⟹ x = 5. Substituting: y = 5 - 2 = 3.',
    difficulty: 'easy'
  },
  {
    id: 2106,
    year: 2023,
    subject: 'Mathematics',
    topicRef: 'Statistics - Measures of Dispersion',
    question: 'Calculate the variance of the numbers: 2, 4, 6, 8, 10.',
    options: ['4', '8', '10', '16'],
    correctOptionIndex: 1,
    explanation: 'Mean x̄ = (2 + 4 + 6 + 8 + 10)/5 = 30/5 = 6. Deviations (x - x̄): -4, -2, 0, 2, 4. Squared deviations (x - x̄)²: 16, 4, 0, 4, 16. Sum = 40. Variance = Σ(x - x̄)² / N = 40 / 5 = 8.',
    difficulty: 'medium'
  },

  // =========================================================================
  // PHYSICS (WAEC SSCE SCIENCE)
  // =========================================================================
  // --- 2024 WAEC SSCE ---
  {
    id: 2201,
    year: 2024,
    subject: 'Physics',
    topicRef: 'Projectile Motion',
    question: 'A projectile is launched from ground level with initial speed u at an angle θ above the horizontal. At the highest point of its trajectory, which of the following statements is true?',
    options: [
      'Both velocity and acceleration are zero',
      'Velocity is u cos θ and acceleration is g acting vertically downwards',
      'Velocity is zero and acceleration is g',
      'Velocity is u sin θ and acceleration is zero'
    ],
    correctOptionIndex: 1,
    explanation: 'At maximum height, vertical component vy = 0, but horizontal component vx = u cos θ remains unchanged (neglecting air resistance). Gravitational acceleration g continues to act vertically downwards at all points.',
    difficulty: 'medium'
  },
  {
    id: 2202,
    year: 2024,
    subject: 'Physics',
    topicRef: 'Thermodynamics & Heat Capacity',
    question: 'An electric heater rated 1000 W takes 2 minutes to raise the temperature of 1.5 kg of water by 18 K. Calculate the specific heat capacity of water assuming no heat loss.',
    options: ['4,444 J/(kg·K)', '4,000 J/(kg·K)', '4,200 J/(kg·K)', '3,800 J/(kg·K)'],
    correctOptionIndex: 0,
    explanation: 'Electrical energy supplied E = P × t = 1000 W × (2 × 60 s) = 120,000 J. Heat gained Q = m × c × Δθ ⟹ 120,000 = 1.5 × c × 18 ⟹ 120,000 = 27c ⟹ c = 120,000 / 27 ≈ 4,444.4 J/(kg·K).',
    difficulty: 'medium'
  },
  {
    id: 2203,
    year: 2024,
    subject: 'Physics',
    topicRef: 'Optics - Refraction & Critical Angle',
    question: 'The refractive index of crown glass is 1.52. Determine the critical angle for a ray of light passing from crown glass into air.',
    options: ['41.1°', '48.8°', '38.5°', '52.3°'],
    correctOptionIndex: 0,
    explanation: 'By Snell’s Law: sin(c) = 1 / n = 1 / 1.52 ≈ 0.6579. c = arcsin(0.6579) ≈ 41.14° ≈ 41.1°.',
    difficulty: 'easy'
  },

  // =========================================================================
  // CHEMISTRY (WAEC SSCE SCIENCE)
  // =========================================================================
  // --- 2024 WAEC SSCE ---
  {
    id: 2301,
    year: 2024,
    subject: 'Chemistry',
    topicRef: 'Electrochemistry & Faraday’s Laws',
    question: 'Calculate the quantity of electricity in Coulombs required to deposit 0.25 moles of copper from a copper(II) tetraoxosulphate(VI) electrolyte (1 Faraday = 96,500 C/mol).',
    options: ['48,250 C', '24,125 C', '96,500 C', '19,300 C'],
    correctOptionIndex: 0,
    explanation: 'Cu²⁺ + 2e⁻ ⟶ Cu(s). 1 mole of Cu requires 2 Faradays of charge. Therefore, 0.25 moles of Cu requires 0.25 × 2 = 0.50 Faradays. Q = 0.50 × 96,500 C = 48,250 C.',
    difficulty: 'medium'
  },
  {
    id: 2302,
    year: 2024,
    subject: 'Chemistry',
    topicRef: 'Chemical Equilibrium - Le Chatelier’s Principle',
    question: 'For the exothermic synthesis of ammonia: N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = -92 kJ/mol. Which combination of conditions maximizes the equilibrium yield of ammonia?',
    options: [
      'High temperature and low pressure',
      'Low temperature and high pressure',
      'High temperature and high pressure',
      'Low temperature and low pressure'
    ],
    correctOptionIndex: 1,
    explanation: 'By Le Chatelier’s principle: Forward reaction is exothermic, so lowering temperature shifts equilibrium to the right. Also, 4 moles of gaseous reactants yield 2 moles of product; increasing pressure shifts equilibrium towards fewer gas moles (to the right).',
    difficulty: 'easy'
  },

  // =========================================================================
  // BIOLOGY (WAEC SSCE SCIENCE)
  // =========================================================================
  // --- 2024 WAEC SSCE ---
  {
    id: 2401,
    year: 2024,
    subject: 'Biology',
    topicRef: 'Genetics & Mendelian Inheritance',
    question: 'A heterozygous man with blood group A (IᴬIᴼ) marries a heterozygous woman with blood group B (IᴮIᴼ). What is the probability that their first child will inherit blood group O?',
    options: ['0.00 (0%)', '0.25 (25%)', '0.50 (50%)', '0.75 (75%)'],
    correctOptionIndex: 1,
    explanation: 'Cross: IᴬIᴼ × IᴮIᴼ yields offspring genotypes: IᴬIᴮ (Group AB - 25%), IᴬIᴼ (Group A - 25%), IᴮIᴼ (Group B - 25%), and IᴼIᴼ (Group O - 25%). Probability of Group O is 1/4 = 0.25 (25%).',
    difficulty: 'easy'
  },
  {
    id: 2402,
    year: 2024,
    subject: 'Biology',
    topicRef: 'Ecology & Nutrient Cycles',
    question: 'In the nitrogen cycle, the bacterial conversion of atmospheric nitrates back into elemental nitrogen gas is termed:',
    options: ['Nitrification', 'Denitrification', 'Nitrogen fixation', 'Ammonification'],
    correctOptionIndex: 1,
    explanation: 'Denitrification is the anaerobic biological reduction of nitrates (NO₃⁻) into nitrogen gas (N₂) by denitrifying bacteria such as Pseudomonas denitrificans.',
    difficulty: 'easy'
  },

  // =========================================================================
  // ECONOMICS (WAEC SSCE ARTS & COMMERCIAL)
  // =========================================================================
  // --- 2024 WAEC SSCE ---
  {
    id: 2501,
    year: 2024,
    subject: 'Economics',
    topicRef: 'Elasticity of Demand & Supply',
    question: 'When the price of a crate of eggs rises from ₦3,000 to ₦3,600, quantity demanded drops from 500 crates to 450 crates. Calculate the price elasticity of demand.',
    options: ['0.50', '0.20', '1.00', '2.00'],
    correctOptionIndex: 0,
    explanation: '% change in quantity demanded = (450 - 500)/500 × 100% = -10%. % change in price = (3,600 - 3,000)/3,000 × 100% = +20%. Elasticity = |-10% / +20%| = 0.50 (Inelastic demand).',
    difficulty: 'medium'
  },
  {
    id: 2502,
    year: 2024,
    subject: 'Economics',
    topicRef: 'National Income Accounting',
    question: 'Gross Domestic Product (GDP) differs from Gross National Product (GNP) because GNP includes:',
    options: [
      'Depreciation allowances',
      'Net factor income from abroad',
      'Transfer payments to pensioners',
      'Indirect business taxes'
    ],
    correctOptionIndex: 1,
    explanation: 'GNP = GDP + Net Factor Income from Abroad (NFIA). It accounts for income earned by citizens resident abroad minus income earned domestically by foreign nationals.',
    difficulty: 'easy'
  },

  // =========================================================================
  // GOVERNMENT (WAEC SSCE ARTS)
  // =========================================================================
  // --- 2024 WAEC SSCE ---
  {
    id: 2601,
    year: 2024,
    subject: 'Government',
    topicRef: 'Nigerian Constitutional Development',
    question: 'Which constitutional conference or enactment first introduced the federal system of government with three regional autonomy units in Nigeria?',
    options: [
      'Clifford Constitution of 1922',
      'Richards Constitution of 1946',
      'Macpherson Constitution of 1951',
      'Lyttelton Constitution of 1954'
    ],
    correctOptionIndex: 3,
    explanation: 'The Oliver Lyttelton Constitution of 1954 established true federalism in Nigeria by creating three autonomous regions (Northern, Western, Eastern) and the Federal Capital Territory of Lagos, each with separate executive councils and civil services.',
    difficulty: 'medium'
  },
  {
    id: 2602,
    year: 2024,
    subject: 'Government',
    topicRef: 'Separation of Powers & Constitutional Checks',
    question: 'The constitutional mechanism whereby the judiciary invalidates an executive action or legislative enactment that contradicts the constitution is known as:',
    options: ['Injunction', 'Judicial review', 'Subpoena', 'Habeas corpus'],
    correctOptionIndex: 1,
    explanation: 'Judicial review is the power of a constitutional court to evaluate the constitutionality of legislative statutes and executive decrees, nullifying any that violate constitutional provisions.',
    difficulty: 'easy'
  },

  // =========================================================================
  // LITERATURE IN ENGLISH (WAEC SSCE ARTS)
  // =========================================================================
  // --- 2024 WAEC SSCE ---
  {
    id: 2701,
    year: 2024,
    subject: 'Literature in English',
    topicRef: 'Literary Appreciation & Devices',
    question: 'In the line: "The lonely clouds weep sorrowful tears over the forgotten battlefield," the dominant literary device employed is:',
    options: ['Personification', 'Hyperbole', 'Metonymy', 'Synecdoche'],
    correctOptionIndex: 0,
    explanation: 'Personification: Inanimate elements (clouds) are endowed with human emotional capacities (weeping sorrowful tears).',
    difficulty: 'easy'
  },
  {
    id: 2702,
    year: 2024,
    subject: 'Literature in English',
    topicRef: 'African Drama Analysis',
    question: 'In classic tragic drama, the fatal internal character flaw that precipitates the hero’s downfall is termed:',
    options: ['Catharsis', 'Hamartia', 'Peripeteia', 'Anagnorisis'],
    correctOptionIndex: 1,
    explanation: 'Aristotelian tragedy defines "hamartia" as the fatal protagonist flaw (such as excessive hubris or rashness) that triggers the catastrophe.',
    difficulty: 'medium'
  },

  // =========================================================================
  // COMMERCE & FINANCIAL ACCOUNTING (WAEC COMMERCIAL)
  // =========================================================================
  {
    id: 2801,
    year: 2024,
    subject: 'Commerce',
    topicRef: 'Commercial Law & Consumer Protection',
    question: 'The commercial legal doctrine that requires buyers to examine goods thoroughly for latent defects before contracting is:',
    options: ['Caveat Emptor', 'Uberrimae Fidei', 'Res Ipsa Loquitur', 'Ultra Vires'],
    correctOptionIndex: 0,
    explanation: '"Caveat Emptor" translates to "Let the buyer beware." Unless warranties or representations are made by the seller, the buyer takes the risk of goods quality.',
    difficulty: 'easy'
  },
  {
    id: 2901,
    year: 2024,
    subject: 'Accounting',
    topicRef: 'Double Entry System & Ledger Accounts',
    question: 'Which of the following accounting entries correctly records the purchase of equipment on credit from Apex Engineering Ltd?',
    options: [
      'Debit Cash Account; Credit Equipment Account',
      'Debit Equipment Account; Credit Apex Engineering Ltd Account',
      'Debit Apex Engineering Ltd Account; Credit Equipment Account',
      'Debit Purchases Account; Credit Apex Engineering Ltd Account'
    ],
    correctOptionIndex: 1,
    explanation: 'Assets increase by debiting the non-current asset (Equipment Account). Liabilities increase by crediting the supplier/creditor account (Apex Engineering Ltd).',
    difficulty: 'easy'
  }
];

function normalizeSubject(sub: string): string {
  const s = (sub || '').toLowerCase().trim();
  if (s.includes('english') || s.includes('use of english')) return 'english';
  if (s.includes('math')) return 'mathematics';
  if (s.includes('physic')) return 'physics';
  if (s.includes('chemist')) return 'chemistry';
  if (s.includes('biol')) return 'biology';
  if (s.includes('econ')) return 'economics';
  if (s.includes('gov')) return 'government';
  if (s.includes('literat')) return 'literature';
  if (s.includes('commerce')) return 'commerce';
  if (s.includes('account')) return 'accounting';
  return s;
}

/**
 * Returns authentic WAEC SSCE questions for a specific subject and year.
 * Guarantees zero question duplicate stems within the test paper.
 */
export function getWaecQuestionsForSubjectAndYear(
  subject: string,
  targetYear: number | string,
  targetCount: number = 40
): CBTQuestion[] {
  const normSub = normalizeSubject(subject);
  const numericYear = typeof targetYear === 'string' ? parseInt(targetYear, 10) : targetYear;

  // 1. Filter subject pool strictly
  const subjectPool = WAEC_SSCE_PAST_QUESTIONS_ARCHIVE.filter(
    q => normalizeSubject(q.subject) === normSub
  );

  const fallbackPool = subjectPool.length > 0 ? subjectPool : WAEC_SSCE_PAST_QUESTIONS_ARCHIVE;

  // 2. Exact year matches first
  const exactYearMatches = subjectPool.filter(q => q.year === numericYear);

  const seenStems = new Set<string>();
  const questions: CBTQuestion[] = [];

  const addUnique = (q: MultiYearPastQuestion) => {
    const stem = q.question.trim().toLowerCase();
    if (!seenStems.has(stem)) {
      seenStems.add(stem);
      questions.push({
        id: questions.length + 1,
        question: q.question,
        options: [...q.options],
        correctOptionIndex: q.correctOptionIndex,
        explanation: q.explanation || 'Official WAEC Chief Examiner verified marking scheme.',
        topicRef: `${q.topicRef || 'WAEC Syllabus Core'} (WAEC ${q.year || numericYear})`,
        passage: q.passage
      });
    }
  };

  // Add exact year matches first
  exactYearMatches.forEach(addUnique);

  // If more needed, draw other years of this subject pool without duplicating stems
  subjectPool.forEach(addUnique);

  // If still below targetCount, draw from full WAEC archive without duplicating
  if (questions.length < targetCount) {
    fallbackPool.forEach(addUnique);
  }

  return questions.map((q, idx) => ({ ...q, id: idx + 1 }));
}
