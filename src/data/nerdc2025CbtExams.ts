import { CBTExam, CBTQuestion, NigerianClassLevel } from '../types';

const LIVESTOCK_JSS_QUESTIONS: CBTQuestion[] = [
  {
    id: 1,
    question: 'Which goat breed native to northern Nigeria is globally prized for producing premium Morocco leather?',
    options: [
      'West African Dwarf Goat',
      'Red Sokoto (Maradi) Goat',
      'Saanen Dairy Goat',
      'Sahel Long-Legged Goat'
    ],
    correctOptionIndex: 1,
    explanation: 'Red Sokoto (Maradi) goats yield fine-grained skins famously traded internationally as Morocco leather.',
    topicRef: 'Livestock Breeds in Nigeria'
  },
  {
    id: 2,
    question: 'When day-old chicks huddle tightly directly under the brooder heat source, what management correction is required?',
    options: [
      'Turn off the heaters immediately',
      'Increase brooder temperature and block cold draughts',
      'Spread fine sawdust over drinkers',
      'Reduce clean drinking water'
    ],
    correctOptionIndex: 1,
    explanation: 'Huddling under the heat source indicates chicks are cold or experiencing cold wind draughts.',
    topicRef: 'Poultry Brooding & Housing'
  },
  {
    id: 3,
    question: 'Bloody droppings and ruffled feathers in poultry kept on damp litter are classic signs of:',
    options: [
      'Newcastle Disease',
      'Coccidiosis',
      'Fowl Pox',
      'Tick Fever'
    ],
    correctOptionIndex: 1,
    explanation: 'Coccidiosis is caused by Eimeria protozoa thriving in wet litter, damaging intestinal linings and causing bloody droppings.',
    topicRef: 'Livestock Diseases & Biosecurity'
  },
  {
    id: 4,
    question: 'Why are crushed oyster shells or bone meal added to layers poultry mash?',
    options: [
      'To turn egg yolks dark red',
      'To supply calcium and phosphorus for strong eggshells',
      'To serve as a viral antibiotic',
      'To increase feather pigmentation'
    ],
    correctOptionIndex: 1,
    explanation: 'Laying hens require high dietary calcium from oyster shells or bone meal to form hard, crack-resistant eggshells.',
    topicRef: 'Animal Nutrition & Ration Formulation'
  },
  {
    id: 5,
    question: 'How do snail farmers prevent soldier ants from invading outdoor concrete snaileries?',
    options: [
      'Spray raw petrol directly on the snails',
      'Construct surrounding water or spent-oil moat channels around the pen',
      'Keep the pen completely dry without soil',
      'House snails alongside free-range chickens'
    ],
    correctOptionIndex: 1,
    explanation: 'Moats filled with water or spent engine oil create a physical barrier that blocks soldier ants from reaching snails.',
    topicRef: 'Micro-Livestock & Heliculture'
  }
];

const LIVESTOCK_SS_QUESTIONS: CBTQuestion[] = [
  {
    id: 1,
    question: 'Which compartment of the four-chambered ruminant stomach is called the "true stomach" because it secretes HCl and pepsin?',
    options: ['Rumen', 'Reticulum', 'Omasum', 'Abomasum'],
    correctOptionIndex: 3,
    explanation: 'The abomasum functions analogously to a monogastric stomach, secreting hydrochloric acid and gastric enzymes.',
    topicRef: 'Ruminant Digestive Physiology'
  },
  {
    id: 2,
    question: 'In poultry digestion, whole grains are mechanically ground with the aid of ingested grit inside the:',
    options: ['Crop', 'Proventriculus', 'Gizzard (Ventriculus)', 'Cloaca'],
    correctOptionIndex: 2,
    explanation: 'Birds lack teeth; the thick muscular gizzard grinds soaked grains using swallowed grit stones.',
    topicRef: 'Avian Digestive System'
  },
  {
    id: 3,
    question: 'A broiler farmer harvests 2,000 kg of live chicken weight after feeding 3,600 kg of mash. What is the Feed Conversion Ratio (FCR)?',
    options: ['0.55', '1.80', '2.50', '5.60'],
    correctOptionIndex: 1,
    explanation: 'FCR = Total Feed Consumed / Live Weight Gain = 3,600 / 2,000 = 1.80.',
    topicRef: 'Farm Records & Agribusiness'
  },
  {
    id: 4,
    question: 'Which viral disease in poultry presents with twisted neck (torticollis), greenish diarrhoea, and is prevented by Lasota vaccination?',
    options: ['Newcastle Disease', 'Coccidiosis', 'Trypanosomiasis', 'Anthrax'],
    correctOptionIndex: 0,
    explanation: 'Newcastle Disease is a severe viral infection prevented by scheduled Hitchner B1 and Lasota vaccines.',
    topicRef: 'Disease Control & Vaccination'
  },
  {
    id: 5,
    question: 'Crossing a high-yielding exotic Friesian bull with a heat-tolerant White Fulani cow primarily aims to achieve:',
    options: [
      'Inbreeding depression',
      'Heterosis (hybrid vigour)',
      'Genetic uniformity only',
      'Delayed puberty'
    ],
    correctOptionIndex: 1,
    explanation: 'Crossbreeding combines desirable milk yield and tropical adaptation to produce superior hybrid vigour.',
    topicRef: 'Animal Breeding & Artificial Insemination'
  }
];

