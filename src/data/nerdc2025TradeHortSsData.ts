import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const SS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Protected Horticulture: Screenhouses vs Poly-Tunnels in Nigeria',
    subs: ['Managing Tropical Heat Buildup (`Vents & Top-Roof Exhaust`)', 'Comparing Net-Wall Screenhouses vs Impermeable Film Greenhouses', 'Air Exchange Rates, Relative Humidity & Condensation Drip'],
    sum: 'Engineering tropical protected structures designed to shed heavy heat and block whiteflies without cooking crops inside.',
    sec1: 'Copying cold-country completely sealed glass greenhouses into sunny Ibadan or Kano turns crop canopies into **`48°C` cooking ovens** within two hours! Tropical Nigerian **Screenhouses** combine a **high UV-stabilized plastic roof ridge (`blocking pounding storms and leaf blight rain`)** with **40–50 mesh anti-insect net sidewalls** and **sawtooth roof vents (`>= 25% floor area`)** so blistering afternoon hot air escapes upward continuously while keeping virus vectors locked out!',
    tblHeaders: ['Structure Feature', 'Tropical Design Spec', 'Fails If Ignored'],
    tblRows: [
      ['Roof Gutter Height', 'Minimum 3.5 m – 4.5 m tall eaves', 'Low roofs trap suffocating solar heat right above tomato blossoms (pollen turns sterile > 34°C!)'],
      ['40–50 Mesh Insect Screen Walls', 'Micro-screened airflow perimeter + double-door entry vestibule', 'Whiteflies enter on worker shirts spreading destructive Yellow Leaf Curl Virus!'],
      ['Sawtooth Ridge Exhaust Vent', 'High roof opening facing away from storm wind', 'Stagnant humidity breeds gray *Botrytis* mold and leaf oedema']
    ],
    sec2: 'Always enter commercial tomato or bell-pepper greenhouses through a **double-door sanitized airlock vestibule** with a **boot disinfectant footbath** at the door!',
    diagram: 'horticulture-drip-graft',
    takeaways: [
      'Tropical Nigerian greenhouses rely on tall eaves (3.5 m+), screened sides, and roof vents to shed intense solar heat.',
      'Temperatures consistently exceeding 34°C sterilize tomato pollen and induce severe blossom drop.'
    ],
    qs: [
      { q: 'Why do tropical greenhouses built across West Africa use screened mesh sidewalls and tall > 3.5 m eaves rather than completely sealed low European glass boxes?', opts: ['Glass turns blue in Lagos', 'Tall ventilated structures allow buoyant hot solar air to rise and exhaust continuously while excluding insect virus vectors', 'Screened walls bring rain inside horizontally', 'Low roofs produce sweet fruits faster'], ans: 1, exp: 'Passive thermal convection through high eaves and insect-screen walls prevents lethal >35°C overheating.' },
      { q: 'What biological damage strikes greenhouse tomato plants when daytime interior canopy temperatures climb persistently above 34°C–36°C?', opts: ['Seeds grow inside leaves', 'Pollen viability drops sharply, causing sterile unpollinated blossoms to drop off cleanly without setting fruit', 'Stems turn woody overnight', 'Water freezes inside drip pipes'], ans: 1, exp: 'High-temperature thermal stress denatures pollen tubes and triggers abscission of unfertilized flowers.' }
    ]
  },
  {
    w: 2,
    title: 'Soilless Nursery Media: Buffering Cocopeat, Perlite & Vermiculite',
    subs: ['Why Raw Unwashed Cocopeat Carries Excess Sea Salt (`NaCl` & `K`)', 'Calcium Nitrate Buffering of Coconut Coir Before Use', 'Balancing Air-Filled Porosity (`AFP`) & Water Holding Capacity'],
    sum: 'Formulating sterile disease-free soilless potting blends by properly washing and Calcium-buffering raw cocopeat blocks.',
    sec1: 'Compressed **Cocopeat (`coconut husk dust`)** blocks hold water beautifully inside seedling trays and greenhouse grow-bags—yet cheap unwashed coastal coir hides massive trapped **Sodium (`Na⁺`) and Potassium (`K⁺`) salts**! Left unbuffered, coir cation-exchange sites grab ALL your precious applied **Calcium** away from plants, triggering ugly sunken black **Blossom-End Rot**! Soak expanded cocopeat cleanly in **`Calcium Nitrate [Ca(NO₃)₂]` solution (`~10 g per Litre`) for 24 hours**, then rinse gently until runoff **EC drops `< 0.8 mS/cm`** before blending **70% Buffered Coir + 30% Coarse Perlite/Rice-Hull Biochar**!',
    tblHeaders: ['Substrate Component', 'Physical / Chemical Role', 'Preparation Standard'],
    tblRows: [
      ['Buffered Cocopeat (Coir)', 'High water retention + zero soil-borne nematode wilt', 'Flush salts + soak 24h in Calcium Nitrate solution (`EC < 0.8 mS/cm`)'],
      ['Perlite / Washed Fine Gravel', 'Opens permanent air pockets around oxygen-hungry roots', 'Blend 20%–30% volume preventing wet compaction rot'],
      ['Rice-Hull Char / Vermiculite', 'Lightweight sterile potassium/drainage support', 'Carbonized rice hulls add clean silicon stem strength cheaply in Nigeria!']
    ],
    sec2: 'NEVER dump hot compressed dry cocopeat bricks straight out of market sacks into expensive seedling trays without running a cheap **handheld EC pen salt check** first!',
    takeaways: [
      'Raw unwashed cocopeat often contains toxic Sodium/Potassium levels that lock up Calcium and burn tender roots.',
      'Soaking expanded coir in Calcium Nitrate solution displaces trapped Sodium ions cleanly prior to rinsing and potting.'
    ],
    qs: [
      { q: 'Why do commercial greenhouse growers soak newly expanded coconut coir (cocopeat) blocks in a Calcium Nitrate solution before rinsing and planting tomato bags?', opts: ['Dye green coir brown', 'Calcium ions flush and displace high levels of trapped Sodium and Potassium ions off coir exchange sites so young crops don’t suffer salt burn and Calcium deficiency', 'Make coir turn into soil loam', 'Kill bees inside bags'], ans: 1, exp: 'Cation-exchange buffering strips harmful Na+ and saturates coir sites cleanly with beneficial Ca2+.' },
      { q: 'Why is 20%–30% coarse Perlite or carbonized rice hulls blended into buffered cocopeat for container vegetable bags?', opts: ['Adds nitrogen fertilizers directly', 'Maintains durable air-filled pore spaces so plant roots continuously absorb oxygen even right after irrigation', 'Eliminates all water flow', 'Raises EC above 10 mS/cm'], ans: 1, exp: 'Aeration amendments preserve porous drainage structure against gradual coir settling.' }
    ]
  },
  {
    w: 3,
    title: 'Soil Organic Matter, Cation Exchange Capacity (CEC) & Nutrient Locks',
    subs: ['How Negatively Charged Clay & Humus Hold Positively Charged Cations', 'Leaching Losses in Sandy Soils vs High-CEC Composted Soils', 'Antagonism Between Excess Potassium (`K⁺`) and Calcium/Magnesium Uptake'],
    sum: 'Understanding Cation Exchange Capacity (CEC) as your soil’s invisible battery storing positive Calcium, Magnesium, Ammonium, and Potassium ions.',
    sec1: 'Think of **Cation Exchange Capacity (`CEC`)** as the **chemical nutrient warehouse** of your soil! Tiny negative charges coating **humus (well-rotted compost) and clay particles** attract and hold positively charged nutrient **Cations** (**`Ca²⁺`, `Mg²⁺`, `K⁺`, `NH₄⁺`**) safely out of heavy rain leaching—releasing them cleanly to root hairs on demand! Pure bleached white river sand has rock-bottom CEC (`< 3 meq/100g`), whereas pure dark **Humus** hits sky-high **`150–250 meq/100g`**! Watch ion rivalry too: pouring excessive **Potassium (`K⁺`)** aggressively crowds out **`Ca²⁺` and `Mg²⁺`**, sparking Blossom-End Rot even in Ca-rich soils!',
    tblHeaders: ['Soil / Medium Type', 'Typical CEC (`meq/100 g`)', 'Irrigation & Feeding Implication'],
    tblRows: [
      ['Coarse Sandy Soil', '2 – 5 (Very Low)', 'Nutrients wash rapidly below roots; needs small frequent splits + heavy compost!'],
      ['Loamy Garden Soil', '12 – 25 (Balanced)', 'Holds water and nutrients safely with easy natural drainage'],
      ['Humus / Compost / Buffered Coir', '60 – 200+ (Very High)', 'Acts like a buffered sponge smoothing pH & mineral swings cleanly!']
    ],
    sec2: 'Notice negative **Nitrate (`NO₃⁻`)** is NOT held on negative clay walls—which is why heavy tropical rain leaches Nitrogen downward rapidly unless applied in timed small doses!',
    takeaways: [
      'Cation Exchange Capacity (CEC) measures a substrate’s ability to attract and store positive nutrient ions (Ca²⁺, Mg²⁺, K⁺, NH₄⁺) against leaching.',
      'Adding finished humus and compost boosts low-CEC sandy soils dramatically while buffering sudden nutrient imbalances.'
    ],
    qs: [
      { q: 'Why do sandy soils across parts of Nigeria lose applied potassium and magnesium rapidly during heavy rains unless enriched regularly with organic compost?', opts: ['Sand eats potassium chemically', 'Pure sand carries very low Cation Exchange Capacity (CEC), lacking negative surface charges to retain positively charged cations against downward leaching', 'Rain destroys atoms permanently', 'Sand turns pH to 12'], ans: 1, exp: 'Compost humus introduces abundant negatively charged humic surfaces that hold mobile cations.' },
      { q: 'Which nutrient uptake antagonism frequently triggers Calcium-deficient Tomato Blossom-End Rot even when soil actually contains adequate Calcium?', opts: ['Low copper', 'Over-applying excessive Potassium (K⁺) fertilizer, which competes aggressively against Calcium (Ca²⁺) absorption at root membranes', 'Adding neem spray', 'Too much white sand'], ans: 1, exp: 'High K+ concentrations inhibit Ca2+ and Mg2+ cation uptake through competitive root antagonism.' }
    ]
  },
  {
    w: 4,
    title: 'Drip Fertigation Engineering: Mixing Stock Tanks A & B Safely',
    subs: ['Why Concentrated Calcium Nitrate + Sulfates/Phosphates Form Chalk Sludge!', 'Separating Stock Tank A (`Calcium Nitrate + Iron`) & Stock Tank B (`NPK + MgSO₄`)', 'Venturi Injectors vs Dosatron Proportional Pumps'],
    sum: 'Formulating clear clog-free soluble greenhouse fertigation stocks by cleanly separating incompatible Calcium and Sulfate/Phosphate concentrates.',
    sec1: 'Many beginner greenhouse farms destroy entire drip lines on Day 1 by pouring **Calcium Nitrate** and **Magnesium Sulfate / MAP Phosphate** together into ONE concentrated mixing barrel! The moment high-concentration **`Ca²⁺` meets `SO₄²⁻` or `PO₄³⁻`**, an insoluble milky chalk precipitate (**Gypsum `CaSO₄` & Calcium Phosphate**) crashes straight onto the tank floor—plugging every expensive greenhouse dripper solid! Always run **TWO separate 100× Stock Tanks**: **Tank A (`Calcium Nitrate + Chelated Iron EDTA/DTPA`)** and **Tank B (`Potassium Nitrate + Mono-Potassium Phosphate MKP + Magnesium Sulfate + Trace Elements`)**, injecting both separately into the flowing main water pipe where diluted concentrations stay cleanly soluble!',
    tblHeaders: ['Concentrate Stock Tank', 'Safe Ingredients', 'Compatibility Rule'],
    tblRows: [
      ['Stock Tank A', 'Calcium Nitrate `[Ca(NO₃)₂]` + Chelated Iron (`Fe-DTPA/EDDHA`)', 'Keep strictly separate from Sulfates & Phosphates in concentrated form!'],
      ['Stock Tank B', 'MKP (`KH₂PO₄`), Potassium Nitrate (`KNO₃`), Magnesium Sulfate (`MgSO₄`), Micros', 'Never pour Calcium salts into Tank B!'],
      ['Mixing Manifold Flow', 'Inject Tank A & Tank B downstream at separate points in flowing mainline', '1:100 diluted water prevents chalky Gypsum precipitation completely']
    ],
    sec2: 'Test any custom soluble recipe first using the **Clear Glass Jar Compatibility Test (`1:100` dilution in target borehole water)** before loading greenhouse tanks!',
    takeaways: [
      'Concentrated Calcium Nitrate reacts instantly with Sulfates and Phosphates to precipitate insoluble Gypsum chalk that blocks drippers.',
      'Separate concentrated nutrients cleanly into Stock Tank A (Calcium + Iron) and Stock Tank B (Phosphates + Sulfates + Micros).'
    ],
    qs: [
      { q: 'What chemical disaster happens inside a greenhouse stock barrel if a worker mixes concentrated Calcium Nitrate together with Magnesium Sulfate (Epsom salt) in the same drum?', opts: ['Fertilizer freezes solid', 'Calcium and Sulfate ions instantly react to precipitate insoluble white Gypsum chalk sludge that severely clogs drip emitters', 'Solution evaporates into oxygen gas', 'Magnesium turns into potassium'], ans: 1, exp: 'Calcium sulfate has low solubility at concentrate strength and precipitates rapidly.' },
      { q: 'To prevent chalky precipitate clogs in modern two-tank drip fertigation systems, which pairing belongs cleanly together inside Stock Tank A?', opts: ['Magnesium Sulfate + Mono-Potassium Phosphate', 'Calcium Nitrate + Chelated Iron (isolated completely away from Tank B Phosphates and Sulfates)', 'Sulfuric acid + Calcium Carbonate', 'Urea + Gypsum rock'], ans: 1, exp: 'Calcium salts and iron chelates remain stable together in Tank A while sulfates and phosphates sit safely in Tank B.' }
    ]
  },
  {
    w: 5,
    title: 'Measuring Irrigation Water EC & Nutrient Solution pH Calibration',
    subs: ['Understanding Electrical Conductivity (`EC` in `mS/cm` or `dS/m`) as Total Dissolved Salt Strength', 'Testing Raw Borehole Baseline EC Before Adding Fertilizer!', 'Optimizing Greenhouse pH (`5.5–6.2`) for Complete Trace-Element Solubility'],
    sum: 'Using calibrated handheld EC and pH meters to feed crops safely across seedling, flowering, and fruit-bulking stages.',
    sec1: 'Feeding seedlings by blind spoonfuls starves or salt-burns containers! **Electrical Conductivity (`EC`)** measures total dissolved nutrient salts (`mS/cm`), while **pH (`5.5–6.2` ideal in hydroponics/coir)** keeps Iron, Manganese, and Phosphorus cleanly dissolved! Always check your **Raw Source Water EC first**: good clean borehole water reads **`0.1–0.4 mS/cm`**, whereas salty coastal boreholes (`> 1.2 mS/cm`!) leave precious little safe margin for added fertilizers! Remember: **`Target Final Feed EC = Source Water EC + Added Fertilizer EC`**.',
    tblHeaders: ['Crop Stage (e.g., Tomato/Pepper)', 'Target Feed EC (`mS/cm`)', 'Target Solution pH'],
    tblRows: [
      ['Young Transplant Plugs', '1.0 – 1.4 mS/cm (Gentle start)', '5.6 – 6.0'],
      ['Active Flowering Truss', '1.8 – 2.2 mS/cm', '5.5 – 6.0'],
      ['Heavy Fruit Fill / Ripening', '2.4 – 3.0 mS/cm (Boosts flavour Brix!)', '5.5 – 6.2']
    ],
    sec2: 'Also collect **15%–20% drainage leachate (`runoff`)** beneath cocopeat grow-bags weekly—if **Drainage EC climbs `> 1.0 mS/cm` HIGHER than Input EC**, flush clean low-EC water gently through bags immediately before salt buildup burns roots!',
    takeaways: [
      'Electrical Conductivity (EC) tracks total dissolved nutrient salt strength, while a pH window of 5.5–6.2 prevents micronutrient lockout.',
      'Measuring 15–20% bag drainage runoff EC alerts growers to hidden root-zone salt accumulation before leaves scorch.'
    ],
    qs: [
      { q: 'If nutrient solution pH inside a greenhouse tank drifts accidentally high to pH 7.8, which crop deficiency symptom typically strikes fast on tender new upper leaves?', opts: ['Nitrogen purple stem rot', 'Interveinal yellowing (Chlorosis) caused by insoluble Iron and Manganese precipitation at alkaline pH', 'Excessive giant leaves', 'Root-knot galls vanish'], ans: 1, exp: 'Iron, Manganese, Zinc, and Boron drop steeply in solubility above pH 6.8.' },
      { q: 'Suppose you drip feed EC 2.0 mS/cm into tomato cocopeat bags, yet sample leachate draining out the bottom reads EC 3.8 mS/cm. What does this drainage warning reveal?', opts: ['Plants drank 100% of fertilizer immediately', 'Evaporation and transpiration are concentrating unabsorbed residual salts inside the bag—requiring a clean-water leaching flush to prevent root scorch', 'Meter battery froze', 'pH dropped to zero'], ans: 1, exp: 'Rising drainage EC above feed EC signals active root-zone salinity buildup.' }
    ]
  },
  {
    w: 6,
    title: 'Pollination Dynamics in Enclosed Screenhouses',
    subs: ['Why Greenhouse Tomatoes Still Need Vibration or Bumblebees (`Wind Excluded!` )', 'Hand Vibrating / "Tapping" Tomato Flower Clusters Between 9 AM – 12 PM', 'Comparing Self-Pollinating Tomatoes vs Cucurbits (`Parthenocarpic` Hybrids!)'],
    sum: 'Solving poor fruit-set mysteries inside calm insect-proof Nigerian screenhouses using rhythmic mid-morning flower vibration and parthenocarpic seed selection.',
    sec1: 'Beginners celebrate keeping outdoor wind and bugs out of shiny new screenhouses—then stare shocked when lush tomato bushes bloom bright yellow flowers that silently drop off with **ZERO tomatoes**! Tomatoes carry complete flowers needing **physical breeze shake or bee wing buzz (`~9:30 AM – 11:30 AM`)** to release sticky pollen grains down onto the stigma! Inside calm screened bays, vibrate main wire trellises briskly (`or gently buzz flower stalks with an electric toothbrush/flower wand`) every **2 days mid-morning** (`when humidity sits cleanly near 60%–70%`!). Even smarter for cucumbers: strictly order **`Parthenocarpic` ("Gynoecious") Greenhouse Cucumber seeds** that form crisp seedless fruits **WITHOUT needing bees inside netted houses**!',
    tblHeaders: ['Greenhouse Crop', 'Pollination Need Inside Net House', 'Practical Yield Fix'],
    tblRows: [
      ['Greenhouse Tomato', 'Self-fertile flower needing mechanical buzz/vibration', 'Tap overhead support wires / buzz flower clusters 9:30–11:30 AM every 48 hrs'],
      ['Greenhouse Cucumber', 'Standard outdoor varieties need bees -> ZERO fruit inside screen!', 'Sow strictly **Parthenocarpic (`seedless all-female`)** greenhouse cucumber hybrids!'],
      ['Sweet Bell Pepper', 'Gentle flower tap + avoiding > 34°C noon oven heat', 'Keep screen ventilation high + calcium boron nutrition']
    ],
    sec2: 'Check seed labels carefully before spending greenhouse cash: **never sow outdoor bee-pollinated cucumber seeds inside an insect-proof greenhouse** unless you intend to hand-pollinate every morning with male flowers!',
    takeaways: [
      'Enclosed screenhouses exclude wind and insects, making gentle mid-morning mechanical cluster vibration essential for tomato fruit set.',
      'Select gynoecious parthenocarpic cucumber varieties specifically bred to set seedless fruit inside insect-proof greenhouses.'
    ],
    qs: [
      { q: 'Why must commercial greenhouse growers strictly purchase "Parthenocarpic" cucumber seeds rather than cheap open-field varieties when growing inside insect-proof screenhouses?', opts: ['Parthenocarpic vines stay purple', 'Parthenocarpic hybrids set full crisp seedless cucumbers automatically without requiring outdoor honeybees excluded by fine net walls', 'Open-field seeds hate water', 'Parthenocarpic crops skip photosynthesis'], ans: 1, exp: 'Insect-exclusion nets block bees; parthenocarpic genotypes overcome the pollination barrier cleanly.' },
      { q: 'At what time of day is gently vibrating tomato support trellises or flower stalks most effective for pollen release inside a greenhouse?', opts: ['Midnight in complete darkness', 'Mid-morning (~9:30 AM – 11:30 AM) after early dew dries and before extreme afternoon heat peaks', 'During heavy midnight storms', 'Only after picking green tomatoes'], ans: 1, exp: 'Dry mid-morning pollen sheds freely before afternoon temperatures sterilize anthers.' }
    ]
  },
  {
    w: 7,
    title: 'Soil-Borne Wilt Diagnostics: Bacterial (*Ralstonia*) vs Fungal (*Fusarium*)',
    subs: ['Stem Vascular Browning Cross-Sections', 'The 60-Second Clear-Glass Water Ooze Test for *Ralstonia* Bacterial Wilt', 'Strict Greenhouse Quarantine & Zero Soil Carry-Over'],
    sum: 'Distinguishing bacterial wilt from fungal vascular wilt right beside beds using the clean clear-glass bacterial streaming test.',
    sec1: 'When a flourishing tomato bush flops green limp overnight as if boiled, growers must know immediately **which pathogen struck**! Slice the lower stem cleanly with a sanitized blade: if internal water pipes show dark brown streaks, suspend the fresh cut stem end inside a **clear glass of plain clean water** (`steady without shaking`) for **2–3 minutes**: delicate **silky white milky threads streaming downward into clear water** confirm **Bacterial Wilt (`*Ralstonia solanacearum*`)**—whereas **zero white ooze** (`with brown vascular ring`) points toward **Fungal `*Fusarium` or `Verticillium` Wilt**!',
    tblHeaders: ['Diagnostic Feature', 'Bacterial Wilt (*Ralstonia*)', 'Fungal Wilt (*Fusarium*)'],
    tblRows: [
      ['Leaf Appearance', 'Sudden green collapse (leaves drop green before yellowing)', 'Lower leaves turn bright golden yellow first (`often one side of plant`)'],
      ['Clear Glass Stem Ooze Test', 'Silky white bacterial threads stream straight down into clean water!', 'No milky streaming ooze in plain water'],
      ['Control Rule', 'NO chemical fungicide cures bacteria! Bag & burn plant + sanitize blades + use soilless/grafted stock!', 'Rotate strictly + plant Resistant (`F1/F2` marked) hybrids + clean trays']
    ],
    sec2: 'NEVER pull out a *Ralstonia*-infected tomato plant and shake wet soil across clean rows—slide a **plastic bin bag calmly straight over the bush**, lift roots inside bag, and disinfect tools cleanly in bleach!',
    takeaways: [
      'Silky white milky threads streaming downward from a cut stem suspended in clear water confirm Ralstonia bacterial wilt.',
      'Fungicides cannot cure bacterial wilt; immediate bagging, tool bleaching, and switching to soilless media prevent epidemic collapse.'
    ],
    qs: [
      { q: 'A suddenly wilted green tomato stem is cut near the base and suspended vertically in a clear glass of clean still water. Within 3 minutes, delicate milky-white smoky threads stream downward from the stem cut. What disease is confirmed?', opts: ['Iron deficiency', 'Bacterial Wilt (Ralstonia solanacearum)', 'Aphid honeydew', 'Calcium over-feeding'], ans: 1, exp: 'Massive bacterial ooze streaming out of cut xylem vessels is the classic field diagnostic for Ralstonia.' },
      { q: 'Once Ralstonia bacterial wilt is diagnosed on three plants inside a nursery bed, why is spraying a copper or systemic fungicide futile and potentially harmful if tools aren’t sterilized?', opts: ['Fungicides turn leaves purple', 'Fungicides target fungi only and have zero curative effect against systemic bacteria inside stem xylem while contaminated feet/knives spread bacteria rapidly', 'Bacteria love copper snacks', 'Leaves stop drinking water'], ans: 1, exp: 'Ralstonia is bacterial and systemic inside xylem; sanitation and resistant/soilless containment stop spread.' }
    ]
  },
  {
    w: 8,
    title: 'Grafting Hybrid Tomatoes Onto Wilt-Resistant *Solanum* Rootstocks',
    subs: ['Overcoming Endemic Soil Wilt & Nematodes via Wild *Solanum torvum* Stocks', 'Silicone Tube-Clip Splice Grafting at `45° Angle` on Matchstick Seedlings', 'Healing Chamber (`90%+ Humidity, Dim Shade`) for 5–7 Days'],
    sum: 'Performing micro-splice tomato grafting onto wild resistant rootstocks (`Solanum torvum` / `Solanum aethiopicum`) using silicone healing clips.',
    sec1: 'Across heavily infected southern Nigerian market soils, un-grafted imported hybrid tomatoes die within 6 weeks from *Ralstonia* bacterial wilt! Commercial pioneers solve this cleanly via **Vegetable Grafting**: slicing a wild immune native rootstock (`e.g., *Solanum torvum* / *Maxifort*`) and an elite sweet tomato seedling cleanly at matching **`45°` razor bevels (`~2 mm thick stems`)**, snapping them snug inside a tiny **2.0 mm Silicone Grafting Clip**, and resting grafts inside a **dark humid 90% Healing Box (`25–28°C`)** for 5–7 days while xylem sap bridges seamlessly!',
    tblHeaders: ['Grafting Phase', 'Environmental Control Target', 'Why Step Matters'],
    tblRows: [
      ['Pre-Graft Sync', 'Sow slower wild *Solanum* rootstock 10–14 days BEFORE tomato scion', 'Ensures both match identical ~2 mm stem diameter on grafting day!'],
      ['45° Splice + Silicone Clip', 'Razor-clean bevel below tomato cotyledons; snug elastic clip', 'Maximizes oval vascular cambium contact; clip drops off gently as stem swells!'],
      ['Days 1–4 Dark Humid Healing', '90%–95% mist humidity; complete shade (`dim light Days 1–3`)', 'Keeps unrooted soft scion leaves turgid while vascular bridges fuse!']
    ],
    sec2: 'Keep grafted unions **`4–5 cm` ABOVE soil level** when transplanting—burying the tomato scion stem underground grows new roots straight into the wilt soil, bypassing your expensive resistant rootstock!',
    takeaways: [
      'Grafting elite tomato scions at 45° onto resistant Solanum rootstocks defeats soil-borne bacterial wilt and root-knot nematodes cleanly.',
      'Always keep the graft union cleanly above mulch/soil height so the scion never sends adventitious roots into infected ground.'
    ],
    qs: [
      { q: 'Why must growers plant grafted wilt-resistant tomato transplants with the healed graft union sitting at least 4–5 cm ABOVE the bed soil line?', opts: ['Helps stakes reach higher', 'If buried underground, the upper tomato scion throws its own adventitious roots directly into infected soil and gets struck by bacterial wilt anyway!', 'Rootstocks need sunburn on roots', 'Silicone clips grow into flowers'], ans: 1, exp: 'Scion rooting bypasses the immune rootstock completely.' },
      { q: 'Why do tomato splice-grafted seedlings enter a completely shaded ~95% relative humidity Healing Chamber during the first 3–4 days post-grafting?', opts: ['Light burns silicone clips', 'Before xylem pipes heal across the cut, high humidity and low light stop soft leaves from transpiring and drying out fatally', 'Darkness kills bacterial wilt instantly', 'Rootstocks sleep in sun'], ans: 1, exp: 'Suppressing transpiration keeps grafted foliage alive until vascular continuity is restored.' }
    ]
  },
  {
    w: 9,
    title: 'Precision Mulch Film Engineering: Black vs White-on-Black Plastic Mulch',
    subs: ['Black Side Down + Reflective White/Silver Top Cooling Tropical Roots', 'Repelling Winged Aphids & Thrips With Silver Reflective Glare', 'Tucking Edges Cleanly Over Drip Tape Lines Before Planting'],
    sum: 'Laying agricultural co-extruded plastic mulch films properly over drip lines to cool tropical beds, lock moisture, and confuse vector aphids.',
    sec1: 'Laying pure black plastic mulch across scorching dry-season Kano or Lagos soil can accidentally bake delicate drip tomatoes past **`42°C` root death**! Instead, commercial growers spread **Co-Extruded White-on-Black (`or Silver-on-Black`) Agricultural Mulch Film** (`30 micron`) cleanly over raised drip-taped beds: the **opaque BLACK underside blocks all sunlight from germinating weeds**, while the **bright WHITE or SILVER top reflects intense sunlight upward**—keeping root soil cool while confusing piercing **Whiteflies & Thrips** flying beneath lower leaves!',
    tblHeaders: ['Mulch Film Layer', 'Hot-Season Tropical Role', 'Installation Discipline'],
    tblRows: [
      ['Black Underside Facing Soil', 'Total 100% darkness stops nutsedge & weed germination', 'Pull tight drum-smooth over flat bed; seal edges cleanly with buried soil trenches'],
      ['White / Silver Top Facing Sun', 'Reflects radiant heat cooling soil ~5°C + reflects light into lower canopy', 'Punch clean round plant holes (`6 cm diameter`) with heated tin can—never cut jagged tears!'],
      ['Under-Film Drip Tape', 'Delivers fertigation straight into moist sheltered micro-zone', 'Keep emitter holes facing UPWARD (`12 o’clock`) reducing silt settling clogs!']
    ],
    sec2: 'Roll out **Drip Tape neatly FIRST (`emitters facing UP`)**, test all leaks for 10 minutes, THEN stretch crisp White-on-Black plastic mulch smoothly tight overhead!',
    takeaways: [
      'White-on-black or silver-on-black mulch film blocks weeds underneath while reflecting intense heat off tropical root zones.',
      'Test drip lines beneath beds prior to sealing mulch edges tightly with soil.'
    ],
    qs: [
      { q: 'Why do tropical vegetable growers prefer White-on-Black (or Silver-on-Black) co-extruded plastic mulch over plain all-black plastic during intense Nigerian dry seasons?', opts: ['White film melts faster', 'The black bottom blocks weeds cleanly while the reflective white/silver top surface stops extreme solar soil overheating and helps confuse aphids/thrips', 'Plain black film feeds weeds nitrogen', 'Silver plastic adds NPK'], ans: 1, exp: 'Reflective upper pigments slash soil heat buildup while black inner layers suppress weeds completely.' },
      { q: 'Why should technicians punch neat round circular planting holes (using a clean round metal cutter) in plastic mulch rather than cutting wide ragged slits around tomato collars?', opts: ['Round holes freeze plastic edges', 'Neat tight round holes prevent whipping hot air chimneys from shooting up out of dark soil to scorch tender green stems', 'Ragged slits attract birds', 'Circles increase water pressure'], ans: 1, exp: 'Oversized loose holes vent superheated sub-film air directly onto delicate seedling collars.' }
    ]
  },
  {
    w: 10,
    title: 'Hydroponics Foundations: Deep Water Culture (DWC) & NFT Channels',
    subs: ['Dissolved Oxygen (`DO`) Air-Stones Supporting Submerged Roots in DWC', 'Slope (`1:40` to `1:50`) & Shallow Thin Water Film in NFT Channels', 'Fast Clean Lettuce, Basil & Micro-Herb Cycles (`Zero Soil Mud!` )'],
    sum: 'Building clean soil-free hydroponic DWC rafts and NFT channel beds powered by aquarium air-stones and precise EC/pH monitoring.',
    sec1: 'Can crisp sweet lettuce, basil, and mint grow lush **without a single gram of soil or cocopeat**? Yes—inside **Hydroponics**! In **Deep Water Culture (`DWC`)**, floating foam boards dangle plant net-cups straight into nutrient water bubbling continuously with **aquarium air-stones (`dissolved oxygen keeps submerged roots pearly white — zero oxygen = brown slime root rot!`)**. In **Nutrient Film Technique (`NFT`)**, sloped white PVC gullies (`1:40 gradient`) carry a quiet **`2–3 mm` trickling nutrient film** over bare roots while upper root hairs breathe moist oxygen naturally!',
    tblHeaders: ['Hydroponic System', 'How Roots Breathe Oxygen', 'Best Fast Nigerian Crops'],
    tblRows: [
      ['Deep Water Culture (DWC / Kratky)', 'Continuous electric air-pump bubbling Dissolved Oxygen (`>= 6 mg/L`)', 'Butterhead/Romaine Lettuce, Basil, Mint, Spinach'],
      ['Nutrient Film Technique (NFT)', 'Thin 2–3 mm continuous film flows down sloped channel leaving upper roots in humid air!', 'Lettuce, Bok Choy, Herbs (`Caution: long power outage dries thin NFT fast!` )'],
      ['Dutch Bucket (Bato)', 'Drip perlite/clay pebble buckets draining cleanly into central return pipe', 'Heavy fruiting Greenhouse Tomatoes, Bell Peppers & Cucumbers']
    ],
    sec2: 'NEVER wrap black pipes outdoors in blistering sun for NFT—black pipes boil nutrient water **`42°C+`** destroying dissolved oxygen (`always use cool UV-white square gullies or shade roofs!` ).',
    takeaways: [
      'Submerged hydroponic roots require high Dissolved Oxygen via continuous aeration or thin-film air exposure to resist Pythium root rot.',
      'Use UV-reflective white hydroponic channels and keep nutrient reservoirs cool (< 26°C) to preserve dissolved oxygen.'
    ],
    qs: [
      { q: 'In a Deep Water Culture (DWC) hydroponic lettuce tank, what immediately causes healthy pearly-white submerged roots to turn slimy brown and rot if power cuts off for days?', opts: ['Too much calcium nitrate', 'Depletion of Dissolved Oxygen in warm stagnant water suffocates living roots and triggers opportunistic Pythium root rot', 'Net-cups absorb sunlight', 'Lettuce grows woody bark'], ans: 1, exp: 'Living root respiration requires dissolved oxygen continuously around submerged root hairs.' },
      { q: 'Why do commercial tropical NFT hydroponic setups strictly choose UV-reflective WHITE rectangular channels instead of cheap black PVC pipes?', opts: ['White pipes prevent photosynthesis', 'White surfaces reflect intense solar radiation keeping recirculating nutrient water cool enough to hold higher dissolved oxygen', 'Black pipes dissolve NPK', 'White pipes kill aphids chemically'], ans: 1, exp: 'Warm nutrient solutions lose dissolved oxygen rapidly and promote fungal root disease.' }
    ]
  },
  {
    w: 11,
    title: 'Supervised SS 1 Lab: Cocopeat Buffering, Tank A/B & EC/pH Audit',
    subs: ['Testing Raw vs Buffered Coir Runoff EC With Calibrated Meters', 'Mixing Non-Precipitating 100× Stock A + Stock B Test Jars Cleanly', 'Executing a Clear-Glass *Ralstonia* Check & Silicone Splice Cut'],
    sum: 'Demonstrating complete SS 1 protected horticulture command across coir chemistry, two-tank fertigation, and wilt diagnostics.',
    sec1: 'Step cleanly through four real greenhouse bench stations: **(1) Measure raw coir soak water EC vs Calcium-Nitrate-buffered coir runoff (`verify < 0.8 mS/cm`!)**; **(2) Conduct clear glass dilution test combining Tank A & Tank B safely with zero white Gypsum clouds**; **(3) Adjust solution pH accurately to `5.8` cleanly using diluted citric/phosphoric acid drops**; and **(4) Perform one crisp 45° silicone splice graft alignment!**',
    tblHeaders: ['SS 1 Practical Station', 'Analytical / Technical Check', 'Zero-Error Rule'],
    tblRows: [
      ['Coir Salt Audit', 'Log raw salty EC (`often > 2.5 mS/cm!`) vs clean buffered `< 0.8 mS/cm`', 'Calibrate EC & pH meters smoothly in standard buffers first!'],
      ['Stock A / B Jar Proof', 'Clear crystal solution when diluted 1:100 individually into water', 'Never mix Tank A + Tank B straight neat prior to dilution!'],
      ['45° Tomato Splice', 'Matched oval bevel seated snugly inside 2.0 mm silicone clip', 'Keep union clean above container media line']
    ],
    sec2: 'Record your **Target Crop, Feed EC (`mS/cm`), Solution pH, and Drainage `%`** cleanly inside your SS 1 Greenhouse Sheet!',
    takeaways: [
      'Meter calibration, buffered low-EC coir, and separate Stock A/B mixing form the chemical core of protected horticulture.',
      'Silicone clip grafting and glass ooze diagnostics equip screenhouse teams against destructive wilt losses.'
    ],
    qs: [
      { q: 'During the SS 1 fertigation lab, a student accidentally pours 50 ml of concentrated Tank A directly into 50 ml of concentrated Tank B inside one small beaker. What visual clue warns them immediately of incompatible precipitation?', opts: ['Liquid freezes bright blue', 'The clear liquids turn cloudy opaque white as insoluble Calcium Sulfate (Gypsum) and Calcium Phosphate crash out of solution', 'Solution starts boiling violently', 'Liquid smells like mint'], ans: 1, exp: 'Milky precipitate proves immediate calcium salt incompatibility at concentrate strength.' },
      { q: 'Before trusting a digital pH pen to set hydroponic solution acidity to pH 5.8, what routine bench preparation ensures true accuracy?', opts: ['Scrub glass bulb dry with sandpaper', 'Calibrate the electrode cleanly in standard pH 4.0 and pH 7.0 buffer solutions', 'Dip bulb inside boiling palm oil', 'Guess based on colour'], ans: 1, exp: 'Two-point reference calibration verifies accurate glass-electrode slope across acidic hydroponic ranges.' }
    ]
  },
  {
    w: 12,
    title: 'SS 1 Protected Horticulture Consolidation',
    subs: ['Reviewing Screenhouse Thermal Venting, Buffered Coir & Soil CEC', 'Consolidating Tank A/B Fertigation, EC/pH, *Ralstonia* & Hydroponic Oxygen', 'Previewing SS 2 Orchard Layouts, Marcotting, Zero-Energy Cool Chambers & GlobalG.A.P.!'],
    sum: 'Consolidating Year 1 Senior Secondary greenhouse engineering, nutrient chemistry, and soilless hydroponics ahead of SS 2 orchard and export mastery.',
    sec1: 'In SS 1 Term 2, you levelled up from outdoor garden beds straight into **commercial protected horticulture engineering**! You mastered **tall vented screenhouses (`< 34°C`)**, **Calcium Nitrate coir buffering**, **soil CEC & K:Ca antagonism**, **Tank A & B crystal-clear fertigation**, **EC/pH drainage audits**, **parthenocarpic cucumbers & tomato truss tapping**, **`Ralstonia` glass ooze testing**, **45° *Solanum* grafting**, **white-on-black reflective mulch**, and **oxygenated DWC/NFT hydroponics**!',
    tblHeaders: ['SS 1 Engineering Pillar', 'Chemical / Physical Truth', 'SS 2 Next Horizon'],
    tblRows: [
      ['Microclimate & Soilless', 'Tall vents + 40-mesh screen; Buffer coir Ca; Keep DWC DO high', 'Commercial tree orchards, windbreaks & Marcotting air-layers'],
      ['Fertigation & Diagnostics', 'Tank A vs Tank B separation; Runoff EC check; Water ooze test', 'Zero-Energy Cool Chambers (ZECC), PHI & MRL export compliance'],
      ['High-Value Crop Tech', '45° Solanum grafting; Parthenocarpic seeds; White-on-black mulch', 'Plant Growth Regulators, Vertical microgreens & Tissue culture']
    ],
    sec2: 'Next year in **SS 2**, you step outdoors into **commercial fruit orchards, air-layering, Brick-and-Sand Zero-Energy Cold Rooms (`ZECC`), and GlobalG.A.P. export calibration!**',
    takeaways: [
      'Protected horticulture succeeds by managing microclimate heat, substrate chemistry, physical insect exclusion, and clean two-tank nutrition.',
      'SS 2 shifts focus toward commercial fruit orchards, evaporative cold-room construction, and export food-safety calibration.'
    ],
    qs: [
      { q: 'Which integrated pair accurately connects two critical SS 1 greenhouse lessons preventing crop failure in tropical Nigeria?', opts: ['Low unvented black roofs + mixing Calcium Nitrate directly into Magnesium Sulfate', 'Tall roof-vented 40-mesh screenhouses + maintaining separate Stock Tank A (Ca) and Tank B (SO₄/PO₄) with drainage EC checks', 'Planting raw salty cocopeat straight + turning off DWC air stones', 'Sowing bee-pollinated cucumbers inside sealed nets'], ans: 1, exp: 'Thermal/insect structural protection and non-precipitating two-tank EC chemistry eliminate the main causes of protected crop failure.' },
      { q: 'Why does mastering two-tank fertigation and drainage EC monitoring in SS 1 prepare students directly for SS 2 pesticide calibration and GlobalG.A.P. standards?', opts: ['Fertigation kills all birds', 'Precision quantitative dosing, calibration logging, and avoiding chemical/residue extremes anchor responsible commercial agriculture', 'EC replaces all pesticides', 'GlobalG.A.P. bans greenhouses'], ans: 1, exp: 'Quantitative dosing literacy transfers directly into accurate sprayer calibration and safe residue compliance.' }
    ]
  }
];

