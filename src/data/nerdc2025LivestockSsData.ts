import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const SS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Anatomy & Physiology: The 4-Chambered Ruminant Stomach',
    subs: ['Rumen Microbial Fermentation', 'Reticulum & Hardware Disease Prevention', 'Omasum Water Reabsorption', 'Abomasum Enzymatic Digestion'],
    sum: 'Comparative digestive anatomy explaining how cattle, sheep, and goats convert cellulose forage into meat and milk.',
    sec1: 'Unlike simple-stomached pigs or humans, **ruminants** possess a four-compartment stomach allowing anaerobic bacteria, protozoa, and fungi to ferment coarse plant cellulose into **Volatile Fatty Acids (VFAs)**—acetate, propionate, and butyrate—which supply up to 70% of their daily energy.',
    diagram: 'livestock-ruminant-stomach',
    tblHeaders: ['Compartment', 'Inner Texture / Volume', 'Primary Physiological Role'],
    tblRows: [
      ['Rumen (Paunch)', 'Papillae lining · ~80%', 'Microbial fermentation of cellulose & non-protein nitrogen'],
      ['Reticulum (Honeycomb)', 'Hexagonal ridges · ~5%', 'Traps heavy wires/nails; forms regurgitated cud'],
      ['Omasum (Manyplies)', 'Muscular book leaves · ~8%', 'Absorbs water, bicarbonate & trace VFAs'],
      ['Abomasum (True Stomach)', 'Glandular mucosa · ~7%', 'Secretes HCl (pH 2.5) and pepsin for enzymatic digestion']
    ],
    sec2: 'In Nigerian feedlots, feedlot cattle occasionally swallow loose baling wire (*hardware disease*). Administering an oral rumen magnet traps metallic iron harmlessly inside the reticulum.',
    takeaways: [
      'The Abomasum is the true glandular stomach equivalent to a monogastric stomach.',
      'Rumen microbes synthesize both essential amino acids and B-complex vitamins.'
    ],
    qs: [
      { q: 'Which compartment of the cattle stomach is known as the "true stomach" because it secretes HCl and pepsin?', opts: ['Rumen', 'Reticulum', 'Omasum', 'Abomasum'], ans: 3, exp: 'Only the Abomasum possesses glandular gastric cells secreting hydrochloric acid and pepsin.' },
      { q: 'Why does the Reticulum often trap accidentally swallowed nails or fencing wire?', opts: ['It secretes strong acid', 'Its honeycomb pockets settle dense metal before reaching the omasum', 'It pumps blood directly', 'It stores dry corn'], ans: 1, exp: 'Heavy foreign objects sink into the honeycomb-shaped Reticulum.' }
    ]
  },
  {
    w: 2,
    title: 'Avian & Monogastric Digestive Modifications',
    subs: ['Beak, Crop & Oesophagus', 'Proventriculus vs Muscular Gizzard', 'Caeca & Cloaca Functions', 'Swine & Rabbit Caecotrophy'],
    sum: 'Contrasting poultry and monogastric digestion, focusing on gizzard mechanical grinding and rabbit caecotrophy.',
    sec1: 'Birds lack teeth! Feed enters the **crop** for temporary moistening and softening, passes through the acidic glandular **proventriculus**, and enters the thick-walled muscular **gizzard (*ventriculus*)** lined with tough koilin and swallowed granite grit to crush whole grains.',
    tblHeaders: ['Species', 'Unique Organ', 'Digestive Advantage'],
    tblRows: [
      ['Chicken / Turkey', 'Crop + Gizzard with Grit', 'Softens and mechanically crushes whole maize without teeth'],
      ['Domestic Pig', 'Simple Acid Stomach + Colon', 'Efficient rapid digestion of high-energy concentrates'],
      ['Rabbit', 'Enlarged Functional Caecum', 'Produces nutrient-rich soft night faeces (caecotrophes)']
    ],
    sec2: 'Notice that laying hens on free range pick up sharp stones naturally; intensively caged layers receive insoluble granite grit monthly to keep gizzard muscle tone strong.',
    takeaways: [
      'The avian proventriculus secretes gastric juice while the muscular gizzard grinds feed mechanically.',
      'Rabbits re-ingest soft night caecotrophes directly from the anus to absorb microbial B-vitamins and protein.'
    ],
    qs: [
      { q: 'In domestic poultry, which organ uses muscular contractions and swallowed grit to crush grains?', opts: ['Crop', 'Cloaca', 'Gizzard (Ventriculus)', 'Pancreas'], ans: 2, exp: 'The gizzard acts as the bird’s mechanical teeth using tough muscle and insoluble grit.' },
      { q: 'What is the biological purpose of caecotrophy (night-pellet re-ingestion) in healthy rabbits?', opts: ['Starvation behaviour', 'Recovering microbial protein and B-vitamins fermented in the caecum', 'Expelling excess calcium', 'Cooling the liver'], ans: 1, exp: 'Because caecal fermentation sits after the small intestine, re-ingesting soft pellets harvests synthesized nutrients.' }
    ]
  },
  {
    w: 3,
    title: 'Reproductive Systems & Oestrus Cycle Management',
    subs: ['Male & Female Reproductive Tracts', 'Hormonal Control (FSH, LH, Oestrogen, Progesterone)', 'Detecting Standing Heat in Cows & Sows', 'Mating Ratios & Timing'],
    sum: 'Understanding reproductive hormones, heat signs, and optimal service timing to maximize conception rates.',
    sec1: 'Profitable breeding depends on catching **oestrus (heat)** accurately. In cattle, heat lasts only **12–18 hours**; ovulation occurs **10–14 hours AFTER standing heat ends**. A cow standing still when mounted by herdmates (*standing heat*) shows the clearest proof of readiness for natural mating or Artificial Insemination.',
    tblHeaders: ['Animal', 'Oestrus Cycle Length', 'Optimal Mating Window'],
    tblRows: [
      ['Cow (Cattle)', '21 days (Heat: 18 hrs)', '12 hours after start of standing heat (AM–PM rule)'],
      ['Doe (Goat) & Ewe', '17–21 days (Heat: 24–36 hrs)', '12–24 hours after onset of tail-wagging & bleating'],
      ['Sow (Pig)', '21 days (Heat: 48–60 hrs)', 'Twice: 12 hours & 24 hours after rigid back-pressure test']
    ],
    sec2: 'Use the classic **AM–PM Rule** in dairy herds: a cow first spotted in standing heat in the morning (AM) is bred that evening (PM); spotted in the evening (PM), she is bred next morning (AM).',
    takeaways: [
      'Standing quietly to be mounted is the single most reliable heat sign in cattle.',
      'Progesterone maintains pregnancy whereas PGF2α regresses the corpus luteum to restart cycling.'
    ],
    qs: [
      { q: 'According to the AM–PM breeding rule, when should a cow observed in standing heat at 7:00 AM be inseminated?', opts: ['Immediately at 7:05 AM', 'That same evening (around 7:00 PM)', 'Four days later', 'After 21 days'], ans: 1, exp: 'Breeding ~12 hours after onset places sperm near the oviduct right before ovulation.' },
      { q: 'Which ovarian hormone dominates during pregnancy to keep the uterus quiet and prevent premature calving?', opts: ['Oxytocin', 'Progesterone', 'Adrenaline', 'Testosterone'], ans: 1, exp: 'Progesterone secreted by the corpus luteum and placenta sustains pregnancy.' }
    ]
  },
  {
    w: 4,
    title: 'Pregnancy, Gestation Lengths & Parturition Care',
    subs: ['Comparative Gestation Calendar', 'Steaming Up Late-Pregnant Dams', 'Stages of Parturition (Dilation, Expulsion, Placenta)', 'Navel Iodine Dipping'],
    sum: 'Managing late-pregnancy nutrition ("steaming up"), safe calving/farrowing assistance, and newborn navel care.',
    sec1: 'During the final third of pregnancy, foetal growth triples! Gradually raise concentrate feeding (**steaming up**) in cows, goats, and sows to build colostrum quality without causing oversized-calf dystocia. Immediately after birth, wipe mucus from the newborn’s nostrils and dip the umbilical cord in **7% tincture of iodine** to block **navel ill (*joint ill*)**.',
    tblHeaders: ['Livestock Species', 'Average Gestation', 'Parturition Term'],
    tblRows: [
      ['Cow (Cattle)', '280 – 285 days (~9 months)', 'Calving'],
      ['Ewe (Sheep) & Doe (Goat)', '148 – 152 days (~5 months)', 'Lambing / Kidding'],
      ['Sow (Pig)', '114 days (3 mo, 3 wk, 3 days)', 'Farrowing']
    ],
    sec2: 'If the **afterbirth (placenta)** has not dropped within 12 hours after calving, never pull it forcefully—call a veterinarian to prevent tearing uterine caruncles.',
    takeaways: [
      'Sows follow the classic "3 months, 3 weeks, 3 days" (114-day) gestation benchmark.',
      'Dipping newborn umbilical cords in 7% iodine prevents fatal bacterial navel ill.'
    ],
    qs: [
      { q: 'What is the standard gestation duration of a domestic sow?', opts: ['63 days', '114 days (3 months, 3 weeks, 3 days)', '150 days', '283 days'], ans: 1, exp: 'Swine gestation averages 114 days.' },
      { q: 'Why do livestock attendants dip a newborn kid’s wet navel cord into 7% iodine solution?', opts: ['To dry and disinfect the open cord against navel-ill bacteria', 'To speed tail growth', 'To soften hooves', 'To stimulate weaning'], ans: 0, exp: 'The open umbilical cord is an open highway for environmental streptococci and tetanus.' }
    ]
  },
  {
    w: 5,
    title: 'Thermoregulation & Tropical Livestock Housing Design',
    subs: ['Homeothermy & Thermoneutral Zones', 'Evaporative Cooling, Conduction & Radiation', 'Temperature-Humidity Index (THI)', 'Roof Height, Orientation & Windbreaks'],
    sum: 'Engineering tropical livestock shelters in Nigeria to minimize heat stress and preserve feed intake.',
    sec1: 'High temperature combined with humid rainy-season air creates dangerous **Temperature-Humidity Index (THI)** stress. Cattle and pigs lack efficient sweat glands—when heat rises above their thermoneutral zone, feed intake drops sharply to lower internal metabolic heat, slashing milk and meat yield.',
    tblHeaders: ['Heat Stress Mechanism', 'Physiological Response', 'Housing Countermeasure'],
    tblRows: [
      ['Solar Radiation', 'Roof heats air inside pens', 'East–West axis + reflective silver aluminium sheets'],
      ['Poor Convection', 'Stagnant ammonia & CO2', '3.0 m eaves + open dwarf walls (1.0 m block + wire)'],
      ['Pig Overheating', 'No functional sweat glands; wallowing', 'Shallow shaded concrete pig wallows & misters']
    ],
    sec2: 'Keep low block walls in swine/poultry pens to **90–100 cm** topped with open galvanized wire mesh so prevailing Southwest breezes sweep across resting zones.',
    takeaways: [
      'Pigs cannot sweat efficiently and rely on clean wet wallows or misting during tropical heatwaves.',
      'High eaves and dwarf walls maximize natural cross-ventilation without artificial fans.'
    ],
    qs: [
      { q: 'Why do domestic pigs roll in shallow clean water wallows on hot Nigerian afternoons?', opts: ['They enjoy muddy skin only', 'Pigs lack functional sweat glands and cool down via evaporative water loss', 'To sharpen tusks', 'To increase blood pressure'], ans: 1, exp: 'Evaporation of clean water on pig skin offsets their lack of active sweat glands.' },
      { q: 'Which architectural roof detail most effectively lowers radiant heat inside tropical barns?', opts: ['Low 1.5 m dark black zinc sheet', 'High 3.0 m eaves with ridge ventilation and reflective roofing', 'Zero windows', 'Sealed glass roofs'], ans: 1, exp: 'High insulated/reflective roofs and ridge vents let hot air rise and escape continuously.' }
    ]
  },
  {
    w: 6,
    title: 'Lactation Physiology, Milk Let-Down & Mastitis Control',
    subs: ['Mammary Alveoli & Prolactin Hormone', 'Oxytocin Milk Let-Down Reflex', 'Preventing Clinical & Subclinical Mastitis', 'Strip-Cup Testing & Teat Dipping'],
    sum: 'Understanding hormonal milk synthesis, calm parlour routines for oxytocin release, and mastitis hygiene.',
    sec1: '**Prolactin** stimulates alveolar cells inside the udder to secrete milk between milkings, while **Oxytocin**—released only when the cow is relaxed by gentle udder washing or suckling—contracts myoepithelial muscles to eject milk (**milk let-down**). Rough shouting or beating triggers **adrenaline**, blocking oxytocin immediately!',
    tblHeaders: ['Udder Hygiene Step', 'Tool / Chemical', 'Mastitis Prevention Effect'],
    tblRows: [
      ['Pre-Milking Strip Cup', 'Black-plate strip cup', 'Detects early clots/flakes before contaminating bulk milk'],
      ['Individual Paper Towels', 'Warm sanitized udder cloth', 'Prevents cow-to-cow Staph transmission'],
      ['Post-Milking Teat Dip', '0.5% Iodine / Chlorhexidine cup', 'Seals open teat canal for 30 minutes after milking']
    ],
    sec2: 'Always milk healthy first-calf heifers **first** and known mastitis-infected cows strictly **last**, sterilizing milking clusters between groups.',
    takeaways: [
      'Adrenaline from rough handling blocks oxytocin and halts milk let-down reflex immediately.',
      'Strip-cup checking and post-milking iodine teat dipping drastically cut mastitis losses.'
    ],
    qs: [
      { q: 'Which hormone released during painful shouting or rough handling blocks oxytocin milk let-down?', opts: ['Prolactin', 'Adrenaline (Epinephrine)', 'Insulin', 'Thyroxine'], ans: 1, exp: 'Adrenaline constricts udder blood vessels and prevents oxytocin from reaching alveolar cells.' },
      { q: 'What is the purpose of expressing the first 2–3 squirts of milk onto a black strip-cup plate?', opts: ['To throw away half the milk', 'To spot visible clots or blood indicating early mastitis before milking', 'To raise butterfat', 'To cool the udder'], ans: 1, exp: 'Strip cups reveal abnormal flaky foremilk early while flushing high-bacteria teat-canal milk.' }
    ]
  },
  {
    w: 7,
    title: 'Nigerian Indigenous vs Exotic Cattle Breeds',
    subs: ['White Fulani (Bunaji) & Sokoto Gudali', 'Trypanotolerant N’Dama & Muturu Cattle', 'Exotic Dairy & Beef Breeds (Friesian, Jersey, Charolais)', 'Crossbreeding Potential'],
    sum: 'Comparing savannah zebu cattle, humid forest trypanotolerant breeds, and high-yield exotic dairy/beef cattle.',
    sec1: 'Nigeria’s cattle heritage divides broadly into large humped **Zebu** cattle adapted to drier northern savannahs (**White Fulani/Bunaji**, **Sokoto Gudali**, **Red Bororo**) and humpless southern **taurine** breeds (**N’Dama**, **Muturu**) possessing genetic **trypanotolerance** against tsetse-borne *nagana*.',
    tblHeaders: ['Cattle Breed', 'Origin / Hump Type', 'Key Strength in Nigeria'],
    tblRows: [
      ['White Fulani (Bunaji)', 'Northern Nigeria · Lyre-horned Zebu', 'Dual-purpose beef & indigenous dairy (1,000–1,400 L/lactation)'],
      ['N’Dama / Muturu', 'Humid West Africa · Humpless', 'High natural tolerance to Tsetse Trypanosomiasis'],
      ['Holstein-Friesian (Exotic)', 'Netherlands · Black & white', 'Highest milk yield (>5,000 L), requires zero-grazing & cooling']
    ],
    sec2: 'Pure Holstein-Friesian cows struggle under harsh tropical ticks and heat unless crossed with Bunaji bulls (**Bunaji × Friesian**) to combine 2,500+ L milk with tropical resilience.',
    takeaways: [
      'Muturu and N’Dama cattle tolerate tsetse-borne trypanosomiasis far better than savannah Zebus.',
      'White Fulani (Bunaji) forms Nigeria’s largest indigenous dual-purpose cattle population.'
    ],
    qs: [
      { q: 'Which Nigerian cattle breed thrives in humid forest zones due to natural tolerance against trypanosomiasis?', opts: ['Holstein-Friesian', 'Muturu / N’Dama', 'Red Bororo', 'Jersey'], ans: 1, exp: 'Humpless Muturu and N’Dama evolved strong resistance to tsetse-transmitted trypanosomes.' },
      { q: 'Which zebu breed accounts for the majority of traditional beef and nono dairy supply across Nigeria?', opts: ['White Fulani (Bunaji)', 'Hereford', 'Ayrshire', 'Limousin'], ans: 0, exp: 'White Fulani (Bunaji) dominates Nigerian indigenous dairy and beef herds.' }
    ]
  },
  {
    w: 8,
    title: 'Swine, Goat & Sheep Breeds Comparison',
    subs: ['Large White, Landrace & Duroc Pigs', 'Red Sokoto, Sahel & WAD Goats', 'Yankasa, Uda & Balami Sheep', 'Matching Breed to Market Demand'],
    sum: 'Classifying commercial exotic swine and Nigeria’s major small ruminant breeds by ecological zone and carcass output.',
    sec1: 'Pig farming converts kitchen/brewery by-products into fast protein: **Large White** excels in litter size (10–12 piglets), **Landrace** yields long lean bacon carcasses, and **Duroc** adds dark meat marbling and hardiness. Among Nigerian sheep, **Balami** and **Uda** dominate northern arid zones while **WAD sheep** thrive in southern rainforests.',
    tblHeaders: ['Species & Breed', 'Distinctive Physical Feature', 'Ecological Niche'],
    tblRows: [
      ['Balami Sheep', 'All-white, large Roman nose, lop ears', 'Semi-arid Sahel/Sudan savannah ram fattening'],
      ['Uda Sheep', 'Distinct black/brown front, white rear', 'Northern pastoral flocks; strong walkers'],
      ['Large White Pig', 'White hair, erect ears, dished face', 'Intensive commercial piggeries across Nigeria']
    ],
    sec2: 'During Eid-el-Kabir ram sales, well-fed Balami and Yankasa rams regularly reach 55–75 kg liveweight, commanding top festive prices.',
    takeaways: [
      'Uda sheep are instantly recognized by their bicoloured coat (dark forequarters, white hindquarters).',
      'Large White and Duroc crosses dominate Nigerian commercial swine meat production.'
    ],
    qs: [
      { q: 'How can a student quickly identify an Uda ram among mixed Nigerian sheep?', opts: ['Pure black spots on hooves only', 'Striking bicoloured pattern: black or brown front half and white rear half', 'Four curved horns', 'Short erect white ears with no tail'], ans: 1, exp: 'The distinctive dark-front/white-back pied coat marks the Uda sheep.' },
      { q: 'Which pig breed is prized for erect ears, large litter sizes, and fast bacon growth in crossbreeding?', opts: ['Berkshire', 'Large White', 'Hampshire', 'WAD Pig'], ans: 1, exp: 'Large White sows combine high milk output with 10–12 piglets per farrowing.' }
    ]
  },
  {
    w: 9,
    title: 'Livestock Identification, Dehorning & Castration Procedures',
    subs: ['Ear Tagging, Tattooing & Ear Notching', 'Hot-Iron Disbudding of Kids & Calves', 'Open vs Bloodless Castration (Elastrator, Burdizzo)', 'Wound Antisepsis & Tetanus Care'],
    sum: 'Executing humane identification, disbudding, and castration practices with proper antiseptic follow-up.',
    sec1: 'Clear animal ID enables accurate vaccination, pedigree, and weight records. **Plastic ear tags** work best for cattle and goats; **V-shaped ear notching** permanently marks pigs. **Castrate** surplus non-breeding males early (under 2–4 weeks with an **elastrator rubber ring** or 4–8 weeks using a **Burdizzo**) to eliminate strong buck taint and aggressive fighting.',
    tblHeaders: ['Procedure', 'Preferred Young Age', 'Safety Benefit'],
    tblRows: [
      ['Elastrator Rubber Ring', 'Under 14 days old', 'Bloodless; ring cuts scrotal blood flow'],
      ['Burdizzo Castration', '4 – 12 weeks old', 'Intact skin prevents screwworm myiasis & tetanus'],
      ['Hot-Iron Disbudding', '7 – 14 days old (horn buds)', 'Prevents adults from goring handlers & penmates']
    ],
    sec2: 'In humid rainy months when blowflies lay eggs in open wounds, **bloodless Burdizzo castration** is far safer than open knife surgery.',
    takeaways: [
      'Bloodless castration avoids open wounds that attract tetanus bacteria and blowfly maggots.',
      'Pig ear-notching encodes litter number in the right ear and individual pig number in the left.'
    ],
    qs: [
      { q: 'Why is bloodless Burdizzo castration safer than open-knife castration during Nigeria’s wet season?', opts: ['It leaves skin unbroken, preventing fly-strike maggots and tetanus entry', 'It takes 3 weeks per animal', 'It grows larger horns', 'It makes bucks fertile forever'], ans: 0, exp: 'Intact scrotal skin blocks blowflies and Clostridium tetani spores.' },
      { q: 'At what age should goat kids or dairy calves ideally be disbudded before horns fuse to the skull?', opts: ['12 months', '7–14 days of age', '3 years', 'At slaughter'], ans: 1, exp: 'Bud cautery within the first 2 weeks destroys horn cells humanely before bony skull attachment.' }
    ]
  },
  {
    w: 10,
    title: 'Avian Egg Formation & Internal Quality Inspection',
    subs: ['Ovary, Infundibulum, Magnum, Isthmus & Shell Gland', '24–26 Hour Egg Assembly Timeline', 'Haugh Units, Air Cell & Candling', 'Blood Spots & Soft-Shell Causes'],
    sum: 'Tracing how a hen builds an egg from yolk ovulation to shell pigmentation over 25 hours and grading egg freshness.',
    sec1: 'Inside a laying hen, only the **left ovary and oviduct** remain functional. Ovulated yolk takes ~25 hours travelling five specialized zones: **Infundibulum** (fertilization site, 15 min), **Magnum** (thick albumen white, 3 hrs), **Isthmus** (two shell membranes, 1.25 hrs), **Uterus / Shell Gland** (20 hrs depositing calcium carbonate & brown shell pigment), and **Vagina** (bloom cuticle).',
    tblHeaders: ['Oviduct Section', 'Time Spent', 'Part Formed'],
    tblRows: [
      ['Infundibulum', '~15 minutes', 'Site of fertilization & chalazae anchoring yolk'],
      ['Magnum', '~3 hours', 'Dense thick albumen (egg white proteins)'],
      ['Isthmus', '~75 minutes', 'Inner and outer keratin shell membranes'],
      ['Uterus (Shell Gland)', '~20 hours', 'Calcite eggshell (94% CaCO₃) + shell colour']
    ],
    sec2: 'Measure freshness via **air-cell depth**: newly laid eggs have a tiny $<4\\text{ mm}$ air cell; stale warm-stored eggs lose moisture and develop wide hollow air cells.',
    takeaways: [
      'The hen’s shell gland (uterus) spends ~20 hours calcifying the calcium carbonate eggshell.',
      'Fertilization of avian ova occurs inside the Infundibulum before albumen surrounds the yolk.'
    ],
    qs: [
      { q: 'In which section of the hen’s oviduct is the dense albumen (egg white) secreted around the yolk?', opts: ['Infundibulum', 'Magnum', 'Isthmus', 'Cloaca'], ans: 1, exp: 'The long Magnum secretes thick albumen proteins over roughly 3 hours.' },
      { q: 'Which structure spends roughly 20 hours depositing calcium carbonate to harden the eggshell?', opts: ['Magnum', 'Uterus (Shell Gland)', 'Crop', 'Gizzard'], ans: 1, exp: 'Nearly 80% of egg formation time occurs inside the calcifying shell gland.' }
    ]
  },
  {
    w: 11,
    title: 'Animal Welfare, Humane Transport & Farm Safety',
    subs: ['The Five Freedoms of Animal Welfare', 'Stocking Density in Live Bird Crates', 'Preventing Bruising & Transport Shrinkage', 'Zoonotic PPE (Brucellosis, Avian Flu)'],
    sum: 'Applying the Five Freedoms of animal welfare, humane transport logistics, and zoonotic safety protection.',
    sec1: 'Stressed or bruised animals release glycogen stores before slaughter, yielding tough, dark, fast-spoiling meat (**DFD / PSE defects**)! Follow the **Five Freedoms**: freedom from hunger/thirst, discomfort, pain/injury/disease, fear/distress, and freedom to express normal behaviour. Transport live poultry in open ventilated plastic crates during **cool early-morning or night hours**.',
    tblHeaders: ['Welfare / Safety Risk', 'Consequence', 'Professional Standard'],
    tblRows: [
      ['Overcrowded crates at noon', 'Suffocation & heat-stroke DOA losses', 'Transport before 9 AM; max 10–12 broilers/crate'],
      ['Carrying sheep by wool/ears', 'Deep subcutaneous meat bruising', 'Use curved wooden herding boards or gentle rump push'],
      ['Handling aborted cattle foetus bare-handed', 'Zoonotic Brucellosis fever', 'Wear shoulder-length veterinary gloves & mask']
    ],
    sec2: 'Every farm worker handling raw manure, vaccines, or assisting difficult births must maintain current **Tetanus** prophylaxis and wash thoroughly with soap afterward.',
    takeaways: [
      'Humane cool-hour transport eliminates heat suffocation and improves carcass meat quality.',
      'Wearing gloves during calving/kidding protects handlers from zoonotic Brucellosis.'
    ],
    qs: [
      { q: 'What meat defect results when stressed animals deplete muscle glycogen before slaughter?', opts: ['Double marbling', 'Dark, Firm, Dry (DFD) meat with short shelf life', 'Extra white fat', 'Higher calcium content'], ans: 1, exp: 'Depleted glycogen prevents normal post-mortem pH drop, producing DFD meat.' },
      { q: 'Which zoonotic disease threatens handlers who touch bovine abortion membranes without gloves?', opts: ['Newcastle Disease', 'Brucellosis (Undulant Fever)', 'Gumboro', 'Fowl Pox'], ans: 1, exp: 'Brucella abortus concentrates heavily in placental fluids and spreads across broken skin.' }
    ]
  },
  {
    w: 12,
    title: 'SS 1 Anatomy, Physiology & Husbandry Synthesis',
    subs: ['Integrating Digestion, Reproduction & Housing', 'Anatomy Practical Diagram Labelling', 'Thermoneutral Housing & Milk Hygiene Review', 'SS 1 Terminal Assessment Prep'],
    sum: 'End-of-term SS 1 consolidation linking physiological anatomy directly to profitable Nigerian husbandry decisions.',
    sec1: 'Notice how physiology drives every profitable farm rule: **ruminant cellulolysis** explains why cattle eat fibrous *harawa*; **avian grit** supports toothless gizzard grinding; **oxytocin vs adrenaline** dictates quiet dairy parlours; and **20-hour shell calcification** explains why laying hens need oyster-shell calcium grit every afternoon!',
    tblHeaders: ['Physiological Rule', 'Practical Husbandry Action', 'Economic Payoff'],
    tblRows: [
      ['Rumen microbes need N + fibre', 'Feed dry grass + Gliricidia/urea', 'Zero-grain beef maintenance in dry season'],
      ['Oxytocin controls milk let-down', 'Calm routine & clean warm udder wash', 'Complete udder emptying & low mastitis'],
      ['East–West pen thermal drop', 'Open dwarf walls + reflective roof', 'Higher broiler feed intake in hot months']
    ],
    sec2: 'Review all SS 1 anatomical pathways—Rumen-Reticulum-Omasum-Abomasum and Infundibulum-Magnum-Isthmus-Uterus—before your terminal exam.',
    takeaways: [
      'Every daily husbandry practice works best when aligned with animal physiology.',
      'Trace digestive and oviduct sequences accurately in SS 1 structured exam diagrams.'
    ],
    qs: [
      { q: 'Which anatomical sequence correctly traces feed through a cow’s four stomach compartments?', opts: ['Abomasum → Omasum → Reticulum → Rumen', 'Rumen ↔ Reticulum → Omasum → Abomasum', 'Omasum → Rumen → Abomasum → Reticulum', 'Crop → Proventriculus → Gizzard → Caecum'], ans: 1, exp: 'Coarse feed ferments between the Rumen and Reticulum before flowing into Omasum and Abomasum.' },
      { q: 'Why does offering crushed oyster shell in the late afternoon improve layer eggshell hardness?', opts: ['Hens sleep in water', 'Active shell calcification in the uterus occurs mainly overnight', 'Maize stops digesting at night', 'Oyster shell dissolves feathers'], ans: 1, exp: 'Slowly soluble oyster-shell particles supply calcium ions during overnight shell deposition.' }
    ]
  }
];