const CHS_QUESTIONS: CBTQuestion[] = [
  {
    id: 1,
    question: 'Under Section 27 of the 1999 Nigerian Constitution, how many years of continuous residence (or aggregate 15 over 20 years) are required for naturalization?',
    options: ['5 years', '10 years', '15 years', '21 years'],
    correctOptionIndex: 2,
    explanation: 'Chapter III, Section 27 specifies 15 years of continuous residence (or 15 years in aggregate within the preceding 20 years).',
    topicRef: 'Nigerian Citizenship Law'
  },
  {
    id: 2,
    question: 'Which ancient Nigerian civilization provides the earliest Sub-Saharan evidence of iron smelting and terracotta sculpture (c. 500 BC)?',
    options: ['Nok Culture', 'Kanem-Borno', 'Sokoto Caliphate', 'Lagos Colony'],
    correctOptionIndex: 0,
    explanation: 'The Nok terracotta culture across Kaduna/Plateau dates back to c. 500 BC and marks early Nigerian ironworking.',
    topicRef: 'Nigerian Archaeological Heritage'
  },
  {
    id: 3,
    question: 'Which Nigerian agency specifically enforces asset declaration by public office holders to prevent illicit enrichment?',
    options: ['INEC', 'Code of Conduct Bureau (CCB)', 'FRSC', 'NAFDAC'],
    correctOptionIndex: 1,
    explanation: 'The Code of Conduct Bureau (CCB) requires public officers to declare assets before and after assuming office.',
    topicRef: 'Public Integrity & Anti-Corruption'
  },
  {
    id: 4,
    question: 'Under Chapter IV (Section 36) of the Nigerian Constitution, the Right to Fair Hearing guarantees that:',
    options: [
      'Citizens need not obey traffic rules',
      'Every accused person is presumed innocent until proven guilty by a competent court',
      'Public officials are immune from civil trials',
      'Only lawyers can vote in general elections'
    ],
    correctOptionIndex: 1,
    explanation: 'Section 36 enshrines the presumption of innocence and timely trial before an independent, impartial court.',
    topicRef: 'Fundamental Human Rights'
  },
  {
    id: 5,
    question: 'Founded in Lagos in May 1975 with Nigeria as a leading pioneer, which regional bloc promotes West African economic integration and peacekeeping?',
    options: ['ECOWAS', 'OPEC', 'Commonwealth', 'NATO'],
    correctOptionIndex: 0,
    explanation: 'The Economic Community of West African States (ECOWAS) was founded in Lagos in 1975.',
    topicRef: 'Regional & Global Citizenship'
  }
];