const SS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Commercial Orchard Establishment: Pit Prep, Triangular Layout & Windbreaks',
    subs: ['Square vs Quincunx vs Triangular Spacing (`+15% More Trees Per Hectare!` )', 'Digging `60 cm × 60 cm × 60 cm` Planting Pits Separating Topsoil & Subsoil', 'Planting Multi-Row Cashew/Neem/Gliricidia Windbreaks Before Dry Harmattan'],
    sum: 'Surveying commercial mango, citrus, and avocado orchards with windbreaks, wide pit engineering, and high-density triangular geometry.',
    sec1: 'Planting tree orchards crookedly across compacted rocky pits ruins yields for thirty years! Before rains settle, survey orchard lines using **Triangular (`Equilateral`) Layout**—fitting **~15% MORE sunlit fruit trees per hectare** than standard square grids while allowing tractor paths cleanly through! Dig generous **`60 cm × 60 cm × 60 cm` pits** keeping dark fertile **topsoil (`top 30 cm`)** to the LEFT and pale subsoil to the RIGHT; mix cured compost + Phosphorus cleanly back into topsoil when refilling around root collars, and establish living **Windbreaks** along Harmattan storm edges so wind doesn’t strip blossoms!',
    tblHeaders: ['Orchard System', 'Technical Design Standard', 'Long-Term Payoff'],
    tblRows: [
      ['Equilateral Triangular Layout', 'Rows offset cleanly forming equal-sided triangles (`e.g., 8 m × 8 m` mango)', 'Packs ~15% more productive canopies cleanly with even sun distribution!'],
      ['60×60×60 cm Dual-Pile Pit', 'Topsoil + Compost placed deeper; keep graft union 10 cm ABOVE settled mound!', 'Prevents collar sinking & gives young taproots deep loose nourishment'],
      ['Perimeter Windbreak Belts', '2 staggered rows of Neem, *Casuarina*, or *Gliricidia* facing prevailing winds', 'Cuts mechanical blossom drop, fruit scarring & dry moisture wind-loss']
    ],
    sec2: 'NEVER bury orchard sapling soil collars deeper than their nursery polybag level—leaving room for loose pit compost settling stops fatal collar rot!',
    diagram: 'horticulture-drip-graft',
    takeaways: [
      'Equilateral triangular planting fits roughly 15% more fruit trees per hectare than square grids while preserving uniform light capture.',
      'Digging 60×60×60 cm pits and mixing composted topsoil around roots accelerates early orchard establishment.'
    ],
    qs: [
      { q: 'Why do modern mango and citrus estates frequently prefer an Equilateral Triangular layout over a standard Square orchard planting pattern?', opts: ['Trees grow triangular fruits', 'It accommodates roughly 15% more trees per hectare with more uniform root/canopy spacing and minimal wasted soil gaps', 'Water runs uphill in triangles', 'Pests dislike triangles'], ans: 1, exp: 'Hexagonal/triangular packing maximizes uniform ground utilization cleanly.' },
      { q: 'When refilling a deep 60 cm × 60 cm × 60 cm orchard planting pit, why do crews separate the fertile upper 30 cm dark topsoil onto one side rather than burying it mixed randomly?', opts: ['Topsoil melts plastic', 'Enriched topsoil blended with cured manure can be placed directly in the active rooting zone while poor stony subsoil sits aside cleanly', 'Subsoil carries more nitrogen', 'Topsoil kills grafted roots'], ans: 1, exp: 'Placing nutrient-rich organic topsoil right around the young root ball fosters fast early establishment.' }
    ]
  },
  {
    w: 2,
    title: 'Marcotting (Air-Layering) & Clonal Multiplication of Fruit Trees',
    subs: ['Ringing Bark (`2.5 cm Girdle`) Cleanly Down to White Cambium Scraping', 'Packing Damp Sphagnum/Buffered Cocopeat Inside Clear Wrap + Foil Shield', 'Detaching & Hardening Rooted Guava, Lychee & Citrus Air-Layers'],
    sum: 'Clonally rooting full mature tree branches right while attached to parent trees (`Marcotting / Air-Layering`) for hard-to-cut woody fruits.',
    sec1: 'What if an elite juicy **Guava, Citrus, Avocado, or Ornamental Ficus** refuses to sprout roots as a cut stem sticking in cold sand? Use **Marcotting (`Air-Layering`)**—growing fresh roots RIGHT ON A LIVING ATTACHED BRANCH! Pick a healthy pencil-thick sunny branch, slice two parallel bark rings **`2.5 cm` apart**, peel the ring cleanly off, **scrape off the slippery green cambium skin (`otherwise bark heals straight back without rooting!` )**, dust with rooting powder, pack snugly inside **hand-squeezed damp buffered cocopeat (`like wrung sponge`)**, wrap airtight in clear polythene + shiny **aluminium sun-foil shield**, and harvest a pre-rooted young fruiting tree in **6–10 weeks**!',
    tblHeaders: ['Marcotting Step', 'Exact Execution', 'Critical Failure If Skipped'],
    tblRows: [
      ['2.5 cm Bark Girdle + Cambium Scrape', 'Peel bark completely; scrape off slimy green cambium layer cleanly', 'If cambium stays intact, tree simply bridges bark back instead of pushing white roots!'],
      ['Squeezed Damp Cocopeat Ball', 'Moistened well—zero dripping squeezed drops', 'Soaking dripping wet moss rots cut wood black!'],
      ['Clear Plastic + Foil Shield', 'Tie snug both ends (`tape/twine`); shade outer ball with foil', 'Direct tropical sun cooks bare delicate white roots dead inside clear plastic!']
    ],
    sec2: 'After cutting the rooted marcot branch free below the root ball, **pot gently into shaded bags and prune back 30% of outer leaves** while roots adapt to soil!',
    takeaways: [
      'Air-layering (marcotting) forces adventitious root formation on intact mother branches for hard-to-root fruit trees like guava and avocado.',
      'Scraping the green cambium off the girdled gap blocks bark re-bridging so downward carbohydrates trigger vigorous white roots.'
    ],
    qs: [
      { q: 'During Air-Layering (Marcotting) of a healthy guava branch, why must the technician carefully scrape off the thin green slippery cambium film after removing the 2.5 cm bark ring?', opts: ['Make branch thinner for birds', 'Leaving green cambium lets the branch simply heal bark straight across the cut instead of trapping carbohydrates above the ring to force new roots', 'Cambium repels cocopeat', 'Scraping adds iron'], ans: 1, exp: 'Interrupting phloem continuity while preserving inner water-carrying xylem forces hormonal root initiation above the girdle.' },
      { q: 'Why do nurserymen wrap a reflective aluminium foil or dark cloth sleeve over the clear plastic ball of an outdoor tropical marcot?', opts: ['Makes roots taste sweet', 'Blocks scorching sunlight from baking emerging delicate white roots inside the plastic moss ball while still allowing quick visual inspection by lifting foil briefly', 'Attracts moths', 'Supplies magnesium'], ans: 1, exp: 'Dark foil shielding prevents greenhouse overheating and algal buildup inside clear wrapping.' }
    ]
  },
  {
    w: 3,
    title: 'Plant Growth Regulators (Auxins, Cytokinins, Gibberellins & Ethylene)',
    subs: ['How Auxins (`IBA/NAA`) Drive Rooting & Apical Dominance', 'Cytokinins (Lateral Shoot Break) & Gibberellins (Seedless Fruit Stretch)', 'Natural Ethylene Gas Ripening vs Unlawful Calcium Carbide Poisoning!!'],
    sum: 'Harnessing the five major plant hormones safely while warning consumers fiercely against toxic industrial Calcium Carbide fruit-forcing scams.',
    sec1: 'Inside every plant, microscopic hormones called **Plant Growth Regulators (`PGRs`)** act like chemical commanders: **Auxins (`IBA/NAA`)** spark strong roots on cuttings; **Cytokinins** trigger side shoots; **Gibberellins (`GA₃`)** break seed dormancy and elongate flower clusters; and gaseous **Ethylene (`C₂H₄`)** ripens bananas and mangoes uniformly warm golden! **CRITICAL FOOD SAFETY ALERT:** Never use cheap grey industrial **Welding Calcium Carbide (`CaC₂`)** to force unripe mangoes or plantains yellow—industrial carbide releases carcinogenic **Arsenic and Phosphorus gas traces** poisoning consumers!',
    tblHeaders: ['Plant Hormone', 'Horticultural Role', 'Safe Practical Use'],
    tblRows: [
      ['Auxins (`IBA / NAA`)', 'Root initiation & apical tip dominance', 'Dip cutting bases & marcots cleanly into standardized 0.1%–0.4% IBA powder'],
      ['Gibberellic Acid (`GA₃`)', 'Breaks hard seed dormancy; stretches stems/fruits', 'Uniform germination of stubborn papaya/rootstock seeds'],
      ['Natural Ethylene (`C₂H₄`)', 'Safe natural ripening trigger in climacteric fruit', 'Place 1 ripe mango/apple inside ventilated paper bag with green bananas—NEVER industrial Calcium Carbide!']
    ],
    sec2: 'Always educate market traders warmly: **safe sealed banana/mango ripening uses pure clean Ethylene (`or natural ripe-fruit co-bagging`)**, NEVER deadly welding **Calcium Carbide stones**!',
    takeaways: [
      'Auxins drive rooting, Cytokinins break lateral buds, Gibberellins lift dormancy, and Ethylene triggers natural ripening.',
      'Industrial welding Calcium Carbide is strictly illegal and toxic for ripening fruits due to arsenic and phosphorus impurities.'
    ],
    qs: [
      { q: 'Which plant hormone class is formulated commercially into nursery rooting powders (such as IBA) to stimulate rapid root emergence on difficult stem cuttings?', opts: ['Abscisic acid', 'Auxins', 'Ethylene gas', 'Chlorophyll'], ans: 1, exp: 'Indole-3-butyric acid (IBA) is a synthetic auxin engineered specifically for root-initial induction.' },
      { q: 'Why do Nigerian food safety regulators strictly ban street fruit traders from wrapping unripe plantains or mangoes with industrial welding Calcium Carbide stones?', opts: ['Carbide turns mangoes frozen', 'Industrial Calcium Carbide contains toxic Arsenic and Phosphine impurities that contaminate edible pulp and cause severe neurological and organ illness', 'Carbide eats cardboard boxes', 'Fruits turn sour blue'], ans: 1, exp: 'Calcium carbide exposes consumers to hazardous heavy-metal and phosphine chemical residues.' }
    ]
  },
  {
    w: 4,
    title: 'Zero-Energy Cool Chambers (ZECC — Brick-and-Wet-Sand Cold Rooms)',
    subs: ['Constructing Double-Wall Brick Chambers Filled With Clean Moist River Sand', 'Operating at `10°C–15°C` Cooler Than Hot Outside Markets at Zero Power Bill', 'Preventing Mold via Bamboo Slatted Interior Crates & Weekly Sanitation'],
    sum: 'Designing larger farm-scale Zero-Energy Cool Chambers (ZECC) using double clay-brick walls and damp sand to store tons of produce cool off-grid.',
    sec1: 'While a small charcoal cabinet cools one school garden, a commercial farm needs a **Zero-Energy Cool Chamber (`ZECC`)** capable of holding **100–500 kg of fresh harvest cool right at the farm gate**! Build two concentric brick walls leaving a **`7.5 cm` cavity** packed tight with **clean river sand** beneath a shaded woven thatch roof. Soak the brick sand cavity gently morning and evening—as dry hot winds sweep past outer porous red clay bricks, water evaporates cleanly pulling interior room heat downward **`10°C–15°C`** while maintaining **`~90%` crisp relative humidity**!',
    tblHeaders: ['ZECC Construction Detail', 'Engineering Reason', 'Sanitation Check'],
    tblRows: [
      ['Porous Unpainted Red Clay Bricks', 'Capillary pores wick sand moisture straight to outer evaporative skin', 'NEVER paint walls waterproof enamel—sealing pores destroys cooling completely!'],
      ['7.5 cm Moist River Sand Gap', 'Stores huge thermal water buffer feeding bricks continuously', 'Add clean chlorine-dosed rinse occasionally stopping stagnant mossy slime'],
      ['Slatted Wooden Floor & Thatch Roof', 'Keeps fruit crates dry off damp bricks & blocks direct overhead sun', 'Scrub interior crates weekly cleanly with safe food-grade sanitizer']
    ],
    sec2: 'NEVER paint the outside red clay bricks of a **ZECC** with glossy oil paint—gloss paint plugs every microscopic capillary pore and kills cooling completely!',
    takeaways: [
      'A double-brick wet-sand Zero-Energy Cool Chamber (ZECC) keeps farm produce 10–15°C cooler and ~90% humid with zero electricity.',
      'Porous unpainted clay bricks must never be coated with waterproof paint or evaporative wicking will halt.'
    ],
    qs: [
      { q: 'When building an off-grid Zero-Energy Cool Chamber (ZECC) out of double brick walls packed with wet sand, what mistake completely destroys its cooling performance?', opts: ['Adding a shaded thatch roof overhead', 'Painting the outer porous clay bricks with waterproof gloss oil paint, blocking water evaporation pores', 'Using slatted plastic crates inside', 'Watering the sand gap evenly morning and night'], ans: 1, exp: 'Evaporative cooling demands open microscopic brick pores to wick and vaporize water externally.' },
      { q: 'Roughly how wide should the damp sand-filled cavity space sit between the inner and outer red-brick walls of a standard farm ZECC?', opts: ['0.5 mm', 'About 7.5 cm (3 inches)', '2 metres wide', '15 metres'], ans: 1, exp: 'Standard ICAR/tropical ZECC engineering uses a ~7.5 cm saturated sand gap balancing mass flow and wicking speed.' }
    ]
  },
  {
    w: 5,
    title: 'Post-Harvest Physiology: Climacteric vs Non-Climacteric Crops',
    subs: ['Climacteric Ethylene Surges (`Mango, Banana, Avocado, Tomato, Pawpaw`)', 'Non-Climacteric Stability (`Sweet Orange, Watermelon, Bell Pepper, Pineapple`)', 'Why Picking Unripe Green Oranges Never Sweetens Inside Cupboards!'],
    sum: 'Predicting which Nigerian fruits continue ripening cleanly off the tree (`Climacteric`) versus those strictly requiring tree-ripening (`Non-Climacteric`).',
    sec1: 'Understanding **fruit respiration science** saves growers from devastating harvest mistakes! **Climacteric Fruits** (`Mango, Banana, Plantain, Pawpaw, Avocado, Tomato`) show a dramatic late **respiration & Ethylene burst**, smoothly converting stored starches into sweet sugars AFTER harvest—provided they reached full physiological maturity on the tree! By contrast, **Non-Climacteric Fruits** (`Sweet Orange, Pineapple, Watermelon, Cucumber, Bell Pepper`) **STOP accumulating sugar permanently the second you cut the stem**—picking sour green oranges or pale pineapples early leaves them forever sour even if painted yellow!',
    tblHeaders: ['Physiological Class', 'Nigerian Crop Examples', 'Harvest Strategy'],
    tblRows: [
      ['Climacteric (Ripens Post-Harvest)', 'Mango, Banana, Plantain, Avocado, Pawpaw, Tomato', 'Pick firm physiological mature green/breaker for transport; ripens cleanly en route!'],
      ['Non-Climacteric (Tree-Ripe Only!)', 'Sweet Orange, Pineapple, Watermelon, Bell Pepper', 'MUST accumulate full sugar sweetness ON the living plant before cutting!'],
      ['Cold-Chilling Injury Rule', 'All tropical crops (`Banana, Mango, Tomato, Okra`)', 'NEVER chill below ~10°C–12°C in harsh meat fridges—banana skins turn dead gray-black!']
    ],
    sec2: 'Notice a crucial tropical storage trap: **do NOT dump ripe tomatoes, bananas, or mangoes inside freezing `2°C–4°C` meat refrigerators**—cold chilling injury turns banana skins ugly gray and kills ripe tomato aroma!',
    takeaways: [
      'Climacteric fruits (mango, banana, avocado, tomato) ripen post-harvest via ethylene bursts, whereas non-climacteric fruits (orange, pineapple, watermelon) do not sweeten off the vine.',
      'Tropical fruits suffer chilling injury below ~10–12°C, turning skins dull gray and stalling normal flavour development.'
    ],
    qs: [
      { q: 'Why does picking an unripe sour pineapple or pale green sweet orange early and leaving it in a dark basket for a week NEVER make the fruit sweeter?', opts: ['Oranges lack water', 'Pineapple and citrus are Non-Climacteric fruits that lack starch-to-sugar conversion bursts once severed from the living mother plant', 'Dark baskets destroy glucose', 'Ethylene turns citrus bitter'], ans: 1, exp: 'Non-climacteric crops require attached vascular photosynthate supply until full eating sweetness is reached.' },
      { q: 'What happens if a well-meaning fruit vendor locks green bananas or firm tomatoes inside a freezing 3°C meat cold room for 4 days?', opts: ['They turn into export grapes', 'Tropical chilling injury damages delicate cell membranes, turning banana skins grey-black and causing tomatoes to turn water-soaked and tasteless', 'Sweetness doubles instantly', 'Stems grow flowers'], ans: 1, exp: 'Most tropical produce requires moderate 12°C–14°C cooling rather than temperate sub-5°C cold rooms.' }
    ]
  },
  {
    w: 6,
    title: 'Sprayer Calibration Math: Swath Width, Walking Speed & Dilution',
    subs: ['Measuring Actual Litres/Hectare (`Calibration Area Test`)', 'Walking Steadily (`~1 m/s`) Without Overdosing Corners', 'Computing Exact Millilitres of Concentrate Per 16-L Tank'],
    sum: 'Performing real field knapsack sprayer calibration calculations so growers apply exact legal dosage per hectare (`never guessing cupfuls!` ).',
    sec1: 'Guessing *"pour two Pepsi caps per sprayer"* poisons rivers when over-applied OR breeds super-resistant whiteflies when too weak! Smart technicians **Calibrate Sprayers with Clean Plain Water FIRST**: measure a **`20 m × 5 m` (`100 m² = 1/100th hectare`)** dry strip, spray steadily at normal pace noting water used (`e.g., 2.5 Litres`), then multiply by **100** -> your spray volume is **`250 Litres/Hectare`**! If your 16-Litre tank holds `16 L`, and the bottle says **`2.0 Litres chemical per Hectare`**: divide `16 ÷ 250 = 0.064 ha` covered per tank -> mix **`0.064 × 2,000 ml = 128 ml`** accurately using a clean measuring cylinder!',
    tblHeaders: ['Calibration Step', 'Sample Calculation', 'Why Precision Matters'],
    tblRows: [
      ['1. Clean Water Test on `100 m²`', '`2.5 L` sprayed cleanly on `20 m × 5 m` = `250 L/ha` rate', 'Each person walks and pumps at a unique pace—personal calibration stops guesswork!'],
      ['2. Area Covered per `16 L` Tank', '`16 L ÷ 250 L/ha` = `0.064 hectares` per tankful', 'Prevents mixing random full-hectare concentrate into one small 16 L tank!'],
      ['3. Tank Chemical Dose (`@ 2.0 L/ha`)', '`0.064 × 2,000 ml` = `128 ml` measured cleanly!', 'Guarantees effective pest knockdown within safe export residue limits']
    ],
    sec2: 'Keep **dedicated clean graduated plastic measuring cylinders** strictly locked inside the chemical store—NEVER wash kitchen soup cups beside sprayer tanks!',
    takeaways: [
      'Spraying plain water over a measured 100 m² test strip lets operators calculate exact per-hectare application volume reliably.',
      'Exact tank-level millilitre calculation avoids scorching crops or creating pesticide resistance through blind guessing.'
    ],
    qs: [
      { q: 'During a clean-water calibration check, a sprayer operator covers a 100 m² (0.01 ha) strip using exactly 3.0 Litres of water at steady walking pace. What is their calibrated application rate per hectare (10,000 m²)?', opts: ['30 L/ha', '150 L/ha', '300 L/ha', '3,000 L/ha'], ans: 2, exp: '10,000 m² ÷ 100 m² = 100 strips; 3.0 L × 100 = 300 Litres/hectare.' },
      { q: 'Using that calibrated 300 L/ha pace with a 15-Litre knapsack tank (which covers 15 ÷ 300 = 0.05 ha per tank), how many millilitres of chemical should be measured into one tank if the label specifies 1.5 Litres (1,500 ml) per hectare?', opts: ['15 ml', '75 ml', '150 ml', '750 ml'], ans: 1, exp: '0.05 ha × 1,500 ml/ha = 75 ml per 15-L tank.' }
    ]
  },
  {
    w: 7,
    title: 'Maximum Residue Limits (MRLs), Pre-Harvest Intervals & GlobalG.A.P.',
    subs: ['Understanding Legal `PHI` Days Before Cutting Produce for Sale', 'Why One Rejected Export Container Costs Millions (`MRL Failures!`)', 'Core GlobalG.A.P. Farm Pillars: Traceability, Clean Toilets & Chemical Logs'],
    sum: 'Meeting domestic supermarket and European export safety laws through strict Pre-Harvest Intervals (PHI), Maximum Residue Limits (MRLs), and GlobalG.A.P. logs.',
    sec1: 'Every synthetic crop spray requires a mandatory **Pre-Harvest Interval (`PHI`)**—the number of wait days (`e.g., 3, 7, or 14 days`) needed for sunlight, rain, and plant enzymes to break residues safely below the legal **Maximum Residue Limit (`MRL`, measured in `mg/kg`)**! Shipping fresh Nigerian green beans, hibiscus, or chillies overseas with illegal pesticide residues triggers **border destruction, massive fines, and nationwide export bans**. Under **GlobalG.A.P. certification**, farms log **every spray date, batch, operator, and PHI unlock date**, provide **clean handwashing stations right beside fields**, and maintain **clean field-to-packhouse traceability codes**!',
    tblHeaders: ['Food Safety Standard', 'Definition', 'Field Verification Rule'],
    tblRows: [
      ['Pre-Harvest Interval (`PHI`)', 'Minimum wait days from final spray to harvest day', 'Lock Block Sign: *"SPRAYED 12 MAY · DO NOT HARVEST UNTIL 20 MAY!"*'],
      ['Maximum Residue Limit (`MRL`)', 'Highest legal trace residue (`mg/kg`) allowed inside lab-tested produce', 'Use strictly approved crop-specific sprays at calibrated doses!'],
      ['GlobalG.A.P. Field Hygiene', 'Clean field toilets + soap handwash + glass-free harvest rules', 'Workers wash hands cleanly after breaks; NO glass bottles carried into harvest rows!']
    ],
    sec2: 'Hang crisp bright **"DO NOT PICK — PHI LOCK UNTIL [DATE]"** warning flags physically onto sprayed garden rows so casual helpers never harvest toxic early leaves!',
    takeaways: [
      'Strictly observing Pre-Harvest Intervals (PHI) ensures natural breakdown drives pesticide traces cleanly below legal MRL ceilings.',
      'GlobalG.A.P. unites spray traceability logs, worker hygiene stations, and foreign-body safety for domestic and export markets.'
    ],
    qs: [
      { q: 'If an insecticide label states a 10-day Pre-Harvest Interval (PHI) on garden eggs sprayed calmly on 1st June, when is the earliest safe legal morning to harvest fruit for market?', opts: ['2nd June morning', '5th June afternoon', '11th June (after full 10 elapsed wait days)', '31st May'], ans: 2, exp: 'Respecting all 10 full PHI wait days allows chemical degradation cleanly below legal Maximum Residue Limits.' },
      { q: 'Under GlobalG.A.P. farm food-safety standards, why are glass water bottles and uncovered glass lights banned inside vegetable packhouses and harvest blocks?', opts: ['Glass keeps produce cold', 'Shattered glass splinters falling invisibly into fresh produce crates pose lethal physical choking and injury hazards to consumers', 'Plastic weighs heavier', 'Glass washes off NPK'], ans: 1, exp: 'Physical foreign-body contamination controls eliminate undetectable glass hazards across edible supply chains.' }
    ]
  },
  {
    w: 8,
    title: 'Plant Tissue Culture Basics: Micropropagation, Agar & Sterility',
    subs: ['Totipotency: Growing 10,000 Identical Disease-Free Plantains From 1 Tiny Tip!', 'Nutrient Agar (`MS Medium`), Plant Hormones & Pressure-Cooker Autoclaving', 'Working Aseptically Inside Laminar Airflow Cabinets'],
    sum: 'Exploring how modern Nigerian tissue culture labs (`e.g., IITA Ibadan` & `NIHORT`) produce virus-free plantain, yam, and pineapple plantlets inside sterile glass jars.',
    sec1: 'Unlike animals, living plant cells display **Totipotency**—one tiny **`1 mm` sterilized shoot meristem** clipped cleanly from a prized mother banana or pineapple contains the complete genetic blueprint to regenerate **thousands of exact virus-free plantlets**! Inside **Tissue Culture Laboratories**, technicians sterilize glassware and **Murashige & Skoog (`MS`) Nutrient Agar + Sugar + Hormones** inside **`121°C` pressurized Autoclaves**, transfer tiny bleached explants carefully inside dust-free **Laminar Airflow Hoods**, multiply baby shoots under clean LED shelves, and slowly acclimatize delicate agar babies back into screenhouse coir trays!',
    tblHeaders: ['Tissue Culture Stage', 'Laboratory Process', 'Why Sterility Is Absolute'],
    tblRows: [
      ['1. Explant Surface Sterilization', 'Wash shoot tip cleanly in 70% alcohol + dilute bleach + sterile rinse', 'One tiny stray fungal spore grows fuzzy over rich sugar agar in 48 hrs killing shoots!'],
      ['2. Multiplication (`BAP` Cytokinin)', 'Microscopic tip forms clusters of dozens of tiny identical mini-shoots', 'Multiplies clean virus-free *Plantain*, *Yam*, *Pineapple* 100× faster than field suckers!'],
      ['3. Rooting (`IBA`) & Acclimatization', 'Move rooted shoots from 100% humid glass jars gently into mist screenhouses', 'Jar leaves lack thick waxy cuticles—sudden dry outdoor sun wilts them dead!']
    ],
    sec2: 'Remember why **Tissue-Culture Plantain Plantlets** command premium prices from serious Nigerian estates: every plant arrives **100% free of nematodes, weevils, and viruses** AND fruits uniformly in one synchronized harvest wave!',
    takeaways: [
      'Plant cell totipotency allows tiny sterilized shoot meristems to multiply rapidly on nutrient agar inside aseptic tissue culture labs.',
      'Tissue culture supplies certified virus-free, nematode-free clonal plantlets with uniform orchard maturity.'
    ],
    qs: [
      { q: 'Why do commercial Nigerian plantain and yam estates pay extra for certified Tissue-Culture (TC) nursery plantlets compared to digging old field suckers?', opts: ['TC plantlets never need sunlight', 'TC plantlets are guaranteed 100% free of soil nematodes, banana weevils, and systemic viruses while fruiting uniformly together', 'Field suckers taste salty', 'TC plants grow without water'], ans: 1, exp: 'Aseptic meristem micropropagation eliminates field pests and synchronizes harvest schedules cleanly.' },
      { q: 'Inside a tissue culture laboratory, why must delicate glass-jar plantlets be transferred gradually into humid misted shade trays ("Acclimatization / Hardening") before outdoor field planting?', opts: ['Glass makes roots grow black', 'Leaves grown in 100% humid sugar jars lack protective waxy cuticles and functional stomates, wilting fatally if dropped directly into dry sunny air', 'Jars freeze roots', 'Outdoor wind washes agar back in'], ans: 1, exp: 'Gradual humidity step-down allows new epicuticular wax formation and normal stomatal regulation.' }
    ]
  },
  {
    w: 9,
    title: 'Urban Vertical Farming & Commercial Microgreens for Chefs',
    subs: ['Growing Dense Nutrient-Packed *Radish, Sunflower, Mustard & Amaranth* Microgreens in 10 Days', 'Stackable LED Tower/Shelf Racks Inside Air-Conditioned City Flats', 'Clean Harvest Scissors & Zero-Soil Food-Grade Coconut/Jute Mats'],
    sum: 'Launching ultra-fast 10-day urban vertical microgreen operations serving Lagos, Abuja, and Port Harcourt hotels cleanly on stacked indoor racks.',
    sec1: 'Don’t own an acre of farmland? **Microgreens** turn a clean spare city room with **4-tier steel shelving and crisp daylight LED shop lights (`6,500 K`)** into a **7–12 day cash crop**! Unlike sprouted jar beans (`high bacterial risk in warm water`), **Microgreens** (`Red Amaranth, Mustard, Radish, Sunflower, Broccoli`) grow cleanly upright on thin **single-use sterile coco-coir mats or shallow food-grade trays**, snipped clean right above root lines with sanitized shears to deliver **4×–10× concentrated vitamins and crisp colour** straight onto city restaurant plates!',
    tblHeaders: ['Microgreen Step', 'Exact Timing / Spec', 'Chef Quality Standard'],
    tblRows: [
      ['Blackout Weighted Germination (Days 1–3)', 'Press stacked clean tray lightly (~1 kg) keeping seeds pressed into moist mat', 'Forces strong tall uniform upright stems rather than tangled curling shoots!'],
      ['Under Crisp 6,500K LED Lights (Days 4–10)', 'Water gently from BOTTOM tray ("Bottom-Watering!") keeping leaves dry', 'Never overhead-sprinkle dense microgreens—wet canopies trigger instant fuzzy white mold!'],
      ['Clean Dry Shear Harvest (Day 9–12)', 'Snip cleanly 5 mm above mat directly into breathable clamshell tubs', 'Zero soil grit; stays crisp 7–10 days inside clean kitchen chillers!']
    ],
    sec2: 'Always **bottom-water** mature microgreen trays (`pour clean water softly into lower tray edges`)—pouring overhead splashes soggy stems flat and triggers fatal damping-off collapse!',
    takeaways: [
      'Vertical microgreens reach crisp restaurant harvest in 7–12 days on compact indoor LED racks without acres of farmland.',
      'Bottom-watering once seedlings stand upright keeps dense tender canopies dry and free of gray damping-off mold.'
    ],
    qs: [
      { q: 'Once dense microgreen trays uncover into full LED lighting at Day 4, why do commercial urban growers strictly switch to "Bottom-Watering"?', opts: ['Top water freezes leaves', 'Pouring water straight into the base tray lets roots drink without soaking tightly packed stems, preventing rapid damping-off fungal rot', 'Roots live only on plastic lids', 'Lights evaporate water downward'], ans: 1, exp: 'Keeping crowded micro-canopies dry eliminates stagnant leaf-level moisture traps.' },
      { q: 'During Days 1–3 of microgreen germination, why do growers lay an empty weighted tray evenly atop sown seeds inside "blackout" darkness?', opts: ['Squash weak roots', 'Gentle uniform downward weight forces emerging stems to anchor firmly into the mat and stretch tall uniform crisp shoots', 'Dark trays heat soil to 60°C', 'Keep seeds dry completely'], ans: 1, exp: 'Weighted blackout mimics light soil pressure, improving seed-to-mat contact and straight uniform emergence.' }
    ]
  },
  {
    w: 10,
    title: 'Landscape Architecture: Contour Grading, French Drains & Planting Plans',
    subs: ['Grading Gentle Patio Slopes (`2% Slope Away From Walls!`)', 'Building Gravel-Wrapped Perforated French Drains Eliminating Muddy Pools', 'Layering Tall Canopy Trees -> Shrubs -> Groundcovers Cleanly'],
    sum: 'Planning residential and campus landscapes properly with 2% drainage grades, perforated French drains, and layered shade-to-sun planting blueprints.',
    sec1: 'Planting pricey *Royal Palms* and plush grass lawns inside a sunken compound without drainage turns every July rain into an ugly mosquito swamp! Always establish **Hardscape & Grading FIRST**: slope finished compound earth smoothly **`2%` (`2 cm drop every 1 metre`) AWAY from building walls**, install **Gravel + Perforated-Pipe French Drains** wrapped inside **Geotextile Fabric** along soggy border traps (`blocks clay mud from silting rocks!` ), and execute **Layered Softscape Blueprints (`Shade Trees -> Flowering Shrubs -> Border Groundcovers`)** drawn accurately to scale!',
    tblHeaders: ['Landscape Engineering Layer', 'Design Specification', 'Problem Prevented'],
    tblRows: [
      ['2% Surface Slope Grading', 'Drop soil surface 2 cm per 1 m outward away from foundations', 'Stops rainwater seeping into damp house walls & rotting garden beds!'],
      ['Geotextile-Wrapped French Drain', 'Perforated drain pipe bedded inside coarse granite gravel wrapped in non-woven fabric', 'Drains storm floods fast while geotextile blocks mud clogs forever!'],
      ['Sun-Shade Layering Plan', 'Sun-loving *Bougainvillea* sunny front; shade-loving *Dieffenbachia* under eaves', 'Plants stay vivid year-round instead of scorching or stretching dead!']
    ],
    sec2: 'NEVER lay bare crushed granite gravel drain trenches straight against wet clay without **non-woven Geotextile filter cloth**—within two rainy seasons fine mud washes inside plugging every stone void!',
    takeaways: [
      'Grade all compound landscape soils at a gentle 2% slope away from building walls before planting lawns or ornamental beds.',
      'Wrapping gravel French drains in permeable geotextile fabric prevents surrounding mud from clogging drainage voids over time.'
    ],
    qs: [
      { q: 'When installing an underground gravel-filled French drain across a soggy school lawn, why must coarse washed gravel be wrapped neatly inside permeable Geotextile fabric?', opts: ['Fabric adds nitrogen', 'Permeable cloth lets clear groundwater enter the gravel drain freely while blocking fine surrounding mud and clay from silting the rock spaces shut', 'Plastic keeps ALL water out completely', 'Fabric melts stones smooth'], ans: 1, exp: 'Geotextile filtration preserves long-term hydraulic void conductivity inside sub-surface drains.' },
      { q: 'Across a 10-metre paved walkway slope built at a clean 2% landscape drainage grade away from a school wall, how many centimetres lower should the far garden drain edge sit?', opts: ['2 cm lower', '10 cm lower', '20 cm lower', '200 cm lower'], ans: 2, exp: '2% of 10 metres (1,000 cm) = 20 cm vertical fall cleanly shedding stormwater away from walls.' }
    ]
  },
  {
    w: 11,
    title: 'Supervised SS 2 Practical: Air-Layer Marcotting, Sprayer Math & PHI',
    subs: ['Executing Clean 2.5 cm Bark Ring + Cambium Scrape + Foil-Wrapped Moss', 'Computing Exact Millilitre Tank Doses on Calibrated `15-L` Knapsacks', 'Auditing Fruit Maturity (`Climacteric` vs `Non-Climacteric`) & ZECC Bricks'],
    sum: 'Demonstrating complete SS 2 commercial horticulture fluency across air-layer propagation, sprayer calibration arithmetic, and food-safety compliance.',
    sec1: 'Teams rotate calmly across four high-skill SS 2 practical challenges: **(1) Execute a clean 2.5 cm marcot girdle (`remembering to scrape slimy green cambium completely!` ) wrapped snugly in damp coir and silver foil**; **(2) Solve a live 100 m² clean-water sprayer calibration card (`litres/ha` + exact ml cylinder measure)**; **(3) Assign PHI lock flags accurately**; and **(4) Audit a mock ZECC brick-and-sand setup (`spotting unsealed pores vs illegal painted bricks!`)**!',
    tblHeaders: ['SS 2 Practical Check', 'Pass Criterion', 'Zero-Tolerance Fault'],
    tblRows: [
      ['Marcot Girdle & Wrap', 'Clean 2.5 cm peel, scraped green cambium, wrung moss, tight seal + foil', 'Leaving green cambium unscraped or skipping sun-shielding foil'],
      ['Calibration Cylinder', 'Accurate `L/ha` math + clean dedicated measuring graduate + PPE gloves', 'Guessing capfuls or blowing clogged nozzles by mouth!'],
      ['Post-Harvest / PHI Check', 'Correct Climacteric vs Non-Climacteric sorting + exact PHI unlock date', 'Using illegal Carbide stones or chilling bananas at 2°C!']
    ],
    sec2: 'Present your completed **GlobalG.A.P. Spray & Harvest Traceability Record Sheet** neatly signed beside your calibrated cylinder!',
    takeaways: [
      'Clean cambium scraping and calibrated millilitre sprayer dosing protect yields, operators, and export MRL compliance.',
      'ZECC evaporative cooling and non-climacteric harvest maturity prevent massive pre-market waste.'
    ],
    qs: [
      { q: 'During the SS 2 marcot inspection, why does an examiner test the exposed wood ring lightly with a clean fingernail before approving the wrap?', opts: ['Check tree taste', 'To verify the slippery green cambium layer has been cleanly scraped down to firm white wood so the bark cannot simply bridge back without rooting', 'Scratch out roots', 'Paint silver glue'], ans: 1, exp: 'Incomplete cambium removal lets phloem callus heal straight over the gap without initiating roots.' },
      { q: 'An examiner presents two sample harvest crates: unripe green sweet oranges vs firm breaker-pink tomatoes. Why will ONLY the tomato crate sweeten and colour acceptably over the next 4 days at 20°C?', opts: ['Oranges hate baskets', 'Tomato is Climacteric and continues starch/ripening changes off the vine, whereas Sweet Orange is Non-Climacteric and cannot generate extra sugar post-harvest', 'Oranges lack calcium', 'Tomatoes absorb nitrogen from air'], ans: 1, exp: 'Climacteric vs non-climacteric harvest physiology dictates timing strictly.' }
    ]
  },
  {
    w: 12,
    title: 'SS 2 Orchard, Cold-Chain & Export Safety Consolidation',
    subs: ['Reviewing Triangular Orchard Pits, Marcotting & PGRs (Zero Carbide!)', 'Consolidating ZECC Bricks, Climacteric Science, Calibration Math & PHI/MRLs', 'Previewing SS 3 Automated Solenoid Drip, Soil Lab Reports & Bankable Capstone!'],
    sum: 'Completing SS 2 orchard architecture, cold-chain preservation, and GlobalG.A.P. export standards cleanly ahead of final-year SS 3 precision systems.',
    sec1: 'Across SS 2 Term 2, you stepped cleanly into **commercial orchard management and food-safe post-harvest systems**: calculating **15% denser triangular orchard layouts**, crafting **air-layered marcots**, applying **Auxins & natural Ethylene** while fiercely rejecting toxic **Calcium Carbide**, running **10–15°C cooler Brick-and-Sand ZECCs**, sorting **climacteric vs non-climacteric produce**, calculating exact **knapsack sprayer `ml` doses**, defending **GlobalG.A.P. MRL/PHI compliance**, exploring **sterile Tissue Culture & indoor LED Microgreens**, and grading **2% geotextile French drains**!',
    tblHeaders: ['SS 2 Commercial Pillar', 'Mastered Rule', 'SS 3 Final Year Horizon'],
    tblRows: [
      ['Orchard & Clonal Tech', 'Triangular +15%, Scraped Marcot cambium, PGRs (zero Carbide)', 'Precision automated drip solenoid timers & soil lab prescriptions'],
      ['Post-Harvest & Cold Chain', 'ZECC unpainted red bricks + sand, Non-chilling `>12°C`, Climacteric split', 'Export container cold-chain compliance & dry hibiscus/ginger QC'],
      ['Safety & Urban Agro', '100 m² sprayer calibration, PHI/MRL logs, Vertical bottom-watered LEDs', 'Commercial greenhouse P&L cash-flow & WAEC Capstone pitch']
    ],
    sec2: 'You now hold every tool required for **SS 3 Precision Agro-Systems, Soil Lab Diagnostics, NAQS Export Laws, and Commercial Enterprise Banking!**',
    takeaways: [
      'True commercial horticulture unites triangular orchards, non-toxic post-harvest cooling, calibrated spraying, and GlobalG.A.P. traceability.',
      'SS 3 integrates automated sensor irrigation, soil lab interpretation, seed certification law, and WAEC enterprise mastery.'
    ],
    qs: [
      { q: 'Which two combined SS 2 post-harvest practices cut waste dramatically on an off-grid Nigerian mango and tomato estate without breaking food safety rules?', opts: ['Forcing green mangoes yellow with Calcium Carbide inside painted plastic boxes', 'Harvesting climacteric produce cleanly at firm mature stage into smooth crates held inside an unpainted red-brick wet-sand ZECC while strictly observing PHI wait days', 'Chilling ripe mangoes down to 2°C beside frozen fish', 'Spraying double uncalibrated chemical doses right before market pickup'], ans: 1, exp: 'Physiological timing, unpainted evaporative cooling, and PHI discipline maximize clean quality safely.' },
      { q: 'As SS 2 students advance into SS 3 Precision Agro-Systems, which skill upgrades manual knapsack spraying and nursery watering to automated farm scale?', opts: ['Throwing out meters completely', 'Coupling soil-moisture tensiometers with programmable solenoid valves and laboratory soil prescription dosing', 'Planting trees upside down', 'Skipping windbreaks'], ans: 1, exp: 'Sensor-driven automation and lab-prescribed nutrition scale precision efficiency across commercial estates.' }
    ]
  }
];