const SS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Ration Formulation Using the Pearson Square Method',
    subs: ['Setting Target Crude Protein (%)', 'Subtracting Diagonally Across the Square', 'Converting Parts into Percentages & Kilograms', 'Handling Fixed Premix Percentages'],
    sum: 'Mastering quantitative Pearson Square ration balancing for broiler, layer, and pig diets in WAEC calculations.',
    sec1: 'The **Pearson Square** calculates exact mixing proportions when blending one basal energy feed (e.g., **Maize 9% CP**) and one protein concentrate (e.g., **Soybean Meal 44% CP**) to achieve a desired target nutrient level (e.g., **16% CP Layer Ration**). Target value sits inside the square centre; subtract diagonally and ignore negative signs!',
    tblHeaders: ['Step', 'Calculation (Target 16% CP)', 'Result'],
    tblRows: [
      ['1. Maize Part', '|44% SBM - 16% Target|', '28 parts Maize'],
      ['2. SBM Part', '|16% Target - 9% Maize|', '7 parts Soybean Meal'],
      ['3. Total & % Split', '28 + 7 = 35 total parts', '80% Maize (28/35) · 20% SBM (7/35)'],
      ['4. For 500 kg Batch', '0.80 × 500 and 0.20 × 500', '400 kg Maize + 100 kg SBM']
    ],
    sec2: 'Condition check: Target protein MUST always lie strictly **between** the two ingredient values (e.g., $9\\% < 16\\% < 44\\%$), otherwise the mixture is mathematically impossible!',
    takeaways: [
      'Always take absolute diagonal differences around the target protein centre in a Pearson Square.',
      'Multiply final fractional ratios by batch weight (e.g., 100 kg or 1,000 kg) to obtain exact weights.'
    ],
    qs: [
      { q: 'Using Sorghum (10% CP) and Groundnut Cake (45% CP) in a Pearson Square to make 20% CP feed, what are the Sorghum parts?', opts: ['10 parts', '25 parts', '35 parts', '55 parts'], ans: 1, exp: '|45 - 20| = 25 parts Sorghum; |20 - 10| = 10 parts GNC (total 35 parts).' },
      { q: 'If 80% of a 250 kg ration is Maize, how many kilograms of Maize are weighed?', opts: ['150 kg', '180 kg', '200 kg', '220 kg'], ans: 2, exp: '0.80 × 250 kg = 200 kg.' }
    ]
  },
  {
    w: 2,
    title: 'Multi-Ingredient Fixed-Supplement Ration Balancing',
    subs: ['Locking Fixed Minerals, Premix & Salt (e.g. 5%)', 'Recalculating Target CP for Remaining 95%', 'Balancing Energy-Protein Substitutions', 'Limiting Anti-Nutritional Toxins'],
    sum: 'Adjusting Pearson Square math when fixed percentages of bone meal, oyster shell, salt, and premix are included.',
    sec1: 'Real poultry diets require ~5% non-protein mineral additives (**3% bone meal, 1.5% oyster shell, 0.25% salt, 0.25% vitamin premix** = 0% CP). To hit **18% CP** across the whole 100% diet, the remaining **95% energy-protein fraction** must supply $\\frac{18}{0.95} = 18.95\\%$ CP before running the Pearson Square!',
    tblHeaders: ['Fixed Additive', 'Inclusion Rate', 'Functional Purpose'],
    tblRows: [
      ['Bone Meal / Limestone', '2.5% – 4.0%', 'Skeletal phosphorus & eggshell calcium'],
      ['Synthetic Methionine + Lysine', '0.15% – 0.30%', 'First & second limiting amino acids in maize-soy diets'],
      ['Vitamin-Mineral Premix + Salt', '0.25% each', 'Enzymatic cofactors & electrolyte balance'],
      ['Toxin Binder', '0.10% – 0.20%', 'Adsorbs trace aflatoxin moulds in warm grain']
    ],
    sec2: 'Limit **Palm Kernel Cake (PKC)** to $\\le 15\\%$ in starter broilers (high coarse fibre) and **Cottonseed Cake** in layers because gossypol turns yolk membranes olive-green during storage.',
    takeaways: [
      'Divide target ration CP by the non-fixed fraction (e.g., 0.95) before balancing fixed-mineral diets.',
      'Avoid excess cottonseed cake in laying hens due to gossypol yolk discoloration.'
    ],
    qs: [
      { q: 'If fixed minerals (0% CP) occupy 5% of a 19% CP ration, what target CP must the remaining 95% grain-protein mix achieve?', opts: ['18.0%', '19.0%', '20.0%', '24.0%'], ans: 2, exp: '19 ÷ 0.95 = 20.0% CP needed in the 95% base.' },
      { q: 'Which two amino acids are most frequently limiting in maize-soybean poultry rations?', opts: ['Glycine & Proline', 'Lysine & Methionine', 'Valine & Leucine', 'Histidine & Alanine'], ans: 1, exp: 'Synthetic DL-Methionine and L-Lysine balance vegetable poultry diets economically.' }
    ]
  },
  {
    w: 3,
    title: 'Tropical Pasture Grasses & Legumes Establishment',
    subs: ['Vegetative Splits (Guinea Grass, Elephant Grass)', 'Scarifying Hard Legume Seeds (Centrosema, Stylosanthes)', 'Inoculating Rhizobium Root Nodules', 'Grass–Legume Mixed Swards'],
    sum: 'Establishing high-yielding Nigerian sown pastures using vegetative grass splits and scarified legume seeds.',
    sec1: 'Wild savannah bush pastures drop below 4% crude protein in dry weather. Established **grass–legume mixed pastures** combine productive perennial grasses (*Panicum maximum*, *Pennisetum purpureum*, *Cynodon nlemfuensis*) with nitrogen-fixing legumes (*Centrosema pubescens*, *Stylosanthes guianensis*, *Pueraria phaseoloides*), keeping crude protein above **10–14%**.',
    tblHeaders: ['Pasture Species', 'Botanical Name', 'Propagation & Soil Note'],
    tblRows: [
      ['Guinea Grass', 'Panicum maximum', 'Root crown splits or seed; high leafy biomass'],
      ['Elephant Grass', 'Pennisetum purpureum', 'Stem cuttings (3 nodes); top cut-and-carry yield'],
      ['Centro / Stylo', 'Centrosema / Stylosanthes', 'Hot-water seed scarification (80°C 3 min) breaks hard coat']
    ],
    sec2: 'Never burn established pasture paddocks annually—burning destroys surface humus, wipes out legume seeds, and encourages coarse fire-resistant spear grass (*Imperata cylindrica*).',
    takeaways: [
      'Mixing legumes like Centrosema fixes atmospheric nitrogen naturally via Rhizobium bacteria.',
      'Brief hot-water scarification breaks hard waxy seed coats to boost legume germination.'
    ],
    qs: [
      { q: 'Why are Centrosema and Stylosanthes seeds briefly soaked in warm water before pasture sowing?', opts: ['To wash away nitrogen', 'To soften hard waxy seed coats (scarification) for fast germination', 'To freeze the embryo', 'To turn them into grass'], ans: 1, exp: 'Thermal or mechanical scarification lets moisture penetrate dormant tropical legume coats.' },
      { q: 'Which grass species is commonly established from 3-node stem cuttings for high-tonnage zero-grazing?', opts: ['Elephant grass (Pennisetum purpureum)', 'Spear grass', 'Carpet grass', 'Rice husk'], ans: 0, exp: 'Stem cuttings sprout vigorously at nodes like sugarcane.' }
    ]
  },
  {
    w: 4,
    title: 'Grazing Systems: Rotational, Strip & Zero Grazing',
    subs: ['Continuous vs Rotational Paddock Grazing', 'Electric Strip Grazing for Dairy Cows', 'Zero Grazing (Cut-and-Carry) Economics', 'Controlling Pasture Worm Loads'],
    sum: 'Comparing paddock rotation, strip grazing, and zero-grazing cut-and-carry systems for land efficiency and parasite control.',
    sec1: 'Allowing cattle to roam the same field every day causes **selective overgrazing** of sweet legumes, heavy **worm re-infection**, and trampled mud. Dividing pasture into **4–8 fenced paddocks** under **rotational grazing** lets each grazed plot rest **28–42 days** so grass regrows strongly while solar heat kills infective worm larvae.',
    tblHeaders: ['System', 'How It Works', 'Key Advantage'],
    tblRows: [
      ['Rotational Grazing', 'Herd moves weekly across 4–8 fenced paddocks', '28–42 day pasture recovery & worm interruption'],
      ['Strip Grazing', 'Movable electric fence gives 1-day fresh strip', 'Prevents selective trampling in dairy herds'],
      ['Zero Grazing', 'Stall-fed chopped elephant grass brought to cattle', 'Highest beef/milk per hectare; zero hoof trampling']
    ],
    sec2: 'Install clean drinking troughs inside every paddock so animals never walk kilometres to muddy streams burning feed energy.',
    takeaways: [
      'A 28–42 day paddock rest lets pastures rebuild root reserves and breaks gut-worm lifecycles.',
      'Zero grazing prevents hoof trampling and delivers maximum forage tonnage per hectare.'
    ],
    qs: [
      { q: 'How does rotational paddock grazing simultaneously improve forage yield and animal health?', opts: ['Animals sleep underwater', 'Resting empty paddocks lets grasses recover while sunlight kills hatched worm larvae', 'Ticks eat all grasses', 'Water troughs disappear'], ans: 1, exp: 'Break periods rebuild leaf area and interrupt stomach-worm reinfection cycles.' },
      { q: 'Which management system completely eliminates pasture trampling and fouling by keeping cattle stall-fed?', opts: ['Nomadic herding', 'Zero Grazing (Cut-and-Carry)', 'Continuous grazing', 'Extensive bush ranging'], ans: 1, exp: 'Zero-grazing workers harvest and chop forage directly to bedded stalls.' }
    ]
  },
  {
    w: 5,
    title: 'Forage Conservation: Silage Fermentation & Hay Curing',
    subs: ['Harvesting at Milk / Early-Bloom Stage', 'Anaerobic Lactic Acid Fermentation in Silage', 'Pit, Trench & Plastic-Bag Silage', 'Moisture Targets for Safe Hay (<15%)'],
    sum: 'Preserving rainy-season maize and elephant grass into acidic silage and sun-cured hay for Harmattan feeding.',
    sec1: '**Hay** is dried forage ($<15\\%$ moisture) cured rapidly in dry sunny air to hold green leaves and carotene. **Silage** preserves moist chopped maize or elephant grass ($65\\%$ moisture) under **strictly airtight (anaerobic) compaction** so *Lactobacillus* bacteria convert plant sugars into **lactic acid (pH 3.8–4.2)**, pickling feed cleanly for months!',
    tblHeaders: ['Conservation Method', 'Target Moisture', 'Spoilage Cause'],
    tblRows: [
      ['Green Sun-Cured Hay', '< 15% moisture', 'Rain wetting or baling damp causes heating & mould'],
      ['Anaerobic Silage', '65% – 70% moisture', 'Trapped air pockets cause slimy black butyric rot'],
      ['Adding Molasses (3–5%)', 'Sugar booster for low-sugar grasses', 'Speeds lactic acid pH drop below 4.2']
    ],
    sec2: 'Good silage smells pleasantly sweet-sour like vinegar/pickled fruit; slimy dark brown silage smelling of rotten butter (butyric acid) indicates air leaks and must be discarded!',
    takeaways: [
      'Rolling and sealing silage pits tightly expels oxygen so lactic acid bacteria preserve nutrients.',
      'Good silage smells clean and pickled (pH ~4.0), never foul or slimy black.'
    ],
    qs: [
      { q: 'Why must chopped green maize be rolled tightly and sealed with polythene sheets when making silage?', opts: ['To let air flow inside', 'To exclude oxygen so anaerobic bacteria produce preserving lactic acid', 'To freeze the pit', 'To evaporate all moisture to 5%'], ans: 1, exp: 'Oxygen breeds heat-wasting moulds instead of anaerobic lactic fermentation.' },
      { q: 'Why do farmers sprinkle diluted molasses over chopped Guinea grass before sealing a silage pit?', opts: ['To attract white ants', 'To supply fermentable sugars so bacteria drop pH quickly', 'To lower moisture below 10%', 'To bleach leaves white'], ans: 1, exp: 'Tropical grasses carry lower sugar than maize; molasses fuels fast acid preservation.' }
    ]
  },
  {
    w: 6,
    title: 'Urea-Treated Crop Residues & Dry-Season Supplementation',
    subs: ['Alkaline Ammonia Cleavage of Lignin', '4% Urea-Water Solution Spray Protocol', '21-Day Airtight Incubation', 'Safety Rules Against Urea Toxicity'],
    sum: 'Upgrading tough fibrous rice straw and maize stover with 4% urea treatment to boost digestibility.',
    sec1: 'Dry rice straw and sorghum stover contain tough **lignin** that blocks rumen bacteria and hold only 3% crude protein. Dissolving **4 kg fertilizer-grade urea in 50 litres of water**, spraying evenly over **100 kg chopped dry straw**, and sealing airtight for **21 days** releases **ammonia gas** that swells rigid plant cell walls—raising digestibility by 15% and doubling crude protein!',
    tblHeaders: ['Parameter', 'Safe Standard', 'Hazard If Violated'],
    tblRows: [
      ['Urea Concentration', '4 kg urea / 50 L water / 100 kg straw', 'Dry undissolved lumps cause fatal ammonia poisoning'],
      ['Airing Before Feeding', 'Spread treated straw 15–30 min in shade', 'Excess pungent gas reduces first-bite intake'],
      ['Target Species', 'Ruminants (>3 months old) ONLY', 'Lethal to poultry, pigs, horses, and calves']
    ],
    sec2: 'Always dissolve urea pellets **100% completely in water** before spraying—never toss loose white urea granules onto dry feed troughs!',
    takeaways: [
      'Sealing 4% urea-sprayed straw airtight for 21 days softens woody lignin and doubles crude protein.',
      'Vinegar (acetic acid) drenching is the emergency farm antidote for mild ruminant urea bloat/alkalosis.'
    ],
    qs: [
      { q: 'How does sealing straw with a 4% urea solution for 21 days improve its feeding value for cattle?', opts: ['It turns straw into pure sugar', 'Released ammonia breaks tough lignin bonds and provides nitrogen for rumen microbes', 'It removes all cellulose', 'It freezes water inside'], ans: 1, exp: 'Ammoniation swells hemicellulose-lignin matrices while boosting microbial nitrogen.' },
      { q: 'What safety error during urea mixing causes sudden fatal ammonia toxicity in cows?', opts: ['Using clean borehole water', 'Leaving undissolved urea crystal lumps inside the feed trough', 'Sealing plastic for 21 days', 'Feeding after 30 minutes airing'], ans: 1, exp: 'Solid urea lumps release massive ammonia surges into the rumen faster than microbes can use.' }
    ]
  },
  {
    w: 7,
    title: 'Dairy Cattle Nutrition & Butterfat Optimization',
    subs: ['Forage-to-Concentrate Ratios (60:40)', 'Preventing Milk Fat Depression', 'Challenge Feeding Peak Lactation (Weeks 4–10)', 'Mineral Blocks & Dry-Period Rest'],
    sum: 'Balancing high-energy dairy concentrates with coarse roughage to maximize daily milk litres and butterfat creaminess.',
    sec1: 'Dairy cows hit peak milk output **4–8 weeks after calving**, often losing weight (**negative energy balance**) unless fed dense concentrates. However, feeding $>60\\%$ starchy maize without coarse hay drops rumen pH, killing acetate-producing bacteria and causing **low butterfat (Milk Fat Depression)** and painful laminitis!',
    tblHeaders: ['Lactation Stage', 'Diet Balance Focus', 'Key Management Goal'],
    tblRows: [
      ['Early Lactation (0–100 days)', '16–18% CP concentrate + lush hay', 'Support peak yield without ketosis weight crash'],
      ['Mid/Late Lactation', 'Balance forage + 14% CP dairy meal', 'Restore lost body condition score (3.0–3.5)'],
      ['Dry Period (60 days pre-calving)', 'Quality forage + limited concentrate', 'Regenerate udder alveoli & prevent milk fever']
    ],
    sec2: 'Provide a **60-day dry rest period** before calving so the cow repairs mammary tissue and concentrates rich colostrum.',
    takeaways: [
      'Adequate long-stem roughage sustains rumen acetate production needed for rich butterfat.',
      'Giving dairy cows a 60-day dry period before calving maximizes next-lactation milk output.'
    ],
    qs: [
      { q: 'Why does feeding excessive ground maize with too little coarse roughage lower cow milk butterfat?', opts: ['Cows stop drinking water', 'Rumen acidity drops, reducing acetate volatile fatty acids needed to build milk fat', 'Maize washes away udder skin', 'Calcium doubles overnight'], ans: 1, exp: 'Forage fermentation produces acetate, the direct biochemical precursor of milk fat.' },
      { q: 'How long before expected calving should commercial dairy cows be "dried off" from milking?', opts: ['3 days', 'About 60 days', '6 months', 'Never dry off'], ans: 1, exp: 'A 60-day dry period allows mammary tissue renewal and strong colostrum accumulation.' }
    ]
  },
  {
    w: 8,
    title: 'Swine Feeding Phases & Cost-Effective By-Products',
    subs: ['Creep, Weaner, Grower & Finisher Diets', 'Brewers’ Dried Grains, Rice Bran & Cassava Meal', 'Preventing Swine Salt Poisoning', 'Flushing Breeding Sows'],
    sum: 'Formulating phase-specific pig diets using Nigerian agro-industrial by-products while preventing salt and fat issues.',
    sec1: 'Pigs convert energy-protein diets into lean pork at **FCR 2.8–3.2**, especially when fed **cassava peel meal (peeled/sun-dried)**, **brewers’ spent grains**, and **palm kernel cake (PKC)**. Provide constant cool drinking water—water deprivation combined with salted food causes fatal brain swelling (**salt toxicity**) in swine!',
    tblHeaders: ['Pig Class', 'Body Weight Range', 'Target Crude Protein'],
    tblRows: [
      ['Creep / Starter', '5 – 15 kg (2–8 wks)', '20% – 22% CP (digestible milk/soy)'],
      ['Grower Ration', '15 – 45 kg', '16% – 18% CP'],
      ['Finisher Ration', '45 – 95 kg market weight', '14% – 15% CP (avoid soft oily fat)']
    ],
    sec2: 'Feed high-grade sows an extra 1 kg/day (**flushing**) for 10 days before mating to increase ovulation count and litter size.',
    takeaways: [
      'Uninterrupted clean water availability prevents deadly salt-toxicity convulsions in swine.',
      'Flushing gilts and sows with extra energy prior to breeding increases ovulation and litter numbers.'
    ],
    qs: [
      { q: 'Which nutrient management error triggers deadly neurological "salt poisoning" in pigs?', opts: ['Supplying oyster shell', 'Feeding salted rations while water nipples or troughs run dry', 'Offering sweet potato vines', 'Weaning at 6 weeks'], ans: 1, exp: 'Water deprivation concentrates sodium ions in cerebrospinal fluid; sudden rehydration then causes brain oedema.' },
      { q: 'What is "flushing" in swine breeding management?', opts: ['Hosing pig pens with bleach', 'Increasing feed energy ~10 days prior to mating to raise ovulation rate', 'Fasting sows for 4 days', 'Clipping needle teeth'], ans: 1, exp: 'Higher nutrient plane boosts LH/FSH secretion and egg release at ovulation.' }
    ]
  },
  {
    w: 9,
    title: 'Pasture Carrying Capacity & Stocking Rate Calculations',
    subs: ['Estimating Forage Dry Matter Yield (kg DM/ha)', 'Tropical Livestock Unit (TLU = 250 kg)', 'Allowing 50% Proper-Use Factor', 'Calculating Safe Herd Size'],
    sum: 'Computing paddock forage budgets and safe livestock numbers per hectare so pastures remain productive year-round.',
    sec1: 'Overstocking strips topsoil bare; understocking wastes mature grass. Agronomists calculate **Carrying Capacity** from usable Forage Dry Matter ($50\\%$ proper-use allowance leaves stubble for regrowth!). A standard **Tropical Livestock Unit (TLU)** weighs $250\\text{ kg}$ and eats roughly $2.5\\%$ body weight daily ($6.25\\text{ kg DM/day}$).',
    tblHeaders: ['Step', 'Formula / Benchmark', 'Sample Paddock (10 ha)'],
    tblRows: [
      ['1. Total Dry Matter', 'Sample quadrat DM/m² × 10,000 × ha', '4,000 kg DM/ha × 10 ha = 40,000 kg DM'],
      ['2. Usable Forage (50%)', 'Total DM × 0.50 proper-use factor', '20,000 kg usable DM'],
      ['3. Herd Need (180 days)', '180 days × 6.25 kg DM/day/TLU', '1,125 kg DM per TLU for dry season'],
      ['4. Safe Stocking Rate', '20,000 ÷ 1,125 kg DM', '17.7 -> 17 TLUs safely sustained']
    ],
    sec2: 'Harvest three random $1\\text{ m} \\times 1\\text{ m}$ wire quadrats across a paddock, oven- or sun-dry the grass until weight stops dropping, then multiply mean kg/m² by $10,000$ for kg DM/hectare.',
    takeaways: [
      'A 50% proper-use grazing allowance protects grass crowns for vigorous rainy-season regrowth.',
      'One Tropical Livestock Unit (250 kg cow) needs roughly 6.25 kg dry matter daily.'
    ],
    qs: [
      { q: 'If a 250 kg steer consumes dry matter equal to 2.5% of its body weight daily, how many kg DM does it eat per day?', opts: ['2.50 kg', '6.25 kg', '12.5 kg', '25.0 kg'], ans: 1, exp: '0.025 × 250 kg = 6.25 kg DM/day.' },
      { q: 'Why do pasture managers budget only 50% of standing grass dry matter for grazing intake?', opts: ['Cattle eat only roots', 'To preserve stubble leaf area for rapid regrowth and soil erosion cover', 'To feed locusts', 'Because half turns to stone'], ans: 1, exp: 'Leaving 50% stubble prevents root starvation and bare-soil erosion.' }
    ]
  },
  {
    w: 10,
    title: 'Integrated Crop–Livestock & Aquaponics Farming',
    subs: ['Poultry-Over-Fishpond Integration', 'Manure Nutrient Cycles for Vegetables', 'Crop Residue Exchanges with Farmers', 'Maximizing Net Farm Return per Acre'],
    sum: 'Designing circular integrated Nigerian farms where poultry, fish, and crops recycle wastes into zero-waste income.',
    sec1: '**Integrated farming** links enterprises so waste from one becomes cheap input for another! Hanging ventilated **broiler/layer cages above earthen catfish ponds** drops safe amounts of fresh droppings to fertilize green plankton blooms (natural tilapia feed) while reducing fish feed bills—provided stocking density avoids dissolved-oxygen crashes!',
    tblHeaders: ['Integration Pair', 'Resource Recycled', 'Economic Benefit'],
    tblRows: [
      ['Poultry + Catfish/Tilapia Pond', 'Controlled poultry droppings + spilled mash', 'Grows plankton blooms & lowers pond fertilizer cost'],
      ['Cattle/Goat + Vegetable Farm', 'Composted farmyard manure (FYM)', 'Replaces costly NPK urea while boosting soil humus'],
      ['Maize/Cowpea + Sheep', 'Stover/harawa after harvest', 'Converts zero-value crop trash into mutton']
    ],
    sec2: 'Avoid overloading ponds with too many birds—excess manure triggers overnight algal respiration drops that suffocate fish at dawn! Keep max 400–500 layers per hectare of pond water.',
    takeaways: [
      'Integrated systems lower chemical fertilizer and feed expenses while raising total farm output.',
      'Never exceed safe bird-per-pond ratios or night oxygen crashes will kill pond fish.'
    ],
    qs: [
      { q: 'What fatal pond hazard occurs if too many poultry cages are suspended over a small stagnant fishpond?', opts: ['Fish freeze solid', 'Excess manure causes algal overgrowth and dawn dissolved-oxygen depletion', 'Water turns into oil', 'Birds catch tilapia easily'], ans: 1, exp: 'Heavy organic BOD loading depletes dissolved oxygen overnight.' },
      { q: 'How does sheep grazing harvested cowpea fields benefit an arable crop farmer?', opts: ['Sheep remove fertile topsoil', 'Sheep consume leftover weeds/stover while depositing nitrogen-rich manure', 'Sheep eat concrete boundary walls', 'It stops rainfall'], ans: 1, exp: 'Grazing converts post-harvest residues directly into natural organic fertilizer.' }
    ]
  },
  {
    w: 11,
    title: 'Nutritional & Metabolic Diseases (Milk Fever, Ketosis, Bloat)',
    subs: ['Milk Fever (Hypocalcaemia) at Calving', 'Pregnancy Toxaemia / Ketosis in Twin Ewes', 'Frothy Bloat & Rumen Acidosis', 'Aflatoxicosis From Mouldy Groundnut Cake'],
    sum: 'Preventing non-infectious metabolic crises and fungal mycotoxins through ration discipline.',
    sec1: '**Metabolic disorders** stem from nutritional imbalances rather than contagious germs. **Milk Fever (*Hypocalcaemia*)** paralyzes high-yielding cows right after calving when sudden colostrum secretion drains blood calcium; rapid **IV calcium borogluconate** restores standing within minutes! Meanwhile, wet mouldy groundnut cake poisons livers via deadly **aflatoxins**.',
    tblHeaders: ['Metabolic Disorder', 'Root Biochemical Cause', 'Prevention Strategy'],
    tblRows: [
      ['Milk Fever', 'Acute drop in blood Ca²⁺ at onset of milking', 'Feed low-calcium pre-calving diet so parathyroid mobilizes bone Ca'],
      ['Pregnancy Ketosis', 'Low blood glucose in twin-bearing ewes', 'Offer clean grain energy supplements in final 4 weeks'],
      ['Aflatoxicosis', 'Aspergillus flavus mould in damp maize/GNC', 'Store feed <13% moisture & add clay toxin binders']
    ],
    sec2: 'Never treat a downed milk-fever cow by pouring calcium liquid down her throat—her swallowing reflex is paralyzed and liquid enters lungs causing fatal aspiration pneumonia!',
    takeaways: [
      'Milk fever is caused by sudden blood calcium drop right after calving and requires sterile IV calcium.',
      'Dry storage below 13% moisture and toxin binders protect poultry and pigs against liver aflatoxicosis.'
    ],
    qs: [
      { q: 'A high-yielding dairy cow collapses with cold ears and S-curved neck hours after calving. What is the likely disorder?', opts: ['Newcastle Disease', 'Milk Fever (Post-Parturient Hypocalcaemia)', 'Trypanosomiasis', 'Foot Rot'], ans: 1, exp: 'Sudden colostrum calcium drain causes classic flaccid paralysis and S-bend neck posture.' },
      { q: 'Which fungal toxin common in damp Nigerian groundnut cake causes stunted poultry growth and liver tumours?', opts: ['Penicillin', 'Aflatoxin', 'Trypsin', 'Oxytocin'], ans: 1, exp: 'Aspergillus flavus produces potent carcinogenic aflatoxins in moist oilseeds.' }
    ]
  },
  {
    w: 12,
    title: 'SS 2 Nutrition, Pasture & Metabolic Synthesis',
    subs: ['Pearson Square Speed Drills', 'Forage Conservation Decision Matrix', 'Integrated Farm Design Review', 'SS 2 Promotional Exam Prep'],
    sum: 'End-of-term SS 2 review consolidating quantitative ration math, pasture carrying capacity, and metabolic disease prevention.',
    sec1: 'Combine nutrition and pasture skills seamlessly: calculate feed mixtures accurately using the **Pearson Square**, preserve rainy-season surpluses cleanly as **silage or hay**, treat dry Harmattan rice straw with **4% urea**, and safeguard high producers against **milk fever, acidosis, and aflatoxins**.',
    tblHeaders: ['Topic Domain', 'Key Formula / Benchmark', 'Exam Check'],
    tblRows: [
      ['Pearson Square', 'Diagonal |Ingredient CP - Target CP|', 'Confirm Target lies between both ingredients'],
      ['Silage vs Hay', 'Silage ~65% moisture | Hay <15% moisture', 'Silage uses anaerobic lactic pH 4.0'],
      ['Carrying Capacity', '50% usable DM ÷ (days × 6.25 kg/TLU)', 'Never overstock dry-season paddocks']
    ],
    sec2: 'Practise both direct and fixed-mineral (95% base adjustment) Pearson Square calculations to master SS 2 quantitative questions effortlessly.',
    takeaways: [
      'Check moisture thresholds (<13% grain storage, <15% hay, ~65% silage) across all feed handling.',
      'Combine energy grains, toasted proteins, roughage, and clean water for balanced livestock economics.'
    ],
    qs: [
      { q: 'Which preservation pair correctly matches target forage moisture percentages?', opts: ['Hay 70%, Silage 10%', 'Hay <15%, Silage 65–70%', 'Both 50%', 'Both 5%'], ans: 1, exp: 'Hay preserves by dry sun-curing (<15%), while silage ferments anaerobically at ~65% moisture.' },
      { q: 'When solving a Pearson Square problem, which condition proves a single mixture can achieve the target protein?', opts: ['Target exceeds both ingredients', 'Target lies strictly between the lower and higher ingredient protein values', 'Both ingredients equal 0% CP', 'Target equals negative ten'], ans: 1, exp: 'Blending two feeds can only produce an intermediate protein concentration.' }
    ]
  }
];