const DIGITAL_TECH_JSS_QUESTIONS: CBTQuestion[] = [
  {
    id: 1,
    question: 'How many bits make up one byte of digital information?',
    options: ['2 bits', '4 bits', '8 bits', '16 bits'],
    correctOptionIndex: 2,
    explanation: 'One byte consists of 8 bits, sufficient to encode a single standard text character.',
    topicRef: 'Binary & Data Representation'
  },
  {
    id: 2,
    question: 'In a standard programming flowchart, which geometric shape represents a Decision (Yes/No branch)?',
    options: ['Rectangle', 'Oval', 'Diamond', 'Circle'],
    correctOptionIndex: 2,
    explanation: 'A diamond symbol denotes conditional branching where execution chooses between True/Yes and False/No paths.',
    topicRef: 'Algorithms & Flowcharts'
  },
  {
    id: 3,
    question: 'Which spreadsheet formula correctly calculates the mean test score across cells B2 through B10?',
    options: ['=SUM(B2:B10)', '=AVERAGE(B2:B10)', 'AVERAGE[B2-B10]', '=COUNT(B2:B10)'],
    correctOptionIndex: 1,
    explanation: 'Formulas begin with "=" and =AVERAGE(B2:B10) computes the arithmetic mean of the cell range.',
    topicRef: 'Spreadsheets & Data Analysis'
  },
  {
    id: 4,
    question: 'Which HTML tag defines the largest top-level heading on a web page?',
    options: ['<head>', '<h1>', '<p>', '<title>'],
    correctOptionIndex: 1,
    explanation: '<h1> renders the primary top-level visible heading inside an HTML document body.',
    topicRef: 'Web Design Foundations'
  },
  {
    id: 5,
    question: 'What should you do if a stranger messages claiming to be from your bank and asks for your 6-digit OTP code?',
    options: [
      'Share only the first three digits',
      'Refuse immediately and never share OTPs or PINs',
      'Post the code on social media to verify',
      'Click any login link they send'
    ],
    correctOptionIndex: 1,
    explanation: 'Legitimate financial and learning platforms never ask for your One-Time Password (OTP) or secret PIN.',
    topicRef: 'Cyber Hygiene & Online Safety'
  }
];

const DIGITAL_TECH_SS_QUESTIONS: CBTQuestion[] = [
  {
    id: 1,
    question: 'Which internet protocol translates human-friendly domain names like studentcompanion.com.ng into numerical IP addresses?',
    options: ['SMTP', 'DNS (Domain Name System)', 'FTP', 'USB'],
    correctOptionIndex: 1,
    explanation: 'DNS acts like the phonebook of the internet, resolving domain names to server IP addresses.',
    topicRef: 'Networks & Internet Architecture'
  },
  {
    id: 2,
    question: 'In Python programming, which keyword defines a reusable function?',
    options: ['func', 'def', 'define', 'lambda_fn'],
    correctOptionIndex: 1,
    explanation: 'Python functions are declared using the def keyword followed by the function name and parentheses.',
    topicRef: 'Python Programming'
  },
  {
    id: 3,
    question: 'In a relational database, what is the primary role of a Primary Key?',
    options: [
      'To encrypt user passwords',
      'To uniquely identify every record (row) in a table',
      'To sort text alphabetically only',
      'To delete duplicate columns automatically'
    ],
    correctOptionIndex: 1,
    explanation: 'A primary key guarantees row uniqueness and cannot contain NULL or duplicate values.',
    topicRef: 'Relational Databases & SQL'
  },
  {
    id: 4,
    question: 'Which cloud computing model delivers ready-to-use software applications directly through a web browser (such as online classrooms)?',
    options: ['IaaS', 'SaaS (Software as a Service)', 'BIOS', 'LAN'],
    correctOptionIndex: 1,
    explanation: 'Software as a Service (SaaS) hosts complete end-user applications in the cloud accessible via browsers or mobile apps.',
    topicRef: 'Cloud Computing & Digital Entrepreneurship'
  },
  {
    id: 5,
    question: 'Why must students fact-check generative AI answers before submitting academic work?',
    options: [
      'AI models can hallucinate inaccurate citations or calculation steps',
      'AI tools delete textbook files automatically',
      'AI responses cannot display English text',
      'Fact-checking is only required for hardware repairs'
    ],
    correctOptionIndex: 0,
    explanation: 'Generative AI predicts likely text patterns and may occasionally produce plausible-sounding inaccuracies.',
    topicRef: 'AI Literacy & Ethics'
  }
];

const SOCIAL_CITIZENSHIP_JSS_QUESTIONS: CBTQuestion[] = [
  {
    id: 1,
    question: 'On the Nigerian Coat of Arms, what does the silver Y-shaped band represent?',
    options: [
      'Nigeria’s federal highways',
      'The confluence of Rivers Niger and Benue',
      'Crude oil pipelines in the Niger Delta',
      'Ancient trade caravans'
    ],
    correctOptionIndex: 1,
    explanation: 'The silver wavy Y-band symbolizes the meeting of Rivers Niger and Benue at Lokoja.',
    topicRef: 'National Symbols & Unity'
  },
  {
    id: 2,
    question: 'Which Nigerian federal agency is primarily responsible for highway traffic regulation, road safety education, and licensing enforcement?',
    options: ['FRSC', 'EFCC', 'CBN', 'NIPOST'],
    correctOptionIndex: 0,
    explanation: 'The Federal Road Safety Corps (FRSC) oversees traffic safety, driver compliance, and road accident reduction.',
    topicRef: 'Road Safety & Civic Duties'
  },
  {
    id: 3,
    question: 'Which peaceful conflict resolution method involves a neutral third party guiding disputing students or neighbours toward agreement?',
    options: ['Mob action', 'Mediation', 'Boycott', 'Retaliation'],
    correctOptionIndex: 1,
    explanation: 'Mediation engages a neutral facilitator to help conflicting parties reach a mutually acceptable solution.',
    topicRef: 'Conflict Resolution & Peacebuilding'
  },
  {
    id: 4,
    question: 'On the Nigerian National Flag, the two green stripes stand for:',
    options: [
      'Mineral oil and natural gas',
      'Nigeria’s fertile agricultural wealth and natural resources',
      'Peace and diplomacy only',
      'Military strength'
    ],
    correctOptionIndex: 1,
    explanation: 'Green symbolizes Nigeria’s rich agriculture and natural vegetation; white stands for peace and unity.',
    topicRef: 'Unity in Diversity'
  }
];

