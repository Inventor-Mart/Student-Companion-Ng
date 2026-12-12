import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const JSS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Introduction to Horticulture: Olericulture, Pomology & Floriculture',
    subs: ['Three Pillars of Intensive Garden Crops', 'Why Horticulture Earns Fast Income Per Square Metre', 'Iconic Nigerian Market Crops'],
    sum: 'Exploring the three core branches of horticulture and why intensive vegetable, fruit, and ornamental crops thrive across Nigeria.',
    sec1: 'Unlike wide bush farming of yam or maize over hectares, **Horticulture** is the intensive, high-value cultivation of **vegetables (*Olericulture*)**, **fruits (*Pomology*)**, and **flowers/turf (*Floriculture*)**! A tidy 50 m × 50 m irrigated *Ugwu*, pepper, and tomato garden near a Nigerian town can generate faster weekly cash than two hectares of rain-fed grain.',
    tblHeaders: ['Horticulture Branch', 'Focus Crops', 'Nigerian Market Examples'],
    tblRows: [
      ['Olericulture', 'Fast-harvest leafy & fruit vegetables', 'Ugwu (fluted pumpkin), Tete (amaranthus), Tomato, Okra, Bell Pepper'],
      ['Pomology', 'Tree, vine & perennial fruit orchards', 'Mango, Citrus, Pawpaw, Pineapple, Watermelon, Plantain'],
      ['Floriculture & Landscaping', 'Ornamental shrubs, roses & amenity grass', 'Ixora hedges, Bougainvillea, Royal Palm, Paspalum lawn turf']
    ],
    sec2: 'Notice how **short-cycle greens like *Amaranthus* (`Tete` / `Efo`) reach harvest in just 3–4 weeks**—giving young horticulturalists rapid weekly cashflow!',
    diagram: 'horticulture-drip-graft',
    takeaways: [
      'Horticulture comprises Olericulture (vegetables), Pomology (fruits), and Floriculture (ornamentals and landscaping).',
      'Intensive horticultural beds yield higher profit per square metre than broad-acre field staples.'
    ],
    qs: [
      { q: 'Which branch of horticulture focuses specifically on cultivating vegetables such as fluted pumpkin (Ugwu), tomato, and okra?', opts: ['Pomology', 'Olericulture', 'Silviculture', 'Apiculture'], ans: 1, exp: 'Olericulture covers vegetable cultivation; Pomology covers fruit trees and vines.' },
      { q: 'Why do school gardens often start youth businesses with leafy vegetables like Amaranthus (Tete) before planting mango trees?', opts: ['Mangoes hate sunshine', 'Leafy greens germinate and reach market harvest in 3–5 weeks, delivering rapid working cashflow cleanly', 'Tete grows underground like yam', 'Greens need zero water'], ans: 1, exp: 'Short crop cycles deliver fast turnover and frequent student learning cycles.' }
    ]
  },
  {
    w: 2,
    title: 'Nursery Bed Preparation: Raised vs Sunken Beds & Soil Sterilization',
    subs: ['Mixing Rich 2:1:1 Topsoil, Cured Manure & River Sand', 'When to Build Raised Wet-Season Beds vs Sunken Dry Beds', 'Solarization & Boiling-Water Nursery Sterilization'],
    sum: 'Constructing fine-tilth seedbeds cleanly matched to Nigerian rainy or dry seasons while suppressing soil-borne seedling rot.',
    sec1: 'Tiny vegetable seeds like **tomato (`0.5 cm`), pepper, and cabbage** fail inside hard cloddy clay! Blend loose **2 parts sieved loamy topsoil + 1 part cured poultry/cow manure + 1 part sharp washed river sand** for drainage and soft root penetration. Build **Raised Beds (`15–20 cm high`)** during heavy southern rains to avoid drowning roots, and **Sunken Beds** in dry Northern Harmattan gardens to trap precious irrigation water!',
    tblHeaders: ['Bed Type', 'Best Nigerian Climate / Season', 'Structural Purpose'],
    tblRows: [
      ['Raised Nursery Bed', 'Humid rainy season (Southern/Middle Belt)', 'Drains excess storm rainwater cleanly away from delicate collars'],
      ['Sunken Nursery Bed', 'Dry Harmattan & Sahel/Sudan Savanna', 'Retains irrigation water inside shallow basin walls longer'],
      ['Black-Plastic Solarization', 'Hot sunny pre-sowing week (4–6 weeks)', 'Heats moist soil under clear/black polythene to suppress fungal spores & weed seeds']
    ],
    sec2: 'Clear big stones and hard sticks smoothly using a fine **garden rake**, making nursery beds **no wider than `1.2 m`** so your arms reach the centre without stepping onto loose soil!',
    takeaways: [
      'Keep nursery beds 1.0–1.2 m wide so you water, weed, and inspect seedlings cleanly from paths without trampling soil.',
      'Use raised beds to shed excess monsoon rains and sunken beds to conserve scarce dry-season irrigation water.'
    ],
    qs: [
      { q: 'Why should standard horticultural nursery beds never exceed roughly 1.2 metres in width?', opts: ['Seeds refuse to sprout past 1.2 m', 'Gardeners can reach comfortably to the centre from both side paths without stepping onto and compacting the loose nursery soil', 'Sun stops shining past 1.2 m', 'Rakes measure 5 metres'], ans: 1, exp: 'Walking on seedbeds crushes soil pore spaces needed for oxygen and root emergence.' },
      { q: 'Which bed design helps vegetable growers in dry Northern Nigerian states hold irrigation water efficiently around seedling roots?', opts: ['Steep vertical mound', 'Sunken nursery bed recessed slightly below path level', 'Concrete rooftop', 'Gravel drain trench'], ans: 1, exp: 'Sunken beds act like shallow basins capturing water instead of letting it run off paths.' }
    ]
  },
  {
    w: 3,
    title: 'Seed Viability Testing, Float Tests & Germination Rate Math',
    subs: ['Paper-Towel Germination Tests (`% Emerged`)', 'Sink-vs-Float Selection for Larger Vegetable Seeds', 'Choosing Certified Fresh Foil Seed Sachets Over Open Bowl Dust'],
    sum: 'Testing real seed germination percentages before wasting weeks of bed space, fertilizer, and water on dead old seeds.',
    sec1: 'Planting cheap expired seeds from unsealed open bowls costs weeks of empty beds! Always run a **100-seed (or 20-seed) Damp Rag / Paper-Towel Germination Test**: place **20 counted seeds** inside clean moist tissue inside a covered jar for **5–7 days** (`warm shade`), count sprouts cleanly, and compute **Germination `% = (Sprouted ÷ Total Tested) × 100`**.',
    tblHeaders: ['Test Outcome', 'Interpretation', 'Grower Action'],
    tblRows: [
      ['85%–95% Sprouted', 'High vigour fresh certified seed', 'Sow thinly at standard spacing; expect strong uniform stand'],
      ['60%–75% Sprouted', 'Aging seed losing vigour', 'Increase sowing density slightly (~20% extra) and use promptly'],
      ['Below 50% Sprouted', 'Poor stale or heat-damaged stock', 'Discard batch rather than wasting nursery manure and labour!']
    ],
    sec2: 'Store leftover sealed tomato or okra seeds strictly **dry, dark, and cool**—hot sunny kiosk windows kill living seed embryos rapidly!',
    takeaways: [
      'Germination percentage equals (number of normal sprouts ÷ total seeds tested) × 100.',
      'Reject seed batches scoring under 50% germination rather than wasting bed labour and water.'
    ],
    qs: [
      { q: 'A JSS 1 student wraps 20 fresh okra seeds in damp tissue; after 6 days, 17 seeds have sprouted strongly. What is the germination percentage?', opts: ['17%', '75%', '85%', '95%'], ans: 2, exp: '(17 ÷ 20) × 100 = 85% high-vigour germination.' },
      { q: 'Why do vegetable seeds stored in hot transparent plastic bottles directly under afternoon market sunlight sprout poorly?', opts: ['Seeds turn into pebbles', 'High heat and humidity accelerate embryo respiration and kill seed viability prematurely', 'Sunlight changes green seeds blue', 'Air leaks nutrition'], ans: 1, exp: 'Living seed embryos rapidly lose viability when exposed to elevated heat and moisture.' }
    ]
  },
  {
    w: 4,
    title: 'Transplanting Delicate Seedlings Safely at Dusk',
    subs: ['Hardening Off Nursery Seedlings (`Gradual Sun Exposure`)', 'Pre-Watering Beds Before Lifting With Root Soil Balls', 'Late Afternoon Transplanting (`4:30 PM–6:00 PM`) & Shading'],
    sum: 'Moving 4-to-5-week-old pepper and tomato seedlings from nursery trays into field beds with near-zero transplant shock.',
    sec1: 'Yanking dry seedlings out at blazing 1:00 PM noon sun snaps fine white feeder hairs and wilts crops flat! Five days before moving plants, **Harden Off** seedlings by steadily reducing shade and slight watering. On moving day, soak both nursery bed and destination holes **1 hour before**, lift carefully **with a moist root ball**, and transplant strictly in the **cool evening (`4:30 PM–6:00 PM`)**!',
    tblHeaders: ['Transplanting Step', 'Correct Technique', 'Mistake Avoided'],
    tblRows: [
      ['Pre-Soak 1 Hour Prior', 'Dampens soil smoothly around root hairs', 'Prevents bare root snapping during lifting'],
      ['Hold By Seed Leaves (`Cotyledons`), NOT Stem!', 'Protects fragile vascular cambium stem', 'Pinching soft stems crushes water pipes permanently!'],
      ['Plant at Cool Dusk (`After 4:30 PM`)', 'Gives cool dark 12-hour root recovery', 'Eliminates blistering midday sun wilting death']
    ],
    sec2: 'Gently press soil snugly around each transplant root collar—leaving no air pockets—and give an immediate calm **settling drink of clean water**!',
    takeaways: [
      'Hold delicate vegetable seedlings by a leaf edge rather than pinching the fragile main stem.',
      'Transplanting in late cool afternoon gives young roots an entire night to anchor before facing morning sun.'
    ],
    qs: [
      { q: 'When lifting young tomato seedlings out of a nursery tray, which part should a careful grower hold lightly?', opts: ['Pinch the soft slender green stem firmly', 'Hold gently by one true leaf or support the soil root plug underneath', 'Pull firmly upward by the shoot tip', 'Tug dry exposed bare roots fast'], ans: 1, exp: 'Crushing the fragile main stem halts water flow permanently; a bruised leaf can easily be replaced.' },
      { q: 'Why should field transplanting of pepper and cabbage seedlings be scheduled in the late afternoon rather than midday?', opts: ['Soil turns salty at noon', 'Cool overnight hours drastically lower leaf transpiration stress while feeder roots re-establish moisture contact', 'Pests sleep all afternoon', 'Fertilizer evaporates at night'], ans: 1, exp: 'Lower night temperatures and higher humidity prevent fatal rapid wilting during root adjustment.' }
    ]
  },
  {
    w: 5,
    title: 'Organic Mulching for Tropical Moisture & Weed Control',
    subs: ['Dry Grass, Rice Husks, Wood Chips & Banana Leaves', 'Leaving a 5 cm Collar Gap Around Tender Stems', 'Cooling Tropical Soil Temperatures & Stopping Mud Splash Blight'],
    sum: 'Covering bare garden beds cleanly with dried organic mulch to cut watering frequency, smother weeds, and prevent muddy disease splash.',
    sec1: 'Bare Nigerian garden soil under tropical sun crusts brick-hard, cooks roots past `40°C`, loses water fast, and splashes fungal dirt straight onto lower tomato leaves when raindrops fall! Spreading **5–7 cm of clean dry grass or rice-husk mulch** shields soil cool, slows evaporation by **up to 60%**, and blocks weeds cleanly—just keep **a neat `4–5 cm` ring bare right around soft seedling stems** to avoid stem collar rot!',
    tblHeaders: ['Mulch Material', 'Availability in Nigeria', 'Special Caution'],
    tblRows: [
      ['Clean Dried Elephant/Guinea Grass', 'Abundant along farm borders', 'Cut BEFORE grass goes to seed so you don’t sow new grass weeds!'],
      ['Parboiled Rice Husks / Sawdust', 'Abundant near Abakaliki, Benue & sawmills', 'Keep thin 3–4 cm layer; avoid piling thick wet fresh sawdust against tender collars'],
      ['Dried Banana / Plantain Leaves', 'Zero-cost backyard orchard litter', 'Weigh down edges lightly during windy storms']
    ],
    sec2: 'Remember: **never push damp rotting mulch pressed right against soft green seedling stems**—leave a tiny breathing collar halo (`3–5 cm`) around every stem!',
    takeaways: [
      'A 5–7 cm layer of seed-free dry grass mulch cools roots, blocks rain-splash blight, and cuts water evaporation.',
      'Always keep organic mulch pulled back 3–5 cm from tender plant stems to prevent fungal collar rot.'
    ],
    qs: [
      { q: 'Why must dry grass intended for garden mulching be cut BEFORE flowering and setting mature seed heads?', opts: ['Mature grass tastes bitter', 'Grass carrying ripe seeds drops thousands of unwanted grass weeds straight onto clean vegetable beds', 'Seeded grass repels rain completely', 'Green grass melts into clay'], ans: 1, exp: 'Seed-free dry mulch suppresses weeds cleanly instead of planting fresh grassy weeds.' },
      { q: 'What disease problem happens if wet decomposing mulch is piled tightly against the soft green base of newly transplanted seedlings?', opts: ['Seedlings turn into tall mangoes', 'Trapped collar moisture encourages stem-rot fungi ("damping-off / collar rot") to girdle and kill the plant', 'Leaves grow too glossy', 'Roots run too deep'], ans: 1, exp: 'Leaving a 3–5 cm airflow collar clears excess surface dampness right around sensitive stems.' }
    ]
  },
  {
    w: 6,
    title: 'Horticultural Hand Tools Hygiene & Safe Maintenance',
    subs: ['Secateurs, Budding Knives, Hand Trowels & Watering Roses', 'Sanitizing Cutting Blades Between Diseased Plants', 'Cleaning Mud, Oiling Steel & Locking Sharp Edges Safely'],
    sum: 'Using, disinfecting, and maintaining pruning shears, budding knives, and watering roses so tools last years without spreading plant diseases.',
    sec1: 'Just like barber clippers spread scalp infection if unwashed, dirty **secateurs (`pruning shears`)** carry deadly bacterial wilt sap straight from one sick tomato plant into ten healthy neighbours! Wipe blades clean, dip blades briefly inside **1:10 household bleach or 70% methylated spirit** between suspicious plants, dry thoroughly, and rub light **machine/palm oil** over steel joints after washdown.',
    tblHeaders: ['Garden Tool', 'Primary Use', 'Care & Hygiene Standard'],
    tblRows: [
      ['Bypass Secateurs', 'Clean sharp stem & flower cuts without crushing', 'Disinfect blade edge cleanly; tighten pivot nut; oil rust-free'],
      ['Watering Can With Fine "Rose"', 'Gentle mist rain over fragile seeds & young seedlings', 'Unscrew perforated rose head weekly to rinse sand grains clear'],
      ['Hand Trowel & Fork', 'Scooping seedlings with root soil plugs & loosening beds', 'Wash sticky clay off right after work; hang dry off damp ground']
    ],
    sec2: 'Always hold sharp **bypass secateurs** with blades **closed and safety latch locked** whenever walking between beds!',
    takeaways: [
      'Clean and disinfect pruning blades between plants to block sap transmission of viral and bacterial wilt.',
      'Attach a fine perforated "rose" head onto watering cans so heavy water streams never wash tiny seeds away.'
    ],
    qs: [
      { q: 'Why should gardeners unscrew and rinse the perforated "rose" nozzle attached to a nursery watering can?', opts: ['Make water colder', 'Clear tiny grit and sand clogs so droplets emerge like soft rain instead of blasting seeds out of shallow beds', 'Convert plain water into NPK', 'Sharpen tin spouts'], ans: 1, exp: 'Gentle rain droplets saturate nursery beds without uncovering small tomato or pepper seeds.' },
      { q: 'What risk arises if a student uses the same uncleaned pruning shears straight across a wilting diseased pepper bush and then healthy bushes?', opts: ['Blades bend immediately', 'Plant sap clinging to blades mechanically transmits bacterial or viral wilt straight into clean healthy stems', 'Leaves gain double Vitamin C', 'Shears gain weight'], ans: 1, exp: 'Tool-blade sanitization breaks mechanical sap-borne pathogen spread.' }
    ]
  },
  {
    w: 7,
    title: 'Watering Science: Morning vs Evening Irrigation & Damping-Off',
    subs: ['Understanding Soil Field Capacity vs Waterlogging', 'Why Overhead Evening Watering Triggers Fungal Mildew & Damping-Off', 'Finger-Knuckle Moisture Test Before Watering'],
    sum: 'Mastering when and how deeply to water garden beds so roots breathe oxygen while escaping fungal damping-off rot.',
    sec1: 'Overwatering kills as many nursery seedlings as drought! Waterlogged grey mud squeezes out **soil air (`oxygen`)** needed by living roots AND invites **`Pythium` Damping-Off fungi** that pinch wet seedling stems thread-thin overnight. Water deeply at the **soil root zone early in the morning (`6:30–9:00 AM`)** so splashed leaves dry fast in morning sun—not soggy cold late at night!',
    tblHeaders: ['Moisture State', 'Finger Test Clue (`5 cm Deep`)', 'Watering Decision'],
    tblRows: [
      ['Dry Crumbly Dust', 'Soil falls dusty loose off fingers cleanly', 'Water deeply slowly until soaked ~10–15 cm down'],
      ['Moist Ideal ("Field Capacity")', 'Forms soft loose ball breaking lightly when poked', 'Do NOT water yet—wait till upper 3 cm dries slightly'],
      ['Soggy Muddy Sponge', 'Squeezes water droplets cleanly onto palm', 'Stop irrigation immediately; loosen mulch & check drainage']
    ],
    sec2: 'Check **5 cm below mulch** with your finger before pouring—don’t just peek at a dry crusted top layer!',
    takeaways: [
      'Water gardens early in the morning around stem bases so leaves dry promptly and resist overnight fungal mildew.',
      'Damping-off causes wet, pinched water-soaked nursery stems caused by cold overcrowding and excess surface wetness.'
    ],
    qs: [
      { q: 'Why is early morning (6:30 AM – 9:00 AM) generally better for overhead watering of leafy vegetables than late evening after dark?', opts: ['Sun cooks morning water into salt', 'Morning warmth dries leaf blades swiftly, denying fungal spores the cool overnight wetness they need to infect foliage', 'Roots sleep before 6 PM', 'Plants drink oxygen only at noon'], ans: 1, exp: 'Rapid daytime leaf drying slashes powdery mildew, blight, and damping-off pressure.' },
      { q: 'When crowded tomato seedlings suddenly collapse at soil level showing pinched, watery, thread-thin brown bases, which nursery problem occurred?', opts: ['Sunstroke scorch', 'Damping-off disease driven by excessive moisture, crowding, and unsterilized soil', 'Insect bite from goats', 'Nitrogen over-fertilization'], ans: 1, exp: 'Oomycete fungi such as Pythium attack damp, dense, poorly ventilated seedling collars.' }
    ]
  },
  {
    w: 8,
    title: 'Organic Manure Curing, Compost Tea & Safe Vegetable Feeding',
    subs: ['Why Fresh Uncured Poultry Manure "Burns" Tender Roots (`Ammonia Heat!`)', 'Brewing Safe Aerated Compost Tea in 48 Hours', 'Feeding Leafy vs Fruiting Crops Differently (`Nitrogen vs Potassium`)'],
    sum: 'Turning raw poultry droppings safely into cool crumbly organic fertilizer without scorching young vegetable roots.',
    sec1: 'Dumping fresh hot smelly chicken droppings straight onto newly planted okra or cabbage scorches roots brown dead! Raw droppings burst with fiery **ammonia gas (`NH3`) and decomposition heat (`> 55°C`)**. Always **cure poultry manure under a shed for `4–6 weeks`** (`keeping lightly moist and turning twice`) until earthy-smelling and cool before working gently into soil beds!',
    tblHeaders: ['Nutrient Focus', 'Main Leaf/Root Role', 'Top Organic/Mineral Examples'],
    tblRows: [
      ['Nitrogen (N)', 'Lush broad green leaves (`Ugwu`, `Tete`, `Ewedu`)', 'Cured poultry manure, Urea, Blood meal, Compost tea'],
      ['Phosphorus (P)', 'Strong early root branching & flower set', 'Bone meal, Single Superphosphate (SSP), Rock phosphate'],
      ['Potassium (K)', 'Sweetness, disease firmness & plump fruits (Tomato/Watermelon)', 'Clean wood ash, Muriate of Potash (MOP), Cocoa pod ash']
    ],
    sec2: 'Brew quick **Organic Liquid Tea** safely by dipping a clean sack of **well-cured compost** (`never raw manure!`) in a shaded drum of water for 3–5 days, stirring daily to stay fresh aerobic—and dilute `1:5` with plain water before feeding!',
    takeaways: [
      'Cure raw poultry manure for 4–6 weeks until cool and earthy before applying near living roots to prevent ammonia burn.',
      'Leafy greens demand strong Nitrogen (N), while fruiting tomato and watermelon beds need balanced Phosphorus (P) and Potassium (K).'
    ],
    qs: [
      { q: 'What happens if a gardener spreads hot, fresh, uncured poultry droppings directly against young cabbage stems?', opts: ['Cabbages double size overnight', 'High ammonia toxicity and microbial heat scorch tender feeder roots, turning leaves yellow and killing seedlings', 'Stems grow sweet fruits', 'Insects guard plants'], ans: 1, exp: 'Uncured manure releases caustic ammonia and heat that chemically burns root hairs.' },
      { q: 'Which primary macronutrient drives broad dark-green leaf expansion most strongly in fluted pumpkin (Ugwu) and Amaranthus?', opts: ['Boron', 'Nitrogen (N)', 'Silicon', 'Calcium carbonate'], ans: 1, exp: 'Nitrogen powers chlorophyll synthesis and rapid leafy vegetative shoots.' }
    ]
  },
  {
    w: 9,
    title: 'Scouting Common Pests: Aphids, Whiteflies & Root-Knot Nematodes',
    subs: ['Distinguishing Piercing Sap-Suckers vs Leaf-Chewing Caterpillars', 'Checking Undersides of Leaves Early Morning (`Scouting!` )', 'Spotting Root-Knot Nematode Beads (`Meloidogyne`) Under Wilting Plants'],
    sum: 'Inspecting gardens systematically like crop detectives to tell piercing aphids, caterpillars, and swollen root-knot nematodes apart.',
    sec1: 'Good growers inspect **both leaf tops AND undersides** twice weekly! Tiny green/black **Aphids** and white fluttering **Whiteflies** pierce soft leaf undersides, curling shoots AND spreading deadly **Leaf-Curl Viruses**. Meanwhile, if tomato bushes wilt weirdly every sunny afternoon despite wet soil, dig one sick bush up gently—swollen knotted bead roots scream **Root-Knot Nematodes**!',
    tblHeaders: ['Pest Group', 'Visible Field Clue', 'Immediate Ecological Control'],
    tblRows: [
      ['Aphids & Whiteflies', 'Sticky honeydew + black sooty mold + curled young shoot tips', 'Gentle Neem + Black Soap spray under leaves + Yellow sticky traps'],
      ['Armyworms / Leaf Caterpillars', 'Ragged missing leaf holes + dark green pellet frass droppings', 'Hand-pick at dawn; apply *Bacillus thuringiensis* (*Bt*) spray'],
      ['Root-Knot Nematodes', 'Daytime wilting on wet soil; lumpy pearl-like galls on dug roots', 'Intercrop French Marigolds (*Tagetes*), rotate out of *Solanaceae*, solarize']
    ],
    sec2: 'Remember **yellow leaves + clean white ants marching steadily up stems** almost always points straight to hidden **Aphid or Mealybug sap colonies** farming sugary honeydew!',
    takeaways: [
      'Always flip young upper leaves over during scouting—whiteflies and aphids hide beneath leaf blades.',
      'Swollen lumpy bead galls on roots paired with afternoon wilting in damp soil indicate Root-Knot Nematodes.'
    ],
    qs: [
      { q: 'When a well-watered tomato plant wilts badly every sunny afternoon and shows bumpy bead-like swellings along its washed roots, what pest is responsible?', opts: ['Leaf-eating grasshoppers', 'Root-Knot Nematodes (microscopic parasitic roundworms blocking root vessels)', 'Honeybees', 'Earthworms'], ans: 1, exp: 'Root-knot nematodes induce giant root galls that cripple water transport upward.' },
      { q: 'Why do ants frequently march neatly up and down okra or citrus stems infested with aphids?', opts: ['Ants eat okra pods', 'Ants protect aphid colonies from predators in order to harvest sweet sugary "honeydew" secreted by the aphids', 'Ants prune old flowers', 'Aphids lay ant eggs'], ans: 1, exp: 'Ant-aphid mutualism shields sap-sucking pests while signaling growers clearly to inspect young shoots.' }
    ]
  },
  {
    w: 10,
    title: 'Botanical Bio-Sprays (Neem + Black Soap) vs Unsafe Pesticide Abuse',
    subs: ['Making Emulsified Neem-Oil + Soft Liquid Black Soap Spray Properly', 'Why Spraying Plain Oil Without Soap Burns Leaves in Sun', 'Why Never Harvesting Immediately After Synthetic Chemical Sprays!'],
    sum: 'Formulating safe botanical Neem sprays properly with soap emulsifiers while respecting strict chemical waiting safety.',
    sec1: 'Pure **Cold-Pressed Neem Oil** blocks insect feeding and molting—yet oil floats stubbornly on plain water unless emulsified! Blend **15 ml pure Neem Oil + 5 ml mild Liquid Soap (`soft potassium black soap or dish liquid`)** briskly inside a jar FIRST until milky creamy, THEN dilute into **2 Litres clean water** and spray **calmly at dusk** covering leaf undersides (`never spray hot sun leaves — oil magnifies scorching!` ).',
    tblHeaders: ['Spray Practice', 'Safe Standard', 'Hazard If Ignored'],
    tblRows: [
      ['Oil + Soap Emulsifier', 'Mix Neem oil + liquid soap first before water', 'Unmixed oil blobs scorch blotches onto foliage'],
      ['Spray Timing', 'Calm late evening (`after 5:00 PM`)', 'Midday sprays kill foraging honeybees & fry oiled leaves!'],
      ['Harvest Wait Interval', 'Follow strict label PHI days; wash produce clean', 'Fresh chemical residue poisons families & fails export checks!']
    ],
    sec2: 'Warn every neighbour strongly against using toxic banned **grain storage chemicals (`Sniper / DDVP`) directly on leafy greens or cowpea**—deadly systemic poisons stay inside food!',
    takeaways: [
      'Pre-emulsify Neem oil cleanly with mild liquid soap before adding water, and spray strictly at dusk.',
      'Never apply synthetic insecticides or household fumigants to edible leaves right before harvest.'
    ],
    qs: [
      { q: 'When mixing a botanical Neem oil garden spray, why must a few millilitres of mild liquid soap be whisked into the oil before diluting with water?', opts: ['Turns water thick blue', 'Soap acts as an emulsifier so oil droplets disperse uniformly through water instead of floating and scorching leaves', 'Soap poisons bees instantly', 'Soap replaces sunshine'], ans: 1, exp: 'Without emulsification, floating neat oil coats random leaves unevenly and promotes sunburn phytotoxicity.' },
      { q: 'Why do trained gardeners spray even mild organic Neem oil solutions in the late afternoon rather than midday sun?', opts: ['Sun steals spray fragrance', 'Oil droplets under intense midday heat can scorch leaves while pollinators such as honeybees are actively foraging', 'Insects only arrive at noon', 'Pumps freeze at noon'], ans: 1, exp: 'Evening spraying safeguards foraging pollinators and eliminates oil-lens sunburn on foliage.' }
    ]
  },
  {
    w: 11,
    title: 'Supervised JSS 1 Practical: Nursery Bed + Transplanting Demo',
    subs: ['Preparing a 1.2 m × 2 m Raised or Sunken Bed With Fine Tilth', 'Demonstrating Leaf-Hold Transplanting & 5 cm Collar Mulch Clearance', 'Preparing Verified Neem-Soap Emulsion Correctly'],
    sum: 'Demonstrating complete JSS 1 nursery craft—soil tilth, seed germination math, gentle evening transplanting posture, and safe mulching.',
    sec1: 'In this practical showcase, teams prepare a crisp **1.2 m wide bed**, verify germination math on a sample seed pack, transplant 6 young tomato/pepper plugs cleanly holding strictly by leaves (`with pre-watered soil balls`), and ring beds neatly with seed-free dry grass mulch kept **5 cm back** from every stem collar!',
    tblHeaders: ['Practical Station', 'Pass Standard', 'Common Slip to Avoid'],
    tblRows: [
      ['Bed Dimensions & Tilth', 'Smooth 1.2 m max width; crumbly 2:1:1 loam; clear borders', 'Walking footprints stomped straight across middle bed'],
      ['Transplant Handling', 'Root plug intact; held gently on leaf tip; soil firmed softly', 'Squeezing delicate green stem tightly between fingers'],
      ['Collar Mulch Halo', '5–7 cm straw layer stopping 4–5 cm short of green stem base', 'Piling wet rotting grass hugging wet stems']
    ],
    sec2: 'Record your **Bed Planting Date, Crop Variety, Germination `%`, and First Watering Volume** cleanly inside the class Garden Logbook!',
    takeaways: [
      'Clean garden mechanics protect fragile root hairs, keep beds uncompacted, and guard collars from damp mulch rot.',
      'Consistent date and germination logs build smart scientific market growers from Year 1.'
    ],
    qs: [
      { q: 'During the JSS 1 nursery practical inspection, an instructor spots wet grass mulch piled tightly up against every tomato stem. What adjustment should the team make immediately?', opts: ['Add five litres extra cold water on top', 'Pull the mulch neatly outward to leave a 4–5 cm clear breathing ring around each stem base', 'Bury the tomato leaves completely in straw', 'Spray neat cooking oil'], ans: 1, exp: 'Clearing a small halo prevents collar moisture trapping and fungal damping-off rot.' },
      { q: 'Which combined JSS 1 seedling-handling sequence achieves the highest survival rate after transplanting?', opts: ['Pull bare dry roots at 1 PM noon holding stem tight', 'Pre-soak beds 1 hour earlier -> lift with soil ball holding a leaf gently -> plant at late cool dusk -> water softly', 'Cut all taproots off first', 'Leave roots exposed in sun for 2 hours'], ans: 1, exp: 'Moisture pre-conditioning, intact root plugs, stem care, and cool afternoon planting eliminate fatal transplant shock.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 1 Horticulture Consolidation & Home Garden Stewardship',
    subs: ['Reviewing Olericulture/Pomology, Germination Math & Nursery Beds', 'Connecting Dusk Transplanting, Tool Disinfection & Neem Safety', 'Previewing JSS 2 Spacing Math, Trellising, Drip Tape & IPM!'],
    sum: 'Consolidating Year 1 foundational nursery gardening and clean ecological pest habits ready for JSS 2 intensive production.',
    sec1: 'Across JSS 1 Term 2, you unlocked the science behind thriving gardens: distinguishing **Olericulture, Pomology, and Floriculture**, building **1.2 m raised/sunken nursery beds**, testing **seed germination `%`**, moving seedlings gently **at dusk by their leaves**, leaving **mulch collar rings**, curing poultry manure **4–6 weeks**, scouting leaf undersides for **aphids & nematodes**, and mixing **emulsified Neem + soap**!',
    tblHeaders: ['JSS 1 Foundation', 'Core Habit Mastered', 'JSS 2 Next Step'],
    tblRows: [
      ['Soil & Water', '2:1:1 loam, sunken/raised beds, morning root-zone soaking', 'Gravity drip tape lines & NPK side-dressing timing'],
      ['Propagation & Care', 'Seed germination %, leaf-hold dusk transplanting, cured manure', 'Bed plant-density geometry, staking & pruning suckers'],
      ['Crop Protection', 'Blade disinfection, collar gap mulch, emulsified Neem spray', 'Trap crops, fungal rotation & cold clean market crates']
    ],
    sec2: 'Keep a tiny **5-bucket *Ugwu* & Pepper sack garden** thriving behind your home over the break—everyday practice grows confident agro-entrepreneurs!',
    takeaways: [
      'Healthy vegetable stands start with verified germination rates, fine uncompacted nursery beds, and stress-free dusk transplanting.',
      'JSS 2 builds upon these nursery roots with drip-tape water engineering, bed spacing math, and market post-harvest care.'
    ],
    qs: [
      { q: 'Which holistic pair accurately links two foundational JSS 1 Horticulture practices that protect young plants from disease and shock?', opts: ['Watering cold leaves at midnight + piling wet grass against stems', 'Watering root zones early in the morning + disinfecting secateurs blades cleanly between pruning plants', 'Planting 30% germination seed + spraying pure unmixed oil at noon', 'Using raw hot poultry manure directly on day-old seedlings'], ans: 1, exp: 'Morning soil-level irrigation and blade sanitation simultaneously break foliar fungal cycles and sap pathogen spread.' },
      { q: 'Looking ahead to JSS 2 intensive market gardening, why do growers pair cured manure with engineered Drip Irrigation tapes?', opts: ['Drip tapes burn tomato leaves', 'Drip tapes deliver precise moisture directly to roots while keeping foliage dry and reducing water waste by over half', 'Tapes make clay hard', 'Water freezes inside pipes'], ans: 1, exp: 'Precision drip irrigation optimizes water efficiency and foliar health simultaneously.' }
    ]
  }
];

const JSS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Plant Spacing Geometry & Bed Population Density Calculation',
    subs: ['Intra-Row vs Inter-Row Spacing (`e.g., 50 cm × 50 cm`)', 'Computing Total Plants Per Plot Without Overcrowding', 'Why Tight Overcrowding Breeds Fungal Blight & Tiny Fruits'],
    sum: 'Calculating exact plant counts per bed area so crops receive equal sunlight, airflow, and root nutrition.',
    sec1: 'Cramming twice as many tomato or okra stands onto one small bed yields **half the harvest**! Overcrowded plants fight for light, stretch spindly weak stems, and trap damp stale air breeding **Early & Late Leaf Blight**. Calculate clean stand capacity accurately: **Plant Count = Bed Area (`m²`) ÷ (`Inter-row m × Intra-row m`)**.',
    tblHeaders: ['Vegetable Crop', 'Recommended Spacing', 'Approximate Stands per 10 m² Bed'],
    tblRows: [
      ['Tomato / Bell Pepper', '60 cm × 50 cm (0.6 m × 0.5 m = 0.30 m²)', '~33 vigorous stands cleanly aired'],
      ['Okra (*Abelmoschus esculentus*)', '60 cm × 30 cm (0.6 m × 0.3 m = 0.18 m²)', '~55 sturdy heavy-podding stands'],
      ['Watermelon (*Citrullus*)', '150 cm × 100 cm (1.5 m × 1.0 m = 1.5 m²)', '~6 spreading vines (plus wider walkway borders)']
    ],
    sec2: 'Work out **spacing math on paper BEFORE driving planting pegs**—predicting exact seedling needs saves nursery space and waste!',
    diagram: 'horticulture-drip-graft',
    takeaways: [
      'Divide available planted area (m²) by single-plant footprint (inter-row × intra-row in metres) to size stand counts accurately.',
      'Proper spacing promotes airflow drying morning dew rapidly and maximizes marketable fruit size.'
    ],
    qs: [
      { q: 'How many tomato seedlings should be planted inside a 6 m² net planted bed area if recommended spacing is 0.6 m between rows and 0.5 m along the row?', opts: ['10 seedlings', '20 seedlings', '36 seedlings', '60 seedlings'], ans: 1, exp: 'Each stand occupies 0.6 × 0.5 = 0.30 m²; 6 ÷ 0.30 = 20 tomato plants.' },
      { q: 'What common yield setback strikes beginners who ignore spacing tables and plant okra or tomato stands only 10 cm apart?', opts: ['Fruits grow too sweet to eat', 'Severe competition for light and water creates tall weak stems, trapped humidity, fungal leaf blight, and tiny undersized pods', 'Soil turns solid granite', 'Bees refuse to leave'], ans: 1, exp: 'Overcrowding triggers etiolation, nutrient stress, and stagnant micro-humidity favouring fungal epidemics.' }
    ]
  },
  {
    w: 2,
    title: 'Staking & Trellising Tall Tomatoes, Cucumbers & Ugwu',
    subs: ['Vertical Bamboo Stakes vsOverhead Twine Trellis Grids', 'Why Untrained Wet Ground Tomatoes Rot Before Ripening', 'Tying Soft Figure-8 Loops That Never Strangle Growing Stems'],
    sum: 'Raising climbing vegetables cleanly off muddy soil on bamboo trellises and loose figure-8 twine ties.',
    sec1: 'Leaving sprawling tomato or *Ugwu* vines lying directly across muddy rainy soil invites **belly-rot spots, snails, and splashed blight**! Drive sturdy **1.8 m treated bamboo stakes** 30 cm deep alongside tomato stands (`or build crisp overhead wire-mesh arbours for Cucumber & Fluted Pumpkin`) and tie stems gently with **soft figure-8 loops** leaving thumb-width slack so stems thicken freely without strangling!',
    tblHeaders: ['Trellising Style', 'Best Crops', 'Structural Win'],
    tblRows: [
      ['Individual Bamboo Stakes', 'Determinate & semi-indeterminate Tomato / Pepper', 'Raises heavy fruit clusters cleanly clear of mud'],
      ['Raised Wire / Bamboo Arbour ("Kpafuru")', 'Fluted Pumpkin (*Ugwu*) & Snake Gourd', 'Maximizes sunlight capture across broad lush leaf canopies'],
      ['A-Frame Net / String Trellis', 'Cucumber, Runner Beans & Bitter Gourd', 'Produces straight, spotless uniform green cucumbers easy to harvest']
    ],
    sec2: 'NEVER wrap thin nylon wire tight straight around a growing tomato stem—within three weeks the thickening stem gets cut cleanly in half!',
    takeaways: [
      'Trellising lifts fruits cleanly off wet soil, boosts sun penetration, and simplifies clean picking and scouting.',
      'Secure stems using loose figure-8 soft twine ties rather than tight loops that girdle growing stalks.'
    ],
    qs: [
      { q: 'Why do experienced cucumber and tomato growers tie climbing stems onto stakes using loose "Figure-8" soft twine loops rather than tight knots?', opts: ['Figure-8 looks purple', 'The crossed cushion prevents hard rubbing against rough stakes while leaving extra expansion room so thickening stems are never strangled', 'Tight knots attract bees', 'Twine feeds calcium'], ans: 1, exp: 'Crossed slack figure-8 loops cushion friction and accommodate secondary stem thickening safely.' },
      { q: 'How does building a sturdy raised bamboo/mesh arbour improve commercial Fluted Pumpkin (Ugwu) harvest compared to letting vines sprawl on flat soil?', opts: ['Stops rain hitting earth', 'Vines catch more sunlight, resist sandy grit splash and slug damage, and produce cleaner broad tender leaves effortless to cut cleanly', 'Shrinks seed pods', 'Turns leaves yellow'], ans: 1, exp: 'Elevated vine canopies stay clean, well-aerated, and easy to harvest hygienically.' }
    ]
  },
  {
    w: 3,
    title: 'Balanced NPK Fertilizers vs Cured Manure & Side-Dressing',
    subs: ['Decoding Bag Numbers (`NPK 15-15-15` vs `NPK 12-12-17+2MgO`)', 'Ring Application Timing (`3 Weeks & 6 Weeks After Transplanting`)', 'Preventing Fertilizer Burn & Rain Leaching'],
    sum: 'Combining organic soil-building compost with timed precision mineral NPK side-dressing rings for plump market fruits.',
    sec1: 'Organic manure builds long-term **soil sponge structure and microbes**, while crisp **NPK bags** supply fast targeted soluble nutrients during heavy flowering! On a bag labelled **`15-15-15`**, the three numbers always indicate **`% Nitrogen (N) — % Phosphorus (P₂O₅) — % Potassium (K₂O)`**. Apply **5–10 g (`1 level soda bottle-cap`)** in a **neat shallow ring `10–15 cm` AWAY from the plant stem**, cover lightly with soil, and water immediately!',
    tblHeaders: ['Fertilizer Timing Stage', 'Formula Choice', 'Placement Rule'],
    tblRows: [
      ['Basal Bed Prep (Pre-Planting)', 'Cured Compost/Manure + SSP (Phosphorus)', 'Mix smoothly deep into top 15 cm soil bed before planting'],
      ['Active Vegetative (`3 Weeks Post-Transplant`)', 'NPK 15-15-15 (Balanced growth boost)', '1 soda bottle-cap (~5–8 g) buried lightly 10 cm around stem ring'],
      ['Flowering & Fruit Fill (`6 Weeks+`)', 'NPK 12-12-17+MgO or Potassium-rich boost', 'Boosts fruit firmness, blossom survival & sweet tomato Brix']
    ],
    sec2: 'NEVER pour dry salty NPK crystals straight touching wet tomato stems—**osmotic salt pull wilts and burns living bark brown!**',
    takeaways: [
      'On every NPK fertilizer bag, numbers represent % Nitrogen, % Phosphorus, and % Potassium in fixed N-P-K order.',
      'Place mineral side-dressing 10–15 cm away from the stem in a light covered ring and water gently to prevent root salt burn.'
    ],
    qs: [
      { q: 'On a 50 kg bag printed "NPK 12-12-17", what nutrient percentage does the final number "17" represent?', opts: ['17% Calcium', '17% Potassium (K₂O) supporting fruit quality, sweetness, and disease resilience', '17% Iron filings', '17% Moisture'], ans: 1, exp: 'Fertilizer ratios universally list N (Nitrogen) - P (Phosphorus) - K (Potassium) in order.' },
      { q: 'Why should dry granular NPK side-dressing be tucked into soil 10–15 cm away from the base of a young pepper plant rather than piled against the stem?', opts: ['Stems repel rain', 'Concentrated mineral fertilizer salts pull water rapidly out of tender stem bark and surface roots, causing severe chemical "fertilizer burn"', 'Roots live 5 metres away', 'Sunlight evaporates white grains'], ans: 1, exp: 'High localized osmotic potential dehydrates contacting plant cells unless spaced gently outward.' }
    ]
  },
  {
    w: 4,
    title: 'Drip Irrigation Tape Basics: Emitters, Filters & Gravity Tanks',
    subs: ['Gravity Elevation (`1.5 m–2 m Stand`) Running Low-Pressure Drip Lines', 'Mandatory 120-Mesh Disc/Screen Filters Blocking Emitter Sand Clogs', 'Computing Flow Rates (`Litres/Hour`) Across 100-Plant Rows'],
    sum: 'Assembling gravity-fed market-garden drip kits that slash water pump fuel costs while keeping foliage crisp and dry.',
    sec1: 'Carrying heavy watering cans back and forth wastes half a grower’s morning! Raising a **1,000-Litre GeePee tank `1.5–2.0 metres` high** feeds water gently through **16 mm flat drip tapes** carrying tiny factory drippers every `20–30 cm`. Every single kit MUST install a **Screen or Disc Filter (`120 mesh`)** right after the tank valve—one grain of dirt plugs fifty tiny drippers cleanly!',
    tblHeaders: ['Drip Component', 'Engineering Role', 'Maintenance Rule'],
    tblRows: [
      ['1.5 m+ Elevated Water Tank', 'Generates natural ~0.15–0.20 bar gravity head pressure', 'Keep tank lid tightly shut blocking sunlight green algae growth'],
      ['120-Mesh Screen/Disc Filter', 'Traps sand, insects & rust before thin lateral tapes', 'Open and rinse filter cartridge cleanly every week!'],
      ['End-Line Flush Clamps', 'Seals far ends of 16 mm drip tapes under pressure', 'Unfold end clamps monthly flushing dusty silt straight out']
    ],
    sec2: 'If drip line pressure drops unevenly at the end of a long 40 m row, split rows shorter from a **central mainline tee** so first and last plants drink equally!',
    takeaways: [
      'A 120-mesh inline filter between water tank and drip tapes prevents sand and algae particles from plugging narrow emitters.',
      'Periodic unfolding of tape tail ends flushes fine silt buildup cleanly out of irrigation laterals.'
    ],
    qs: [
      { q: 'Which inexpensive component installed directly downstream of a garden drip-irrigation water tank prevents tiny emitters from blocking with sand or algae?', opts: ['Extra wooden stake', 'A 120-mesh inline screen or disc filter cleaned weekly', 'A high-wattage soldering iron', 'Bare open hose tail'], ans: 1, exp: 'Fine 120-mesh filtration traps suspended grit before water enters micro-dripper labyrinth paths.' },
      { q: 'Why do commercial growers keep drip-irrigation water tanks shaded or tightly lidded with dark opaque tanks rather than clear uncovered basins?', opts: ['Dark water tastes salty', 'Blocking sunlight stops green algae colonies from blooming inside warm water and sliming drip emitters shut', 'Open tanks make pipes freeze', 'Lids double water pressure'], ans: 1, exp: 'Light exclusion stops photosynthetic algal biofilm clogging inside drip channels.' }
    ]
  },
  {
    w: 5,
    title: 'Integrated Pest Management (IPM): Trap Crops, Traps & Thresholds',
    subs: ['Pyramid of IPM: Cultural -> Mechanical -> Biological -> Targeted Bio/Chemical Last', 'Using Yellow Sticky Cards & Pheromone Fruit-Fly Bottles', 'Planting Repellent French Marigold & Basil Borders'],
    sum: 'Combining clean hygiene, bright yellow traps, companion herbs, and natural ladybirds so chemicals become a rare last resort.',
    sec1: '**Integrated Pest Management (`IPM`)** never waits passively until caterpillars strip beds bare—nor sprays harsh neurotoxins blindly every Friday! Instead, IPM stacks clean smart steps: **(1) Resistant varieties + sanitation -> (2) Physical nets & Yellow Sticky Cards catching adult whiteflies/aphids -> (3) Protecting friendly Ladybird beetles & Praying Mantises -> (4) Only spraying targeted Neem/authorized sprays when Economic Thresholds exceed tolerance!**',
    tblHeaders: ['IPM Tactic', 'Category', 'Garden Target'],
    tblRows: [
      ['Bright Yellow Sticky Cards', 'Mechanical Trap', 'Attracts & monitors winged Whiteflies, Fungus Gnats & Aphids'],
      ['French Marigold (*Tagetes*) Intercrop', 'Botanical Companion', 'Exudes root compounds suppressing Root-Knot Nematodes'],
      ['Protecting Ladybirds & Hoverflies', 'Biological Control', 'Each ladybird larva consumes dozens of aphids daily for free!']
    ],
    sec2: 'Check hanging **Yellow Sticky Cards** first thing Monday—seeing 20 newly stuck whiteflies warns you cleanly days BEFORE leaves start curling!',
    takeaways: [
      'IPM prioritizes prevention, sanitation, mechanical traps, and beneficial insects before turning to selective sprays.',
      'Bright yellow sticky cards work simultaneously as early warning scouts and mechanical whitefly reducers.'
    ],
    qs: [
      { q: 'In Integrated Pest Management (IPM), why do knowledgeable growers celebrate spotting red-and-black Ladybird Beetles crawling over pepper shoots?', opts: ['Ladybirds pollinate grass roots', 'Adult ladybirds and their alligator-shaped larvae voraciously eat destructive aphids and soft-bodied pests naturally', 'They frighten away birds', 'They fertilize leaves with NPK'], ans: 1, exp: 'Conserving predatory beneficial insects provides free continuous biological pest suppression.' },
      { q: 'Which hanging tool in a vegetable garden relies on colour vision rather than poison to attract and monitor winged adult whiteflies early?', opts: ['Black iron padlock', 'Bright yellow sticky monitoring cards', 'Clear glass jars of tap water', 'Rusty zinc sheets'], ans: 1, exp: 'Whiteflies and winged aphids are visually attracted strongly to bright yellow wavelengths.' }
    ]
  },
  {
    w: 6,
    title: 'Breaking Fungal Blight & Wilt Cycles With 4-Family Crop Rotation',
    subs: ['Grouping *Solanaceae*, *Cucurbitaceae*, *Fabaceae* & *Malvaceae*', 'Why Planting Tomato After Pepper Still Breeds Shared Wilt!', 'Nitrogen-Fixing Cowpea/Bean Breaks Between Fruit Crops'],
    sum: 'Designing smart crop rotations by botanical family—stopping stubborn *Solanaceae* diseases without sterilizing soil chemically.',
    sec1: 'Many beginners think moving from **Tomato to Pepper (`or Garden Egg`)** counts as "crop rotation"—WRONG! Tomato, Pepper, Eggplants (*Igba*), and Irish Potato ALL belong to the same **`Solanaceae` (Nightshade) family** and share identical devastating wilt fungi and nematodes! Always rotate smoothly across **4 distinct families (`Nightshades -> Legumes/Beans -> Leafy Greens/Okra -> Cucurbits/Watermelon`)** across 3–4 growing cycles!',
    tblHeaders: ['Botanical Family', 'Common Nigerian Crops', 'Soil & Rotation Role'],
    tblRows: [
      ['*Solanaceae* (Nightshade)', 'Tomato, Pepper, Garden Egg, Irish Potato', 'Heavy nutrient feeders; high wilt/nematode risk if repeated!'],
      ['*Fabaceae* (Legumes)', 'Cowpea, Vegetable Beans, Groundnut', 'Fixes atmospheric Nitrogen into soil nodules while starving tomato wilt!'],
      ['*Cucurbitaceae* (Vine Cucurbits)', 'Watermelon, Cucumber, Fluted Pumpkin (*Ugwu*)', 'Broad shade vines suppress weeds cleanly during rotation cycle']
    ],
    sec2: 'Post a small **4-Bed Crop Map** inside the school tool shed showing what family grew in Bed A–D last term so no class accidentally repeats nightshades!',
    takeaways: [
      'Tomato, pepper, and garden egg share the Solanaceae family; rotating one directly into another fails to break disease cycles.',
      'Inserting legumes (cowpea/beans) between fruiting beds rebuilds soil nitrogen while starving family-specific pathogens.'
    ],
    qs: [
      { q: 'Why does planting sweet bell peppers immediately after harvesting wilting tomatoes in the exact same soil bed fail as effective crop rotation?', opts: ['Peppers grow underground', 'Both pepper and tomato belong to the Solanaceae botanical family and share nearly identical fungal wilts and nematodes', 'Peppers need zero sunlight', 'Tomatoes fix too much nitrogen'], ans: 1, exp: 'Effective crop rotation switches strictly across unrelated plant families.' },
      { q: 'Which plant family acts as a double-duty rotation hero by breaking tomato disease cycles while enriching soil nitrogen via root-nodule bacteria?', opts: ['Solanaceae (Garden egg)', 'Fabaceae (Legumes such as cowpea and runner beans)', 'Grasses only', 'Citrus'], ans: 1, exp: 'Rhizobium symbiosis inside legume root nodules adds natural nitrogen while interrupting Solanaceae pathogens.' }
    ]
  },
  {
    w: 7,
    title: 'Weed Ecology & Shallow Inter-Row Cultivation Without Root Pruning',
    subs: ['Why Weeds Steal Water, Light, Nutrients & Harbour Mosaic Viruses', 'Shallow Skimming (`2–3 cm`) With Stirrup/Hand Hoes vs Deep Chopping', 'Removing Weeds Strictly BEFORE Flowering'],
    sum: 'Controlling aggressive tropical weeds gently in the top 2–3 cm crust while leaving horizontal feeder roots unharmed.',
    sec1: 'Letting spiny pigweed or waterleaf grow knee-high beside young carrots or onions slashes harvest weight by over half! Even worse, digging deep **`15 cm` iron hoe strokes** right beside fruiting tomato stems slices off shallow white **feeder roots** causing blossoms to drop. Instead, skim weeds cleanly at the **`2–3 cm` surface** while tiny (`2-leaf thread stage`) BEFORE weeds drop thousands of dormant seeds!',
    tblHeaders: ['Weed Stage', 'Competition Impact', 'Best Control Tool'],
    tblRows: [
      ['White-Thread / 2-Leaf Seedling', 'Zero competition yet; super easy 5-min clear!', 'Gentle Dutch/Stirrup hoe skimming 2 cm surface dry morning'],
      ['Knee-High Flowering Stage', 'Steals water/NPK AND hosts Aphids/Viruses!', 'Hand-pull gently holding crop stem base steady; never dump seeds in compost!'],
      ['Rhizome Weeds (Speargrass / Nutgrass)', 'Regrows fast from underground white runners', 'Deep careful fork-lifting of intact white rhizomes + thick solarizing mulch']
    ],
    sec2: 'Remember the golden garden proverb: ***"One year’s seeding equals seven years’ weeding!"*** Never toss flowering weeds onto school compost heaps.',
    takeaways: [
      'Weeds compete aggressively for moisture, nutrients, and light while sheltering destructive insect vectors.',
      'Skim annual weeds shallowly at 2–3 cm before flowering to avoid chopping delicate crop feeder roots.'
    ],
    qs: [
      { q: 'What damage occurs if a worker swings a heavy deep hoe 12 cm down right next to flowering pepper plants?', opts: ['Peppers double flower speed', 'Deep hoe blades slice off horizontal surface feeder roots, abruptly stressing plants and triggering flower/fruit drop', 'Soil turns pure compost', 'Drip tapes grow wider'], ans: 1, exp: 'Most active vegetable feeder roots occupy the fertile upper soil zone near the plant.' },
      { q: 'Why should pulled garden weeds bearing ripe seed heads NEVER be thrown directly into cool backyard compost piles?', opts: ['Weed seeds explode', 'Cool home compost heaps rarely heat hot enough to kill hardy weed seeds, spreading weeds across every bed next season', 'Seeds turn compost blue', 'Earthworms reject leaves'], ans: 1, exp: 'Unkilled seeds survive gentle decomposition and turn finished compost into a fresh weed seedbank.' }
    ]
  },
  {
    w: 8,
    title: 'Pruning Tomato Suckers & Topping Leafy Vegetables for Yield',
    subs: ['Removing Side Shoots ("Axil Suckers") in Indeterminate Tomatoes', 'Pinching Growing Tips ("Topping") on *Ugwu* & *Amaranthus* for Bushiness', 'Removing Lower Yellow Ground-Touching Leaves Early'],
    sum: 'Directing plant energy cleanly into plump upper trusses or dense side harvests through smart selective pruning.',
    sec1: 'Pruning isn’t guesswork—it steers plant energy cleanly! On tall trellised **Indeterminate Tomatoes**, pinch tiny **side suckers** sprouting right inside the **45° angle ("axil")** between main stem and side leaf branch while smaller than a matchstick—sending nutrition straight into big plump tomatoes rather than messy tangles! Conversely, cleanly pinching the **main tip (`Topping`)** of young *Ugwu* or *Amaranthus* triggers **4–6 lush side branches** bursting with tender leaves!',
    tblHeaders: ['Crop Technique', 'Where You Pinch/Cut', 'Physiological Result'],
    tblRows: [
      ['Tomato Sucker Removal (Indeterminate)', '45° stem-to-branch axil shoots (< 5 cm long)', 'Opens airy stem airflow & produces larger, fewer-blight fruits'],
      ['Lower Leaf Skirting (Tomato)', 'Old yellow bottom leaves < 25 cm above damp soil', 'Breaks mud-splash Early Blight ladder upward'],
      ['Topping Leafy Greens (*Tete* / *Ugwu*)', 'Clean sharp pinch above 4th–6th node leaf pair', 'Breaks apical dominance so dense leafy side shoots multiply!']
    ],
    sec2: 'Snap tomato suckers early **dry morning** using clean fingertips so fresh tiny wounds seal fast in dry breeze—leaving wet dark pruning scars late evening invites gray mold!',
    takeaways: [
      'Pinching axillary suckers in tall indeterminate tomatoes focuses energy into larger clean fruits and reduces canopy humidity.',
      'Topping leafy shoots breaks apical dominance and stimulates vigorous edible side branching in Ugwu and Amaranthus.'
    ],
    qs: [
      { q: 'On a trellised tall tomato plant, exactly where do unwanted "suckers" emerge that steal energy and clutter airflow if left unchecked?', opts: ['From underneath dry root tips', 'Inside the 45-degree V-shaped axil angle directly between the main stem and each leaf branch', 'Inside flower petals only', 'From dried wooden stakes'], ans: 1, exp: 'Axillary shoots sprout cleanly at leaf-node junctions along the main indeterminate stem.' },
      { q: 'Why do leafy-vegetable growers intentionally pinch off the single tallest tip ("topping") of young Amaranthus or Ugwu stems?', opts: ['Kill the plant fast', 'Breaking apical dominance stimulates multiple side buds to shoot outward, doubling harvestable tender green stems', 'Turn stems into tubers', 'Stop roots absorbing nitrogen'], ans: 1, exp: 'Removing the dominant terminal bud drops auxin suppression on lateral nodes.' }
    ]
  },
  {
    w: 9,
    title: 'Harvest Maturity Indicators: Knowing Exactly When to Pick',
    subs: ['Tomato Breaker-Pink Stage vs Vine-Red for Long Transport', 'Snapping Tender Okra Tips ("Crisp Snap Without Stringy Wood!")', 'Thumping Watermelon Tendril & Cream Ground-Spot Checks'],
    sum: 'Spotting non-destructive maturity indicators for okra, tomato, watermelon, and leafy greens to capture peak flavour and shelf life.',
    sec1: 'Picking unripe pale melons ruins buyer trust—while picking mushy dead-ripe tomatoes leaks sour juice before reaching city markets! Harvest **Okra every 2–3 days** when young green tips snap crisply cleanly (`hard woody pods don’t snap—they bend tough and fibrous!`); pick distant-market tomatoes cleanly at **"Breaker-Pink" (`first blush of colour at blossom base`)**; and check **Watermelon harvest readiness** via **two reliable clues: dried brown curly tendril nearest the fruit AND rich creamy-yellow ground belly spot!**',
    tblHeaders: ['Market Crop', 'Reliable Maturity Clue', 'Wrong Timing Loss'],
    tblRows: [
      ['Tomato (Regional Market)', 'Breaker / Turning pink-orange blush on bottom', 'Dead-soft red fruit crushes under truck crates within 24 hours'],
      ['Okra Pods', '6–8 cm length; pod tip bends and SNAPS crisply', 'Waiting 3 extra days turns pods tough woody unmarketable string'],
      ['Watermelon', 'Adjacent tendril turns crisp brown + pale white belly turns creamy yellow', 'Hollow unripe pink-white melons fail sweet taste tests']
    ],
    sec2: 'Harvest **leafy *Tete* and *Ewedu* strictly in cool morning dew (`6:30–8:30 AM`)** using clean sharp knives—hot 2:00 PM harvests wilt limp within 40 minutes!',
    takeaways: [
      'Harvest distant-market tomatoes at the firm breaker-pink stage and pick okra every 2–3 days while tips snap crisply.',
      'A dried brown curly tendril next to the stem paired with a creamy yellow ground spot confirms ripe watermelon.'
    ],
    qs: [
      { q: 'Besides checking the pale belly "ground spot" turning creamy yellow, what visual vine clue reliably signals a watermelon is ready for harvest?', opts: ['Flowers turn bright purple', 'The tiny curly tendril growing directly opposite the melon stem dries brown and brittle', 'Main stem splits in half', 'Leaves drop off completely'], ans: 1, exp: 'Physiological stem-node tendril browning correlates reliably with peak fruit Brix sugar accumulation.' },
      { q: 'Why do commercial tomato growers shipping fruit across states harvest largely at the firm "Breaker-Pink" stage rather than deep mushy full red?', opts: ['Green tomatoes cost double', 'Breaker fruits have completed seed/sugar fill yet remain firm enough to survive crate stacking and ripen evenly red en route', 'Red skin stops photosynthesis', 'Pink fruit repels scale weight'], ans: 1, exp: 'Breaker-stage climacteric tomatoes travel with minimal bruising and colour up cleanly at market.' }
    ]
  },
  {
    w: 10,
    title: 'Clean Field Crates, Shade Pre-Cooling & Zero-Bruise Transport',
    subs: ['Why Woven Polythene Sacks & Raffia Baskets Crush Tomatoes ("50% Loss!")', 'Switching to Stackable Rigid Ventilated Plastic Crates', 'Moving Picked Harvest Immediately Into Damp Shaded Packing Sheds'],
    sum: 'Replacing jagged raffia baskets with smooth ventilated plastic crates and shaded field cooling to halve Nigerian post-harvest food waste.',
    sec1: 'Over **40% of Nigerian tomatoes never reach a cooking pot** simply because rough sharp woven **raffia baskets and jammed sacks** tear soft skins and boil juice inside unshaded afternoon trucks! Switching cleanly to **smooth-walled ventilated stackable plastic crates (`max 20–25 kg per crate`)** paired with **immediate shade-shed cooling (`never baking full crates under blazing farm sun!`)** turns bruised waste straight into clean Grade-A cash!',
    tblHeaders: ['Packaging Option', 'Compression & Airflow', 'Typical Post-Harvest Loss'],
    tblRows: [
      ['Overstuffed Raffia Basket / Poly Sack', 'Sharp bamboo edges puncture skins; centre heats fast', 'Severe (> 35%–45% crushed rot within 48 hrs)'],
      ['Smooth Ventilated Plastic Crate', 'Rigid stackable walls carry truck weight cleanly off fruit!', 'Minimal (< 5% bruising; commands top market price!)'],
      ['Pre-Grading & Shade Hold', 'Removes cracked diseased fruit right in field shed', 'Stops ONE soft rotten fruit infecting an entire clean crate']
    ],
    sec2: 'NEVER pack one cracked muddy fruit inside a clean Grade-A crate—soft rot spreads exponentially overnight!',
    takeaways: [
      'Rigid ventilated plastic crates bear stacked weight cleanly and cut transport bruising far below raffia baskets.',
      'Pre-sorting bruised fruit and cooling crates promptly under deep shade preserves crispness and doubles shelf life.'
    ],
    qs: [
      { q: 'How do rigid stackable ventilated plastic crates reduce tomato post-harvest loss dramatically compared with traditional woven raffia baskets?', opts: ['Plastic turns green tomatoes sweet', 'Smooth interior walls stop punctures while solid corner rims absorb stacked vehicle weight off fragile fruits below', 'Crates refrigerate fruit to -10°C', 'Plastic adds wax polish'], ans: 1, exp: 'Load-bearing smooth plastic corners isolate delicate fruit from compression crushing and abrasion tears.' },
      { q: 'Why must workers immediately transfer harvested vegetable crates out of open field sun into a cool airy packing shade?', opts: ['Sun fades crate colours', 'Eliminating rapid solar heat buildup slows respiration and wilting sharply before transport', 'Shade cures plastic lids', 'Wind adds water weight'], ans: 1, exp: 'Lowering field heat rapidly slashes moisture loss and enzymatic softening.' }
    ]
  },
  {
    w: 11,
    title: 'Supervised JSS 2 Practical: Spacing Layout, Drip Filter & IPM Audit',
    subs: ['Measuring & Pegging Crisp 60 cm × 50 cm Staked Bed Rows', 'Flushing a 120-Mesh Drip Filter & Inspecting Emitter Uniformity', 'Identifying Two Beneficial Insects vs One Pests on Yellow Cards'],
    sum: 'Executing JSS 2 field engineering—pegging clean spacing geometry, calibrating NPK ring distance, flushing drip filters, and auditing IPM cards.',
    sec1: 'Working smoothly in field teams, learners lay out exact **60 cm × 50 cm pegs**, fit loose **figure-8 twine ties** on staked tomato shoots, pinch one true axil sucker cleanly, measure **10–15 cm safe NPK side-dress radius**, and disassemble/rinse a **120-mesh drip screen filter** without tearing the gasket!',
    tblHeaders: ['JSS 2 Check Station', 'Mastery Benchmark', 'Failure Indicator'],
    tblRows: [
      ['Spacing & Staking', 'Even grid counts; soft figure-8 loops; zero stem strangling', 'Crowded zigzag planting or tight knots cutting bark'],
      ['Drip & Fertility', 'Cleanly rinsed 120-mesh screen; 10–15 cm covered NPK ring', 'Forgetting O-ring gasket or pouring salt against stem'],
      ['IPM & Harvest', 'Fresh yellow sticky check + correct breaker/snap harvest demo', 'Confusing beneficial ladybird larvae with leaf pests!']
    ],
    sec2: 'Cross-check your **harvested plastic crate count and net kilogram weight** cleanly inside your plot ledger!',
    takeaways: [
      'Consistent grid spacing, loose trellising, filtered drip supply, and IPM monitoring form a complete high-yield market system.',
      'Clean O-ring filter assembly prevents pressurized leaks at tank risers.'
    ],
    qs: [
      { q: 'During the JSS 2 drip-filter maintenance drill, what happens if a student loses or skips replacing the black rubber O-ring inside the 120-mesh filter housing?', opts: ['Water stops completely', 'Water spurts sideways under tank pressure around filter threads instead of flowing purely through the clean screen', 'Algae dies faster', 'Tank turns empty backward'], ans: 1, exp: 'The rubber O-ring provides the watertight seal forcing all flow cleanly across the filter mesh.' },
      { q: 'Which two field actions executed together keep trellised market tomatoes healthier and higher-yielding throughout the rainy season?', opts: ['Crowding plants 15 cm apart + packing ripe mushy fruit in sacks', 'Removing lower splash-zone yellow leaves + tying upper stems with slack figure-8 loops at 60×50 cm spacing', 'Pouring dry NPK onto stems + burying weeds with seeds', 'Never rotating out of pepper'], ans: 1, exp: 'Lower leaf skirting, spacing, and non-strangling vertical trellising dramatically curb fungal blight and bruising.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 2 Market-Garden Consolidation & Season Yield Costing',
    subs: ['Reviewing Spacing Math, NPK Ratios, Drip Filters & 4-Family Rotation', 'Calculating Seed-to-Crate Revenue Minus Input Expenses', 'Previewing JSS 3 Grafting, Compost C:N Ratios & Soil Liming!'],
    sum: 'Connecting Year 2 intensive vegetable engineering and field-to-crate business costing cleanly ahead of JSS 3 plant propagation mastery.',
    sec1: 'You now run real market-garden systems! In JSS 2 Term 2, you mastered **spacing density formulas**, **figure-8 bamboo trellising**, **`N-P-K` ratio math & non-burn rings**, **gravity drip 120-mesh filtration**, **IPM ladybirds & yellow traps**, **4-family rotation out of *Solanaceae***, **tomato sucker pruning**, and **plastic crate cool chains**. Next year in JSS 3, you step up to **citrus budding, mango grafting, hot C:N composting, and BECE agribusiness!**',
    tblHeaders: ['JSS 2 Mastery Pillar', 'Practical Control Rule', 'Economic Benefit'],
    tblRows: [
      ['Spacing & Rotation', 'Stand formula + Never follow Tomato with Pepper', 'Fewer blight epidemics; uniform premium fruit size'],
      ['Drip & Fertility', '120-mesh filter + covered 10–15 cm NPK rings', 'Zero root burn; water/fuel labour slashed > 50%'],
      ['Harvest & Crate Logistics', 'Breaker-pink / crisp okra snap + ventilated crates', 'Cuts post-harvest rot from ~40% down near < 5%!']
    ],
    sec2: 'Compute simple **Plot Gross Margin (`Crate Sales Income − Seed/Manure/NPK/Crate Costs`)** cleanly before breaking for term holidays!',
    takeaways: [
      'Combining sound agronomy (spacing, IPM, rotation) with low-bruise ventilated crates unlocks profitable market horticulture.',
      'JSS 3 expands into clonal budding/grafting, hot C:N compost chemistry, and BECE mastery.'
    ],
    qs: [
      { q: 'If a JSS 2 school garden spends ₦18,500 on tomato seeds, cured manure, NPK, and twine, and harvests 12 plastic crates sold cleanly at ₦4,200 per crate, what is the Gross Margin before fixed tool costs?', opts: ['₦18,500', '₦31,900', '₦50,400', '₦68,900'], ans: 1, exp: 'Total Revenue = 12 × ₦4,200 = ₦50,400; Gross Margin = ₦50,400 − ₦18,500 = ₦31,900.' },
      { q: 'Which critical agricultural mistake explains why a farmer harvests heavy crates in the field yet still loses half their earnings before selling in city markets?', opts: ['Using 120-mesh filters', 'Packing ripe soft fruit deeply inside sharp raffia baskets or poly sacks without shade pre-cooling', 'Pruning early tomato suckers', 'Rotating tomatoes with cowpea'], ans: 1, exp: 'Mechanical compression, sharp basket abrasion, and field heat drive massive post-harvest spoilage.' }
    ]
  }
];

const JSS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Asexual Propagation: Citrus T-Budding & Mango Cleft Grafting',
    subs: ['Why True-to-Type Tree Fruits Need Grafting Instead of Seeds!', 'Aligning Cambium Rings Between Scion & Hardy Rootstock', 'Inverted-T Citrus Budding & Wedge-Cleft Mango Grafting Steps'],
    sum: 'Mastering clonal budding and grafting so improved sweet mango and citrus trees fruit in 2–3 years instead of waiting 8 sour seedling years.',
    sec1: 'Planting a mango or sweet orange seed rarely produces the exact delicious parent fruit—cross-pollination scrambles genes AND seedling trees tower high waiting **7–9 years** to fruit! Instead, horticulturalists join a hardy disease-resistant **Rootstock** (`grown from sour rough lemon or wild mango seed`) onto an elite fruiting **Scion** (`budstick` from a proven sweet tree). The golden law: **Living greenish Cambium layers (`just under outer bark!`) MUST touch tightly and stay sealed airtight with grafting tape!**',
    tblHeaders: ['Grafting / Budding Method', 'Best Nigerian Fruit Crop', 'Why Cambium Contact Matters'],
    tblRows: [
      ['Inverted-T Shield Budding', 'Sweet Orange, Tangelo, Lemon onto Rough Lemon stock', 'Green vascular cambium fuses single eye bud within 14–21 days; inverted T sheds rain water!'],
      ['Top-Wedge / Cleft Grafting', 'Improved Mango (*Julie* / *Alphonso*), Avocado, Cocoa', 'Matching razor-clean beveled wedge faces fuses sap pipes fast; covers cut scion cleanly against dry heat'],
      ['Wrap Seal & Shade Bag', 'All hot-climate field grafts', 'Parafilm / clean poly strip blocks air drying & fungal rain seep till flush']
    ],
    sec2: 'NEVER forget to **rub off wild rootstock sprouts shooting BELOW the graft union**—otherwise vigorous wild sour stock chokes out your sweet grafted scion!',
    diagram: 'horticulture-drip-graft',
    takeaways: [
      'Budding and grafting fuse compatible cambium layers to preserve exact elite fruit quality and shorten fruiting wait to 2–3 years.',
      'Always remove wild suckers sprouting below the graft union so the rootstock does not overpower the grafted scion.'
    ],
    qs: [
      { q: 'Why do commercial citrus nurseries bud sweet orange scion eyes onto hardy Rough Lemon rootstocks using an "Inverted-T" incision in rainy tropical climates?', opts: ['Rough lemon tastes sweeter than orange', 'The downward-opening inverted-T flap sheds falling storm rainwater cleanly outward instead of funneling water down to rot the bud', 'Citrus refuses upright knives', 'Rough lemon seeds turn purple'], ans: 1, exp: 'Inverted-T bark flaps shed rain downward like roof shingles, keeping the delicate cambium union dry.' },
      { q: 'What crucial aftercare mistake destroys a newly healed sweet mango graft within months after sprouting green leaves?', opts: ['Watering the rootstock base gently', 'Allowing vigorous wild shoots growing BELOW the graft union to keep growing and outcompete the sweet scion above', 'Removing the shading paper cap slowly after bud break', 'Staking the straight stem lightly'], ans: 1, exp: 'Rootstock shoots draw water directly from roots first and rapidly starve the upper grafted scion if unpruned.' }
    ]
  },
  {
    w: 2,
    title: 'Stem Cuttings, Rooting Hormones & Coconut-Water Alternatives',
    subs: ['Softwood vs Semi-Hardwood vs Hardwood Cuttings', 'Cutting Below a Node, Stripping Lower Leaves & Mist Humidity', 'Using Commercial IBA Rooting Powder or Fresh Coconut Water'],
    sum: 'Propagating hibiscus, bougainvillea, bitter-leaf, and cassava cleanly from uniform cuttings with high root-strike success.',
    sec1: 'How do nurseries multiply thousands of identical colourful **Ixora, Rose, Bougainvillea, or Bitter-leaf (`Ewuro`)** shrubs fast? Through **Stem Cuttings (`15–20 cm` pencil-thick pieces carrying 3–4 nodes)**! Trim the bottom flat **right beneath a node** (`where rooting hormones naturally pool!`), strip lower leaves (`keeping only 2–3 half-trimmed upper leaves reducing moisture loss`), dip cleanly into **IBA rooting powder (`or fresh natural coconut water rich in cytokinins/auxin cofactors`)**, and keep inside a **shaded high-humidity poly propagation chamber**!',
    tblHeaders: ['Cutting Wood Stage', 'Example Crops', 'Ideal Propagation Bed'],
    tblRows: [
      ['Softwood Tip Cutting', 'Coleus, Sweet Potato vine, Soft Herb mint/basil', 'Quick mist/clear plastic humidity dome out of harsh direct sun'],
      ['Semi-Hardwood Cutting', 'Hibiscus, Ixora, Bougainvillea, Croton', 'Sharp clean river sand + coco coir mix dipped in IBA rooting powder'],
      ['Hardwood Cutting', 'Cassava stakes, Gliricidia, Moringa', 'Firmly angled outdoors in loose loamy beds keeping buds upright!']
    ],
    sec2: 'Check cutting orientation carefully before poking into sand: **buds MUST point UPWARD toward the sky** (`plant upside down and roots fail miserably!` ).',
    takeaways: [
      'Trim the base of stem cuttings neatly just below a node where meristematic cells rapidly differentiate into roots.',
      'Enclose leafy cuttings in shaded humid chambers so leaves stay hydrated until new roots form.'
    ],
    qs: [
      { q: 'When preparing a 15 cm leafy semi-hardwood hibiscus cutting, why do propagators remove lower leaves and trim remaining upper leaves in half?', opts: ['Make sticks look tidy for photos', 'Minimize leaf surface area losing precious moisture through transpiration before new roots grow to drink water', 'Prevent photosynthesis permanently', 'Attract whiteflies'], ans: 1, exp: 'Cutting without roots cannot replenish heavy water loss; trimming foliage preserves turgor pressure safely.' },
      { q: 'Why do nurserymen cut the bottom end of a stem cutting straight just beneath a swollen stem node?', opts: ['Wood looks lighter inside', 'Natural plant auxins and meristematic root-initial cells concentrate most densely at node junctions', 'Tops refuse to absorb water', 'Sand sticks tighter there'], ans: 1, exp: 'Nodal regions initiate adventitious roots fastest and most reliably.' }
    ]
  },
  {
    w: 3,
    title: 'Air-Layering, Ground Layering & Corm/Sucker Multiplication',
    subs: ['Propagating Plantain & Banana Sword vs Maiden Suckers', 'Selecting Clean Pineapple Crowns & Slips', 'Simple Ground Layering of Trailing Shrubs'],
    sum: 'Expanding pineapple, plantain, and woody ornamentals cleanly using suckers, crowns, and simple layering.',
    sec1: 'Why pay high fees for imported plantain suckers when clean farm **Sword Suckers** (`narrow lance leaves + plump white corms`) outgrow weak broad-leaved **Water Suckers** every season? Better still, **split-corm PIF macropropagation (`removing outer leaf sheaths and cutting central bud gently`)** multiplies **20–40 clean plantlets** from a single healthy plantain corm inside damp sawdust boxes—cutting deadly **Banana Weevil & Nematode** spread across school orchards!',
    tblHeaders: ['Propagule Type', 'Crop Example', 'Nursery Quality Check'],
    tblRows: [
      ['Sword Sucker (vs Water Sucker)', 'Plantain & Banana', 'Narrow pointed young leaves + thick muscular conical corm = Fast strong bunch!'],
      ['Pared / Hot-Water Corm', 'Clean Orchard Plantain', 'Peel dark brown soil-root bark off white corm + hot-water dip kills hidden nematodes!'],
      ['Pineapple Crown / Slips', 'Smooth Cayenne / Sugar Loaf Pineapple', 'Cure cut base upside-down in dry shade 2–3 days before planting so base callouses rot-free!']
    ],
    sec2: 'Dry freshly twisted **Pineapple crowns upside-down in shaded breeze for 48 hours** before planting—planting juicy fresh wet crowns straight into damp soil rots bases fast!',
    takeaways: [
      'Sword suckers have conical bases and narrow sword leaves, delivering far stronger plantain bunches than broad-leaved water suckers.',
      'Cure cut pineapple crowns in dry shade for 2–3 days so basal wound surfaces callous prior to soil planting.'
    ],
    qs: [
      { q: 'When selecting plantain suckers from a clean healthy mother mat, why do experienced growers choose "Sword Suckers" over broad-leaved "Water Suckers"?', opts: ['Sword suckers never need sunlight', 'Sword suckers possess large sturdy corms deeply anchored into the mother plant, fruiting earlier with heavier bunches', 'Water suckers float on rivers', 'Sword suckers yield blue plantains'], ans: 1, exp: 'Sword suckers draw strong maternal energy reserves to build vigorous pseudostems.' },
      { q: 'Why do farmers cure freshly separated pineapple crowns and slips under shaded air for 2–3 days before pushing them into damp beds?', opts: ['Shrinks thorny spikes', 'Allowing fresh wet basal cuts to dry and seal into a firm protective callous prevents soil fungal rot after planting', 'Makes crowns absorb rain faster', 'Turns crowns into seeds'], ans: 1, exp: 'Suberized dry basal callousing blocks soil-borne Phytophthora base rot.' }
    ]
  },
  {
    w: 4,
    title: 'Hot-Compost Heap Engineering: Carbon-to-Nitrogen (`C:N`) Ratio',
    subs: ['Balancing Brown Carbon (`30 Parts`) vs Green Nitrogen (`1 Part` / 2–3:1 Volume)', 'Reaching `55°C–65°C` Thermophilic Core Heat Killing Weed Seeds', 'Squeeze Moisture Test & Two-Week Turning Schedule'],
    sum: 'Constructing roaring odor-free hot compost heaps (`~60°C`) using layered brown carbon and green nitrogen that kill weed seeds cleanly.',
    sec1: 'Piling wet kitchen peelings alone turns slimy cold and stinks rotten! True **Hot Aerobic Compost** balances **Browns (Carbon-rich dry leaves, wood shavings, dry corn stalks — 2 to 3 buckets)** with **Greens (Nitrogen-rich fresh grass clippings, legume vines, cured kitchen greens/manure — 1 bucket)** targeting an active **`~30:1` C:N chemical ratio**. Keep moisture like a **wrung sponge (`50–60%`)** in a **1 m × 1 m × 1 m** minimum pile so beneficial heat-loving microbes roar up to **`55°C–65°C`**, sanitizing pathogens and cooking weed seeds dead inside 6–8 weeks!',
    tblHeaders: ['Compost Ingredient Class', 'Local Examples', 'If Too Much Added...'],
    tblRows: [
      ['"Browns" (High Carbon C)', 'Dry dead leaves, sawdust, shredded cardboard, dry maize husks', 'Pile stays cold dry and takes 8+ months to decay!'],
      ['"Greens" (High Nitrogen N)', 'Fresh cut grass, food scraps, Moringa trimmings, poultry manure', 'Pile turns slimy wet, loses oxygen & smells sour like rotten eggs!'],
      ['Water + Air Turning', 'Squeeze test: 1–2 drops max; flip outside-to-inside every 14 days', 'Evenly heats every outer weed seed safely through the 60°C core']
    ],
    sec2: 'Test compost temperature cleanly with a **long iron rod poked deep into the heap centre**—pull out after 5 minutes; if it feels piping warm (`~60°C`), your microbes are thriving!',
    takeaways: [
      'A healthy ~30:1 C:N ratio (~2–3 parts dry browns to 1 part moist greens) prevents foul anaerobic rotting and heats swiftly.',
      'Reaching 55°C–65°C core temperatures and turning outer edges inward destroys weed seeds and plant pathogens safely.'
    ],
    qs: [
      { q: 'If a student compost bin smells strongly like foul rotten ammonia and drains slimy dark liquid from the base, what imbalance is occurring?', opts: ['Too much dry cardboard', 'Excess moist Nitrogen "Greens" and lack of airflow turned the heap anaerobic—layer dry porous "Browns" (dry leaves/shavings) and turn with a fork', 'Core exceeded 100°C', 'Missing NPK 15-15-15'], ans: 1, exp: 'Dry fibrous Carbon materials absorb excess fluid, restore air pockets, and rebalance the C:N ratio cleanly.' },
      { q: 'Why do composting standards require piling materials to at least ~1 cubic metre (1 m × 1 m × 1 m) and turning outside layers inward?', opts: ['Look bigger than fences', 'Small thin piles lose heat too quickly to kill weed seeds, whereas 1 m³ insulates microbial thermophilic heat (~55–65°C) reliably', 'Worms fear tiny bins', 'Rain misses large piles'], ans: 1, exp: 'Minimum critical mass provides thermal self-insulation required for effective thermophilic sanitization.' }
    ]
  },
  {
    w: 5,
    title: 'Soil pH Testing & Agricultural Liming of Acidic Nigerian Soils',
    subs: ['Why Most Vegetables Thrive Between `pH 6.0` and `pH 6.8`', 'Testing Soil pH Cleanly (`1:2 Soil-Water Slurry + pH Meter/Strips`)', 'Applying Agricultural Limestone (`CaCO₃` / Dolomite) Weeks Before Planting'],
    sum: 'Diagnosing acidic soils common in high-rainfall Southern Nigeria and correcting pH cleanly using agricultural lime.',
    sec1: 'Heavy tropical rains across Rivers, Cross River, Enugu, and Edo states leach calcium outward—leaving agricultural soils sharply acidic (`pH 4.5–5.2`). Below **`pH 5.5`**, even expensive applied NPK phosphorus locks permanently out of plant reach AND toxic **Aluminium poisons tender roots**! Test a **1:2 clean topsoil-to-distilled-water slurry**, read pH cleanly, and work **Agricultural Lime (`CaCO₃` or Dolomite)** into beds **3–4 weeks BEFORE transplanting** to lift soils calmly toward **`pH 6.2–6.5`**!',
    tblHeaders: ['Soil pH Range', 'Availability Status', 'Horticultural Intervention'],
    tblRows: [
      ['Below pH 5.2 (Strongly Acidic)', 'Phosphorus locked; toxic Aluminium dissolves; Blossom-End Rot worsens', 'Apply finely ground Agricultural Lime (`CaCO₃`/Dolomite) 3–4 weeks pre-plant'],
      ['pH 6.0 – 6.8 (Sweet Spot)', 'Peak availability of N, P, K, Ca, Mg & micronutrients', 'Maintain naturally with balanced organic compost & wood ash sprinkles'],
      ['Above pH 7.8 (Over-Alkaline)', 'Iron & Zinc lock solid turning young upper leaves yellow ("Chlorosis")', 'Incorporate compost + elemental sulfur; avoid adding wood ash/lime!']
    ],
    sec2: 'NEVER mix **Agricultural Lime directly together with Urea or Poultry Manure on the exact same day**—high lime alkalinity converts manure nitrogen rapidly straight into escaped ammonia gas!',
    takeaways: [
      'Most market vegetables absorb nutrients most efficiently between soil pH 6.0 and 6.8.',
      'Incorporate agricultural lime 3–4 weeks before planting and separate lime applications from ammonium/manure fertilizers.'
    ],
    qs: [
      { q: 'Why do growers in high-rainfall southern Nigerian soils incorporate finely ground Agricultural Limestone (CaCO₃) 3–4 weeks BEFORE sowing vegetable beds?', opts: ['Freeze weeds under cold ice', 'Lime neutralizes excess soil acidity toward pH 6.0–6.5, unlocking bound Phosphorus and removing toxic dissolved Aluminium cleanly before roots enter', 'Lime replaces irrigation water', 'Lime turns sandy soil black'], ans: 1, exp: 'Soil pH adjustment frees immobilized macronutrients and supplies beneficial Calcium.' },
      { q: 'Why must gardeners avoid mixing fresh agricultural lime directly into fresh poultry manure or ammonium sulfate fertilizer in one bucket?', opts: ['Turns bucket heavy green', 'High pH from lime reacts chemically with ammonium ions to volatilize precious Nitrogen off into the air as waste ammonia gas', 'Kills calcium atoms', 'Forms solid cement rock'], ans: 1, exp: 'Alkaline neutralization shifts NH4+ rapidly into volatile NH3 gas losses.' }
    ]
  },
  {
    w: 6,
    title: 'Shade-House Nursery Engineering: Black UV Netting (50% vs 70%)',
    subs: ['Protecting Germinating Plugs From Hailstorms, Scorching Sun & Locusts', 'Comparing 50% Shade Nets (Vegetables) vs 70% Shade (Ornamental Ferns/Buds)', 'Using 40-Mesh Insect Exclusion Screening Against Whiteflies'],
    sum: 'Designing cost-effective wooden/bamboo nursery shade houses that shield high-value grafted trees and hybrid vegetable plugs.',
    sec1: 'Modern hybrid tomato seeds cost ₦150+ **per single seed**—leaving delicate plug trays exposed to scorching 40°C sun and pounding tropical hailstorms ruins thousands of Naira in ten minutes! Build a clean **2.2 m high bamboo or galvanized-pipe shade house** roofed with **50% Black UV-Stabilized Shade Net** (`cuts intense sun scorch and softens pounding raindrops into misty spray while passing airflow`), plus **40-Mesh White Insect-Proof Side Walls** keeping whitefly leaf-curl viruses strictly outside!',
    tblHeaders: ['Net Specification', 'Shade / Mesh Function', 'Best Horticultural Use'],
    tblRows: [
      ['50% UV Shade Net', 'Blocks 50% scorching radiation; softens heavy rain splash', 'Vegetable seedling plug trays & newly grafted mangoes'],
      ['70%–75% UV Shade Net', 'Deep cool woodland shade', 'Ornamental palms, ferns, orchids & delicate softwood cuttings'],
      ['40-Mesh Anti-Insect Screen', 'Micro-weave physically blocks tiny whiteflies & aphids!', 'Virus-free hybrid tomato, sweet pepper & cucumber nursery production']
    ],
    sec2: 'Angle shade-house gable sides cleanly away from tall mango trees so afternoon shade never turns seedlings thin, pale, and leggy!',
    takeaways: [
      'A 50% UV shade net diffuses scorching noon heat and heavy storm drops while keeping nurseries cool and sturdy.',
      'Fine 40-mesh insect-proof side screening keeps virus-carrying whiteflies and aphids physically off high-value hybrid seedlings.'
    ],
    qs: [
      { q: 'What fatal plant-virus threat does surrounding a commercial hybrid tomato seedling nursery with fine 40-mesh insect netting prevent cleanly without daily pesticide sprays?', opts: ['Root-knot water puddles', 'Insect-borne viral diseases (such as Tomato Yellow Leaf Curl Virus) carried by tiny piercing Whiteflies and Aphids', 'Mineral iron overload', 'Cold hail freezes'], ans: 1, exp: 'Physical 40-mesh exclusion blocks sap-sucking vector insects from reaching vulnerable seedling trays.' },
      { q: 'What happens to tomato and pepper seedlings grown inside an overly dark 85% shade structure for too many weeks?', opts: ['Stems thicken like oak barrels', 'Seedlings stretch pale, tall, thin, and floppy ("etiolation") searching desperately for sunlight and snap easily upon transplanting', 'Seeds turn back green', 'Roots grow feathers'], ans: 1, exp: 'Insufficient PAR sunlight triggers weak leggy stem elongation.' }
    ]
  },
  {
    w: 7,
    title: 'Post-Harvest Cooling: Evaporative Charcoal Coolers & Grading',
    subs: ['How Wet Charcoal Wall Evaporation Drops Storage Temp by 8–12°C', 'Grading Produce Cleanly (`Grade A Uniform / Grade B Processing`)', 'Washing Harvested Produce Only With Clean Sanitized Water & Drying Fully'],
    sum: 'Building off-grid wet-charcoal evaporative coolers and honest size/colour grading lines that earn top supermarket premiums.',
    sec1: 'Rural farms without grid electricity lose ripe tomatoes and leafy greens inside hot rooms within days! Using simple physics—**Evaporative Cooling (`latent heat of vaporization`)**—a double-walled wooden frame packed with **wet coarse wood charcoal** shaded under breezy trees drops interior cabinet heat **`8°C–12°C` cooler** than outside hot air while keeping humidity near **85%**, extending shelf crispness 3× longer without a single drop of diesel!',
    tblHeaders: ['Cool-Room Principle', 'Practical Design Feature', 'Market Outcome'],
    tblRows: [
      ['Wet Charcoal Double Mesh Wall', 'Shaded breezy site; keep top tank dripping slowly down charcoal walls', 'Evaporating water pulls interior heat outward continuously off produce'],
      ['Grade A / B / Cull Sorting', 'Separate spotless uniform fruits (`Grade A`) from minor blemish (`Grade B`)', 'Supermarkets pay 35% higher prices for reliable uniform Grade A crates'],
      ['Clean Dry Surface Pack', 'Never lock wet soaking tomatoes inside sealed plastic bags', 'Condensation breeds fuzzy black Rhizopus soft-rot overnight!']
    ],
    sec2: 'NEVER seal damp wet peppers or okra inside unventilated airtight black polythene bags—trapped heat turns bags into dripping mush before morning!',
    takeaways: [
      'Evaporative charcoal coolers absorb heat as water evaporates, keeping produce 8–12°C cooler off-grid without electricity.',
      'Honest Grade A / B sorting prevents bruised culls from spoiling clean uniform supermarket crates.'
    ],
    qs: [
      { q: 'What physical heat-transfer principle cools the interior of an off-grid double-walled wet charcoal vegetable cooler without electricity?', opts: ['Solar battery compression', 'Latent heat absorption during water evaporation pulls warmth steadily from inside the shaded chamber as air moves across damp charcoal', 'Charcoal turns into dry ice', 'Bricks produce cold gas'], ans: 1, exp: 'Evaporative cooling lowers dry-bulb air temperature while elevating relative humidity to slow wilting.' },
      { q: 'Why must newly washed bell peppers or tomatoes be air-dried gently under shaded fans before packing into shipping crates?', opts: ['Dry skin turns heavier', 'Free standing surface water inside warm crates triggers explosive fungal and bacterial soft-rot decay en route', 'Water bleaches red colour out', 'Fans add sugar'], ans: 1, exp: 'Surface moisture films promote rapid spore germination and bacterial maceration.' }
    ]
  },
  {
    w: 8,
    title: 'Floriculture & Amenity Turf Care: Hedges, Lawns & Landscape Layout',
    subs: ['Propagating & Trimming *Ixora*, *Duranta* & *Hibiscus* Borders ("Wider Base Than Top!")', 'Establishing Clean *Cynodon* / *Paspalum* Lawn Turf via Sprigging', 'Mowing Height Rule (`Never Scalp Beyond 1/3 Blade Length!`)'],
    sum: 'Designing resilient Nigerian school lawns and ornamental hedges that stay thick green bottom-to-top without bare woody ankles.',
    sec1: 'Look closely at ugly top-heavy school hedges trimmed dead vertical or wider at top—their bottom leaves starve for sun and drop off leaving bare brown twigs! Shape **ornamental *Ixora*, *Duranta*, and *Acalypha* hedges cleanly as a subtle Trapezoid (`slightly WIDER at base than top`)** so sunlight bathes lower leaves daily! On school lawns, obey the **"One-Third Mowing Rule"**: never shear away more than **1/3 of grass blade height** in one cut, keeping blades sharp so grass tips aren’t shredded brown!',
    tblHeaders: ['Landscape Craft', 'Correct Geometric / Height Rule', 'Visual Benefit'],
    tblRows: [
      ['Trapezoid Hedge Trim', 'Base 10–15 cm wider than flat top ridge', 'Lower foliage receives sun daily, staying lush green right down to soil!'],
      ['Lawn "1/3 Mowing Rule"', 'Keep tropical turf ~5–7 cm tall; mow frequently removing <= 1/3', 'Deep dense shade outcompetes invasive weeds naturally without herbicides'],
      ['Ornamental Sprigging', 'Plant rooted *Paspalum* / Bermuda grass plugs 15 cm apart + roll lightly', 'Knits dense resilient green carpet in 8 weeks using 75% less seed cost']
    ],
    sec2: 'Sharpen lawnmower blades regularly—dull blades rip fibrous grass tips frayed white, turning the whole school lawn straw-brown by evening!',
    takeaways: [
      'Trim ornamental hedges slightly narrower at the top than the base so sunlight reaches lower foliage evenly.',
      'Follow the 1/3 mowing rule with sharp blades so lawn turf stays thick, deep-rooted, and naturally weed-resistant.'
    ],
    qs: [
      { q: 'Why do skilled landscapers trim evergreen school hedges such as Duranta or Ixora in a slight trapezoid shape (wider at the bottom than at the top)?', opts: ['Saves shear oil', 'Slanted sides allow daily overhead sunlight to reach bottom branches directly, preventing bare leafless woody stems at ground level', 'Makes bushes turn round', 'Blocks rain completely'], ans: 1, exp: 'Top-overhanging hedges shade out lower leaves; trapezoidal batter keeps sunlight bathing the entire hedge face.' },
      { q: 'According to the turfgrass "One-Third Mowing Rule," why should groundkeepers avoid scalping overgrown grass blades right down to bare mud in one pass?', opts: ['Mowers turn yellow', 'Removing over 1/3 of green leaf blade shocks root reserves, thins protective canopy, and lets crabgrass weeds invade bare patches fast', 'Grass grows twice faster', 'Soil turns acidic overnight'], ans: 1, exp: 'Sudden severe defoliation starves turf root systems and opens bare soil to opportunistic weed germination.' }
    ]
  },
  {
    w: 9,
    title: 'Safe Knapsack Sprayer Calibration, Nozzle Types & Field PPE',
    subs: ['Matching Hollow-Cone Nozzles (Foliar Sprays) vs Flat-Fan (Herbicides)', 'Essential Field PPE (`Goggles, Nitrile Gloves, Respirator, Gumboots, Coverall`)', 'Mixing Carefully Half-Tank Water -> Measured Chemical -> Top-Up & Triple-Rinse'],
    sum: 'Operating 16-Litre knapsack sprayers accurately with the right nozzle, protective gear, and wind-safe triple-rinsed container disposal.',
    sec1: 'Grabbing an unmarked knapsack sprayer with broken straps and sandals puts eyesight and lungs in danger! Choose the right **nozzle tip**: **Hollow-Cone nozzles** spin fine swirling mists coating upward-and-downward leaf surfaces cleanly for insecticides/fungicides, whereas **Flat-Fan nozzles** lay crisp even curtains for pre-emergent/selective spraying (`lower drift!`). Wear **Chemical Splash Goggles, Nitrile Gloves (`NEVER bare hands or cloth rags!`), Respirator Mask, Long Impervious Apron, and Rubber Boots**—and **NEVER spray into blowing wind (`walk crosswind/downwind gently keeping spray ahead/aside without drifting onto chest!`)**!',
    tblHeaders: ['Sprayer Element', 'Standard Function', 'Safety Non-Negotiable'],
    tblRows: [
      ['Hollow-Cone Nozzle', 'Fine swirling 360° coverage around leaves', 'Clear clogged nozzle strictly with soft bristles or blown clean—NEVER suck/blow nozzle with mouth!!'],
      ['Flat-Fan Nozzle', 'Uniform strip spray minimising off-target drift', 'Maintain steady ~45 cm height above target canopy/soil'],
      ['Triple-Rinse Disposal', 'Rinse empty pesticide bottle 3× pouring rinsate straight back into sprayer tank', 'Puncture empty bottle flat so NO villager reuses chemical cans for palm oil or drinking water!!']
    ],
    sec2: '**NEVER blow a clogged sprayer nozzle clear with your human lips!!** Keep an old soft toothbrush inside your tool pouch exclusively for clearing blocked tips!',
    takeaways: [
      'Hollow-cone nozzles wrap fine mist around foliage; flat-fan nozzles deliver low-drift strip applications.',
      'Always clear clogged nozzles with a soft brush (never by mouth) and puncture triple-rinsed chemical bottles against dangerous domestic reuse.'
    ],
    qs: [
      { q: 'Why MUST agricultural workers triple-rinse empty liquid pesticide bottles back into the spray tank and puncture the plastic bottle flat immediately?', opts: ['Make bottles sink in rivers', 'Recover final active droplets cleanly AND ensure nobody mistakenly washes the bottle later to store cooking oil or drinking water', 'Increase tank pressure', 'Dissolve plastic cleanly'], ans: 1, exp: 'Pesticide container reuse for food or palm oil causes severe community poisonings; puncturing permanently prevents domestic reuse.' },
      { q: 'If a knapsack sprayer nozzle clogs mid-row in the field, what must a technician NEVER do?', opts: ['Unscrew tip wearing nitrile gloves', 'Put the clogged chemical nozzle to their lips and blow air through it with their mouth', 'Brush debris lightly using a dedicated soft bristle brush in clean water', 'Shut off trigger lock cleanly first'], ans: 1, exp: 'Oral contact with concentrated pesticide nozzle residues risks acute chemical ingestion poisoning.' }
    ]
  },
  {
    w: 10,
    title: 'Nursery Enterprise Economics, Seedling Pricing & Record Books',
    subs: ['Fixed Overhead vs Variable Polybag/Substrate/Seed Costs', 'Pricing Grafted Fruit Seedlings vs Vegetable Plug Trays Profitably', 'Maintaining Clean Block Maps, Input Ledgers & Mortality Logs'],
    sum: 'Building profitable commercial plant nurseries using accurate per-seedling unit costing, survival buffers, and customer pre-order deposits.',
    sec1: 'Smart nursery owners don’t guess seedling prices by "how neighbours price theirs"! Compute exact **Unit Production Cost** cleanly: add up **Polythene Pot Bags + Soil Mix + Rootstock Seeds + Scion Labour + Water + 10% Mortality Buffer**, divide by surviving healthy plants, and add fair enterprise profit! Selling **clean grafted *Julie* Mango saplings at ₦1,500–₦2,500** or **100-cell hybrid tomato plug trays at ₦4,500–₦7,000** creates serious year-round youth agro-businesses!',
    tblHeaders: ['Record Ledger Type', 'Tracked Details', 'Management Decision Power'],
    tblRows: [
      ['Propagation & Block Map', 'Rootstock source, scion variety, graft date, survival %', 'Guarantees exact cultivar authenticity (no mixed sweet/sour oranges!)'],
      ['Input Cost Sheet', 'Seed sachets, polybags, potting mix, cocopeat, fuel', 'Prevents accidental underpricing below cost during inflation'],
      ['Pre-Order Deposit Log', 'Client name, tree count, 50% booking deposit, pickup date', 'Secures buyer commitment months ahead while funding bulk nursery trays!']
    ],
    sec2: 'Print weatherproof **plastic/aluminium embossed tree tags** on every grafted mango or citrus row—nothing damages a nursery’s reputation faster than selling a mislabeled bitter orange!',
    takeaways: [
      'Factor realistic 10–15% nursery germination/graft loss into per-plant unit cost calculations.',
      'Weatherproof row labelling protects varietal trust and secures repeat estate and orchard orders.'
    ],
    qs: [
      { q: 'A JSS 3 school nursery spends ₦45,000 raising 100 grafted citrus saplings, of which 90 grafts survive healthy to sale size. What is the true unit production cost per surviving sapling?', opts: ['₦450', '₦500', '₦4,500', '₦900'], ans: 1, exp: 'True cost covers total inputs divided by surviving sellable units: ₦45,000 ÷ 90 = ₦500 per sapling.' },
      { q: 'Why do reputable commercial fruit-tree nurseries insist on stamping permanent weatherproof variety tags directly onto grafted nursery rows?', opts: ['Tags keep goats warm', 'Paper ink fades fast in rain and sun, so durable labelling ensures customers receive the exact sweet grafted variety paid for years before fruiting', 'Plastic tags add nitrogen', 'Trees grow faster with tags'], ans: 1, exp: 'Citrus and mango saplings look almost identical as youngsters; reliable cultivar traceability prevents costly buyer disputes.' }
    ]
  },
  {
    w: 11,
    title: 'BECE Mock Practical: Mango Cleft Graft, Compost C:N & pH Lab',
    subs: ['Timed Razor-Clean Wedge Cut + Snug Tape Wrapping Under Exam Conditions', 'Evaluating Two Sample Compost Piles (`Too Brown` vs `Balanced 60°C`)', 'Reading Soil pH Slurry & Recommending Safe Liming Wait Periods'],
    sum: 'Executing BECE-level practical tests across clean cambium grafting alignment, compost troubleshooting, and soil pH diagnostics.',
    sec1: 'During JSS 3 practical evaluations, examiners inspect three hands-on skills smoothly: **(1) Clean crisp wedge bevel cuts on grafting stems held safely away from fingers**, aligned flush along **green cambium bark** (`with zero jagged split gaps!`) and wrapped snugly waterproof; **(2) Diagnosing soggy green-heavy compost fixes**; and **(3) Measuring a 1:2 soil slurry pH test** accurately!',
    tblHeaders: ['BECE Exam Station', 'Critical Scoring Detail', 'Automatic Deduction Error'],
    tblRows: [
      ['Grafting Knife Safety & Cut', 'Smooth single-stroke bevel slices pulling knife calmly away from thumb', 'Chewed ragged stem wood with air pockets or careless finger cuts'],
      ['Cambium Alignment', 'Even if scion is thinner than stock, match green bark flush along ONE side!', 'Centering thin scion inside woody middle pith (`0% cambium touch!`)'],
      ['Soil pH & Lime Rule', 'Advise 3–4 weeks wait pre-plant + keep separate from poultry manure', 'Dumping lime inside raw ammonia manure buckets!']
    ],
    sec2: 'Golden grafting emergency tip: **When your sweet scion twig is slightly THINNER than the hardy rootstock stem**, align the two green outer cambium edges **flush along ONE side carefully** instead of centering the twig in dead inner wood!',
    takeaways: [
      'When joining a thinner scion to a wider rootstock, align their green outer cambium rings cleanly flush on one side.',
      'Sharp single-stroke knife technique produces flat airtight surfaces essential for rapid callus bridge healing.'
    ],
    qs: [
      { q: 'If a healthy sweet mango scion twig happens to be noticeably narrower than the hardy rootstock stem below, how should you position the beveled wedge inside the cleft?', opts: ['Centre the narrow scion strictly down the middle hollow pith', 'Shift the narrow scion cleanly to one side so its green outer cambium bark aligns flush directly against the rootstock’s cambium layer', 'Peel all outer green bark off completely', 'Glue scion upside down'], ans: 1, exp: 'Flush one-sided alignment ensures continuous cambium-to-cambium vascular fusion rather than dead pith contact.' },
      { q: 'Why do experienced graft technicians avoid making multiple choppy saw-like cuts on scion wedges?', opts: ['Wedges turn invisible', 'Choppy uneven surfaces create tiny air voids that block tight sap sealing and callus bridge formation', 'Trees prefer jagged edges', 'Poly tape breaks on flat wood'], ans: 1, exp: 'Smooth single-stroke beveled cuts yield maximum continuous living cell contact.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 3 Horticulture Graduation & Bridge to SS 1 Protected Crops',
    subs: ['Reviewing Grafting/Cuttings, Hot C:N Compost, Soil Liming & Sprayer PPE', 'Preparing Confidently for National BECE Horticulture Papers', 'Previewing SS 1 Cocopeat Substrates, Fertigation EC/pH & Hydroponics!'],
    sum: 'Graduating Junior Secondary Horticulture and Crop Production ready for BECE and Senior Secondary greenhouse & fertigation science.',
    sec1: 'Congratulations on completing JSS 1–3 Horticulture! You progressed from preparing your very first **1.2 m sunken/raised seedbed** and mixing **emulsified Neem** to mastering **bed spacing density math**, **drip 120-mesh filtration**, **4-family rotation**, **inverted-T budding & wedge grafting**, **60°C C:N composting**, **liming acidic soil**, **evaporative charcoal coolers**, and **triple-rinsed sprayer PPE**. Next step in **SS 1**: controlled **Screenhouses, Cocopeat EC/pH chemistry, Fertigation Stock Tanks A & B, and Hydroponics!**',
    tblHeaders: ['JSS 1–3 Milestone', 'Technical Benchmark', 'SS 1 Horizon'],
    tblRows: [
      ['Propagation & Genetics', 'Germination %, Leaf-hold transplanting, Budding & Cleft grafting', 'Grafting disease-resistant *Solanum* tomato rootstocks & tissue basics'],
      ['Water & Soil Chemistry', 'Drip filters, C:N 30:1 hot compost, Soil pH 6.0–6.8 liming', 'Buffering soilless Cocopeat, Fertigation EC/pH & Hydroponic NFT'],
      ['Post-Harvest & Agro-Business', 'Plastic crates, Charcoal evaporative cooling, Nursery unit costing', 'GlobalG.A.P., MRL pesticide compliance & Commercial greenhouse ROI']
    ],
    sec2: 'Carry your exact nursery logbook and pruning discipline proudly into **BECE** and **SS 1** protected crop engineering!',
    takeaways: [
      'Junior Secondary Horticulture unites soil biology, vegetative propagation, evaporative cooling, and safe sprayer engineering.',
      'SS 1 advances directly into greenhouse microclimates, soilless substrates, and hydroponic fertigation science.'
    ],
    qs: [
      { q: 'Which complete JSS 1–3 progression captures the full field-to-market cycle taught across Junior Secondary Horticulture?', opts: ['Sowing un-tested seed -> crowding 10 cm apart -> shipping ripe mash in poly sacks', 'Testing seed germination % -> fine nursery & dusk transplanting -> 120-mesh drip + IPM + 4-family rotation -> breaker-pink harvest in shaded plastic crates/evaporative coolers', 'Mixing lime directly with raw poultry manure daily', 'Blowing clogged sprayer nozzles by mouth'], ans: 1, exp: 'Every stage from seed testing to cool-chain delivery protects plant vigour, safety, and market profitability.' },
      { q: 'As JSS 3 graduates move into SS 1 Protected Horticulture, why does mastering soil pH and 120-mesh drip filtration prepare them smoothly for hydroponic fertigation?', opts: ['Hydroponics removes water entirely', 'Soilless greenhouse crops demand identical clog-free drip/fertigation discipline alongside even stricter aqueous pH and nutrient EC monitoring', 'Greenhouses only grow weeds', 'Cocopeat replaces sunlight'], ans: 1, exp: 'Precision water filtration and pH chemistry form the core foundation of modern screenhouse and hydroponic cultivation.' }
    ]
  }
];

export const TRADE_HORT_JSS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('hort', 'Horticulture and Crop Production', 'JSS 1', '2nd Term', JSS1_T2),
  ...buildTermTopics('hort', 'Horticulture and Crop Production', 'JSS 2', '2nd Term', JSS2_T2),
  ...buildTermTopics('hort', 'Horticulture and Crop Production', 'JSS 3', '2nd Term', JSS3_T2)
];