const SS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Animal Breeding: Crossbreeding & Heterosis (Hybrid Vigour)',
    subs: ['Purebreeding vs Crossbreeding Systems', 'Calculating Heterosis (Hybrid Vigour)', 'Inbreeding Depression Risks', 'Upgrading Local Stock via Exotic Sires'],
    sum: 'Harnessing Mendelian genetics, crossbreeding, and heterosis to raise tropical disease resistance and productivity.',
    sec1: '**Crossbreeding** mates two distinct pure breeds—such as a hardy **White Fulani (Bunaji) dam** crossed with a high-milk **Holstein-Friesian sire**—so F₁ offspring outperform the average of both parents (**Heterosis / Hybrid Vigour**) while retaining heat tolerance and tick resistance.',
    tblHeaders: ['Breeding System', 'Genetic Mechanism', 'Typical Nigerian Use'],
    tblRows: [
      ['Crossbreeding', 'Mates two unrelated breeds -> Heterosis', 'Bunaji × Friesian dairy F₁ (2,500 L + heat tolerance)'],
      ['Grading Up', 'Repeated exotic backcrossing over 4+ gens', 'Gradually converting local herds to 93.75% exotic'],
      ['Inbreeding (Close)', 'Mating brother-sister or sire-daughter', 'Fixes rare traits ONLY in elite farms; hurts fertility']
    ],
    sec2: 'Heterosis Formula: If Breed A averages $1,000\\text{ L}$ milk, Breed B averages $3,000\\text{ L}$ (mid-parent mean $= 2,000\\text{ L}$), and F₁ crosses yield $2,400\\text{ L}$, $\\text{Heterosis} = \\frac{2400 - 2000}{2000} \\times 100 = +20\\%$.',
    takeaways: [
      'Crossbreeding maximizes hybrid vigour in fertility, survival, and growth traits.',
      'Repeated inbreeding depresses survival and fertility unless guided by strict culling.'
    ],
    qs: [
      { q: 'Parent breeds average 18 kg and 22 kg weaning weight (mean 20 kg), while crossbred F₁ lambs average 23 kg. What is the heterosis %?', opts: ['5%', '10%', '15%', '25%'], ans: 2, exp: '((23 - 20) ÷ 20) × 100 = +15% hybrid vigour.' },
      { q: 'What is the primary goal of "grading up" an indigenous herd across four generations of superior AI sires?', opts: ['Lowering herd weight', 'Progressively raising superior production genes while keeping maternal adaptation', 'Increasing inbreeding defects', 'Eliminating coat colour'], ans: 1, exp: 'Successive backcrossing raises exotic genetic proportion cleanly (50% → 75% → 87.5% → 93.75%).' }
    ]
  },
  {
    w: 2,
    title: 'Artificial Insemination (AI) & Semen Cryopreservation',
    subs: ['Artificial Vagina Collection & Evaluation', 'Liquid Nitrogen Cryopreservation (-196°C)', 'Thawing & Recto-Vaginal Deposition', 'Oestrus Synchronization (PGF2α)'],
    sum: 'Executing AI semen handling, liquid nitrogen storage, thawing safety, and hormonal herd synchronization.',
    sec1: '**Artificial Insemination (AI)** allows one proven progeny-tested bull to sire **10,000+ calves** without spreading venereal infections (*Vibriosis*, *Trichomoniasis*). Diluted semen straws are stored inside cryogenic liquid nitrogen flasks at **$-196^\\circ\\text{C}$**, thawed gently in **$35^\\circ\\text{C} - 37^\\circ\\text{C}$ water for 30 seconds**, and deposited cleanly into the uterine body via recto-vaginal guidance.',
    tblHeaders: ['AI Step', 'Critical Control Point', 'Error to Avoid'],
    tblRows: [
      ['Nitrogen Tank Check', 'Maintain liquid N₂ level at -196°C', 'Never lift goblet into warm neck > 8 seconds'],
      ['Straw Thawing', '35–37°C warm bath for 30–40 s', 'Cold shock or hot >40°C water kills sperm motility'],
      ['Semen Deposition', 'Tip passes cervix into uterine body', 'Depositing too deep injures horns; too shallow loses semen']
    ],
    sec2: 'Pair AI with **PGF2α synchronization** so an entire group of beef heifers comes into heat over a single weekend for efficient AI technician visits.',
    takeaways: [
      'Liquid nitrogen preserves bull semen viability almost indefinitely at -196°C.',
      'AI prevents venereal disease spread and removes danger of keeping aggressive bulls on small farms.'
    ],
    qs: [
      { q: 'At what temperature does liquid nitrogen store frozen bull semen straws inside AI cryo-tanks?', opts: ['-4°C', '-18°C', '-196°C', '+37°C'], ans: 2, exp: 'Liquid nitrogen boils at -196°C, halting cellular ageing completely.' },
      { q: 'How does Artificial Insemination improve herd biosecurity compared with communal bull sharing?', opts: ['It doubles hoof size', 'It prevents direct venereal transmission of Trichomoniasis and Brucellosis', 'It removes need for heat detection', 'It stops colostrum'], ans: 1, exp: 'Screen-tested frozen semen eliminates physical bull-to-cow venereal contact.' }
    ]
  },
  {
    w: 3,
    title: 'HACCP Abattoir Biosecurity & Cold-Chain Processing',
    subs: ['7 Principles of HACCP Food Safety', 'Critical Control Points in Slaughterhouses', 'Rapid Chilling (<4°C) & Blast Freezing (-18°C)', 'Preventing Salmonella & E. coli'],
    sum: 'Implementing Hazard Analysis and Critical Control Points (HACCP) and continuous cold-chain hygiene in Nigerian abattoirs.',
    sec1: '**HACCP (Hazard Analysis and Critical Control Points)** protects consumers from foodborne pathogens (*Salmonella*, *Campylobacter*, *E. coli*) during meat processing. Critical Control Points (CCPs) include **ante-mortem health screening**, clean evisceration without gut puncture, potable water carcass washing, and chilling dressed carcasses below **$4^\\circ\\text{C}$ within 2 hours** (or freezing at **$-18^\\circ\\text{C}$**).',
    tblHeaders: ['Cold-Chain Zone', 'Target Temperature', 'Food Safety Effect'],
    tblRows: [
      ['Chilled Retail Display', '0°C to +4°C', 'Slows spoilage bacteria for 5–7 days'],
      ['Deep Frozen Storage', '-18°C or colder', 'Halts bacterial multiplication for months'],
      ['Danger Zone (Avoid!)', '+5°C to +60°C', 'Microbes double every 20 minutes']
    ],
    sec2: 'Maintain unbroken stainless-steel table sanitation (color-coded knives) and trace every frozen carton back to its farm batch ID.',
    takeaways: [
      'Chilling dressed meat rapidly below 4°C prevents exponential bacterial growth in the +5°C–60°C danger zone.',
      'HACCP stops meat contamination proactively at defined Critical Control Points instead of relying only on final inspection.'
    ],
    qs: [
      { q: 'Why do HACCP meat plants chill dressed broiler carcasses rapidly below +4°C?', opts: ['To increase bone weight', 'To exit the +5°C–60°C bacterial danger zone where Salmonella multiplies rapidly', 'To melt fat', 'To turn meat purple'], ans: 1, exp: 'Cold temperatures below 4°C drastically suppress microbial division.' },
      { q: 'Which storage temperature stops bacterial reproduction for long-term frozen poultry distribution?', opts: ['+12°C', '0°C', '-18°C', '+25°C'], ans: 2, exp: '-18°C commercial deep freezing preserves dressed carcasses safely for months.' }
    ]
  },
  {
    w: 4,
    title: 'Dairy Processing: Pasteurization, Yoghurt & Hygiene',
    subs: ['LTLT (63°C / 30 min) vs HTST (72°C / 15 sec)', 'Phosphatase Test for Pasteurization', 'Starter Culture Fermentation (Yoghurt / Cheese)', 'Wara Curd Processing'],
    sum: 'Heat-treating fresh raw milk safely to eliminate tuberculosis and brucellosis while crafting shelf-stable yoghurt and wara.',
    sec1: 'Raw cow milk can transmit dangerous *Mycobacterium bovis* (TB) and *Brucella abortus*! **Pasteurization** heats milk precisely enough to destroy pathogens without scorching proteins: **LTLT (Batch)** holds milk at **$63^\\circ\\text{C}$ for 30 minutes**, while **HTST (Continuous)** heats to **$72^\\circ\\text{C}$ for 15 seconds**, followed immediately by cooling to $4^\\circ\\text{C}$.',
    tblHeaders: ['Dairy Process', 'Time / Temperature / Culture', 'Product Result'],
    tblRows: [
      ['LTLT Pasteurization', '63°C for 30 minutes -> rapid cool', 'Safe bottled milk (inactivates alkaline phosphatase)'],
      ['HTST Pasteurization', '72°C for 15 seconds -> cool to 4°C', 'Commercial dairy plant standard'],
      ['Yoghurt Fermentation', '43°C with Lactobacillus bulgaricus', 'Lactic acid curdles casein into creamy probiotic yoghurt'],
      ['Local Wara Cheese', 'Coagulate warm milk with Sodom apple sap', 'Traditional protein-rich Nigerian soft cheese']
    ],
    sec2: 'Confirm proper pasteurization using the **Alkaline Phosphatase Test**—if the natural milk enzyme is destroyed, harmful heat-resistant TB bacteria were also killed!',
    takeaways: [
      'HTST pasteurization heats milk to 72°C for 15 seconds to eliminate milk-borne TB and Brucella.',
      'A negative alkaline phosphatase test verifies complete dairy pasteurization.'
    ],
    qs: [
      { q: 'Which time–temperature pair defines High-Temperature Short-Time (HTST) dairy pasteurization?', opts: ['40°C for 2 minutes', '72°C for 15 seconds', '100°C for 2 hours', '10°C for 30 minutes'], ans: 1, exp: '72°C for 15 seconds destroys non-spore pathogens while preserving fresh milk flavour.' },
      { q: 'Which enzyme test confirms that milk has been completely pasteurized?', opts: ['Amylase assay', 'Alkaline Phosphatase test (negative = properly pasteurized)', 'Urease test', 'Catalase foam'], ans: 1, exp: 'Alkaline phosphatase denatures just above the temperature required to kill Mycobacterium bovis.' }
    ]
  },
  {
    w: 5,
    title: 'Hides, Skins, Tannery Preservation & Leather Grading',
    subs: ['Distinguishing Hides (>11 kg) vs Skins', 'Avoiding Brand Marks, Tick Scars & Flaying Cuts', 'Wet-Salting & Shade Air-Drying Frames', 'Nigeria’s Export Leather Industry'],
    sum: 'Flaying, preserving, and grading Red Sokoto skins and cattle hides to capture export-grade leather value.',
    sec1: 'In livestock trade, pelts from large cattle are **hides**, while pelts from smaller sheep and goats are **skins**. Careless knife cuts during slaughter, heavy **hot-iron thigh brands**, tick punctures, and slow rotting destroy up to 40% of Nigerian hide value! Cure fresh flayed skins promptly via **wet-salting** or stretching on **airy shade-drying frames**—never stake skins flat on hot sunny mud!',
    tblHeaders: ['Flaw / Preservation Step', 'Cause', 'Quality Remedy'],
    tblRows: [
      ['Flay Cuts & Gouges', 'Sharp pointed knife during skinning', 'Use curved blunt-tip flaying knife or fist punching'],
      ['Hot-Iron Brand Scars', 'Large brands on prized rump/side', 'Brand only lower leg or switch to ear tags'],
      ['Putrefaction Hair-Slip', 'Delayed curing in humid heat', 'Apply 40% clean common salt within 2 hours of slaughter']
    ],
    sec2: 'Fine **Sokoto Red skins** exported from Kano and Katsina tanneries fetch top global leather shoe and handbag grades when flayed cleanly.',
    takeaways: [
      'Hides come from large cattle/camels while skins come from sheep, goats, and rabbits.',
      'Wet-salting within 2 hours or frame-drying in shade prevents bacterial hair-slip spoilage.'
    ],
    qs: [
      { q: 'Why does spreading fresh wet hides flat on sunny bare ground cause rapid leather spoilage ("hair slip")?', opts: ['Sunlight turns leather green', 'Ground moisture and intense radiant heat cook the outer surface while trapping bacteria underneath', 'Ants turn skins into wool', 'Salt evaporates into rain'], ans: 1, exp: 'Case-hardening traps internal heat and moisture, accelerating bacterial putrefaction.' },
      { q: 'Where should cattle hot-iron identification brands be placed if used, so valuable hide cuts are preserved?', opts: ['Across the centre of the back', 'On lower cheek or lower leg—or replace with plastic ear tags', 'Both flanks completely', 'Across the udder'], ans: 1, exp: 'Tanneries grade backs and rumps highest; ear tags keep pelts blemish-free.' }
    ]
  },
  {
    w: 6,
    title: 'Egg Grading, Cold Storage & Export Quality Standards',
    subs: ['Exterior Shell Cleanliness & Grading Weights', 'Internal Quality: Haugh Unit & Yolk Index', 'Cold Storage (12°C, 75% RH) Shelf Life', 'Preventing Salmonella Shell Penetration'],
    sum: 'Grading eggs scientifically by weight class, albumen height (Haugh Unit), and candled air-cell size.',
    sec1: 'Grade table eggs into **Jumbo ($>70\\text{ g}$), Large ($63–70\\text{ g}$), Medium ($53–63\\text{ g}$), and Pullet/Small ($<53\\text{ g}$)** packs. Crack-test sample eggs onto a flat plate: fresh Grade-AA eggs show a tall, rounded yolk and thick gel-like albumen (**Haugh Unit $> 72$**), whereas old warm-stored eggs spread flat like water.',
    tblHeaders: ['Grade', 'Air-Cell Depth', 'Albumen & Yolk Appearance'],
    tblRows: [
      ['Grade AA (Extra Fresh)', '< 3 mm depth', 'Firm high yolk, thick compact egg white (HU > 72)'],
      ['Grade A (Standard Retail)', '3 – 5 mm depth', 'Slightly flattened yolk, reasonably firm white'],
      ['Reject / Inedible', 'Blood rings, rot, or stuck yolk', 'Remove at candling table immediately']
    ],
    sec2: 'Pack clean pointed eggs **narrow-end down** inside trays so the broad air cell stays upright and does not press on delicate yolk membranes.',
    takeaways: [
      'Storing eggs narrow-end down keeps the air cell upright and prolongs internal quality.',
      'Higher Haugh Unit scores reflect taller, fresher thick egg white.'
    ],
    qs: [
      { q: 'In which orientation should clean table eggs sit inside paper or plastic egg crates?', opts: ['Sideways randomly', 'Broad air-cell end up, pointed end down', 'Pointed end up', 'Upside down in water'], ans: 1, exp: 'Pointed-end-down stacking keeps the broad air sac stably centered away from the yolk.' },
      { q: 'What does a tall, tight, gel-like thick albumen surrounding a centred yolk indicate?', opts: ['Expired egg over 4 weeks old', 'High freshness (high Haugh Unit score)', 'Severe calcium deficiency', 'Fertilized chick ready to hatch'], ans: 1, exp: 'CO₂ loss during ageing thins albumen; fresh eggs hold tall gel-like white.' }
    ]
  },
  {
    w: 7,
    title: 'Agribusiness Feasibility Study & Cash-Flow Budgeting',
    subs: ['Fixed Capital vs Operating Working Capital', 'Enterprise Gross Margin Budget', 'Cash-Flow Timing & Feed Peak Financing', 'Sensitivity Analysis (Feed Price +15%)'],
    sum: 'Preparing bank-ready livestock feasibility reports with realistic cash-flow schedules and risk buffers.',
    sec1: 'Many commercial farms fail not from low profit on paper, but from **running out of cash during Week 14–18** before pullets drop their first eggs! A bankable feasibility study projects monthly inflows and outflows, includes a **10–15% contingency reserve** for feed price spikes, and separates depreciating **fixed assets** from recurring **variable costs**.',
    tblHeaders: ['Budget Component', 'Sample 500-Layer Project', 'Management Note'],
    tblRows: [
      ['Fixed Capital', 'Pen construction + battery cages + drinkers', 'Depreciated over 5–10 years'],
      ['Pre-Lay Working Capital', '500 pullets + 18 wks feed + vaccines', 'Must be fully funded BEFORE Week 1!'],
      ['Sensitivity Check', 'What if maize jumps 20% or eggs drop 10%?', 'Confirms farm survives price shocks safely']
    ],
    sec2: 'Compute Net Farm Income: $\\text{Net Profit} = \\text{Total Gross Margin} - (\\text{Annual Depreciation} + \\text{Permanent Labour} + \\text{Loan Interest})$.',
    takeaways: [
      'Reserve full working capital up to first point-of-lay (18–20 weeks) before stocking layer pullets.',
      'Sensitivity analysis tests farm survival against realistic feed inflation or mortality spikes.'
    ],
    qs: [
      { q: 'Why do under-capitalized layer farms frequently collapse around Week 16 before earning income?', opts: ['Hens stop breathing at Week 16', 'Working capital runs out feeding growing pullets before eggs start selling at Week 19–20', 'Cages melt automatically', 'Chicks turn into broilers'], ans: 1, exp: 'Pullets consume 18–20 weeks of feed and vaccines before generating first egg cash flow.' },
      { q: 'Which deduction turns Gross Margin into true Net Farm Profit?', opts: ['Adding extra loans', 'Subtracting fixed overheads like depreciation, permanent salaries, and interest', 'Ignoring day-old chick cost', 'Multiplying revenue by two'], ans: 1, exp: 'Net Profit accounts for both variable inputs and fixed overhead depreciation.' }
    ]
  },
  {
    w: 8,
    title: 'Break-Even Analysis, Payback Period & ROI',
    subs: ['Fixed Cost + Variable Cost = Break-Even', 'Break-Even Output (Birds / Crates)', 'Payback Period on Equipment', 'Return on Investment (ROI %)'],
    sum: 'Evaluating livestock investments using break-even volume, payback period, and Return on Investment ratios.',
    sec1: 'Managers calculate exact **Break-Even Volume** to know the minimum crates or broilers required simply to cover all costs without profit or loss: $$\\text{Break-Even Units} = \\frac{\\text{Total Fixed Cost}}{\\text{Selling Price per Unit} - \\text{Variable Cost per Unit}}$$ **Payback Period** shows how many months or batches recover initial cage/incubator investment.',
    tblHeaders: ['Financial Metric', 'Formula', 'Sample Value'],
    tblRows: [
      ['Contribution Margin / Unit', 'Price - Variable Cost', '₦8,000 - ₦5,500 = ₦2,500 per broiler'],
      ['Break-Even Birds', 'Fixed Batch Overhead ÷ Contribution Margin', '₦100,000 ÷ ₦2,500 = 40 birds'],
      ['ROI (%)', '(Net Annual Profit ÷ Total Capital) × 100', '(₦900,000 ÷ ₦3,000,000) × 100 = 30%']
    ],
    sec2: 'Every bird sold **above** the 40-bird break-even mark directly contributes ₦2,500 toward pure farm profit!',
    takeaways: [
      'Break-Even Units = Fixed Costs ÷ (Unit Price - Unit Variable Cost).',
      'Return on Investment (ROI) compares annual net profit against total capital tied up in the farm.'
    ],
    qs: [
      { q: 'Fixed overhead for a batch is ₦120,000. Each bird sells for ₦8,500 with ₦5,500 variable cost. What is the break-even volume?', opts: ['20 birds', '40 birds', '60 birds', '80 birds'], ans: 1, exp: 'Contribution per bird = 8,500 - 5,500 = ₦3,000; ₦120,000 ÷ ₦3,000 = 40 birds.' },
      { q: 'If initial solar-incubator purchase costs ₦600,000 and nets ₦150,000 profit per batch (4 batches/year), what is the payback time?', opts: ['1 batch', '4 batches (1 year)', '10 years', '6 months only at 1 batch'], ans: 1, exp: '₦600,000 ÷ ₦150,000 = 4 batches (12 months).' }
    ]
  },
  {
    w: 9,
    title: 'Livestock Policy, Quarantine Laws & International Trade',
    subs: ['Federal Dept. of Veterinary & Pest Control Services', 'Inter-State Livestock Movement Certificates', 'Notifiable Diseases (FMD, Anthrax, Avian Flu)', 'NAFDAC & SON Feed Quality Standards'],
    sum: 'Understanding Nigerian animal disease quarantine regulations, movement permits, and export hygiene compliance.',
    sec1: 'Crossing state borders or importing breeding stock without valid **Veterinary Movement Permits** risks spreading catastrophic epidemics like **Foot-and-Mouth Disease (FMD)**, **Anthrax**, and **Highly Pathogenic Avian Influenza (HPAI)**. Under Nigerian Animal Diseases Control Acts, farmers must immediately report sudden mass deaths or suspected anthrax—NEVER open an anthrax carcass because bloody air exposure creates immortal soil spores!',
    tblHeaders: ['Regulatory Agency / Rule', 'Mandate in Nigeria', 'Farmer Compliance'],
    tblRows: [
      ['Notifiable Disease Reporting', 'Anthrax, HPAI Bird Flu, FMD, Rabies', 'Quarantine premises & alert State Vet Officer immediately'],
      ['NAFDAC Registration', 'Commercial vaccines, premixes & drugs', 'Buy only batch-numbered unexpired NAFDAC products'],
      ['Quarantine Control Posts', 'Border/inter-state health inspection', 'Carry official veterinary health certificates in transit']
    ],
    sec2: 'Complying with export hygiene traceability opens lucrative West African and Middle Eastern halal meat and hide export corridors for Nigerian ranches.',
    takeaways: [
      'Never dissect a suspected Anthrax carcass; blood oxygen exposure forms long-lived spores in soil.',
      'Notifiable diseases (HPAI, FMD, Anthrax) must be reported swiftly to veterinary authorities.'
    ],
    qs: [
      { q: 'Why must a farmer NEVER cut open the carcass of a cow suspected to have died suddenly of Anthrax?', opts: ['Meat tastes sweet', 'Exposure to air causes Bacillus anthracis to form deadly spores that contaminate soil for decades', 'Knives turn gold', 'Flies vanish instantly'], ans: 1, exp: 'Anthrax sporulates on contact with oxygen, creating decades-long soil hazards.' },
      { q: 'Which Nigerian body regulates veterinary vaccines, antibiotics, and commercial feed additives?', opts: ['NAFDAC', 'FRSC', 'INEC', 'JAMB'], ans: 0, exp: 'NAFDAC enforces drug and feed-additive safety, potency, and expiry verification.' }
    ]
  },
  {
    w: 10,
    title: 'Agricultural Extension, Value-Chain Financing & Digital Markets',
    subs: ['ADPs & Farmer Field Schools', 'Contract Out-Grower Broiler Schemes', 'Warehouse Receipt & Cold-Room Hubs', 'Digital E-Commerce Off-Takers'],
    sum: 'Leveraging extension services, out-grower contracts, and digital traceability to scale commercial livestock enterprises.',
    sec1: 'Modern Nigerian livestock value chains connect smallholder **out-growers** with integrated hatcheries and processors: the company supplies day-old chicks, feed, and vet supervision on credit while guaranteeing a fixed buy-back price per kilogram liveweight at Week 6, protecting growers from glut crashes.',
    tblHeaders: ['Value-Chain Link', 'Role in Ecosystem', 'Risk Reduced'],
    tblRows: [
      ['State ADPs (Extension)', 'Demonstrates new breeds & vaccines', 'Bridges university research to rural farms'],
      ['Out-Grower Contracts', 'Guaranteed chick input + buy-back market', 'Eliminates market glut & middlemen delays'],
      ['Shared Cold-Chain Hubs', 'Solar blast freezers at farm clusters', 'Cuts panic Distress Sales when meat prices dip']
    ],
    sec2: 'Young entrepreneurs can aggregate dressed poultry or graded eggs from 10 local farms through shared cold-chain logistics for institutional catering contracts.',
    takeaways: [
      'Out-grower schemes reduce price volatility by pairing credit inputs with guaranteed off-take.',
      'Shared solar cold rooms let livestock clusters store meat past temporary price gluts.'
    ],
    qs: [
      { q: 'How does an agricultural out-grower contract benefit a skilled young poultry farmer?', opts: ['It eliminates all farm chores', 'It provides quality chicks/feed plus a guaranteed buyer off-take price at maturity', 'It removes water troughs', 'It bans vaccination'], ans: 1, exp: 'Contract off-take shields growers from sudden market gluts and middleman exploitation.' },
      { q: 'Why do solar cold-room hubs strengthen farmers’ bargaining power?', opts: ['Frozen meat can wait out temporary price crashes instead of panic selling', 'Freezers cook meat automatically', 'Birds lay frozen eggs', 'They lower dressing %'], ans: 0, exp: 'Cold storage turns perishable meat into durable storable inventory.' }
    ]
  },
  {
    w: 11,
    title: 'WAEC / NECO Practical Specimen Mastery (SS 3)',
    subs: ['Internal Organs & Digestive Specimens', 'Parasites, Vaccines & Surgical Instruments', 'Feedstuffs & Deficiency Recognition', 'Structured Practical Answer Technique'],
    sum: 'Targeted SS 3 WAEC Paper 3 practical rehearsal covering specimens, economic harm, and concise exam formatting.',
    sec1: 'In **WAEC Livestock / Agricultural Practicals**, precision wins full marks! Always name specimens cleanly (e.g., *Bone meal*, *Liver fluke*, *Burdizzo*, *Centrosema leaf*, *Newcastle Lasota vial*), specify **two economic effects** or **nutritional constituents**, and list exact **control/maintenance actions** such as wiping metal tools with oil after use.',
    tblHeaders: ['Specimen Group', 'Sample Specimen', 'Model WAEC Practical Note'],
    tblRows: [
      ['Parasite Specimen', 'Cattle Tick (Boophilus)', 'Pierces hide, sucks blood, transmits Babesiosis; dip/spray herd'],
      ['Feed Ingredient', 'Palm Kernel Cake (PKC)', 'Moderate protein (16–18% CP), gritty high fibre; soak/limit in broilers'],
      ['Anatomy Specimen', 'Rumen vs Gizzard', 'Rumen shows rough papillae; gizzard shows thick muscle & grit'],
      ['Management Tool', 'Elastrator + Rubber Ring', 'Stretches elastic band over scrotum/tail under 2 weeks old']
    ],
    sec2: 'Avoid vague answers like "it helps animals grow"—write specifically: *"Supplies 44% crude protein and lysine for rapid skeletal muscle synthesis in broiler starter chicks."* ',
    takeaways: [
      'Specify exact nutrients, diseases vectored, or target organs rather than vague general phrases.',
      'Always differentiate inner rumen papillae from honeycomb reticulum ridges on preserved specimens.'
    ],
    qs: [
      { q: 'Which gross anatomical feature distinguishes a preserved Rumen sample from a Reticulum specimen in a WAEC practical?', opts: ['Bright green feathers', 'Rumen has shag-carpet papillae whereas Reticulum shows raised hexagonal honeycomb cells', 'Rumen holds hard pebbles only', 'Both look like smooth pipes'], ans: 1, exp: 'Honeycomb ridges identify the Reticulum while leaf/carpet papillae identify the Rumen.' },
      { q: 'When asked for the maintenance of a Burdizzo castrator after field use, which response earns full WAEC marks?', opts: ['Throw into wet grass', 'Wash, disinfect, dry thoroughly, and lightly oil hinge joints to prevent rust', 'Soak in acid daily', 'Heat red-hot'], ans: 1, exp: 'Disinfecting, drying, and oiling metal pivots preserve blade alignment and hygiene.' }
    ]
  },
  {
    w: 12,
    title: 'SS 3 Livestock Farming WAEC & NECO Capstone',
    subs: ['Genetics, AI & Value-Chain Synthesis', 'Integrated Agribusiness Calculations', 'Paper 1 & Paper 2 Exam Timing Strategy', 'Final Checklist for Distinction'],
    sum: 'Full SS 3 mastery wrap-up integrating breeding genetics, HACCP cold-chain, feasibility math, and national exam technique.',
    sec1: 'You now command the entire **2025 NERDC Livestock Farming** pipeline from backyard chick brooding to commercial genetics, Pearson Square balancing, HACCP cold-chain compliance, and bankable ROI budgeting. Tackle WAEC essay questions by structuring headings clearly: **Definition → Mechanism/Formula → Nigerian Examples → Economic Impact**.',
    tblHeaders: ['Exam Paper Section', 'Time & Focus Rule', 'Distinction Habit'],
    tblRows: [
      ['Objective (Paper 1)', 'Speed + careful wording checks', 'Watch negative qualifiers ("EXCEPT", "NOT") carefully'],
      ['Essay (Paper 2)', 'Clear points + botanical/breed names', 'Underline scientific names & show calculation formulas'],
      ['Practical (Paper 3)', 'Accurate specimen observation', 'Link anatomy directly to physiological husbandry function']
    ],
    sec2: 'Double-check every unit (`kg`, `°C`, `%`, `L`, `₦`) across heterosis, dressing percentage, carrying capacity, and break-even problems.',
    takeaways: [
      'Structure WAEC essay answers cleanly with clear technical terms, formulas, and Nigerian examples.',
      'Verify units and negative qualifiers on every Paper 1 and Paper 2 question.'
    ],
    qs: [
      { q: 'Which combination represents complete end-to-end commercial poultry quality assurance?', opts: ['No vaccines + room-temp meat storage', 'Biosecurity + Cold-chain Lasota vaccination + Balanced ration + HACCP <4°C chilling', 'Sawdust litter + open wound castration', 'Undiluted disinfectant drinking water'], ans: 1, exp: 'Biosecurity, targeted nutrition, vaccination, and cold-chain processing protect both profit and consumer health.' },
      { q: 'When writing scientific binomials such as Panicum maximum or Archachatina marginata in WAEC essays, what formatting rule applies?', opts: ['Capitalize both words entirely', 'Underline both words separately (or italicize) with Capital genus and lowercase species', 'Write only the second word', 'Wrap inside brackets only'], ans: 1, exp: 'Standard binomial nomenclature capitalizes the Genus, lowercases species, and underlines each word handwritten.' }
    ]
  }
];

export const LIVESTOCK_SS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('livestock', 'Livestock Farming', 'SS 1', '2nd Term', SS1_T2),
  ...buildTermTopics('livestock', 'Livestock Farming', 'SS 2', '2nd Term', SS2_T2),
  ...buildTermTopics('livestock', 'Livestock Farming', 'SS 3', '2nd Term', SS3_T2)
];