const TRADE_ELECTIVES_QUESTIONS: CBTQuestion[] = [
  {
    id: 1,
    question: 'In a solar PV system, which component converts Direct Current (DC) from batteries into 220V–240V Alternating Current (AC) for appliances?',
    options: ['Charge Controller', 'Inverter', 'Photovoltaic Cell', 'DC Fuse'],
    correctOptionIndex: 1,
    explanation: 'An inverter transforms stored DC battery voltage into standard AC mains electricity.',
    topicRef: 'Solar PV Installation & Maintenance'
  },
  {
    id: 2,
    question: 'Before unplugging an internal screen flex cable during smartphone repair, what must a technician disconnect first?',
    options: ['The SIM tray', 'The battery connector', 'The speaker mesh', 'The volume button'],
    correctOptionIndex: 1,
    explanation: 'Disconnecting the battery prevents accidental short circuits that can blow display backlight filters or ICs.',
    topicRef: 'Computer Hardware & GSM Repairs'
  },
  {
    id: 3,
    question: 'Which seam encloses raw fabric edges completely inside two stitching lines, making it ideal for lightweight sheer garments?',
    options: ['Raw hem', 'French seam', 'Basting tack', 'Whip stitch'],
    correctOptionIndex: 1,
    explanation: 'A French seam conceals raw edges inside a tidy double-stitched fold without requiring an overlock machine.',
    topicRef: 'Fashion Design & Garment Making'
  },
  {
    id: 4,
    question: 'Why are tomato and pepper seedlings transplanted from nursery beds late in the afternoon?',
    options: [
      'To maximize noon sun exposure',
      'To reduce transpiration water loss and transplant shock under cooler temperatures',
      'Because insects sleep permanently at 5 PM',
      'To wash away fertilizer'
    ],
    correctOptionIndex: 1,
    explanation: 'Cool late-afternoon temperatures minimize wilting and allow roots to anchor overnight before midday sun.',
    topicRef: 'Horticulture & Crop Production'
  },
  {
    id: 5,
    question: 'In salon cosmetology, sterilizing clipper blades and combs between every client primarily prevents:',
    options: [
      'Hair shine loss',
      'Cross-infection of fungal scalp conditions and blood-borne pathogens',
      'Electric motor overheating',
      'Dry shea butter oxidation'
    ],
    correctOptionIndex: 1,
    explanation: 'Proper sanitization and sterilization eliminate fungi, bacteria, and blood-borne pathogens between clients.',
    topicRef: 'Beauty & Cosmetology Hygiene'
  }
];

const JSS_CLASSES: NigerianClassLevel[] = ['JSS 1', 'JSS 2', 'JSS 3'];
const SS_CLASSES: NigerianClassLevel[] = ['SS 1', 'SS 2', 'SS 3'];

