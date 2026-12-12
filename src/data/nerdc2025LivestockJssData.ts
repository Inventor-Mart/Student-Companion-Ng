import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const JSS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Introduction to Livestock Farming & Nigerian Breeds',
    subs: ['Definition & Importance of Livestock', 'Poultry, Ruminants & Micro-Livestock', 'Indigenous Breeds (Noiler, Red Sokoto, WAD)', 'Protein & Farm Income'],
    sum: 'Foundational 2025 NERDC guide to farm animal classes, indigenous Nigerian breeds, and agro-enterprise opportunities.',
    sec1: 'Livestock farming is the scientific breeding, feeding, housing, and care of domesticated animals for meat, eggs, milk, hides, and organic manure. Indigenous breeds like the **Red Sokoto (Maradi) goat** and **Noiler dual-purpose chicken** excel in Nigerian climates because of their heat tolerance and disease resilience.',
    tblHeaders: ['Category', 'Nigerian Breeds', 'Primary Products'],
    tblRows: [
      ['Poultry', 'Broilers, Layers, Noiler, Fulani Chicken', 'Meat, table eggs, poultry litter'],
      ['Small Ruminants', 'Red Sokoto Goat, WAD Goat, Yankasa Sheep', 'Chevon, mutton, Morocco leather skins'],
      ['Large Ruminants', 'White Fulani (Bunaji), N’Dama, Muturu Cattle', 'Beef, fresh milk (nono), traction'],
      ['Micro-Livestock', 'Rabbit, Grasscutter, Giant African Snail', 'Low-cholesterol meat, quick capital']
    ],
    sec2: 'In backyard school farms, Noiler birds survive well on kitchen vegetable greens supplemented with commercial grower mash, making them ideal for JSS 1 enterprise clubs.',
    takeaways: [
      'Ruminants possess a four-chambered stomach that digests fibrous grasses and crop residues.',
      'Red Sokoto goat skins are globally valued for premium Morocco leather.'
    ],
    qs: [
      { q: 'Which Nigerian goat breed is famous internationally for high-grade Morocco leather?', opts: ['Boer Goat', 'Red Sokoto (Maradi) Goat', 'Saanen Goat', 'Angora Goat'], ans: 1, exp: 'Red Sokoto (Maradi) skins produce world-renowned Morocco leather.' },
      { q: 'Which livestock group includes rabbits, grasscutters, and Giant African Land Snails?', opts: ['Large Ruminants', 'Avian Layers', 'Micro-Livestock', 'Equines'], ans: 2, exp: 'Micro-livestock thrive in compact backyard spaces with low startup capital.' }
    ]
  },
  {
    w: 2,
    title: 'Poultry Housing, Brooding & Hygiene Management',
    subs: ['Deep Litter vs Battery Cage Systems', 'Brooder Ring Setup & Temperature Control', 'Biosecurity Footbaths & Clean Water', 'Reading Chick Behaviour'],
    sum: 'Step-by-step poultry house setup, brooding temperature management for day-old chicks, and daily biosecurity checks.',
    sec1: 'Chicks cannot regulate their body temperature well during the first 21 days of life. Maintain **$32^\\circ\\text{C} - 35^\\circ\\text{C}$** in Week 1 using charcoal brooders or infrared lamps, reducing by $2.5^\\circ\\text{C}$ each week. Use dry **wood shavings** (8–10 cm deep)—never fine sawdust which causes crop impaction.',
    diagram: 'livestock-brooder-zones',
    tblHeaders: ['Chick Pattern', 'Diagnosis', 'Corrective Action'],
    tblRows: [
      ['Huddled directly under heat lamp', 'Too cold or wall draughts', 'Lower heat source & seal side curtains'],
      ['Pressed at outer guard panting', 'Excessive heat (> 38°C)', 'Raise lamp & improve upper ventilation'],
      ['Evenly spread, eating softly', 'Optimal comfort (32–35°C)', 'Maintain current temperature & litter'],
      ['Clustered on one side only', 'Cold wind from opposite wall', 'Block draught gap with tarpaulin']
    ],
    sec2: 'Place a disinfectant footbath (Virkon or Izal solution) at the pen doorway and wash bell drinkers daily before adding fresh cool water.',
    takeaways: [
      'Even chick dispersion across the brooding ring confirms proper heat and airflow.',
      'Dry wood shavings prevent ammonia buildup and footpad sores better than fine sawdust.'
    ],
    qs: [
      { q: 'What does it indicate when day-old chicks cluster tightly right beneath the brooder heater?', opts: ['Heat stress', 'Pen is too cold or draughty', 'Excess calcium in feed', 'Optimal brooding temperature'], ans: 1, exp: 'Chicks huddle under the lamp to conserve warmth when ambient temperature drops too low.' },
      { q: 'Why should poultry farmers avoid fine sawdust as deep-litter bedding for day-old chicks?', opts: ['It warms the pen too fast', 'Chicks mistake sawdust for feed and suffer crop impaction', 'It repels water completely', 'It prevents egg laying later'], ans: 1, exp: 'Day-old chicks easily peck and ingest fine sawdust, blocking their crop.' }
    ]
  },
  {
    w: 3,
    title: 'Chick Nutrition, Water Quality & Feeder Spacing',
    subs: ['Starter Crumbs Nutrient Balance', 'Clean Water-to-Feed Ratio', 'Avoiding Moldy & Spoilt Mash', 'Feeder & Drinker Height Adjustment'],
    sum: 'Feeding chicks balanced starter rations, ensuring clean drinking water, and adjusting trough heights as birds grow.',
    sec1: 'Day-old broilers require **22–24% crude protein** starter crumbs, while pullet chicks receive **18–20% crude protein** chick mash. Birds drink roughly **twice as much water by weight** as they eat in dry feed, so empty drinkers cut weight gain within hours.',
    tblHeaders: ['Age Stage', 'Feeder Height Rule', 'Daily Water Quality Check'],
    tblRows: [
      ['Week 1–2', 'Shallow chick trays on paper', 'Refill cool clean water 3 times daily'],
      ['Week 3–4', 'Raise hanging feeders to back height', 'Scrub algae biofilm inside bell drinkers'],
      ['Week 5+', 'Keep lip level with bird shoulders', 'Check borehole pH and shade overhead tanks']
    ],
    sec2: 'For 100 chicks, supply at least 3 chick drinker fountains and 3 linear trough feeders so timid chicks never get pushed away during morning feeding.',
    takeaways: [
      'Poultry normally consume about 2 parts water for every 1 part dry feed by weight.',
      'Raising hanging feeders to back height prevents feed spillage into the litter.'
    ],
    qs: [
      { q: 'Roughly how much water do growing chickens drink relative to dry feed intake?', opts: ['Half as much as feed', 'Equal to feed weight', 'About twice as much by weight', 'Ten times less than feed'], ans: 2, exp: 'Chickens consume approximately 2 kg of clean water per 1 kg of dry mash.' },
      { q: 'To prevent feed waste as chicks grow, where should hanging feeder rims align?', opts: ['Buried inside litter', 'Level with the birds’ backs/shoulders', '2 metres overhead', 'Outside the wire mesh'], ans: 1, exp: 'Aligning feeder rims with bird back height stops scratching and spillage.' }
    ]
  },
  {
    w: 4,
    title: 'Deep Litter Management & Ammonia Control',
    subs: ['Litter Depth & Turning Schedule', 'Preventing Wet Caked Litter', 'Ammonia Odour & Respiratory Health', 'Converting Spent Litter to Compost'],
    sum: 'Maintaining dry, friable poultry litter to suppress coccidiosis, protect bird lungs, and harvest nitrogen-rich garden manure.',
    sec1: 'Healthy deep litter feels dry and crumbly when squeezed in the hand. Leaky drinkers, poor roof overhangs, or overcrowding soak bedding and release sharp **ammonia ($\\text{NH}_3$) gas**, which irritates chick eyes and lungs while triggering *Coccidiosis* outbreaks.',
    tblHeaders: ['Litter Condition', 'Risk to Flock', 'Immediate Remedy'],
    tblRows: [
      ['Wet & caked around drinkers', 'Coccidiosis & footpad burns', 'Scoop wet cake out, add fresh dry shavings'],
      ['Strong ammonia smell', 'Blindness & CRD respiratory infection', 'Turn litter with fork & open side curtains'],
      ['Excessive dustiness', 'Sneezing & eye irritation', 'Lightly mist air only, verify drinker flow']
    ],
    sec2: 'After selling a batch of broilers, stack spent poultry litter in a covered compost heap for 6 weeks to kill pathogens before applying it to maize or ugwu beds.',
    takeaways: [
      'Wet caked litter encourages protozoan Coccidiosis and releases toxic ammonia.',
      'Composting spent litter heats up and eliminates weed seeds and pathogens before crop use.'
    ],
    qs: [
      { q: 'Which toxic gas builds up in poorly ventilated poultry houses with damp litter?', opts: ['Oxygen', 'Ammonia', 'Helium', 'Argon'], ans: 1, exp: 'Microbial breakdown of wet droppings releases irritating ammonia gas.' },
      { q: 'What is the correct response to a soaked patch of litter beneath a leaking bell drinker?', opts: ['Cover it with plastic sheets', 'Remove the wet cake, fix the leak, and replace with dry wood shavings', 'Turn off ventilation curtains', 'Stop feeding birds for 3 days'], ans: 1, exp: 'Removing caked litter stops parasite build-up and keeps the floor dry.' }
    ]
  },
  {
    w: 5,
    title: 'Noiler & Indigenous Dual-Purpose Poultry Systems',
    subs: ['Characteristics of Noiler Birds', 'Semi-Intensive Scavenging + Supplementation', 'Night Shelters Against Hawks & Civet Cats', 'Comparing Broilers vs Noilers'],
    sum: 'Raising hardy Nigerian dual-purpose birds (Noiler, Shika Brown, local fowl) in low-cost school and village setups.',
    sec1: 'Developed specifically for Nigerian smallholder households, the **Noiler** combines fast meat growth with hardy egg production (140–170 eggs/year) and strong resistance to Newcastle stress. Birds forage safe greens and insects in a fenced run by day and roost in predator-proof wire coops at night.',
    tblHeaders: ['Trait', 'Commercial Broiler', 'Noiler Dual-Purpose'],
    tblRows: [
      ['Market Weight Age', '6–8 weeks (2.0–2.4 kg)', '12–16 weeks (2.0–2.5 kg)'],
      ['Feed Tolerance', 'Requires dense high-CP mash', 'Accepts balanced mash + kitchen/forage greens'],
      ['Primary Output', 'Meat only', 'Tougher tasty meat + steady brown eggs']
    ],
    sec2: 'Always inspect night coops at dusk to count birds and padlock doors against snakes, hawks, and stray dogs.',
    takeaways: [
      'Noilers bridge the gap between fast-growing broilers and hardy scavenging local chickens.',
      'Predator-proof night coops reduce losses in semi-intensive poultry systems.'
    ],
    qs: [
      { q: 'Why do rural and school farms favour Noiler chickens under semi-intensive management?', opts: ['They cannot eat greens', 'They tolerate local forages while producing both meat and eggs', 'They never need water', 'They weigh 20 kg in 4 weeks'], ans: 1, exp: 'Noilers combine hardiness on supplemental greens with good meat and egg output.' },
      { q: 'When should semi-intensive poultry flocks be counted and locked securely indoors?', opts: ['Midnight', 'Dusk every evening', 'Noon', 'Once a month'], ans: 1, exp: 'Locking coops at dusk protects birds from nocturnal predators.' }
    ]
  },
  {
    w: 6,
    title: 'Backyard Rabbitry: Hutches, Breeds & Forage Feeding',
    subs: ['Rabbit Breeds (New Zealand White, Chinchilla, Dutch)', 'Elevated Wire-Mesh Hutch Design', 'Wilting Green Forages (Tridax, Sweet Potato Vines)', 'Short 31-Day Gestation'],
    sum: 'Managing clean wooden-and-wire rabbit hutches, safe forage feeding, and rapid kit production in backyard spaces.',
    sec1: 'Rabbits (*Oryctolagus cuniculus*) produce tender, low-fat white meat quietly without disturbing urban neighbours. A single doe kindles 5–8 kits after only **30–31 days of gestation**. House rabbits in shaded, elevated hutches ($75\\text{ cm}$ off the ground) with wire-mesh floors so droppings fall cleanly underneath.',
    tblHeaders: ['Breed', 'Coat Appearance', 'Key Advantage'],
    tblRows: [
      ['New Zealand White', 'Pure white fur, pink eyes', 'Fast meat growth & large litter size'],
      ['Chinchilla', 'Silvery grey ticked coat', 'Hardy tropical adaptability & dense fur'],
      ['Dutch', 'Black/white belted pattern', 'Gentle temperament for student handling']
    ],
    sec2: 'Harvest *Tridax procumbens* and pawpaw leaves in the afternoon, then **wilt them for 2–4 hours** before feeding so excess moisture does not cause deadly bloat.',
    takeaways: [
      'A rabbit doe has a short 30–31 day gestation period, enabling 4–5 litters yearly.',
      'Always wilt freshly cut succulent greens briefly before feeding to prevent rabbit bloat.'
    ],
    qs: [
      { q: 'How long is the normal gestation period of a domestic rabbit doe?', opts: ['14 days', '30–31 days', '90 days', '150 days'], ans: 1, exp: 'Rabbits kindle approximately 30–31 days after successful mating.' },
      { q: 'Why should fresh Tridax leaves be wilted briefly before feeding to rabbits?', opts: ['To remove all protein', 'To reduce excess water that can trigger fatal digestive bloat', 'To turn leaves black', 'To harden the rabbit teeth'], ans: 1, exp: 'Overly wet morning greens ferment rapidly in the rabbit caecum and cause bloat.' }
    ]
  },
  {
    w: 7,
    title: 'Snail Farming (Heliculture): Housing & Calcium Care',
    subs: ['West African Giant Snail Species', 'Wooden Hutch vs Trench Snailery', 'Ant-Proof Oil & Water Trenches', 'Feeding Fruits, Leaves & Eggshell Calcium'],
    sum: 'Setting up shaded, ant-protected snail pens using moist loamy soil and high-calcium diets for thick shells.',
    sec1: 'Giant African Land Snails (*Archachatina marginata* and *Achatina achatina*) thrive in cool, shaded pens kept damp—not waterlogged—around **75–85% humidity**. Build a shallow **water or spent-oil moat** around concrete trench walls to stop **soldier ants (*Dorylus*)** from invading overnight.',
    tblHeaders: ['Species', 'Egg Clutch Size', 'Shell Tip Shape'],
    tblRows: [
      ['Archachatina marginata', '5–12 large yellowish eggs', 'Blunt, rounded apex'],
      ['Achatina achatina', '100–300 tiny eggs', 'Pointed apex, tiger-striped shell'],
      ['Achatina fulica', '50–200 medium eggs', 'Slender conical brownish shell']
    ],
    sec2: 'Mix crushed boiled eggshells, agricultural limestone, or oyster-shell powder into soft moist loamy soil and feeding trays—without dietary calcium, snail shells turn thin and brittle. Never feed snails salty kitchen scraps!',
    takeaways: [
      'Water or spent-oil perimeter trenches protect snails from soldier ants.',
      'Salt is toxic to snails, whereas crushed eggshells or limestone build thick shells.'
    ],
    qs: [
      { q: 'Which ingredient must NEVER be included in kitchen scraps fed to snails?', opts: ['Pawpaw peel', 'Table salt', 'Cocoyam leaves', 'Ripe banana'], ans: 1, exp: 'Salt dehydrates snails rapidly and is fatal.' },
      { q: 'Why do Nigerian snail farmers construct water or oil moats around concrete snailery pens?', opts: ['For snails to swim daily', 'To block soldier ants and crawling predators', 'To increase sunlight heat', 'To fertilize snail shells'], ans: 1, exp: 'Soldier ants kill snails overnight unless blocked by perimeter moats.' }
    ]
  },
  {
    w: 8,
    title: 'Small Ruminant Housing: West African Dwarf Goats & Sheep',
    subs: ['Zero-Grazing vs Tethering', 'Slatted Raised Floors for Foot-Rot Control', 'Preventing Crop Destruction', 'Safe Salt Licks & Clean Water'],
    sum: 'Designing dry, elevated goat and sheep pens that prevent foot rot, pneumonia, and neighbourhood crop disputes.',
    sec1: 'West African Dwarf (WAD) goats and sheep suffer **foot rot** and **pneumonia** when forced to sleep on cold, muddy concrete during Nigeria’s rainy season. Construct **slatted wooden floors raised 60–90 cm** above ground with roof overhangs so urine and pellets drop safely underneath.',
    tblHeaders: ['Management System', 'How It Operates', 'Best Use Case'],
    tblRows: [
      ['Intensive (Zero-Grazing)', 'Cut-and-carry browse inside fenced pens', 'Urban/school farms near neighbour gardens'],
      ['Semi-Intensive', 'Morning grazing + evening concentrate & shelter', 'Peri-urban farms with fenced paddocks'],
      ['Free-Range (Extensive)', 'Animals roam freely scavenging', 'High accident, theft & disease risk (discouraged)']
    ],
    sec2: 'Hang mineral salt-lick blocks inside pens and chop browse like *Gliricidia sepium* and cassava peels (sun-dried to remove cyanide) in elevated feed racks off the floor.',
    takeaways: [
      'Raised slatted floors keep goat hooves dry and prevent foot rot during wet months.',
      'Cassava peels must be sun-dried before feeding to eliminate toxic hydrogen cyanide.'
    ],
    qs: [
      { q: 'Why are slatted wooden floors raised above ground recommended in WAD goat houses?', opts: ['To let goats jump higher', 'To drain urine and faeces and prevent damp foot rot', 'To attract mosquitoes', 'To replace drinking troughs'], ans: 1, exp: 'Dry elevated floors prevent moisture-borne foot rot and chilled pneumonia.' },
      { q: 'How should fresh cassava peels be treated before feeding them to goats or sheep?', opts: ['Soaked in diesel', 'Sun-dried thoroughly to remove hydrocyanic acid', 'Mixed with cement', 'Frozen at -20°C'], ans: 1, exp: 'Sun-drying dissipates toxic cyanogenic glycosides safely.' }
    ]
  },
  {
    w: 9,
    title: 'Forage Harvesting, Browse Plants & Safe Storage',
    subs: ['Common Nigerian Browse Plants (Gliricidia, Leucaena)', 'Avoiding Roadside & Chemical-Sprayed Grasses', 'Sun-Curing Hay for Dry Harmattan Months', 'Clean Chopping & Hay Racks'],
    sum: 'Selecting nutritious local grasses and leguminous shrubs while avoiding herbicide-contaminated or toxic weeds.',
    sec1: 'Healthy goats, sheep, and rabbits thrive on combinations of tropical grasses (*Panicum maximum* / Guinea grass, *Pennisetum purpureum* / Elephant grass) and protein-rich browse legumes (*Gliricidia*, *Leucaena*, pigeon pea leaves). Never harvest grass directly beside busy highways or freshly sprayed herbicide plots.',
    tblHeaders: ['Forage Plant', 'Nutritional Role', 'Feeding Caution'],
    tblRows: [
      ['Guinea Grass (Panicum)', 'Bulk digestible fibre & energy', 'Cut young before woody flowering stalks'],
      ['Gliricidia / Leucaena', 'High leaf crude protein (20–25%)', 'Feed alongside grass; limit Leucaena to <30%'],
      ['Sweet Potato Vines', 'Palatable energy & vitamins', 'Keep clean off muddy soil']
    ],
    sec2: 'Tie surplus green grass harvested at the end of the rainy season into small bundles and dry under airy shade to make green **hay** for dry Harmattan months.',
    takeaways: [
      'Combining grasses with browse legumes balances fibre and plant protein.',
      'Avoid roadside forages polluted with exhaust fumes, plastic litter, or herbicides.'
    ],
    qs: [
      { q: 'Which forage combination best balances energy fibre and high leaf protein for goats?', opts: ['Dry sawdust and sand', 'Guinea grass paired with Gliricidia legume leaves', 'Raw cassava peels alone', 'Only maize husks'], ans: 1, exp: 'Grass supplies fibre while leguminous browse such as Gliricidia boosts protein.' },
      { q: 'Why should students avoid cutting grass immediately beside major expressways?', opts: ['It grows too fast', 'Heavy traffic dust, lead/fumes, and herbicide sprays contaminate leaves', 'Goats dislike green leaves', 'It turns into silage instantly'], ans: 1, exp: 'Roadside weeds accumulate pollutants and discarded plastics harmful to livestock.' }
    ]
  },
  {
    w: 10,
    title: 'Simple Farm Records: Stock, Feed & Mortality Logs',
    subs: ['Opening vs Closing Stock Inventory', 'Daily Feed Bag Usage Sheet', 'Mortality & Culling Register', 'Egg Collection Crate Tallies'],
    sum: 'Recording daily animal counts, feed sacks consumed, and egg crates harvested to detect theft or hidden illness early.',
    sec1: 'A livestock farm without written records operates blindly. Every afternoon, the farm prefect logs: **Opening Stock**, **Mortalities/Sales**, **Closing Stock**, **Feed Bags Issued**, and **Medication Given**. A sudden jump in daily water drop or 3 unexplained deaths signals disease before it wipes out the flock.',
    tblHeaders: ['Record Type', 'What It Tracks', 'Decision Benefit'],
    tblRows: [
      ['Stock & Mortality Book', 'Headcount added, sold, or dead daily', 'Spots early disease spikes or pilferage'],
      ['Feed Store Ledger', 'Bags received vs bags opened per pen', 'Calculates real feed cost per bird/goat'],
      ['Egg Production Sheet', 'Crates collected morning & afternoon', 'Identifies slumps from heat or expired feed']
    ],
    sec2: 'If 100 broilers consume 12 bags (25 kg each) over 6 weeks, total feed = $12 \\times 25 = 300\\text{ kg}$, averaging $3.0\\text{ kg}$ per bird.',
    takeaways: [
      'Closing Stock = Opening Stock + Additions - (Sales + Mortalities).',
      'Tracking daily feed and water intake flags illness 24–48 hours before heavy mortality.'
    ],
    qs: [
      { q: 'A pen starts the week with 120 broilers, sells 15, and loses 2 to heat stress. What is the closing stock?', opts: ['137 birds', '103 birds', '105 birds', '118 birds'], ans: 1, exp: '120 - 15 - 2 = 103 birds remaining.' },
      { q: 'How many kilograms of feed are in 12 standard Nigerian 25 kg poultry feed bags?', opts: ['150 kg', '250 kg', '300 kg', '350 kg'], ans: 2, exp: '12 bags × 25 kg/bag = 300 kg of feed.' }
    ]
  },
  {
    w: 11,
    title: 'Farm Biosecurity, Quarantine & Visitor Control',
    subs: ['Isolating Newly Bought Animals (14–21 Days)', 'Footbaths & Dedicated Pen Boots', 'Rodent & Wild Bird Screening', 'Safe Disposal of Dead Carcasses'],
    sum: 'Blocking infectious germs at the farm gate using footbaths, quarantine pens, and strict visitor hygiene.',
    sec1: '**Biosecurity** means all barriers that stop germs from entering or spreading across a farm. Never mix newly purchased market goats or chicks straight into healthy existing pens—isolate them in a separate **quarantine pen for 14–21 days** to watch for cough, nasal discharge, or diarrhoea.',
    tblHeaders: ['Biosecurity Barrier', 'Pathogen Blocked', 'Practical Rule'],
    tblRows: [
      ['Disinfectant Footbath', 'Bacteria/viruses on visitor shoes', 'Change footbath solution every 2–3 days'],
      ['14-Day Quarantine Pen', 'Hidden Newcastle, PPR, mange', 'Feed quarantine animals LAST each day'],
      ['1-cm Wire Mesh Screens', 'Wild weaver birds & rats', 'Keep feed stores sealed above pallets']
    ],
    sec2: 'Bury dead carcasses deeply with quicklime away from boreholes—never toss dead birds into bushes or community refuse dumps where stray dogs scatter infection.',
    takeaways: [
      'Always quarantine newly acquired livestock for at least 14–21 days before herd mixing.',
      'Caretakers must service healthy young pens before visiting sick or quarantined pens.'
    ],
    qs: [
      { q: 'Why should newly purchased goats be kept in a quarantine pen for 2–3 weeks before joining the main herd?', opts: ['To starve them first', 'To spot hidden infections before they spread to healthy stock', 'To change their coat colour', 'To save water'], ans: 1, exp: 'Incubating illnesses like PPR or mange show symptoms during quarantine isolation.' },
      { q: 'In what order should a farm worker attend pens each morning?', opts: ['Sick pen first, chicks last', 'Young/healthy chicks first, quarantine or sick pens strictly last', 'Random order', 'Visit neighbour farms first'], ans: 1, exp: 'Attending sick pens last prevents carrying germs on boots to vulnerable young stock.' }
    ]
  },
  {
    w: 12,
    title: 'Marketing Livestock Produce & JSS 1 Entrepreneurship Project',
    subs: ['Direct Sales vs Wholesale Off-Takers', 'Clean Packaging of Table Eggs & Snails', 'Calculating Simple Profit & Break-Even Price', 'Presenting a School Club Farm Plan'],
    sum: 'Pricing, hygienic presentation, and simple profit calculation for school poultry, rabbit, and snail enterprises.',
    sec1: 'Profitable livestock farming ends with smart marketing—not just production! Clean dirty eggs with a dry cloth (never soak eggs in water, which strips their protective bloom cuticle), sort into trays by size, and sell dressed birds chilled in clean food-grade bags.',
    tblHeaders: ['Financial Term', 'Formula', 'Sample JSS 1 Batch (50 Broilers)'],
    tblRows: [
      ['Total Revenue', 'Units Sold × Selling Price', '48 birds × ₦7,500 = ₦360,000'],
      ['Total Variable Cost', 'Chicks + Feed + Vaccines + Litter', '₦275,000 total input spend'],
      ['Gross Profit', 'Total Revenue - Total Cost', '₦360,000 - ₦275,000 = ₦85,000']
    ],
    sec2: 'Target festive demand peaks (Christmas, Easter, Eid-el-Kabir, Eid-el-Fitr) by stocking broilers 8 weeks earlier or fattening rams 12 weeks ahead.',
    takeaways: [
      'Wipe lightly soiled eggs dry rather than washing them, preserving natural shell protection.',
      'Timing stock cycles to festive peaks maximizes selling price and cash turnover.'
    ],
    qs: [
      { q: 'Why should farmers avoid washing table eggs in buckets of cold water before storage?', opts: ['Water dissolves calcium in 5 minutes', 'Washing removes the natural outer cuticle, letting bacteria enter shell pores', 'Eggs turn green', 'It doubles egg weight'], ans: 1, exp: 'Removing the protective bloom cuticle shortens egg shelf life.' },
      { q: 'A student batch spends ₦120,000 raising rabbits and sells them for ₦165,000. What is the gross profit?', opts: ['₦285,000', '₦45,000', '₦35,000', '₦120,000'], ans: 1, exp: 'Gross Profit = Revenue (₦165,000) - Cost (₦120,000) = ₦45,000.' }
    ]
  }
];

