import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const SS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Foundations of Citizenship, Nigerian Heritage & National Identity',
    subs: ['Scope of CHS in the 2025 NERDC Curriculum', 'Modes of Acquiring Nigerian Citizenship', 'Pre-Colonial Nok, Igbo-Ukwu, Ife & Benin Heritage', 'National Identity & Cultural Preservation'],
    sum: 'Uniting Nigerian constitutional citizenship (Chapter III, 1999 Constitution) with pre-colonial archaeological and cultural heritage.',
    sec1: 'Introduced under the 2025 NERDC Senior Secondary Curriculum, **Citizenship and Heritage Studies (CHS)** connects constitutional rights and national ethics with Nigeria’s ancient civilizations—from **Nok terracotta iron-smelters (500 BC)** to **Igbo-Ukwu lost-wax bronzes (9th Century)** and Benin royal craftsmanship.',
    diagram: 'chs-heritage-timeline',
    tblHeaders: ['Constitutional Mode', '1999 Constitution Section', 'Qualifying Criteria'],
    tblRows: [
      ['By Birth', 'Section 25', 'Born in/outside Nigeria with Nigerian parent or grandparent'],
      ['By Registration', 'Section 26', 'Foreign spouse of Nigerian citizen / diaspora grandparent + Oath'],
      ['By Naturalization', 'Section 27', '15 years residence, good character, local contribution, Presidential grant']
    ],
    sec2: 'Protecting museums like the National Museum Onikan (Lagos), Sukur Cultural Landscape (Adamawa), and Osun-Osogbo Sacred Grove safeguards Nigerian heritage for future generations.',
    takeaways: [
      'Chapter III of the 1999 Constitution establishes Nigerian citizenship by birth, registration, and naturalization.',
      'Nok, Igbo-Ukwu, Ife, Benin, and Kanem-Borno prove centuries of sophisticated indigenous governance and metallurgy.'
    ],
    qs: [
      { q: 'Under Section 27 of the 1999 Constitution, how many years of continuous residence are normally required for naturalization?', opts: ['5 years', '10 years', '15 years', '25 years'], ans: 2, exp: 'Applicants must reside continuously in Nigeria for 15 years (or 15 out of the last 20 years).' },
      { q: 'Which ancient Nigerian civilization provides West Africa’s earliest evidence of iron smelting and terracotta art?', opts: ['Nok Culture', 'Lagos Colony', 'Aba Guild', 'Abeokuta'], ans: 0, exp: 'Nok dates to roughly 500 BC – 200 AD across central Nigeria.' }
    ]
  },
  {
    w: 2,
    title: 'Fundamental Human Rights, Civic Duties & Rule of Law',
    subs: ['Chapter IV Fundamental Rights (Sec. 33–43)', 'Limits During National Emergencies (Sec. 45)', 'Civic Obligations: Tax, Voting & Order', 'Judicial Safeguards & Writs'],
    sum: 'Examining Chapter IV fundamental freedoms, constitutional checks on state power, and citizens’ corresponding duties.',
    sec1: '**Chapter IV (Sections 33–43)** guarantees Nigerians the **Right to Life**, **Dignity of Human Person** (banning torture/forced labour), **Personal Liberty**, **Fair Hearing (Sec. 36)**, and **Freedom of Expression & Peaceful Assembly**. Rights are never excuses for anarchy—citizens owe corresponding duties to obey lawful courts, pay taxes, and respect neighbours.',
    tblHeaders: ['Right / Provision', 'Section', 'Constitutional Safeguard'],
    tblRows: [
      ['Right to Fair Hearing', 'Section 36', 'Presumed innocent until proven guilty by impartial tribunal'],
      ['Freedom of Thought & Religion', 'Section 38', 'Protect peaceful practice & conscience without coercion'],
      ['Reasonable Restrictions', 'Section 45', 'Temporary limits only if vital for defence, safety, or public health']
    ],
    sec2: 'Notice the **Rule of Law** (A.V. Dicey): supremacy of regular law over arbitrary power, equality before the law regardless of wealth, and protection of personal rights.',
    takeaways: [
      'Every accused person enjoys the constitutional presumption of innocence until proven guilty (Section 36).',
      'Equal rights thrive only when citizens fulfill duties such as tax compliance and peaceful lawfulness.'
    ],
    qs: [
      { q: 'Which principle of Rule of Law holds that no political leader or billionaire sits above ordinary national courts?', opts: ['Autocracy', 'Equality before the law', 'Absolute monarchy', 'Secret decree'], ans: 1, exp: 'All citizens—rulers and everyday people alike—answer to the same courts.' },
      { q: 'Under Section 45, when may a democratic constitution reasonably restrict movement or public gatherings?', opts: ['Whenever officials dislike criticism', 'During certified defence, public safety, or epidemic health emergencies', 'Only on Mondays', 'Never under any law'], ans: 1, exp: 'Section 45 permits strictly necessary restrictions for public safety and health.' }
    ]
  },
  {
    w: 3,
    title: 'Pre-Colonial Nigerian Political & Guild Governance Heritage',
    subs: ['Oyo Empire Checks: Alaafin vs Oyomesi', 'Igbo Village Democracy & Ozo Title Council', 'Sokoto Caliphate Emirates & Sharia Justice', 'Benin Oba & Specialist Craft Guilds'],
    sum: 'Tracing indigenous Nigerian accountability systems across Oyo, Benin, Igbo democracies, Kanem-Borno, and Sokoto.',
    sec1: 'Pre-colonial Nigerian societies were never chaotic! The **Oyo Empire** balanced the *Alaafin*’s executive authority through the **Oyomesi** council of seven chiefs (led by the *Bashorun*), while **Igbo communities** practiced direct participatory **Ohanaeze/Amala village assemblies** where elders, age grades, and women’s *Umuada* societies checked abuse.',
    tblHeaders: ['Polity', 'Governance Model', 'Accountability Mechanism'],
    tblRows: [
      ['Old Oyo Empire', 'Constitutional Monarchy', 'Oyomesi checks Alaafin; Ogboni mediates disputes'],
      ['Igbo Societies', 'Decentralized Republic', 'Town assembly consensus + Age Grades + Umuada'],
      ['Kanem-Borno / Sokoto', 'Emirate Administration', 'Mai/Caliph advised by council + Alkali courts']
    ],
    sec2: 'Benin’s specialized **Igun-Eronmwon** bronze casters’ guild passed high metallurgy mastery cleanly across generations while fortifying the city with towering earth moats (*Iya*).',
    takeaways: [
      'Pre-colonial Nigerian polities pioneered institutional checks and balances long before colonial rule.',
      'Igbo age-grade and town assemblies exemplified participatory community consensus governance.'
    ],
    qs: [
      { q: 'Which council of seven kingmakers balanced and checked royal power in the Old Oyo Empire?', opts: ['Oyomesi', 'Arochukwu', 'Ekpe', 'Zaria Emirate'], ans: 0, exp: 'The Oyomesi council advised the Alaafin and prevented tyrannical abuse.' },
      { q: 'In pre-colonial Igbo village democracies, which body served as a key dispute-resolution and moral check alongside elders?', opts: ['Umuada (daughters of the lineage) & Age Grades', 'Colonial Governors', 'District Magistrates', 'House of Lords'], ans: 0, exp: 'Age grades enforced community works while Umuada held high moral peacemaking authority.' }
    ]
  },
  {
    w: 4,
    title: 'Nigerian Cultural Heritage: Languages, Festivals & Values',
    subs: ['Oral Traditions, Proverbs & Griots', 'Cultural Festivals (Argungu, New Yam, Durbar, Eyo)', 'Core Heritage Values (Ubuntu, Respect, Hospitality)', 'Preserving Endangered Local Languages'],
    sum: 'Celebrating Nigeria’s 370+ ethnic languages, tangible monuments, and shared moral values of hospitality and solidarity.',
    sec1: 'Cultural heritage splits into **Tangible Heritage** (monuments, woven *Aso-Oke*, *Akwete* cloth, *Adire* indigo dye, Benin walls) and **Intangible Heritage** (languages, proverbs, drumming, *Argungu Fishing Festival*, *New Yam / Iri Ji*, *Kano/Katsina Durbar*, *Eyo*). Shared Nigerian values like communal warmth and elder respect bind communities across geopolitical zones.',
    tblHeaders: ['Heritage Festival', 'Location / Community', 'Cultural Significance'],
    tblRows: [
      ['Argungu Fishing Festival', 'Kebbi State (Matan Fada River)', 'Peace treaty celebration & riverside sustainability'],
      ['Iri Ji (New Yam Festival)', 'Igbo / South-East & Delta', 'Thanksgiving for harvest & community solidarity'],
      ['Sallah Durbar', 'Kano, Katsina, Zazzau, Ilorin', 'Royal horsemanship honoring Islamic & civic loyalty']
    ],
    sec2: 'Documenting mother-tongue proverbs and folk songs digitally stops minority Nigerian languages from disappearing among urban youths.',
    takeaways: [
      'Cultural heritage comprises both physical artefacts (tangible) and living traditions/languages (intangible).',
      'National festivals promote seasonal thanksgiving, tourism revenue, and inter-community peace.'
    ],
    qs: [
      { q: 'Which category does a local Nigerian language, proverb, or traditional dance belong to?', opts: ['Tangible physical monument', 'Intangible cultural heritage', 'Mineral resource', 'Constitutional decree'], ans: 1, exp: 'Oral arts, languages, and festivals are living intangible heritage passed down across generations.' },
      { q: 'Where is the historic Argungu International Fishing and Cultural Festival celebrated?', opts: ['Kebbi State', 'Ogun State', 'Bayelsa State', 'Enugu State'], ans: 0, exp: 'Argungu takes place along the Matan Fada River in Kebbi State.' }
    ]
  },
  {
    w: 5,
    title: 'Socialization Agents, Family Ethics & Character Formation',
    subs: ['Family as First Moral Classroom', 'School, Peer Group & Faith Institutions', 'Digital Media Influence on Teen Character', 'Resisting Cyberbullying & Dishonesty'],
    sum: 'Examining how homes, schools, faith centres, and social media shape responsible young Nigerian citizens.',
    sec1: '**Socialization** is the lifelong process through which individuals internalize language, civic honesty, diligence, and empathy. The **family** instills early discipline and conscience, **schools** build teamwork and civic tolerance across backgrounds, while **digital social media** requires critical filtering so teenagers copy positive innovation rather than fraud or cyberbullying.',
    tblHeaders: ['Socialization Agent', 'Primary Contribution', 'Key Challenge Today'],
    tblRows: [
      ['Family', 'Early language, respect, honesty habits', 'Busy work schedules reducing parent–teen dialogue'],
      ['Secondary School', 'Merit discipline, peer diversity, civic clubs', 'Preventing examination malpractice & bullying'],
      ['Social Media', 'Fast global knowledge & coding exposure', 'Misinformation, scam glamourization & comparison stress']
    ],
    sec2: 'Verify screenshots or viral news claims across at least two trusted national outlets before forwarding inside school WhatsApp groups.',
    takeaways: [
      'Family and school shape foundational honesty, discipline, and mutual respect among citizens.',
      'Critical digital literacy helps teenagers resist online misinformation and cyberbullying.'
    ],
    qs: [
      { q: 'Which institution serves as the primary foundational agent of early moral and language socialization?', opts: ['Stock Exchange', 'The Family', 'Supreme Court', 'Airports'], ans: 1, exp: 'Children absorb foundational values, manners, and language first inside the family.' },
      { q: 'How should a responsible digital citizen respond to an unverified panic rumour on social media?', opts: ['Forward to 50 groups immediately', 'Verify credibility via trusted official sources before sharing', 'Add fake edits', 'Harass strangers'], ans: 1, exp: 'Fact-checking curbs panic, defamation, and hate speech online.' }
    ]
  },
  {
    w: 6,
    title: 'Order, Law Enforcement & Community Policing Ethics',
    subs: ['Roles of Nigeria Police, NSCDC & FRSC', 'Constitutional Rights During Arrest & Bail', 'Community Vigilance vs Mob Jungle Justice', 'Reporting Crime Safely'],
    sum: 'Balancing lawful crime prevention with constitutional protections against illegal detention and street jungle justice.',
    sec1: 'Public peace relies on coordinated security agencies: the **Nigeria Police Force (NPF)** maintains internal order and investigates crime; **NSCDC** guards critical national pipelines, transformers, and schools; **FRSC** enforces highway safety. Citizens must NEVER resort to **mob jungle justice**, which often murders innocent bystanders and violates Section 36 right to fair trial!',
    tblHeaders: ['Agency / Principle', 'Constitutional Role', 'Citizen Safeguard'],
    tblRows: [
      ['Nigeria Police Force', 'Crime prevention, arrest & prosecution', 'Must bring suspect before court within 24–48 hours (Sec. 35)'],
      ['NSCDC', 'Protects public infrastructure & disaster aid', 'Licensed private security oversight & anti-vandalism'],
      ['Right to Silence & Counsel', 'Section 35(2) 1999 Constitution', 'Right to remain silent until lawyer/guardian arrives']
    ],
    sec2: 'Report suspicious vandalism near transformers, railway tracks, or school boreholes promptly to local authorities rather than sharing mob videos.',
    takeaways: [
      'Section 35 requires arrested suspects to be brought before a competent court promptly (within 24–48 hrs).',
      'Mob jungle justice violates human rights and frequently kills innocent people without trial.'
    ],
    qs: [
      { q: 'Why does Nigeria’s Constitution strictly prohibit street "jungle justice" against suspected thieves?', opts: ['Courts are empty', 'Mob violence denies Section 33/36 rights to life and fair trial, killing innocent people', 'Police lack pens', 'It saves petrol'], ans: 1, exp: 'Only competent courts can establish guilt after lawful evidence and fair defence.' },
      { q: 'Which federal security agency specifically protects national pipelines, cables, and public school infrastructure?', opts: ['INEC', 'NSCDC (Nigeria Security & Civil Defence Corps)', 'CBN', 'NFF'], ans: 1, exp: 'NSCDC safeguards critical national infrastructure and disaster response.' }
    ]
  },
  {
    w: 7,
    title: 'National Symbols, Loyalty & Responsible Patriotism',
    subs: ['Symbolism of Flag, Coat of Arms & Pledge', 'Constitutional vs Blind Nationalism', 'Protecting Public Facilities & Tax Compliance', 'Everyday Civic Patriotism'],
    sum: 'Distinguishing authentic patriotism (honesty, merit, tax compliance, unity) from empty slogans.',
    sec1: 'True patriotism goes far beyond singing the **National Anthem** at morning assembly—it means protecting school desks and street solar lights from vandalism, paying fair taxes, refusing exam malpractice, and treating every Nigerian student fairly regardless of state of origin. Review Nigeria’s Coat of Arms: **Black shield** (fertile soil), **Silver Y-band** (Rivers Niger & Benue), **Eagle** (strength), **Two white horses** (dignity), and **Costus spectabilis** flowers.',
    tblHeaders: ['Symbol Element', 'Official Meaning', 'Civic Reflection'],
    tblRows: [
      ['Green & White Flag', 'Green = Agriculture; White = Peace & Unity', 'Defend peaceful coexistence across ethnic groups'],
      ['Silver Y-Band', 'Confluence of Rivers Niger and Benue at Lokoja', 'Interconnected north–south economic unity'],
      ['"Unity and Faith, Peace and Progress"', 'National Motto on Coat of Arms', 'Reject hate speech; champion honest national progress']
    ],
    sec2: 'Practicing everyday patriotism inside classrooms—returning lost cash, keeping classrooms clean, respecting queues—builds the Nigeria we admire.',
    takeaways: [
      'Rivers Niger and Benue form the silver Y-band on Nigeria’s Coat of Arms.',
      'True patriotism combines respect for symbols with honest public stewardship and mutual tolerance.'
    ],
    qs: [
      { q: 'What do the two white horses flanking the shield on Nigeria’s Coat of Arms symbolize?', opts: ['Speed', 'Dignity', 'Rain', 'Commerce'], ans: 1, exp: 'White horses symbolize national dignity, while the eagle represents strength.' },
      { q: 'Which action demonstrates practical civic patriotism by a secondary school student?', opts: ['Carving initials into new wooden desks', 'Keeping school property intact, respecting queues, and welcoming peers from all states', 'Cheating on exams silently', 'Tossing wrappers out bus windows'], ans: 1, exp: 'Caring for shared public resources and fellow citizens embodies civic loyalty.' }
    ]
  },
  {
    w: 8,
    title: 'Religious Harmony, Inter-Ethnic Tolerance & Peace',
    subs: ['Nigeria’s Religious & Linguistic Plurality', 'Shared Golden Rules Across Faiths', 'Countering Hate Speech & Stereotypes', 'School Peace Clubs & Mediation'],
    sum: 'Building unity in multi-faith, multi-ethnic Nigerian classrooms through dialogue, shared goals, and anti-bias habits.',
    sec1: 'Whether Christian, Muslim, or Traditionalist, Nigerian faiths teach compassion, honesty, neighbourly care, and hospitality. Ethnic and religious conflicts flare when politicians or rumour-mongers weaponize **stereotypes**—blaming an entire ethnic group for one criminal’s error. Reject sweeping labels and judge individuals fairly by personal character!',
    tblHeaders: ['Unity Barrier', 'Harmful Effect', 'Peacebuilding Antidote'],
    tblRows: [
      ['Ethnic Stereotyping', 'Distrust & hostel/market hostility', 'Cross-cultural festivals & mixed study groups'],
      ['Inflammatory Hate Speech', 'Sparks reprisals & panic', 'Verify sources & mute divisive voices'],
      ['Exclusionary Cliques', 'Loneliness & campus bullying', 'Inclusive leadership & fair merit elections']
    ],
    sec2: 'Form **Peer Mediation Clubs** in school where trained students help classmates settle disagreements calmly before small insults escalate.',
    takeaways: [
      'Judging individuals by character rather than ethnic or religious stereotypes builds peaceful communities.',
      'Peer mediation resolves student conflicts constructively without physical retaliation.'
    ],
    qs: [
      { q: 'What is a harmful "stereotype" in multi-ethnic societies?', opts: ['Verified census figure', 'Assuming every member of an entire ethnic or faith group shares one negative trait', 'Learning a second language', 'Eating diverse local dishes'], ans: 1, exp: 'Generalizing unfairly destroys trust and fuels avoidable communal hostility.' },
      { q: 'How can Nigerian secondary schools strengthen inter-ethnic unity naturally?', opts: ['Separate dining halls by state', 'Encourage mixed group projects, sports teams, and cultural exchange days', 'Ban local proverbs', 'Cancel teamwork'], ans: 1, exp: 'Shared academic and sporting goals turn diversity into mutual friendship.' }
    ]
  },
  {
    w: 9,
    title: 'Environmental Heritage, Waste Stewardship & Climate Action',
    subs: ['Flooding, Plastic Drains & Deforestation in Nigeria', 'Zero-Litter Campuses & Tree Planting', 'Preserving Sacred Forests & Watersheds', 'Climate Resilience Duties'],
    sum: 'Protecting Nigerian rivers, forests, and urban drainage from plastic clogging, deforestation, and climate shocks.',
    sec1: 'Our environmental heritage—rainforests in Cross River, savannahs in Yankari, Niger Delta mangroves, and neighbourhood streams—sustains clean air and food. Dropping single-use sachet-water plastics into roadside gutters causes devastating **urban flash floods** across Lagos, Ibadan, Aba, and Kano! Responsible citizens sort recyclables, plant shade trees, and stop bush burning.',
    tblHeaders: ['Environmental Threat', 'Nigerian Impact', 'Citizen Action'],
    tblRows: [
      ['Drainage Plastic Dumping', 'Blocked gutters trigger rainy-season floods', 'Bin plastics & join monthly environmental sanitation'],
      ['Uncontrolled Logging', 'Loss of biodiversity & Sahel desertification', 'Plant 2 trees per felled stem; adopt solar/LPG stoves'],
      ['Oil & Industrial Spills', 'Poisons rivers & farmland fisheries', 'Report leaks promptly; enforce strict clean-up laws']
    ],
    sec2: 'Organize a school **Tree-Planting & Plastic Recycling Drive** converting collected PET bottles into bricks or saleable recycling bales.',
    takeaways: [
      'Keeping roadside drains clear of plastic sachets dramatically cuts preventable urban flood disasters.',
      'Replanting trees combats northern desertification and cools school microclimates.'
    ],
    qs: [
      { q: 'Which everyday urban habit directly worsens seasonal flash flooding in Nigerian cities?', opts: ['Planting neem trees', 'Tossing pure-water sachets and PET bottles into open drainage gutters', 'Sorting compost bins', 'Using solar lamps'], ans: 1, exp: 'Plastics choke storm drains so rainwater overflows onto streets and homes.' },
      { q: 'Why does replacing charcoal/firewood with clean cooking gas or solar cookers protect Nigerian heritage?', opts: ['Turns forests into deserts', 'Slows deforestation, soil erosion, and smoky indoor lung disease', 'Stops crops growing', 'Heats rivers'], ans: 1, exp: 'Clean energy preserves forest cover and improves household respiratory health.' }
    ]
  },
  {
    w: 10,
    title: 'Economic Citizenship: Tax, Honest Work & Anti-Vandalism',
    subs: ['How Taxes Fund Roads, Schools & Hospitals', 'PAYE, VAT & Corporate Social Responsibility', 'Dignity of Honest Labour vs "Get-Rich-Quick" Crime', 'Protecting Public Utilities'],
    sum: 'Connecting honest enterprise, fair taxation, and public infrastructure maintenance to national prosperity.',
    sec1: 'Every functional classroom, teaching hospital, and federal highway is funded primarily by **taxes (PAYE income tax, Company Tax, VAT)** collected from citizens and businesses—not magic money! Meanwhile, vandalizing railway sleepers, aluminium transmission towers, or school computers steals directly from every taxpayer’s future.',
    tblHeaders: ['Tax / Civic Duty', 'What It Funds', 'Youth Responsibility'],
    tblRows: [
      ['Income Tax (PAYE) & VAT', 'Public teachers, hospitals, paved highways', 'Support transparent receipts & demand honest budget delivery'],
      ['Infrastructure Care', 'Power transformers, libraries, lab equipment', 'Report cable theft; use school assets gently'],
      ['Dignified Enterprise', 'Trades, tech, farming, professions', 'Reject internet fraud (yahoo-yahoo) & shortcut scams']
    ],
    sec2: 'Remember: cyber fraud (*yahoo-yahoo*) ruins Nigeria’s global passport/payment reputation and leads to prison—genuine tech, livestock, solar, and professional skills build lasting wealth and honour.',
    takeaways: [
      'Tax revenues fund shared schools, roads, hospitals, and security institutions.',
      'Honest skilled labour builds enduring personal dignity and strengthens Nigeria’s global reputation.'
    ],
    qs: [
      { q: 'Why is vandalizing street transformers or railway tracks an attack on ordinary citizens rather than "government alone"?', opts: ['Politicians build tracks personally', 'Public taxes paid by working citizens fund replacement costs instead of building new hospitals/schools', 'Rails grow naturally like trees', 'Transformers regenerate monthly'], ans: 1, exp: 'Repairing vandalized utilities drains finite public tax budgets.' },
      { q: 'Which long-term habit builds respected sustainable wealth while uplifting Nigeria’s global image?', opts: ['Online impersonation scams', 'Developing genuine digital, vocational, agricultural, or academic skills', 'Cheating customers on weights', 'Evading all civic rules'], ans: 1, exp: 'Legitimate skill mastery creates durable value without legal risk or social harm.' }
    ]
  },
  {
    w: 11,
    title: 'Youth Leadership, Volunteering & Civic Advocacy',
    subs: ['Servant Leadership vs Authoritarian Bossing', 'Community Service Projects (Literacy, Blood Drives)', 'Writing Constructive Petitions & Town Halls', 'Debating Solutions Respectfully'],
    sum: 'Practicing servant leadership, structured advocacy, and neighbourhood volunteering inside Nigerian schools.',
    sec1: 'Great civic leaders listen carefully, serve humbly, and empower others (**servant leadership**). Instead of only complaining online about dirty drains or broken library fans, students can organize **clean-up Saturday squads**, peer reading clinics for JSS 1 pupils, and polite data-backed petitions to local PTA and council leaders.',
    tblHeaders: ['Civic Action', 'Healthy Execution', 'Outcome'],
    tblRows: [
      ['Servant Leadership', 'Prefect sweeps alongside team; models punctuality', 'Earns genuine peer respect without bullying'],
      ['Constructive Petition', 'Polite letter stating problem + budget-friendly fix', 'Guides PTA or Local Council action effectively'],
      ['Peer Tutoring Club', 'Senior students mentor struggling junior learners', 'Lifts whole-school WAEC/BECE pass rates']
    ],
    sec2: 'Respectful civic advocacy pairs clear facts with actionable local solutions—always distinguishing peaceful lawful expression from destructive riots.',
    takeaways: [
      'Servant leaders inspire teamwork through personal example rather than intimidation.',
      'Polite evidence-based petitions drive lasting school and community improvements.'
    ],
    qs: [
      { q: 'Which leadership style builds strongest voluntary cooperation in school clubs and communities?', opts: ['Servant leadership—modelling honesty, listening, and shared effort', 'Loud threats and favouritism', 'Hiding club funds', 'Ignoring junior members'], ans: 0, exp: 'Servant leaders earn durable trust through fairness and visible service.' },
      { q: 'What makes a student civic petition to a Principal or Local Council most persuasive?', opts: ['Insulting language in all-caps', 'Clear facts describing the issue paired with a practical low-cost solution', 'Anonymous threats', 'Rumours without names'], ans: 1, exp: 'Constructive data and actionable options help decision-makers act swiftly.' }
    ]
  },
  {
    w: 12,
    title: 'SS 1 CHS Synthesis: Constitution, Heritage & Civic Character',
    subs: ['Citizenship & Heritage Quick Matrix', 'Rights, Duties & Pre-Colonial Checks Recap', 'Environmental & Economic Citizenship Review', 'SS 1 Terminal Exam Strategy'],
    sum: 'Unifying SS 1 CHS modules spanning constitutional citizenship, Nigerian heritage sites, rule of law, and civic ethics.',
    sec1: 'Across SS 1 Term 2, you traced how Nigeria’s ancient civilizations (**Nok, Igbo-Ukwu, Benin, Oyo, Kanem-Borno**) laid foundations of craftsmanship and checks-and-balances that today’s **1999 Constitution (Chapters III & IV)** upholds alongside **rule of law, environmental stewardship, and servant leadership**.',
    tblHeaders: ['Module Pillar', 'Core Legal / Historical Anchor', 'Modern Duty'],
    tblRows: [
      ['Citizenship', 'Chapter III (Sec. 25–27)', 'Loyal service & oath compliance'],
      ['Human Rights', 'Chapter IV (Sec. 33–45)', 'Respect peers; reject jungle justice'],
      ['Heritage & Ecology', 'Nok–Benin–Festivals & Clean Drains', 'Preserve sites & keep gutters plastic-free']
    ],
    sec2: 'Review exact Constitution chapter numbers (Chapter III = Citizenship; Chapter IV = Fundamental Rights) before your terminal test!',
    takeaways: [
      'Chapter III covers Nigerian Citizenship while Chapter IV enshrines Fundamental Human Rights.',
      'Responsible citizenship unites pride in Nigerian heritage with daily integrity and environmental care.'
    ],
    qs: [
      { q: 'Which chapters of the 1999 Nigerian Constitution govern Citizenship and Fundamental Human Rights respectively?', opts: ['Chapters I & II', 'Chapter III (Citizenship) and Chapter IV (Fundamental Rights)', 'Chapters IX & X', 'Schedules 1 & 2'], ans: 1, exp: 'Chapter III addresses Citizenship (Sec. 25–32) and Chapter IV protects Fundamental Rights (Sec. 33–46).' },
      { q: 'Which historical pair connects pre-colonial governance with indigenous Nigerian metallurgy?', opts: ['Oyo Oyomesi checks & Igbo-Ukwu bronze casting', 'Roman Senate & Victorian steam trains', 'Clifford 1922 & petrol drilling', 'Paris Treaty & silicon chips'], ans: 0, exp: 'Oyo’s Oyomesi council and Igbo-Ukwu bronzes highlight indigenous institutional and artistic mastery.' }
    ]
  }
];

