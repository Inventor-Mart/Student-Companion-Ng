import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { NIGERIAN_CURRICULUM_TOPICS, OFFICIAL_SUBJECTS_BY_CLASS } from '../../data/curriculumData';
import { NigerianClassLevel, CurriculumTopic, AcademicStream } from '../../types';
import { cleanMathText } from '../../utils/mathFormatter';
import { normalizeSubjectKey, resolveAdminLessonNote } from '../../services/lessonNoteService';
import { calculateRealisticStudyMinutes } from '../../utils/studyDuration';
import { getNerdcTermAccessStatus } from '../../utils/referralPromoPolicy';
import { getSubjectVisualTheme } from '../../utils/subjectThemes';
import {
  applySchoolCurriculumToSubjectList,
  getSubjectCurriculumTag,
  NERDC_2025_OPTIONAL_TRADES
} from '../../data/nerdc2025Catalog';
import {
  getSoundMuted,
  playSound,
  toggleSoundMuted
} from '../../utils/audioSynthesis';
import {
  Search,
  BookOpen,
  ArrowLeft,
  ArrowRight,
  Download,
  Check,
  Clock,
  WifiOff,
  Layers,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  FolderOpen,
  Atom,
  Lock,
  Unlock,
  Volume2,
  VolumeX,
  X,
  ShieldCheck
} from 'lucide-react';

// Subject syllabus metadata with authentic Nigerian NERDC curriculum topics
const SUBJECT_CURRICULUM_METADATA: Record<
  string,
  { topic: string; subtopics: string[]; summary: string; takeaways: string[] }