const JSS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Animal Nutrition: Energy, Protein & Nigerian Feedstuffs',
    subs: ['Energy Concentrates (Maize, Sorghum, Cassava)', 'Plant & Animal Proteins (Soybean, GNC, Fishmeal)', 'Agro-Industrial By-Products (PKC, Wheat Offal)', 'Maintenance vs Production Rations'],
    sum: 'Selecting affordable Nigerian energy and protein feed ingredients and distinguishing maintenance from production diets.',
    sec1: 'Feed accounts for **65–70%** of commercial livestock production cost. Carbohydrates and fats fuel body warmth and movement (**yellow maize**, sorghum, dried cassava chips), while amino acids from **toasted soybean meal**, **groundnut cake (GNC)**, and fishmeal build muscle meat and egg albumen.',
    tblHeaders: ['Ingredient', 'Nutrient Class', 'Typical Crude Protein'],
    tblRows: [
      ['Yellow Maize', 'Basal Energy Concentrate', '8.5% – 9.5% CP'],
      ['Toasted Soybean Meal (SBM)', 'High-Lysine Plant Protein', '44% – 46% CP'],
      ['Groundnut Cake (GNC)', 'Protein (watch aflatoxin)', '42% – 45% CP'],
      ['Wheat Offal / Rice Bran', 'Fibre + Moderate Energy', '13% – 15% CP']
    ],
    sec2: 'Raw soybeans contain trypsin inhibitors that block digestion; always **toast or extrude** soybeans before milling into poultry or pig rations.',
    takeaways: [
      'Soybean meal must be heat-treated (toasted) to destroy anti-nutritional trypsin inhibitors.',
      'Maize supplies energy and golden yolk pigments (xanthophylls) for laying hens.'
    ],
    qs: [
      { q: 'Why must raw soybeans be toasted before mixing into poultry mash?', opts: ['To add water', 'To deactivate trypsin-inhibitor anti-nutrients that block protein digestion', 'To remove calcium', 'To turn mash green'], ans: 1, exp: 'Heating deactivates trypsin inhibitors so chicks digest amino acids properly.' },
      { q: 'Which Nigerian feed ingredient is a rich source of energy and golden yolk carotenoids?', opts: ['Crushed oyster shell', 'Yellow maize', 'Bone meal', 'Common salt'], ans: 1, exp: 'Yellow maize provides digestible starch plus xanthophylls that colour egg yolks.' }
    ]
  },
  {
    w: 2,
    title: 'Minerals, Vitamins & Calcium Care for Layers',
    subs: ['Macro-Minerals (Calcium, Phosphorus, Sodium)', 'Crushed Oyster Shell & Bone Meal', 'Fat-Soluble vs Water-Soluble Vitamins', 'Recognizing Vitamin & Calcium Deficiencies'],
    sum: 'Preventing soft-shelled eggs, leg weakness, and nutritional deficiencies using mineral premixes and calcium grit.',
    sec1: 'Every hen needs about **4 grams of calcium** daily to form a strong eggshell. Layer mash normally contains **3.5–3.8% calcium** supplied through limestone flour, bone meal, and crushed oyster shell. Insufficient calcium causes thin, crack-prone eggs and **cage-layer fatigue**.',
    tblHeaders: ['Nutrient', 'Key Nigerian Source', 'Deficiency Symptom'],
    tblRows: [
      ['Calcium & Phosphorus', 'Oyster shell, bone meal, DCP', 'Soft/shell-less eggs, rickets, bowed legs'],
      ['Vitamin E + Selenium', 'Commercial premix, green forage', 'Crazy chick disease (encephalomalacia)'],
      ['Vitamin B2 (Riboflavin)', 'Brewers’ yeast, green leaves', 'Curled-toe paralysis in chicks']
    ],
    sec2: 'Store vitamin-mineral premix sacks off the floor in cool shaded storerooms—direct sunlight and damp heat rapidly destroy Vitamins A and C.',
    takeaways: [
      'Oyster shell and limestone provide concentrated calcium vital for hard eggshells.',
      'Curled-toe paralysis in growing chicks is a classic sign of Vitamin B2 deficiency.'
    ],
    qs: [
      { q: 'Sudden curled-toe paralysis in 3-week-old chicks is typically caused by a deficiency of:', opts: ['Riboflavin (Vitamin B2)', 'Common salt', 'Crude fibre', 'Nitrogen gas'], ans: 0, exp: 'Vitamin B2 (Riboflavin) deficiency leads to curled-toe paralysis.' },
      { q: 'Which feed additive is best for strengthening brittle eggshells in laying hens?', opts: ['Fine sawdust', 'Crushed oyster shell / limestone grit', 'Extra charcoal', 'Raw cassava starch'], ans: 1, exp: 'Crushed oyster shell supplies slowly released calcium during night-time shell calcification.' }
    ]
  },
  {
    w: 3,
    title: 'Rearing Layer Pullets: Lighting & Point-of-Lay Transition',
    subs: ['Chick (0–8 Wks), Grower (9–18 Wks) & Layer Phases', 'Step-Up Daylength to Stimulate Laying', 'Debeaking / Beak Trimming Safety', 'Detecting Early Laying Indicators'],
    sum: 'Guiding pullets smoothly from grower mash to first egg drop at 18–20 weeks without premature prolapse.',
    sec1: 'Commercial brown-egg layers (e.g., Isa Brown, Lohmann Brown) transition from **Grower Mash (14–15% CP)** to **Pre-Lay / Layer Mash (16–17% CP)** when the flock reaches **5% egg production** around 18–20 weeks. Gradually increase light exposure up to **16 hours/day**, but never decrease daylength once laying begins.',
    tblHeaders: ['Flock Phase', 'Age Range', 'Target Crude Protein'],
    tblRows: [
      ['Chick Starter Mash', '0 – 8 Weeks', '19% – 20% CP'],
      ['Pullet Grower Mash', '9 – 17 Weeks', '14% – 15% CP'],
      ['Commercial Layer Mash', '18+ Weeks (5% Lay)', '16.5% – 17.5% CP + 3.6% Ca']
    ],
    sec2: 'Inspect vents and pelvic bones: an actively laying hen shows a moist wide vent, bright red waxy comb, and space for **3 fingers between her pubic bones**.',
    takeaways: [
      'Never reduce daily light duration once pullets begin laying eggs.',
      'Switch from Grower to Layer Mash right around 5% flock egg production.'
    ],
    qs: [
      { q: 'At roughly what stage should farmers switch pullets from Grower Mash to high-calcium Layer Mash?', opts: ['Day 1', 'Around 18–20 weeks / 5% flock lay', 'At 50 weeks only', 'Immediately after hatching'], ans: 1, exp: 'Switching around 5% lay builds medullary bone calcium without overloading young grower kidneys.' },
      { q: 'Which physical trait identifies an actively laying hen during culling checks?', opts: ['Dry pale shrunken comb', 'Bright red waxy comb and 3-finger spacing between pubic bones', 'Yellow scaly legs only', 'Closed stiff beak'], ans: 1, exp: 'Wide pliable pubic bones and a red waxy comb confirm active egg production.' }
    ]
  },
  {
    w: 4,
    title: 'Broiler 6-Week Growth Management & Heat Stress Prevention',
    subs: ['Starter vs Finisher Feed Transition', 'Floor Space Stocking Density', 'Heat Stress Panting & Cooling Tips', 'Measuring Weekly Sample Weights'],
    sum: 'Maximizing broiler weight gain in 6–8 weeks while preventing hot-afternoon mortality across tropical Nigeria.',
    sec1: 'Modern fast-growing broilers reach **2.0–2.4 kg** in **6–7 weeks** when stocked at **8–10 birds per square metre** in well-ventilated open-sided tropical houses. During hot March/April afternoons ($>35^\\circ\\text{C}$), withdraw dry feed during peak heat (12:00–3:30 pm), supply cool water with **Vitamin C anti-stress**, and keep roofs high or insulated.',
    tblHeaders: ['Growth Week', 'Target Avg Weight', 'Feed Form'],
    tblRows: [
      ['Week 1', '160 – 185 g', 'Broiler Starter Crumbs'],
      ['Week 3', '850 – 950 g', 'Broiler Starter Crumbs'],
      ['Week 5', '1,700 – 1,900 g', 'Broiler Finisher Pellets'],
      ['Week 6–7', '2,100 – 2,500 g', 'Broiler Finisher Pellets']
    ],
    sec2: 'Weigh a random sample of 10 birds every Sunday morning before heavy feeding to verify your flock matches standard target weights.',
    takeaways: [
      'Overcrowding beyond 10 broilers/m² drives heat stress, wet litter, and stunted growth.',
      'Feeding Vitamin C electrolytes and fasting during peak afternoon heat lowers heat-stroke deaths.'
    ],
    qs: [
      { q: 'What is a safe maximum floor stocking density for finishing broilers in tropical open-sided deep litter pens?', opts: ['35 birds per m²', '8–10 birds per m²', '1 bird per 10 m²', '50 birds per m²'], ans: 1, exp: '8–10 broilers per m² provides airflow and feeder access without heat overload.' },
      { q: 'Why do poultry attendants temporarily raise feeders during extreme midday heatwaves?', opts: ['Birds sleep better standing', 'Digesting dry feed raises metabolic body heat, worsening heat stroke', 'It doubles egg size', 'To save electricity'], ans: 1, exp: 'Thermogenesis from digestion spikes fatal heat stress during hot afternoons.' }
    ]
  },
  {
    w: 5,
    title: 'Grasscutter (Thryonomys swinderianus) Domestication',
    subs: ['Biology & Clean Vegetarian Diet', 'Two-Tier Concrete Cage Design', 'Handling Without Losing Tail Skin', 'Breeding Colony Ratio (1 Male : 4 Females)'],
    sum: 'Raising captive Nigerian grasscutters sustainably to curb bushfire hunting and generate steady protein revenue.',
    sec1: 'The **grasscutter** (*cutting grass* / *Thryonomys swinderianus*) is a prized Nigerian rodent delicacy whose meat fetches premium prices. Captive colonies breed cleanly in **two-compartment concrete or metal cages** using a **1 male : 4 female** ratio on a diet of elephant grass stalks, sugar cane peels, maize cobs, and kitchen greens.',
    tblHeaders: ['Biology Fact', 'Standard Value', 'Handling Rule'],
    tblRows: [
      ['Gestation Period', '145 – 155 days (~5 months)', 'Separate aggressive males near birth'],
      ['Litter Size', '2 – 6 precocial pups (eyes open!)', 'Pups walk within hours of birth'],
      ['Safe Restraint', 'Hold firmly by base of tail OR leather glove', 'Never pull hair/tip of tail (autotomy)']
    ],
    sec2: 'Domesticated grasscutter farming protects Nigerian savannahs by eliminating bush burning by illegal poachers.',
    takeaways: [
      'Grasscutters are strict herbivores fed fibrous elephant grass stems and sugarcane.',
      'Breeding colonies operate effectively at 1 mature buck to 4 does.'
    ],
    qs: [
      { q: 'Approximately how long is the gestation period of a grasscutter doe?', opts: ['21 days', '30 days', '150 days (about 5 months)', '365 days'], ans: 2, exp: 'Grasscutters carry pregnancies for roughly 145–155 days and deliver fully furred pups.' },
      { q: 'What dietary staple keeps grasscutter teeth trimmed and digestive tracts healthy?', opts: ['Fibrous elephant grass stems & sugarcane stalks', 'Cooked beef bones', 'Salty biscuits', 'Powdered milk only'], ans: 0, exp: 'Coarse grass stems wear down continuously growing incisors naturally.' }
    ]
  },
  {
    w: 6,
    title: 'Creep Feeding & Weaning Young Kids, Lambs & Piglets',
    subs: ['Importance of First-Milk Colostrum', 'Creep Area Design (Small Entry Gap)', 'Weaning Ages Across Species', 'Preventing Weaning Scours'],
    sum: 'Supporting newborn kids, lambs, and piglets with colostrum, protected creep feeders, and stress-free weaning.',
    sec1: 'Newborn mammals must suckle warm **colostrum** within the first **2–6 hours** after birth to absorb maternal antibodies and laxative energy. From Week 2 onward, build a **creep area** with narrow bars that only babies can slip through to eat palatable, high-protein starter pellets undisturbed by mothers.',
    tblHeaders: ['Species', 'Colostrum Window', 'Typical Weaning Age'],
    tblRows: [
      ['Piglets', 'Within 1–3 hours of birth', '4 – 6 weeks (or 8 weeks backyard)'],
      ['Goat Kids & Lambs', 'Within 2–6 hours of birth', '10 – 12 weeks'],
      ['Dairy Calves', 'Within 2–4 hours (2 litres)', '8 – 12 weeks']
    ],
    sec2: 'At weaning, move the **mother** out to another pen rather than relocating the young ones—keeping babies in familiar housing cuts weaning stress and diarrhoea (*scours*).',
    takeaways: [
      'Colostrum supplies vital maternal antibodies during the first hours of life.',
      'Creep pens let young stock eat concentrated starter feed undisturbed by adults.'
    ],
    qs: [
      { q: 'Why must a newborn kid or piglet consume colostrum within its first few hours?', opts: ['To change coat pattern', 'To absorb maternal antibodies that protect against early infections', 'To stop breathing', 'To avoid growing teeth'], ans: 1, exp: 'Intestinal antibody absorption drops sharply after the first 6–24 hours.' },
      { q: 'What is the main function of a creep feeder in goat or pig production?', opts: ['To keep adult females out while young animals access starter feed', 'To weigh adult rams', 'To spray insecticide', 'To store dry hay outdoors'], ans: 0, exp: 'Creep partitions protect small offspring while giving them nutrient-dense feed.' }
    ]
  },
  {
    w: 7,
    title: 'Early Detection of Sick Animals & Thermometer Checks',
    subs: ['Signs of Health vs Illness', 'Normal Body Temperatures (Chicken, Goat, Cattle)', 'Isolating Lethargic or Diarrhoeic Stock', 'Calling a Qualified Veterinarian'],
    sum: 'Daily visual and physical health inspection to catch fever, dehydration, and early outbreaks before herd spread.',
    sec1: 'Healthy animals have bright eyes, smooth coats/feathers, steady appetite, and normal dung pellets. Check sick animals immediately for **drooping wings, ruffled feathers, sunken eyes, bloody/watery faeces, coughing, or isolation from the flock**. Record rectal temperature in ruminants using a digital thermometer.',
    tblHeaders: ['Species', 'Normal Rectal Temp', 'Warning Threshold'],
    tblRows: [
      ['Cattle', '38.0°C – 39.2°C', 'Above 39.8°C signals fever/infection'],
      ['Goats & Sheep', '38.5°C – 40.0°C', 'Below 37.5°C indicates chilling/shock'],
      ['Domestic Chicken', '40.5°C – 41.7°C', 'Comb cyanosis / laboured gasping']
    ],
    sec2: 'Whenever illness appears, isolate affected stock immediately into the sick bay and consult a registered veterinary doctor or paravet instead of guessing random human antibiotics.',
    takeaways: [
      'Isolation from the group, ruffled feathers, and altered droppings are early illness alerts.',
      'Misusing random human antibiotics creates dangerous antimicrobial resistance in farm food.'
    ],
    qs: [
      { q: 'Which behaviour during a morning pen check is a primary early warning sign of illness?', opts: ['Alert posture at the feeder', 'Standing isolated in a corner with ruffled feathers or drooping head', 'Dust bathing in dry shavings', 'Drinking cool water'], ans: 1, exp: 'Self-isolation and ruffled plumage typically precede severe visible outbreaks.' },
      { q: 'Why should farmers consult a vet instead of dosing livestock with unprescribed antibiotics?', opts: ['Vets double feed prices', 'Wrong drug selection wastes money and breeds antibiotic-resistant bacteria', 'Antibiotics dissolve metal cages', 'All livestock diseases are viral'], ans: 1, exp: 'Targeted veterinary diagnosis ensures correct treatment and safe meat/egg withdrawal periods.' }
    ]
  },
  {
    w: 8,
    title: 'Internal Parasites: Roundworms, Tapeworms & Liver Flukes',
    subs: ['Lifecycle of Gut Worms & Flukes', 'Bottle-Jaw & Anaemia Signs', 'Strategic Deworming (Before & After Rains)', 'Avoiding Snail-Infested Marsh Grazing'],
    sum: 'Controlling endoparasites (Ascaris, Haemonchus, Fasciola liver fluke) that steal nutrients and stunt livestock weight.',
    sec1: '**Endoparasites** live inside the digestive tract, bile ducts, or lungs. The blood-sucking stomach worm *Haemonchus contortus* causes severe **pale eyelids (anaemia)** and watery swelling under the jaw (**bottle jaw**) in Nigerian goats and sheep. Meanwhile, **liver fluke (*Fasciola gigantica*)** uses freshwater mud snails as intermediate hosts.',
    tblHeaders: ['Endoparasite', 'Target Organ', 'Control Measure'],
    tblRows: [
      ['Haemonchus (Barber-pole worm)', 'Ruminant Abomasum', 'Rotate pastures & deworm with Albendazole/Ivermectin'],
      ['Fasciola gigantica (Liver Fluke)', 'Cattle & Sheep Liver', 'Fence off swampy snail ponds & dose Triclabendazole'],
      ['Ascaridia galli (Roundworm)', 'Poultry Small Intestine', 'Quarterly piperazine deworming & dry litter']
    ],
    sec2: 'Drench goats and sheep twice yearly—once at the **start of the rainy season** and again at the **end of the rains**—to break pasture re-infection cycles.',
    takeaways: [
      'Pale inner eyelids and "bottle jaw" swelling signal heavy blood-sucking worm loads.',
      'Avoiding marshy snail habitats cuts liver fluke infections in cattle and sheep.'
    ],
    qs: [
      { q: 'Soft fluid swelling beneath a goat’s jaw combined with pale inner eyelids suggests:', opts: ['Excess calcium intake', 'Severe Haemonchus worm infestation and anaemia', 'Ideal growth rate', 'Normal pregnancy'], ans: 1, exp: 'Bottle jaw occurs when heavy blood-sucking gut worms deplete blood proteins.' },
      { q: 'Which intermediate host transmits Liver Fluke (Fasciola) to grazing cattle near streams?', opts: ['Honeybees', 'Freshwater mud snails', 'Earthworms', 'Ladybirds'], ans: 1, exp: 'Fasciola larvae develop inside amphibious freshwater snails before encysting on wet grass.' }
    ]
  },
  {
    w: 9,
    title: 'External Parasites: Ticks, Lice, Mites & Mange Control',
    subs: ['Blood Loss & Tick-Borne Diseases', 'Scaly-Leg Mite & Red Poultry Mite', 'Safe Knapsack Spraying & Dipping', 'Pour-On Acaricides & Pen Crack Sealing'],
    sum: 'Protecting farm animals from biting ticks, blood-sucking poultry mites, and hair-stripping mange.',
    sec1: '**Ectoparasites** attack skin, ears, and feathers. Ticks (*Amblyomma*, *Boophilus*) transmit lethal **Heartwater** and **Babesiosis** in cattle and goats while tearing hides and reducing leather value. Inside poultry houses, nocturnal **red mites** hide inside wooden perch cracks by day and suck sleeping hens’ blood at night.',
    tblHeaders: ['Pest', 'Affected Host', 'Practical Eradication'],
    tblRows: [
      ['Cattle/Goat Ticks', 'Ruminants (ears, udder, tail)', 'Acaricide spray race or pour-on every 2–4 weeks'],
      ['Sarcoptic Mange Mite', 'Goats, Rabbits, Pigs (crusty ears)', 'Subcutaneous Ivermectin injection + pen wash'],
      ['Chicken Lice & Red Mites', 'Poultry feathers & perch cracks', 'Dust perches/nests with permethrin powder; use metal perches']
    ],
    sec2: 'Never apply concentrated cattle acaricide dips straight onto young chicks or rabbits—always read dilution millilitres carefully with a measuring cylinder.',
    takeaways: [
      'Ticks damage hides and transmit deadly Heartwater and Babesiosis blood parasites.',
      'Replacing cracked wood perches with smooth metal perches eliminates daytime red-mite hiding spots.'
    ],
    qs: [
      { q: 'Which livestock disease is transmitted by ticks and damages both cattle health and skin quality?', opts: ['Heartwater / Babesiosis', 'Newcastle Disease', 'Gumboro', 'Rickets'], ans: 0, exp: 'Ticks vector blood and rickettsial parasites such as Babesia and Ehrlichia (Heartwater).' },
      { q: 'Why are smooth galvanized metal perches preferred over rough cracked timber in layer pens?', opts: ['Birds lay square eggs', 'Metal leaves no cracks for nocturnal red mites to hide by day', 'Metal heats to 80°C', 'Wood kills chicks instantly'], ans: 1, exp: 'Red poultry mites hide inside wood crevices during daylight and emerge at night.' }
    ]
  },
  {
    w: 10,
    title: 'Pen Sanitation, All-In All-Out Resting & Disinfection',
    subs: ['Dry Sweeping Before Wet Washing', 'Detergent Scrub vs Chemical Disinfectant', '2-Week Pen Rest (Downtime)', 'Safe Storage of Farm Chemicals'],
    sum: 'Follow-up turnaround cleaning protocol between livestock batches to break persistent disease cycles.',
    sec1: 'Disinfectants fail if poured straight onto manure—organic dirt neutralizes chemicals! Always follow the 4-step turnaround sequence: **(1) Remove litter/cobwebs**, **(2) Scrub walls and floors with detergent water**, **(3) Apply broad-spectrum disinfectant**, and **(4) Rest the empty dry pen for 10–14 days** before restocking.',
    tblHeaders: ['Turnaround Step', 'Action Taken', 'Why Order Matters'],
    tblRows: [
      ['1. Dry Clean', 'Bag manure, sweep dust & cobwebs', 'Removes 85% of surface microbes mechanically'],
      ['2. Soap Scrub', 'Pressure-wash with detergent, rinse', 'Strips greasy biofilm hiding viruses'],
      ['3. Disinfect & Rest', 'Spray Virkon/formalin, leave dry 14 days', 'Breaks persistent viral/coccidial cycles']
    ],
    sec2: 'Practice **All-In, All-Out** management—never house newly arrived day-old chicks inside the same airspace as older 6-week growers.',
    takeaways: [
      'Clean away manure and scrub with detergent BEFORE applying chemical disinfectants.',
      'All-In, All-Out pen resting (10–14 days) stops older flocks from infecting incoming chicks.'
    ],
    qs: [
      { q: 'Why must poultry attendants scrub away organic manure and grease before spraying disinfectants?', opts: ['Soap smells nice only', 'Organic dirt inactivates disinfectants and shields microbes underneath', 'Manure explodes when wet', 'Disinfectants evaporate faster on concrete'], ans: 1, exp: 'Clean surfaces allow disinfectants to contact pathogens directly.' },
      { q: 'What does "All-In, All-Out" management mean on a commercial livestock farm?', opts: ['Mixing babies and adults in one cage', 'Stocking and clearing an entire pen together, followed by cleaning and resting', 'Leaving gates permanently open', 'Selling only half the herd yearly'], ans: 1, exp: 'Single-age batching breaks cross-generation disease transmission.' }
    ]
  },
  {
    w: 11,
    title: 'Practical Feed Costing & Ration Mixing Calculations',
    subs: ['Calculating Cost per Kilogram of Ration', 'Comparing Commercial Bags vs Home Milling', 'Preventing Mixing Errors & Stratification', 'Moisture Checks for Stored Grains'],
    sum: 'Hands-on arithmetic for costing locally formulated rations and weighing batch ingredients accurately.',
    sec1: 'Before mixing your own 100 kg poultry ration, calculate exact ingredient weights and total naira cost per bag to confirm real savings over commercial feed. Weigh trace micro-ingredients (salt, premix, lysine, methionine) first and pre-blend them in 5 kg of maize before tumbling into the full batch.',
    tblHeaders: ['Sample Grower Mix (100 kg)', 'Quantity (kg)', 'Sample Cost (₦)'],
    tblRows: [
      ['Crushed Maize (₦550/kg)', '52 kg', '₦28,600'],
      ['Soybean Meal + GNC (₦700/kg)', '22 kg', '₦15,400'],
      ['Wheat Offal + Bone Meal + Premix', '26 kg', '₦10,000'],
      ['Total 100 kg (4 × 25 kg Bags)', '100 kg', '₦54,000 (₦13,500/bag)']
    ],
    sec2: 'Never grind damp maize ($>13\\%$ moisture)—fungal moulds multiply rapidly inside warm feed sacks and produce liver-damaging **aflatoxins**.',
    takeaways: [
      'Pre-blending tiny vitamin/salt quantities prevents uneven distribution across feed batches.',
      'Storing grains below 13% moisture prevents toxic mould and aflatoxin contamination.'
    ],
    qs: [
      { q: 'If 100 kg of mixed grower mash costs ₦54,000, what is the cost of one 25 kg bag?', opts: ['₦10,800', '₦13,500', '₦18,000', '₦27,000'], ans: 1, exp: '100 kg ÷ 25 kg = 4 bags; ₦54,000 ÷ 4 = ₦13,500 per 25 kg bag.' },
      { q: 'Why are micro-ingredients like salt and vitamin premix pre-mixed into 5 kg of maize before adding to a 100 kg batch?', opts: ['To reduce protein level', 'To guarantee uniform mixing throughout every scoop of feed', 'To change colour to red', 'To avoid grinding maize'], ans: 1, exp: 'Pre-blending distributes gram-level additives evenly so no bird gets overdosed or starved.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 2 Agribusiness Pitch & Enterprise Review',
    subs: ['Selecting Viable School & Family Enterprises', 'Startup Capital & Working Capital Needs', 'Customer Quality Guarantees', '2nd Term Synthesis & Assessment'],
    sum: 'Bringing JSS 2 livestock nutrition, health, housing, and costing skills together into an actionable agribusiness plan.',
    sec1: 'A successful student agribusiness plan answers five questions: **What are we producing?**, **Who will buy it?**, **How much startup & feed cash is needed?**, **What biosecurity calendar protects it?**, and **What net profit remains after all costs?** Start small—such as 30 Noilers or 4 breeding does—master record-keeping, then scale from retained earnings.',
    tblHeaders: ['Enterprise Option', 'Turnaround Time', 'Best Market Outlet'],
    tblRows: [
      ['30 Broilers (Easter Cycle)', '7 Weeks', 'School staff, estates, eateries'],
      ['6 Breeding Rabbit Does', 'Ongoing (31d cycle)', 'Roasted suya joints & households'],
      ['50 Giant Snails Box Pen', '6–9 Months', 'Hotels, supermarkets & export buyers']
    ],
    sec2: 'Present a one-page JSS 2 cash-flow budget comparing initial cage construction (fixed cost) against recurring feed and medication outlays (variable cost).',
    takeaways: [
      'Distinguish one-time fixed costs (cages) from recurring variable costs (feed, chicks, drugs).',
      'Reinvesting early batch profits safely scales livestock enterprises without crushing debt.'
    ],
    qs: [
      { q: 'Which expense is classified as a VARIABLE cost in poultry farming?', opts: ['Concrete pen foundation', 'Weekly feed bags and vaccines', 'Land purchase', 'Permanent borehole drilling'], ans: 1, exp: 'Variable costs such as feed and chicks scale directly with herd size.' },
      { q: 'What is the safest strategy for a first-time student livestock entrepreneur?', opts: ['Borrow huge capital for 5,000 birds immediately', 'Start with a manageable pilot batch, keep accurate records, and scale with profit', 'Skip vaccination to save money', 'Sell birds on credit without receipts'], ans: 1, exp: 'Small pilot batches teach operational discipline before expanding capital risk.' }
    ]
  }
];

const JSS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Viral & Protozoan Poultry Diseases & Vaccination Schedules',
    subs: ['Newcastle Disease & Gumboro (IBD)', 'Coccidiosis & Fowl Pox Management', 'Cold-Chain Vaccine Mixing', 'Nigerian Standard Vaccination Calendar'],
    sum: 'Diagnosing Newcastle, Gumboro, and Coccidiosis early and executing cold-chain vaccination schedules for BECE mastery.',
    sec1: 'Viral infections cannot be cured with antibiotics—preventive **vaccination** is your sole shield. **Newcastle Disease** causes twisted necks (*torticollis*), greenish diarrhoea, and acute deaths; **Gumboro (IBD)** strikes 2–6 week chicks’ immune bursa; **Coccidiosis (*Eimeria*)** thrives in damp litter, causing **bloody droppings**.',
    tblHeaders: ['Age', 'Vaccine / Prophylaxis', 'Route of Administration'],
    tblRows: [
      ['Day 1–3', 'Hitchner B1 (Newcastle) + Marek’s (Hatchery)', 'Intra-ocular eye drop / spray'],
      ['Day 7 & Day 21', 'Gumboro (IBD) Live Vaccine', 'Cool chlorine-free drinking water'],
      ['Day 14 & Day 28', 'Newcastle Lasota Booster', 'Clean drinking water (skimmed milk stabilizer)']
    ],
    sec2: 'Mix live vaccines in **clean borehole water free of chlorine or disinfectant** plus a pinch of skimmed milk powder; deprive birds of water for 2 hours beforehand so every bird drinks within 90 minutes.',
    takeaways: [
      'Twisted neck (torticollis) and greenish droppings strongly point to Newcastle Disease.',
      'Chlorine and hot sunlight kill live viral vaccines before birds swallow them.'
    ],
    qs: [
      { q: 'Bloody droppings and huddled chicks standing on wet poultry litter indicate an outbreak of:', opts: ['Coccidiosis', 'Scurvy', 'Mange', 'Foot rot'], ans: 0, exp: 'Protozoan Eimeria coccidia damage the gut lining on damp litter, producing bloody faeces.' },
      { q: 'Why must tap water containing chlorine never be used directly to mix live Lasota vaccine?', opts: ['It freezes the drinker', 'Chlorine inactivates the live vaccine virus before birds gain immunity', 'Birds dislike clear water', 'It causes immediate egg laying'], ans: 1, exp: 'Residual chlorine kills attenuated live vaccine strains; skimmed milk neutralizes trace chlorine.' }
    ]
  },
  {
    w: 2,
    title: 'Feed Conversion Ratio (FCR) & Farm Profit Analysis',
    subs: ['Calculating FCR Step-by-Step', 'Factors Worsening FCR (Spillage, Worms)', 'Gross Margin vs Net Farm Profit', 'Break-Even Selling Price Formula'],
    sum: 'Quantitative agribusiness math measuring feed efficiency (FCR) and break-even pricing for JSS 3 students.',
    sec1: '**Feed Conversion Ratio (FCR)** measures how many kilograms of dry feed produce 1 kilogram of live animal weight gain. Lower FCR means higher profit! Commercial broilers target **$1.70 - 1.90$**, while slow-growing local birds may exceed $3.5$.',
    tblHeaders: ['Metric', 'Formula', 'Target Benchmark'],
    tblRows: [
      ['Feed Conversion Ratio (FCR)', 'Total Feed Consumed (kg) ÷ Total Weight Gain (kg)', 'Broilers: 1.7 – 1.9 | Rabbits: 3.0 – 3.5'],
      ['Mortality Rate (%)', '(Dead Birds ÷ Starting Birds) × 100', 'Keep under 3% in healthy batches'],
      ['Break-Even Price', 'Total Batch Cost ÷ Surviving Birds Sold', 'Selling price must exceed break-even']
    ],
    sec2: 'Worked Example: 100 broilers consume $360\\text{ kg}$ of feed and gain $200\\text{ kg}$ total live weight. $\\text{FCR} = \\frac{360}{200} = 1.80$. If feed spillage wastes $40\\text{ kg}$, apparent FCR worsens to $\\frac{400}{200} = 2.00$, cutting profit!',
    takeaways: [
      'A lower FCR value means animals convert feed into meat more efficiently.',
      'Wasted feed on the floor and gut worms artificially inflate FCR and shrink farm profit.'
    ],
    qs: [
      { q: 'If 50 broilers eat 180 kg of feed to gain 100 kg total live weight, what is the FCR?', opts: ['0.55', '1.80', '2.80', '80.0'], ans: 1, exp: 'FCR = 180 kg ÷ 100 kg = 1.80.' },
      { q: 'Which event will worsen (increase) a poultry flock’s Feed Conversion Ratio?', opts: ['Fixing leaking feeders', 'Untreated roundworm infestation and feed spillage in litter', 'Keeping clean cool water available', 'Timely vaccination'], ans: 1, exp: 'Worms steal digested nutrients while spilt feed raises feed input without meat gain.' }
    ]
  },
  {
    w: 3,
    title: 'Small Ruminant Diseases: PPR, Bloat & Foot Rot',
    subs: ['Peste des Petits Ruminants (PPR / Kata)', 'Frothy Bloat from Lush Wet Legumes', 'Foot Rot Trimming & Copper Sulphate', 'Biannual Goat & Sheep Deworming'],
    sum: 'Recognizing and preventing major Nigerian goat and sheep emergencies including PPR viral plague and pasture bloat.',
    sec1: '**PPR (Peste des Petits Ruminants)**—locally called *kata*—is the deadliest viral killer of goats and sheep in West Africa, causing high fever, crusty eye/nose discharge, mouth sores, and severe watery diarrhoea. Prevent it completely through annual **PPR vaccination**.',
    tblHeaders: ['Condition', 'Cause', 'Emergency Action'],
    tblRows: [
      ['PPR (Kata)', 'Morbillivirus spread by contact', 'Isolate sick goats & vaccinate healthy herd annually'],
      ['Frothy Pasture Bloat', 'Rapid gas foam in rumen from wet legumes', 'Drench anti-bloat oil; severe cases need vet trocar'],
      ['Foot Rot', 'Bacteria invading wet muddy hooves', 'Trim dead horn & walk sheep through copper sulphate bath']
    ],
    sec2: 'Never turn hungry goats out onto dew-wet lush legumes early in the morning; offer dry grass hay first to prevent rumen foam bloat.',
    takeaways: [
      'Annual PPR vaccination protects goats and sheep from fatal kata outbreaks.',
      'Feeding dry hay before morning grazing lowers frothy bloat risk on wet pastures.'
    ],
    qs: [
      { q: 'High fever, eye/nasal crusting, mouth ulcers, and watery diarrhoea in Nigerian goats strongly indicate:', opts: ['Newcastle Disease', 'PPR (Peste des Petits Ruminants)', 'Coccidiosis', 'Rickets'], ans: 1, exp: 'PPR (kata) is a highly contagious morbillivirus specific to small ruminants.' },
      { q: 'How do farmers prevent wet-pasture bloat when grazing sheep on fresh leguminous plots?', opts: ['Feed salt blocks only', 'Offer dry hay first and avoid early-morning dew-soaked legumes', 'Deprive sheep of water for 2 days', 'Shear wool weekly'], ans: 1, exp: 'Dry roughage slows rapid fermentation of lush wet leaves inside the rumen.' }
    ]
  },
  {
    w: 4,
    title: 'Breeding Selection: Choosing Superior Bucks, Rams & Layers',
    subs: ['Phenotypic Traits vs Pedigree Records', 'Avoiding Inbreeding Depression', 'Replacing Breeding Males Every 18–24 Months', 'Culling Unproductive Stock'],
    sum: 'Selecting fast-growing, fertile breeding stock while rotating sires to prevent hereditary inbreeding defects.',
    sec1: 'Select breeding goats and sheep with strong straight legs, twin-birth history, calm mothering ability, and rapid weaning weights. Never allow a buck to mate his own daughters—rotate or exchange unrelated bucks with neighbouring farms every **18–24 months** to prevent **inbreeding depression** (weak offspring, deformed jaws, low fertility).',
    tblHeaders: ['Selection Focus', 'Desirable Trait', 'Cull Immediately If Seen'],
    tblRows: [
      ['Breeding Doe / Ewe', 'Good udder, twins, strong maternal instinct', 'Mastitis blind teats or chronic abortions'],
      ['Breeding Buck / Ram', 'Broad chest, two equal descended testes, libido', 'Overshot jaw, weak pasterns, one testis'],
      ['Commercial Layer', 'Early maturity, continuous clutch cycle', 'Chronic broodiness, prolapse, thin brittle comb']
    ],
    sec2: 'Use ear tags or neck collars with unique numbers so you can trace parentage accurately in the breeding register.',
    takeaways: [
      'Rotating unrelated breeding bucks every 18–24 months prevents inbreeding depression.',
      'Ear-tagging animals enables reliable pedigree, birth-weight, and twin-selection records.'
    ],
    qs: [
      { q: 'Why must livestock farmers replace or swap breeding rams every 18–24 months?', opts: ['Rams forget how to eat grass', 'To avoid mating close relatives and prevent inbreeding depression', 'Horns fall off permanently', 'To reduce milk fat'], ans: 1, exp: 'Mating sires with their offspring increases genetic defects and lowers survival.' },
      { q: 'Which reproductive defect requires immediate culling of a breeding buck?', opts: ['Dark coat hair', 'Only one descended testicle (cryptorchidism) or overshot jaw', 'Strong straight legs', 'Twin birth history'], ans: 1, exp: 'Cryptorchidism and jaw defects are heritable abnormalities.' }
    ]
  },
  {
    w: 5,
    title: 'Dry-Season Feeding: Crop Residues, Hay & Urea Blocks',
    subs: ['Coping with Harmattan Forage Scarcity', 'Using Groundnut Haulms & Cowpea Husks', 'Simple Molasses-Urea Multi-Nutrient Blocks', 'Safe Urea Dosage Limits'],
    sum: 'Stretching livestock nutrition across dry Harmattan months using Nigerian crop residues and multi-nutrient supplements.',
    sec1: 'During Nigeria’s dry season (November–March), green pastures wither and cattle lose up to 20% body weight. Smart livestock keepers harvest and store **groundnut haulms (*harawa*)**, **cowpea husks**, **sorghum stover**, and **dried brewers’ spent grains (BDG)** right after harvest.',
    tblHeaders: ['Dry-Season Feed', 'Protein / Energy Profile', 'Safe Storage Tip'],
    tblRows: [
      ['Groundnut Haulms (Harawa)', '11–14% CP, palatable legume residue', 'Bale dry under roofed shed away from termites'],
      ['Cowpea Husks & Maize Stover', 'Fibre bulk for ruminant rumen fill', 'Chop and moisten with molasses-urea solution'],
      ['Brewers’ Dried Grains (BDG)', '20–24% CP agro-industrial by-product', 'Sun-dry wet brewery waste promptly to prevent mould']
    ],
    sec2: 'Note: **Urea** boosts microbial protein ONLY in **ruminants** (cattle, sheep, goats)—never feed urea to chickens, pigs, or rabbits because it is toxic to monogastrics!',
    takeaways: [
      'Storing harawa and cowpea husks after harvest prevents dry-season weight loss.',
      'Urea supplements support ruminant rumen microbes but are toxic to poultry and pigs.'
    ],
    qs: [
      { q: 'Which livestock group can safely convert non-protein nitrogen (urea) into microbial protein?', opts: ['Broiler chickens', 'Ruminants (cattle, sheep, goats)', 'Rabbits', 'African snails'], ans: 1, exp: 'Rumen bacteria synthesize amino acids from controlled urea plus fermentable energy.' },
      { q: 'What is "harawa" widely prized for across northern Nigerian livestock farms?', opts: ['Roofing thatch', 'Nutritious dry-season groundnut haulms fed to ruminants', 'Poultry vaccine', 'Water disinfectant'], ans: 1, exp: 'Groundnut haulms retain good protein and palatability when dried and stored properly.' }
    ]
  },
  {
    w: 6,
    title: 'Incubation, Egg Candling & Hatchability Rates',
    subs: ['Natural vs Artificial Forced-Air Incubators', 'Temperature (37.5°C) & Relative Humidity (55–60%)', 'Candling on Day 7 and Day 18', 'Turning Eggs & Calculating Hatchability %'],
    sum: 'Managing fertile eggs, incubator turning, Day-7 candling, and hatchability percentage calculations.',
    sec1: 'Store fertile eggs at **$13^\\circ\\text{C} - 16^\\circ\\text{C}$** with the **broad end up** for no more than 7 days before setting. Chicken eggs incubate for **21 days** at **$37.5^\\circ\\text{C}$** and **55–60% relative humidity** (rising to 70% during Days 19–21 hatching). Turn eggs at least **3–5 times daily** until Day 18 so embryos do not stick to shell membranes.',
    tblHeaders: ['Candling Finding (Day 7)', 'Interpretation', 'Action Required'],
    tblRows: [
      ['Spiderweb blood vessels + dark spot', 'Healthy living embryo', 'Return gently to setter tray'],
      ['Completely clear glowing yolk', 'Infertile egg ("clear")', 'Remove immediately to prevent rotting'],
      ['Red ring adhering to shell', 'Early dead embryo', 'Discard carefully and check breeder nutrition']
    ],
    sec2: 'Hatchability Formula: If 180 chicks hatch out of 200 fertile eggs set, $\\text{Hatchability} = \\frac{180}{200} \\times 100 = 90\\%$.',
    takeaways: [
      'Fertile chicken eggs hatch in 21 days at 37.5°C and require turning until Day 18.',
      'Candling removes infertile "clears" that could explode and contaminate healthy eggs.'
    ],
    qs: [
      { q: 'Why do hatchery operators turn incubating chicken eggs 3–5 times daily up to Day 18?', opts: ['To cool eggs to 10°C', 'To prevent the developing embryo from sticking to the inner shell membrane', 'To double shell thickness', 'To change chick sex'], ans: 1, exp: 'Regular turning exercises embryonic membranes and aligns the chick for hatching.' },
      { q: 'Out of 250 fertile eggs loaded, 200 live chicks hatch. What is the hatchability percentage?', opts: ['75%', '80%', '85%', '90%'], ans: 1, exp: '(200 ÷ 250) × 100 = 80%.' }
    ]
  },
  {
    w: 7,
    title: 'Hygienic Slaughter, Processing & Dressing Percentage',
    subs: ['Pre-Slaughter Fasting (12 Hours Clean Water)', 'Humane Stunning, Bleeding & Scalding', 'Calculating Dressing Percentage', 'Preventing Faecal Carcass Contamination'],
    sum: 'Clean abattoir and poultry processing hygiene, defeathering water temperatures, and carcass yield calculations.',
    sec1: 'Withhold solid feed for **8–12 hours before slaughter** (keep clean water available) so gut contents empty and do not burst onto meat during evisceration. Scald bled broilers at **$58^\\circ\\text{C} - 62^\\circ\\text{C}$** for 45 seconds—hotter boiling water tears poultry skin!',
    tblHeaders: ['Species', 'Typical Dressing %', 'Key Hygiene Check'],
    tblRows: [
      ['Commercial Broiler', '70% – 75% (dressed)', 'Chill rapidly in iced water below 4°C'],
      ['West African Dwarf Goat', '48% – 52%', 'Hang carcass off floor during skinning'],
      ['White Fulani Beef Cattle', '50% – 54%', 'Ante-mortem & post-mortem vet inspection']
    ],
    sec2: 'Worked Example: A broiler weighs $2.4\\text{ kg}$ live and $1.8\\text{ kg}$ after bleeding, plucking, and evisceration. $\\text{Dressing \\%} = \\frac{1.8}{2.4} \\times 100 = 75\\%$.',
    takeaways: [
      'Fasting livestock for 8–12 hours on water before slaughter prevents faecal contamination of meat.',
      'Dressing percentage equals (Dressed Carcass Weight ÷ Live Weight) × 100.'
    ],
    qs: [
      { q: 'A ram weighs 40 kg live and yields a 20.8 kg dressed carcass. What is its dressing percentage?', opts: ['48%', '52%', '56%', '60%'], ans: 1, exp: '(20.8 ÷ 40) × 100 = 52%.' },
      { q: 'Why should solid feed be withheld (while keeping water) 8–12 hours prior to poultry processing?', opts: ['To double fat content', 'To empty the crop and intestines and prevent meat contamination', 'To harden feathers', 'To turn meat dark'], ans: 1, exp: 'An empty digestive tract minimizes accidental spills during evisceration.' }
    ]
  },
  {
    w: 8,
    title: 'Value Addition, Packaging & Branding Farm Produce',
    subs: ['Smoked/Kilishi & Dressed Cold-Pack Meat', 'Clean Labelled Egg Cartons', 'NAFDAC & Food-Grade Packaging Basics', 'Building Customer Trust'],
    sum: 'Transforming raw livestock outputs into higher-margin packaged products tailored to Nigerian supermarkets and families.',
    sec1: 'Selling live birds or raw ungraded eggs yields the lowest farm margin. Dressing, vacuum-sealing, and freezing broilers, curing spiced **kilishi** beef strips hygienically under solar mesh dryers, or branding 12-egg cartons increases net profit by **20–40%** while attracting steady retail buyers.',
    tblHeaders: ['Raw Produce', 'Value-Added Product', 'Added Benefit'],
    tblRows: [
      ['Live Broilers', 'Cut parts (wings, thighs, breast packs)', 'Higher price per kg & freezer convenience'],
      ['Fresh Cow Milk', 'Pasteurized yoghurt & packaged fura/nono', 'Extends shelf life & eliminates Brucella risk'],
      ['Spent Poultry Litter', 'Bagged cured organic garden manure', 'Turns waste cost into extra revenue']
    ],
    sec2: 'Print clear **batch dates, net weight (grams/kg), farm phone contact, and storage instructions ("Keep Frozen at -18°C")** on every label.',
    takeaways: [
      'Value addition such as portioning meat or pasteurizing milk raises farm income by 20–40%.',
      'Clean packaging with weight and storage labels builds repeat supermarket buyers.'
    ],
    qs: [
      { q: 'Which livestock product illustrates profitable value addition?', opts: ['Selling muddy cracked eggs', 'Pasteurizing fresh cow milk into hygienically sealed yoghurt bottles', 'Discarding chicken gizzards in drains', 'Leaving broilers unplucked'], ans: 1, exp: 'Pasteurization extends shelf life, ensures safety, and increases retail value.' },
      { q: 'What vital information belongs on packaged frozen chicken labels?', opts: ['Farmer’s birthday', 'Net weight, processing date, and frozen storage instructions', 'Random lucky numbers', 'Soil pH'], ans: 1, exp: 'Weights, dates, and temperature guidance protect consumers and satisfy retail standards.' }
    ]
  },
  {
    w: 9,
    title: 'Livestock Waste Recycling, Composting & Biogas Basics',
    subs: ['Aerobic Composting of Poultry & Goat Dung', 'Black Soldier Fly (BSF) Larvae Protein', 'Simple Biodigester Methane for Heating', 'Protecting Boreholes from Runoff'],
    sum: 'Turning livestock manure from a smelly pollutant into organic fertilizer, cheap insect protein, and clean biogas.',
    sec1: 'Untreated animal waste washed by rain contaminates community wells with *E. coli* and excess nitrates. Instead, layer manure with dry maize stalks and moisture inside shaded **compost bins** until internal thermophilic heat ($55^\\circ\\text{C} - 65^\\circ\\text{C}$) kills pathogens, OR feed fresh waste to **Black Soldier Fly (BSF) larvae** to harvest **40% protein** chicken feed!',
    tblHeaders: ['Waste Technology', 'Input Used', 'Farm Output'],
    tblRows: [
      ['Thermophilic Composting', 'Poultry litter + dry grass + water', 'Odour-free garden fertilizer in 6 weeks'],
      ['BSF Larvae Bioconversion', 'Poultry/fruit waste + BSF eggs', 'High-protein maggot meal + frass fertilizer'],
      ['Anaerobic Biodigester', 'Cow/pig slurry in sealed tank', 'Methane gas for brooder heating + slurry']
    ],
    sec2: 'Always site manure pits and effluent soakaways at least **30 metres downhill** from water boreholes or wells.',
    takeaways: [
      'Black Soldier Fly larvae recycle farm organic waste into 40%+ crude protein poultry feed.',
      'Manure heaps must sit downhill and at least 30 metres away from drinking water boreholes.'
    ],
    qs: [
      { q: 'Why must compost pits and pig effluent drains sit downhill at least 30 metres from a farm borehole?', opts: ['To keep flies warm', 'To prevent rainwater runoff from contaminating clean drinking water', 'To speed up evaporation', 'To shorten hose lengths'], ans: 1, exp: 'Downhill siting protects groundwater wells against bacterial and nitrate seepage.' },
      { q: 'Which insect larva converts livestock waste safely into high-protein poultry feed?', opts: ['Tsetse fly', 'Black Soldier Fly (Hermetia illucens)', 'Locust', 'Mosquito'], ans: 1, exp: 'BSF larvae rapidly consume organic waste and yield nutritious protein and oil.' }
    ]
  },
  {
    w: 10,
    title: 'Agricultural Credit, Cooperatives & Livestock Insurance',
    subs: ['Pooling Savings via Youth Farm Cooperatives', 'Input Bulk-Buying Discounts', 'NAIC Livestock Insurance Policies', 'Avoiding High-Interest Loan Traps'],
    sum: 'Funding livestock growth responsibly through youth cooperatives, bulk purchasing, and risk insurance.',
    sec1: 'Small farmers lose money paying retail prices for 1–2 bags of feed at a time. Joining a registered **school or community agricultural cooperative** allows ten farmers to pool orders for 50 bags straight from the mill, slashing transport and bag costs by 10–15%. Protect large batches with **NAIC (Nigerian Agricultural Insurance Corporation)** coverage against fire, flood, or covered epidemics.',
    tblHeaders: ['Financing Tool', 'How It Helps Farmers', 'Key Watch-Out'],
    tblRows: [
      ['Agricultural Cooperative', 'Bulk feed buying & shared storage', 'Demand transparent monthly treasury audits'],
      ['Bank of Agriculture (BOA)', 'Single-digit seasonal agro loans', 'Borrow strictly against realistic batch cash flow'],
      ['NAIC Livestock Cover', 'Compensates sudden disaster losses', 'Keep strict vaccination & mortality records']
    ],
    sec2: 'Insured farms require proof of routine vaccination logs before claim payouts—another reason daily records matter!',
    takeaways: [
      'Cooperatives cut input costs via bulk feed buying and strengthen market bargaining power.',
      'NAIC insurance requires verified vaccination and stock records to honour claims.'
    ],
    qs: [
      { q: 'What is a direct financial benefit of joining a registered livestock cooperative?', opts: ['Free veterinary diplomas', 'Bulk input purchasing discounts on day-old chicks and feed bags', 'Zero need for housing', 'Guaranteed double egg size'], ans: 1, exp: 'Pooling orders unlocks mill-gate wholesale pricing and shared logistics.' },
      { q: 'Which Nigerian agency specializes in agricultural risk coverage against flood, fire, and outbreaks?', opts: ['FRSC', 'NAIC (Nigerian Agricultural Insurance Corporation)', 'INEC', 'JAMB'], ans: 1, exp: 'NAIC underwrites agricultural and livestock insurance policies in Nigeria.' }
    ]
  },
  {
    w: 11,
    title: 'Digital Livestock Tracking & Climate-Smart Farming',
    subs: ['Spreadsheet Stock & FCR Dashboards', 'Solar Brooding & Borehole Pumping', 'Shaded Tree Belts Around Pens', 'Reducing Heat & Drought Vulnerability'],
    sum: 'Using simple digital spreadsheets and solar-powered cooling/water systems for climate-resilient Nigerian farming.',
    sec1: 'Rising heatwaves and erratic rainfall require **climate-smart livestock design**: orient poultry pens **East–West** so scorching afternoon sun strikes only the narrow gable ends rather than long side walls! Plant fast-growing shade trees (neem, moringa) around runs and run borehole pumps on **Solar PV panels** to eliminate noisy, expensive petrol generators.',
    tblHeaders: ['Climate-Smart Feature', 'Engineering Rule', 'Measurable Benefit'],
    tblRows: [
      ['East–West Pen Orientation', 'Long open walls face North & South', 'Cuts indoor afternoon heat by 3–5°C'],
      ['Solar DC Water Pump', 'PV panels + overhead insulated tank', 'Reliable cool water without generator fuel'],
      ['Digital Spreadsheet Log', '=SUM and =AVERAGE FCR tracking', 'Instant weekly profit & mortality visibility']
    ],
    sec2: 'Pair white reflective aluminium roofing with high eaves ($>2.8\\text{ m}$) so hot air rises rapidly out of ridge vents.',
    takeaways: [
      'Orienting livestock houses East–West minimizes direct afternoon solar heat inside pens.',
      'Solar borehole pumping and reflective roofing improve farm resilience and lower fuel bills.'
    ],
    qs: [
      { q: 'In tropical Nigeria, why should the long side walls of a poultry house face North and South (East–West axis)?', opts: ['To block wind completely', 'So direct morning and afternoon sun hits only the short end walls, keeping pens cooler', 'So birds see traffic', 'To hold rainwater on the roof'], ans: 1, exp: 'East–West orientation minimizes solar radiation pouring across open wire-mesh sides.' },
      { q: 'Which digital tool helps livestock students automate weekly FCR and gross margin totals?', opts: ['Paint brush editor', 'Spreadsheet software (=SUM and formulas)', 'Audio player', 'Camera flash'], ans: 1, exp: 'Spreadsheets calculate feed totals, mortality percentages, and net profits cleanly.' }
    ]
  },
  {
    w: 12,
    title: 'BECE Livestock Practical Synthesis & Mock Mastery',
    subs: ['Specimen Identification (Tick, Oyster Shell, Gizzard)', 'Vaccination & Disease Matching Review', 'FCR, Stock & Profit Calculation Marathon', 'BECE Practical Exam Strategy'],
    sum: 'Comprehensive JSS 3 capstone synthesizing specimens, disease control, nutrition, and agribusiness calculations for BECE.',
    sec1: 'For BECE Agricultural / Livestock practical assessments, always state **(1) Name of specimen**, **(2) Primary function or harm**, and **(3) Maintenance or control measure**. Distinguish clearly between digestive organs (e.g., avian **gizzard** vs ruminant **reticulum**), parasites (ticks vs roundworms), and feedstuffs (GNC vs bone meal).',
    tblHeaders: ['Common BECE Specimen', 'Classification', 'Key Exam Point'],
    tblRows: [
      ['Crushed Oyster Shell', 'Mineral Supplement (Calcium)', 'Strengthens eggshells & prevents rickets'],
      ['Tick / Mange Mite', 'Arthropod Ectoparasite', 'Sucks blood, ruins hides, transmits Heartwater'],
      ['Burdizzo Castrator', 'Management Tool', 'Crushes spermatic cord without cutting skin'],
      ['Maize / Soybean Cake', 'Energy / Protein Concentrate', 'Staple energy & 44% CP plant protein bases']
    ],
    sec2: 'Double-check units in every BECE calculation (`kg`, `%`, `₦`) and show your formula before substituting numbers so partial method marks are always secured.',
    takeaways: [
      'Always label specimen name, biological/economic role, and control method cleanly in BECE.',
      'Showing formulas before numerical substitution protects method marks in FCR and profit questions.'
    ],
    qs: [
      { q: 'Which livestock tool performs bloodless castration by crushing the spermatic cord inside intact skin?', opts: ['Bell drinker', 'Burdizzo castrator', 'Egg candler', 'Debeaker'], ans: 1, exp: 'The Burdizzo crushes the spermatic cord externally without open surgical wounds.' },
      { q: 'During an exam, a student identifies "bone meal" as a specimen. Which key nutrient does it supply?', opts: ['Pure starch', 'Calcium and Phosphorus for strong bones and eggshells', 'Vitamin C', 'Cellulose fibre'], ans: 1, exp: 'Steamed bone meal is a balanced source of calcium and phosphorus.' }
    ]
  }
];

export const LIVESTOCK_JSS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('livestock', 'Livestock Farming', 'JSS 1', '2nd Term', JSS1_T2),
  ...buildTermTopics('livestock', 'Livestock Farming', 'JSS 2', '2nd Term', JSS2_T2),
  ...buildTermTopics('livestock', 'Livestock Farming', 'JSS 3', '2nd Term', JSS3_T2)
];