const SS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Public Integrity, EFCC, ICPC & Code of Conduct Bureau',
    subs: ['Economic Cost of Corruption on Schools & Roads', 'Mandates of EFCC, ICPC & CCB', 'Asset Declaration & Whistleblower Protection', 'Campus Academic Integrity'],
    sum: 'Analyzing Nigeria’s anti-corruption framework (EFCC, ICPC, CCB) and youth ethical integrity in exams and clubs.',
    sec1: 'Corruption diverts billions meant for textbooks, rural clinics, and electricity into private pockets. Nigeria fights back via three complementary institutions: **ICPC (2000)** targets systemic bribery inside ministries and universities; **EFCC (2003)** prosecutes financial crimes, money laundering, and cyber fraud; and the **Code of Conduct Bureau (CCB)** requires public officials to declare assets entering and leaving office.',
    tblHeaders: ['Agency', 'Year / Legal Focus', 'Core Enforcement Tool'],
    tblRows: [
      ['ICPC', 'Public-sector bribery & system audits', 'Anti-Corruption & Transparency Units (ACTUs) in MDAs'],
      ['EFCC', 'Money laundering, 419/cyber fraud, bank theft', 'Forensic financial tracing & asset forfeiture'],
      ['Code of Conduct Bureau (CCB)', 'Public official conflict of interest', 'Mandatory asset declaration forms & Code Tribunal']
    ],
    sec2: 'Academic integrity in SS 2—refusing exam "expo" leaks and plagiarized essays—trains the honest professionals who run clean hospitals and ministries tomorrow.',
    takeaways: [
      'ICPC reforms public-sector bribery systems while EFCC investigates economic and cyber financial crimes.',
      'Public officials must declare assets to the Code of Conduct Bureau to expose illicit enrichment.'
    ],
    qs: [
      { q: 'Which Nigerian anti-corruption body requires public officers to declare their assets before and after holding office?', opts: ['FRSC', 'Code of Conduct Bureau (CCB)', 'INEC', 'SON'], ans: 1, exp: 'CCB enforces asset declarations and Fifth Schedule public-office ethics.' },
      { q: 'Why does purchasing fake WAEC exam answers harm students long after school?', opts: ['Grades turn invisible', 'Students enter university or jobs lacking real competence and normalize lifelong fraud', 'It shortens pen ink', 'It boosts library stock'], ans: 1, exp: 'Earned mastery builds lasting competence whereas malpractice breeds systemic failure.' }
    ]
  },
  {
    w: 2,
    title: 'Public Service Ethics, Meritocracy & Bureaucracy Reform',
    subs: ['Impartiality, Anonymity & Accountability', 'Fighting Nepotism ("Man-Know-Man")', 'SERVICOM Service Charters & E-Governance', 'Digital Procurement (BPP)'],
    sum: 'Reforming civil service efficiency through merit hiring, e-procurement portals, and SERVICOM timelines.',
    sec1: 'A professional Civil Service delivers passports, teacher postings, and road contracts fairly based on **merit** rather than ethnic nepotism. Tools like **Treasury Single Account (TSA)**, **BVN/NIN payroll audits** (eliminating "ghost workers"), and **SERVICOM** timelines replace slow paper bribes with transparent digital tracking.',
    tblHeaders: ['Reform Tool', 'Abuse Eliminated', 'Citizen Benefit'],
    tblRows: [
      ['Treasury Single Account (TSA)', 'Scattered hidden ministry bank accounts', 'Real-time visibility of public government funds'],
      ['IPPIS / Biometric Payroll', 'Non-existent "ghost worker" salaries', 'Frees billions for actual salaries & infrastructure'],
      ['SERVICOM & E-Portals', 'Secret file delays demanding bribes', 'Published timelines for passports, CAC & permits']
    ],
    sec2: 'When school prefects award team slots by objective tryouts rather than close friends, they practice meritocratic public ethics.',
    takeaways: [
      'TSA and biometric payroll systems plug ghost-worker leaks and hidden ministry accounts.',
      'Merit-based hiring delivers safer bridges, better teachers, and faster public services.'
    ],
    qs: [
      { q: 'How did biometric payroll audits and the Treasury Single Account (TSA) strengthen Nigerian public finance?', opts: ['Increased paper stamps', 'Exposed ghost workers and consolidated scattered ministry revenues under CBN oversight', 'Cancelled all roads', 'Closed hospitals'], ans: 1, exp: 'Biometrics removed phantom names while TSA centralized idle government cash.' },
      { q: 'What problem arises when public contracts or hospital jobs go to unqualified relatives ("nepotism") instead of merit?', opts: ['Higher speed', 'Collapsed bridges, poor care, and discouraged skilled youths leaving the country', 'Cheaper textbooks', 'Zero taxes'], ans: 1, exp: 'Hiring without competence degrades public safety and drives brain drain.' }
    ]
  },
  {
    w: 3,
    title: 'Colonial Heritage, Nationalism & Journey to Independence',
    subs: ['1914 Amalgamation & Indirect Rule Critique', 'Nationalist Heroes (Macaulay, Azikiwe, Awolowo, Bello, Ransome-Kuti)', '1929 Aba Women’s Resistance', 'Constitutional Conferences (1951–1960)'],
    sum: 'Honouring diverse Nigerian nationalists—men and women—who won independence on October 1, 1960.',
    sec1: 'Nigerian nationalism united newspapers, trade unions, market women, and constitutional lawyers! From **Herbert Macaulay’s NNDP (1923)** and **Funmilayo Ransome-Kuti’s Abeokuta Women’s Union** (challenging unfair colonial taxation) to the **1929 Aba Women’s War**, **Nnamdi Azikiwe**, **Obafemi Awolowo**, and **Ahmadu Bello**, collective courage dismantled colonial rule peacefully.',
    tblHeaders: ['Nationalist / Movement', 'Key Role', 'Heritage Lesson'],
    tblRows: [
      ['1929 Aba Women’s Resistance', 'Protested oppressive taxation & warrant chiefs', 'Power of organized non-violent women’s solidarity'],
      ['West African Pilot (Azikiwe)', 'Used sharp journalism to awaken political pride', 'Free press accountability'],
      ['1954 Lyttleton Constitution', 'Established true regional federalism', 'Accommodated Nigeria’s vast diversity']
    ],
    sec2: 'Remember **Margaret Ekpo**, **Sawaba Gambo**, and **Funmilayo Ransome-Kuti**—Nigerian women stood squarely at the forefront of independence and suffrage!',
    takeaways: [
      'Both male constitutional leaders and women-led movements like the 1929 Aba Women’s Resistance won Nigerian freedom.',
      'The 1954 Lyttleton Constitution established Nigeria’s federal regional framework.'
    ],
    qs: [
      { q: 'What sparked the historic 1929 Women’s Resistance in eastern Nigeria (Aba Women’s War)?', opts: ['Sports rivalry', 'Unfair colonial taxes imposed without consultation and abuses by warrant chiefs', 'Radio prices', 'Railway tickets'], ans: 1, exp: 'Igbo and Ibibio women organized mass protests against arbitrary taxation and warrant chief oppression.' },
      { q: 'Which 1954 colonial charter formally adopted true federal power-sharing between Centre and Regions in Nigeria?', opts: ['Clifford 1922', 'Lyttleton Constitution 1954', 'Richards 1946', '1979 Charter'], ans: 1, exp: 'Lyttleton Constitution created regional premiers and distinct federal/regional lists.' }
    ]
  },
  {
    w: 4,
    title: 'Preserving Historical Archives, Museums & Cultural Property',
    subs: ['National Commission for Museums and Monuments (NCMM)', 'UNESCO Sites (Sukur & Osun-Osogbo)', 'Repatriation of Looted Benin Bronzes', 'Digital Archiving of Family & Community History'],
    sum: 'Protecting Nigerian antiquities against illicit trafficking and understanding the global Benin Bronze restitution movement.',
    sec1: 'After the 1897 British expedition looted thousands of sacred **Benin Bronzes and ivories**, masterpieces were scattered across European museums. Today, Nigeria’s **NCMM** works with international partners to secure **repatriation (return)** of looted heritage and trains young archivists to conserve **Sukur (Adamawa)** and **Osun-Osogbo Sacred Grove (Osun)**.',
    tblHeaders: ['Heritage Institution / Site', 'Location / Role', 'Why Protect It'],
    tblRows: [
      ['Sukur Cultural Landscape', 'Madagali, Adamawa (UNESCO 1999)', 'Dry-stone palace architecture & iron-smelting terraces'],
      ['Osun-Osogbo Sacred Grove', 'Osogbo, Osun (UNESCO 2005)', 'Living forest sanctuary & Susanne Wenger sculptures'],
      ['NCMM Anti-Trafficking Law', 'Decree 77 of 1979', 'Prohibits illegal export of ancient terracotta & bronzes']
    ],
    sec2: 'Record interviews with elders in your community—oral family histories vanish forever once elders pass on unrecorded.',
    takeaways: [
      'Nigeria’s NCMM safeguards national monuments and pursues repatriation of looted Benin and Ife antiquities.',
      'Sukur Cultural Landscape and Osun-Osogbo Sacred Grove are UNESCO World Heritage sites in Nigeria.'
    ],
    qs: [
      { q: 'What does "repatriation" refer to in Nigerian heritage advocacy regarding Benin Bronzes?', opts: ['Melting bronzes into coins', 'Returning looted historical artefacts from foreign museums back to Nigeria', 'Hiding museums underground', 'Selling antiquities online'], ans: 1, exp: 'Restitution and repatriation restore stolen cultural treasures to their rightful communities.' },
      { q: 'Which pair lists two official UNESCO World Heritage Sites located inside Nigeria?', opts: ['Zuma Rock & Eko Bridge', 'Sukur Cultural Landscape (Adamawa) & Osun-Osogbo Sacred Grove (Osun)', 'Kainji Dam & Third Mainland', 'Gashaka & Ikeja Mall'], ans: 1, exp: 'Both Sukur (1999) and Osun-Osogbo (2005) hold UNESCO World Heritage status.' }
    ]
  },
  {
    w: 5,
    title: 'Human Trafficking, Forced Labour & Child Protection Laws',
    subs: ['Child Rights Act (2003) Provisions', 'Mandate of NAPTIP Against Human Trafficking', 'Spotting Fake Overseas Job Scams', 'Ending Street Child Labour & Early Marriage'],
    sum: 'Empowering teenagers with legal safeguards under the Child Rights Act and NAPTIP to reject trafficking traps.',
    sec1: 'Every Nigerian under 18 is protected by the **Child Rights Act (2003)** against physical abuse, forced child labour, and abduction. **NAPTIP (National Agency for the Prohibition of Trafficking in Persons)** investigates cross-border trafficking rings that lure youths with fake "European football contracts" or "restaurant jobs in Libya/Europe" into debt bondage.',
    tblHeaders: ['Protection Mechanism', 'Core Mandate', 'Red Flag to Avoid'],
    tblRows: [
      ['NAPTIP Helpline (627 / 0703-000-0203)', 'Rescues victims & prosecutes traffickers', 'Agents demanding passports or swearing "juju oaths"'],
      ['Child Rights Act (2003)', 'Free basic education, health, protection <18 yrs', 'Denying children school for full-time hawking'],
      ['Verified Migration Checks', 'Check embassies & Ministry of Labour directly', '"Pay ₦2M now—fly tomorrow without interview!"']
    ],
    sec2: 'Never surrender your passport or national ID card to a "travel sponsor", and reject intimidation oaths—legitimate jobs issue verifiable contracts and official embassy visas.',
    takeaways: [
      'NAPTIP rescues trafficking survivors and prosecutes forced-labour and organ/sex trafficking syndicates.',
      'Verifying overseas visas directly with official embassies protects youths from debt bondage traps.'
    ],
    qs: [
      { q: 'Which Nigerian agency is mandated specifically to combat human trafficking and rescue victims?', opts: ['NAFDAC', 'NAPTIP', 'FRSC', 'INEC'], ans: 1, exp: 'NAPTIP investigates trafficking networks, prosecutes offenders, and rehabilitates survivors.' },
      { q: 'Which warning sign strongly indicates a fraudulent overseas human-trafficking offer?', opts: ['Formal interview at an embassy', 'Agent confiscates your passport, bans family contact, and demands secrecy oaths', 'Published university scholarship portal', 'Standard medical clearance'], ans: 1, exp: 'Confiscating travel documents and isolating victims are classic trafficker control tactics.' }
    ]
  },
  {
    w: 6,
    title: 'Consumer Rights, NAFDAC, SON & Product Safety',
    subs: ['8 Universal Consumer Rights (Safety, Redress)', 'NAFDAC Food/Drug Verification vs SON Industrial Standards', 'Federal Competition & Consumer Protection Commission (FCCPC)', 'Checking Batch Dates & Counterfeits'],
    sum: 'Exercising legal consumer protections against expired drugs, fake electrical cables, and hidden service charges.',
    sec1: 'As economic citizens, students exercise **Consumer Rights**: right to safety, accurate labelling, choice, and redress. In Nigeria, **NAFDAC** verifies packaged foods, sachet water, cosmetics, and medicines; **SON (Standards Organisation of Nigeria)** certifies cables, gas cylinders, and cement (**MANCAP mark**); and **FCCPC** defends customers against deceptive bank/telecom billing and faulty goods.',
    tblHeaders: ['Nigerian Consumer Agency', 'Products Covered', 'What Citizens Check'],
    tblRows: [
      ['NAFDAC', 'Medicines, cosmetics, drinks, packaged food', 'Active NAFDAC Reg. No., clear Expiry Date & seal'],
      ['SON (Standards Org.)', 'Electrical wires, solar panels, gas cylinders, tyres', 'SONCAP / MANCAP quality certification logos'],
      ['FCCPC', 'Consumer complaints, unfair pricing, warranties', 'Keep purchase receipts & demand repair/refund']
    ],
    sec2: 'Substandard non-copper electric wires trigger preventable market fires across Nigeria—checking SON certification literally saves lives and shops!',
    takeaways: [
      'NAFDAC regulates foods, drinks, and drugs while SON enforces quality standards on industrial goods like cables and tyres.',
      'Retaining dated purchase receipts empowers buyers to claim FCCPC redress on defective items.'
    ],
    qs: [
      { q: 'Which agency certifies the safety quality of Nigerian copper electrical cables, tyres, and LPG cooking gas cylinders?', opts: ['SON (Standards Organisation of Nigeria)', 'INEC', 'NFF', 'JAMB'], ans: 0, exp: 'SON sets and inspects industrial, building, and electrical product standards (MANCAP/SONCAP).' },
      { q: 'Why must buyers always demand an official receipt when purchasing phones, solar batteries, or medicines?', opts: ['Paper looks colourful', 'Proof of purchase establishes legal evidence for warranty repair or FCCPC complaint redress', 'Receipts charge batteries', 'It lowers VAT to zero'], ans: 1, exp: 'Receipts verify vendor identity, date, and terms for statutory consumer redress.' }
    ]
  },
  {
    w: 7,
    title: 'Emergency Preparedness, NEMA & Community Disaster Response',
    subs: ['Flood, Fire & Building Collapse Prevention', 'Role of NEMA & State SEMAs', 'First Aid Basics & Emergency Exits', 'Early-Warning Rain & Dam Alerts'],
    sum: 'Preparing secondary schools and households for floods, kitchen/electrical fires, and coordinated disaster relief.',
    sec1: 'Disasters turn deadly when communities ignore early warnings! **NEMA (National Emergency Management Agency)** coordinates national flood evacuations and relief alongside State **SEMAs** and the **Federal Fire Service**. Learn **PASS** for fire extinguishers (**Pull pin, Aim base, Squeeze lever, Sweep side-to-side**) and NEVER pour water onto burning cooking oil or live electrical sparks!',
    tblHeaders: ['Emergency Type', 'Immediate Unsafe Myth', 'Life-Saving Action'],
    tblRows: [
      ['Cooking Oil / Petrol Fire', 'Pouring bucket of water (explodes!)', 'Smother flames with metal lid, wet fire blanket, or CO₂/DCP'],
      ['Electrical Socket Spark', 'Throwing water on live switch', 'Switch off main breaker FIRST; use CO₂/dry powder'],
      ['NiMet Flood Alert', 'Driving/walking across fast brown floodwater', 'Move uphill early; turn back from submerged roads']
    ],
    sec2: 'Keep every school hall emergency exit unlocked outward during exams and practice calm 2-minute fire muster drills each term.',
    takeaways: [
      'Never throw water onto burning cooking oil or energized electrical panels—cut power and smother oxygen.',
      'Heeding NiMet flood forecasts and clearing drains prevents avoidable loss of life and property.'
    ],
    qs: [
      { q: 'What is the immediate danger of pouring water onto a blazing pot of frying groundnut oil?', opts: ['Oil freezes solid', 'Water sinks, flashes into steam, and sprays burning oil explosively across the kitchen', 'Fire stops silently', 'Pot turns silver'], ans: 1, exp: 'Boiling steam ejects flaming oil droplets upward; cover cleanly with a lid or dry chemical extinguisher.' },
      { q: 'Which federal agency coordinates national disaster response and relief across Nigeria alongside State SEMAs?', opts: ['NEMA', 'NYSC', 'NLC', 'CBN'], ans: 0, exp: 'National Emergency Management Agency (NEMA) leads federal disaster mitigation and response.' }
    ]
  },
  {
    w: 8,
    title: 'Digital Citizenship, Data Privacy (NDPA) & Cyber Ethics',
    subs: ['Nigeria Data Protection Act (NDPA 2023)', 'Protecting NIN, BVN & Biometric Data', 'Deepfakes, Phishing & Consent Before Posting', 'Building a Positive Academic Footprint'],
    sum: 'Practicing privacy hygiene under Nigeria’s Data Protection Act (NDPA) and thinking critically before posting online.',
    sec1: 'Under the **Nigeria Data Protection Act (NDPA 2023)**, your **NIN, BVN, medical notes, and photos** are protected personal data—schools, fintechs, and apps must state clear purposes and protect your records from leaks! Never post classmates’ private images without **informed consent**, and verify suspicious "grant giveaway" links before entering OTP codes.',
    tblHeaders: ['Privacy Threat', 'Real-World Harm', 'Digital Citizen Shield'],
    tblRows: [
      ['Sharing BVN/OTP on Fake Links', 'Instant bank account draining', 'Legitimate banks NEVER ask PIN/OTP via link or WhatsApp'],
      ['Posting Embarrassing Peer Photos', 'Permanent digital trauma & NDPA breach', 'Always ask explicit permission before sharing others online'],
      ['Deepfake Voice/Video Clips', 'Election/school panic rumours', 'Check official verified handles & reverse-search context']
    ],
    sec2: 'Remember that university admission panels and future employers routinely review public social handles—post portfolios you would proudly show a principal!',
    takeaways: [
      'The Nigeria Data Protection Act (NDPA) safeguards citizens’ personal and biometric data against misuse.',
      'Sharing photos of peers without consent or clicking unverified OTP links violates privacy and digital safety.'
    ],
    qs: [
      { q: 'Which 2023 Nigerian law regulates how schools, apps, and businesses collect and protect citizens’ personal data?', opts: ['Traffic Act', 'Nigeria Data Protection Act (NDPA)', 'Mining Act', 'Copyright Only'], ans: 1, exp: 'NDPA 2023 establishes data privacy rights and oversight via the Nigeria Data Protection Commission.' },
      { q: 'Why should students treat screenshots of embarrassing classmates as unethical even inside "private" chats?', opts: ['Phones lose battery fast', 'Private screenshots are easily forwarded permanently, violating dignity and privacy consent', 'Internet stops working', 'Colours fade'], ans: 1, exp: 'Nothing shared digitally stays strictly private once screenshotted.' }
    ]
  },
  {
    w: 9,
    title: 'Nigerian Arts, Architecture & Creative Industries Heritage',
    subs: ['Hausa Tubali & Yoruba Courtyard Mud Architecture', 'Adire, Aso-Oke & Kente/Akwete Weaving', 'Nollywood, Afrobeats & Contemporary Museums', 'Protecting Intellectual Property & Royalties'],
    sum: 'Connecting Nigeria’s traditional architecture and textile guilds to modern global creative industries and copyright.',
    sec1: 'Nigeria’s heritage fuels a booming global **Creative Economy**! Traditional **Hausa *tubali* mud architecture** kept homes naturally cool using thick thermal earthen walls; Abeokuta’s **Adire** indigo artisans and **Akwete** weavers inspired modern fashion runways; while **Nollywood** and **Afrobeats** carry Nigerian storytelling worldwide—protected by the **Nigerian Copyright Commission (NCC)**.',
    tblHeaders: ['Creative Heritage Form', 'Centre / Tradition', 'Modern Economic Value'],
    tblRows: [
      ['Adire & Kampala Indigo Dye', 'Abeokuta (Itoku) & Osogbo', 'Youth textile entrepreneurship & global fashion'],
      ['Akwete & Aso-Oke Looms', 'Abia & South-West (Iseyin)', 'Ceremonial luxury exports & artisan jobs'],
      ['Film, Music & Literature', 'NCC Copyright Protection', 'Royalties, streaming exports & global cultural influence']
    ],
    sec2: 'Respect creative workers by avoiding pirated exam PDFs and illegal film/music streams—copyright lets Nigerian authors and musicians earn honest livelihoods!',
    takeaways: [
      'Nigeria’s traditional textiles and architecture evolve directly into modern creative-economy exports.',
      'Honouring Nigerian Copyright Commission (NCC) rules ensures writers, artists, and musicians earn fair royalties.'
    ],
    qs: [
      { q: 'Which south-western Nigerian city is historically celebrated as a premier hub of Adire indigo-dyed textiles?', opts: ['Jos', 'Abeokuta', 'Sokoto', 'Maiduguri'], ans: 1, exp: 'Abeokuta’s Kemta and Itoku markets remain iconic centres of Adire heritage craftsmanship.' },
      { q: 'Why does downloading pirated textbooks or films hurt Nigeria’s creative youth economy?', opts: ['Makes screens brighter', 'Deprives local writers, illustrators, and filmmakers of earned royalties needed to produce new work', 'Speeds up phones', 'Increases library space'], ans: 1, exp: 'Copyright protection sustains honest creative careers.' }
    ]
  },
  {
    w: 10,
    title: 'Gender Equity, Disability Inclusion & Marginalized Rights',
    subs: ['Equal Girl-Child STEM & Civic Education', 'Discrimination Against Persons With Disabilities Act (2018)', 'Accessible Ramps, Braille & Inclusive Schools', 'Empathy Without Tokenism'],
    sum: 'Championing girl-child educational parity and accessibility rights for Nigerians living with disabilities.',
    sec1: 'A nation wastes half its talent if girls are pushed out of science or if physically/visually impaired learners cannot enter classrooms! Nigeria’s **Discrimination Against Persons With Disabilities (Prohibition) Act (2018)** mandates public buildings—including schools and transport hubs—to add **wheelchair ramps**, tactile paving, and accessible sign/Braille supports.',
    tblHeaders: ['Inclusion Focus', 'Legal / Social Guarantee', 'School Practice'],
    tblRows: [
      ['Girl-Child Education', 'Equal access to STEM, coding & leadership', 'Encourage girls equally as head prefects & engineers'],
      ['Physical Accessibility', '2018 Disability Prohibition Act', 'Gentle wheelchair ramps & clear obstacle-free walkways'],
      ['Sensory Inclusion', 'Sign language & large-print/audio study notes', 'Zero mocking; pair peer readers & inclusive seating']
    ],
    sec2: 'Check your own school assembly hall and toilets—how would a classmate using crutches or a wheelchair navigate them comfortably?',
    takeaways: [
      'Nigeria’s 2018 Disability Act mandates accessible public buildings and bans workplace/school discrimination.',
      'Empowering girl-child STEM and leadership unlocks full national talent and family prosperity.'
    ],
    qs: [
      { q: 'What does Nigeria’s Discrimination Against Persons With Disabilities (Prohibition) Act (2018) require for public buildings?', opts: ['No stairs anywhere', 'Accessibility features such as ramps, lifts, and equal non-discriminatory access', 'Higher fees for disabled learners', 'Separate cities'], ans: 1, exp: 'The Act enforces accessible infrastructure and penalizes discrimination.' },
      { q: 'Why does educating girls through secondary and STEM tracks transform entire communities?', opts: ['Girls refuse to vote', 'Boosts household health, agricultural/tech innovation, and national GDP growth', 'Reduces school attendance', 'Eliminates reading'], ans: 1, exp: 'Educated women strengthen family literacy, child survival, and economic output.' }
    ]
  },
  {
    w: 11,
    title: 'Electoral Accountability, Recall & Participatory Budgeting',
    subs: ['Manifesto Scrutiny vs Vote-Buying Traps', 'Section 69/110 Constitutional Recall Process', 'Tracking Constituency Projects Locally', 'Youth Civic Tech Trackers (BudgIT / Tracka)'],
    sum: 'Holding elected representatives accountable between elections through manifesto checks, budget tracking, and recall law.',
    sec1: 'Democracy does not end on election Saturday! Citizens who sell their vote for ₦2,000 cash or rice lose moral voice when roads fail for four years. Citizens can inspect federal/state budget allocations via civic platforms, inspect promised classroom repairs in person, and even initiate constitutional **Recall** petitions (Sections 69 & 110) if representatives abandon constituents.',
    tblHeaders: ['Civic Accountability Tool', 'How It Works', 'Why Vote-Buying Fails'],
    tblRows: [
      ['Manifesto Audits', 'Track promised clinic/borehole projects objectively', 'Selling a vote buys 1 meal at the cost of 4 years’ decay'],
      ['Constitutional Recall', 'Petition signed by >50% registered constituency voters + INEC referendum', 'Reminds lawmakers they remain answerable to voters'],
      ['Town Hall Meetings', 'Citizens question councillors & MPs publicly', 'Strengthens local project transparency']
    ],
    sec2: 'Practise manifesto scrutiny inside school elections—ask Student Council candidates *how* they will fund ideas realistically instead of cheering empty promises!',
    takeaways: [
      'Selling votes surrenders four years of civic accountability for a fleeting handout.',
      'Constitutional recall and budget tracking keep representatives answerable between elections.'
    ],
    qs: [
      { q: 'Why is accepting ₦2,000 or food packets to vote for an unqualified candidate harmful to community development?', opts: ['Paper ink stains shirts', 'Elected officials recover "cash spent" by diverting school, clinic, and road funds later', 'INEC fines voters ₦10 million', 'Ballot boxes lock forever'], ans: 1, exp: 'Vote-buying incentivizes corruption instead of public service delivery.' },
      { q: 'How can ordinary Nigerians verify whether a funded borehole or classroom project in their town was actually completed?', opts: ['Guess blindly', 'Check public budget portals/town halls and inspect the physical site with community elders', 'Wait 40 years', 'Ask social media memes only'], ans: 1, exp: 'Community project tracking exposes abandoned or inflated public contracts.' }
    ]
  },
  {
    w: 12,
    title: 'SS 2 CHS Synthesis: Integrity, Institutions & Modern Heritage',
    subs: ['EFCC/ICPC/CCB vs NAPTIP/SON/NAFDAC', 'Nationalist Heroes & UNESCO Heritage Review', 'Digital Privacy & Inclusion Synthesis', 'SS 2 Term 2 Assessment Readiness'],
    sum: 'Consolidating SS 2 CHS mastery across integrity agencies, consumer/child protection, restitution, and active citizenship.',
    sec1: 'Across SS 2 Term 2, you connected **historical anti-colonial courage** (Aba Women, Macaulay, Ransome-Kuti) with Nigeria’s modern oversight shield: **EFCC/ICPC/CCB** (public integrity), **NAPTIP** (anti-trafficking), **NAFDAC/SON/FCCPC** (consumer safety), **NDPA** (data privacy), and **2018 Disability Inclusion**.',
    tblHeaders: ['Agency Acronym', 'Primary Domain', 'Exam Quick Distinction'],
    tblRows: [
      ['EFCC vs ICPC', 'Financial crimes vs Public bribery systems', 'CCB checks public asset forms'],
      ['NAFDAC vs SON', 'Foods/drugs vs Industrial cables/gas cylinders', 'FCCPC handles billing/service complaints'],
      ['NAPTIP vs NEMA', 'Anti-trafficking vs Disaster flood/fire relief', 'NDPC/NDPA guards NIN/BVN privacy']
    ],
    sec2: 'Match each Nigerian agency acronym accurately to its exact statute and citizen protection role before attempting your SS 2 exam!',
    takeaways: [
      'Distinct agencies target corruption (EFCC/ICPC), trafficking (NAPTIP), product safety (NAFDAC/SON), and disasters (NEMA).',
      'Active citizens pair legal knowledge with personal honesty, inclusion, and community oversight.'
    ],
    qs: [
      { q: 'Which trio accurately pairs three Nigerian agencies to their exact domains?', opts: ['NAPTIP=Roads, SON=Elections, INEC=Drugs', 'NAPTIP=Anti-Trafficking, SON=Industrial Product Standards, NEMA=Disaster Relief', 'EFCC=Food Packaging, CCB=Water Pipes, FRSC=Copyright', 'FCCPC=Passports, NCC=Highways, NAFDAC=Bridges'], ans: 1, exp: 'NAPTIP fights trafficking, SON enforces product standards, and NEMA coordinates disaster relief.' },
      { q: 'Which principle unifies EFCC integrity, NDPA privacy, and anti-vote-buying advocacy?', opts: ['Accountable rule-governed citizenship protecting public trust', 'Secrecy without oversight', 'Private greed', 'Avoiding elections'], ans: 0, exp: 'Transparent accountability empowers citizens and builds trustworthy national institutions.' }
    ]
  }
];