> = {
  'Home Economics': {
    topic: 'Food & Nutrition: Nigerian Meal Planning & Food Preservation',
    subtopics: [
      'Food Groups & Nutrient Sources (Yam, Cassava, Beans, Palm Oil)',
      'Kitchen Hygiene & Food Poisoning Prevention',
      'Principles of Sewing & Garment Construction',
      'Family Budgeting & Consumer Rights'
    ],
    summary:
      'Essential practical skills for family living, meal planning with indigenous foods, sanitation, and home management.',
    takeaways: [
      'A balanced Nigerian meal pairs staples with indigenous proteins and vegetables.',
      'Proper refrigeration and sun drying preserve perishable food items.'
    ]
  },
  History: {
    topic: 'Early Centers of Nigerian Civilization: Nok, Igbo-Ukwu, Ife & Benin',
    subtopics: [
      'Nok Terracotta Sculptures & Iron Smelting Culture',
      'Igbo-Ukwu Bronze Casting & Lost-Wax Technique',
      'Kingdom of Benin & The Oba’s Royal Court',
      'Trans-Saharan Trade Routes & Pre-Colonial Empires'
    ],
    summary:
      'Chronological exploration of Nigerian archaeological marvels, sovereign kingdoms, and regional trade prior to colonial contact.',
    takeaways: [
      'Nok terracotta culture in central Nigeria dates back to 500 BC.',
      'Igbo-Ukwu demonstrated master-level lost-wax metallurgy by the 9th century AD.'
    ]
  },
  'Social Studies (SOS)': {
    topic: 'Social Issues in Nigeria: Culture, Road Safety & Anti-Corruption',
    subtopics: [
      'Components of Nigerian Culture (Material & Non-Material)',
      'Family as the Primary Agent of Socialization',
      'Road Safety Rules & The Role of FRSC',
      'Preventing Drug Abuse & Cultism in Schools'
    ],
    summary:
      'Understanding societal values, civic responsibilities, traffic safety, and communal coexistence across Nigeria.',
    takeaways: [
      'Culture shapes human identity, beliefs, language, and moral conduct.',
      'Adherence to traffic laws and civic integrity protects public safety.'
    ]
  },
  'Cultural and Creative Arts (CCA)': {
    topic: 'Visual & Performing Arts: Nigerian Crafts, Motifs & Drama',
    subtopics: [
      'Traditional Fabric Arts (Adire, Aso-Oke & Akwete Weaving)',
      'Principles of Design (Balance, Rhythm, Proportion, Contrast)',
      'Nigerian Folk Music & Traditional Musical Instruments (Dundun, Ogene)',
      'Elements of Drama (Script, Actor, Audience, Stage)'
    ],
    summary:
      'Hands-on exploration of Nigerian indigenous art forms, textile decoration, music traditions, and theatre.',
    takeaways: [
      'Adire uses resist-dyeing methods with cassava paste or raffia.',
      'The talking drum (Gangan/Dundun) communicates tonal messages in traditional ceremonies.'
    ]
  },
  'Physical and Health Education (PHE)': {
    topic: 'Athletics, Personal Hygiene & First Aid Management',
    subtopics: [
      'Track Events (Sprints, Relays, Hurdles) vs Field Events',
      'Personal Hygiene & Posture Correction in Adolescence',
      'First Aid Treatment for Bleeding, Sprains & Fractures',
      'Prevention of Communicable & Non-Communicable Diseases'
    ],
    summary:
      'Physical fitness routines, athletic rules, safety protocols, and biological fundamentals of adolescent hygiene.',
    takeaways: [
      'Baton exchange in relay races requires flawless non-visual coordination in the changeover box.',
      'Prompt RICE treatment (Rest, Ice, Compression, Elevation) limits soft-tissue injuries.'
    ]
  },
  'Literature-in-English': {
    topic: 'Literary Genres & African Prose: Themes and Dramatic Devices',
    subtopics: [
      'Prose, Poetry, and Drama: Distinctions & Elements',
      'Figures of Speech: Metaphor, Simile, Irony, Hyperbole, Personification',
      'Characterization & Theme Analysis in African Novels',
      'Poetic Forms: Sonnets, Odes, Elegies, and Ballads'
    ],
    summary:
      'Critical study of literary works, poetic meters, metaphorical devices, and celebrated African and non-African texts.',
    takeaways: [
      'Drama is meant to be performed on stage through dialogue and action.',
      'Symbolism allows authors to convey deeper political and social critique.'
    ]
  },
  'Civic Education': {
    topic: 'Citizenship, Fundamental Rights & Electoral Integrity',
    subtopics: [
      'Acquisition of Nigerian Citizenship (Birth, Registration, Naturalization)',
      'Fundamental Human Rights in Chapter IV of 1999 Constitution',
      'Democratic Institutions & INEC Voting Procedures',
      'Combating Human Trafficking (NAPTIP) & Cultism'
    ],
    summary:
      'The legal framework of Nigerian democracy, civil liberties, citizen obligations, and national integrity agencies.',
    takeaways: [
      'Fundamental human rights are universal but subject to state emergency laws.',
      'Free and fair elections safeguard national peace and democratic consolidation.'
    ]
  },
  'Christian Religious Studies (CRS)': {
    topic: 'The Sovereignty of God, Creation & The Beatitudes',
    subtopics: [
      'God the Creator of the Universe (Genesis Account)',
      'The Call of Abraham and The Covenant of Faith',
      'The Ministry of Jesus Christ & Parables of the Kingdom',
      'The Beatitudes: Living the Sermon on the Mount'
    ],
    summary:
      'Spiritual, moral, and historical foundations of the Christian faith, prophetic leadership, and gospel teachings.',
    takeaways: [
      'Abraham obeyed God’s calling by faith, leaving his homeland.',
      'The Beatitudes outline spiritual virtues of humility, mercy, and peacemaking.'
    ]
  },
  'Computer Studies': {
    topic: 'Computer Hardware, System Software & Safe Internet Usage',
    subtopics: [
      'Input, Processing, Storage & Output Architecture',
      'Operating Systems (Windows, Linux, Android) & File Systems',
      'Networking Basics: LAN, WAN, and The World Wide Web',
      'Cyber Hygiene, Password Security & Malware Prevention'
    ],
    summary:
      'Comprehensive foundation in computing devices, memory hierarchies, software classifications, and online safety.',
    takeaways: [
      'RAM is volatile primary memory; SSDs and hard disks offer permanent non-volatile storage.',
      'Strong passphrases and two-factor authentication prevent unauthorized account access.'
    ]
  },
  'Business Studies': {
    topic: 'Bookkeeping Fundamentals: The Ledger & Principles of Double Entry',
    subtopics: [
      'The Double-Entry Rule (Debit the Receiver, Credit the Giver)',
      'Cash Books (Single, Two-Column, and Three-Column)',
      'Office Equipment & Business Communication Etiquette',
      'Consumer Protection & Rights in the Nigerian Marketplace'
    ],
    summary:
      'Financial record-keeping, ledger posting, cash management, and modern commercial office procedures.',
    takeaways: [
      'Every debit entry must have a corresponding credit entry.',
      'The trial balance checks the arithmetical accuracy of ledger accounts.'
    ]
  },
  'Basic Technology': {
    topic: 'Technical Drawing, Hand Tools & Engineering Materials',
    subtopics: [
      'Drawing Instruments (T-Square, Set-Squares, Compass, Scale Rule)',
      'Woodworking Hand Tools (Saws, Planes, Chisels) & Safety Rules',
      'Metalwork Bench Tools and Measuring Calipers',
      'Properties of Plastics, Ceramics, Rubber, and Composites'
    ],
    summary:
      'Foundations of technical draughtsmanship, workshop tool maintenance, and engineering material science.',
    takeaways: [
      'Lines of symmetry and projection lines follow standard engineering conventions.',
      'Regular oiling and proper storage preserve cutting edges on workshop hand tools.'
    ]
  },
  'Basic Science': {
    topic: 'Energy Transformations, Ecology & Human Body Systems',
    subtopics: [
      'Forms of Energy (Kinetic, Potential, Thermal, Electrical)',
      'Energy Conversion in Hydroelectric and Solar Systems in Nigeria',
      'Ecosystems, Food Chains & Biotic/Abiotic Interactions',
      'The Human Digestive System: Organs, Enzymes & Absorption'
    ],
    summary:
      'Exploration of physical and biological phenomena, energy conservation, ecological balances, and human physiology.',
    takeaways: [
      'Energy cannot be created or destroyed; it only changes form (Law of Conservation of Energy).',
      'Enzymes like amylase, pepsin, and lipase break down macronutrients into absorbable units.'
    ]
  },
  'Agricultural Science': {
    topic: 'Soil Fertility, Crop Husbandry & Animal Production',
    subtopics: [
      'Soil Formation, Texture & Fertility Management (NPK Fertilizers)',
      'Agronomy of Major Nigerian Cash Crops (Cocoa, Oil Palm, Cassava)',
      'Farm Animal Anatomy & Monogastric vs Ruminant Digestion',
      'Agricultural Marketing Systems & Export Standards'
    ],
    summary:
      'Scientific crop farming, soil conservation, livestock husbandry, and modern agribusiness management across West Africa.',
    takeaways: [
      'Legumes fix atmospheric nitrogen into the soil through root nodule bacteria (Rhizobium).',
      'Ruminants (cattle, sheep, goats) possess a 4-chambered stomach to digest cellulose.'
    ]
  },
  'English Language': {
    topic: 'Advanced Lexis & Structure: Concord, Idioms & Essay Writing',
    subtopics: [
      'Subject-Verb Agreement (Rules of Concord & Exceptions)',
      'Oral English: Vowel Contrasts (/iː/ vs /ɪ/, /æ/ vs /ɑː/) and Word Stress',
      'Expository & Argumentative Essay Composition Frameworks',
      'Reading Comprehension Strategies & Summary Writing Skills'
    ],
    summary:
      'Comprehensive grammatical precision, phonetics, essay organization, and summary techniques for WAEC/NECO/JAMB.',
    takeaways: [
      'Singular subjects take singular verbs; plural subjects take plural verbs.',
      'Summary writing requires extracting central propositions while eliminating ornamental examples.'
    ]
  },
  Mathematics: {
    topic: 'Quadratic Equations, Plane Geometry & Circle Theorems',
    subtopics: [
      'Solving Quadratics by Factorization, Formula & Completing the Square',
      'Circle Theorems (Angle subtended at center, Cyclic quadrilaterals)',
      'Trigonometric Ratios (SOH CAH TOA) & Angles of Elevation/Depression',
      'Statistics: Mean, Median, Mode & Cumulative Frequency Curves (Ogive)'
    ],
    summary:
      'Algebraic problem solving, rigorous geometric proofs, spatial trigonometry, and data analytics.',
    takeaways: [
      'The quadratic formula $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ solves any quadratic equation.',
      'Opposite angles of a cyclic quadrilateral always sum to $180^\\circ$.'
    ]
  },
  'Further Mathematics': {
    topic: 'Differential Calculus: Derivatives, Tangents & Optimization',
    subtopics: [
      'Differentiation from First Principles: $\\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$',
      'Product, Quotient, and Chain Rules',
      'Equations of Tangents and Normals to Curves',
      'Optimization: Maxima, Minima & Points of Inflexion'
    ],
    summary:
      'Rigorous mathematical analysis, calculus derivations, rate of change calculations, and practical curve sketching.',
    takeaways: [
      'The first derivative represents the instantaneous gradient of the tangent line.',
      'Stationary points occur where $\\frac{dy}{dx} = 0$; the sign of $\\frac{d^2y}{dx^2}$ confirms maxima or minima.'
    ]
  },
  Physics: {
    topic: 'Newton’s Laws of Motion, Work, Energy & Projectile Motion',
    subtopics: [
      'Newton’s Three Laws of Motion & Momentum Conservation',
      'Calculations of Work Done, Gravitational Potential & Kinetic Energy',
      'Equations of Uniformly Accelerated Motion & Velocity-Time Graphs',
      'Projectile Motion: Maximum Height, Time of Flight & Range'
    ],
    summary:
      'Fundamental physical mechanics, vector kinematics, forces, and dynamic motion formulas tested in WAEC and JAMB.',
    takeaways: [
      'Force equals rate of change of momentum ($F = ma$).',
      'Maximum horizontal range for a projectile occurs at a $45^\\circ$ launch angle.'
    ]
  },
  Chemistry: {
    topic: 'Atomic Structure, Chemical Bonding & The Mole Concept',
    subtopics: [
      'Electronic Configuration (s, p, d, f orbitals & Hund’s Rule)',
      'Periodic Trends: Ionization Energy, Electronegativity, Atomic Radius',
      'Ionic, Covalent, and Metallic Bonding Characteristics',
      'Stoichiometry & Calculations from Balanced Chemical Equations'
    ],
    summary:
      'Quantum atomic models, periodic table trends, intermolecular bonds, and quantitative chemical stoichiometry.',
    takeaways: [
      'Valence electrons govern chemical reactivity and bond formation.',
      'One mole of any gas occupies $22.4 \\text{ dm}^3$ at standard temperature and pressure (s.t.p).'
    ]
  },
  Biology: {
    topic: 'Cell Biology, Photosynthesis & Human Circulatory System',
    subtopics: [
      'Organelles of Plant vs Animal Cells (Mitochondria, Chloroplasts)',
      'Light and Dark Reactions of Photosynthesis',
      'Components of Blood (RBC, WBC, Platelets, Plasma)',
      'The Double Circulatory System and Cardiac Cycle'
    ],
    summary:
      'Detailed biological systems, cellular energetics, physiological transport mechanisms, and genetic inheritance.',
    takeaways: [
      'Chloroplasts capture solar photons to synthesize glucose during the light-dependent stage.',
      'The left ventricle possesses the thickest muscular wall to pump oxygenated blood systemically.'
    ]
  },
  'Data Processing': {
    topic: 'Database Management Systems, Relational Tables & SQL Basics',
    subtopics: [
      'Relational Database Concepts (Tables, Records, Fields, Primary Keys)',
      'Creating Tables & Form Design in Microsoft Access / SQLite',
      'Structured Query Language (SQL: SELECT, INSERT, UPDATE, DELETE)',
      'Data Security, Cloud Backups & Computer Ethics'
    ],
    summary:
      'Modern IT data architectures, relational query construction, spreadsheet analytics, and information protection.',
    takeaways: [
      'A primary key uniquely identifies each record in a database table.',
      'SQL is the global industry standard language for managing relational data.'
    ]
  },
  Geography: {
    topic: 'Map Reading, Nigerian Physical Topography & Climate Zones',
    subtopics: [
      'Contour Lines, Gradient, Intervisibility & Relief Features',
      'Drainage Basins of Nigeria (River Niger, Benue & Lake Chad)',
      'Climatic Belts: Tropical Rainforest, Guinea, Sudan & Sahel Savanna',
      'Mineral Resources & Industrial Belts across Nigerian States'
    ],
    summary:
      'Topographical map analysis, contour interpretation, geomorphology, and economic geography of Nigeria.',
    takeaways: [
      'Closely spaced contour lines indicate steep slopes; wide spacing denotes gentle gradients.',
      'Rainfall in Nigeria decreases progressively from the southern coast to the arid northern borders.'
    ]
  },
  Economics: {
    topic: 'Price Mechanism, Market Structures & Nigerian Monetary Policy',
    subtopics: [
      'Law of Demand and Supply & Equilibrium Price Determination',
      'Elasticity of Demand (Price, Income, Cross Elasticity)',
      'Market Structures: Perfect Competition vs Monopolistic Competition & Monopoly',
      'National Income Accounting (GDP, GNP) & Inflation Control in Nigeria'
    ],
    summary:
      'Microeconomic market dynamics, pricing power, macroeconomic indicators, and central banking monetary instruments.',
    takeaways: [
      'In the long run, perfect competition yields zero economic profit ($P = MC = \\text{minimum ATC}$).',
      'The Central Bank of Nigeria uses the Monetary Policy Rate (MPR) to regulate inflation and money supply.'
    ]
  },
  Government: {
    topic: 'Constitutional History of Nigeria, Federalism & Public Administration',
    subtopics: [
      'Colonial Constitutions (Clifford 1922, Richards 1946, Macpherson 1951, Lyttelton 1954)',
      'Independence 1960 and Republican 1963 Constitutions',
      'Structure and Separation of Powers (Executive, Legislature, Judiciary)',
      'Federalism in Nigeria: Resource Control, Revenue Allocation & Local Governments'
    ],
    summary:
      'Evolution of Nigerian governance, constitutional development, political parties, and public corporation administration.',
    takeaways: [
      'The Clifford Constitution (1922) introduced the elective principle for the first time in Nigeria.',
      'Separation of powers and checks and balances safeguard civil society against executive autocracy.'
    ]
  },
  Commerce: {
    topic: 'Commercial Activities, Banking Systems & International Trade',
    subtopics: [
      'Home Trade (Wholesale vs Retail Channels & Documents)',
      'Functions of Commercial Banks, Credit Creation & Electronic Banking (NIBSS, Remita)',
      'Warehousing, Transportation & Marine/Fire Insurance Principles',
      'Foreign Trade: Export Procedures, Tariffs, Balance of Trade & Payments'
    ],
    summary:
      'Commercial transaction lifecycles, Nigerian banking architecture, cargo logistics, and international commerce.',
    takeaways: [
      'Commercial banks create money through fractional-reserve credit multiplication.',
      'A balance of payments surplus occurs when total export earnings exceed total import expenditures.'
    ]
  },
  'Livestock Farming': {
    topic: '2025 NERDC Entrepreneurship: Commercial Poultry, Ruminant & Rabbit Husbandry',
    subtopics: [
      'Classification of Farm Livestock (Poultry, Sheep, Goats, Cattle, Pigs, Rabbits)',
      'Deep Litter vs Battery Cage Housing & Biosecurity Protocols',
      'Feed Formulation, Ration Balancing & Forage Conservation (Hay & Silage)',
      'Common Livestock Diseases (Newcastle, Coccidiosis, PPR) & Vaccination Schedules'
    ],
    summary:
      'Practical Nigerian livestock production, housing systems, feed compounding, vaccination calendars, and agribusiness record keeping under the 2025 NERDC curriculum.',
    takeaways: [
      'Starter mash provides high crude protein (21–24%) for rapid early chick growth.',
      'Strict biosecurity footbaths and vaccination schedules prevent catastrophic flock mortality.'
    ]
  },
  'Citizenship and Heritage Studies (CHS)': {
    topic: '2025 NERDC Senior Core: Nigerian Constitutional Heritage, Rights & Civic Integrity',
    subtopics: [
      'Pre-Colonial Nigerian Governance Heritage (Oyo, Benin, Kanem-Borno, Igbo Village Democracy)',
      'Chapter IV Fundamental Human Rights & Constitutional Obligations',
      'Rule of Law, Electoral Integrity & INEC Democratic Safeguards',
      'Anti-Corruption Institutions (EFCC, ICPC), Human Rights Defenders & Nation Building'
    ],
    summary:
      'Unified Senior Secondary 2025 NERDC curriculum connecting Nigerian historical heritage with constitutional citizenship, civic duties, and democratic accountability.',
    takeaways: [
      'Citizenship carries both constitutional rights under Chapter IV and civic duties such as tax compliance.',
      'Preserving positive cultural heritage strengthens national unity and ethical leadership.'
    ]
  },
  'Digital Technologies': {
    topic: '2025 NERDC Core: Computational Thinking, Coding, AI Literacy & Cyber Hygiene',
    subtopics: [
      'Hardware Architecture, Binary Logic & Digital Communication Networks',
      'Algorithms, Flowcharts & Introductory Python / Block Programming',
      'Spreadsheet Modeling, Data Visualization & Cloud Collaboration',
      'Cybersecurity, Phishing Prevention & Responsible Artificial Intelligence'
    ],
    summary:
      'Modern 2025 NERDC computing curriculum blending foundational digital literacy, algorithmic problem-solving, safe cloud collaboration, and AI awareness.',
    takeaways: [
      'An algorithm is a finite, unambiguous step-by-step procedure for solving a computational problem.',
      'Multi-factor authentication and verification of AI outputs protect digital citizens from fraud.'
    ]
  },
  'Social and Citizenship Studies': {
    topic: '2025 NERDC Junior Core: Nigerian Culture, Family Values, Safety & Civic Duty',
    subtopics: [
      'Family Socialization, Kinship Networks & Community Harmony',
      'Nigerian Cultural Diversity, National Symbols & Unity in Diversity',
      'Road Safety Regulations, FRSC Guidelines & Drug Abuse Prevention',
      'Honesty, Punctuality & Responsible Junior Citizenship at School'
    ],
    summary:
      '2025 NERDC Junior Secondary fusion of social values, road safety, anti-cultism awareness, and foundational civic responsibility.',
    takeaways: [
      'National symbols such as the Coat of Arms and Green-White-Green flag inspire unity and pride.',
      'Responsible citizenship starts with honesty, safety compliance, and respect for public property.'
    ]
  },
  'Solar PV Installation and Maintenance': {
    topic: '2025 NERDC Trade: Off-Grid Solar Sizing, Inverters & Safe DC/AC Wiring',
    subtopics: [
      'Solar Irradiance, PV Cell Operation & Panel Orientation in Nigeria',
      'Load Auditing, Battery Bank Sizing (Ah) & Depth of Discharge (DoD)',
      'MPPT vs PWM Charge Controllers & Pure Sine Wave Inverter Selection',
      'DC Breakers, Surge Protection, Earthing & Preventive Maintenance'
    ],
    summary:
      'Hands-on renewable energy trade equipping Nigerian students to audit household loads, size LiFePO4 or tubular batteries, and wire safe solar installations.',
    takeaways: [
      'MPPT charge controllers harvest up to 25–30% more energy than PWM units under varying sun.',
      'Always isolate PV arrays with DC breakers before servicing batteries or inverter terminals.'
    ]
  },
  'Computer Hardware and GSM Repairs': {
    topic: '2025 NERDC Trade: PC Assembly, Motherboard Diagnostics & Mobile Phone Servicing',
    subtopics: [
      'ESD Safety, Precision Toolkit & Digital Multimeter Continuity Testing',
      'Laptop/Desktop Architecture: CPU, RAM, NVMe SSD & PSU Troubleshooting',
      'Smartphone Hardware Diagnostics: Screens, Charging Ports & Battery Swaps',
      'Firmware Flashing, Data Backup Hygiene & Repair Workshop Ethics'
    ],
    summary:
      'Vocational hardware diagnostics and GSM servicing course covering ESD protection, multimeter testing, component replacement, and clean firmware recovery.',
    takeaways: [
      'Always wear an anti-static wrist strap and disconnect battery flex cables before probing PCBs.',
      'Measuring voltage and diode-mode resistance with a multimeter pinpoints faulty charging ICs quickly.'
    ]
  },
  'Fashion Design and Garment Making': {
    topic: '2025 NERDC Trade: Pattern Drafting, Garment Construction & Nigerian Textile Styling',
    subtopics: [
      'Accurate Body Measurement, Sloper Blocks & Seam Allowances',
      'Operating & Threading Electric/Treadle Sewing Machines Safely',
      'Cutting & Handling Ankara, Adire, Aso-Oke & Interfacing Fabrics',
      'Neat Finishing: Zippers, Hemming, Pressing & Boutique Costing'
    ],
    summary:
      'Entrepreneurial apparel design trade covering body measurement charts, basic bodice/skirt block drafting, machine stitching, and commercial tailoring.',
    takeaways: [
      'Pressing seams at every assembly stage produces crisp, boutique-grade Nigerian garments.',
      'Accurate grainline alignment prevents Ankara prints and sleeves from twisting after washing.'
    ]
  },
  'Beauty and Cosmetology': {
    topic: '2025 NERDC Trade: Hair Care, Skincare Hygiene, Safe Formulation & Salon Practice',
    subtopics: [
      'Tool Sterilization, Salon Sanitation & Client Consultation Standards',
      'Scalp Physiology, Natural Hair Braiding & Conditioning Regimens',
      'Skin Types, Shea Butter Formulations & Safe Cosmetic Ingredients',
      'Manicure/Pedicure Safety & Beauty Studio Entrepreneurship'
    ],
    summary:
      'Professional cosmetology trade focused on infection control, Nigerian hair and skincare science, natural oil blending, and ethical salon management.',
    takeaways: [
      'Disinfecting combs, clippers, and tweezers between every client prevents fungal and bacterial spread.',
      'Patch-testing skincare blends protects sensitive skin from allergic reactions.'
    ]
  },
  'Horticulture and Crop Production': {
    topic: '2025 NERDC Trade: Vegetable Nurseries, Grafting, Drip Irrigation & Agribusiness',
    subtopics: [
      'Nursery Bed Preparation, Seed Viability & Transplanting (Tomatoes, Pepper, Ugu)',
      'Vegetative Propagation: Budding, Grafting & Air Layering in Fruit Trees',
      'Drip Irrigation, Organic Composting & Integrated Pest Management (IPM)',
      'Post-Harvest Grading, Cold Storage & Market Linkage Strategies'
    ],
    summary:
      'High-value market gardening and nursery management trade teaching year-round vegetable production, fruit tree grafting, and post-harvest value addition.',
    takeaways: [
      'Hardening off seedlings 5–7 days before transplanting drastically lowers field shock losses.',
      'Drip irrigation delivers water directly to root zones, cutting evaporation and weed growth.'
    ]
  }
};

