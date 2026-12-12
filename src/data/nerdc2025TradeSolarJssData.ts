import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const JSS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Sunlight to Electricity: Photovoltaic Effect Basics',
    subs: ['How Silicon Solar Cells Produce DC Voltage', 'Solar Potential Across Nigerian Sunshine Zones', 'DC vs AC Everyday Appliances'],
    sum: 'Introducing the photovoltaic effect, DC solar modules, and clean off-grid power for Nigerian homes.',
    sec1: 'Nigeria receives abundant sunshine year-round—making **Solar PV** clean, quiet, and fuel-free! Inside a **solar panel**, sunlight photons knock electrons loose in **silicon cells**, producing **Direct Current (DC)** electricity cleanly with zero moving parts or exhaust fumes.',
    tblHeaders: ['Current Type', 'Source Example', 'Household Use'],
    tblRows: [
      ['DC (Direct Current)', 'Solar panels, torch cells, phone batteries', 'LED bulbs, USB fans, battery charging'],
      ['AC (Alternating Current)', 'NEPA grid, Inverters, Generators', 'Fridges, pressing irons, standing fans'],
      ['Silicon PV Cell', 'Monocrystalline / Polycrystalline wafer', 'Converts solar irradiance directly to electricity']
    ],
    sec2: 'Compare **Monocrystalline panels** (sleek black high-efficiency cells fitting tight roofs) vs **Polycrystalline panels** (blue marbled cells).',
    diagram: 'solar-pv-offgrid-wiring',
    takeaways: [
      'Photovoltaic solar cells generate Direct Current (DC) directly from sunlight without noise or fuel.',
      'An inverter is required whenever powering standard 220V–240V AC household appliances.'
    ],
    qs: [
      { q: 'What form of electrical current does a standard photovoltaic solar panel produce directly at its back junction box?', opts: ['High-voltage AC', 'Direct Current (DC)', 'Compressed steam', 'Static sound waves'], ans: 1, exp: 'Solar PV cells generate DC power; inverters later convert stored DC to AC.' },
      { q: 'Which solar panel cell type normally appears deep uniform black with slightly higher space efficiency?', opts: ['Amorphous film only', 'Monocrystalline silicon', 'Wooden laminate', 'Lead plates'], ans: 1, exp: 'Single-crystal monocrystalline wafers deliver higher conversion efficiency per square metre.' }
    ]
  },
  {
    w: 2,
    title: 'Workshop PPE, Insulated Tools & Roof Safety',
    subs: ['Insulated Screwdrivers, Multimeters & Rubber Boots', 'Preventing DC Short-Circuit Sparks', 'Ladder Three-Point Contact Rule'],
    sum: 'Practising basic solar workshop and rooftop safety using insulated tools and sturdy ladder posture.',
    sec1: 'Solar arrays produce live voltage whenever sun hits them—there is NO off switch on daylight! Always cover live panels with opaque cardboard while wiring, wear **rubber-soled safety boots**, remove metal rings/watches near battery terminals, and keep **three points of contact** climbing ladders.',
    tblHeaders: ['Safety Item', 'Protects Against', 'Workshop Rule'],
    tblRows: [
      ['Insulated Handle Tools', 'Accidental terminal-to-frame DC shocks', 'Inspect rubber grip sleeves before touching terminals'],
      ['Remove Metal Jewellery', 'Violent battery short-circuit burns', 'No metal watch straps or rings near battery posts'],
      ['3-Point Ladder Contact', 'Roof/wall falls during panel mounting', 'Two hands + one foot (or two feet + one hand) always locked']
    ],
    sec2: 'NEVER touch bare battery positive (`+`) and negative (`-`) terminals across any metal spanner—the massive short-circuit flash melts steel instantly!',
    takeaways: [
      'Cover solar panels or isolate DC breakers safely while working on exposed PV wiring.',
      'Remove metal watches and rings before handling lead-acid or lithium battery terminals.'
    ],
    qs: [
      { q: 'Why must technicians remove metal rings and wristwatches before tightening nuts on a solar battery terminal?', opts: ['Watches rust fast', 'Accidental contact across + and - posts via metal triggers fierce high-current sparks and severe burns', 'Screws turn plastic', 'Batteries drain silently'], ans: 1, exp: 'Batteries deliver huge short-circuit current instantly across conductive metals.' },
      { q: 'Why can’t a sunny rooftop solar panel simply be "switched off" like a wall socket before connecting array wires?', opts: ['Switches freeze', 'Sunlight continuously generates live DC voltage across panel leads until shaded or isolated cleanly', 'Rain cools wires', 'Panels run on AC'], ans: 1, exp: 'PV arrays stay live whenever exposed to light.' }
    ]
  },
  {
    w: 3,
    title: 'Watts, Volts, Amps & Counting Daily Appliance Loads',
    subs: ['Power Formula (Watts = Volts × Amps)', 'Watt-Hours (Wh = Watts × Hours)', 'Auditing LED Bulbs, Fans & TVs'],
    sum: 'Reading appliance watt stickers and computing daily Watt-Hour energy budgets accurately.',
    sec1: 'Every solar sizing project starts by listing what you want to run! Check the nameplate: **Watts (W)** measures power rate (`W = V × A`), while **Watt-Hours (Wh)** measures total energy consumed over time (`Wh = Watts × Hours`).',
    tblHeaders: ['Appliance', 'Typical Power (W)', '5 Hours Daily Energy (Wh)'],
    tblRows: [
      ['4 × LED Bulbs (10 W each)', '40 W total', '40 × 5 = 200 Wh'],
      ['DC Ceiling Fan', '25 W', '25 × 8 hrs = 200 Wh'],
      ['Small 32" LED TV', '45 W', '45 × 4 hrs = 180 Wh']
    ],
    sec2: 'Swapping old glowing 60W incandescent bulbs for **10W LED bulbs** cuts lighting solar cost by **over 80%** cleanly!',
    takeaways: [
      'Watt-Hours (Wh) equal appliance Wattage multiplied by daily hours of operation.',
      'Energy-efficient LED bulbs and DC fans dramatically shrink required solar battery and panel budgets.'
    ],
    qs: [
      { q: 'How much total daily energy (Wh) do three 12W LED bulbs running for 5 hours nightly consume?', opts: ['60 Wh', '180 Wh', '36 Wh', '360 Wh'], ans: 1, exp: '3 × 12W = 36W total load × 5 hours = 180 Wh.' },
      { q: 'Using the basic electrical relationship P = V × I, how much current does a 60W lamp draw from a 12V DC battery?', opts: ['2 A', '5 A', '12 A', '72 A'], ans: 1, exp: 'Current I = P ÷ V = 60W ÷ 12V = 5 Amps.' }
    ]
  },
  {
    w: 4,
    title: 'Inside a Solar Kit: Charge Controller, Battery & Inverter',
    subs: ['Role of PWM Charge Controllers', '12V Deep-Cycle Solar Batteries vs Car Batteries', 'Modified vs Pure Sine Wave Mini-Inverters'],
    sum: 'Identifying the four pillars of a starter home solar kit and why car starter batteries fail quickly on solar.',
    sec1: 'A starter off-grid system links four parts in order: **Solar Panel -> Charge Controller -> Battery -> Inverter (for AC loads)**. Never substitute an ordinary **car starter battery**—car batteries deliver short cranking bursts and die fast when drained nightly; solar needs **Deep-Cycle Tubular or LiFePO₄** batteries!',
    tblHeaders: ['Component', 'Core Responsibility', 'Wrong Choice Consequence'],
    tblRows: [
      ['Charge Controller', 'Prevents boiling/overcharging battery', 'Wiring panel straight to battery ruins cells fast'],
      ['Deep-Cycle Battery', 'Stores energy reliably across 1,000+ night cycles', 'Thin car battery plates warp & die in 3 months'],
      ['Pure Sine Inverter', 'Converts 12V/24V DC cleanly to 230V AC', 'Cheap square/modified wave buzzes & overheats fans!']
    ],
    sec2: 'Notice a golden connection order rule: **ALWAYS connect the Battery to the Charge Controller FIRST**, and ONLY THEN connect Solar Panels—disconnect in exact reverse!',
    takeaways: [
      'Connect Battery to Charge Controller BEFORE connecting solar panels so controller auto-detects system voltage safely.',
      'Deep-cycle tubular or LiFePO₄ batteries survive nightly solar cycling unlike thin-plate car starter batteries.'
    ],
    qs: [
      { q: 'Why do car starter batteries fail rapidly within months when used on daily home solar lighting systems?', opts: ['Plastic melts in shade', 'Thin cranking plates warp quickly under repeated deep nightly discharge cycles', 'They hold 100V', 'Fans spin backwards'], ans: 1, exp: 'Solar needs thick-plate Deep-Cycle tubular, AGM, or LiFePO₄ cells.' },
      { q: 'In what mandatory connection order must a beginner wire a solar Charge Controller?', opts: ['Panels first, battery later', 'Connect Battery to Controller FIRST so voltage auto-detects, then connect Solar Panels', 'Connect AC fridge directly to panel', 'Cut negative cable'], ans: 1, exp: 'Connecting battery first powers and calibrates the controller’s 12V/24V detection circuit safely.' }
    ]
  },
  {
    w: 5,
    title: 'Reading a Solar Panel Spec Label (Voc, Vmp, Isc, Imp)',
    subs: ['Open-Circuit Voltage (Voc) vs Max Power (Vmp)', 'Short-Circuit Current (Isc) & Wattage Rating', 'Understanding STC Test Conditions'],
    sum: 'Decoding back-of-panel technical stickers cleanly to match panels safely with charge controllers.',
    sec1: 'Flip any solar panel over and read its white spec sticker! **Pmax (e.g., 200W)** is peak rated watts under cool laboratory noon sun (**STC**); **Vmp (~18V–21V)** is working voltage; and **Voc (~22V–25V)** is peak **Open-Circuit Voltage**—which must stay strictly BELOW your Charge Controller’s max input limit!',
    tblHeaders: ['Label Code', 'Meaning', 'Practical Check'],
    tblRows: [
      ['Pmax', 'Peak rated Watt output under STC', 'Choose real-world ~75–80% yield for dusty tropical heat'],
      ['Voc', 'Open-Circuit Voltage (unconnected sun)', 'Total array Voc must NEVER exceed controller max volts!'],
      ['Isc', 'Short-Circuit Current (Amps)', 'Sizes fuse/breaker rating safely above Isc × 1.25']
    ],
    sec2: 'Remember hot afternoon Nigerian rooftops lower panel voltage slightly while cold Harmattan mornings raise Voc briefly—keep a 20% Voc safety margin!',
    takeaways: [
      'Total solar panel Voc must never exceed the Charge Controller’s maximum PV voltage limit.',
      'Hot dusty tropical conditions typically yield ~75–80% of rated laboratory STC wattage.'
    ],
    qs: [
      { q: 'Which rating printed on the back of a solar module indicates its highest resting voltage under bright sun before a load is connected?', opts: ['Isc', 'Voc (Open-Circuit Voltage)', 'Ah', 'kWh'], ans: 1, exp: 'Voc is the maximum unloaded module voltage critical for controller safety.' },
      { q: 'Why does a "200W" solar panel often deliver ~150W–165W on a hot dusty 38°C afternoon in Kano or Lagos?', opts: ['Inverter steals colour', 'High cell heat, surface dust, and oblique sun reduce real output below ideal 25°C lab STC', 'Cables run uphill', 'Batteries bounce light'], ans: 1, exp: 'STC ratings assume 25°C cell temperature and spotless noon irradiance.' }
    ]
  },
  {
    w: 6,
    title: 'Series vs Parallel Basics With Simple Solar Lamps',
    subs: ['Series (Positive-to-Negative) Adds Voltage', 'Parallel (Positives Together, Negatives Together) Adds Current', 'Matching Identical Panels & Cells'],
    sum: 'Seeing visually how Series adds Voltage while Parallel adds Current/Amps cleanly.',
    sec1: 'Think of two 1.5V torch batteries: end-to-end (**Series**) makes **3.0V**! Side-by-side (**Parallel**: `+` to `+`, `-` to `-`) keeps **1.5V** while **doubling capacity/current**! Never mix a tiny 50W panel in series with a giant 400W panel—weak units bottleneck strong ones.',
    tblHeaders: ['Wiring Method', 'Two Identical 12V / 5A Panels Become', 'Rule'],
    tblRows: [
      ['Series (+ to -)', '24V system at 5A (120W total)', 'Voltage ADDS; Current stays equal'],
      ['Parallel (+ to +, - to -)', '12V system at 10A (120W total)', 'Current ADDS; Voltage stays equal'],
      ['Mismatched Panels', 'Bottlenecked weak output / hot spots', 'Only wire identical rated specs together']
    ],
    sec2: 'Double-check polarity with your multimeter BEFORE clicking MC4 connectors or tightening battery lugs!',
    takeaways: [
      'Wiring batteries or panels in Series adds Voltages; wiring in Parallel adds Currents/Amp-Hours.',
      'Only wire identical voltage and capacity units together to avoid imbalance and heating.'
    ],
    qs: [
      { q: 'When two identical 12V / 100Ah batteries are wired in SERIES (+ of Battery 1 to - of Battery 2), what is the resulting bank rating?', opts: ['12V / 200Ah', '24V / 100Ah', '6V / 50Ah', '24V / 200Ah'], ans: 1, exp: 'Series adds voltages (12+12=24V) while capacity remains 100Ah.' },
      { q: 'When those same two 12V / 100Ah batteries are wired in PARALLEL (+ to +, - to -), what does the bank provide?', opts: ['24V / 100Ah', '12V / 200Ah', '12V / 50Ah', '48V / 100Ah'], ans: 1, exp: 'Parallel preserves 12V while doubling usable Amp-Hour capacity to 200Ah.' }
    ]
  },
  {
    w: 7,
    title: 'Mounting Angles, Orientation & Zero Shading in Nigeria',
    subs: ['Facing South at ~10°–15° Tilt Across Nigeria', 'Why Even One Tiny Tree Shadow Kills Full String Output', 'Rainwater Runoff Tilt'],
    sum: 'Positioning roof solar arrays cleanly facing South without shadow obstructions.',
    sec1: 'Because Nigeria lies north of the Equator (~4°N to 14°N), roof panels should generally **tilt gently South at ~10°–15°**—catching peak sun cleanly while shedding rainy-season dust! Watch out for **partial shading**: one mango branch shadow or TV antenna mast crossing just 10% of a panel can slash output by over **50%**!',
    tblHeaders: ['Mounting Check', 'Nigerian Standard', 'Reason'],
    tblRows: [
      ['Compass Azimuth', 'Face South (Southern roof / ground mount)', 'Nigeria sits in Northern Hemisphere; sun arcs slightly South'],
      ['Minimum Tilt', '10°–15° slant', 'Rain washes Harmattan dust downward naturally'],
      ['Shade Clearance', 'Zero trees, parapets, water tanks or masts', 'Shaded cells block entire series string current']
    ],
    sec2: 'Walk around your prospective roof site at **9 am, Noon, and 3 pm** checking for neighbour walls or overhead palm fronds before drilling bolts!',
    takeaways: [
      'Across Nigeria, mount panels facing South at roughly 10°–15° tilt to catch optimal sun and shed dust.',
      'Even small shadows from TV poles or tree branches sharply cut total PV array production.'
    ],
    qs: [
      { q: 'Because Nigeria sits north of the Equator, which compass direction should fixed pitched solar panels generally face for balanced year-round harvest?', opts: ['Due North', 'South (with 10°–15° tilt)', 'Straight down indoors', 'West into ground'], ans: 1, exp: 'Facing South aligns cleanly with the sun’s path across the northern sky.' },
      { q: 'Why do solar installers insist panels have zero shading from overhead water tanks or TV antennas?', opts: ['Shadows cool copper too much', 'Shading even a few cells creates high resistance choking current across the entire panel string', 'Paint peels off glass', 'Controllers invert poles'], ans: 1, exp: 'Series-wired solar cells drop current sharply when even a single cell is shaded.' }
    ]
  },
  {
    w: 8,
    title: 'Cable Polarity, Crimping & Clean DC Wiring Basics',
    subs: ['Red Positive (+) vs Black Negative (-)', 'Why Loose Twists Cause Melting Junctions', 'MC4 Connectors & Lug Crimping'],
    sum: 'Practising clean colour-coded DC wiring, tight MC4/lug crimps, and preventing dangerous hot spots.',
    sec1: 'In high-current DC wiring, a loose hand-twisted bare wire builds electrical resistance—turning joints glowing hot enough to melt plastic boxes! Use dedicated **UV-resistant PV DC cables**, **Red (`+`) / Black (`-`) colour coding**, and proper **MC4 connectors** or **crimped copper lugs** tightened firmly.',
    tblHeaders: ['Wiring Practice', 'Clean Standard', 'Danger If Ignored'],
    tblRows: [
      ['Colour Coding', 'Red = Positive (+); Black = Negative (-)', 'Reverse polarity destroys charge controller & inverter instantly!'],
      ['Lug Termination', 'Hydraulic/ratchet crimped copper lugs', 'Loose strands spark, corrode & ignite wood rafters'],
      ['UV PV Cable', 'Double-insulated tinned copper outdoor wire', 'Indoor PVC wire cracks under scorching roof sun in 1 year']
    ],
    sec2: 'Give every crimped connector a gentle firm tug test—if copper slips out easily, cut and re-crimp properly!',
    takeaways: [
      'Maintain strict Red (+) and Black (-) DC polarity and verify with a multimeter before powering loads.',
      'Tight crimped lugs and UV-rated outdoor PV cables prevent destructive resistance heat and fire.'
    ],
    qs: [
      { q: 'What dangerous electrical hazard occurs when high DC battery currents pass through a loose, hand-twisted wire connection?', opts: ['Battery charges twice as fast', 'High contact resistance heats the loose joint dangerously, melting insulation and sparking fires', 'Voltages double neatly', 'Inverter turns silent'], ans: 1, exp: 'P = I²R heat spikes severely across high-resistance loose DC joints.' },
      { q: 'Why must outdoor rooftop solar panel runs use UV-resistant double-insulated PV cable rather than ordinary indoor PVC house wire?', opts: ['PV cable glows dark', 'Intense tropical UV sun cracks ordinary PVC insulation brittle within a year causing rooftop shorts', 'Indoor copper disappears', 'MC4 fits white tape'], ans: 1, exp: 'Cross-linked UV outdoor jackets endure 20+ years of roof heat and rain.' }
    ]
  },
  {
    w: 9,
    title: 'Using a Digital Multimeter Safely for Beginner Checks',
    subs: ['Dial Settings: DC Volts (V⎓), AC Volts (V~) & Continuity', 'Testing a 12V Battery Resting Health', 'Checking Fuse Integrity With Continuity Beep'],
    sum: 'Mastering beginner multimeter dial selection to test batteries, panel Voc, and blown fuses safely.',
    sec1: 'A **Digital Multimeter** is the eyes of every solar technician! Always pick the **DC Volts (`V⎓`) 20V or 200V scale** for panels and batteries (never plug red probe into `10A` slot while measuring volts!). Test blown inline fuses cleanly with **Continuity Beep mode (`🔊`)**.',
    tblHeaders: ['Multimeter Dial', 'Tests What?', 'Expected Healthy 12V Reading'],
    tblRows: [
      ['V⎓ (DC Volts)', 'Battery resting charge & panel Voc', '12.6V–12.8V full resting 12V battery (11.8V = depleted!)'],
      ['V~ (AC Volts)', 'Inverter wall socket output', '~220V–235V AC steady output'],
      ['Continuity (🔊)', 'Unbroken wire or intact DC fuse', 'Instant audible beep = continuous unbroken path']
    ],
    sec2: 'NEVER measure Resistance/Continuity (`Ω`) across a LIVE energized circuit—always isolate power first or check Voltage (`V`) instead!',
    takeaways: [
      'Select DC Volts (V⎓) for solar panels/batteries and Continuity mode only on isolated dead fuses or wires.',
      'A healthy resting 12V lead-acid solar battery reads ~12.6V–12.8V unloaded; below 12.0V signals heavy discharge.'
    ],
    qs: [
      { q: 'When testing whether an inline glass/blade DC fuse has blown after removing it safely from the fuse holder, which multimeter dial should you select?', opts: ['AC 600V', 'Continuity / Resistance (Beep mode)', 'Amps 10A', 'Frequency Hz'], ans: 1, exp: 'Continuity mode beeps immediately across an intact conductive fuse element.' },
      { q: 'On a sunny afternoon, what resting unloaded multimeter DC voltage indicates a healthy, well-charged 12V lead-acid battery?', opts: ['6.2 V', '12.6 V – 12.8 V', '28.5 V', '220 V'], ans: 1, exp: 'Six charged lead-acid cells total ~12.6V–12.8V at open-circuit rest.' }
    ]
  },
  {
    w: 10,
    title: 'Routine Solar Panel Cleaning & Battery Inspection',
    subs: ['Clearing Harmattan Dust Safely Early Morning', 'Why Cold Water on Scorching Noon Glass Cracks Cells', 'Checking Terminal Corrosion & Tightness'],
    sum: 'Performing gentle dawn panel washes and checking battery vents and terminals safely.',
    sec1: 'Harmattan dust coats rooftop panels heavily across December–February, cutting daily solar harvest by **25–40%**! Wash panels **early morning or late evening** using clean soft water and a **soft sponge/microfibre mop**—NEVER pour cold borehole water onto scorching 65°C midday glass (thermal shock cracks glass!) and NEVER use abrasive sand or metal brushes!',
    tblHeaders: ['Maintenance Task', 'Correct Timing & Method', 'Avoid Completely'],
    tblRows: [
      ['Dust Wash', 'Dawn/Dusk + clean water & soft mop', 'Cold shock at scorching noon; harsh detergents/steel wool'],
      ['Lead-Acid Distilled Top-Up', 'Use pure Distilled / Battery Water ONLY', 'Tap/borehole water minerals poison plates permanently!'],
      ['Terminal Grease', 'Clean white corrosion + apply thin petroleum jelly', 'Loose bolts or dry green/white crust buildup']
    ],
    sec2: 'Never top flooded tubular batteries up with raw borehole water or extra acid—top up lost evaporation **strictly with pure distilled deionized water**!',
    takeaways: [
      'Clean dusty solar panels early in the morning or evening using soft brushes and plain water—never cold water on blazing hot noon glass.',
      'Top flooded tubular solar batteries strictly with pure distilled water, never borehole tap water.'
    ],
    qs: [
      { q: 'Why should dusty solar panels ONLY be washed with plain water early morning or late evening rather than splashing cold water at scorching 1:30 pm?', opts: ['Morning water tastes sweeter', 'Sudden cold water on blazing 60°C+ solar glass risks thermal-shock cracking', 'Dust sticks harder at dawn', 'Controllers melt'], ans: 1, exp: 'Gradual cool-glass cleaning prevents thermal glass fractures and rapid soapy streaking.' },
      { q: 'If fluid levels drop inside a flooded tubular solar battery, what liquid must be used to top cells up cleanly?', opts: ['Raw salty borehole water', 'Pure distilled / deionized water', 'Orange juice', 'Strong concentrated acid every week'], ans: 1, exp: 'Water evaporates during charging while acid stays inside; mineral-free distilled water preserves plate life.' }
    ]
  },
  {
    w: 11,
    title: 'Sizing a Simple Student Study-Lamp & Phone-Charging Station',
    subs: ['Gathering 5-Hour Evening Load Requirements', 'Applying Battery Reserve & Panel Sun-Hours Rule', 'Costing a Portable Solar Box Cleanly'],
    sum: 'Walking step by step through sizing a clean 12V DC student reading-corner solar kit.',
    sec1: 'Let’s size a realistic study kit! Load: **2 × 10W DC LED Lamps (`4 hrs`)** + **1 × 15W Phone/Tablet USB Charger (`3 hrs`)** = `(20 × 4) + (15 × 3) = 80 + 45 = 125 Wh/night`. Allowing 50% battery depth safety -> ~250 Wh (`250 ÷ 12V ≈ 21 Ah`, pick tidy `12V 40Ah` battery) + ~**60W–100W panel** for cloudy days!',
    tblHeaders: ['Sizing Step', 'Calculation', 'Selected Part'],
    tblRows: [
      ['1. Daily Energy', '(20W × 4h) + (15W × 3h)', '125 Wh / night'],
      ['2. Safe 12V Battery (50% DoD)', '(125Wh × 2) ÷ 12V', '~21 Ah -> Choose 12V 40Ah Deep Cycle'],
      ['3. Solar Panel (~4.5 sun hrs)', '125Wh ÷ (4.5h × 0.75 efficiency)', '~37W -> Choose clean 60W–100W PV panel']
    ],
    sec2: 'Notice running study lights directly at **12V DC** skips inverter idle drain completely—saving ~20% precious battery life every night!',
    takeaways: [
      'Pure 12V DC lighting and USB charging bypass inverter losses, extending small battery runtimes noticeably.',
      'Size solar panels with a realistic ~0.75 derating factor to account for dust, heat, and cloudy days.'
    ],
    qs: [
      { q: 'Why does powering 12V DC LED bulbs and USB ports straight from the charge controller load terminals beat running a 230V AC inverter just for 2 tiny bulbs?', opts: ['AC bulbs run hot only', 'Bypassing the inverter eliminates continuous inverter idle conversion losses, stretching battery hours', 'DC bulbs weigh zero', 'Inverters double battery voltage'], ans: 1, exp: 'Small loads avoid the 10–25W standby overhead of running an AC inverter continuously.' },
      { q: 'A study lamp system consumes 150 Wh nightly. Dividing by 12V and allowing 50% safe lead-acid Depth of Discharge, what minimum 12V battery Amp-Hour capacity is needed?', opts: ['5 Ah', '12.5 Ah', '25 Ah (300 Wh ÷ 12V)', '100 Ah'], ans: 2, exp: 'To avoid discharging past 50%, store 2 × 150 = 300 Wh -> 300 ÷ 12V = 25 Ah.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 1 Solar PV Term 2 Synthesis & Career Spark',
    subs: ['PV Effect, PPE, Wh Budgets & Series/Parallel Recap', 'South 10–15° Tilt, Multimeter & Dawn Washing', 'Building Clean Solar Notebooks'],
    sum: 'Consolidating JSS 1 Term 2 off-grid solar basics cleanly for terminal exams and workshops.',
    sec1: 'Congratulations completing JSS 1 Term 2 **Solar PV**! You can now read back-of-panel **`Voc`/`Pmax` labels**, count **Watt-Hours (`Wh`)**, distinguish **Series (`+V`) vs Parallel (`+Ah`)**, orient panels **South 10°–15°**, test resting **12.6V** batteries via multimeter, and wash Harmattan dust safely at dawn.',
    tblHeaders: ['Core Pillar', 'Golden Number / Fact', 'Safety Rule'],
    tblRows: [
      ['Wiring Order', 'Battery FIRST to controller -> PV panels SECOND', 'Strict Red (+) / Black (-) polarity'],
      ['Nigeria Tilt & Care', 'South facing 10°–15°; zero shade; wash dawn', 'Distilled water only in tubular cells'],
      ['Sizing Math', 'Wh = Watts × Hours; P = V × I', 'Keep ~20% Voc margin under controller max']
    ],
    sec2: 'In JSS 2, you’ll advance straight into **MPPT vs PWM efficiency, Pure Sine inverters, battery bank Amp-Hour math, and surge lightning defence!**',
    takeaways: [
      'Clean DC polarity, battery-first controller wiring, and shade-free South alignment prevent most beginner failures.',
      'Careful Watt-Hour accounting matches affordable solar kits accurately to household needs.'
    ],
    qs: [
      { q: 'Which complete habit bundle reflects sound JSS 1 solar installation practice in Nigeria?', opts: ['Wash hot panels at 1 pm, use car batteries, face North', 'Connect battery to controller first, mount South at 10–15° shade-free, use deep-cycle cells & dawn cleaning', 'Twist bare wires by hand', 'Top flooded cells with borehole water'], ans: 1, exp: 'Proper connection order, deep-cycle storage, and shade-free orientation ensure lasting performance.' },
      { q: 'If two 100W 12V panels are wired in Parallel (+ to +, - to -) onto one 12V controller, what changes compared to one panel?', opts: ['Voltage doubles to 24V', 'Voltage remains 12V nominal while total charging current (Amps) and wattage double to 200W', 'Current halves', 'Panels turn AC'], ans: 1, exp: 'Parallel combinations sum currents while retaining identical system voltage.' }
    ]
  }
];

const JSS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Solar Panels, Charge Controllers, Inverters & Battery Safety',
    subs: ['Photovoltaic DC Conversion & Array Combiners', 'Series vs Parallel Array Sizing', 'MPPT vs PWM Charge Controllers & Pure Sine Inverters', 'Safe Mounting & Ventilation'],
    sum: 'Hands-on 2025 NERDC trade guide comparing MPPT vs PWM efficiency, inverter waveforms, and safe off-grid sizing.',
    sec1: 'Stepping up in JSS 2! While **PWM (Pulse Width Modulation)** controllers simply clamp panel voltage down to battery level—wasting extra volts on higher-voltage panels—an **MPPT (Maximum Power Point Tracking)** controller acts like a smart DC-DC gearbox, boosting charging Amps by **20–30%** especially on chilly Harmattan mornings and 24V/36V panels!',
    tblHeaders: ['Controller / Inverter', 'How It Works', 'Best Practical Match'],
    tblRows: [
      ['PWM Controller', 'Direct switch clamping panel V down to battery V', 'Small budget 12V kits using ~18V Vmp panels'],
      ['MPPT Controller', 'Tracks optimum Vmp × Imp power point dynamically', 'Medium/large systems; rescues 25% more cloudy harvest!'],
      ['Pure Sine Inverter', 'Smooth grid-identical 50Hz sine wave', 'Mandatory for TVs, fridges, fans & smart chargers']
    ],
    sec2: 'Compute load cleanly: `Energy (Wh) = Power (W) × Hours (h)` — four `15W` LEDs for `6 hrs` consume **`360 Wh`** (`4 × 15 × 6`).',
    diagram: 'solar-pv-offgrid-wiring',
    takeaways: [
      'MPPT charge controllers harvest up to 20–30% more energy than PWM controllers by converting excess panel voltage into extra charging current.',
      'Pure Sine Wave inverters run motorized fans, pumps, and compressors smoothly without overheating hum.'
    ],
    qs: [
      { q: 'Why do MPPT charge controllers outperform PWM controllers when charging a 12V battery from a 36V nominal solar panel?', opts: ['PWM cuts wires', 'MPPT steps down excess panel voltage into higher charging current instead of clipping surplus volts away', 'MPPT heats batteries', 'PWM adds AC waves'], ans: 1, exp: 'DC-to-DC buck conversion preserves full Watt power (P = V × I) cleanly.' },
      { q: 'Why should modified-square-wave inverters NEVER power sensitive hospital gear or inductive standing fans long term?', opts: ['They use green wires', 'Jagged stepped waveforms cause motor overheating, buzzing hum, and premature electronics stress', 'Fans spin upside down', 'They output 12V DC'], ans: 1, exp: 'Inductive motors require clean sinusoidal alternating currents.' }
    ]
  },
  {
    w: 2,
    title: 'Deep-Cycle Batteries Compared: Tubular, AGM, Gel & LiFePO₄',
    subs: ['Flooded Tubular vs Sealed AGM/Gel Lead-Acid', 'Lithium Iron Phosphate (LiFePO₄) Cycle Life & BMS', 'Depth of Discharge (DoD) Impact on Lifespan'],
    sum: 'Comparing lead-acid tubular and lithium LiFePO₄ solar batteries by Depth of Discharge, venting, and lifetime value.',
    sec1: 'Every solar battery has a **cycle life** tied directly to **Depth of Discharge (DoD)**! Drain a 200Ah tubular lead-acid battery down 50% nightly (`100Ah` used) and it thrives ~1,200 cycles; drain it 80% nightly and plates sulphate swiftly! **LiFePO₄ (Lithium Iron Phosphate)** safely permits **80–90% DoD** for **3,500–6,000 cycles** via its built-in **BMS (Battery Management System)**.',
    tblHeaders: ['Battery Chemistry', 'Safe Daily DoD', 'Key Care Requirement'],
    tblRows: [
      ['Tubular Lead-Acid (220Ah)', '50% max DoD (~1,200 Wh usable @12V)', 'Ventilated airy room + periodic distilled water top-ups'],
      ['Sealed Gel / AGM', '50% DoD', 'Strict charge voltage limits—overcharging vents dry forever!'],
      ['LiFePO₄ (Lithium)', '80–90% DoD (3,500+ cycles)', 'Zero water/acid spills; BMS protects over-charge & shorts']
    ],
    sec2: 'NEVER install flooded lead-acid batteries inside unventilated sleeping bedrooms—charging releases mild **hydrogen gas** needing airflow!',
    takeaways: [
      'Flooded tubular batteries require ventilated storage outside bedrooms and capped 50% DoD.',
      'LiFePO₄ batteries offer higher 80–90% usable DoD and far longer cycle life via integrated BMS protection.'
    ],
    qs: [
      { q: 'What is the main advantage of Lithium Iron Phosphate (LiFePO₄) batteries over flooded lead-acid batteries across a 6-year solar budget?', opts: ['Requires weekly acid top-up', 'Safely supports 80–90% Depth of Discharge over 3,500+ cycles with zero water refilling', 'Cannot charge below 40°C', 'Costs less per box on Day 1 only'], ans: 1, exp: 'Deep usable capacity and multi-year longevity give LiFePO₄ the lowest lifetime cost per kWh.' },
      { q: 'Why must flooded lead-acid tubular battery banks sit in a shaded ventilated veranda/utility cage rather than sealed inside a bedroom?', opts: ['Screens fade', 'Charging releases explosive hydrogen gas and corrosive acid mist requiring outdoor ventilation', 'Lithium needs windows', 'Cables stretch indoors'], ans: 1, exp: 'Airflow disperses hydrogen gas safely and keeps ambient battery temperature moderate.' }
    ]
  },
  {
    w: 3,
    title: 'System Voltage Choices: 12V vs 24V vs 48V Banks',
    subs: ['Why High Power Demands Higher System Voltage (I = P / V)', 'Cutting Copper Cable Losses (I²R)', 'Matching Inverter & Bank Voltage Strictly'],
    sum: 'Calculating current reduction when scaling from 12V to 24V or 48V solar inverter systems.',
    sec1: 'Imagine powering a `2,400W` load! At **12V**, current equals **`2,400 ÷ 12 = 200 Amps`**—requiring wrist-thick copper welding cables! At **24V**, current halves to **`100A`**; at **48V**, current drops fourfold to **`50A`**, slashing expensive copper costs and heat losses (`I²R`) dramatically!',
    tblHeaders: ['System Voltage', 'For 2,400W Load (I = P ÷ V)', 'Typical Inverter Range'],
    tblRows: [
      ['12V DC', '200 A (Extreme heat & huge cables!)', 'Up to ~800W–1,000W small study/lighting kits'],
      ['24V DC (2 × 12V series)', '100 A (Manageable cables)', '1.5 kVA – 3.5 kVA homes & shops'],
      ['48V DC (4 × 12V series)', '50 A (Cool efficient cables)', '5 kVA+ schools, clinics & water pumps']
    ],
    sec2: 'Rule of thumb in Nigeria: **<= 1 kVA -> 12V**, **1.5–3.5 kVA -> 24V**, **>= 5 kVA -> 48V**!',
    takeaways: [
      'Doubling system voltage halves current (I = P/V) and cuts resistive cable heat losses (I²R) fourfold.',
      'Inverters >= 5 kVA almost universally require 48V battery banks to keep currents safe and cables practical.'
    ],
    qs: [
      { q: 'Approximately how much DC battery current does a 2,400W AC load draw from a 48V battery bank (ignoring small inverter inefficiency)?', opts: ['200 A', '100 A', '50 A', '12 A'], ans: 2, exp: 'Current I = P ÷ V = 2,400W ÷ 48V = 50 Amps (vs 200A at 12V!).' },
      { q: 'Why do solar installers avoid building giant 5 kVA inverters around a 12V battery system?', opts: ['12V bulbs glow dim', 'Drawing >400 Amps at 12V demands massively expensive thick cables and suffers severe resistive heat drop', 'Batteries freeze', 'AC frequency drops'], ans: 1, exp: 'Stepping up to 48V keeps current and cable diameter economical and safe.' }
    ]
  },
  {
    w: 4,
    title: 'Inverter Sizing: Continuous Watts, Surge Power & Power Factor',
    subs: ['kVA vs Real Watts (kW = kVA × 0.8)', 'Inductive Motor Startup Surge (Fridges & Pumps)', 'Avoiding Chronic Overload Trips'],
    sum: 'Selecting inverter kVA ratings cleanly with headroom for startup compressor surges.',
    sec1: 'Do NOT confuse **kVA** with real usable **Watts (kW)**! Most Nigerian inverters carry a **Power Factor of 0.8**, meaning a **"2.5 kVA" inverter** continuously handles `2,500 × 0.8 = 2,000W` max! Worse still, fridge compressors and water pumps pull **3× startup surge** for 2 seconds—leave **25–30% surge headroom**!',
    tblHeaders: ['Load Type', 'Running vs Surge', 'Inverter Safety Check'],
    tblRows: [
      ['Resistive (LED, Kettle, Iron)', 'Surge = 1× Running (No motor spike)', 'Never plug 2,000W irons/heaters on small solar inverters!'],
      ['Inductive (Fridge, Borehole Pump)', 'Startup Surge = 2.5× to 4× Running W!', 'Must verify surge kVA headroom before connecting'],
      ['kVA -> kW Conversion', 'Usable kW = kVA × Power Factor (0.8)', '1.5 kVA × 0.8 = 1,200W continuous max']
    ],
    sec2: 'Educate households kindly: **pressing irons, electric kettles, and boiling rings** drain solar batteries within minutes—keep high-heat coils off small backup inverters!',
    takeaways: [
      'Convert inverter kVA to continuous Watt limit using Power Factor (typically kVA × 0.8).',
      'Motors and compressors require 3× short-term startup surge headroom cleanly above steady Watts.'
    ],
    qs: [
      { q: 'Assuming a standard 0.8 Power Factor, what is the maximum continuous real Watt load for a "2.5 kVA" inverter?', opts: ['2,500 W', '2,000 W (2,500 × 0.8)', '3,125 W', '800 W'], ans: 1, exp: 'Real Power (W) = Apparent Power (VA) × Power Factor.' },
      { q: 'Why do solar technicians unplug heavy electric pressing irons and water-heating coils from standard 2.5 kVA home solar inverters?', opts: ['Irons emit DC waves', 'A single 1,500W–2,000W heating coil immediately eats almost full inverter capacity and drains batteries flat fast', 'Plugs turn green', 'Sunlight vanishes'], ans: 1, exp: 'High-wattage resistive heating loads quickly exhaust battery storage reserves.' }
    ]
  },
  {
    w: 5,
    title: 'DC Protection Gear: Breakers, Fuses, Isolators & SPDs',
    subs: ['Why AC Breakers Fail dangerously on DC Arcs', 'Installing PV DC Isolator Switches & SPD Lightning Arrestors', 'Battery Main Fuse Close to Positive Post'],
    sum: 'Protecting homes and solar hardware with true DC-rated breakers, Surge Protection Devices, and fuses.',
    sec1: 'Here is a lifesaving trade rule: **NEVER substitute cheap AC house breakers on high-voltage DC solar lines!** AC crosses zero volts 100 times/sec extinguishing arcs naturally; **DC stays continuously live** and welds AC breaker contacts into burning plastic! Install genuine **DC-rated MCBs**, **Type-2 DC SPDs (Surge Arrestors)**, and a main **DC Battery Fuse** within 30 cm of the battery `+` post.',
    tblHeaders: ['Protection Device', 'Where Placed', 'Prevents'],
    tblRows: [
      ['DC MCB / Isolator', 'Between PV Array -> MPPT Controller', 'Safe roof disconnect & short-circuit isolation'],
      ['DC SPD (Surge Arrestor)', 'PV & Inverter lines wired cleanly to Earth rod', 'Thunderstorm surge frying expensive MPPT chips!'],
      ['Battery ANL / NH Fuse', 'Within 30 cm of Positive (+) battery post', 'Deadly melted battery cables if inverter shorts internally']
    ],
    sec2: 'Always check breaker printing carefully: look for explicit **`DC`** and voltage rating (e.g., `DC 500V` or `DC 1000V`), never `AC 230V` alone!',
    takeaways: [
      'Never use AC-only circuit breakers on DC solar strings because persistent DC arcs do not self-extinguish at zero crossings.',
      'Surge Protection Devices (SPDs) shunted to a copper earth rod protect inverters from lightning spikes.'
    ],
    qs: [
      { q: 'Why is substituting a standard household AC circuit breaker inside a high-voltage DC solar array box dangerously unsafe?', opts: ['AC breakers look grey', 'Direct Current has no zero-voltage crossing to quench switching sparks, risking sustained fire arcs', 'DC runs backwards', 'Sunlight melts plastic levers'], ans: 1, exp: 'True DC breakers contain magnetic arc-chutes built specifically to extinguish sustained DC arcs.' },
      { q: 'Where should a heavy main DC battery protection fuse/breaker sit physically?', opts: ['Three rooms upstairs', 'As close as practical (~15–30 cm) to the positive battery bank terminal', 'On roof panels only', 'Inside kitchen drawers'], ans: 1, exp: 'Short protected leads ensure any downstream fault blows the fuse before cables ignite.' }
    ]
  },
  {
    w: 6,
    title: 'System Earthing & Thunderstorm Lightning Defense',
    subs: ['Driving Copper Earth Rods Into Moist Soil', 'Bonding Metal Panel Rails & Inverter Frames', 'Why Separate Earth Drops Prevent Surge Back-Feed'],
    sum: 'Grounding solar aluminium frames, surge arrestors, and inverter chassis properly in tropical thunderstorm zones.',
    sec1: 'Nigeria experiences intense tropical thunderstorms! Bonding every metal **aluminium panel rail**, the **SPD surge output**, and the **inverter metal chassis** cleanly to a deep **copper earth rod** buried in moist soil gives lightning-induced surges a harmless path straight into Earth instead of zapping users or burning control boards.',
    tblHeaders: ['Earthed Item', 'Wire Gauge', 'Why Grounded?'],
    tblRows: [
      ['Aluminium Panel Rails', '6–10 mm² Green/Yellow copper', 'Drains induced storm static & prevents shock on touch'],
      ['DC / AC SPD Output', 'Direct short straight path to Earth pit', 'Dumps sudden kilovolt lightning surges fast to ground'],
      ['Copper Earth Rod', '1.5–2.4 m driven deep in damp earth', 'Low earth resistance (< 5 Ohms target)']
    ],
    sec2: 'Avoid sharp 90-degree bends on lightning earthing copper leads—gentle sweeping curves let high-frequency storm surges flow freely to Earth!',
    takeaways: [
      'Metal PV mounting frames, SPDs, and inverter enclosures must bond securely to a low-resistance copper earth rod.',
      'Keep lightning earth wires short with smooth bends directly down to damp ground.'
    ],
    qs: [
      { q: 'What safety hazard arises if metal solar panel frames and an ungrounded inverter casing sit live during a damp storm fault?', opts: ['Grass grows under rails', 'Anyone touching wet metal roof gutters or inverter casing risks severe electric shock', 'Panels change direction', 'Battery Amps quadruple'], ans: 1, exp: 'Protective equipotential bonding trips breakers cleanly and prevents dangerous frame touch voltages.' },
      { q: 'Why do solar lightning installers route SPD earth wires downward in straight paths or smooth wide bends instead of sharp tight Z-folds?', opts: ['Looks tidy in closets', 'High-frequency lightning impulses resist sharp bends (inductance) and could arc sideways into nearby walls', 'Copper breaks when bent twice', 'Saves 20 cm'], ans: 1, exp: 'Low-inductance direct drops guide nanosecond surge pulses safely downward.' }
    ]
  },
  {
    w: 7,
    title: 'Integrating Solar With NEPA Grid & Changeover Switches',
    subs: ['How Hybrid Inverters Blend Solar, Battery & NEPA Grid', 'Setting Grid-Charging Amps Safely', 'Preventing Back-Feed Hazards Into Grid Lines'],
    sum: 'Configuring hybrid solar inverters safely alongside public NEPA/PHCN supply and backup generators.',
    sec1: 'Most urban Nigerian homes pair solar with intermittent **NEPA grid** supply! Modern **Hybrid Inverters** prioritize **Solar FIRST**, switch seamlessly to **Battery** at dusk, and call **NEPA Grid** automatically only when clouds leave batteries low—with **anti-islanding protection** preventing dangerous power feeding back onto dead street poles where linemen work!',
    tblHeaders: ['Inverter Priority Mode', 'Best Nigerian Use', 'Effect on Electricity Bill'],
    tblRows: [
      ['SBU (Solar -> Battery -> Utility)', 'Daily sunny homes wanting low NEPA bills', 'Maximizes free sunshine before touching paid grid!'],
      ['SUB (Solar -> Utility -> Battery)', 'Stores batteries full solely for outages', 'Uses cheap daytime grid while keeping backup at 100%'],
      ['Anti-Islanding Relay', 'Mandatory safety disconnect during grid outage', 'Stops inverter electrocuting street linesmen repairing poles!']
    ],
    sec2: 'Double-check **manual changeover / breaker interlocks**: NEVER wire a home solar AC output and a NEPA live plug via a sketchy double-ended "suicide cord"!',
    takeaways: [
      'SBU priority runs daytime loads from Solar first, Battery second, and Utility grid only as final backup.',
      'Anti-islanding safeguards protect utility linemen from accidental solar AC back-feed during street blackouts.'
    ],
    qs: [
      { q: 'What vital safety function does an inverter’s Anti-Islanding protection perform during a neighbourhood NEPA blackout?', opts: ['Turns off bedroom fans', 'Immediately disconnects AC export toward street lines so utility repair crews aren’t electrocuted', 'Doubles battery voltage', 'Paints poles yellow'], ans: 1, exp: 'Zero back-feed during grid loss protects street repair workers’ lives.' },
      { q: 'For a family wanting maximum daylight solar savings before touching prepaid NEPA meter credit, which hybrid inverter priority setting fits best?', opts: ['Utility-Only Charger', 'SBU (Solar -> Battery -> Utility)', 'No-Battery Bypass', 'Generator Continuous'], ans: 1, exp: 'SBU exhausts free solar and stored battery down to safe threshold prior to drawing paid utility power.' }
    ]
  },
  {
    w: 8,
    title: 'Solar Borehole & Water Pumping Basics (DC Submersible)',
    subs: ['Eliminating Diesel Fuel From Farm Water Pumping', 'Brushless DC Solar Pumps vs AC Pumps', 'Float Switches & Elevated Overhead Storage'],
    sum: 'Designing simple fuel-free DC solar water pumping for Nigerian school gardens, poultry houses, and villages.',
    sec1: 'Instead of buying expensive lead-acid batteries to pump water at night, **Direct Solar DC Pumping** stores **water itself in an overhead tank** whenever the sun shines! Sunny noon pumps fill a `5,000-litre` elevated tank cleanly, while a **tank float switch** automatically stops the pump once full—zero batteries needed!',
    tblHeaders: ['System Feature', 'Direct Solar DC Water Pump', 'Battery-Based AC Pump'],
    tblRows: [
      ['Energy Storage Medium', 'Gravitational water inside overhead tank!', 'Expensive chemical batteries needing replacement'],
      ['Pump Motor Type', 'Brushless DC soft-start submersible', 'High-surge induction AC pump'],
      ['Dry-Run & Full-Tank Guard', 'Low-well probe + top tank float switch', 'Manual switch watching']
    ],
    sec2: 'NEVER omit the **low-water borehole sensor**—running a submerged pump dry for 10 minutes melts bearings permanently!',
    takeaways: [
      'Direct DC solar pumping stores energy cheaply as elevated tank water, avoiding battery replacement costs.',
      'Dry-run borehole probes and upper tank float switches protect submerged pumps automatically.'
    ],
    qs: [
      { q: 'How do direct-drive solar agricultural borehole pumps avoid the high expense of large battery banks?', opts: ['They pump at midnight only', 'They pump directly during sunny daylight hours, storing energy cheaply as water inside elevated storage tanks', 'They burn petrol', 'They skip solar panels'], ans: 1, exp: 'Water tanks provide durable decades-long gravitational storage cheaper than batteries.' },
      { q: 'What vital sensor stops a solar submersible borehole pump immediately if underground well water drops below the pump intake?', opts: ['Humidity alarm', 'Low-water dry-run level probe', 'MPPT fan', 'Lightning rod'], ans: 1, exp: 'Submersible motors rely on surrounding water for cooling; dry-run sensors prevent burnout.' }
    ]
  },
  {
    w: 9,
    title: 'Wire Gauge Selection & Limiting Voltage Drop (< 3%)',
    subs: ['Why Thin Long Cables Waste Precious Battery Volts', 'AWG vs Square Millimetre (mm²) Cross-Sections', 'Short Battery-to-Inverter Leads (< 1.5 m)'],
    sum: 'Selecting adequate copper cross-sections (`4 mm²`–`35 mm²`) so DC voltage doesn’t starve inverters prematurely.',
    sec1: 'Ever seen an inverter beep *"LOW BATTERY"* early while battery multimeter still reads `24.8V`? Thin long battery cables cause massive **Voltage Drop** under heavy surge current! Keep **battery-to-inverter cables short (`<= 1.5 m`) and thick (`16 mm²`–`35 mm²`)**, targeting **under 3% DC voltage drop** across PV and battery runs.',
    tblHeaders: ['Cable Run', 'Typical Recommended Copper Size', 'Consequence If Too Thin'],
    tblRows: [
      ['PV Array -> Controller', '4 mm² – 6 mm² twin UV PV cable', 'Charging watts lost heating roof wire'],
      ['Controller -> Battery', '6 mm² – 16 mm² short neat copper', 'False early battery full cutoffs!'],
      ['Battery -> 3kVA Inverter', '25 mm² – 35 mm² (< 1.5 m length)', 'Fierce cable heating + fake "Low Bat" shutdown trips!']
    ],
    sec2: 'Double-check **voltage drop formula**: $\\Delta V = I \\times R_{\\text{cable}}$ — doubling cross-sectional area (`mm²`) halves resistance cleanly!',
    takeaways: [
      'Keep high-current battery-to-inverter cables short (< 1.5 m) and generously sized (25–35 mm² for multi-kVA systems).',
      'Excessive voltage drop triggers premature inverter low-battery shutdowns and dangerous heat waste.'
    ],
    qs: [
      { q: 'Why do solar installers mount the inverter right beside the battery rack using thick, short (~1 m) 25–35 mm² copper cables?', opts: ['Looks shiny', 'High inverter DC currents cause severe voltage drop and overheating across thin or long battery wires', 'Panels move faster', 'AC sockets shrink'], ans: 1, exp: 'Short heavy-gauge battery leads keep DC voltage drop under 1–2% during motor surges.' },
      { q: 'If a charge controller sits 8 metres from its battery over ultra-thin wire, what false error often stops full charging early?', opts: ['Screen turns purple', 'High wire voltage drop tricks the controller into thinking battery voltage reached 14.4V full prematurely', 'Solar Voc becomes zero', 'NEPA stops'], ans: 1, exp: 'Controller measures battery terminal + cable drop voltage, truncating absorption early.' }
    ]
  },
  {
    w: 10,
    title: 'Fault Diagnosis: Troubleshooting Common Solar Issues',
    subs: ['Zero Solar Charging in Bright Noon Sun', 'Fast Battery Drain Overnight', 'Inverter Beeping "Overload" or "Fault"'],
    sum: 'Walking step-by-step diagnostic checklists for real off-grid faults without guessing blindly.',
    sec1: 'Great technicians diagnose methodically from source to load! If controller shows **`0.0 A` PV charge at noon**: **(1)** Check rooftop DC breaker/MC4 plugs; **(2)** Measure live `Voc` with multimeter right at controller PV input; **(3)** If Voc = 0V, inspect shaded/loose roof MC4! If **battery drops rapidly at night**, verify no hidden fridge/heater plugged in and test resting cell voltages individually.',
    tblHeaders: ['Symptom', 'First 2 Checks', 'Likely Root Fault'],
    tblRows: [
      ['Zero PV Amps at Noon', 'Check PV DC breaker + measure input Voc', 'Tripped DC MCB, chewed roof cable, or loose MC4 plug'],
      ['Full Charge -> Dead by 9 pm', 'Measure each 12V battery voltage separately', 'One dead/sulphated 12V cell pulling whole 24V bank down!'],
      ['Immediate Overload Beep', 'Unplug kitchen/iron/pump loads; test LED only', 'Hidden high-watt heater or stalled motor drawing > 100%']
    ],
    sec2: 'Notice one weak 12V battery inside a 4-battery 48V series string destroys charging across all 4—always test individual block resting voltages!',
    takeaways: [
      'Systematically check DC breakers, controller input Voc, and individual series battery voltages before condemning inverters.',
      'One failing battery inside a series bank drags down total runtime and causes chronic over/under-charging.'
    ],
    qs: [
      { q: 'A 24V system (two 12V batteries in series) dies after only 45 minutes nightly. Multimeter tests read Battery A = 12.7V and Battery B = 10.4V. What is happening?', opts: ['Panels facing South wrongly', 'Battery B has a shorted internal cell dragging total bank capacity down rapidly', 'Inverter cable too short', 'Bulb wattage halved'], ans: 1, exp: 'In series strings, total runtime collapses to the weakest failing battery.' },
      { q: 'When a sunny midday system registers 0W solar harvest on the screen, what non-destructive first measurement isolates roof vs controller?', opts: ['Replace inverter immediately', 'Inspect the PV DC breaker and measure open-circuit voltage (Voc) right at the controller PV terminals', 'Wash batteries with soap', 'Cut AC wires'], ans: 1, exp: 'Testing Voc at controller terminals confirms swiftly whether array power actually reaches the box.' }
    ]
  },
  {
    w: 11,
    title: 'Solar Mini-Business Costing & Honest Client Quotes',
    subs: ['Listing All BOM Parts (Panels, MPPT, Rack, Breakers, Labour)', 'Giving Realistic Battery Autonomy Estimates', 'Avoiding Over-Promising AC Units on Tiny Kits'],
    sum: 'Preparing honest, itemized Bills of Materials (BOM) and managing homeowner expectations truthfully.',
    sec1: 'Nothing wrecks a solar technician’s reputation faster than promising *"1.5 kVA runs your freezer AND 2-HP AC all night!"* Build honest **Bills of Materials** including forgotten essentials—**rails, L-feet, 6 mm² PV wire, DC MCB, SPD, earth rod, lugs, and installation labour**—and educate clients clearly on real nightly runtime hours.',
    tblHeaders: ['BOM Section', 'Must-Include Items Often Forgotten', 'Honest Sales Ethic'],
    tblRows: [
      ['BOS (Balance of System)', 'DC Breakers, SPDs, Earth rod, MC4s, Battery rack, Lugs', 'Never skip protection gear to win cheap bids!'],
      ['Client Expectation', 'State exact appliances allowed + backup hours', 'Under-promise modestly, over-deliver reliably'],
      ['Warranty Log', 'Record serial numbers & install date neatly', 'Enables smooth factory warranty claims']
    ],
    sec2: 'Cutting out DC breakers and earthing to drop a quote by ₦40,000 leaves a ₦2,000,000 inverter completely unprotected against storms!',
    takeaways: [
      'Complete Bills of Materials always budget Balance-of-System safety gear alongside major panels and batteries.',
      'Honest appliance-runtime guidance builds lifelong client trust and word-of-mouth referrals.'
    ],
    qs: [
      { q: 'Why must honest solar installers NEVER delete DC breakers, SPDs, or copper earth rods just to beat a rival’s cheap price quote?', opts: ['Metal rails dissolve', 'Omitting surge and DC overcurrent protection exposes expensive inverters and homes to fire and lightning damage', 'Controllers stop counting', 'Clients love sparks'], ans: 1, exp: 'Protection hardware is low-cost insurance safeguarding entire installations.' },
      { q: 'What unethical promise destroys customer trust fastest after installing a modest 1.5 kVA / 1 × 200Ah home system?', opts: ['Telling client it runs LEDs, Wi-Fi, TV & fans cleanly', 'Promising it effortlessly powers a heavy air-conditioner and electric kettle all night', 'Providing clear user chart', 'Testing before handover'], ans: 1, exp: 'Overstating modest battery energy limits leads immediately to disappointed clients.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 2 Solar PV Synthesis & Ready for JSS 3 Integration',
    subs: ['MPPT vs PWM, LiFePO₄ vs Tubular & 12V/24V/48V', 'kVA × 0.8 = kW, DC MCBs, SPD Earthing & Voltage Drop', 'Fault Isolation & Honest BOMs'],
    sum: 'Consolidating JSS 2 Term 2 solar engineering calculations, protection hardware, and troubleshooting.',
    sec1: 'Outstanding JSS 2 Term 2! You now calculate **current drops (`I = P/V`)** across 12V/24V/48V banks, convert **kVA to Watts (`× 0.8`)**, specify **true DC MCBs & SPDs to copper earth**, size **<3% voltage drop** cables, and diagnose failing series batteries systematically!',
    tblHeaders: ['Formula / Rule', 'Anchor', 'Applied Check'],
    tblRows: [
      ['I = P ÷ V', '48V cuts 12V current by 4×', 'Use 24V–48V for >= 1.5 kVA systems'],
      ['Real Power (W)', 'kVA × 0.8 (plus 3× motor surge)', 'Keep electric irons off small inverters'],
      ['Safety & Care', 'True DC MCBs + Earth rod + SBU mode', 'Isolate dead battery block via multimeter']
    ],
    sec2: 'Entering JSS 3, you will execute complete **off-grid residential sizing audits**, **solar hybrid street/clinic designs**, and **BECE trade mastery!**',
    takeaways: [
      'Balancing system voltage, protection gear, and realistic load limits defines dependable solar engineering.',
      'Methodical multimeter troubleshooting isolates array, cable, or single-battery faults rapidly.'
    ],
    qs: [
      { q: 'Which complete protection & sizing combination is engineered accurately for a 3.5 kVA / 24V home inverter in a stormy Nigerian town?', opts: ['AC breakers only, 4 mm² battery leads, car batteries', 'True DC PV isolator + Type-2 SPD wired to copper earth rod + short 25–35 mm² battery cables + deep-cycle bank', 'No earthing, 12V bank', 'Modified wave inverter for borehole pump'], ans: 1, exp: 'Proper voltage selection, low-drop heavy leads, DC breakers, and storm earthing yield rock-solid operation.' },
      { q: 'How many usable Watt-Hours does a single 12V 200Ah lead-acid tubular battery safely supply nightly at 50% Depth of Discharge?', opts: ['2,400 Wh', '1,200 Wh (12V × 200Ah × 0.50)', '200 Wh', '4,800 Wh'], ans: 1, exp: 'Total gross storage 2,400 Wh × 50% safe DoD = 1,200 Wh nightly usable energy.' }
    ]
  }
];

const JSS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Complete Off-Grid Home Audit: From Appliances to Full Spec',
    subs: ['Conducting On-Site Appliance & Hours Interviews', 'Applying 1.25× Inverter & Autonomy Buffers', 'Selecting Balanced Panel-Controller-Battery Ratios'],
    sum: 'JSS 3 capstone off-grid solar engineering walkthrough sizing an entire Nigerian household reliably.',
    sec1: 'Time to design full systems end-to-end! Suppose a family runs **1,800 Wh/night** (`TV + 6 LEDs + 2 Fans + Small Eco Fridge`). Using a **24V LiFePO₄ 100Ah battery (`2,400 Wh × 0.85 DoD ≈ 2,040 Wh usable`)** and **4 × 450W monocrystalline panels (`1,800W array` yielding ~`6,000+ Wh/day`)** with an **80A 24V MPPT** guarantees breezy all-weather confidence!',
    tblHeaders: ['Audit Stage', 'Target Calculation', 'Selected Hardware Spec'],
    tblRows: [
      ['1. Load & Surge', '650W continuous + Fridge startup', '2.5 kVA / 24V Pure Sine Hybrid'],
      ['2. Storage (85% DoD)', '1,800Wh ÷ (24V × 0.85)', '~88 Ah -> Pick 24V 100Ah LiFePO₄'],
      ['3. Array (4.5 peak sun hrs)', '1,800Wh ÷ (4.5 × 0.72 system eff.)', '~555W min -> Pick 1,200W–1,800W for rainy cushion!']
    ],
    sec2: 'Notice oversizing panels moderately (~1.5×–2× theoretical minimum) costs modest extra upfront yet keeps batteries reaching **100% Absorption Charge** even through rainy July afternoons!',
    diagram: 'solar-pv-offgrid-wiring',
    takeaways: [
      'Full household solar audits integrate daily Wh budgets, startup surges, safe DoD, and rainy-season irradiance cushions.',
      'Generous solar array sizing extends battery lifespan by completing full daily recharge cycles reliably.'
    ],
    qs: [
      { q: 'Why do seasoned Nigerian solar designers intentionally size PV arrays slightly above dry-season bare minimums?', opts: ['Panels shrink in July', 'Surplus wattage recharges batteries completely even under overcast July–August rainy clouds, preventing chronic undercharging', 'Controllers need shade', 'Wires absorb sun'], ans: 1, exp: 'Rainy-season irradiance drops 30–40%; extra panel watts protect battery health year-round.' },
      { q: 'Approximately how much usable nightly energy (Wh) does a 24V 100Ah LiFePO₄ battery offer at 85% DoD?', opts: ['1,000 Wh', '2,040 Wh (24 × 100 × 0.85)', '4,800 Wh', '850 Wh'], ans: 1, exp: '2,400 Wh nominal × 0.85 DoD = 2,040 Wh usable nightly capacity.' }
    ]
  },
  {
    w: 2,
    title: 'Solar Street Lighting & School Campus Security Systems',
    subs: ['All-in-One vs Split Pole Solar Streetlights', 'Motion Radar Dimming Saving Battery Until Dawn', 'Pole Wind-Load & Anti-Theft Mounting'],
    sum: 'Designing dusk-to-dawn solar campus lighting with LiFePO₄ packs, radar dimming, and anti-theft poles.',
    sec1: 'Quality **Solar Streetlights** keep school paths and village markets brightly lit from **6:30 pm to 6:30 am (12 hours)** automatically! Smart radar motion sensors dim LEDs politely to **30% brightness** at 2 am when streets are empty—jumping instantly to **100%** as pedestrians walk past—stretching a compact LiFePO₄ battery cleanly through **3 cloudy nights**!',
    tblHeaders: ['Streetlight Feature', 'Budget Knockoff Trap', 'Durable Grade Spec'],
    tblRows: [
      ['Battery Pack', 'Recycled tiny laptop cells dying in 4 months', 'Sealed new LiFePO₄ pack sized for 2–3 rainy days'],
      ['Motion Radar Dimmer', 'Drains dead at 11 pm every night', '100% dusk–11pm, 30% idle / 100% motion till 6:30 am'],
      ['Pole Height & Foundation', 'Weak thin pipe snapping in storms', 'Galvanized 6m–8m pole bolted in deep reinforced concrete']
    ],
    sec2: 'Mount panel/battery heights thoughtfully (`6 m+`) with anti-tamper hex security bolts to deter petty roadside vandalism.',
    takeaways: [
      'Microwave motion dimming extends autonomous solar streetlight runtime across consecutive rainy days.',
      'Verify genuine new LiFePO₄ capacity and galvanized storm-anchored poles when procuring campus lights.'
    ],
    qs: [
      { q: 'How do smart microwave-radar solar streetlights stay brightly lit until 6:30 am even after two cloudy rainy days?', opts: ['Draw secret NEPA grid power', 'Automatically dim to ~30% standby during quiet midnight hours and boost to 100% when movement approaches', 'Turn off at 9 pm', 'Spin faster'], ans: 1, exp: 'Adaptive dimming preserves reserve charge cleanly without compromising pedestrian safety.' },
      { q: 'Why do cheap unverified solar streetlights frequently fail completely within 4 months of installation?', opts: ['Sunlight turns dark', 'They contain undersized recycled batteries incapable of surviving nightly cycles and rainy weather', 'LEDs burn out in 1 week', 'Poles melt'], ans: 1, exp: 'Battery chemistry quality dictates streetlight longevity above everything else.' }
    ]
  },
  {
    w: 3,
    title: 'Solar Cold-Chain Refrigeration for Vaccines & Farm Produce',
    subs: ['WHO PQS Direct-Drive Vaccine Fridges (Ice-Lined)', 'DC Chest Freezers for Fish/Tomato Agro-Hubs', 'Thermal Insulation & Door-Seal Discipline'],
    sum: 'Applying clean solar DC cold storage to save primary-health vaccines and reduce post-harvest crop waste.',
    sec1: 'In rural primary clinics without steady NEPA, **Solar Direct-Drive (SDD) Ice-Lined Vaccine Refrigerators** freeze thermal ice banks during daylight sun—holding strict **`+2°C to +8°C`** continuously for **3–5 cloudy days without ANY chemical battery!** Similarly, **12V/24V DC Chest Freezers** let fishmongers and dairy farmers chill produce right at village markets.',
    tblHeaders: ['Cold-Chain Innovation', 'How It Preserves Cold', 'Impact in Nigeria'],
    tblRows: [
      ['SDD Vaccine Fridge', 'Daytime solar freezes internal phase-change ice liner', 'Keeps polio/measles vaccines potent off-grid without battery upkeep!'],
      ['DC Chest Freezer (Top Lid)', 'Warm air rises; top lid keeps cold air trapped on opening', 'Loses far less cold air than upright front-door fridges'],
      ['Shade + Airflow Clearance', 'Leave 15 cm behind condenser coils away from stove/sun', 'Cuts compressor watt draw by 25% daily!']
    ],
    sec2: 'Notice why **top-opening chest freezers** crush front-opening fridges on solar: heavy cold air sinks inside when opened rather than spilling across the floor!',
    takeaways: [
      'Solar Direct-Drive ice-lined fridges protect critical rural clinic vaccines reliably without battery maintenance.',
      'Top-opening DC chest freezers retain cold air far better than upright front-door cabinets on limited solar budgets.'
    ],
    qs: [
      { q: 'Why are top-opening DC chest freezers strongly preferred over upright front-door freezers on village solar installations?', opts: ['Baskets hold less', 'Cold dense air stays trapped inside the bottom chest when the top lid opens instead of spilling out onto the floor', 'Doors use DC bulbs only', 'They run without copper coils'], ans: 1, exp: 'Retaining cold air slashes compressor re-cooling energy dramatically.' },
      { q: 'How do Solar Direct-Drive (SDD) rural clinic vaccine refrigerators keep medicines cold overnight without external chemical batteries?', opts: ['Dry ice deliveries nightly', 'Daytime solar panels freeze internal insulated phase-change ice banks maintaining +2°C to +8°C overnight', 'NEPA trickle line', 'Ice cubes from market'], ans: 1, exp: 'Thermal ice storage eliminates battery replacement bottlenecks in remote clinics.' }
    ]
  },
  {
    w: 4,
    title: 'Reading & Drawing Clean Single-Line Solar Schematics',
    subs: ['Standard Electrical Symbols (PV, Breaker, MPPT, Battery, Inverter)', 'Tracing Current Paths From Roof to AC DB Board', 'Labelling Conduit Runs for Future Technicians'],
    sum: 'Drawing clear professional Single-Line Diagrams (SLDs) documenting system protection and breaker specs.',
    sec1: 'Professional installations leave a neat laminated **Single-Line Diagram (SLD)** pasted cleanly inside the inverter room! Using standard symbols, any arriving technician reads array string layout (`2S2P`), exact **DC MCB ratings (`63A / 1000V`)**, **SPD earthing**, and **AC changeover breakers** in 10 seconds without cutting open plastic trunking!',
    tblHeaders: ['Schematic Element', 'Shows', 'Why Required'],
    tblRows: [
      ['PV String Label', 'e.g., "4 × 450W in 2S2P (Voc ~82V)"', 'Prevents plugging unsafe >Voc modules carelessly later'],
      ['Breaker & Fuse Ratings', 'Amps + DC/AC Volts explicitly printed', 'Enables exact safe spare replacement years ahead'],
      ['Labelled AC Distribution Board', '"Solar Essential Sockets" vs "Heavy Excluded"', 'Stops unknowing users plugging irons into solar sockets!']
    ],
    sec2: 'Stick clear printed **GREEN ("Solar Backup OK")** vs **RED ("NEPA / Gen Heavy Only")** stickers right above AC wall sockets so family members never trip overload alarms!',
    takeaways: [
      'Single-Line Diagrams document exact string topologies, breaker Amp/Volt ratings, and earthing paths cleanly.',
      'Labelling backup vs heavy-only wall sockets prevents accidental AC overload trips by household members.'
    ],
    qs: [
      { q: 'Why do meticulous Nigerian solar engineers paste a laminated Single-Line Diagram (SLD) and clear "Heavy Appliance Excluded" stickers near distribution boards?', opts: ['Decorates walls', 'Future maintenance teams see exact wiring/breaker ratings immediately and occupants avoid plugging heavy heaters into backup sockets', 'Panels capture extra sun', 'Batteries vent faster'], ans: 1, exp: 'Clear documentation prevents accidental overloads and unsafe servicing errors.' },
      { q: 'What does a solar array schematic notation "2S2P" signify for 4 identical panels?', opts: ['2 panels Series + 2 Series strings joined in Parallel (doubles voltage AND doubles current)', 'All 4 in parallel', 'All 4 in series', '2 panels spare'], ans: 0, exp: '2S multiplies Voc/Vmp by 2; 2P doubles array Isc/Imp.' }
    ]
  },
  {
    w: 5,
    title: 'Series–Parallel Array Strings (2S2P / 3S2P) & Voc Safety',
    subs: ['Calculating Combined String Voc & Imp', 'Checking Cold-Morning Temperature Voc Surge', 'Inline String Fuses & Y-Branch Parallel Combiners'],
    sum: 'Sizing mixed Series–Parallel PV strings mathematically so Voc never fries MPPT inputs while keeping wire sizes slim.',
    sec1: 'Suppose an MPPT controller allows **max `150V` PV input**, and your `450W` panels have **`Voc = 49V`**, **`Imp = 11A`**. Putting **3 panels in Series (`3 × 49V = 147V`)** is DANGEROUS—on a cool 15°C Harmattan morning, silicon Voc jumps ~7% up to **`157V`**, instantly frying the MPPT capacitors! Safe choice: **2S2P (`2 × 49V = 98V`)**!',
    tblHeaders: ['Array Config (4 × 450W, Voc=49V)', 'Nominal Voc (25°C)', 'Safe on 150V Max MPPT?'],
    tblRows: [
      ['4S (4 in Series)', '196 V', 'NO! Instant catastrophic over-voltage blowout!'],
      ['3S (3 in Series)', '147 V (~157V cold)', 'UNSAFE! Exceeds 150V on cool mornings!'],
      ['2S2P (2 Series × 2 Parallel)', '98 V (~105V cold)', 'YES! Plenty of cold-weather margin + 22A MPPT current!']
    ],
    sec2: 'NEVER forget the cold-morning Voc rule: silicon solar voltage **RISES** when air gets cold! Multiply rated Voc by **`1.12`** minimum when checking MPPT ceiling limits.',
    takeaways: [
      'Solar panel Voc rises on cool Harmattan mornings—always retain a minimum 15–20% margin below MPPT max PV voltage.',
      'Series–Parallel (2S2P) arrays balance safe moderate voltage with manageable current and wire gauge.'
    ],
    qs: [
      { q: 'A Charge Controller lists "Max PV Input Voltage = 150V". With panels rated Voc = 48V each (at 25°C), why is wiring 3 panels in Series (144V) risky?', opts: ['Series cuts Watts to zero', 'Panel Voc increases in cool early-morning weather, pushing string voltage dangerously above 150V and frying the MPPT', '3 panels must face East', 'Current exceeds 500A'], ans: 1, exp: 'Negative temperature coefficient makes silicon Voc spike upward in cold morning air.' },
      { q: 'If 4 panels (each Voc = 40V, Imp = 10A) are wired in 2S2P, what approximate Voc and Imp arrive at the combiner?', opts: ['160V / 10A', '80V / 20A', '40V / 40A', '80V / 10A'], ans: 1, exp: '2S doubles voltage (40×2=80V) while 2P doubles current (10×2=20A).' }
    ]
  },
  {
    w: 6,
    title: 'Battery Bank Balancing, Equalizing & Safe Replacement',
    subs: ['Why Adding One Brand-New Battery to Three Old Ones Fails', 'Equalizing Series Voltages Before Commissioning', 'Diagonal Parallel Wiring for Equal Wear'],
    sum: 'Preventing premature battery bank death through pre-install voltage balancing and clean diagonal busbars.',
    sec1: 'Never mix old batteries with brand-new ones, or mix capacities (`100Ah` + `200Ah`) inside one bank! Before wiring two 12V batteries into 24V, charge both individually first so both sit within **0.1V** (`12.7V` & `12.7V`). When wiring parallel banks, connect inverter `+` to Bank 1 and `-` to Bank Last (**Diagonal Wiring**) so every battery shares workload evenly!',
    tblHeaders: ['Bank Mistake', 'Hidden Harm', 'Pro Installer Standard'],
    tblRows: [
      ['Mix Old + New Batteries', 'Old weak unit boils or drags healthy new unit dead!', 'Replace matching age, brand & Ah together'],
      ['Unbalanced Series Start', 'One hits 15.2V boiling while partner sits at 13.4V', 'Charge/balance blocks identically or add active balancer'],
      ['One-Sided Parallel Leads', 'Closest battery works 70% harder & dies twice faster', 'Use Diagonal opposite-corner inverter leads or equal busbars']
    ],
    sec2: 'Diagonal opposite-corner connections keep cable resistance identical across every parallel string!',
    takeaways: [
      'Never mix batteries of different ages, chemistries, or Amp-Hour capacities inside one connected solar bank.',
      'Wire parallel battery banks diagonally (positive at first block, negative at last) or via equal-length busbars so wear stays balanced.'
    ],
    qs: [
      { q: 'Why must a solar technician refuse a client’s request to wire ONE brand-new 200Ah battery in series with an old 3-year-old weak 200Ah battery?', opts: ['Wires won’t bolt neatly', 'The tired old battery bottlenecks discharge capacity and upsets charging voltages, rapidly ruining the expensive new battery too', 'Labels clash', 'Voltage becomes 6V'], ans: 1, exp: 'Mismatched internal resistance causes severe over/under-voltage imbalance in series strings.' },
      { q: 'What simple wiring geometry ensures two or three parallel battery strings share charging and discharging currents equally?', opts: ['Twist red and black together', 'Diagonal connection (inverter + to first battery end, inverter - to opposite last battery end) or equal busbar drops', 'Put all leads on Battery 1 only', 'Skip negative fuse'], ans: 1, exp: 'Symmetric loop resistance balances current sharing across every parallel string.' }
    ]
  },
  {
    w: 7,
    title: 'AC Distribution Board Wiring, Split Loads & Changeovers',
    subs: ['Separating Essential Backup Circuits From Heavy AC/Water Heaters', 'Installing Correct Neutral/Earth Separation', 'Manual Interlock Changeovers & RCBO Shock Protection'],
    sum: 'Separating backup essential sockets cleanly at the household Distribution Board with shock-preventing RCD/RCBOs.',
    sec1: 'Smooth solar homes wire clean **Essential vs Non-Essential AC sub-boards**: **NEPA Grid** runs heavy kitchen heaters, pressing irons, and pumping directly, while **Essential Solar Sub-Board** supplies lighting, sockets, Wi-Fi, laptops, and eco-fridge! Guard human lives with **RCD / ELCB shock-trip breakers (`30 mA`)** detecting tiny ground leaks immediately.',
    tblHeaders: ['AC Safety Device', 'Sensitivity / Role', 'Why Vital'],
    tblRows: [
      ['Essential Sub-DB', 'Dedicated MCBs for lighting, router & fans', 'Heavy wall heaters on Main DB never touch inverter!'],
      ['RCD / RCBO (30 mA)', 'Trips power in < 30 milliseconds on earth leakage', 'Saves human life if a wet appliance casing becomes live'],
      ['Mechanical Interlock', 'Prevents Solar & Bypass closing simultaneously', 'Stops catastrophic back-feed explosions inside inverter']
    ],
    sec2: 'Test the **`TEST` button** on household RCD breakers twice a year—a working trip confirms mechanical life-saving readiness!',
    takeaways: [
      'Split household Distribution Boards cleanly so heavy heat appliances cannot drain or overload essential solar backup circuits.',
      '30 mA RCD/RCBO breakers protect occupants against fatal earth-leakage shocks.'
    ],
    qs: [
      { q: 'What life-saving duty does a 30 mA Residual Current Device (RCD / RCBO) perform on an inverter AC output circuit?', opts: ['Boosts solar sun output', 'Instantly trips power within milliseconds if tiny leakage current flows dangerously through a person or damp fault to earth', 'Replaces batteries', 'Cools panels'], ans: 1, exp: 'RCDs detect subtle live-to-neutral current imbalances indicating shock leakage to earth.' },
      { q: 'Why do solar electricians split essential backup lighting/sockets onto a dedicated sub-board away from AC units and water heaters?', opts: ['Uses fewer screws', 'Prevents accidental heavy heating/cooling loads from tripping or draining the solar backup bank', 'Changes wire colours', 'Bypasses charge controller'], ans: 1, exp: 'Load segregation guarantees long overnight backup on critical circuits.' }
    ]
  },
  {
    w: 8,
    title: 'Hybrid Solar Micro-Grids for Rural Shops & Schools',
    subs: ['Sharing Larger Reliable 3-Phase / Split Mini-Grids', 'Prepaid Smart Metering & Cooperative Upkeep', 'Replacing Noisy Polluting Fuel Generators'],
    sum: 'Exploring how community solar mini-grids power rural clinics, cold rooms, welding hubs, and schools affordably.',
    sec1: 'Across unserved rural Nigerian towns, **Community Solar Mini-Grids** pool oversized rooftops of panels and container **LiFePO₄ banks** to power 100+ barbershops, tailoring workshops, computer centres, and primary schools cleanly with quiet prepaid smart meters—ending constant petrol fumes and generator noise forever!',
    tblHeaders: ['Mini-Grid Feature', 'Community Advantage', 'Technician Opportunity'],
    tblRows: [
      ['Shared Scale Economy', 'Big 48V/High-V inverters run grain mills & salons cleanly', 'Jobs in local site maintenance & meter support'],
      ['Smart Prepaid Meters', 'Fair pay-as-you-go power caps overloading per shop', 'Stops one welder tripping entire village bank'],
      ['Zero Diesel Fumes', 'Quiet clean air for school classrooms & maternity wards', 'Slashes clinic energy bills dramatically over 10 yrs']
    ],
    sec2: 'Notice a thriving career niche: mini-grid operators actively hire trained local technicians for **daily telemetry checks, dusk/dawn cleaning, and meter troubleshooting**!',
    takeaways: [
      'Solar mini-grids deliver productive high-power electricity for rural shops, mills, clinics, and schools without diesel pollution.',
      'Smart prepaid meters enforce fair load caps so individual commercial surges never crash shared community batteries.'
    ],
    qs: [
      { q: 'How do smart prepaid meters on rural solar mini-grids prevent one heavy appliance from blacking out the entire village?', opts: ['They delete panels', 'Enforcing contracted Amp/Watt limits trips only the excessive user’s smart meter cleanly rather than crashing central inverters', 'They run on wood', 'Batteries expand'], ans: 1, exp: 'Per-customer smart limiting stabilizes shared battery voltage for all subscribers.' },
      { q: 'Which community gain occurs immediately when a rural maternity clinic or school switches from petrol generators to a clean solar micro-grid?', opts: ['Double diesel delivery delays', 'Zero noise/toxic exhaust fumes plus reliable quiet 24-hour lighting and cold vaccine storage', 'Higher carbon monoxide risk', 'Frequent spark-plug swaps'], ans: 1, exp: 'Silent clean power supports both classroom concentration and safe medical care.' }
    ]
  },
  {
    w: 9,
    title: 'Monitoring Apps, Energy Audits & Preventive Maintenance Logs',
    subs: ['Reading Wi-Fi/Bluetooth MPPT Logs (Peak W, Daily kWh, Min V)', 'Detecting Hidden Creep Loads Early', 'Quarterly Torque & Thermal Checks'],
    sum: 'Using inverter telemetry logs and thermal/torque checklists to catch loose lugs and failing cells early.',
    sec1: 'Modern MPPTs and smart inverters expose rich logs over Bluetooth/Wi-Fi! Watch two key telemetry numbers weekly: **(1) Minimum overnight battery voltage** (dropping lower every week signals hidden extra load or dying cell), and **(2) Afternoon solar harvest (`kWh`)** (sudden 30% drop on a clear day signals dust crust, new tree shade, or tripped string fuse!).',
    tblHeaders: ['Telemetry Clue', 'What It Signals', 'Action'],
    tblRows: [
      ['Overnight Min V diving lower steadily', 'New heavy load OR weakening battery cell', 'Test individual blocks & audit family sockets'],
      ['Midday PV kWh drops 35% on sunny sky', 'Harmattan dust crust OR tripped parallel string fuse', 'Check combiner fuses & wash panels at dawn'],
      ['Warm lug / burnt plastic smell', 'Loose terminal bolt vibrating loose over time', 'Isolate immediately & re-torque tightly!']
    ],
    sec2: 'Check battery lug tightness gently every 6 months—copper expands/contracts daily with heat cycles and occasionally loosens bolts.',
    takeaways: [
      'Weekly MPPT telemetry trends expose hidden dust drops, tripped PV strings, or weakening batteries before total blackouts hit.',
      'Periodic terminal torque checks catch resistive loose connections before scorched melting occurs.'
    ],
    qs: [
      { q: 'During sunny February weather, a 3 kW solar array suddenly logs 35% less midday kWh harvest than two weeks earlier. What two checks should come first?', opts: ['Swap inverter motherboard', 'Inspect panels for heavy Harmattan dust buildup and check whether one parallel string fuse tripped', 'Drain battery acid', 'Change AC voltage to 110V'], ans: 1, exp: 'Dust accumulation or a single open parallel PV string accounts cleanly for steady sunny-sky percentage drops.' },
      { q: 'Why do preventive maintenance schedules check battery and breaker lug tightness every 6 months?', opts: ['Copper dissolves overnight', 'Daily thermal expansion–contraction cycles gradually loosen bolted lugs, risking resistance hot spots', 'Fans push bolts loose', 'Electricity repels brass'], ans: 1, exp: 'Re-torquing terminals keeps contact resistance safely near zero.' }
    ]
  },
  {
    w: 10,
    title: 'Safe Solar Battery Recycling & E-Waste Stewardship',
    subs: ['Why Broken Lead-Acid Batteries Must Never Be Dumped in Drains', 'Lead Recycling & Lithium Second-Life Safety', 'Certified Disposal Centres'],
    sum: 'Handling end-of-life lead-acid and lithium solar batteries safely to protect Nigerian soil and water.',
    sec1: 'After 3–8 years of clean service, solar batteries retire! **Lead-acid batteries contain toxic lead heavy metal and sulphuric acid**—never smash casings open in backyards or dump them in ditches where children play and rainwater carries lead into drinking wells! Always return spent batteries through **certified metal recyclers or battery vendors** (often earning trade-in cash credit!).',
    tblHeaders: ['End-of-Life Cell', 'Environmental Hazard If Dumped', 'Clean Trade-In Practice'],
    tblRows: [
      ['Lead-Acid Tubular', 'Brain/kidney-toxic lead & soil-burning acid', 'Return sealed upright to licensed smelter/vendor credit'],
      ['Swollen LiFePO₄ / Li-ion', 'Thermal runaway fire if punctured or burned', 'Tape terminals cleanly; route to certified e-waste handler'],
      ['Old Cracked Panels', 'Recyclable glass & aluminium frames', 'Repurpose low-watt panels for trickle fans or certified glass recycling']
    ],
    sec2: 'Notice most reputable Nigerian battery dealers pay real scrap **trade-in rebates** on intact heavy dead tubular batteries—safe AND profitable!',
    takeaways: [
      'Return spent lead-acid batteries intact and upright to certified dealers/recyclers—never dump or crack casings near soil or water.',
      'Tape terminals on retired lithium packs cleanly to prevent external shorts during transport.'
    ],
    qs: [
      { q: 'Why must technicians NEVER crack open old spent lead-acid solar batteries on bare neighborhood ground to empty acid?', opts: ['Plastic melts slowly', 'Sulphuric acid and toxic lead sludge permanently poison village soil and groundwater wells, risking severe childhood lead poisoning', 'Batteries explode instantly cold', 'Grass grows twice faster'], ans: 1, exp: 'Responsible sealed return enables safe closed-loop industrial lead recycling.' },
      { q: 'What simple precaution before transporting a retired lithium solar pack prevents dangerous external short-circuit fires?', opts: ['Soak pack in water', 'Insulate/tape exposed terminals cleanly and avoid crushing or puncturing cells', 'Leave metal pliers atop terminals', 'Crack casing open'], ans: 1, exp: 'Covering terminals blocks accidental conductive bridging during transit.' }
    ]
  },
  {
    w: 11,
    title: 'BECE Solar PV Trade Exam Clinic & Calculation Drills',
    subs: ['Rapid Review: Wh, Ah, DoD, kVA->kW, 2S2P Voc & Drop', 'Distinguishing DC MCBs, SPDs, MPPT vs PWM', 'Hands-On Diagram & Fault Question Practice'],
    sum: 'Focused JSS 3 BECE exam sprint reviewing all solar sizing math, safety codes, and fault scenarios.',
    sec1: 'Master five signature JSS 3 calculation anchors for BECE distinction: **(1)** `Wh = W × h`; **(2)** `Ah = Wh ÷ (V × DoD)`; **(3)** `kW = kVA × 0.8`; **(4)** `Series adds V, Parallel adds I`; **(5)** Keep `Voc × 1.15 < MPPT max V`! Read units carefully—mixing `kW` vs `W` (`1 kW = 1,000 W`) or forgetting `DoD` causes classic slips.',
    tblHeaders: ['Exam Formula', 'Watch This Trap', 'Worked Anchor'],
    tblRows: [
      ['Load Energy', 'Convert kW -> Watts (× 1,000)', '0.5 kW × 4 h = 500 × 4 = 2,000 Wh'],
      ['Battery Ah (50% DoD)', 'Don’t forget dividing by 0.5!', '2,000 Wh ÷ (24V × 0.5) = 167 Ah'],
      ['String Voc', 'Multiply Voc by ~1.15 for cold dawn margin', '3 × 45V = 135V -> risky on 145V max MPPT!']
    ],
    sec2: 'Show clear labeled working lines (`Wh = ...`, `Ah = ...`) on practical design sheets so examiners award method marks generously!',
    takeaways: [
      'Always convert kW to Watts (× 1,000) and apply safe Depth of Discharge (DoD) factors in battery sizing.',
      'Check Series vs Parallel voltage/current rules plus cold-morning Voc safety margins cleanly.'
    ],
    qs: [
      { q: 'A clinic’s 24V off-grid battery bank must deliver 2,400 Wh nightly using tubular batteries limited strictly to 50% DoD. What minimum 24V Ah rating is required?', opts: ['50 Ah', '100 Ah', '200 Ah (4,800 Wh ÷ 24V)', '400 Ah'], ans: 2, exp: 'Gross storage = 2,400 ÷ 0.50 = 4,800 Wh -> 4,800 ÷ 24V = 200 Ah.' },
      { q: 'Which three components MUST carry explicit DC—not merely AC—ratings inside a 90V solar array combiner box?', opts: ['Wall paint, chairs, bulbs', 'PV String Fuses, DC MCB Isolator, and DC Surge Protection Device (SPD)', 'Household kettle sockets', 'Wooden screws'], ans: 1, exp: 'All high-voltage DC switching and surge parts must handle sustained DC arcs safely.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 3 Solar PV Graduation: Ready for SS 1 Engineering',
    subs: ['Showcasing Complete Home Solar Sizing Blueprint', 'Transitioning to SS 1 PV Sizing, Irradiance & NEC Standards', 'Ethical Craftsmanship Commitment'],
    sum: 'Closing Junior Secondary Solar PV Installation & Maintenance ready for national BECE and SS 1 power design.',
    sec1: 'Across JSS 1–3, you grew from spotting a basic solar cell to auditing whole households, calculating **2S2P array Voc limits**, wiring **MPPT/Pure-Sine/DC-MCB/SPD earthing**, deploying **solar borehole & vaccine cold hubs**, and logging preventive diagnostics! Step boldly into **SS 1** ready for deeper solar-angle geometry, commercial load profiling, and certified installation crafts.',
    tblHeaders: ['JSS Achievement', 'Mastered Skill', 'SS 1 Next Horizon'],
    tblRows: [
      ['Sizing & Math', 'Wh, Ah (DoD), kVA×0.8, 2S2P Voc', 'Irradiance curves, peak-sun-hour tables & ROI'],
      ['Protection & AC', 'DC MCBs, Type-2 SPD, Earth rod, RCD 30mA', 'Commercial 3-phase hybrid & lithium BMS buses'],
      ['Service Ethic', 'Honest BOMs, SLD labels & safe battery recycling', 'Certified NAPTIN / COREN apprentice standards']
    ],
    sec2: 'Nigeria’s clean-energy future relies on honest, safety-first technicians who never cut protection corners!',
    takeaways: [
      'True solar craftsmanship unites exact electrical calculations, uncompromised DC/earth safety, and transparent client guidance.',
      'Strong JSS Solar PV foundations launch smoothly into SS 1 irradiance modeling and commercial hybrid engineering.'
    ],
    qs: [
      { q: 'Which summary captures the non-negotiable standards of an ethical graduating JSS 3 solar apprentice?', opts: ['Skip SPDs, promise irons on 1kVA, dump dead batteries in gutters', 'Calculate loads + DoD honestly, protect every DC/AC path cleanly with earthing/RCDs, document SLDs, and recycle spent cells safely', 'Guess Voc blindly', 'Mix old and new batteries freely'], ans: 1, exp: 'Technical accuracy, protective safety, clear documentation, and environmental care define true solar professionals.' },
      { q: 'As solar graduates prepare for BECE and SS 1, why does combining practical Solar PV skill with Digital Technologies open exciting Nigerian opportunities?', opts: ['Panels read HTML directly', 'Smart monitoring telemetry, load calculators, and rural mini-grid IoT meters combine clean energy with software intelligence', 'CSS cools inverters', 'SQL replaces copper'], ans: 1, exp: 'Modern clean energy increasingly integrates digital monitoring and smart metering.' }
    ]
  }
];

export const TRADE_SOLAR_JSS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('solar', 'Solar PV Installation and Maintenance', 'JSS 1', '2nd Term', JSS1_T2),
  ...buildTermTopics('solar', 'Solar PV Installation and Maintenance', 'JSS 2', '2nd Term', JSS2_T2),
  ...buildTermTopics('solar', 'Solar PV Installation and Maintenance', 'JSS 3', '2nd Term', JSS3_T2)
];