const SS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Nigerian Federalism, INEC & Global Citizenship (ECOWAS, AU, UN)',
    subs: ['True Federalism & Resource Allocation', 'INEC, BVAS & Credible Elections', 'Nigeria’s Leadership in ECOWAS & AU', 'UN Peacekeeping & Global Citizenship'],
    sum: 'Synthesizing Nigerian federal fiscal structure, biometric voting integrity, and regional/UN diplomatic leadership.',
    sec1: 'Nigeria operates a 3-tier **Federal Republic** (Federal, 36 States + FCT, 774 Local Governments) balancing **Exclusive**, **Concurrent**, and **Residual** legislative lists. Credible democratic transitions rely on **INEC’s biometric BVAS accreditation**, peaceful legal petitions, and active youth voter participation. Globally, Nigeria co-founded **ECOWAS (1975)**, champions the **African Union (AfCFTA)**, and ranks among Africa’s top contributors to **UN peacekeeping**.',
    tblHeaders: ['Tier / Body', 'Constitutional / Global Scope', 'Key Nigerian Fact'],
    tblRows: [
      ['Exclusive vs Concurrent Lists', 'Centre-only (defence/currency) vs Shared (health/edu)', 'Federal law prevails where Concurrent laws clash'],
      ['INEC & BVAS', 'Biometric voter verification + IReV result transparency', 'Curbs multiple voting & ghost-polling inflation'],
      ['ECOWAS (1975) & AU', 'Abuja HQ; ECOMOG peace & AfCFTA free trade', 'Nigeria led Liberia/Sierra Leone peace restorations']
    ],
    sec2: 'Global citizenship means defending Nigerian democratic accountability at home while collaborating across borders on trade, climate action, and peace.',
    takeaways: [
      'Exclusive powers belong solely to the Federal Government while Concurrent powers are shared with States.',
      'Nigeria co-founded ECOWAS (1975) and champions AU AfCFTA trade and UN peacekeeping.'
    ],
    qs: [
      { q: 'In Nigeria’s federal constitution, what happens if a valid National Assembly law conflicts with a State law on the Concurrent Legislative List?', opts: ['State law cancels Federal law', 'The Federal National Assembly law prevails to the extent of inconsistency', 'Both laws become invalid', 'Local council decides'], ans: 1, exp: 'Section 4(5) establishes federal supremacy on conflicting Concurrent matters.' },
      { q: 'In which regional body—co-founded in Lagos in 1975 and headquartered in Abuja—has Nigeria anchored West African peace and free movement?', opts: ['NATO', 'ECOWAS', 'ASEAN', 'MERCOSUR'], ans: 1, exp: 'ECOWAS promotes West African economic integration, passport-free travel, and regional stability.' }
    ]
  },
  {
    w: 2,
    title: 'Fiscal Federalism, Derivation Principle & Local Autonomy',
    subs: ['Federation Account Allocation (FAAC)', '13% Natural Resource Derivation Principle', '774 Local Governments & Grassroots Delivery', 'Boosting State Internally Generated Revenue (IGR)'],
    sum: 'Analysing how Nigeria shares national revenue across tiers and why accountable Local Governments matter most to rural schools.',
    sec1: 'Fiscal federalism governs how collected oil, customs, and tax revenues inside the **Federation Account** are shared vertically among Federal (~52.68%), States (~26.72%), and **Local Governments (~20.60%)**—plus the constitutional **minimum 13% Derivation** paid to resource-producing states. Healthy states reduce over-reliance on monthly Abuja allocations by growing **Internal Revenue (IGR)** via agriculture, tech, and manufacturing without taxing poor traders harshly.',
    tblHeaders: ['Fiscal Concept', 'Mechanism', 'Grassroots Impact'],
    tblRows: [
      ['13% Derivation Principle', 'Sec. 162(2) minimum return to producing states', 'Compensates environmental/oil-belt host impacts'],
      ['LG Direct Autonomy', 'Supreme Court 2024 ruling affirming direct LG funds', 'Empowers local primary schools, markets & clinics'],
      ['Balanced State IGR', 'Productive industry taxes vs nuisance fees', 'Sustains state schools even if crude oil prices drop']
    ],
    sec2: 'Following the 2024 Supreme Court landmark affirmation of **Local Government financial autonomy**, citizens can monitor LG chairpersons directly on primary school repairs and rural clinics!',
    takeaways: [
      'Section 162(2) mandates at least 13% derivation revenue for natural-resource producing states.',
      'Direct financial autonomy strengthens Local Government accountability for rural roads, schools, and clinics.'
    ],
    qs: [
      { q: 'Under Section 162(2) of the 1999 Nigerian Constitution, what minimum derivation share is paid to states producing natural resources?', opts: ['3%', '13%', '50%', '75%'], ans: 1, exp: 'The 1999 Constitution stipulates not less than 13% derivation.' },
      { q: 'Why is strengthening State Internally Generated Revenue (IGR) through real productivity vital for Nigerian federalism?', opts: ['Eliminates all schools', 'Prevents state salary/infrastructure collapse whenever global crude oil prices drop', 'Ends voting', 'Replaces currency'], ans: 1, exp: 'Diversified agro-industrial and service IGR cushions states against volatile oil shocks.' }
    ]
  },
  {
    w: 3,
    title: 'Separation of Powers, Checks & Judicial Independence',
    subs: ['Legislature, Executive & Judiciary Roles', 'Budget Approval, Veto Override & Impeachment', 'Judicial Review & Security of Tenure', 'Protecting Courts From Political Pressure'],
    sum: 'Examining constitutional checks across Nigeria’s three branches of government and why independent judges protect liberty.',
    sec1: '**Montesquieu’s Separation of Powers** prevents tyranny by dividing state power across **Legislature** (makes laws & passes budgets), **Executive** (enforces laws & commands defence), and **Judiciary** (interprets laws & voids unconstitutional acts via **Judicial Review**). Neither the President nor a Governor can dismiss a Chief Judge arbitrarily—removal requires strict judicial council and legislative supermajority safeguards!',
    tblHeaders: ['Arm of Government', 'Primary Check on Others', 'Constitutional Example'],
    tblRows: [
      ['National Assembly (Legislature)', 'Passes Appropriation Bill, screens ministers, 2/3 veto override', 'Requires 2/3 majority to override Presidential veto'],
      ['Executive (President / Governors)', 'Assents or vetoes bills; appoints judges via NJC advice', 'Must obey court orders immediately'],
      ['Judiciary (Supreme/Appeal/High)', 'Declares unconstitutional laws or rigged elections null', 'National Judicial Council (NJC) shields court independence']
    ],
    sec2: 'When the Executive obeys adverse court judgments promptly, investor confidence and ordinary citizens’ faith in peaceful dispute resolution soar.',
    takeaways: [
      'Judicial review empowers courts to nullify legislative or executive actions that violate the Constitution.',
      'The National Assembly can override a Presidential bill veto with a two-thirds majority vote.'
    ],
    qs: [
      { q: 'Which constitutional mechanism allows the Nigerian National Assembly to enact a bill even if the President withholds assent?', opts: ['Simple majority noise', 'Passing the bill again by a two-thirds majority in both Houses', 'Asking foreign embassies', 'Issuing a decree'], ans: 1, exp: 'Section 58(5) enables a 2/3 supermajority in both chambers to override a Presidential veto.' },
      { q: 'Why does the National Judicial Council (NJC) play a central role before judges can be disciplined or removed?', opts: ['To double delays', 'To insulate judges from arbitrary firing by politicians whose cases they adjudicate', 'To write laws', 'To run elections'], ans: 1, exp: 'Independent tenure and NJC screening safeguard fearless, impartial court rulings.' }
    ]
  },
  {
    w: 4,
    title: 'Electoral Jurisprudence, Political Parties & Peaceful Transitions',
    subs: ['Multi-Party Democracy vs Single-Party Risk', 'Pre-Election vs Post-Election Tribunals', 'Role of Civil Society & Election Observers', 'Rejecting Electoral Thuggery'],
    sum: 'Understanding party internal democracy, election petition tribunals, and peaceful transfers of power.',
    sec1: 'Healthy **multi-party democracy** gives voters real policy choices on schools, security, and jobs—provided parties obey **internal democracy** during transparent primaries rather than imposing favoured candidates! Disputed results go calmly to **Election Petition Tribunals** within strict constitutional timelines, backed by **TMG/YIAGA parallel vote counts**, avoiding street arson.',
    tblHeaders: ['Electoral Safeguard', 'Function', 'Youth Role'],
    tblRows: [
      ['Transparent Party Primaries', 'Prevents godfather imposition before general polls', 'Join party youth wings advocating issue debates'],
      ['YIAGA / Observer Parallel Counts', 'Independent statistical verification at polling units', 'Volunteer as trained non-partisan polling observers'],
      ['Election Petition Tribunals', 'Legal evidence audit of disputed ballots/BVAS logs', 'Reject hired thuggery & ballot-box snatching completely']
    ],
    sec2: 'Remember the **Not Too Young To Run Act (2018)** lowered age thresholds so visionary young Nigerians can contest State Houses (25 yrs), House of Reps (25 yrs), Senate/Governor (30 yrs), and President (35 yrs)!',
    takeaways: [
      'The 2018 Not Too Young To Run Act opened House of Reps and State Assembly candidacies from age 25.',
      'Disputed election outcomes belong inside Election Petition Tribunals backed by BVAS evidence, not street violence.'
    ],
    qs: [
      { q: 'Under Nigeria’s Not Too Young To Run Act (2018), at what minimum age may a qualified citizen contest for the House of Representatives?', opts: ['18 years', '25 years', '35 years', '45 years'], ans: 1, exp: 'The 2018 constitutional amendment reduced House of Reps and State Assembly age from 30 to 25.' },
      { q: 'What is the lawful peaceful remedy when a candidate believes polling results were manipulated?', opts: ['Burn local council halls', 'File a petition backed by BVAS and polling-unit sheets at an Election Tribunal', 'Block federal highways', 'Hire street thugs'], ans: 1, exp: 'Constitutional tribunals examine documentary evidence and BVAS accreditation records.' }
    ]
  },
  {
    w: 5,
    title: 'Conflict Resolution, Alternative Dispute Resolution (ADR) & Peace',
    subs: ['Negotiation, Mediation, Conciliation & Arbitration', 'Traditional Reconciliation Rites & Peace Committees', 'Restorative vs Retributive Justice', 'Managing Farmer–Herder & Campus Conflicts'],
    sum: 'Mastering ADR peacebuilding methods and restorative justice mechanisms to heal community fractures.',
    sec1: 'Crowded courtrooms take years and harden grudges! **Alternative Dispute Resolution (ADR)** offers faster, cheaper, relationship-saving solutions: **Negotiation** (direct talks), **Mediation** (neutral third party guides voluntary agreement—cannot force judgment), and **Arbitration** (parties choose an impartial arbitrator whose award is legally binding).',
    tblHeaders: ['ADR Method', 'Third Party Role', 'Binding Outcome?'],
    tblRows: [
      ['Negotiation', 'None — disputants dialogue directly', 'Voluntary mutual pact'],
      ['Mediation', 'Neutral facilitator eases tension & listens', 'Non-binding until signed voluntarily'],
      ['Arbitration', 'Expert arbitrator hears evidence both sides', 'Binding legal award enforceable by court']
    ],
    sec2: 'In **Restorative Justice**, offenders meet victims/elders to repair actual damage (replacing broken fences, public apology) alongside accountability—healing community trust.',
    takeaways: [
      'A mediator helps disputants reach voluntary agreement, whereas an arbitrator issues a binding decision.',
      'ADR resolves civil, commercial, and community conflicts faster while preserving neighbourly ties.'
    ],
    qs: [
      { q: 'Which Alternative Dispute Resolution (ADR) method uses a neutral third party who helps disputants talk WITHOUT imposing a forced ruling?', opts: ['Litigation', 'Mediation', 'Arbitration', 'Martial law'], ans: 1, exp: 'Mediators facilitate communication and creative win-win deals owned by the parties.' },
      { q: 'How does Restorative Justice differ from purely punitive incarceration in minor community/school disputes?', opts: ['Ignores victims entirely', 'Emphasizes dialogue, repairing harm caused to victims, and reintegration', 'Uses random fines', 'Bans apologies'], ans: 1, exp: 'Restorative models centre victim healing and concrete restitution alongside responsibility.' }
    ]
  },
  {
    w: 6,
    title: 'National Integration, NYSC Heritage & Diaspora Contributions',
    subs: ['Federal Character Principle (Sec. 14(3))', 'NYSC Scheme (1973) & Unity Colleges', 'Diaspora Remittances & Brain Gain', 'Balancing Equity With Excellence'],
    sum: 'Evaluating Nigerian integration institutions (NYSC, Unity Schools, Federal Character) and diaspora innovation partnerships.',
    sec1: 'Established in **1973** after the Civil War, the **National Youth Service Corps (NYSC)** sends university/polytechnic graduates to serve communities in unfamiliar states—forging lifelong friendships, rural teaching clinics, and cross-cultural marriages! Combined with **Unity Colleges** and the **Federal Character Principle** (fair regional representation without killing merit), these institutions strengthen national cohesion.',
    tblHeaders: ['Integration Instrument', 'Origin / Aim', 'Modern Optimization'],
    tblRows: [
      ['NYSC (1973)', 'Post-war youth service in host states outside home', 'Expand CDS clinics, tech literacy & agri-enterprise'],
      ['Federal Character (Sec. 14(3))', 'Prevents single-region dominance in federal bodies', 'Combine geographic spread with strict competence thresholds'],
      ['Nigerian Diaspora (NIDCOM)', '>$20B annual remittances + global medical/tech skills', 'Build tele-mentorship & clean-energy research ties']
    ],
    sec2: 'Treat every **Diaspora** Nigerian doctor, engineer, and artisan fairly—turning "Brain Drain" into global **"Brain Gain"** partnerships!',
    takeaways: [
      'NYSC (1973) fosters grassroots national unity and rural development across unfamiliar host states.',
      'Federal Character prevents regional exclusion and works best when paired with objective competence standards.'
    ],
    qs: [
      { q: 'In which year was the National Youth Service Corps (NYSC) founded to promote national unity and reconstruction?', opts: ['1960', '1967', '1973', '1999'], ans: 2, exp: 'General Yakubu Gowon’s administration established NYSC via Decree 24 of May 1973.' },
      { q: 'What is the core constitutional objective of the Federal Character Principle (Section 14(3))?', opts: ['Ban all private firms', 'Ensure inclusive geographic representation across federal agencies so no group dominates exclusively', 'Assign same salary to all grades', 'End university admissions'], ans: 1, exp: 'It promotes national belonging and prevents perceived ethnic or regional monopolization.' }
    ]
  },
  {
    w: 7,
    title: 'Press Freedom, Investigative Journalism & Civic Literacy',
    subs: ['Section 22 Constitutional Duty of the Press', 'Freedom of Information (FOI) Act 2011', 'Distinguishing Investigative Fact From Paid Propaganda', 'Protecting Whistleblowers & Journalists'],
    sum: 'Defending independent journalism, using the FOI Act (2011), and spotting sponsored disinformation.',
    sec1: '**Section 22** of the 1999 Constitution commands the press, radio, TV, and digital outlets to *"uphold the responsibility and accountability of the Government to the people."* Empowered by the **Freedom of Information (FOI) Act 2011**, journalists and citizens can request public contract records—provided reporters verify facts rigorously to avoid malicious libel!',
    tblHeaders: ['Press Pillar', 'Legal / Civic Mandate', 'Ethical Boundary'],
    tblRows: [
      ['Section 22 (1999 Const.)', 'Watchdog holding public power accountable', 'Must maintain balanced evidence & right of reply'],
      ['FOI Act (2011)', 'Public access to government spending/records', 'Narrow exceptions only for classified national security'],
      ['Media Literacy', 'Cross-check headlines, dates, and author funding', 'Never circulate unverified slanderous gossip']
    ],
    sec2: 'Note: true journalism differs sharply from paid praise-singing (*brown envelope journalism*)—independent inquiry saves public lives by exposing fake drugs and collapsed roads early.',
    takeaways: [
      'Section 22 tasks the Nigerian press with holding government institutions accountable to citizens.',
      'The Freedom of Information Act (2011) grants citizens legal access to public agency spending records.'
    ],
    qs: [
      { q: 'Which 2011 Nigerian statute empowers citizens and journalists to formally request public spending and contract records?', opts: ['Cybercrime Act', 'Freedom of Information (FOI) Act', 'Land Use Act', 'Traffic Code'], ans: 1, exp: 'The FOI Act guarantees public right of access to non-classified government records.' },
      { q: 'Why does accepting secret bribes ("brown envelope journalism") destroy democratic accountability?', opts: ['Envelopes use recycled paper', 'Reporters suppress verified corruption stories in favour of wealthy patrons', 'It improves camera focus', 'It lowers printing ink cost'], ans: 1, exp: 'Bribed coverage replaces impartial public oversight with deceptive propaganda.' }
    ]
  },
  {
    w: 8,
    title: 'Sustainable Development Goals (SDGs) & Climate Justice',
    subs: ['UN 17 SDGs in Local Nigerian Context', 'Climate Justice: Sahel Droughts & Coastal Erosion', 'Green Jobs in Solar PV & Sustainable Agric', 'Paris Agreement & Youth Environmental Action'],
    sum: 'Linking Nigeria’s local environmental challenges to UN Sustainable Development Goals and green-economy careers.',
    sec1: 'Although Africa contributes under 4% of historical global greenhouse emissions, Nigerian farmers face shrinking **Lake Chad**, northern **Sahel desertification**, and Atlantic coastal surges in Lagos/Bayelsa—a core issue of **Climate Justice**. Achieving **SDG 4 (Quality Education), SDG 6 (Clean Water), SDG 7 (Clean Solar Energy), and SDG 13 (Climate Action)** builds green youth jobs right here at home!',
    tblHeaders: ['UN SDG Target', 'Nigerian Priority', 'Youth Action Link'],
    tblRows: [
      ['SDG 7: Clean Affordable Energy', 'Solar microgrids replacing noisy diesel gens', 'Training in Solar PV installation & repair'],
      ['SDG 13: Climate Action', 'Great Green Wall shelterbelts & clean drains', 'Community tree nurseries & flood prevention'],
      ['SDG 2: Zero Hunger', 'Climate-smart crops, livestock & drip gardens', 'School horticulture & efficient feed ratios']
    ],
    sec2: 'Every green skill you learn—solar PV wiring, drip irrigation, plastic recycling—advances national SDGs while creating sustainable self-employment.',
    takeaways: [
      'Climate justice recognizes that low-emitting nations like Nigeria suffer severe drought and flood impacts.',
      'Solar microgrids, shelterbelts, and smart agriculture create green jobs while meeting UN SDGs.'
    ],
    qs: [
      { q: 'What core fairness principle is captured by the global term "Climate Justice"?', opts: ['Banning rainfall calendars', 'Nations contributing least to global emissions suffer severe climate shocks and merit fair resilience support', 'Taxing wind speed', 'Closing schools in summer'], ans: 1, exp: 'Developing nations face disproportionate drought/flood damage despite tiny historical emissions.' },
      { q: 'Which Nigerian initiative plants continuous drought-hardy tree shelterbelts across northern states to halt Sahel desert advance?', opts: ['Great Green Wall Project', 'Tin Can Port', 'Third Mainland Bridge', 'Kainji Hydro'], ans: 0, exp: 'The Pan-African Great Green Wall restores degraded northern drylands with native tree belts.' }
    ]
  },
  {
    w: 9,
    title: 'Global Diplomacy: Commonwealth, ECOWAS, AU & UN Charter',
    subs: ['Principles of Nigerian Foreign Policy (Afrocentrism)', 'AU Agenda 2063 & AfCFTA Single Market', 'UN Security Council, UNICEF, WHO & UNESCO', 'Global Citizen Solidarity Without Inferiority'],
    sum: 'Examining Nigeria’s Afrocentric foreign policy, AfCFTA continental trade, and multilateral UN partnerships.',
    sec1: 'Since independence, **Africa has remained the centrepiece of Nigeria’s foreign policy**—from dismantling apartheid in South Africa (earning Nigeria recognition as a Frontline State!) to leading **ECOMOG** peacekeeping in Liberia/Sierra Leone and signing the **African Continental Free Trade Area (AfCFTA)** to expand "Made-in-Nigeria" exports across 1.4 billion Africans.',
    tblHeaders: ['Multilateral Body', 'Primary Purpose', 'Nigeria’s Contribution'],
    tblRows: [
      ['United Nations (UN, 1945)', 'Global peace, human rights & WHO/UNICEF aid', 'Top troop contributor to 25+ UN peacekeeping missions'],
      ['African Union (AU, 2002)', 'Agenda 2063 integration & AfCFTA trade', 'Pillar economy driving West/Central infrastructure'],
      ['Commonwealth', 'Voluntary 56-nation education & law ties', 'Academic scholarships, trade & shared legal heritage']
    ],
    sec2: 'Exporting Nigerian tech talent, music, Nollywood cinema, and processed agricultural goods across **AfCFTA** builds national respect globally.',
    takeaways: [
      'Africa as the centrepiece of Nigerian foreign policy guided anti-apartheid and ECOMOG peacekeeping.',
      'AfCFTA creates a unified continental market empowering Nigerian youth enterprises to export regionally.'
    ],
    qs: [
      { q: 'Which regional free-trade treaty removes tariffs progressively so Nigerian factories and agro-processors can sell across 50+ African nations?', opts: ['NAFTA', 'AfCFTA (African Continental Free Trade Area)', 'Brexit', 'OPEC'], ans: 1, exp: 'AfCFTA is the world’s largest free-trade area by participating countries under the AU.' },
      { q: 'Historically, which guiding doctrine shaped Nigeria’s bold opposition to colonial rule and South African apartheid?', opts: ['Isolationism', 'Afrocentrism (Africa as the centrepiece of Nigeria’s foreign policy)', 'Mercantilism', 'Non-diplomacy'], ans: 1, exp: 'Sir Abubakar Tafawa Balewa and succeeding leaders anchored Nigeria’s diplomacy on African liberation.' }
    ]
  },
  {
    w: 10,
    title: 'Constitutional Amendments, Sovereign Debt & Civic Oversight',
    subs: ['Rigidity of Section 9 Amendment Rules', 'Why Public Borrowing Needs Capital Investment', 'Monitoring Public Debt Sustainability', 'Intergenerational Justice'],
    sum: 'Understanding Section 9 constitutional amendment protections and citizen oversight over national borrowing.',
    sec1: 'Nigeria’s 1999 Constitution is **rigid**—changing ordinary sections under **Section 9** requires a **two-thirds majority in both Senate and House of Reps PLUS approval by Houses of Assembly in at least two-thirds (24 of 36) of States**! Similarly, responsible citizens question public loans: borrowing to build income-generating railways or power grids pays for itself, while borrowing for consumption burdens unborn youth (**intergenerational injustice**).',
    tblHeaders: ['Constitutional / Fiscal Concept', 'Requirement', 'Civic Rationale'],
    tblRows: [
      ['Ordinary Amendment (Sec. 9)', '2/3 NASS + 24/36 State Assemblies', 'Prevents ruling parties rewriting rules overnight'],
      ['Rights Amendment (Chapter IV)', '4/5 NASS + 24/36 State Assemblies', 'Extra super-shield protecting fundamental liberties'],
      ['Productive Capital Debt', 'Funds rail, power, ports, agro-industrial hubs', 'Generates tax revenue to repay loans sustainably']
    ],
    sec2: 'Young citizens have every democratic right to demand transparent receipts showing exact roads, power plants, or classrooms built with public borrowings.',
    takeaways: [
      'Section 9 requires 2/3 National Assembly plus 24 State Assemblies (and 4/5 NASS for Human Rights) to amend the Constitution.',
      'Public borrowing is sustainable only when invested transparently in productive wealth-creating infrastructure.'
    ],
    qs: [
      { q: 'Under Section 9 of the 1999 Constitution, how many of Nigeria’s 36 State Houses of Assembly must approve an ordinary constitutional alteration?', opts: ['At least 10 States', 'At least 18 States', 'At least 24 States (two-thirds)', 'All 36 unanimously always'], ans: 2, exp: 'Two-thirds of 36 States equals 24 State Houses of Assembly plus 2/3 NASS.' },
      { q: 'What makes a national infrastructure loan fairer to future young generations than borrowing for luxury perks?', opts: ['Higher interest penalties', 'Revenue-earning railways, solar grids, and factories grow GDP enough to repay debt cleanly', 'Invisible contracts', 'Eliminating schools'], ans: 1, exp: 'Self-liquidating capital infrastructure expands future national income.' }
    ]
  },
  {
    w: 11,
    title: 'WAEC & JAMB CHS Essay, Case-Study & Source Drills',
    subs: ['Analysing Constitutional & Heritage Excerpts', 'Structuring Evaluation Arguments ("Assess", "Critique")', 'Balancing Legal Sections With Historical Proof', 'Avoiding Vagueness in Civic Essays'],
    sum: 'Sharpening senior secondary analytical writing using exact constitutional sections, heritage sites, and agency mandates.',
    sec1: 'Top WAEC/NECO grades reward **precision** over generic slogans! When an essay asks you to *"Explain four ways Nigeria protects citizens’ rights"*, cite **(1) Chapter IV Fundamental Rights**, **(2) Independent Courts & Legal Aid Council**, **(3) National Human Rights Commission (NHRC)**, and **(4) Free Press (Section 22) & FOI Act 2011**—with concrete Nigerian illustrations.',
    tblHeaders: ['Weak Generic Phrase', 'Distinction WAEC Upgrade', 'Why Examiner Rewards It'],
    tblRows: [
      ['"People have rights"', 'Section 36 guarantees Fair Hearing & presumption of innocence', 'Cites exact legal provision cleanly'],
      ['"Government fights graft"', 'EFCC prosecutes financial fraud; ICPC & CCB enforce integrity', 'Demonstrates institutional precision'],
      ['"Nigeria helps Africa"', 'Co-founded ECOWAS (1975) & led ECOMOG/AfCFTA diplomacy', 'Supplies verifiable historical facts']
    ],
    sec2: 'Always define key terms (*Federalism*, *Naturalization*, *Mediation*, *Fiscal Derivation*) clearly in your opening two sentences.',
    takeaways: [
      'Support every civic essay point with exact constitutional sections, institutions, or historical examples.',
      'Define key political/heritage terms cleanly before launching into numbered analytical arguments.'
    ],
    qs: [
      { q: 'Which opening habit immediately raises WAEC CHS essay clarity and examiner confidence?', opts: ['Writing one huge unnumbered page', 'Defining core terms clearly first, then structuring numbered points with named institutions/sections', 'Skipping the prompt topic', 'Using text-message slang'], ans: 1, exp: 'Clear definitions plus numbered institutional examples maximize analytical rubric marks.' },
      { q: 'Which federal statutory body investigates individual human rights abuses cleanly outside formal courts?', opts: ['National Human Rights Commission (NHRC)', 'Nigerian Railway Corp', 'Customs Service', 'Meteorological Agency'], ans: 0, exp: 'NHRC receives complaints, monitors detention facilities, and advocates human rights compliance.' }
    ]
  },
  {
    w: 12,
    title: 'SS 3 CHS National Mastery & Responsible Adulthood Launch',
    subs: ['Full Constitutional & Heritage Recap', 'Ethical Civic Pledge Stepping Beyond Secondary School', 'Balancing Rights, Heritage & Global Innovation', 'Final WAEC/UTME Confidence Check'],
    sum: 'Capstone synthesis uniting Nigerian constitutional mastery, heritage pride, integrity ethics, and global readiness.',
    sec1: 'Leaving secondary school as a grounded Nigerian citizen means carrying three compasses: **Constitutional Literacy** (knowing Chapter III/IV rights, duties, federalism, and peaceful ADR), **Heritage Pride** (drawing courage from Nok, Benin, Aba, and nationalist founders), and **Unbreakable Personal Integrity** across universities, businesses, and public offices.',
    tblHeaders: ['Citizenship Compass', 'Core Knowledge Mastered', 'Lifelong Action'],
    tblRows: [
      ['Constitutional Rule', 'Sec. 25–45, Sec. 9 rigidity, Exclusive/Concurrent', 'Vote thoughtfully, monitor local LGs, reject violence'],
      ['Heritage & Culture', 'Pre-colonial checks, museums, 1929–1960 nationalists', 'Preserve languages & support creative copyright'],
      ['Integrity & Sustainability', 'EFCC/ICPC/CCB, NDPA, NAPTIP, SDGs & AfCFTA', 'Lead ethically & protect local ecology']
    ],
    sec2: 'Step into university, trade enterprise, and adult civic life ready to build a prosperous, just, and united Nigeria.',
    takeaways: [
      'Responsible citizenship bridges pride in Nigerian heritage with daily integrity and constitutional accountability.',
      'Review constitutional lists, key dates (1914, 1922, 1954, 1960, 1973, 1975, 1999, 2011, 2018, 2023) before exam day.'
    ],
    qs: [
      { q: 'Which historical timeline orders four major milestones of modern Nigeria accurately?', opts: ['1975 ECOWAS → 1914 Amalgamation → 1960 Independence → 1973 NYSC', '1914 Amalgamation → 1954 Lyttleton Federalism → 1960 Independence → 1973 NYSC', '1999 Constitution → 1922 Clifford → 1960 Independence → 1975 ECOWAS', '1973 NYSC → 1954 Lyttleton → 1914 Amalgamation → 2011 FOI'], ans: 1, exp: '1914 → 1954 → 1960 → 1973 follows exact historical progression.' },
      { q: 'What defines an exemplary young graduate stepping out of Citizenship and Heritage Studies?', opts: ['Ignoring public laws silently', 'Combining proud Nigerian heritage awareness with constitutional literacy, digital privacy, and ethical integrity', 'Participating in vote-buying', 'Dumping waste in gutters'], ans: 1, exp: 'CHS builds informed, ethical, heritage-conscious leaders for Nigeria and the world.' }
    ]
  }
];

export const CHS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('chs', 'Citizenship and Heritage Studies (CHS)', 'SS 1', '2nd Term', SS1_T2),
  ...buildTermTopics('chs', 'Citizenship and Heritage Studies (CHS)', 'SS 2', '2nd Term', SS2_T2),
  ...buildTermTopics('chs', 'Citizenship and Heritage Studies (CHS)', 'SS 3', '2nd Term', SS3_T2)
];