interface SchemeOfWorkHubProps {
  adminDirectoryMode?: boolean;
}

export const SchemeOfWorkHub: React.FC<SchemeOfWorkHubProps> = ({ adminDirectoryMode = false }) => {
  const {
    openNoteReader,
    student,
    toggleDownloadNote,
    isOffline,
    setActiveStudentTab,
    openStudentSubscriptionModal,
    checkStudentFeatureAccess,
    adminLessonNotes,
    isSuperAdmin,
    effectiveTermBypass,
    setAdminTermLockOverride,
    schoolCurriculumSettings
  } = useApp();

  const shouldReduceMotion = useReducedMotion();
  const canBrowseAllClasses = Boolean(adminDirectoryMode && isSuperAdmin);
  const enrolledClass: NigerianClassLevel =
    student.classLevel === 'University Aspirant' ? 'SS 3' : student.classLevel || 'JSS 1';

  const [viewMode, setViewMode] = useState<'class' | 'matrix'>('class');
  const [selectedClass, setSelectedClass] = useState<NigerianClassLevel>(enrolledClass);
  const [selectedStream, setSelectedStream] = useState<'Science' | 'Non-Science' | 'All'>('Science');
  const [selectedTerm, setSelectedTerm] = useState<'1st Term' | '2nd Term' | '3rd Term'>('2nd Term');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [focusedSubject, setFocusedSubject] = useState<{ subject: string; stream: AcademicStream } | null>(null);
  const [activeWeek, setActiveWeek] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(() => getSoundMuted());
  const [showOptionalTrades, setShowOptionalTrades] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && window.localStorage.getItem('sc_show_nerdc_trades') === 'true';
    } catch {
      return false;
    }
  });

  const handleToggleOptionalTrades = () => {
    playSound.tileTap();
    setShowOptionalTrades(prev => {
      const next = !prev;
      try {
        window.localStorage.setItem('sc_show_nerdc_trades', String(next));
      } catch {}
      return next;
    });
  };

  const classLevels: NigerianClassLevel[] = ['JSS 1', 'JSS 2', 'JSS 3', 'SS 1', 'SS 2', 'SS 3'];

  const handleToggleSound = () => {
    const nextMuted = toggleSoundMuted();
    setIsMuted(nextMuted);
    if (!nextMuted) {
      playSound.correct();
    }
  };

  const handleSelectClass = (lvl: NigerianClassLevel) => {
    playSound.tileTap();
    setSelectedClass(lvl);
    setFocusedSubject(null);
    setActiveWeek(1);
    if (lvl.startsWith('JSS')) {
      setSelectedStream('All');
    } else if (selectedStream === 'All') {
      setSelectedStream('Science');
    }
  };

  React.useEffect(() => {
    if (!canBrowseAllClasses && viewMode !== 'class') {
      setViewMode('class');
    }
  }, [canBrowseAllClasses, viewMode]);

  React.useEffect(() => {
    if (!canBrowseAllClasses) {
      if (selectedClass !== enrolledClass) {
        setSelectedClass(enrolledClass);
        setFocusedSubject(null);
        setActiveWeek(1);
      }
      if (enrolledClass.startsWith('JSS') && selectedStream !== 'All') {
        setSelectedStream('All');
      } else if (enrolledClass.startsWith('SS') && selectedStream === 'All') {
        setSelectedStream('Science');
      }
    }
  }, [canBrowseAllClasses, enrolledClass, selectedClass, selectedStream]);

  const getOfficialSubjects = (): { subject: string; stream: AcademicStream }[] => {
    const targetClass = selectedClass === 'University Aspirant' ? 'SS 3' : selectedClass;
    let baseList: { subject: string; stream: AcademicStream }[] = [];

    if (targetClass === 'JSS 1' || targetClass === 'JSS 2' || targetClass === 'JSS 3') {
      baseList = OFFICIAL_SUBJECTS_BY_CLASS[targetClass].map((s: string) => ({
        subject: s,
        stream: 'Junior' as AcademicStream
      }));
    } else {
      const seniorConfig = OFFICIAL_SUBJECTS_BY_CLASS[targetClass as 'SS 1' | 'SS 2' | 'SS 3'];
      if (selectedStream === 'Science') {
        baseList = seniorConfig.Science.map((s: string) => ({
          subject: s,
          stream: 'Science' as AcademicStream
        }));
      } else if (selectedStream === 'Non-Science') {
        baseList = seniorConfig['Non-Science'].map((s: string) => ({
          subject: s,
          stream: 'Non-Science' as AcademicStream
        }));
      } else {
        const combined: { subject: string; stream: AcademicStream }[] = [];
        seniorConfig.Science.forEach((s: string) =>
          combined.push({ subject: s, stream: 'Science' })
        );
        seniorConfig['Non-Science'].forEach((s: string) => {
          if (!combined.some(item => item.subject === s)) {
            combined.push({ subject: s, stream: 'Non-Science' });
          }
        });
        baseList = combined;
      }
    }

    adminLessonNotes
      .filter(n => n.classLevel === targetClass)
      .forEach(n => {
        const noteStream: AcademicStream =
          n.stream === 'All'
            ? targetClass.startsWith('JSS')
              ? 'Junior'
              : selectedStream === 'Non-Science'
              ? 'Non-Science'
              : 'Science'
            : n.stream;
        const streamMatches =
          targetClass.startsWith('JSS') ||
          selectedStream === 'All' ||
          n.stream === 'All' ||
          n.stream === selectedStream;

        if (
          streamMatches &&
          !baseList.some(
            item => normalizeSubjectKey(item.subject) === normalizeSubjectKey(n.subject)
          )
        ) {
          baseList.push({ subject: n.subject, stream: noteStream });
        }
      });

    return applySchoolCurriculumToSubjectList(
      baseList,
      targetClass,
      adminDirectoryMode ? null : schoolCurriculumSettings,
      adminDirectoryMode || showOptionalTrades
    );
  };

  const officialSubjectsWithStream = getOfficialSubjects();

  const streamCounts = React.useMemo(() => {
    if (!selectedClass.startsWith('SS')) {
      return { science: 0, arts: 0, all: officialSubjectsWithStream.length };
    }
    const clsKey = (selectedClass === 'University Aspirant' ? 'SS 3' : selectedClass) as 'SS 1' | 'SS 2' | 'SS 3';
    const seniorConfig = OFFICIAL_SUBJECTS_BY_CLASS[clsKey];
    const effectiveSettings = adminDirectoryMode ? null : schoolCurriculumSettings;
    const includeTrades = adminDirectoryMode || showOptionalTrades;
    const sciList = applySchoolCurriculumToSubjectList(
      seniorConfig.Science.map(s => ({ subject: s, stream: 'Science' as AcademicStream })),
      clsKey,
      effectiveSettings,
      includeTrades
    );
    const artList = applySchoolCurriculumToSubjectList(
      seniorConfig['Non-Science'].map(s => ({ subject: s, stream: 'Non-Science' as AcademicStream })),
      clsKey,
      effectiveSettings,
      includeTrades
    );
    const combinedRaw: { subject: string; stream: AcademicStream }[] = [...sciList];
    artList.forEach(item => {
      if (!combinedRaw.some(c => c.subject === item.subject)) {
        combinedRaw.push(item);
      }
    });
    return { science: sciList.length, arts: artList.length, all: combinedRaw.length };
  }, [selectedClass, adminDirectoryMode, schoolCurriculumSettings, showOptionalTrades, officialSubjectsWithStream.length]);

  const getTopicForSubject = (
    subjectName: string,
    streamOverride?: AcademicStream,
    termOverride?: '1st Term' | '2nd Term' | '3rd Term',
    weekOverride?: number
  ): CurriculumTopic => {
    const stream =
      streamOverride ||
      (selectedClass.startsWith('JSS')
        ? 'Junior'
        : selectedStream === 'Non-Science'
        ? 'Non-Science'
        : 'Science');
    const term = termOverride || selectedTerm;
    const weekNumToCheck = weekOverride !== undefined ? weekOverride : undefined;

    if (weekNumToCheck !== undefined) {
      const exactAdminOverride = resolveAdminLessonNote(
        adminLessonNotes,
        selectedClass,
        subjectName,
        term,
        weekNumToCheck,
        stream
      );
      if (exactAdminOverride) return exactAdminOverride;
    } else {
      const targetSub = normalizeSubjectKey(subjectName);
      const anyWeekAdminNote = adminLessonNotes
        .filter(
          n =>
            n.classLevel ===
              (selectedClass === 'University Aspirant' ? 'SS 3' : selectedClass) &&
            normalizeSubjectKey(n.subject) === targetSub &&
            n.term === term &&
            (n.stream === stream || n.stream === 'All')
        )
        .sort((a, b) => a.weekNumber - b.weekNumber)[0];

      if (anyWeekAdminNote) {
        const resolved = resolveAdminLessonNote(
          adminLessonNotes,
          selectedClass,
          subjectName,
          anyWeekAdminNote.term,
          anyWeekAdminNote.weekNumber,
          stream
        );
        if (resolved) return resolved;
      }
    }

    const computeAssociatedQuizId = () => {
      const clsTag = (selectedClass === 'University Aspirant' ? 'SS 3' : selectedClass)
        .toLowerCase()
        .replace(/\s+/g, '');
      if (subjectName === 'Livestock Farming') return `livestock-${clsTag}-drill`;
      if (subjectName === 'Citizenship and Heritage Studies (CHS)') return `chs-${clsTag}-drill`;
      if (subjectName === 'Digital Technologies') return `digital-tech-${clsTag}-drill`;
      if (subjectName === 'Social and Citizenship Studies') return `social-citizenship-${clsTag}-drill`;
      if (NERDC_2025_OPTIONAL_TRADES.includes(subjectName as any)) return `nerdc-trade-${clsTag}-drill`;
      return selectedClass === 'SS 3'
        ? 'jamb-utme-biology-2025'
        : selectedClass === 'JSS 3'
        ? 'bece-math-junior-2024'
        : selectedClass === 'JSS 1'
        ? 'jss1-math-basic-science-2025'
        : selectedClass === 'JSS 2'
        ? 'jss2-algebra-integrated-science-2025'
        : selectedClass === 'SS 1'
        ? 'ss1-promotional-math-biology-2025'
        : 'ss2-promotional-physics-chemistry-2025';
    };

    const existing =
      weekOverride !== undefined
        ? NIGERIAN_CURRICULUM_TOPICS.find(
            t =>
              t.classLevel === selectedClass &&
              t.subject.toLowerCase() === subjectName.toLowerCase() &&
              t.term === term &&
              t.weekNumber === weekOverride
          )
        : NIGERIAN_CURRICULUM_TOPICS.find(
            t =>
              t.classLevel === selectedClass &&
              t.subject.toLowerCase() === subjectName.toLowerCase() &&
              t.term === term
          ) ||
          NIGERIAN_CURRICULUM_TOPICS.find(
            t =>
              t.classLevel === selectedClass &&
              t.subject.toLowerCase() === subjectName.toLowerCase()
          );

    if (existing) return existing;

    if (weekOverride === 13) {
      const termTopics = NIGERIAN_CURRICULUM_TOPICS.filter(
        t =>
          t.classLevel === selectedClass &&
          t.subject.toLowerCase() === subjectName.toLowerCase() &&
          t.term === term &&
          t.weekNumber >= 1 &&
          t.weekNumber <= 12
      ).sort((a, b) => a.weekNumber - b.weekNumber);

      if (termTopics.length >= 2) {
        const revisionRows = termTopics
          .map(
            t =>
              `| **Week ${t.weekNumber}** | ${t.topicTitle} | ${t.keyTakeaways[0] || t.summary} |`
          )
          .join('\n');

        return {
          id: `${subjectName.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${selectedClass
            .toLowerCase()
            .replace(/\s+/g, '')}-t${term[0]}-w13-revision`,
          classLevel: selectedClass,
          stream,
          subject: subjectName,
          term,
          weekNumber: 13,
          topicTitle: `${term} Comprehensive Revision & Exam Readiness (${subjectName})`,
          subtopics: [
            `Complete Weeks 1–12 ${subjectName} Concept Review`,
            'Terminal Examination & Continuous Assessment Synthesis',
            'High-Yield Practical & CBT Drill Preparation'
          ],
          readingTimeMinutes: 9,
          summary: `End-of-term Week 13 master revision guide synthesizing all ${termTopics.length} weekly ${subjectName} modules covered in ${selectedClass} ${term}.`,
          contentMarkdown: `### 1. ${term} Master Revision Overview (${selectedClass} · ${subjectName})
Week 13 consolidates every core principle, practical standard, and diagnostic takeaway covered across Weeks 1–12 of **${term}** in **${selectedClass} ${subjectName}** ahead of terminal assessments.

### 2. Week-by-Week Syllabus Synthesis Table
| Week | Topic Mastered | High-Yield Takeaway |
|---|---|---|
${revisionRows}

### 3. Examination & CBT Readiness Strategy
- Review each row in the synthesis table above and revisit any week whose core concept feels unfamiliar before taking the term drill.
- Practise timing and careful question reading inside the linked CBT Assessment Center drill.`,
          keyTakeaways: [
            `All ${termTopics.length} weekly topics in ${selectedClass} ${subjectName} (${term}) combine into one connected exam blueprint.`,
            'Paired active recall across practical rules and CBT checkpoint questions builds speed and accuracy.'
          ],
          associatedQuizId: termTopics[0].associatedQuizId || computeAssociatedQuizId()
        };
      }
    }

    const metadata = SUBJECT_CURRICULUM_METADATA[subjectName] || {
      topic: `${subjectName}: NERDC Scheme of Work & Examination Guide`,
      subtopics: [
        'Fundamental Principles and Core Terminologies',
        'Official NERDC & WAEC Syllabus Coverage',
        'Practical Nigerian Case Studies & Calculations',
        'Examination Model Questions & Marking Keys'
      ],
      summary: `Standard Nigerian curriculum notes for ${subjectName} in ${selectedClass}, covering theoretical foundations and exam guidelines.`,
      takeaways: [
        `Strict adherence to official NERDC & WAEC/BECE syllabus for ${subjectName}.`,
        'Weekly scheme of work guarantees thorough examination mastery.'
      ]
    };

    const weekNum = weekOverride !== undefined ? weekOverride : 1;

    return {
      id: `${subjectName.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${selectedClass
        .toLowerCase()
        .replace(' ', '')}-t${term[0]}-w${weekNum}-curriculum`,
      classLevel: selectedClass,
      stream,
      subject: subjectName,
      term,
      weekNumber: weekNum,
      topicTitle:
        weekNum === 1 ? metadata.topic : `Week ${weekNum}: ${metadata.topic}`,
      subtopics: metadata.subtopics,
      readingTimeMinutes: 7,
      summary: metadata.summary,
      contentMarkdown: `### 1. Subject Overview: ${subjectName} (${selectedClass} · ${term} · Week ${weekNum})

This digital module is aligned with the Nigerian Educational Research and Development Council (NERDC) and West African Examinations Council (WAEC/BECE) standards for **${selectedClass}**.

#### Core Syllabus Objectives:
- Master foundational terminologies, principles, and concepts of **${subjectName}**.
- Understand real-world Nigerian socio-economic, scientific, and cultural applications.
- Prepare effectively for continuous assessment tests (CAT), terminal examinations, and national CBT exams.

---

### 2. Comprehensive Term Scheme of Work
| Week | Focus Topic | Core Learning Outcome |
|---|---|---|
| **Week 1** | Course Orientation & Foundational Review | Review of prerequisite concepts from previous term |
| **Week 2** | Theoretical Principles & Definitions | Mastery of fundamental laws and classifications |
| **Week 3** | Quantitative & Practical Applications | Problem solving, experiments, and case studies |
| **Week 4** | Nigerian Industry & Environmental Context | Real-world local relevance and policy frameworks |
| **Week 5** | Mid-Term Assessment & Progress Review | Formative diagnostic testing and feedback |
| **Week 6** | Advanced Structural Principles | In-depth topic exploration and derivations |
| **Week 7** | Practical Laboratory / Studio Session | Hands-on application and documentation |
| **Week 8** | Analytical Examination Drills | ${
        selectedClass === 'SS 3'
          ? 'WAEC & JAMB past question analysis'
          : selectedClass === 'JSS 3'
          ? 'BECE (Junior WAEC) mock question drills'
          : `${selectedClass} Continuous assessment & promotional test analysis`
      } |
| **Week 9** | Comprehensive Revision & Summaries | Synthesis of key theorems and memory mnemonics |
| **Week 10** | Terminal Examination & Scoring | Summative CBT assessment |

---

### 3. High-Yield Study Guidance
1. Always memorize key definitions and maintain clear, labeled diagrams or formulas where applicable.
2. Link theoretical concepts to everyday Nigerian examples (agriculture, commerce, public governance, technological infrastructure).
3. Test yourself regularly using the CBT Examination simulator to build speed and accuracy under timed conditions.`,
      keyTakeaways: metadata.takeaways,
      associatedQuizId: computeAssociatedQuizId()
    };
  };

  const filteredSubjects = officialSubjectsWithStream.filter(item => {
    if (searchQuery.trim() === '') return true;
    const q = searchQuery.toLowerCase();
    if (item.subject.toLowerCase().includes(q)) return true;
    const weekOneTopic = getTopicForSubject(item.subject, item.stream, selectedTerm, 1);
    return weekOneTopic.topicTitle.toLowerCase().includes(q);
  });

  const activeTermStatus = getNerdcTermAccessStatus(selectedTerm, effectiveTermBypass);

  const focusedWeeks = focusedSubject
    ? (() => {
        const maxWeeks = Math.max(
          13,
          ...NIGERIAN_CURRICULUM_TOPICS.filter(
            t =>
              t.classLevel === selectedClass &&
              t.subject.toLowerCase() === focusedSubject.subject.toLowerCase() &&
              t.term === selectedTerm
          ).map(t => t.weekNumber),
          ...adminLessonNotes
            .filter(
              n =>
                n.classLevel ===
                  (selectedClass === 'University Aspirant' ? 'SS 3' : selectedClass) &&
                normalizeSubjectKey(n.subject) ===
                  normalizeSubjectKey(focusedSubject.subject) &&
                n.term === selectedTerm
            )
            .map(n => n.weekNumber)
        );

        return Array.from({ length: maxWeeks }, (_, i) => i + 1).map(wk => {
          const note = getTopicForSubject(
            focusedSubject.subject,
            focusedSubject.stream,
            selectedTerm,
            wk
          );
          const accessRes = checkStudentFeatureAccess('scheme_weeks', {
            weekNumber: wk,
            term: selectedTerm
          });
          const isVerifiedRead = (student.completedReadNoteIds || []).includes(note.id);
          const isDownloaded = student.downloadedSubjectIds.includes(note.id);
          return {
            weekNumber: wk,
            note,
            accessRes,
            isLocked: !accessRes.hasAccess,
            isScheduleLocked:
              !accessRes.hasAccess &&
              (accessRes.lockType === 'upcoming_release' ||
                accessRes.lockType === 'term_closed'),
            isVerifiedRead,
            isDownloaded
          };
        });
      })()
    : [];

  const activeWeekItem =
    focusedWeeks.find(w => w.weekNumber === activeWeek) || focusedWeeks[0] || null;

  const handleOpenSubject = (item: { subject: string; stream: AcademicStream }, index: number) => {
    playSound.tilePop(index);
    setFocusedSubject(item);
    setActiveWeek(1);
  };

  const handleCloseSubject = () => {
    playSound.tileTap();
    setFocusedSubject(null);
  };

  const handleSelectWeek = (weekNum: number, isLocked: boolean) => {
    if (isLocked) {
      playSound.lockNudge();
    } else {
      playSound.tilePop(weekNum - 1);
    }
    setActiveWeek(weekNum);
  };

  const handleReadNote = (note: CurriculumTopic, isLocked: boolean, isScheduleLocked: boolean) => {
    if (isScheduleLocked) {
      playSound.lockNudge();
      openNoteReader(note);
    } else if (isLocked) {
      playSound.lockNudge();
      openStudentSubscriptionModal('basic');
    } else {
      playSound.noteOpen();
      openNoteReader(note);
    }
  };

  const handleToggleOffline = (
    note: CurriculumTopic,
    isLocked: boolean,
    isScheduleLocked: boolean
  ) => {
    if (isScheduleLocked) {
      playSound.lockNudge();
      openNoteReader(note);
    } else if (isLocked) {
      playSound.lockNudge();
      openStudentSubscriptionModal('basic');
    } else {
      const currentlySaved = student.downloadedSubjectIds.includes(note.id);
      if (currentlySaved) {
        playSound.tileTap();
      } else {
        playSound.correct();
      }
      toggleDownloadNote(note.id);
    }
  };

  return (
    <div className="flex-1 min-h-0 h-full w-full overflow-y-auto px-4 pt-3.5 pb-28 space-y-3.5 touch-pan-y text-slate-100">
      {/* Compact Header Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-slate-950 shadow-md shadow-emerald-950/50 shrink-0">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight truncate">
              {canBrowseAllClasses ? 'Master Curriculum' : 'Lesson Notes'}
            </h2>
            <p className="text-[11px] text-slate-400 truncate tabular-nums">
              {selectedClass} · {officialSubjectsWithStream.length} NERDC Subjects
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            type="button"
            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
            onClick={handleToggleSound}
            className={`min-h-[40px] px-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isMuted
                ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                : 'bg-emerald-950/70 border-emerald-700/60 text-emerald-300 hover:border-emerald-500'
            }`}
            aria-label={isMuted ? 'Unmute interactive sounds' : 'Mute interactive sounds'}
            title={isMuted ? 'Turn interactive sounds on' : 'Mute interactive sounds'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isMuted ? 'Muted' : 'Sound'}</span>
          </motion.button>

          {!adminDirectoryMode && (
            <motion.button
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              onClick={() => {
                playSound.tileTap();
                setActiveStudentTab('formulas');
              }}
              className="min-h-[40px] px-3 rounded-xl bg-gradient-to-r from-indigo-600/30 to-violet-600/30 border border-indigo-500/50 hover:border-indigo-400 text-indigo-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Open Maths, Physics & Chemistry Formulas & Periodic Table"
            >
              <Atom className="w-3.5 h-3.5 text-indigo-300" />
              <span>Formulas</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Offline / Super Admin Directory Controls */}
      {isOffline && (
        <div className="bg-amber-950/60 border border-amber-800/60 rounded-xl px-3 py-2 flex items-center gap-2 text-xs text-amber-300">
          <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Offline Mode: Showing cached lesson notes.</span>
        </div>
      )}

      {canBrowseAllClasses && (
        <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              setViewMode('class');
            }}
            className={`flex-1 min-h-[38px] py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'class'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Subjects ({selectedClass})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              setViewMode('matrix');
            }}
            className={`flex-1 min-h-[38px] py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'matrix'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>All Classes (JSS1–SS3)</span>
          </button>
        </div>
      )}

      {/* ============================================================== */}
      {/* SUPER ADMIN MATRIX DIRECTORY                                   */}
      {/* ============================================================== */}
      {canBrowseAllClasses && viewMode === 'matrix' && (
        <div className="space-y-4">
          {(['JSS 1', 'JSS 2', 'JSS 3'] as const).map(jss => (
            <div
              key={jss}
              className="bg-slate-900/90 rounded-2xl p-3.5 border border-slate-800 space-y-2.5"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-bold text-white">{jss} · Junior Secondary</span>
                <span className="text-[11px] font-semibold text-emerald-400 tabular-nums">
                  {OFFICIAL_SUBJECTS_BY_CLASS[jss].length} Subjects
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {OFFICIAL_SUBJECTS_BY_CLASS[jss].map((subName, idx) => {
                  const theme = getSubjectVisualTheme(subName);
                  return (
                    <button
                      key={subName}
                      type="button"
                      onClick={() => {
                        playSound.tilePop(idx);
                        setSelectedClass(jss);
                        setSelectedStream('All');
                        openNoteReader(getTopicForSubject(subName, 'Junior'));
                      }}
                      className={`flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-br ${theme.cardGradient} border ${theme.borderClass} ${theme.hoverBorderClass} text-left transition-colors cursor-pointer`}
                    >
                      <span className="text-xs font-semibold text-white truncate">{subName}</span>
                      <ArrowRight className={`w-3.5 h-3.5 shrink-0 ml-1 ${theme.accentTextClass}`} />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {(['SS 1', 'SS 2', 'SS 3'] as const).map(sss => {
            const conf = OFFICIAL_SUBJECTS_BY_CLASS[sss];
            const totalUnique = Array.from(new Set([...conf.Science, ...conf['Non-Science']])).length;
            return (
              <div
                key={sss}
                className="bg-slate-900/90 rounded-2xl p-3.5 border border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-white">
                    {sss} · Senior Secondary {sss === 'SS 3' ? '(WAEC & JAMB)' : ''}
                  </span>
                  <span className="text-[11px] font-semibold text-indigo-400 tabular-nums">
                    {totalUnique} Subjects
                  </span>
                </div>

                <div>
                  <div className="text-[11px] font-bold text-emerald-400 mb-2">
                    Science Stream ({conf.Science.length})
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {conf.Science.map((subName, idx) => {
                      const theme = getSubjectVisualTheme(subName);
                      return (
                        <button
                          key={`sci-${subName}`}
                          type="button"
                          onClick={() => {
                            playSound.tilePop(idx);
                            setSelectedClass(sss);
                            setSelectedStream('Science');
                            openNoteReader(getTopicForSubject(subName, 'Science'));
                          }}
                          className={`flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-br ${theme.cardGradient} border ${theme.borderClass} ${theme.hoverBorderClass} text-left transition-colors cursor-pointer`}
                        >
                          <span className="text-xs font-semibold text-white truncate">
                            {subName}
                          </span>
                          <ArrowRight
                            className={`w-3.5 h-3.5 shrink-0 ml-1 ${theme.accentTextClass}`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800/70">
                  <div className="text-[11px] font-bold text-indigo-400 mb-2">
                    Non-Science / Arts ({conf['Non-Science'].length})
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {conf['Non-Science'].map((subName, idx) => {
                      const theme = getSubjectVisualTheme(subName);
                      return (
                        <button
                          key={`art-${subName}`}
                          type="button"
                          onClick={() => {
                            playSound.tilePop(idx);
                            setSelectedClass(sss);
                            setSelectedStream('Non-Science');
                            openNoteReader(getTopicForSubject(subName, 'Non-Science'));
                          }}
                          className={`flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-br ${theme.cardGradient} border ${theme.borderClass} ${theme.hoverBorderClass} text-left transition-colors cursor-pointer`}
                        >
                          <span className="text-xs font-semibold text-white truncate">
                            {subName}
                          </span>
                          <ArrowRight
                            className={`w-3.5 h-3.5 shrink-0 ml-1 ${theme.accentTextClass}`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ============================================================== */}
      {/* STUDENT / ADMIN CLASS SUBJECTS VIEW                            */}
      {/* ============================================================== */}
      {(!canBrowseAllClasses || viewMode === 'class') && (
        <div className="space-y-3.5">
          {/* Admin Class Switcher */}
          {canBrowseAllClasses && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {classLevels.map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => handleSelectClass(lvl)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                    selectedClass === lvl
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          )}

          {/* Unified Term Bar + Schedule Status */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl">
              {(['2nd Term', '1st Term', '3rd Term'] as const).map(term => {
                const unlocked = getNerdcTermAccessStatus(term, effectiveTermBypass).isUnlocked;
                const active = selectedTerm === term;
                return (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      playSound.tileTap();
                      setSelectedTerm(term);
                      setActiveWeek(1);
                    }}
                    className={`relative flex-1 sm:flex-initial min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap shrink-0 ${
                      active ? 'text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : 'scheme-term-pill'}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-emerald-400 to-teal-400 shadow-sm"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1">
                      {!unlocked && (
                        <Lock
                          className={`w-3 h-3 shrink-0 ${
                            active ? 'text-slate-950' : 'text-amber-400'
                          }`}
                        />
                      )}
                      <span>{term}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2 px-1.5 text-[11px]">
              {effectiveTermBypass ? (
                <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Admin Preview Active</span>
                </span>
              ) : activeTermStatus.isUnlocked ? (
                <span className="text-emerald-300 font-medium">
                  {selectedTerm} Open for Study
                </span>
              ) : (
                <span className="text-amber-300 font-medium tabular-nums">
                  {activeTermStatus.unlockDateLabel
                    ? `Opens ${activeTermStatus.unlockDateLabel}${
                        activeTermStatus.daysRemaining !== undefined
                          ? ` · ${activeTermStatus.daysRemaining}d left`
                          : ''
                      }`
                    : `${selectedTerm} Locked`}
                </span>
              )}

              {isSuperAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    setAdminTermLockOverride(!effectiveTermBypass);
                  }}
                  className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 text-[11px] font-semibold flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {effectiveTermBypass ? (
                    <>
                      <Lock className="w-3 h-3" />
                      <span>Lock View</span>
                    </>
                  ) : (
                    <>
                      <Unlock className="w-3 h-3" />
                      <span>Unlock</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Senior Stream Selector */}
          {selectedClass.startsWith('SS') && (
            <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
              {(['Science', 'Non-Science', 'All'] as const).map(streamOpt => (
                <button
                  key={streamOpt}
                  type="button"
                  onClick={() => {
                    playSound.tileTap();
                    setSelectedStream(streamOpt);
                    setFocusedSubject(null);
                  }}
                  className={`flex-1 min-h-[36px] py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    selectedStream === streamOpt
                      ? streamOpt === 'Non-Science'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : streamOpt === 'Science'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-slate-800 text-white border border-slate-700'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {streamOpt === 'Science' && <Layers className="w-3.5 h-3.5" />}
                  {streamOpt === 'Non-Science' && <GraduationCap className="w-3.5 h-3.5" />}
                  <span>
                    {streamOpt === 'Non-Science'
                      ? `Arts & Comm (${streamCounts.arts})`
                      : streamOpt === 'Science'
                      ? `Science (${streamCounts.science})`
                      : `All (${streamCounts.all})`}
                  </span>
                </button>
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            {focusedSubject && activeWeekItem ? (
              /* ============================================================== */
              /* FOCUSED SUBJECT WEEK DECK (PROGRESSIVE DISCLOSURE)             */
              /* ============================================================== */
              <motion.div
                key={`subject-deck-${focusedSubject.subject}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-3.5"
              >
                {(() => {
                  const theme = getSubjectVisualTheme(focusedSubject.subject);
                  const SubjectIcon = theme.icon;
                  const verifiedCount = focusedWeeks.filter(w => w.isVerifiedRead).length;
                  const cachedCount = focusedWeeks.filter(w => w.isDownloaded).length;

                  return (
                    <>
                      {/* Colourful Subject Banner + Back Button */}
                      <div
                        className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${theme.cardGradient} border ${theme.borderClass} p-4`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <motion.button
                            type="button"
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                            onClick={handleCloseSubject}
                            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-950/70 hover:bg-slate-900 border border-slate-700/70 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>All Subjects</span>
                          </motion.button>

                          <div className="text-[11px] font-semibold text-slate-300 tabular-nums">
                            {verifiedCount}/{focusedWeeks.length} Read · {cachedCount} Offline
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div
                            className={`w-12 h-12 rounded-2xl ${theme.iconBgClass} flex items-center justify-center shrink-0`}
                          >
                            <SubjectIcon className={`w-6 h-6 ${theme.iconTextClass}`} />
                          </div>
                          <div className="min-w-0">
                            <div className={`text-[11px] font-semibold ${theme.accentTextClass}`}>
                              {selectedClass} · {selectedTerm}
                              {getSubjectCurriculumTag(focusedSubject.subject)
                                ? ` · ${getSubjectCurriculumTag(focusedSubject.subject)}`
                                : ''}
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-white leading-tight truncate">
                              {focusedSubject.subject}
                            </h3>
                          </div>
                        </div>
                      </div>

                      {/* Weeks 1–13 Interactive Selector */}
                      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 space-y-2">
                        <div className="flex items-center justify-between text-xs px-0.5">
                          <span className="font-semibold text-slate-200">Select Week</span>
                          <span className="text-[11px] text-slate-400 tabular-nums">
                            Week {activeWeekItem.weekNumber} of {focusedWeeks.length}
                          </span>
                        </div>

                        <div className="grid grid-cols-5 sm:grid-cols-7 gap-1.5">
                          {focusedWeeks.map(w => {
                            const isActive = w.weekNumber === activeWeekItem.weekNumber;
                            return (
                              <motion.button
                                key={w.weekNumber}
                                type="button"
                                whileTap={shouldReduceMotion ? undefined : { scale: 0.93 }}
                                onClick={() => handleSelectWeek(w.weekNumber, w.isLocked)}
                                className={`relative min-h-[40px] rounded-xl text-xs font-bold tabular-nums flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                                  isActive
                                    ? 'text-slate-950'
                                    : w.isVerifiedRead
                                    ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-700/60'
                                    : w.isLocked
                                    ? 'bg-slate-950/70 text-slate-500 border border-slate-800/80'
                                    : 'bg-slate-950 text-slate-200 border border-slate-800 hover:border-slate-600'
                                }`}
                              >
                                {isActive && (
                                  <motion.span
                                    layoutId={
                                      shouldReduceMotion ? undefined : 'scheme-week-active'
                                    }
                                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                                    className={`absolute inset-0 rounded-xl bg-gradient-to-br ${theme.progressBarClass} shadow-sm`}
                                  />
                                )}
                                <span className="relative z-10 flex items-center gap-0.5">
                                  <span>W{w.weekNumber}</span>
                                  {w.isVerifiedRead && !isActive && (
                                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                  )}
                                  {w.isLocked && !isActive && <Lock className="w-2.5 h-2.5" />}
                                </span>
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Active Week Detail Card */}
                      <motion.div
                        key={`wk-card-${activeWeekItem.weekNumber}`}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18 }}
                        className="bg-slate-900/95 border border-slate-800 rounded-2xl p-4 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-[11px] text-slate-400 tabular-nums">
                              <span className={`font-bold ${theme.accentTextClass}`}>
                                Week {activeWeekItem.weekNumber}
                              </span>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {calculateRealisticStudyMinutes(activeWeekItem.note)} min
                              </span>
                              {activeWeekItem.isVerifiedRead && (
                                <>
                                  <span>·</span>
                                  <span className="text-emerald-400 font-semibold">
                                    Verified Read
                                  </span>
                                </>
                              )}
                            </div>

                            <h4 className="text-base font-bold text-white mt-1 leading-snug">
                              {activeWeekItem.note.topicTitle}
                            </h4>
                            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                              {activeWeekItem.note.summary}
                            </p>
                          </div>

                          <motion.button
                            type="button"
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                            onClick={() =>
                              handleToggleOffline(
                                activeWeekItem.note,
                                activeWeekItem.isLocked,
                                activeWeekItem.isScheduleLocked
                              )
                            }
                            className={`min-h-[44px] min-w-[44px] rounded-xl border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                              activeWeekItem.isDownloaded
                                ? 'bg-emerald-950 text-emerald-400 border-emerald-700'
                                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600'
                            }`}
                            title={
                              activeWeekItem.isDownloaded
                                ? 'Saved for offline reading'
                                : 'Save note for offline reading'
                            }
                          >
                            {activeWeekItem.isLocked ? (
                              <Lock className="w-4 h-4 text-amber-400" />
                            ) : activeWeekItem.isDownloaded ? (
                              <Check className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Download className="w-4 h-4" />
                            )}
                          </motion.button>
                        </div>

                        {/* Subtopics Outline */}
                        <ul className="space-y-1.5 pt-1 text-xs text-slate-300">
                          {activeWeekItem.note.subtopics.slice(0, 4).map((sub, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2">
                              <span className={`font-bold ${theme.accentTextClass}`}>·</span>
                              <span>{cleanMathText(sub)}</span>
                            </li>
                          ))}
                        </ul>

                        {activeWeekItem.isLocked && (
                          <div className="bg-amber-950/40 border border-amber-700/50 rounded-xl p-2.5 flex items-center justify-between gap-2 text-xs text-amber-200">
                            <span className="leading-snug">
                              {activeWeekItem.isScheduleLocked
                                ? activeWeekItem.accessRes.reason
                                : 'Unlock full term weeks (3–12) with the Basic plan (₦8,000 / term).'}
                            </span>
                            {!activeWeekItem.isScheduleLocked && (
                              <button
                                type="button"
                                onClick={() => {
                                  playSound.tileTap();
                                  openStudentSubscriptionModal('basic');
                                }}
                                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs whitespace-nowrap cursor-pointer shrink-0"
                              >
                                Upgrade
                              </button>
                            )}
                          </div>
                        )}

                        <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                          {!adminDirectoryMode ? (
                            <motion.button
                              type="button"
                              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                              onClick={() => {
                                playSound.tileTap();
                                setActiveStudentTab('ai-coach');
                              }}
                              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-emerald-300 border border-slate-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                            >
                              <Sparkles className="w-4 h-4 text-emerald-400" />
                              <span>Ask AI Coach</span>
                            </motion.button>
                          ) : (
                            <div />
                          )}

                          <motion.button
                            type="button"
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                            onClick={() =>
                              handleReadNote(
                                activeWeekItem.note,
                                activeWeekItem.isLocked,
                                activeWeekItem.isScheduleLocked
                              )
                            }
                            className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shadow-sm ${
                              activeWeekItem.isScheduleLocked
                                ? 'bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-700/50'
                                : activeWeekItem.isLocked
                                ? 'bg-amber-600 hover:bg-amber-500 text-white'
                                : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950'
                            }`}
                          >
                            {activeWeekItem.isLocked && <Lock className="w-3.5 h-3.5" />}
                            <span>
                              {activeWeekItem.isScheduleLocked
                                ? activeWeekItem.accessRes.lockType === 'upcoming_release'
                                  ? 'Opens Dec 21'
                                  : `${activeWeekItem.note.term} Locked`
                                : activeWeekItem.isLocked
                                ? 'Unlock (Basic ₦8k)'
                                : activeWeekItem.isVerifiedRead
                                ? 'Review Note'
                                : 'Read Full Note'}
                            </span>
                            {!activeWeekItem.isLocked && <ArrowRight className="w-3.5 h-3.5" />}
                          </motion.button>
                        </div>
                      </motion.div>
                    </>
                  );
                })()}
              </motion.div>
            ) : (
              /* ============================================================== */
              /* DEFAULT VIEW: COLOURFUL SUBJECT TILES GRID                     */
              /* ============================================================== */
              <motion.div
                key="subject-grid-view"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="space-y-3.5"
              >
                {/* Search Input + Optional 2025 NERDC Trade Electives Toggle */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder={`Search ${officialSubjectsWithStream.length} ${selectedClass} subjects...`}
                      className="w-full min-h-[42px] bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-9 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          playSound.tileTap();
                          setSearchQuery('');
                        }}
                        className="absolute right-2 top-1.5 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white cursor-pointer"
                        aria-label="Clear search"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {!schoolCurriculumSettings && !adminDirectoryMode && (
                    <button
                      type="button"
                      onClick={handleToggleOptionalTrades}
                      className={`min-h-[42px] px-3.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        showOptionalTrades
                          ? 'bg-emerald-950/70 border-emerald-600/60 text-emerald-300'
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {showOptionalTrades
                          ? `Showing ${NERDC_2025_OPTIONAL_TRADES.length} NERDC Trades`
                          : `+${NERDC_2025_OPTIONAL_TRADES.length} NERDC Trades`}
                      </span>
                    </button>
                  )}
                </div>

                {schoolCurriculumSettings && !adminDirectoryMode && (
                  <p className="text-[11px] text-slate-400 px-0.5">
                    Curriculum configured by school code{' '}
                    <span className="font-mono font-semibold text-emerald-300">
                      {schoolCurriculumSettings.schoolCode}
                    </span>{' '}
                    ·{' '}
                    {schoolCurriculumSettings.curriculumTrack === 'nerdc_2025'
                      ? '2025 NERDC Focus'
                      : schoolCurriculumSettings.curriculumTrack === 'legacy'
                      ? 'Traditional Track'
                      : '2025 NERDC & Traditional Side-by-Side'}
                  </p>
                )}

                {filteredSubjects.length === 0 ? (
                  <div className="bg-slate-900/70 rounded-2xl p-8 text-center border border-slate-800">
                    <BookOpen className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-slate-200">
                      No subject matching "{searchQuery}"
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        playSound.tileTap();
                        setSearchQuery('');
                      }}
                      className="mt-3 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-emerald-300 cursor-pointer"
                    >
                      Show all {officialSubjectsWithStream.length} subjects
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                    {filteredSubjects.map((item, idx) => {
                      const theme = getSubjectVisualTheme(item.subject);
                      const SubjectIcon = theme.icon;
                      const previewTopic = getTopicForSubject(
                        item.subject,
                        item.stream,
                        selectedTerm,
                        1
                      );
                      const isDownloaded = student.downloadedSubjectIds.includes(previewTopic.id);
                      const isVerifiedRead = (student.completedReadNoteIds || []).includes(
                        previewTopic.id
                      );

                      return (
                        <motion.button
                          key={`${item.subject}-${item.stream}`}
                          type="button"
                          initial={
                            shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{
                            type: 'spring',
                            stiffness: 340,
                            damping: 26,
                            delay: shouldReduceMotion ? 0 : Math.min(idx * 0.025, 0.28)
                          }}
                          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                          onClick={() => handleOpenSubject(item, idx)}
                          className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${theme.cardGradient} border ${theme.borderClass} ${theme.hoverBorderClass} p-3.5 text-left flex flex-col justify-between min-h-[124px] transition-colors cursor-pointer shadow-sm`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div
                              className={`w-10 h-10 rounded-xl ${theme.iconBgClass} flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}
                            >
                              <SubjectIcon className={`w-5 h-5 ${theme.iconTextClass}`} />
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              {isVerifiedRead && (
                                <CheckCircle2
                                  className="w-4 h-4 text-emerald-400"
                                  aria-label="Verified read"
                                />
                              )}
                              {isDownloaded && (
                                <Check
                                  className="w-4 h-4 text-sky-400"
                                  aria-label="Saved offline"
                                />
                              )}
                              {!activeTermStatus.isUnlocked && (
                                <Lock
                                  className="w-3.5 h-3.5 text-amber-400/90"
                                  aria-label="Schedule locked"
                                />
                              )}
                            </div>
                          </div>

                          <div className="mt-3">
                            <h3 className="text-sm font-bold text-white leading-snug line-clamp-1">
                              {item.subject}
                            </h3>
                            <p className="text-[11px] text-slate-300/90 mt-0.5 line-clamp-1">
                              {previewTopic.topicTitle}
                            </p>
                          </div>

                          <div
                            className={`mt-2.5 flex items-center justify-between text-[11px] font-semibold ${theme.accentTextClass}`}
                          >
                            <span className="truncate">
                              13 Weeks
                              {getSubjectCurriculumTag(item.subject)
                                ? ` · ${getSubjectCurriculumTag(item.subject)}`
                                : ''}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