export const NERDC_2025_CBT_EXAMS: CBTExam[] = [
  // Livestock Farming across JSS 1–3 & BECE + SS 1–3 & WAEC
  ...JSS_CLASSES.map(
    (cls): CBTExam => ({
      id: `livestock-${cls.toLowerCase().replace(' ', '')}-drill`,
      examType: cls === 'JSS 3' ? 'BECE' : 'TERM_MOCK',
      title:
        cls === 'JSS 3'
          ? 'BECE 2025 NERDC Livestock Farming Master Drill'
          : `${cls} Livestock Farming: Poultry, Ruminants & Biosecurity`,
      subject: 'Livestock Farming',
      classLevel: cls,
      durationMinutes: 10,
      year: 2025,
      xpReward: 260,
      questions: LIVESTOCK_JSS_QUESTIONS
    })
  ),
  ...SS_CLASSES.map(
    (cls): CBTExam => ({
      id: `livestock-${cls.toLowerCase().replace(' ', '')}-drill`,
      examType: cls === 'SS 3' ? 'WAEC' : 'TERM_MOCK',
      title:
        cls === 'SS 3'
          ? 'WAEC SSCE Livestock Farming: Nutrition, Genetics & Value Chains'
          : `${cls} Livestock Farming: Physiology & Ration Formulation`,
      subject: 'Livestock Farming',
      classLevel: cls,
      durationMinutes: 12,
      year: 2025,
      xpReward: 320,
      questions: LIVESTOCK_SS_QUESTIONS
    })
  ),

  // Citizenship and Heritage Studies (CHS) across SS 1–3
  ...SS_CLASSES.map(
    (cls): CBTExam => ({
      id: `chs-${cls.toLowerCase().replace(' ', '')}-drill`,
      examType: cls === 'SS 3' ? 'WAEC' : 'TERM_MOCK',
      title:
        cls === 'SS 3'
          ? 'WAEC 2025 NERDC Citizenship & Heritage Studies (CHS) Mock'
          : `${cls} Citizenship & Heritage Studies (CHS): Constitution & Heritage`,
      subject: 'Citizenship and Heritage Studies (CHS)',
      classLevel: cls,
      durationMinutes: 12,
      year: 2025,
      xpReward: 310,
      questions: CHS_QUESTIONS
    })
  ),

  // Digital Technologies across JSS 1–3 & SS 1–3
  ...JSS_CLASSES.map(
    (cls): CBTExam => ({
      id: `digital-tech-${cls.toLowerCase().replace(' ', '')}-drill`,
      examType: cls === 'JSS 3' ? 'BECE' : 'TERM_MOCK',
      title:
        cls === 'JSS 3'
          ? 'BECE 2025 NERDC Digital Technologies: Coding, Spreadsheets & Web'
          : `${cls} Digital Technologies: Binary, Flowcharts & Cyber Safety`,
      subject: 'Digital Technologies',
      classLevel: cls,
      durationMinutes: 10,
      year: 2025,
      xpReward: 270,
      questions: DIGITAL_TECH_JSS_QUESTIONS
    })
  ),
  ...SS_CLASSES.map(
    (cls): CBTExam => ({
      id: `digital-tech-${cls.toLowerCase().replace(' ', '')}-drill`,
      examType: cls === 'SS 3' ? 'WAEC' : 'TERM_MOCK',
      title:
        cls === 'SS 3'
          ? 'WAEC 2025 NERDC Digital Technologies: Python, SQL, Cloud & AI'
          : `${cls} Digital Technologies: Programming, Databases & Security`,
      subject: 'Digital Technologies',
      classLevel: cls,
      durationMinutes: 12,
      year: 2025,
      xpReward: 320,
      questions: DIGITAL_TECH_SS_QUESTIONS
    })
  ),

  // Social and Citizenship Studies across JSS 1–3
  ...JSS_CLASSES.map(
    (cls): CBTExam => ({
      id: `social-citizenship-${cls.toLowerCase().replace(' ', '')}-drill`,
      examType: cls === 'JSS 3' ? 'BECE' : 'TERM_MOCK',
      title:
        cls === 'JSS 3'
          ? 'BECE 2025 NERDC Social & Citizenship Studies Drill'
          : `${cls} Social & Citizenship Studies: Symbols, Safety & Peace`,
      subject: 'Social and Citizenship Studies',
      classLevel: cls,
      durationMinutes: 10,
      year: 2025,
      xpReward: 250,
      questions: SOCIAL_CITIZENSHIP_JSS_QUESTIONS
    })
  ),

  // Optional 2025 NERDC Trade Electives Practice Drills
  ...[...JSS_CLASSES, ...SS_CLASSES].map(
    (cls): CBTExam => ({
      id: `nerdc-trade-${cls.toLowerCase().replace(' ', '')}-drill`,
      examType: cls === 'JSS 3' ? 'BECE' : cls === 'SS 3' ? 'WAEC' : 'TERM_MOCK',
      title: `${cls} 2025 NERDC Trade Skills: Solar PV, GSM, Fashion & Horticulture`,
      subject: 'Solar PV Installation and Maintenance',
      classLevel: cls,
      durationMinutes: 10,
      year: 2025,
      xpReward: 280,
      questions: TRADE_ELECTIVES_QUESTIONS
    })
  )
];