const SS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Automated Drip Scheduling With Soil Tensiometers & Solenoid Valves',
    subs: ['Reading Root Moisture Suction (`kPa` / Centibars) Instead of Guessing', 'Connecting `24V AC` Latching Solenoid Valves & Multi-Zone Irrigation Timers', 'Pulse Irrigation ("Little & Often") Inside Shallow Container Coir Bags'],
    sum: 'Automating multi-hectare greenhouses and orchards using electronic timers, 24V solenoid valves, and soil-moisture tensiometer triggers.',
    sec1: 'Flooding a 2-hectare orchard all at once drops pump pressure flat and drowns close rows while starving far hills! Commercial estates divide farms into clean **Zones** switched sequentially by **`24V` Solenoid Valves** wired to a **Programmable Irrigation Controller**. Even smarter, placing a simple **Soil Tensiometer** (`measuring root suction in Centibars / kPa`) in the root zone reveals exact crop thirst: **`10–25 kPa` = comfortable moist capacity**; when suction rises past **`35–45 kPa`**, open the solenoid valve automatically (`and switch cleanly off BEFORE drainage wastes fertilizer!` ). Inside fast-draining greenhouse coir bags, apply **Pulse Irrigation (`3–5 short 4-minute pulses daily`)** rather than one giant flood!',
    tblHeaders: ['Automation Component', 'Operational Role', 'Precision Benefit'],
    tblRows: [
      ['24V Solenoid Valve Zone', 'Electrically opens/closes Zone A, B, C sequentially from 1 pump', 'Allows compact efficient pumps to feed huge farms cleanly at uniform pressure'],
      ['Root Tensiometer (`kPa`)', 'Measures exact physical force roots exert pulling soil moisture', 'Eliminates wasteful calendar over-watering during cloudy cool weeks!'],
      ['Pulse Drip Scheduling', 'Short frequent daytime cycles (`e.g., 9 AM, 11 AM, 1 PM, 3 PM`)', 'Matches mid-afternoon peak transpiration without flooding coir oxygen out']
    ],
    sec2: 'NEVER open every irrigation zone simultaneously on a single pump—**zone switching keeps line pressure crisp so the farthest corner emitter drips evenly!**',
    diagram: 'horticulture-drip-graft',
    takeaways: [
      'Sequential 24V solenoid zones maintain balanced hydraulic pressure across large multi-block farms from one main pump.',
      'Soil tensiometers measure actual root-pull suction (kPa), triggering irrigation only when roots genuinely demand moisture.'
    ],
    qs: [
      { q: 'Why do commercial greenhouse vegetable farms run 4–5 short "Pulse Irrigation" cycles during bright daylight hours rather than flooding coir grow-bags once deeply every 3 days?', opts: ['Pipes melt if run 20 minutes straight', 'Container coir holds limited air/water volume; short pulses keep moisture and nutrient EC steady right through peak noon heat without flushing oxygen or fertilizer down the drain', 'Tomatoes sleep all afternoon', 'Pulses remove calcium'], ans: 1, exp: 'High-frequency small fertigation pulses stabilize both root-zone water availability and dissolved oxygen.' },
      { q: 'On a soil-moisture Tensiometer installed in a garden clay-loam bed, what does a steadily climbing vacuum gauge reading (e.g., rising from 15 kPa toward 55 kPa) indicate?', opts: ['Roots are drowned underwater', 'Soil moisture is drying down tightly so roots must exert much harder suction force to drink, signalling time to trigger irrigation', 'Fertilizer EC dropped to zero', 'Earthworms broke the tube'], ans: 1, exp: 'Higher kPa tension corresponds directly to depleting plant-available soil water.' }
    ]
  },
  {
    w: 2,
    title: 'Greenhouse Enterprise Finance: Break-Even, Yield Curves & Cash Flow',
    subs: ['Distinguishing CapEx (Greenhouse Steel/Drip) vs OpEx (Seeds/Power/Staff)', 'Computing Break-Even Kilograms Per Crop Cycle (`Fixed ÷ Contribution Margin`)', 'Managing Seasonal Tomato Market Price Gluts vs Scarcity Timing!'],
    sum: 'Modelling honest commercial greenhouse cash flows, break-even harvest targets, and timing planting dates to hit peak market prices.',
    sec1: 'Shinier steel greenhouses don’t guarantee automatic wealth—poor **Price-Window Timing** ruins careless farms! In Nigeria, open-field Northern rain-fed tomatoes crash prices (`Glut!`) around **December–February**, while wet rainy shortages drive prices sky-high (`3×–5× higher!`) between **May and September**! Smart protected farms time transplanting **12 weeks ahead of peak rainy scarcity**, compute **`Unit Contribution Margin = Price/kg − Variable Cost/kg`**, and verify exact **Break-Even Volume (`Fixed Cycle Overhead ÷ Unit Contribution Margin`)** BEFORE borrowing bank loans!',
    tblHeaders: ['Financial Metric', 'Worked Example (`500 m²` Greenhouse Tomato)', 'Decision Insight'],
    tblRows: [
      ['Cycle Variable Costs (`OpEx`)', 'Hybrid seeds, coir top-up, Tank A/B salts, crates, labour = ₦1,200,000', 'Divided across expected 4,000 kg yield = ₦300/kg variable cost'],
      ['Contribution Margin (`@ ₦1,100/kg`)', '`₦1,100 − ₦300 = ₦800/kg` contribution toward overhead/profit', 'If glut price drops to ₦280/kg, every sold kilo loses money (`₦-20/kg`)!!'],
      ['Break-Even Yield (`Fixed = ₦800k`)', '`₦800,000 ÷ ₦800/kg = 1,000 kg` minimum to cover cycle costs', 'Remaining 3,000 kg generates clean ₦2,400,000 net operating surplus!']
    ],
    sec2: 'NEVER evaluate a farm purely on optimistic "best-case price" spreadsheets—stress-test every business plan at **conservatively low market prices AND 20% lower yield**!',
    takeaways: [
      'Timing protected greenhouse harvests cleanly to coincide with seasonal open-field scarcity multiplies net farm profitability.',
      'Break-even harvest equals Fixed Cycle Costs divided by Unit Contribution Margin (Selling Price minus Variable Cost per kg).'
    ],
    qs: [
      { q: 'A greenhouse pepper farm incurs ₦600,000 in fixed cycle overhead/depreciation and ₦400/kg in variable harvest/nutrient costs. If clean Grade-A bell peppers sell steadily at ₦1,600/kg, what is the Break-Even harvest weight?', opts: ['375 kg', '500 kg', '1,000 kg', '1,500 kg'], ans: 1, exp: 'Contribution Margin = ₦1,600 − ₦400 = ₦1,200/kg; Break-even = ₦600,000 ÷ ₦1,200 = 500 kg.' },
      { q: 'Why do savvy Nigerian greenhouse operators deliberately schedule major hybrid tomato transplanting so fruiting peaks between May and September rather than January?', opts: ['Greenhouses freeze in January', 'Open-field seasonal gluts depress January prices sharply, whereas rainy-season open-field blight shortages command 3×–5× higher prices in May–September', 'Tomatoes hate Harmattan sunshine', 'Solenoid timers fail in dry weather'], ans: 1, exp: 'Protected screenhouses enable profitable counter-seasonal cropping when open-field supply collapses.' }
    ]
  },
  {
    w: 3,
    title: 'Interpreting Laboratory Soil Test Reports & Prescription Dosing',
    subs: ['Sampling Representative Composite Soil Cores (`W-Pattern`, `0–20 cm` Depth)', 'Reading Lab `ppm` (`mg/kg`) Values for Available P, K, Ca, Mg & Boron', 'Converting Lab Recommendation (`kg N/ha`) Into Actual Fertilizer Bag Counts!'],
    sum: 'Collecting composite soil cores accurately and translating laboratory `ppm` soil test reports into exact fertilizer bag orders.',
    sec1: 'Guessing fertilizer bags wastes up to 40% of input budgets! Walk fields in a clean **W-pattern** taking **15 clean `0–20 cm` soil cores** away from manure piles/paths, mix them cleanly inside a plastic bucket (`never galvanized metal buckets when testing Zinc!!`), and submit **500 g** to an accredited agro-lab. When results return showing **`Available Phosphorus = 6 ppm (Low; target > 20 ppm)`** and recommending **`60 kg P₂O₅/ha`**, convert accurately: **`Bag Weight = Needed Nutrient ÷ (% Nutrient in Bag)`** — e.g., using **SSP (`18% P₂O₅`)**: **`60 ÷ 0.18 = 333 kg/ha` (~`6.7 × 50 kg` bags)**!',
    tblHeaders: ['Lab Soil Metric', 'Low Warning Threshold', 'Prescription Action'],
    tblRows: [
      ['Organic Carbon / Matter', '< 1.0% (Sandy depleted soil)', 'Apply 10–15 tons/ha cured compost/farmyard manure + cover crops'],
      ['Available Phosphorus (`Bray-1 P`)', '< 10 ppm (`mg/kg`)', 'Apply Single Superphosphate (`SSP 18%`) or DAP banded near root depth'],
      ['Boron (`B` Trace)', '< 0.3 ppm (`causes hollow broccoli stems & cracked okra!`)', 'Add ultra-precise tiny Borax trace spray (`NEVER overdose — Boron turns toxic fast!` )']
    ],
    sec2: 'Double-check container rules on sampling day: **clean plastic buckets & wooden spades prevent false Zinc and Iron contamination** inside delicate micronutrient lab tests!',
    takeaways: [
      'Take 15–20 W-pattern cores mixed in clean plastic buckets to obtain a representative composite soil sample.',
      'Calculate exact fertilizer weight required by dividing target nutrient kg/ha by the decimal percentage active grade in the fertilizer bag.'
    ],
    qs: [
      { q: 'When collecting soil cores for a laboratory micronutrient analysis (including Zinc and Iron), why do agronomists forbid mixing cores inside old rusty metal buckets or galvanized zinc pails?', opts: ['Metal kills soil bacteria instantaneously', 'Tiny invisible metal filings scraped off galvanized or rusty pails falsely spike Zinc and Iron laboratory readings', 'Plastic adds phosphorus', 'Metal turns clay alkaline'], ans: 1, exp: 'Trace metal container contamination severely distorts parts-per-million micronutrient assays.' },
      { q: 'A soil laboratory prescribes 45 kg of Nitrogen (N) per hectare for a large vegetable estate. How many kilograms of Urea fertilizer (containing 46% N) are needed cleanly per hectare?', opts: ['~20.7 kg', '~45 kg', '~97.8 kg (roughly two 50 kg bags)', '~450 kg'], ans: 2, exp: 'Required Urea = 45 kg ÷ 0.46 ≈ 97.8 kg per hectare.' }
    ]
  },
  {
    w: 4,
    title: 'Export Packaging, Moisture % & Cold-Chain Logistics for Nigerian Produce',
    subs: ['Meeting International Moisture (`< 10%` Dried Ginger/Hibiscus) & Zero Aflatoxin Rules', 'Maintaining Unbroken Cold Chain (`Packhouse -> Reefer Van -> Airport Chill`)', 'Phytosanitary Sealing & Moisture Condensation Control in Air Freight'],
    sum: 'Preparing high-value Nigerian horticultural exports (`Zobo Hibiscus`, dried split Ginger, fresh Chillies, Mangoes) for strict European and Gulf inspection.',
    sec1: 'Nigeria commands massive export potential in **dried *Hibiscus sabdariffa* (`Zobo` calyces), split dry Ginger, fresh *Habanero* chillies, and Mangoes**—yet poor post-harvest drying or broken cold chains ruin whole shipments! For dried exports, dry off bare dirt onto **raised clean solar mesh tables** down strictly below **`10%–12%` moisture** so carcinogenic **Aflatoxin molds** cannot grow inside sealed export sacks! For fresh air-freighted mangoes/chillies, maintain an **unbroken cold chain** right from pre-cooling packhouse through refrigerated airport vans—because **one warm 3-hour tarmac delay sweats condensation inside boxes, sparking instant cargo rot**!',
    tblHeaders: ['Export Produce Line', 'Critical Acceptance Metric', 'Reason for Border Rejection'],
    tblRows: [
      ['Dried Red *Hibiscus* (`Zobo`) / Ginger', 'Moisture `< 10–12%`; zero rodent hair/sand; raised-rack dried', 'Sand grit, high moisture mold & insect fragments fail border labs'],
      ['Fresh Export *Habanero* / Green Beans', 'Unbroken `8–12°C` cold chain + clean breathable carton vents', 'Warm tarmac sweating breeds mold + MRL pesticide fails!'],
      ['Export Mango (*Julie* / *Kent*)', 'Hot-water fruit-fly treatment (`46°C`) + uniform blemish-free carton', 'One hidden fruit-fly maggot triggers entire EU shipment quarantine burn!']
    ],
    sec2: 'NEVER dry export *Hibiscus* or Ginger straight on roadside bare tarmac asphalt—exhaust soot, stones, and stray animals fail foreign food-safety audits immediately!',
    takeaways: [
      'Dry hibiscus and ginger cleanly on raised solar racks below 10–12% moisture to stop toxic mycotoxin/aflatoxin mold growth.',
      'Maintaining an uninterrupted cold chain from packhouse to cargo bay prevents condensation sweating and rapid transit decay.'
    ],
    qs: [
      { q: 'Why do export buyers strictly insist that Nigerian growers dry split Ginger and Hibiscus (Zobo) calyces on raised clean solar mesh tables rather than bare roadside soil or asphalt?', opts: ['Meshes dye ginger bright red', 'Bare soil and tar contaminate edible exports with grit, heavy exhaust soot, livestock faeces, and mycotoxin-producing fungal spores', 'Raised tables keep ginger wet', 'Soil slows air movement too fast'], ans: 1, exp: 'Elevated clean mesh surfaces maximize airflow drying while eliminating physical, fecal, and microbiological contamination.' },
      { q: 'Why does leaving chilled fresh export peppers sitting unrefrigerated on a hot sunny airport tarmac for 4 hours destroy their shelf life even if reloaded into a cold plane afterward?', opts: ['Sunlight drains red colour', 'Warm ambient moisture condenses instantly onto cold pepper skins ("sweating"), triggering rapid fungal soft rot inside cardboard export cartons', 'Chilled boxes weigh triple', 'Airplanes reject dry peppers'], ans: 1, exp: 'Breaking the cold chain promotes surface condensation and irreversible microbial spoilage.' }
    ]
  },
  {
    w: 5,
    title: 'Seed Certification, Quarantine Inspection (NAQS) & Varietal Purity',
    subs: ['Roles of Nigeria’s **NASC** (Seed Quality Labels) & **NAQS** (Quarantine Biosecurity)', 'Understanding Breeder -> Foundation -> Certified Seed Generations', 'Why Smuggling Uninspected Foreign Cuttings Risks National Crop Pandemics!'],
    sum: 'Operating legally within Nigeria’s seed certification (**NASC**) and agricultural quarantine (**NAQS**) biosecurity frameworks.',
    sec1: 'Why can’t a traveller simply tuck exciting foreign mango budwood or citrus cuttings inside luggage straight off an international flight? Because **ONE invisible exotic scale bug or virus inside a smuggled cutting** can wipe out **millions of Nigerian farms (`like Cassava Brown Streak or Tomato Leafminer *Tuta absoluta*`!)**! Inside Nigeria, **NAQS (`Nigeria Agricultural Quarantine Service`)** inspects cross-border plant imports/exports and issues official **Phytosanitary Certificates**—while **NASC (`National Agricultural Seeds Council`)** certifies legal seed bags carrying authentic **Blue NASC Scratch/Certification Tags** proving purity (`>= 98%`) and verified germination!',
    tblHeaders: ['Regulatory Agency / Class', 'Primary National Mandate', 'Farmer & Nursery Check'],
    tblRows: [
      ['NASC (`National Agricultural Seeds Council`)', 'Polices domestic seed quality; cracks down on fake dyed market dust seeds', 'Buy sealed sachets/bags carrying verified **NASC Certification Tags**!'],
      ['NAQS (`Nig. Agric. Quarantine Service`)', 'Cross-border plant pest protection & Export Phytosanitary Certificates', 'Inspects nursery imports & certifies clean export mango/hibiscus/ginger!'],
      ['Certified Seed Generation Chain', '**Breeder -> Foundation -> Certified Seed** (`final farmer grade`)', 'Avoid saving F2 seed from expensive **F1 Hybrids**—F2 offspring split weak & mixed!']
    ],
    sec2: 'Explain the famous **F1 Hybrid Seed Rule** cleanly to clients: saving seeds out of gorgeous **F1 Hybrid Tomatoes** yields disappointing patchy uneven weak plants in the second generation (`F2 segregation`)—only **Open-Pollinated (`OPV`)** heirloom varieties breed true from saved farm seed!',
    takeaways: [
      'NASC regulates certified domestic seed germination and varietal purity, while NAQS enforces import/export phytosanitary quarantine.',
      'Replanting seeds saved from F1 hybrid vegetables causes genetic segregation (F2), losing hybrid yield and uniformity.'
    ],
    qs: [
      { q: 'Which Nigerian federal agency inspects plant shipments at ports and borders while issuing mandatory Phytosanitary Certificates required before fresh vegetables or hibiscus leave for export?', opts: ['FRSC', 'Nigeria Agricultural Quarantine Service (NAQS)', 'NAFDAC Beauty Desk', 'JAMB'], ans: 1, exp: 'NAQS acts as Nigeria’s official National Plant Protection Organization for import/export quarantine.' },
      { q: 'Why do tomato growers buying expensive "F1 Hybrid" seeds avoid saving seeds from harvested F1 fruits to plant next season?', opts: ['F1 fruits are completely poisonous', 'First-generation F1 hybrids segregate genetically in F2 offspring, producing uneven smaller yields and mixed resistance instead of true parent performance', 'Saved seeds turn blue', 'F1 seeds refuse water'], ans: 1, exp: 'Uniform hybrid vigour (heterosis) breaks down unpredictably upon F2 sexual segregation.' }
    ]
  },
  {
    w: 6,
    title: 'Climate-Smart Horticulture: Biochar, Rainwater Harvesting & Drought Mulches',
    subs: ['Pyrolyzing Crop Stalks Cleanly Into Porous Carbon **Biochar** (`"Carbon Sponge!"`)', 'Charging Raw Biochar With Compost/Compost Tea Before Spreading!', 'Roof Rain-Harvesting Cisterns + Sunken Zai Planting Pits'],
    sum: 'Building drought-resilient climate-smart horticultural farms via charged porous Biochar, roof catchment tanks, and dryland micro-basins.',
    sec1: 'Erratic dry spells and fierce storms punish brittle compacted soils! Slow-burning crop husks, cocoa pods, or pruning twigs in **low-oxygen pyrolysis drums** produces lightweight black **Biochar**—a microscopic **honeycomb carbon lattice lasting centuries in soil**, holding moisture AND raising CEC permanently! **CRITICAL STEP:** NEVER spread dry uncharged fresh biochar straight onto vegetable beds (`it acts like an empty sponge sucking Nitrogen out temporarily!`); **charge biochar first by soaking it 2 weeks inside compost piles or rich compost tea** before tilling gently into soils!',
    tblHeaders: ['Climate-Smart Tech', 'How It Beats Drought/Storms', 'Implementation Tip'],
    tblRows: [
      ['Charged Biochar (`1–2 kg/m²`)', 'Micro-pores shelter beneficial fungi + hold moisture/cations for decades', 'MUST pre-charge inside compost/manure slurry BEFORE field soil mixing!'],
      ['Greenhouse Roof Gutter Cisterns', 'Captures thousands of clean low-EC rainwater litres off poly roofs!', 'First-flush diverter pipes clear dusty bird/leaf roof wash before filling main tank'],
      ['Half-Moon / Zai Micro-Basins', 'Catches sudden rare storm runoff straight around each tree/okra pit', 'Concentrates rare rain and cured compost directly beside living roots']
    ],
    sec2: 'Pair **Greenhouse Roof Gutters directly into 10,000-Litre Covered Tanks**—rainwater delivers naturally ultra-low **`< 0.05 mS/cm` EC**, ideal for precision fertigation!',
    takeaways: [
      'Biochar increases soil water-holding capacity and CEC permanently, but must be pre-charged with nutrients/compost before planting.',
      'Harvesting low-EC greenhouse roof rainwater slashes groundwater pumping costs and provides spotless fertigation water.'
    ],
    qs: [
      { q: 'Why must freshly pyrolyzed dry Biochar be "charged" inside active compost or nutrient tea for 1–2 weeks before digging it directly into vegetable seedbeds?', opts: ['Biochar explodes in dry soil', 'Empty microscopic biochar pores initially adsorb available soil Nitrogen and moisture aggressively, temporarily starving tender seedlings unless pre-loaded cleanly first', 'Charging dissolves all carbon away', 'Dry biochar attracts whiteflies'], ans: 1, exp: 'Pre-inoculating biochar with compost nutrients and microbes eliminates temporary nitrogen immobilization.' },
      { q: 'Why is clean harvested rainwater piped off a greenhouse roof often even better for Tank A/B hydroponic mixing than salty coastal borehole water?', opts: ['Rainwater contains NPK 15-15-15', 'Rainwater exhibits near-zero background salinity (EC < 0.05 mS/cm), leaving full control for precise fertilizer salt dosing', 'Borehole water freezes at 20°C', 'Rainwater prevents plant photosynthesis'], ans: 1, exp: 'Ultra-low baseline EC gives growers exact control over hydroponic and fertigation formulations.' }
    ]
  },
  {
    w: 7,
    title: 'Integrating Black Soldier Fly (BSF) Frass & Vermicompost Fertilizers',
    subs: ['Circular Agro-Waste: Feeding Rotten Farm Tomatoes to BSF Larvae -> Poultry Feed + **Frass Fertilizer!**', 'Curing Nutrient-Rich Red-Wiggler **Vermicompost** (`Worm Castings`)', 'Chitin Bio-Stimulants Boosting Plant Immune Responses Naturally'],
    sum: 'Closing farm waste loops profitably by converting culled fruit waste into high-protein livestock larvae and immune-boosting BSF Frass & Vermicompost.',
    sec1: 'Nothing goes to waste on an integrated Nigerian farm! Rotten unsold market tomatoes and cabbage trimmings feed **Black Soldier Fly (`*Hermetia illucens*`) larvae** cleanly in 14 days—producing high-protein poultry/catfish feed PLUS dry powdery **BSF Frass (`insect manure + shed larval chitin skins`)**! Amazing science: residual **Chitin** inside BSF Frass triggers crops to switch ON natural internal **immune defence enzymes** against fungal attack! Alongside **Vermicompost (`red-wiggler worm castings rich in soluble humus & beneficial microbes`)**, these biological amendments transform worn gardens cleanly without synthetic dependency!',
    tblHeaders: ['Circular Bio-Input', 'Biological Source', 'Extra Horticultural Benefit'],
    tblRows: [
      ['Black Soldier Fly (`BSF`) Frass', 'Residue + shed chitin skins after BSF larvae digest kitchen/fruit waste', 'Balanced NPK (~3-2-2) + natural Chitin stimulates plant disease immunity!'],
      ['Vermicompost (`Worm Castings`)', 'Soft non-smelly humus passed cleanly through composting earthworms', 'Packed with soluble enzymes, auxin humic acids & gentle zero-burn starter nutrition'],
      ['Zero-Waste Integration', 'Horticulture culls -> BSF Larvae -> Livestock -> Poultry/Frass -> Crops!', 'Turns ugly rotten waste liabilities straight into twin revenue streams']
    ],
    sec2: 'Just like poultry manure, **cure fresh moist BSF Frass cleanly for 2–3 weeks (`or mix gently <= 10% into potting mixes`)** before sowing delicate seeds directly!',
    takeaways: [
      'Black Soldier Fly (BSF) larvae recycle rotten market vegetables into livestock protein and valuable Frass bio-fertilizer.',
      'Chitin present in BSF frass stimulates natural systemic plant resistance alongside rich worm-casting vermicompost.'
    ],
    qs: [
      { q: 'Beyond supplying organic Nitrogen and Phosphorus, what unique biological component inside Black Soldier Fly (BSF) Frass fertilizer actively primes garden crops to resist fungal and pest attack?', opts: ['Industrial bleach traces', 'Natural insect Chitin from shed larval skins, which stimulates plant defense enzymes', 'Pure table salt', 'Heavy lead particles'], ans: 1, exp: 'Chitin triggers systemic pattern-recognition defense pathways inside plant tissues.' },
      { q: 'How does linking a school vegetable garden cleanly with a Livestock Farming unit via BSF recycling improve total farm economics?', opts: ['Cuts all sunshine out', 'Unmarketable tomato/leaf culls feed BSF larvae for free chicken/fish protein while returning rich sanitized BSF frass fertilizer back to beds', 'Eliminates irrigation water', 'Replaces grafting knives'], ans: 1, exp: 'Circular nutrient recovery slashes external feed and chemical fertilizer expenditures simultaneously.' }
    ]
  },
  {
    w: 8,
    title: 'Managing Biological Control Agents: *Trichoderma*, *Beauveria* & Predators',
    subs: ['Using Beneficial *Trichoderma harzianum* Fungi Against *Fusarium* Root Rot', 'Entomopathogenic *Beauveria bassiana* Infecting Thrips & Whiteflies', 'Keeping Chemical Fungicides Separate From Beneficial Living Microbes!'],
    sum: 'Deploying commercial living biological fungi (*Trichoderma*, *Beauveria*) and predatory mites safely without killing them with harsh chemical sprays.',
    sec1: 'Modern global horticulture fights bad microbes using **friendly bodyguard microbes**! Coating seeds or drenching nursery roots with beneficial **`*Trichoderma harzianum*`** wraps tender roots in a living fungal shield that eats competing *Fusarium* and *Pythium* pathogens! Similarly, spraying **`*Beauveria bassiana*`** spores at cool dusk infects sap-sucking **Thrips, Whiteflies, and Weevils** naturally—leaving humans and bees unharmed! **GOLDEN RULE:** Because *Trichoderma* and *Beauveria* ARE living fungi, **NEVER mix them inside a sprayer tank with chemical fungicides (`e.g., Mancozeb / Copper`)** or you kill your own biological allies instantly!',
    tblHeaders: ['Bio-Control Agent', 'Organism Type', 'Target Enemy & Usage Rule'],
    tblRows: [
      ['*Trichoderma harzianum* / *viride*', 'Beneficial root-colonizing fungus', 'Outcompetes *Fusarium* & *Pythium* root rot; drench early in clean soil/coir!'],
      ['*Beauveria bassiana*', 'Entomopathogenic (insect-killing) fungus', 'Colonizes Whiteflies, Aphids & Thrips cuticles at dusk (`humid cool air helps!` )'],
      ['*Bacillus thuringiensis* (`Bt`)', 'Beneficial spore-forming bacterium', 'Targets leaf-eating caterpillars & *Tuta absoluta* moth larvae cleanly without harming bees!']
    ],
    sec2: 'Store living *Trichoderma* and *Bt* packs strictly **cool (`never baking inside hot tin sheds` )**, check **Expiry Dates**, and rinse copper/fungicide residues completely out of tanks before loading bio-agents!',
    takeaways: [
      'Beneficial Trichoderma colonizes root surfaces to crowd out Fusarium rot, while Bt and Beauveria target caterpillars and sap-suckers selectively.',
      'Never tank-mix living fungal bio-controls with synthetic chemical fungicides or expose biologicals to hot direct sun.'
    ],
    qs: [
      { q: 'Why must growers NEVER mix living Trichoderma or Beauveria bassiana biological powders into the same sprayer tank alongside synthetic copper or systemic fungicides?', opts: ['Sprayer turns purple solid', 'Chemical fungicides rapidly kill the beneficial living Trichoderma and Beauveria fungal spores before they can protect the crop', 'Water freezes solid', 'Caterpillars grow wings faster'], ans: 1, exp: 'Fungal biocontrol agents share biological sensitivity to broad-spectrum chemical fungicides.' },
      { q: 'Which well-known selective biological spray targets chewing caterpillars (like tomato leafminer larvae) in the gut while leaving adult honeybees and ladybird beetles unharmed?', opts: ['Welding Calcium Carbide', 'Bacillus thuringiensis (Bt)', 'Paraquat herbicide', 'Raw engine oil'], ans: 1, exp: 'Bt Cry proteins act specifically within alkaline caterpillar midguts cleanly.' }
    ]
  },
  {
    w: 9,
    title: 'WAEC / NECO Specimen Sprint: Equipment, Seeds & Pest ID',
    subs: ['Rapid Identification: Grafting Knife, Secateurs, Refractometer, Tensiometer & EC Pen', 'Diagnosing Common Nutrient Deficiencies (`Old Leaf Nitrogen` vs `New Leaf Calcium/Iron`)', 'Spotting Pest Specimens (*Tuta absoluta*, Aphid, Red Spider Mite, Weevil)'],
    sum: 'Sharpening exam speed on official WAEC/NECO Specimen Identification tables—matching tools, deficiency patterns, and crop pests accurately.',
    sec1: 'National practical exams score fast accuracy on **Specimen Stations A–H**! Master the fast **Nutrient Mobility Diagnostic Key** immediately: if a symptom strikes **OLD LOWER LEAVES FIRST** (`uniform pale yellow`), the nutrient is **Mobile** inside plants (**Nitrogen, Phosphorus, Potassium, Magnesium** — plant steals old lower stores to save baby tops!); if damage hits **YOUNG UPPER SHOOTS FIRST** (`blossom rot / burnt new tips / yellow veins at top`), the nutrient is **Immobile** (**Calcium, Iron, Boron** — stuck down below!).',
    tblHeaders: ['Specimen / Diagnostic Clue', 'Precise Exam Identification', 'Correct Exam Justification'],
    tblRows: [
      ['Handheld Optical Brix Refractometer', 'Measures fruit juice `% Sugar (Total Soluble Solids °Brix)`', 'Grades melon/pineapple/tomato sweetness objectively at harvest!'],
      ['Mobile Deficiency (`Lower Old Leaves Yellow`)', 'Nitrogen (`uniform V/entire pale`) or Magnesium (`interveinal yellow`)', 'Mobile elements translocate upward into growing meristems'],
      ['Immobile Deficiency (`Young Top Shoot / Fruit Base`)', 'Calcium (`Blossom-End Rot`) or Iron (`interveinal yellow top leaves`)', 'Immobile elements cannot relocate upward from mature leaves']
    ],
    sec2: 'Also practise identifying tiny **Red Spider Mites** quickly by holding a white sheet of paper beneath stippled bronze tomato leaves and tapping gently—tiny moving red dots streak across clean paper!',
    takeaways: [
      'Mobile nutrient deficiencies (N, P, K, Mg) show first on older lower leaves; immobile deficiencies (Ca, Fe, B) appear first on young upper shoots and fruits.',
      'A hand refractometer measures Total Soluble Solids (°Brix) to verify fruit sweetness at commercial harvest.'
    ],
    qs: [
      { q: 'During a WAEC practical specimen walk, a tomato plant displays bright green healthy lower mature leaves, yet its newest emerging upper shoot leaves show pale yellow blades with crisp dark-green veins. Which class of deficiency is indicated?', opts: ['Mobile Nitrogen deficiency', 'Immobile micronutrient deficiency (specifically Iron Chlorosis) unable to move upward from old leaves', 'Potassium salt burn on lower stems', 'Root-knot earthworms'], ans: 1, exp: 'Upper-canopy chlorosis flags phloem-immobile elements such as Iron rather than mobile Nitrogen.' },
      { q: 'What exact fruit-quality measurement does a grower read when squeezing two clean drops of ripe watermelon or tomato juice onto a handheld Optical Refractometer?', opts: ['Soil Cation Exchange Capacity', 'Total Soluble Solids (°Brix percentage sugar sweetness)', 'Sprayer nozzle pressure in bar', 'Percentage air moisture'], ans: 1, exp: 'Refractometry quantifies refractive index changes proportional to soluble fruit sugars (°Brix).' }
    ]
  },
  {
    w: 10,
    title: 'Bankable Commercial Nursery & Market-Garden Business Plan',
    subs: ['Drafting Executive Summary, Land/Water Proof & Off-Taker Letters (`Hotels / Supermarkets`)', 'Detailing Equipment Bill of Quantities (`BOQ`) & Working Capital Cash Reserve', 'Risk Mitigation Matrix (`Solar Borehole + Insurance + Counter-Seasonal Crops`)'],
    sum: 'Drafting credible investor- and agro-bank-ready business plans supported by off-taker demand, itemized BOQs, and working capital buffers.',
    sec1: 'Commercial agro-credit banks reject vague *"Give me ₦5 Million to plant vegetables"* applications fast! A bankable horticultural plan proves **4 Concrete Pillars**: **(1) Verified Water & Land Access (`solar borehole yield + lease`)**; **(2) Written Market Off-Taker Demand (`hotel, juice processor, or supermarket purchase intent`)**; **(3) Exact Itemized `CapEx` BOQ (`screenhouse, drip kit, ZECC, plastic crates`) + `3 Months Working Capital Buffer`** (`because crops need 10–14 weeks before first big sales!` ); and **(4) Realistic Risk Defences (`anti-insect net, solar backup pump, counter-seasonal crop calendar`)**!',
    tblHeaders: ['Business Plan Pillar', 'Why Credit Analysts Demand It', 'Strong Evidence Example'],
    tblRows: [
      ['3-Month Cash Buffer (`Working Capital`)', 'New gardens earn zero revenue during Months 1–2 while paying labour & salts!', 'Pre-fund 12 weeks staff, electricity/solar & Stock A/B before Year 1 harvest'],
      ['Off-Taker Market Fit', 'Unsold perishable tomatoes rot within 72 hours!', 'Signed weekly purchase intent with 2 local supermarkets + restaurant group'],
      ['Technical Risk Matrix', 'Proves grower anticipates Nigerian heat, pest & power failures', 'Solar pump + 40-mesh net + ZECC cold room + multi-crop rotation']
    ],
    sec2: 'NEVER spend 100% of startup funds solely building greenhouse steel and leave **₦0 working capital** to buy hybrid seeds, fertilizers, and staff wages during the first 90 days!',
    takeaways: [
      'A bankable horticultural plan secures water reliability, off-taker demand, and at least 3 months of working capital ahead of first harvest.',
      'Counter-seasonal timing and risk engineering turn perishable production into investable enterprise.'
    ],
    qs: [
      { q: 'Why do experienced agro-loan officers instantly flag a startup greenhouse budget that allocates 100% of capital to steel construction, borehole drilling, and drip hardware with zero Working Capital reserve?', opts: ['Steel grows tomato plants alone', 'Plants take 8–14 weeks to produce harvestable cash, so farms without working capital reserves run out of cash for seeds, nutrients, crates, and wages before selling their first kilo', 'Banks hate irrigation hardware', 'Drip lines cost too little'], ans: 1, exp: 'Premature capital exhaustion before first harvest is the #1 operational killer of viable agro-startups.' },
      { q: 'Which practical document strengthens a horticulture financing pitch most strongly by reducing post-harvest market uncertainty?', opts: ['Drawing trees in purple marker', 'Signed supplier off-take intent or purchase agreements from reliable supermarkets, hotels, or food processors matched to harvest grades', 'Promising 100% profit in 48 hours', 'Skipping pest budgets'], ans: 1, exp: 'Verified buyer demand validates both pricing assumptions and perishable absorption capacity.' }
    ]
  },
  {
    w: 11,
    title: 'SS 3 Mock WAEC Integrated Practical & Agro-Enterprise Viva Defence',
    subs: ['Integrating Lab Soil Prescription (`kg/ha`) + EC/pH + *Ralstonia* + Grafting Check', 'Defending Your Complete Horticultural Business Plan & Counter-Seasonal Budget', 'Demonstrating Calm Safety & Tool Mastery Under Examiner Questions'],
    sum: 'Rehearsing complete end-to-end WAEC practical stations and enterprise plan viva defences ahead of national final certifications.',
    sec1: 'During final SS 3 mock assessments, learners prove seamless mastery linking science straight to business: calculate **exact fertilizer bag weights from a soil `ppm` sheet**, set up a **calibrated `24V` drip pulse schedule & Tank A/B check**, defend **Break-Even harvest kilograms and Working Capital buffers** before a live examiner panel, and handle **grafting/knapsack/refractometer specimens** accurately!',
    tblHeaders: ['Capstone Viva Component', 'Examiner Proof Standard', 'Common Senior Pitfall'],
    tblRows: [
      ['Agronomic Prescription', 'Convert `kg/ha` cleanly from `%` fertilizer bag; check Plastic bucket rule', 'Forgetting to divide by fertilizer `%` decimal (`e.g., ÷ 0.46 for Urea` )'],
      ['Irrigation & Plant Health', 'Specify kPa tensiometer trigger + non-fungicide *Trichoderma* safety rule', 'Tank-mixing living *Trichoderma* with copper fungicide!'],
      ['Financial Defence', 'Break-even kg verified + counter-seasonal pricing + PHI/MRL export compliance', 'Ignoring seasonal gluts or failing to reserve initial 90-day OpEx cash']
    ],
    sec2: 'Speak with quiet numerical confidence: exact **EC numbers, PHI days, Urea `46%` bags, and Break-even kilograms** prove authentic senior engineering mastery!',
    takeaways: [
      'Senior mastery integrates quantitative soil/sprayer prescriptions, biological disease defence, and realistic break-even enterprise planning.',
      'Clear accurate technical reasoning transforms viva defences from memorization into confident engineering leadership.'
    ],
    qs: [
      { q: 'During an SS 3 viva defence, an examiner asks how a commercial nursery can protect greenhouse tomato crops simultaneously against bacterial wilt, powdery leaf insects, and high-salt drainage without chemical overload. Which integrated plan answers best?', opts: ['Spray uncalibrated fungicide + flood once weekly', 'Use 45°-grafted Solanum rootstocks + 40-mesh screenhouse walls + Trichoderma/Beauveria bio-controls (never mixed with copper) + pulse fertigation tracking runoff EC', 'Pour Carbide into drip tanks', 'Grow F2 saved hybrid seeds on bare soil'], ans: 1, exp: 'Combining mechanical exclusion, genetic rootstock resistance, compatible biocontrol, and EC-tracked pulse irrigation delivers holistic resilience.' },
      { q: 'Which single financial ratio immediately tells a greenhouse founder the minimum total harvest needed just to cover all fixed and variable costs for the growing cycle?', opts: ['Germination percentage', 'Break-Even Yield (`Fixed Cycle Overhead ÷ Unit Contribution Margin per kg`)', 'Soil Cation Exchange Capacity', 'Optical °Brix percentage'], ans: 1, exp: 'Break-even analysis pinpoints the exact volume threshold separating operating losses from net profit.' }
    ]
  },
  {
    w: 12,
    title: 'SS 3 Horticulture & Crop Production Graduation & Launch',
    subs: ['Celebrating JSS 1–SS 3 Progression: Seedbed Loam to Precision Greenhouses', 'Ethical Commitment: Zero Banned Chemicals, Zero Carbide & Honest Seed Labels', 'Stepping Proudly Into Nigerian Agribusiness, Agronomy & Food-Security Leadership'],
    sum: 'Graduating SS 3 Horticulture and Crop Production equipped to build profitable, climate-smart, food-safe Nigerian agro-enterprises.',
    sec1: 'Take a proud look across your full 6-year **Horticulture and Crop Production** journey: from building **1.2 m sunken/raised seedbeds and dusk leaf-hold transplanting** in JSS 1, through **120-mesh gravity drip, 4-family rotation, inverted-T budding, 60°C C:N compost, and ZECC cold rooms**, all the way to **buffered coir Tank A/B fertigation, 45° *Solanum* grafting, GlobalG.A.P. PHI/MRLs, circular BSF frass, automated 24V tensiometer irrigation, and bankable off-taker business plans**! Nigeria’s food security and high-value export shelves await your skilled honest hands!',
    tblHeaders: ['6-Year Mastery Level', 'Core Signature Skill', 'National Food & Export Impact'],
    tblRows: [
      ['JSS 1–3 Core Craft', 'Fine beds, drip filters, grafting/budding, C:N compost & sprayer PPE', 'Boosts household nutrition & reliable local market vegetable quality'],
      ['SS 1–2 Commercial Tech', 'Screenhouses, Tank A/B EC/pH, Marcotting, ZECC & MRL/PHI compliance', 'Slashes Nigeria’s 40% post-harvest rot & unlocks urban/export shelves'],
      ['SS 3 Agro-Engineering', 'Tensiometer solenoid pulses, Lab bag math, BSF circularity & Bankable Plans', 'Builds investable climate-smart enterprises feeding cities cleanly!']
    ],
    sec2: 'Go forward proudly growing cleaner food, mentoring young growers honestly, and guarding consumer health with zero compromises!',
    takeaways: [
      'Sustainable horticultural leadership unites climate-smart soil and water engineering with strict food-safety ethics and sharp financial management.',
      'Clean post-harvest cold chains, certified seeds, and counter-seasonal protected cultivation turn Nigerian horticulture into a thriving growth sector.'
    ],
    qs: [
      { q: 'Which core ethical pledge separates an authentic modern NERDC Horticulture graduate from unsafe uncertified produce traders?', opts: ['Spraying cheap storage poisons on greens right before market day', 'Respecting calibrated sprayer doses & full PHI wait days, rejecting illegal Calcium Carbide ripening, maintaining honest NASC/GlobalG.A.P. logs, and protecting soil/water sustainability', 'Selling mislabeled sour seedlings', 'Dumping chemical containers in streams'], ans: 1, exp: 'Food safety integrity, honest varietal traceability, and environmental stewardship sustain consumer health and export trust.' },
      { q: 'Looking across Nigeria’s entire agricultural economy, why can graduates who master Horticulture & Crop Production alongside Digital Technologies or Solar PV build uniquely resilient agribusinesses?', opts: ['Tomatoes eat solar cables', 'Combining solar-powered borehole drip automation, digital EC/yield tracking, and off-grid evaporative cold rooms eliminates grid power and post-harvest waste bottlenecks simultaneously', 'Code replaces water completely', 'Panels substitute for soil organic matter'], ans: 1, exp: 'Cross-disciplinary integration of clean energy, digital monitoring, and cold-chain agronomy solves Nigeria’s biggest agricultural bottlenecks.' }
    ]
  }
];

export const TRADE_HORT_SS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('hort', 'Horticulture and Crop Production', 'SS 1', '2nd Term', SS1_T2),
  ...buildTermTopics('hort', 'Horticulture and Crop Production', 'SS 2', '2nd Term', SS2_T2),
  ...buildTermTopics('hort', 'Horticulture and Crop Production', 'SS 3', '2nd Term', SS3_T2)
];
