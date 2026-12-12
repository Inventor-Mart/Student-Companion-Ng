import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const JSS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Unity in Diversity: Nigerian Culture, Family & National Symbols',
    subs: ['Nigeria’s National Flag, Coat of Arms, Anthem & Pledge', 'Appreciating Ethnic Diversity & Local Cuisines', 'Nuclear vs Extended Family Support', 'Respecting Public School Property'],
    sum: '2025 NERDC Social and Citizenship Studies introduction linking Nigerian family values, cultural harmony, and national symbols.',
    sec1: 'Nigeria brings together **over 250 ethnic groups** speaking 370+ languages under one proud identity! Our **National Flag** pairs **Green** (fertile agriculture) with **White** (peace and unity), while the **Coat of Arms** features the **silver Y-band** showing Rivers Niger and Benue uniting North and South.',
    tblHeaders: ['National Symbol', 'Visual Element', 'Core Meaning'],
    tblRows: [
      ['National Flag', 'Green – White – Green bands', 'Agricultural wealth & peaceful unity'],
      ['Coat of Arms', 'Black shield + Eagle + Two white horses', 'Fertile soil, national strength & dignity'],
      ['Silver Y-Band', 'Confluence shape on shield', 'Rivers Niger & Benue meeting at Lokoja']
    ],
    sec2: 'Practising unity in your JSS 1 classroom means welcoming deskmates regardless of tribe or religion and protecting school furniture for junior cohorts.',
    takeaways: [
      'The silver Y-shaped band on Nigeria’s Coat of Arms symbolizes Rivers Niger and Benue.',
      'Extended family mutual support and cultural respect bind diverse communities harmoniously.'
    ],
    qs: [
      { q: 'What do the green vertical stripes on Nigeria’s national flag represent?', opts: ['Dense oceans', 'Fertile agricultural wealth and natural prosperity', 'Silver mines', 'Desert dunes'], ans: 1, exp: 'Green stands for Nigeria’s rich agricultural land, while white signifies peace and unity.' },
      { q: 'Which two great Nigerian rivers form the silver Y-shaped confluence on the Coat of Arms?', opts: ['Cross & Imo', 'Niger & Benue', 'Ogun & Osun', 'Hadejia & Sokoto'], ans: 1, exp: 'Rivers Niger and Benue join at Lokoja, uniting Nigeria geographically.' }
    ]
  },
  {
    w: 2,
    title: 'Nigerian Values: Honesty, Integrity & Self-Reliance',
    subs: ['Truthfulness in Words & Schoolwork', 'Integrity When Nobody Is Watching', 'Dignity of Labour & Self-Reliance', 'Rejecting Greed & Shortcuts'],
    sum: 'Building foundational moral habits of honesty, discipline, and pride in honest skilled work.',
    sec1: '**Honesty** means speaking the truth and returning lost property; **Integrity** goes further—doing the right thing even when no teacher or prefect is watching! Paired with **Self-Reliance** (learning useful farming, coding, tailoring, or repair skills), these values raise trustworthy citizens whom neighbours depend upon.',
    tblHeaders: ['Civic Value', 'Classroom Example', 'Result in Society'],
    tblRows: [
      ['Honesty', 'Returning dropped cash or admitting an error', 'Builds lifelong peer and teacher trust'],
      ['Integrity', 'Refusing to peek at answer sheets unsupervised', 'Prepares honest engineers, nurses & leaders'],
      ['Self-Reliance', 'Mastering practical skills & budgeting pocket cash', 'Reduces unemployment & unhealthy dependency']
    ],
    sec2: 'Notice how every respected Nigerian business owner grew through reliable honest weights, clean change, and punctual delivery.',
    takeaways: [
      'Integrity means maintaining moral honesty even when completely unobserved.',
      'Practical vocational and digital skills build proud personal self-reliance.'
    ],
    qs: [
      { q: 'Which action best demonstrates personal "Integrity" rather than mere fear of punishment?', opts: ['Stopping cheating only when the teacher walks past', 'Submitting honest uncopied homework even when left completely alone', 'Hiding broken lab glass', 'Blaming younger pupils'], ans: 1, exp: 'Integrity is self-governed honesty without external policing.' },
      { q: 'How does youth self-reliance benefit Nigerian communities?', opts: ['Increases dependency', 'Creates skilled young problem-solvers and local micro-businesses', 'Stops school attendance', 'Reduces hygiene'], ans: 1, exp: 'Skilled self-reliant citizens generate goods, jobs, and community wealth.' }
    ]
  },
  {
    w: 3,
    title: 'Citizenship Basics: Rights & Duties of a Young Nigerian',
    subs: ['Who Is a Citizen? (Birth & Naturalization Intro)', 'Children’s Rights (Education, Name, Care, Play)', 'Civic Duties at Home & School', 'Respecting Fellow Citizens’ Rights'],
    sum: 'Introducing how Nigerian citizenship is acquired and balancing children’s rights with home/school duties.',
    sec1: 'A **citizen** is a legal member of a country protected by its laws and owing loyalty in return. Every Nigerian child enjoys basic rights—including a name, nationality, healthcare, safe shelter, and basic education—alongside daily duties: respecting elders, keeping classrooms clean, obeying traffic rules, and caring for younger siblings.',
    tblHeaders: ['Right', 'What It Protects', 'Matching Duty'],
    tblRows: [
      ['Right to Basic Education', 'Free access to JSS learning', 'Study diligently & avoid truancy'],
      ['Right to Safe Environment', 'Clean water & non-abusive home', 'Keep drains clear & treat peers kindly'],
      ['Right to Free Expression', 'Sharing respectful ideas', 'Listen calmly & never spread insults']
    ],
    sec2: 'Remember the golden rule of citizenship: **your right to swing your arm ends right where your neighbour’s nose begins!**',
    takeaways: [
      'Every child holds legal rights to education, safety, healthcare, and nationality.',
      'Civic rights stay healthy only when balanced by diligence, cleanliness, and respect for others.'
    ],
    qs: [
      { q: 'What matches a JSS student’s constitutional Right to Basic Education?', opts: ['Breaking school windows', 'Attending classes regularly, doing assignments, and protecting school books', 'Refusing to take tests', 'Bullying newcomers'], ans: 1, exp: 'Educational opportunity carries a responsibility to learn and respect school resources.' },
      { q: 'Which statement best describes the relationship between rights and duties?', opts: ['Rights exist with zero duties', 'Rights and duties go hand in hand to protect everyone fairly', 'Only adults have rights', 'Duties abolish rights'], ans: 1, exp: 'Mutual duty keeps every citizen’s rights secure.' }
    ]
  },
  {
    w: 4,
    title: 'Social Environment: Physical vs Social Surroundings',
    subs: ['Natural Physical Features (Rivers, Climate, Soil)', 'Man-Made Physical Environment (Roads, Bridges)', 'Social Groups (Primary vs Secondary)', 'Adapting Responsibly to Weather'],
    sum: 'Distinguishing Nigeria’s physical climate/landscape from social relationships inside primary and secondary groups.',
    sec1: 'Human life sits inside two intertwined worlds: the **Physical Environment** (rivers, Harmattan winds, fertile soils, paved roads, schools) and the **Social Environment** (families, classrooms, churches/mosques, sports clubs). In **Primary Groups** (family, close friends), bonds are warm and face-to-face; in **Secondary Groups** (large clubs, factories), ties are formal and task-focused.',
    tblHeaders: ['Environment / Group', 'Examples', 'Key Feature'],
    tblRows: [
      ['Primary Social Group', 'Nuclear/extended family, childhood best friends', 'Warm emotional bonds & direct personal care'],
      ['Secondary Social Group', 'Debating society, whole school assembly, trade union', 'Structured rules, larger numbers, specific goal'],
      ['Physical Environment', 'Niger River, Jos Plateau, paved streets & drains', 'Must be conserved against pollution & erosion']
    ],
    sec2: 'Observe how tropical rain patterns shape clothing, farming seasons (yam/maize planting), and house roofs across southern vs northern Nigeria!',
    takeaways: [
      'Primary groups provide close emotional bonding while secondary groups organize formal goals.',
      'Healthy physical environments sustain clean water, farming, and community comfort.'
    ],
    qs: [
      { q: 'Which example represents a PRIMARY social group characterized by intimate face-to-face bonds?', opts: ['National football league', 'Nuclear family household', 'Railway corporation', 'Bank queue'], ans: 1, exp: 'Families form tight lifelong primary emotional networks.' },
      { q: 'How does Nigeria’s physical climate directly influence local agriculture and housing?', opts: ['It has zero effect', 'Rainfall belts shape crop choices (yams/cocoa vs millet/sorghum) and sloping/insulated roofs', 'Only computers depend on rain', 'Rivers flow uphill'], ans: 1, exp: 'Physical environment dictates vegetation, farming, and architectural adaptation.' }
    ]
  },
  {
    w: 5,
    title: 'Socialization, Peer Pressure & Healthy Friendships',
    subs: ['Positive vs Negative Peer Pressure', 'Saying "No" Confidently Without Rudeness', 'Choosing Study & Sports Mentors', 'Standing Up Against Bullying'],
    sum: 'Navigating teenage friendships wisely, resisting negative peer pressure, and building bullying-free JSS classrooms.',
    sec1: '**Peer pressure** works two ways: positive peers push you to join coding clubs, sports practice, and study groups; negative peers dare you to skip lessons, bully quiet pupils, or experiment with harmful substances. True confidence means saying a calm, firm **"No, I’m focusing on my goals"** and walking away toward better company!',
    tblHeaders: ['Peer Situation', 'Negative Pull', 'Smart Citizen Response'],
    tblRows: [
      ['Truancy Dare', '"Come play video games during Maths!"', '"No thanks—I need my Maths notes intact."'],
      ['Mocking Classmate', '"Laugh at her accent/outfit!"', 'Refuse to laugh; include the classmate kindly'],
      ['Study Partnership', '"Let’s quiz each other before Friday’s test"', 'Join warmly & share revision flashcards']
    ],
    sec2: 'Tell a trusted form teacher or school counsellor immediately whenever persistent bullying threatens any student’s safety.',
    takeaways: [
      'Firm, calm refusal protects you from destructive dares while keeping true friendships healthy.',
      'Reporting bullying early makes classrooms safe and welcoming for every learner.'
    ],
    qs: [
      { q: 'Which situation illustrates POSITIVE peer influence in JSS 1?', opts: ['Skipping assembly behind toilets', 'Friends inviting you to prepare science quiz flashcards together after school', 'Hiding someone’s bag', 'Copying answers in class'], ans: 1, exp: 'Encouraging healthy academic and moral habits is positive peer influence.' },
      { q: 'What is the safest and bravest step when a peer repeatedly bullies or extorts lunch money from a younger student?', opts: ['Laugh silently', 'Stand with the target and report clearly to a teacher or school counsellor', 'Join the bully to stay safe', 'Post mockery online'], ans: 1, exp: 'Adult intervention stops bullying safely and supports affected pupils.' }
    ]
  },
  {
    w: 6,
    title: 'Common Social Problems: Cultism, Truancy & Exam Malpractice',
    subs: ['Why Secret Cults Destroy Youth Futures', 'Root Causes & Consequences of Truancy', 'Fighting Exam Malpractice Early', 'Healthy Stress Relief & Honest Effort'],
    sum: 'Understanding why secret cults, truancy, and exam cheating harm teenagers and how school clubs defeat them.',
    sec1: 'Criminal **cultism**, habitual **truancy** (skipping school), and **examination malpractice** steal students’ peace and ruin long-term careers. Secret cults lure lonely youths with false "protection" promises, then trap them in violence, expulsion, or prison! Build unshakeable safety instead through open legitimate **Young Farmers, Debate, Boy Scouts/Girls’ Brigade, and Sports clubs**.',
    tblHeaders: ['Social Problem', 'Hidden Trap', 'Positive Alternative'],
    tblRows: [
      ['Secret Cultism', 'Fake brotherhood leading to violence & arrest', 'Join open school clubs, faith fellowships & athletics'],
      ['Truancy', 'Missed lessons pile up into exam failure', 'Seek help early from teachers on tough topics'],
      ['Exam Malpractice', 'Result cancellation + weak skill base', 'Short daily revision blocks 3 weeks before exams']
    ],
    sec2: 'Never accept secret initiations or midnight bush meetings from older bullies—report recruitment attempts immediately to parents and principals.',
    takeaways: [
      'Secret cults trap students in violence and expulsion, whereas open school clubs build true friendship.',
      'Consistent daily study eliminates panic and renders exam cheating unnecessary.'
    ],
    qs: [
      { q: 'Why must students reject invitations to join secret groups promising "campus protection"?', opts: ['Uniforms cost little', 'Secret cults involve violence, illegal extortion, expulsion, and lifelong criminal records', 'Teachers reward them', 'They teach mathematics'], ans: 1, exp: 'Lawful school authorities and parents—never violent gangs—protect student welfare.' },
      { q: 'What immediate academic consequence awaits candidates caught sneaking hidden notes into exams?', opts: ['Bonus marks', 'Paper cancellation and potential ban from national examination bodies', 'Free scholarship', 'Automatic promotion'], ans: 1, exp: 'Exam boards cancel tainted scripts and bar offenders.' }
    ]
  },
  {
    w: 7,
    title: 'Cultural Diversity Across Nigeria: Dress, Food & Languages',
    subs: ['Celebrating Nigerian Traditional Attires (Babanriga, Isiagu, Iro & Buba)', 'Regional Dishes (Amala, Tuwo, Afang, Banga)', 'Polite Greetings Across Major Languages', 'Respect Without Ridicule'],
    sum: 'Exploring rich regional dress, cuisine, and greetings across Nigeria to deepen classroom respect.',
    sec1: 'Learning basic respectful greetings across Nigerian cultures—*Ekaaro / Ekaasan* (Yoruba), *Ina kwana / Sannu* (Hausa), *Ututu oma / Ndewo* (Igbo), *Migue / Migwo* (Urhobo/Edo)—opens smiles instantly! Traditional outfits like **Babanriga**, **Isiagu**, **Iro & Buba**, **Tiv Anger**, and **Efik Onyonyo** reflect artistry we wear proudly on cultural days.',
    tblHeaders: ['Cultural Heritage', 'Region / Community', 'Distinctive Pride'],
    tblRows: [
      ['Tiv Anger & Idoma Cloth', 'Benue / North-Central', 'Hand-woven black-and-white / red striped looms'],
      ['Isiagu & Akwete', 'South-East Nigeria', 'Lion-head tunic & intricate woven textiles'],
      ['Agbada / Iro & Buba + Adire', 'South-West Nigeria', 'Flowing embroidered robes & indigo prints']
    ],
    sec2: 'Never mock a classmate’s local accent, surname, or lunch—cultural curiosity turns diverse schools into joyous mini-Nigerias!',
    takeaways: [
      'Learning respectful greetings in neighbours’ languages builds instant warmth and unity.',
      'Traditional textiles like Akwete, Adire, and Tiv Anger sustain artisan pride and jobs.'
    ],
    qs: [
      { q: 'Which black-and-white striped traditional woven cloth is an iconic heritage emblem of the Tiv people in Benue State?', opts: ['Adire', 'Anger cloth', 'Tartan plaid', 'Silk denim'], ans: 1, exp: 'Bold black-and-white handwoven Anger cloth honours Tiv heritage.' },
      { q: 'How should JSS students treat classmates speaking English with unfamiliar regional accents?', opts: ['Mimic and tease loudly', 'Listen respectfully with friendliness—multilingualism is a strength!', 'Exclude them from groups', 'Refuse group tasks'], ans: 1, exp: 'Most Nigerians speak two or three languages—multilingual brains deserve respect.' }
    ]
  },
  {
    w: 8,
    title: 'Cooperation, Community Service & Neighbourhood Clean-Up',
    subs: ['Collective Effort (Aro, Gayya, Oru Community Work)', 'Maintaining School Compounds & Toilets', 'Sorting Compostables From Plastics', 'Helping Elderly & Disabled Neighbours'],
    sum: 'Practising traditional Nigerian communal self-help spirit in keeping schools and neighbourhoods clean and caring.',
    sec1: 'Nigerian communities built roads, town halls, and clinics long before bulldozers through communal work traditions (**Oru** in Igbo, **Gayya** in Hausa, **Aro/Owe** in Yoruba)! Cleaning gutters, washing shared school toilet handles, planting courtyard flowers, and assisting elderly neighbours carrying heavy groceries keep traditional neighbourliness vibrant.',
    tblHeaders: ['Communal Term', 'Region', 'Positive School Application'],
    tblRows: [
      ['Gayya / Oru / Aro', 'North / East / West Nigeria', 'Saturday morning teamwork clearing grass & drains'],
      ['Waste Sorting', 'Two-bin separation (food vs plastic)', 'Food peels feed compost; plastics go to recyclers'],
      ['Neighbour Care', 'Greeting & helping seniors/disabled peers', 'Hold doors open & keep walkways clutter-free']
    ],
    sec2: 'Never drop biscuit wrappers on school fields—pocket your wrapper until reaching the bin so yards stay spotless without extra labour!',
    takeaways: [
      'Indigenous communal work traditions (Gayya, Oru, Aro) show Nigerians excel through teamwork.',
      'Pocketing litter until reaching a bin protects drains from floods and saves school labour.'
    ],
    qs: [
      { q: 'What traditional principle do "Gayya", "Oru", and "Aro" share across Nigerian communities?', opts: ['Solo selfishness', 'Voluntary collective teamwork to build shared community infrastructure or harvest crops', 'Destroying fences', 'Banning neighbours'], ans: 1, exp: 'All three indigenous concepts mobilize cooperative community strength.' },
      { q: 'Why does separating plastic bottles from banana peels make school waste management easier?', opts: ['Plastics melt faster in rain', 'Organic peels compost into garden fertilizer while clean plastics can be recycled/sold', 'Bins look heavier', 'It stops sunlight'], ans: 1, exp: 'Separating wet organic scraps keeps dry recyclables clean and valuable.' }
    ]
  },
  {
    w: 9,
    title: 'Safety at Home, School & Public Places',
    subs: ['Electrical Socket, Gas & Stove Safety', 'Laboratory & Workshop Goggles/Order', 'Avoiding Open Manholes, Fallen Wires & Strangers', 'Memorizing Parent & Emergency Numbers'],
    sum: 'Building sharp daily safety habits around cooking gas, electricity, broken power cables, and stranger awareness.',
    sec1: 'Preventable accidents injure thousands of youths yearly! Check gas cylinder hoses with soapy water (bubbles = leak—never test with a match!), keep wet hands off electric switches, stay **at least 10 metres clear** of fallen overhead PHCN/DISCO power wires, and memorize both parents’ phone numbers by heart.',
    tblHeaders: ['Daily Hazard', 'Dangerous Mistake', 'Safe Habit'],
    tblRows: [
      ['Gas Smell in Kitchen', 'Lighting match or flipping light switch', 'Open windows wide, turn cylinder valve OFF, call adult'],
      ['Snapped Street Power Cable', 'Stepping near puddles around wire', 'Stay 10+ metres away & warn passers-by urgently'],
      ['Wet Bathroom Floor', 'Using plugged electric iron barefoot', 'Dry feet & unplug appliances before handling']
    ],
    sec2: 'Never accept surprise car rides or snacks from unfamiliar strangers claiming "your mum sent me" without checking directly with school teachers or parents.',
    takeaways: [
      'Never strike matches or touch wall switches when smelling leaking cooking gas—open windows and turn off valve.',
      'Stay well clear of fallen electrical wires, especially across rainwater puddles.'
    ],
    qs: [
      { q: 'Upon smelling sharp cooking gas inside a closed kitchen, what is the FIRST safe step?', opts: ['Light a match to check leak', 'Open windows wide, turn off cylinder regulator, and leave electrical switches untouched', 'Turn on ceiling fan switch immediately', 'Close all doors tightly'], ans: 1, exp: 'Any switch spark can ignite accumulated gas; ventilate calmly without sparks.' },
      { q: 'Why must pedestrians keep far away from wet puddles touching a snapped overhead street cable?', opts: ['Shoes get dusty', 'Water conducts lethal high voltage outward across wet ground', 'Cables smell bad', 'Birds sleep there'], ans: 1, exp: 'Stepping across energized wet ground creates fatal step-potential electric shock.' }
    ]
  },
  {
    w: 10,
    title: 'Abstinence, Bodily Autonomy & Guarding Youth Health',
    subs: ['Understanding Teenage Puberty Changes Respectfully', 'Right to Bodily Privacy & Saying "No"', 'Why Abstinence Protects Teenage Dreams', 'Rejecting Alcohol & Tobacco Temptations'],
    sum: 'Empowering young learners with self-respect, bodily boundaries, and drug/alcohol-free focus on academic goals.',
    sec1: 'Early adolescence brings exciting physical and emotional growth—and deserves respect! You hold full ownership over your body (**bodily autonomy**): no adult or older student has any right to touch you improperly or ask you to keep uncomfortable secrets. Practising **abstinence** and staying strictly away from cigarettes, alcohol, and shisha safeguards school focus and future health.',
    tblHeaders: ['Healthy Choice', 'Protective Benefit', 'Support Resource'],
    tblRows: [
      ['Bodily Boundaries', 'Prevents grooming & abuse early', 'Tell trusted parents, aunt, or school counsellor immediately'],
      ['Teenage Abstinence', 'Prevents unplanned teen pregnancy & STIs', 'Channel energy into sports, science, debate & faith'],
      ['Zero Nicotine / Alcohol', 'Protects developing teenage brain & lungs', 'Avoid parties serving unlabelled spiked drinks']
    ],
    sec2: 'Never drink an open cup left unattended at crowded events—always accept factory-sealed drinks opened personally.',
    takeaways: [
      'Every child has the absolute right to bodily safety and must report uncomfortable secrets to trusted adults.',
      'Healthy friendships, sports, and abstinence protect adolescent health and academic dreams.'
    ],
    qs: [
      { q: 'What should a student do immediately if an older person demands "a secret touch" in exchange for gifts or grades?', opts: ['Keep quiet out of fear', 'Firmly say NO, leave safely, and tell parents or a trusted school counsellor right away', 'Accept extra gifts', 'Hide from class'], ans: 1, exp: 'Prompt disclosure to protective adults breaks grooming traps immediately.' },
      { q: 'Why is accepting factory-sealed drinks safer than unlabelled party cups at public gatherings?', opts: ['Caps are colourful', 'Sealed containers cannot be silently spiked with hidden alcohol or sedative drugs', 'Water freezes slower', 'Cans weigh less'], ans: 1, exp: 'Unattended cups carry beverage-spiking risks.' }
    ]
  },
  {
    w: 11,
    title: 'Community Leaders, Traditional Institutions & Local Councils',
    subs: ['Roles of Obas, Emirs, Obis & Community Chiefs', 'Local Government Chairman & Ward Councillors', 'Resolving Minor Land & Market Disputes', 'Respecting Lawful Leadership'],
    sum: 'Understanding how traditional Nigerian rulers cooperate alongside elected Local Government officials for neighbourhood peace.',
    sec1: 'Nigerian towns unite **Traditional Institutions** (*Emirs, Obas, Obis, Etuboms, Chiefs*) with **Elected Local Governments** (Chairperson + Ward Councillors). Traditional rulers preserve cultural festivals, settle family/boundary disputes peacefully, and mobilize immunization drives, while Local Councils manage primary schools, market stalls, sanitation, and local roads.',
    tblHeaders: ['Community Leader', 'Core Function', 'Partnership Example'],
    tblRows: [
      ['Traditional Ruler (Oba/Emir/Obi)', 'Custodian of culture, peace mediation & morale', 'Rallies community behind child polio vaccines & school enrolment'],
      ['LG Chairperson & Councillor', 'Elected local budget, primary clinics, sanitation', 'Builds market drains & repairs ward primary schools'],
      ['Youth & Market Leaders', 'Coordinate street sanitation & petty trader fairness', 'Prevent price hoarding & maintain peaceful markets']
    ],
    sec2: 'Invite respected local councilors and community elders to school career days so students understand grassroots governance firsthand!',
    takeaways: [
      'Traditional rulers preserve cultural harmony and support local peace mediation and health drives.',
      'Elected Local Governments manage ward roads, markets, primary clinics, and primary schools.'
    ],
    qs: [
      { q: 'Which tier of elected government is constitutionally closest to rural wards, primary schools, and market sanitation?', opts: ['United Nations', 'Local Government Council', 'Federal Senate', 'Supreme Court'], ans: 1, exp: 'Nigeria’s 774 Local Governments directly oversee primary grassroots services.' },
      { q: 'How do traditional rulers partner fruitfully with modern Nigerian health agencies?', opts: ['Blocking clinics', 'Mobilizing parents and villages to embrace immunization and keep peace', 'Printing money', 'Replacing traffic lights'], ans: 1, exp: 'Respected traditional endorsement dramatically improves public health trust.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 1 Social & Citizenship Studies Synthesis',
    subs: ['National Symbols & Unity Recap', 'Honesty, Safety & Peer Pressure Checklist', 'Local Leadership & Clean Environment Review', 'JSS 1 Term 2 Assessment Prep'],
    sum: 'Wrapping up JSS 1 Term 2 Social and Citizenship Studies across symbols, integrity, personal safety, and community care.',
    sec1: 'In Term 2 you grew from learning Nigeria’s **Flag and Coat of Arms** into practising daily **integrity**, resisting negative **peer pressure and cultism**, staying safe around **gas and snapped cables**, and appreciating **traditional & local community governance**.',
    tblHeaders: ['Term 2 Domain', 'Key Takeaway', 'Daily Habit'],
    tblRows: [
      ['Unity & Symbols', 'Green/White flag; Niger-Benue silver Y', 'Greet peers kindly across cultures'],
      ['Values & Safety', 'Integrity unsupervised; 10m clear fallen wires', 'Pocket wrappers; refuse gas-leak sparks'],
      ['Community', 'Gayya/Oru/Aro teamwork + Local Council care', 'Join open clubs; report bullying early']
    ],
    sec2: 'Approach your JSS 1 end-of-term test calmly by linking each concept directly to concrete Nigerian school and family scenarios.',
    takeaways: [
      'Good citizenship begins daily in classrooms through honesty, cleanliness, and respect for diversity.',
      'Combining personal safety habits with active teamwork prepares confident young Nigerians.'
    ],
    qs: [
      { q: 'Which four habits summarize a model JSS 1 Nigerian citizen in school and neighbourhood?', opts: ['Truancy, littering, teasing, secrecy', 'Integrity, cultural respect, clean environment stewardship, and fire/electrical safety', 'Ignoring traffic, copying homework', 'Playing near fallen wires'], ans: 1, exp: 'Honesty, unity, safety awareness, and environmental care anchor responsible citizenship.' },
      { q: 'Which pair matches a Nigerian traditional leadership institution with an elected local body?', opts: ['Emir/Oba/Obi & Local Government Chairperson', 'Supreme Court & NYSC', 'EFCC & NAFDAC', 'FRSC & WAEC'], ans: 0, exp: 'Traditional monarchs collaborate closely with elected Local Government Councils.' }
    ]
  }
];

const JSS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Road Safety (FRSC), Environmental Care & Drug-Free Schools',
    subs: ['Pedestrian Safety, Signs & Pedestrian Bridges', 'Mandates of FRSC & LASTMA/State Traffic Agencies', 'Rejecting Substance Abuse & Secret Cultism', 'Community Sanitation'],
    sum: '2025 NERDC JSS 2 citizenship guide uniting highway safety rules, resisting peer drug pressure, and campus sanitation.',
    sec1: 'Thousands of road crashes happen simply from overspeeding, worn tyres, or distracted phone crossing! Pedestrians must use **overhead footbridges**, obey **zebra crossings**, and walk **facing oncoming vehicles** when roads lack sidewalks. Meanwhile, the **Federal Road Safety Corps (FRSC)** enforces seatbelts, speed limiters, and crash-helmets across Nigeria.',
    tblHeaders: ['Road Sign Shape / Colour', 'Category', 'Driver / Pedestrian Action'],
    tblRows: [
      ['Red Triangle (Point Up)', 'Warning Sign (e.g. Zebra / Bend ahead)', 'Slow down and stay alert for hazard'],
      ['Red Circle Ring', 'Prohibitory / Regulatory (e.g. No U-Turn, 50)', 'Obey limit strictly—legal offence if ignored'],
      ['Blue Rectangle / Circle', 'Informatory / Mandatory (One Way, Hospital)', 'Follow mandatory lane or service direction']
    ],
    sec2: 'Protect your brain from codeine syrups, cannabis (*igbo*), tramadol, and shisha—true popularity comes from academic drive, sports stamina, and loyal friendships.',
    takeaways: [
      'Where no pavement exists, pedestrians walk facing oncoming traffic so they see approaching cars early.',
      'Triangular road signs warn of hazards ahead, while circular red signs issue legal prohibitions.'
    ],
    qs: [
      { q: 'Which road safety rule applies when walking beside a Nigerian road that has NO paved sidewalk?', opts: ['Walk with your back to traffic wearing headphones', 'Walk on the side facing oncoming traffic while staying alert without earphones', 'Walk down the middle white line', 'Sprint backwards'], ans: 1, exp: 'Facing oncoming vehicles gives pedestrians direct eye contact and time to step clear.' },
      { q: 'What message category do red-bordered TRIANGULAR road signs universally communicate?', opts: ['Free parking', 'Warning of upcoming hazards (sharp bends, school crossings, narrow bridges)', 'Mandatory speed boost', 'Hospital menu'], ans: 1, exp: 'Triangles alert drivers early to watch for road hazards.' }
    ]
  },
  {
    w: 2,
    title: 'Preventing Drug Abuse, NDLEA & Healthy Coping Skills',
    subs: ['Prescription Misuse vs Illicit Substances', 'Mandate of NDLEA Across Nigeria', 'Spotting Early Peer Drug Traps', 'Healthy Stress Relief (Sports, Counselling)'],
    sum: 'Understanding drug misuse vs proper medical prescription, NDLEA enforcement, and healthy teenage stress management.',
    sec1: 'Every medicine becomes poison when misused! Taking unprescribed **Tramadol**, **Codeine cough syrup**, sniffing glue/petrol, or smoking cannabis destroys liver/brain neurons, sparks violent hallucinations, and wrecks school attendance. Nigeria’s **NDLEA (National Drug Law Enforcement Agency)** intercepts illicit drug cartels and runs counselling rehab centres.',
    tblHeaders: ['Substance / Agency', 'Health / Legal Harm', 'Smart Teen Shield'],
    tblRows: [
      ['Unprescribed Tramadol/Codeine', 'Seizures, respiratory arrest & severe addiction', 'Take medicines ONLY prescribed by doctors/pharmacists'],
      ['NDLEA Mandate', 'Destroys trafficking rings & supports rehab', 'Reject "study energy pills" offered by strangers'],
      ['Exam / Family Stress', 'Tempers & sleepless anxiety', 'Talk with school counsellors, exercise & rest well']
    ],
    sec2: 'Watch out for misleading "brain-booster" pills sold near exam halls—real memory thrives on sleep, clean water, and spaced revision!',
    takeaways: [
      'Using even legal pharmacy painkillers or cough syrups without medical prescription is dangerous drug abuse.',
      'NDLEA enforces narcotics control and promotes drug-free youth counselling across Nigeria.'
    ],
    qs: [
      { q: 'Which Nigerian agency enforces laws against illegal narcotics trafficking and supports youth drug rehabilitation?', opts: ['INEC', 'NDLEA', 'NFF', 'FRSC'], ans: 1, exp: 'National Drug Law Enforcement Agency (NDLEA) combats illicit drug abuse and smuggling.' },
      { q: 'Which everyday pharmacy habit counts as dangerous DRUG ABUSE?', opts: ['Finishing a doctor’s antibiotic course cleanly', 'Swallowing unprescribed tramadol or codeine syrup to "stay awake" or feel high', 'Taking vitamin C with meals', 'Using prescribed inhaler'], ans: 1, exp: 'Self-medicating psychoactive drugs without clinical diagnosis risks addiction and organ failure.' }
    ]
  },
  {
    w: 3,
    title: 'Human Rights, Duties & Standing Against Child Abuse',
    subs: ['Recognizing Physical, Emotional & Neglect Abuse', 'Child Domestic Exploitation Laws', 'Why Corporal Torture Differs From Guidance', 'Support Channels for Abused Peers'],
    sum: 'Identifying forms of child abuse and exploitation while empowering students to seek adult protection.',
    sec1: 'Under Nigeria’s Child Rights standards, **children must learn, rest, and grow free from brutal beating, starvation, sexual abuse, or exploitative all-day street hawking** during school hours! Firm, loving guidance teaches responsibility without leaving scars or emotional trauma.',
    tblHeaders: ['Form of Child Abuse', 'Warning Sign', 'Safe Support Action'],
    tblRows: [
      ['Educational Neglect / Hawking', 'Missing school daily to hawk traffic wares', 'Engage PTA/community social welfare officers'],
      ['Physical / Emotional Brutality', 'Unexplained burns, terror of returning home', 'Confide in school guidance counsellor or trusted aunt'],
      ['Online Exploitation', 'Strangers requesting private photos/videos', 'Block immediately, screenshot evidence & tell parents']
    ],
    sec2: 'Every teacher, parent, and elder shares a duty to uphold dignity—children who feel safe at home excel faster academically.',
    takeaways: [
      'Forcing school-age children to hawk in traffic instead of attending classes violates child protection laws.',
      'School counsellors, NAPTIP, and social welfare officers protect minors experiencing abuse.'
    ],
    qs: [
      { q: 'Which situation represents a clear violation of a Nigerian child’s statutory rights?', opts: ['Helping sweep bedrooms for 15 minutes before homework', 'Keeping a 10-year-old out of school all week to hawk goods on highways', 'Setting a 9 PM bedtime', 'Doing group science chores'], ans: 1, exp: 'Denying basic schooling for full-time commercial hawking breaches the Child Rights Act.' },
      { q: 'Who is best positioned inside secondary school to help confidentially if a classmate suffers severe abuse at home?', opts: ['School bully', 'School Guidance Counsellor / Principal / Social Welfare Unit', 'Random bus conductor', 'Online meme pages'], ans: 1, exp: 'Counsellors coordinate protective child-welfare support safely.' }
    ]
  },
  {
    w: 4,
    title: 'Democracy, Pillars of Government & Checks on Power',
    subs: ['Features of True Democracy (Consent, Free Press, Term Limits)', 'Legislature, Executive & Judiciary Roles in Nigeria', 'How a Bill Becomes Law', 'Why Opposition Parties Matter'],
    sum: 'Mapping how Nigeria’s three branches work together and how democratic opposition prevents dictatorship.',
    sec1: '**Democracy** (*government by the people*) thrives on periodic credible elections, majority rule respecting minority rights, an independent press, and **three balanced branches**: the **Legislature** writes laws (1st, 2nd, Committee, 3rd Reading + Presidential Assent), the **Executive** runs ministries and public policy, and the **Judiciary** settles legal disputes impartially.',
    tblHeaders: ['Democratic Pillar', 'Institution in Nigeria', 'Why Opposition Matters'],
    tblRows: [
      ['Legislature (Bicameral)', 'Senate (109) + House of Reps (360)', 'Debates bills critically & checks budget spending'],
      ['Executive', 'President / State Governors & Cabinets', 'Accountable to law—cannot rule by personal decree'],
      ['Judiciary', 'Magistrate/High/Appeal/Supreme Courts', 'Protects citizens even against powerful ministers']
    ],
    sec2: 'Notice that Nigeria’s Senate has **109 Senators** (3 per State + 1 FCT) and **360 House of Representatives** members representing federal constituencies!',
    takeaways: [
      'Nigeria’s National Assembly comprises 109 Senators and 360 House of Representatives members.',
      'Constructive political opposition and independent courts keep elected executives accountable.'
    ],
    qs: [
      { q: 'How many Senators make up Nigeria’s Senate under the 1999 Constitution (3 per State plus 1 FCT)?', opts: ['36', '109', '360', '774'], ans: 1, exp: '(36 states × 3) + 1 FCT = 109 Senators.' },
      { q: 'In a democratic lawmaking system, which stage involves detailed clause-by-clause scrutiny by specialist lawmakers?', opts: ['Committee Stage after Second Reading', 'Newspaper print only', 'Street rally', 'Executive signing'], ans: 0, exp: 'Following Second Reading debate on principles, bills undergo detailed line-by-line review in Committee.' }
    ]
  },
  {
    w: 5,
    title: 'Nigerian Economy: Savings, Banking & Avoiding Scams',
    subs: ['Functions of Money & Commercial Banks', 'Needs vs Wants Pocket-Money Budgeting', 'Spotting Ponzi "Double-Your-Money" Scams', 'Cashless Transfers & BVN Safety'],
    sum: 'Teaching smart teenage budgeting, safe banking habits, and early detection of fraudulent Ponzi money schemes.',
    sec1: 'Financial literacy protects families! Prioritize **Needs** (textbooks, uniform, food) before **Wants** (flashy sneakers, latest headphones), save 15–20% of pocket gifts steadily, and beware **"Put ₦10,000 today, collect ₦30,000 Friday!" Ponzi schemes**—if guaranteed unrealistic returns require recruiting new victims, it WILL crash!',
    tblHeaders: ['Financial Concept', 'Healthy Student Practice', 'Fraud Warning'],
    tblRows: [
      ['Budgeting (50-30-20)', 'Needs first, moderate wants, steady savings', 'Borrowing recklessly for peer show-off parties'],
      ['Commercial Banking', 'CBN-insured banks & youth savings accounts', 'Unlicensed "double-your-cash" WhatsApp pyramids'],
      ['Digital Transfers', 'Verify recipient name & bank SMS alerts', 'Fake "bank alert screenshots" by street scammers']
    ],
    sec2: 'Always verify actual mobile banking app balance—NOT just an SMS or screenshot shown by a stranger—before releasing sold school produce!',
    takeaways: [
      'Unsustainable "double-your-money" schemes pay early joiners using later victims’ cash before collapsing.',
      'Always confirm real balance inside your banking app before trusting transferred payment alerts.'
    ],
    qs: [
      { q: 'What defines a fraudulent "Ponzi" investment scheme promising impossible weekly profits?', opts: ['Regulated agricultural co-op', 'Paying early recruits using incoming new victims’ deposits with zero real wealth creation', 'Standard fixed bank savings', 'School tuck-shop receipt'], ans: 1, exp: 'Once new recruits slow down, Ponzi schemes collapse and leave latecomers ruined.' },
      { q: 'If a buyer sends a suspicious transfer screenshot for school farm eggs, how do you confirm payment safely?', opts: ['Trust the picture blindly', 'Log directly into your bank app/USSD balance to confirm settled funds', 'Delete the app', 'Give away twice as many eggs'], ans: 1, exp: 'Edited fake alert screenshots are common—settled account balance is the only proof.' }
    ]
  },
  {
    w: 6,
    title: 'Science, Technology & Responsible Digital Society',
    subs: ['How Smartphones, Satellites & AI Shape Nigerian Life', 'Digital Divide: Urban vs Rural Access', 'Preventing Cyberbullying & Fake News', 'Balancing Screen Time With Outdoor Play'],
    sum: 'Exploring how technology transforms banking, farming, and study while managing misinformation and screen addiction.',
    sec1: 'Digital tools connect rural Nigerian clinics to doctors and give JSS students entire libraries on tablets—yet **cyberbullying**, stolen passwords, and **digital addiction** harm grades and sleep! Never insult peers anonymously online, lock phones out of bedrooms 45 minutes before bedtime, and build things with tech rather than scrolling mindlessly.',
    tblHeaders: ['Tech Impact', 'Positive Citizen Use', 'Harmful Misuse'],
    tblRows: [
      ['Mobile Internet', 'Lesson notes, CBT drills, weather alerts', 'Midnight mindless doom-scrolling hurting sleep'],
      ['Social Platforms', 'Art showcases, school coding clubs', 'Cyberbullying, edited gossip & leaked secrets'],
      ['Cloud / Fintech', 'Cashless market transfers & online classes', 'Phishing clones stealing parent PINs']
    ],
    sec2: 'Remember the **THINK** test before posting any comment: *Is it True? Helpful? Inspiring? Necessary? Kind?*',
    takeaways: [
      'Active learning and creation beat passive endless scrolling for adolescent focus and sleep.',
      'Apply the THINK filter before commenting on peers or forwarding online rumours.'
    ],
    qs: [
      { q: 'How does excessive late-night phone scrolling typically hurt JSS 2 classroom performance?', opts: ['Doubles eyesight sharpness', 'Disrupts deep restorative sleep needed for memory consolidation and morning alertness', 'Charges brain batteries', 'Improves handwriting'], ans: 1, exp: 'Blue light and delayed sleep impair daytime concentration and memory recall.' },
      { q: 'What should a student do when receiving a mean cyberbullying message in a group chat?', opts: ['Reply with worse curses', 'Avoid retaliating, save screenshot evidence, block abuser, and alert parents/teachers', 'Delete all school apps forever', 'Forward it everywhere'], ans: 1, exp: 'Documenting evidence and involving trusted adults stops harassment cleanly.' }
    ]
  },
  {
    w: 7,
    title: 'Transportation, Communication & National Connectivity',
    subs: ['Road, Rail, Water & Air Transport in Nigeria', 'Telecoms, Postal Services & Digital Logistics', 'Maintaining Public Highways & Rail Tracks', 'Overloading & Speed Risks'],
    sum: 'Connecting transport corridors and modern telecom networks to Nigerian trade, unity, and commuter safety.',
    sec1: 'Smooth **railways** (Lagos–Ibadan, Abuja–Kaduna), **inland river ports** (Onitsha, Lokoja), **highways**, and **5G/fibre-optic networks** lower food prices by moving yams and cattle from northern farms swiftly to southern markets! Overloaded commercial buses, drunk driving, and vandals digging up rail clips threaten everyone’s safety.',
    tblHeaders: ['Transport Mode', 'Major Strength in Nigeria', 'Safety / Cost Issue'],
    tblRows: [
      ['Railways', 'Moves heavy cattle, cement & bulk passengers cheaply', 'Needs track protection against vandalism'],
      ['Road Highways', 'Door-to-door market access across 774 LGs', 'Potholes, overloaded trucks & overspeeding crashes'],
      ['Inland Waterways', 'Low-cost delta & river cargo boats', 'Mandatory lifejackets prevent boat-capsize tragedies']
    ],
    sec2: 'Whenever riding river ferries in Niger Delta or riverine towns, **ALWAYS wear a fitted orange lifejacket** before the boat leaves the jetty!',
    takeaways: [
      'Railways and inland waterways carry bulk cargo more economically than overloaded trucks.',
      'Wearing fitted lifejackets on river boats and seatbelts inside cars saves lives during sudden accidents.'
    ],
    qs: [
      { q: 'Which safety item must every passenger insist on wearing BEFORE boarding a river transport boat?', opts: ['Heavy winter coat', 'Properly buckled buoyant lifejacket', 'Metal boots', 'Sunglasses only'], ans: 1, exp: 'Fitted lifejackets keep non-swimmers afloat safely if river boats capsize.' },
      { q: 'How do modern rail links such as Lagos–Ibadan and Abuja–Kaduna help reduce food prices and road damage?', opts: ['Cars fly overhead', 'Trains haul bulky goods safely off overloaded highways while cutting travel times', 'They block markets', 'They run without stations'], ans: 1, exp: 'Rail freight relieves heavy-truck wear on highways and speeds inter-city commerce.' }
    ]
  },
  {
    w: 8,
    title: 'Environmental Challenges: Erosion, Flooding & Desertification',
    subs: ['Gully Erosion in South-East Nigeria', 'Northern Sahel Desertification & Tree Belts', 'Lagos/Delta Coastal Flooding & Drains', 'School Greening & Contour Ridges'],
    sum: 'Addressing Nigeria’s regional ecological threats—gullies, desert creep, and coastal floods—through practical action.',
    sec1: 'Each region faces distinct ecological challenges: severe **gully erosion** cuts roads in Anambra/Imo; advancing **desertification** dries northern pastures across Sokoto/Yobe; and **coastal/urban floods** threaten Delta and Lagos streets. Planting deep-rooted **vetiver grass**, building contour stone bunds, establishing community shelterbelts, and keeping drains plastic-free turn the tide!',
    tblHeaders: ['Ecological Threat', 'Hardest-Hit Belt', 'Practical Engineering / Nature Fix'],
    tblRows: [
      ['Gully Erosion', 'South-East / Middle Belt laterites', 'Check dams, concrete runoff chutes & vetiver grass roots'],
      ['Desertification', 'Sahel / Far-Northern States', 'Shelterbelt neem/acacia trees & drought-smart farming'],
      ['Urban Flash Flooding', 'Coastal & densely paved cities', 'Desilted gutters, permeable yards & zero plastic dumping']
    ],
    sec2: 'Start a classroom **"One Student, Two Trees"** pledge caring for planted neem, mango, or palm seedlings through their first dry season!',
    takeaways: [
      'Check dams and deep-rooted grasses slow gully erosion while northern shelterbelts block desert winds.',
      'Healthy urban drains prevent seasonal storm waters from flooding homes and schools.'
    ],
    qs: [
      { q: 'Which practical ecological action helps halt northern Sahel wind erosion and encroaching desertification?', opts: ['Felling every shade tree', 'Planting drought-tolerant tree shelterbelts and curbing indiscriminate bush burning', 'Dumping tyres in wells', 'Overgrazing dry slopes'], ans: 1, exp: 'Living tree belts act as windbreaks, hold soil moisture, and trap blowing sand.' },
      { q: 'Why does planting deep-rooted vetiver grass along farm slopes combat gully erosion effectively?', opts: ['Attracts floods', 'Dense interlocking roots bind topsoil and slow rushing rainwater velocity', 'Kills maize crops', 'Turns clay to glass'], ans: 1, exp: 'Vegetative strips dissipate sheet-flow energy before deep gullies carve out.' }
    ]
  },
  {
    w: 9,
    title: 'Peaceful Coexistence, Tolerance & School Discipline',
    subs: ['Causes of Classroom & Neighbourhood Quarrels', 'Active Listening & Calm I-Statements', 'Respecting School Rules as Freedom Guardrails', 'Forgiveness & Rebuilding Trust'],
    sum: 'Practising calm communication, constructive school discipline, and conflict de-escalation skills.',
    sec1: 'Notice how most school fights start over tiny provocations—someone stepping on a clean shoe or spreading unverified gossip! Using calm **"I-statements"** (*"I felt upset when my book was taken without asking"*) instead of name-calling lets peers apologize cleanly without pride wars. **Discipline** is not punishment—it is training yourself to keep promises and order so everyone enjoys freedom safely.',
    tblHeaders: ['Conflict Habit', 'Escalates Fight', 'De-Escalates Calmly'],
    tblRows: [
      ['Tone & Word Choice', 'Loud insults & family slurs', 'Speak softly using calm "I-statements"'],
      ['Audience Reaction', 'Gathering cheering fight circles', 'Step between calmly or fetch prefect/teacher'],
      ['After Error', 'Holding months of silent grudges', 'Genuine apology + clear fair restitution']
    ],
    sec2: 'Never film a classmate’s fight on a phone to post online—step up to interrupt conflict calmly and protect peers’ dignity!',
    takeaways: [
      'Self-discipline protects everyone’s shared safety, study peace, and mutual respect.',
      'Calm I-statements solve misunderstandings without ego battles or physical fighting.'
    ],
    qs: [
      { q: 'Why should bystanders refuse to shout "Fight! Fight!" or film quarrelling classmates on phones?', opts: ['Phones run slow', 'Cheering and filming escalate small arguments into dangerous injuries and permanent shame', 'Teachers award cameras', 'Quarreling cures headaches'], ans: 1, exp: 'Calm de-escalation prevents physical harm and emotional trauma.' },
      { q: 'Which sentence illustrates a calm constructive "I-statement" during a disagreement?', opts: ['"You are always a stupid thief!"', '"I felt frustrated when my ruler disappeared without asking; can we check together?"', '"Wait for me outside the gate!"', '"Never speak again!"'], ans: 1, exp: 'Stating personal impact invites cooperative repair instead of defensive anger.' }
    ]
  },
  {
    w: 10,
    title: 'Positive National Role Models & Civic Courage',
    subs: ['Everyday Heroes (Honest Drivers, Nurses, Teachers)', 'Historical Trailblazers (Dora Akunyili, Wole Soyinka, Gani Fawehinmi)', 'How Dora Akunyili Fought Fake Drugs', 'Choosing Real Mentors Over Flashy Influencers'],
    sum: 'Drawing practical inspiration from courageous Nigerian reformers, educators, and everyday honest workers.',
    sec1: 'Heroes do not live only in foreign comics! Remember **Prof. Dora Akunyili** risking her life at **NAFDAC** to purge lethal counterfeit medicines from Nigerian markets, **Chief Gani Fawehinmi** defending citizen rights unconditionally, and countless honest taxi drivers returning forgotten bags of cash at airports. Choose role models defined by **service, skill, and courage** rather than noisy internet clout!',
    tblHeaders: ['Role Model', 'Field of Impact', 'Civic Lesson for JSS 2'],
    tblRows: [
      ['Prof. Dora Akunyili', 'NAFDAC Public Health Reform', 'Personal courage saves millions of innocent lives'],
      ['Everyday Honest Citizens', 'Drivers, nurses, teachers returning lost property', 'Integrity shines in ordinary daily choices'],
      ['Tech / Agro Innovators', 'Nigerian engineers, doctors & ethical founders', 'Hard study + patience outlast flashy scams']
    ],
    sec2: 'Write a short profile of an honest person in your own family or local town whose quiet hard work keeps the community running.',
    takeaways: [
      'Courageous civic reformers like Prof. Dora Akunyili prove individual integrity can transform public institutions.',
      'Admire mentors for durable character and real service rather than superficial online wealth displays.'
    ],
    qs: [
      { q: 'How did Prof. Dora Akunyili demonstrate exemplary Nigerian civic courage as NAFDAC Director-General?', opts: ['Printing sports tickets', 'Fearlessly combating lethal fake medicines and unsafe food despite death threats', 'Building stadiums', 'Banning pharmacies'], ans: 1, exp: 'Her NAFDAC reforms dramatically slashed fake-drug mortality across West Africa.' },
      { q: 'Which quality separates admirable lasting role models from empty internet clout-chasers?', opts: ['Expensive sunglasses', 'Verified integrity, helpful community impact, and honest hard-earned skill', 'Most viral arguments', 'Loudest luxury cars'], ans: 1, exp: 'Character and public contribution define authentic role models.' }
    ]
  },
  {
    w: 11,
    title: 'Emergency First Aid, Road Crash Response & Humanitarian Care',
    subs: ['Checking Scene Safety First (Fallen Wires / Traffic)', 'Never Lifting Spine-Injured Crash Victims Rough', 'Calling FRSC Toll-Free 122 / 112', 'Clean Pressure on Bleeding Wounds'],
    sum: 'Learning lifesaving first-responder rules: scene safety, gentle immobilization, wound pressure, and calling FRSC 122.',
    sec1: 'Good intentions at an accident scene can kill if careless! **FIRST check for live traffic or leaking petrol**, keep matches away, and dial Nigeria’s emergency toll-free **122 (FRSC)** or **112**. **Never yank an unconscious crash victim wildly by arms and legs**—sudden twisting can snap an injured spinal cord! Apply firm clean cloth pressure to external bleeding until trained paramedics arrive.',
    tblHeaders: ['First Aid Priority', 'Safe Step', 'Dangerous Mistake'],
    tblRows: [
      ['1. Scene Safety', 'Warn oncoming traffic; stay clear of petrol leaks', 'Crowding tightly & suffocating fresh air around victim'],
      ['2. Emergency Call', 'Dial 112 or FRSC 122 giving clear landmarks', 'Filming injured people instead of calling help'],
      ['3. Spine / Bleeding', 'Keep neck still; press clean cloth on bleeding', 'Roughly dragging unconscious victims into car boots']
    ],
    sec2: 'Join your school **Red Cross / First Aid Society** to practise clean bandaging, recovery position, and fainting care hands-on.',
    takeaways: [
      'Dial Nigeria’s toll-free 112 (general emergency) or 122 (FRSC road crash) immediately with clear location details.',
      'Never lift or twist potentially spine-injured crash victims roughly—keep crowds back and wait for trained responders.'
    ],
    qs: [
      { q: 'What is Nigeria’s national toll-free emergency number for reporting highway crashes to the FRSC?', opts: ['999 only', '122 (and national 112)', '419', '888'], ans: 1, exp: 'FRSC operates 122 alongside national multi-agency emergency number 112.' },
      { q: 'Why should bystanders NOT pull an unconscious motorcycle crash victim roughly out of the road by their shoulders unless fire threatens?', opts: ['Uniforms tear', 'Rough twisting can sever an injured neck/spinal cord causing permanent paralysis', 'Traffic stops itself', 'Ambulances carry no seats'], ans: 1, exp: 'Keeping the head, neck, and spine aligned prevents secondary spinal paralysis.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 2 Social & Citizenship Studies Synthesis',
    subs: ['Road Signs, NDLEA & Child Protection Recap', 'Democracy (109/360) & Ponzi Awareness', 'Ecological Action & First Aid (112/122)', 'Ready for JSS 3 BECE Track'],
    sum: 'Consolidating JSS 2 Term 2 mastery across road/drug safety, democratic structures, personal finance, and ecology.',
    sec1: 'Across JSS 2 Term 2, you mastered critical survival and civic skills: **FRSC traffic discipline**, **NDLEA drug refusal**, **three democratic arms of government**, **spotting Ponzi & alert scams**, **vetiver/shelterbelt environmental care**, and **safe first-responder steps (112/122)**.',
    tblHeaders: ['JSS 2 Pillar', 'Quick Anchor', 'Citizen Habit'],
    tblRows: [
      ['Road & Drug Safety', 'Walk facing traffic; zero unprescribed Tramadol', 'Buckle seatbelts & check prescriptions'],
      ['Democracy & Money', '109 Senate / 360 Reps; verify banking apps', 'Reject Ponzi schemes & vote buying'],
      ['Environment & Care', 'Vetiver gullies, shelterbelts, call 112/122', 'Protect trees & keep drains clear']
    ],
    sec2: 'You step into JSS 3 ready to tackle peaceful conflict resolution, human rights treaties, and BECE distinction!',
    takeaways: [
      'Practical citizenship unites legal knowledge, personal health/safety, financial vigilance, and ecological care.',
      'Check verified facts before transferring cash, taking pills, or forwarding online alerts.'
    ],
    qs: [
      { q: 'Which safety pair combines correct pedestrian highway posture and emergency reporting?', opts: ['Walk with back to traffic; film accidents first', 'Walk facing oncoming traffic; keep crowd clear & dial 112 / FRSC 122', 'Wear dark clothes at midnight; drag victims', 'Cross beneath moving trucks'], ans: 1, exp: 'Facing traffic improves visibility while calling 112/122 summons trained emergency paramedics.' },
      { q: 'Which trio correctly matches three Nigerian institutions studied in JSS 2?', opts: ['NDLEA=Drugs, FRSC=Road Safety, NAFDAC=Food/Medicine Quality', 'NDLEA=Bridges, FRSC=Movies, INEC=Tyres', 'SON=Vaccines, NAPTIP=Traffic', 'CBN=Footpaths'], ans: 0, exp: 'NDLEA combats illicit drugs, FRSC enforces road safety, and NAFDAC guards food/drug quality.' }
    ]
  }
];

const JSS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Conflict Resolution, Peacebuilding & Democratic Participation',
    subs: ['Dialogue, Mediation & Arbitration', 'Rule of Law & Children’s Rights', 'Preparing for Youth Leadership & BECE', 'Preventing Escalation in Schools'],
    sum: 'JSS 3 Social and Citizenship Studies module on peaceful dispute resolution, rule of law, and BECE civic mastery.',
    sec1: 'Conflicts naturally arise whenever people share classrooms, markets, or land—what matters is how we solve them! Healthy communities choose **Negotiation** (direct calm talk), **Mediation** (neutral third party guides win-win compromise), or **Arbitration/Lawful Courts** (impartial ruling on evidence) rather than shouting, cliques, or violence.',
    tblHeaders: ['Resolution Method', 'How Agreement Happens', 'Best School / Community Example'],
    tblRows: [
      ['Negotiation / Dialogue', 'Both sides talk directly & trade compromises', 'Two football teams agree shared pitch schedule'],
      ['Mediation', 'Neutral counsellor or elder guides discussion', 'Settling locker or friendship misunderstandings peacefully'],
      ['Arbitration / Judiciary', 'Impartial judge/panel issues binding decision', 'Contract breach or serious criminal trial under Rule of Law']
    ],
    sec2: 'Under Nigeria’s **Rule of Law**, every citizen—prefect, governor, or student—answers equally to written law and fair hearing.',
    takeaways: [
      'Dialogue and mediation resolve disputes constructively without violence or lasting bitterness.',
      'Rule of Law guarantees equality before regular courts and impartial fair trials.'
    ],
    qs: [
      { q: 'Which conflict-resolution approach brings in a neutral school counsellor to help two angry classmates reach their OWN peaceful agreement?', opts: ['Retaliation', 'Mediation', 'Boasting', 'Mob blockade'], ans: 1, exp: 'A mediator helps parties hear each other and craft a voluntary resolution.' },
      { q: 'What does Dicey’s "Supremacy of Law" principle mean inside a constitutional democracy?', opts: ['Leaders rule by personal mood', 'No person can be punished except for a proven breach of written law before an ordinary court', 'Courts obey bribes', 'Rules change hourly'], ans: 1, exp: 'Predictable written law shields citizens from arbitrary punishment.' }
    ]
  },
  {
    w: 2,
    title: 'Nigerian Electoral Process: INEC, Voters’ Register & Ballots',
    subs: ['Independent National Electoral Commission (INEC)', 'Voter Registration Criteria (18+ Nigerian Citizen)', 'Secret Ballot, PVC & BVAS Accreditation', 'Avoiding Rigging & Ballot Snatching'],
    sum: 'Tracing how free, fair elections work from continuous voter registration to biometric polling-unit collation.',
    sec1: 'Elections give citizens peaceful power to hire—or vote out—leaders every four years! **INEC** registers eligible Nigerian citizens aged **18 years and above**, issues **PVCs**, accredits voters electronically via **BVAS**, and guarantees the **secret ballot** so nobody intimidates your private choice behind the voting screen.',
    tblHeaders: ['Electoral Stage', 'Key Rule / Tool', 'Integrity Purpose'],
    tblRows: [
      ['Voter Registration', 'Citizen, 18+ yrs, sound mind, local ward', 'Clean register prevents underage or ghost voting'],
      ['BVAS Accreditation', 'Fingerprint/facial match against PVC', 'Ensures strict "One Person, One Vote"'],
      ['Secret Ballot Casting', 'Fold paper quietly inside private booth', 'Protects voters from boss or landlord threats']
    ],
    sec2: 'Practice fair **secret-ballot prefect elections** in your school so every student learns honest democratic participation before turning 18!',
    takeaways: [
      'Nigerian citizens qualify to register and vote from age 18 upward via INEC.',
      'Secret ballots and biometric BVAS prevent voter intimidation and multiple voting.'
    ],
    qs: [
      { q: 'At what minimum age does a Nigerian citizen qualify to register and vote in national elections?', opts: ['14 years', '16 years', '18 years', '25 years'], ans: 2, exp: 'Section 77/117 sets Nigeria’s legal voting age at 18 years.' },
      { q: 'Why are voters screened inside a private screened voting booth (Secret Ballot)?', opts: ['To nap briefly', 'To ensure citizens vote freely according to conscience without fear or intimidation', 'To hide pens', 'To delay lines'], ans: 1, exp: 'Secrecy protects voters from coercion by landlords, employers, or bullies.' }
    ]
  },
  {
    w: 3,
    title: 'Constitutional Evolution & Key Features of the 1999 Constitution',
    subs: ['Written & Rigid Federal Constitution', 'Supremacy Over Every Decree or Bye-Law', 'Presidential System & Bicameral National Assembly', 'Three Tiers of Government'],
    sum: 'Understanding Nigeria’s written, rigid 1999 Constitution and how Federal, State, and Local tiers divide duties.',
    sec1: 'Nigeria’s **1999 Constitution (as amended)** is **written** (compiled in one supreme document), **rigid** (harder to amend than ordinary statutes), and **federal**—splitting duties across **Federal Government** (currency, army, foreign affairs, passports), **36 States** (state roads, state schools, local policing/courts), and **774 Local Governments** (primary clinics, markets, ward sanitation).',
    tblHeaders: ['Constitutional Trait', 'Meaning', 'Example'],
    tblRows: [
      ['Written & Supreme', 'Highest law in the land (Sec. 1)', 'Any conflicting local rule becomes void'],
      ['Presidential System', 'President is both Head of State & Govt', 'Directly elected nationally every 4 years (max 2 terms)'],
      ['Three Tiers', 'Federal + 36 States/FCT + 774 LGs', 'Each tier carries dedicated public responsibilities']
    ],
    sec2: 'Note the difference: in a **Parliamentary system** (Nigeria’s 1963 First Republic), the Prime Minister comes from parliament; in our **Presidential system**, voters elect the President and Legislature on separate ballots!',
    takeaways: [
      'Section 1 declares the 1999 Constitution supreme over every other Nigerian law or authority.',
      'Nigeria’s presidential democracy separates an independently elected Executive President from the National Assembly.'
    ],
    qs: [
      { q: 'Which feature correctly describes Nigeria’s 1999 Constitution?', opts: ['Unwritten flexible conventions only', 'Written, rigid, supreme federal presidential constitution', 'Single-tier unitary monarchy', 'Secret military decree'], ans: 1, exp: 'The 1999 Constitution is codified, supreme, rigid under Section 9, and federal.' },
      { q: 'Which government duty sits strictly on the Federal Exclusive List rather than Local Council bye-laws?', opts: ['Market stall sweeping', 'National currency (Naira), armed forces, and international passports', 'Street culvert repair', 'Primary school chalk'], ans: 1, exp: 'Defence, currency, immigration, and foreign affairs belong exclusively to the Federation.' }
    ]
  },
  {
    w: 4,
    title: 'National Security, Intelligence Awareness & Crime Prevention',
    subs: ['Internal vs External Security Agencies', 'Community Neighbourhood Watch & "See Something, Say Something"', 'Avoiding Kidnapping & Social-Media Location Leaks', 'Cybercrime Act Awareness'],
    sum: 'Coordinating citizen vigilance with lawful security agencies while keeping personal routines safe offline and online.',
    sec1: 'Security is a shared duty! While the **Armed Forces (Army, Navy, Air Force)** guard external borders and **NPF / DSS / NSCDC** protect internal order, smart students guard everyday safety: **never broadcast live home locations or daily school routes openly on public social profiles**, walk in pairs after dusk, and alert parents/security immediately if strange loitering appears around school gates.',
    tblHeaders: ['Security Habit', 'Personal Benefit', 'Cyber / Community Link'],
    tblRows: [
      ['Location Privacy Online', 'Stops strangers tracking home/school times', 'Turn off public GPS tags on social photos'],
      ['"See Something, Say Something"', 'Alerts NSCDC/Police before vandalism strikes', 'Report unattended strange bags at parks/stations'],
      ['Digital Scam Avoidance', 'Protects family BVN/NIN & laptop security', 'Cybercrime Act penalizes phishing, impersonation & hacking']
    ],
    sec2: 'Nigeria’s **Cybercrimes Act** prescribes strict prison penalties for identity theft, ATM card cloning, and online blackmail (*sextortion*).',
    takeaways: [
      'Turning off public live location tags on social posts shields families from physical tracking risks.',
      'Nigeria’s Cybercrimes Act penalizes online impersonation, phishing theft, and digital blackmail.'
    ],
    qs: [
      { q: 'Why do security advisers warn teenagers against posting live home/school check-ins on public social media?', opts: ['Slows Wi-Fi download', 'Strangers and kidnappers can map exact daily routines and home addresses', 'Cameras lose batteries', 'Friends dislike maps'], ans: 1, exp: 'Public geolocation timestamps reveal predictable physical locations.' },
      { q: 'Which agency among Nigeria’s armed security services primarily defends coastal waterways, offshore rigs, and maritime shipping?', opts: ['Nigerian Navy', 'FRSC', 'INEC', 'SON'], ans: 0, exp: 'The Nigerian Navy protects maritime borders, shipping lanes, and coastal waterways.' }
    ]
  },
  {
    w: 5,
    title: 'Human Trafficking, Illegal Migration & Youth Opportunity',
    subs: ['Push Factors vs Deceptive Pull Lies', 'Dangers of Sahara Desert & Mediterranean Routes', 'Legal Study & Skilled Trade Alternatives at Home', 'NAPTIP Reintegration Support'],
    sum: 'Contrasting deadly irregular migration promises against legitimate skilled trades, tech careers, and NAPTIP safety.',
    sec1: 'Every year, ruthless smugglers deceive ambitious Nigerian youths with promises of instant riches across the Sahara desert and inflatable Mediterranean boats—leading to organ abuse, slavery, or drowning! Build lasting opportunity honestly through **legitimate tech/trade skills, scholarships, and verified embassy visas**, never risking your life to criminal smugglers.',
    tblHeaders: ['Migration Trap', 'Reality Exposed', 'Dignified Home/Legal Path'],
    tblRows: [
      ['"Cross Libya by Road Fast"', 'Desert thirst, detention camps & ransom torture', 'Build remote digital, solar, tailoring or agro income legally'],
      ['"Pay ₦3M Now—Secret Boat"', 'Unseaworthy boats & zero work papers abroad', 'Apply transparently to official scholarships & skilled visas'],
      ['"Swear Silence Before Leaving"', 'Psychological intimidation used by traffickers', 'Contact NAPTIP 627 & trusted family elders immediately']
    ],
    sec2: 'Skilled Nigerian developers, solar engineers, nurses, and agricultural exporters earn strong international income cleanly without ever stepping onto smugglers’ trucks!',
    takeaways: [
      'Irregular desert and sea smuggling routes expose youths to forced labour, torture, and drowning.',
      'Digital, vocational, and verified academic skills unlock global opportunities safely and legally.'
    ],
    qs: [
      { q: 'Why do criminal human traffickers force victims to undergo scary secrecy rituals before travel?', opts: ['For holiday theatre', 'To create psychological fear preventing victims from reporting abuse to NAPTIP or police', 'To renew passports', 'To pay airport tax'], ans: 1, exp: 'Intimidation oaths frighten survivors out of seeking legal rescue.' },
      { q: 'Which legitimate pathway allows Nigerian youths to work globally with full safety and dignity?', opts: ['Secret desert smugglers', 'Accredited education, verified skilled trades, remote tech work, and official embassy visas', 'Stowing away on cargo ships', 'Forged passports'], ans: 1, exp: 'Accredited skills and legal documentation protect workers’ rights and safety.' }
    ]
  },
  {
    w: 6,
    title: 'Population Growth, Urbanization & Sustainable Housing',
    subs: ['Causes of Rapid Rural-Urban Migration to Lagos/Abuja', 'Pressures on Housing, Schools & Traffic', 'Developing Rural Agro-Hubs & Satellite Towns', 'Family Planning & Health Awareness'],
    sum: 'Analysing rapid Nigerian urban growth, rural infrastructure solutions, and planning liveable neighbourhoods.',
    sec1: 'Nigeria’s cities like **Lagos, Kano, Abuja, and Port Harcourt** grow rapidly as youths leave villages chasing jobs and universities (**Rural–Urban Migration**). Unplanned crowding breeds traffic gridlock, slum flooding, and overburdened classrooms! Investing in **rural electricity, cold-storage farm hubs, good secondary schools, and paved rural roads** lets youths prosper cleanly near home.',
    tblHeaders: ['Migration Driver', 'Urban Pressure', 'Balanced National Fix'],
    tblRows: [
      ['Scarce Rural Jobs/Power', 'Slum crowding & gridlock in big cities', 'Solar rural agro-processing hubs & reliable rural Wi-Fi'],
      ['High Population Growth Rate', 'Overcrowded public wards & double shifts', 'Quality healthcare, girl-child education & family planning'],
      ['Town Planning Gaps', 'Houses built over natural flood channels', 'Enforce green parks, setbacks & clean mass rail transit']
    ],
    sec2: 'Notice how **Digital Technologies** lets skilled young Nigerians work remotely for Lagos or London companies right from Enugu, Kaduna, Ibadan, or Uyo!',
    takeaways: [
      'Investing in rural power, agro-processing, and internet slows overcrowded urban slum growth.',
      'Enforcing urban drainage setbacks protects cities from deadly rainy-season floods.'
    ],
    qs: [
      { q: 'Which government investment most effectively reduces forced rural-to-urban youth migration?', opts: ['Closing rural clinics', 'Providing rural electricity/solar hubs, good schools, roads, and agro-processing jobs', 'Destroying city buses', 'Raising rural taxes'], ans: 1, exp: 'Creating modern infrastructure and agro-industrial jobs locally makes rural towns thriving centres.' },
      { q: 'Why must urban town planners stop illegal housing construction directly over natural wetland floodplains?', opts: ['Grass grows fast', 'Wetlands act as storm sponges; blocking them floods surrounding thousands of homes', 'Fish climb roofs', 'Concrete dissolves'], ans: 1, exp: 'Preserving natural storm channels prevents catastrophic urban flooding.' }
    ]
  },
  {
    w: 7,
    title: 'International Organizations: Nigeria in ECOWAS, AU & UN',
    subs: ['ECOWAS Regional Trade & Peacekeeping', 'African Union (AU) & Pan-African Solidarity', 'UN Specialized Agencies (UNICEF, UNESCO, WHO)', 'Nigerian Youths as Global Ambassadors'],
    sum: 'Tracing how Nigeria partners with ECOWAS, the African Union, and UN bodies to advance health, education, and peace.',
    sec1: 'Nigeria actively shapes world cooperation! Inside **ECOWAS (1975, HQ Abuja)**, West Africans travel visa-free with ECOWAS passports and trade regional goods; inside the **African Union (AU)**, nations build continental unity; and **UN agencies** support Nigerian communities directly—**WHO** (vaccines/disease), **UNICEF** (girls’ schooling & nutrition), and **UNESCO** (heritage & literacy).',
    tblHeaders: ['Organization', 'Key Mandate in Nigeria', 'Fact to Remember'],
    tblRows: [
      ['ECOWAS (1975)', 'Regional economic market & ECOMOG peace', 'Headquartered in Abuja; promotes free citizen movement'],
      ['WHO & UNICEF', 'Immunization, maternal care & child schooling', 'Partnered with Nigeria to eradicate wild polio in 2020!'],
      ['UNESCO', 'Science, education & World Heritage sites', 'Protects Sukur & Osun-Osogbo heritage monuments']
    ],
    sec2: 'Celebrating Nigeria’s historic **2020 Wild Polio Eradication** shows what local Nigerian health workers, traditional rulers, WHO, and UNICEF achieve together!',
    takeaways: [
      'ECOWAS was founded in 1975 and maintains its administrative Commission headquarters in Abuja.',
      'WHO, UNICEF, and UNESCO collaborate with Nigerian ministries on vaccines, schooling, and heritage.'
    ],
    qs: [
      { q: 'Which UN specialized agency leads global vaccination coordination and worked closely with Nigeria to wipe out wild polio?', opts: ['UNESCO', 'WHO (World Health Organization)', 'WTO', 'ICAO'], ans: 1, exp: 'WHO and UNICEF partnered with Nigerian communities and NPHCDA to certify Nigeria wild-polio free in 2020.' },
      { q: 'Where is the permanent Commission Headquarters of ECOWAS located?', opts: ['Accra', 'Abuja, Nigeria', 'Dakar', 'Monrovia'], ans: 1, exp: 'Abuja hosts the ECOWAS Commission headquarters.' }
    ]
  },
  {
    w: 8,
    title: 'Public Accountability, Taxes & Anti-Corruption Basics',
    subs: ['Why Bribery Hurts Ordinary Families', 'Difference Between Gifts & Bribes', 'Role of EFCC & ICPC in Plain Terms', 'Honesty as Student Treasurers'],
    sum: 'Teaching JSS 3 students to recognize hidden corruption, understand EFCC/ICPC roles, and audit club accounts.',
    sec1: 'When a contractor bribes an inspector to accept thin cement on a new bridge or school block, innocent families die when the building collapses! **ICPC** and **EFCC** uphold public honesty—while students practise transparency by keeping clear signed receipts whenever handling class party cash, excursion levies, or sports-club dues.',
    tblHeaders: ['Ethics Contrast', 'Appreciation Gift', 'Illegal Bribe'],
    tblRows: [
      ['Timing & Intent', 'Transparent token AFTER honest duty is done', 'Secret inducement BEFORE or FOR breaking a rule'],
      ['School Example', 'Thank-you card for graduating teacher', 'Secretly paying money for unearned passing grades'],
      ['Anti-Graft Agency', 'Clean merit promotion', 'ICPC (public sector) & EFCC (financial crimes)']
    ],
    sec2: 'Always publish club income and spending totals cleanly on the noticeboard—sunlight is the best disinfectant for public funds!',
    takeaways: [
      'A gift shows transparent gratitude afterwards, whereas a bribe secretly buys unfair favour.',
      'ICPC and EFCC investigate bribery and economic crimes while student clubs model receipt transparency.'
    ],
    qs: [
      { q: 'What key distinction separates a sincere thank-you gesture from an illegal bribe?', opts: ['Envelope colour', 'A bribe seeks to illegally twist a duty or decision in secret; a transparent thank-you asks for zero unfair favour', 'Amount under ₦100', 'Day of the week'], ans: 1, exp: 'Bribery corrupts impartial public or academic judgment.' },
      { q: 'Which habit best prevents financial suspicion when serving as JSS 3 Class Treasurer?', opts: ['Keeping money mixed in personal socks', 'Issuing numbered receipts and posting monthly income–expense summaries', 'Refusing questions', 'Throwing invoices away'], ans: 1, exp: 'Open records and dual signatures protect both funds and treasurer reputation.' }
    ]
  },
  {
    w: 9,
    title: 'Work Ethics, Trade Skills & Financial Responsibility',
    subs: ['Punctuality, Craftsmanship & Customer Care', 'Transitioning to Senior Secondary Academic or Trade Tracks', 'Keeping Savings & Avoiding Impulsive Debt', 'Serving Clients With Pride'],
    sum: 'Preparing JSS 3 graduates for ethical craftsmanship, career planning, and disciplined personal savings.',
    sec1: 'Whether you enter **SS 1 Science, Humanities, Business**, or master **Solar PV, GSM Repairs, Fashion Design, or Livestock Farming**, three universal habits set leaders apart: **(1) Showing up 10 minutes early**, **(2) Finishing work cleanly without cutting corners**, and **(3) Reinvesting 20% of earnings into better tools or books!**',
    tblHeaders: ['Work Ethic Pillar', 'Poor Shortcut', 'High-Trust Excellence'],
    tblRows: [
      ['Reliability', 'Promises "Friday" but disappears for 3 weeks', 'Communicates clearly & delivers on agreed date'],
      ['Craft Quality', 'Hides loose wires or weak stitches inside', 'Tests every joint cleanly—earns steady referrals'],
      ['Money Discipline', 'Spends full advance cash before buying materials', 'Separates project material cash from personal profit']
    ],
    sec2: 'One thrilled customer sends five friends—honest craftsmanship is the cheapest marketing budget in Nigeria!',
    takeaways: [
      'Punctuality, honest communication, and clean workmanship build repeat customer loyalty.',
      'Separating material costs from personal profit keeps young entrepreneurs solvent.'
    ],
    qs: [
      { q: 'Why do honest artisans or technicians earn steadier income over 5 years than corner-cutters?', opts: ['Tools never wear out', 'Satisfied customers return regularly and refer neighbours, eliminating empty weeks', 'Materials become free', 'Electricity stays free'], ans: 1, exp: 'Satisfied customers return regularly and refer neighbours, eliminating empty weeks.' },
      { q: 'What financial mistake causes young tailors or technicians to fail to complete prepaid customer orders?', opts: ['Using measuring tapes', 'Spending the customer’s material deposit on personal lifestyle before buying fabric or spare parts', 'Writing down measurements', 'Cleaning shops daily'], ans: 1, exp: 'Separating operational deposits from personal spending ensures projects finish on time.' }
    ]
  },
  {
    w: 10,
    title: 'Gender Respect, Anti-Harassment & Healthy Relationships',
    subs: ['Mutual Respect Between Boys & Girls in Class', 'Rejecting Verbal & Physical Harassment', 'Equal Ambition in Science, Trades & Leadership', 'Respectful Communication'],
    sum: 'Building respectful, safe school relationships where boys and girls collaborate equally without harassment.',
    sec1: 'Both boys and girls excel as top physicists, chefs, welders, judges, and livestock entrepreneurs! Inside JSS 3 classrooms, **mutual respect** means rejecting teasing over physical appearance, respecting personal boundaries (**"No" always means "No"**), and sharing lab instruments and head-prefect roles purely on character and competence.',
    tblHeaders: ['Classroom Culture', 'Harmful Myth', 'Respectful Reality'],
    tblRows: [
      ['Subject Choice', '"Coding/Solar is for boys; Home Ec for girls"', 'Everyone builds full STEM & practical life skills'],
      ['Personal Boundaries', '"Teasing means liking someone"', 'Unwanted touching or insulting remarks are harassment'],
      ['Leadership', '"Only boys can be Senior Prefect"', 'Merit, empathy & responsibility belong to all']
    ],
    sec2: 'Stand together politely whenever anyone mocks a girl speaking up in Maths or a boy learning tailoring—courageous allies change school culture!',
    takeaways: [
      'Equal opportunity in STEM, vocational trades, and leadership unlocks every student’s talent.',
      'Personal boundaries must always be respected—unwanted comments or touch are never jokes.'
    ],
    qs: [
      { q: 'Which school policy reflects fair gender equity and respect in JSS 3?', opts: ['Barring girls from robotics clubs', 'Opening all STEM, trade, and leadership roles equally based on interest and merit', 'Allowing teasing of quiet pupils', 'Giving boys longer exams'], ans: 1, exp: 'Equal access lets every student discover and develop their full potential.' },
      { q: 'What is the proper understanding of the phrase "No means No" in personal boundaries?', opts: ['Ask ten times louder', 'Any clear refusal must be respected immediately without pressure or guilt', 'Wait until nobody looks', 'Laugh it off'], ans: 1, exp: 'Respecting clear boundaries protects personal dignity and safety.' }
    ]
  },
  {
    w: 11,
    title: 'BECE Social & Citizenship Studies Past-Question Drills',
    subs: ['Distinguishing Similar Civic Institutions', 'Nigerian Constitutional Milestones Review', 'Conflict, Drug Safety & Security Case Questions', 'BECE Objective Strategy'],
    sum: 'Focused JSS 3 BECE exam practice sharpening distinctions across Nigerian institutions, constitutions, and conflict tools.',
    sec1: 'BECE examiners love testing crisp distinctions: **Mediation vs Arbitration**, **Federal Exclusive vs Concurrent power**, **1922 Clifford (Elective Principle) vs 1960 Independence**, and **NDLEA vs NAFDAC vs NAPTIP**. Practise eliminating close distractors steadily across past BECE stems!',
    tblHeaders: ['Common BECE Pair', 'Item A', 'Item B'],
    tblRows: [
      ['Mediation vs Arbitration', 'Mediator facilitates voluntary deal', 'Arbitrator issues binding legal award'],
      ['INEC vs NOA', 'INEC conducts voter registration & polls', 'NOA educates citizens on civic values'],
      ['Rights vs Duties', 'Entitlements protected (Life, Education)', 'Responsibilities owed (Taxes, Obey Law)']
    ],
    sec2: 'Read every BECE question to the final word—often the last clause (*"except", "in 1975", "18 years"*) points straight to the true key!',
    takeaways: [
      'Contrast closely linked terms (Mediation/Arbitration, Exclusive/Concurrent, INEC/NOA) cleanly.',
      'Read BECE stems completely so negative words or dates never trip up fast answers.'
    ],
    qs: [
      { q: 'Which Nigerian agency focuses specifically on public civic re-orientation and promoting national values rather than conducting elections?', opts: ['INEC', 'NOA (National Orientation Agency)', 'CBN', 'NFF'], ans: 1, exp: 'National Orientation Agency (NOA) promotes civic education, national symbols, and ethics.' },
      { q: 'Which pair correctly separates Mediation from Arbitration in conflict resolution?', opts: ['Both use armed police', 'Mediation produces a voluntary deal; Arbitration ends with a binding third-party award', 'Mediation is only for banks', 'Arbitration bans evidence'], ans: 1, exp: 'Arbitrators impose binding decisions; mediators guide consensual settlement.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 3 Capstone: Ready for Senior Secondary & Active Citizenship',
    subs: ['BECE Readiness Confidence Check', 'Transitioning to CHS in SS 1', 'Personal Civic Pledge as Youth Leaders', 'Comprehensive Term Wrap-Up'],
    sum: 'Graduating JSS 3 Social and Citizenship Studies ready for BECE distinction and Senior Secondary CHS.',
    sec1: 'Congratulations on completing the **2025 NERDC JSS 1–3 Social and Citizenship Studies** track! You now enter **BECE** armed with deep knowledge of Nigeria’s symbols, **1999 Constitution**, **INEC/BVAS elections**, **ADR peacebuilding**, **drug/trafficking safety**, and **ECOWAS/AU/UN** cooperation—ready to advance seamlessly into Senior Secondary **Citizenship and Heritage Studies (CHS)**.',
    tblHeaders: ['JSS 3 Foundation', 'Carried Forward Into SS 1 CHS', 'Real-Life Impact'],
    tblRows: [
      ['ADR & Conflict Care', 'Constitutional Rule of Law & ADR Tribunals', 'Peaceful campus leadership'],
      ['INEC & 1999 Tiers', 'Fiscal Federalism, Sec. 9 & Separation of Powers', 'Informed future 18+ voters'],
      ['Safety & Values', 'EFCC/ICPC/CCB, NDPA Privacy & Global SDGs', 'Honest, scam-proof Nigerian youths']
    ],
    sec2: 'Carry curiosity, empathy, and unshakeable honesty into your BECE hall and Senior Secondary journey!',
    takeaways: [
      'JSS Social & Citizenship Studies leads directly into SS 1–3 Citizenship and Heritage Studies (CHS).',
      'Ethical daily choices, peaceful conflict solving, and civic vigilance strengthen every Nigerian community.'
    ],
    qs: [
      { q: 'Which compulsory 2025 NERDC Senior Secondary subject expands JSS Social & Citizenship Studies into constitutional law and heritage?', opts: ['Fine Art Only', 'Citizenship and Heritage Studies (CHS)', 'Horticulture', 'Shorthand'], ans: 1, exp: 'CHS builds directly upon JSS Social and Citizenship Studies across SS 1–SS 3.' },
      { q: 'Which attitude guarantees strong citizenship both inside the BECE exam hall and in adult Nigeria?', opts: ['Looking for leaked expo sheets', 'Honest preparation, respect for peers, and accountable service', 'Ignoring community rules', 'Spreading rumours'], ans: 1, exp: 'Integrity and competence sustain lifelong personal and national trust.' }
    ]
  }
];

export const SOCIAL_CIT_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('soccit', 'Social and Citizenship Studies', 'JSS 1', '2nd Term', JSS1_T2),
  ...buildTermTopics('soccit', 'Social and Citizenship Studies', 'JSS 2', '2nd Term', JSS2_T2),
  ...buildTermTopics('soccit', 'Social and Citizenship Studies', 'JSS 3', '2nd Term', JSS3_T2)
];
