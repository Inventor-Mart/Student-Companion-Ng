import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const SS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'System Sizing, Wire Gauge Selection & Surge Protection',
    subs: ['Total Watt-Hours, PSH & Inverter kVA Rating', 'Battery Ah Capacity & Depth of Discharge (DoD)', 'DC Breakers, Earthing & Lightning Surge Arrestors'],
    sum: 'Senior secondary solar engineering calculations, conductor sizing, DC protection, and surge suppression.',
    sec1: 'In Senior Secondary **Solar PV**, we engineer installations quantitatively using **Peak Sun Hours (PSH)**—Nigeria averages **4.5–6.0 PSH/day** (higher in Sokoto/Maiduguri, slightly lower in cloudy coastal Port Harcourt/Calabar). Never exceed **50% DoD** on tubular lead-acid banks; **LiFePO₄** cleanly handles **80–90% DoD**.',
    tblHeaders: ['Nigerian Zone', 'Avg Peak Sun Hours (PSH)', 'Design Efficiency Factor'],
    tblRows: [
      ['Coastal / South-South', '~4.2 – 4.8 PSH/day', 'Use 0.70–0.75 derating for rainy months'],
      ['Middle Belt / South-West', '~4.8 – 5.4 PSH/day', 'Size generous PV array for July/Aug clouds'],
      ['Far North (Sahel/Sudan)', '~5.5 – 6.2 PSH/day', 'Guard against 42°C ambient battery heat & Harmattan dust!']
    ],
    sec2: 'Calculate required Array Watts: **`Array Wp = Daily Wh ÷ (PSH × 0.72)`**, then pair with **DC breakers (`DC 500V/1000V`)** and **Type-2 SPDs** tied to copper earth!',
    diagram: 'solar-pv-offgrid-wiring',
    takeaways: [
      'Size PV arrays against local Nigerian Peak Sun Hours (PSH) divided by realistic ~0.72–0.75 system efficiency.',
      'Respect chemistry Depth of Discharge limits (50% lead-acid vs 80–90% LiFePO₄) and mandatory DC protection.'
    ],
    qs: [
      { q: 'In a southern Nigerian town averaging 4.5 Peak Sun Hours (PSH) and 0.72 overall efficiency, what minimum PV array wattage covers a 3,240 Wh daily load?', opts: ['500 Wp', '1,000 Wp (3,240 ÷ [4.5 × 0.72])', '3,240 Wp', '200 Wp'], ans: 1, exp: '4.5 × 0.72 = 3.24 effective hours; 3,240 Wh ÷ 3.24 = 1,000 Wp.' },
      { q: 'Why do high-ambient-temperature northern installations need shaded ventilated battery rooms despite abundant sunshine?', opts: ['Cool rooms make panels brighter', 'Chronic heat >35°C accelerates battery grid corrosion and halves lead-acid cycle life', 'Spiders dislike shade', 'DC currents reverse'], ans: 1, exp: 'Keeping battery cells cool (~20–28°C) preserves rated cycle longevity dramatically.' }
    ]
  },
  {
    w: 2,
    title: 'Solar Irradiance Physics, I-V Curves & Temperature Coefficient',
    subs: ['Irradiance (W/m²) vs Insolation (kWh/m²/day)', 'Reading Panel I-V & Power-Point Curves', 'Why Heat Drops Vmp While Cold Raises Voc'],
    sum: 'Interpreting solar module I-V curves and temperature coefficients mathematically for accurate string design.',
    sec1: 'Understand how **Irradiance (`W/m²`)** (instantaneous sunlight intensity) differs from **Insolation (`kWh/m²/day`)** (daily total harvest)! Inspecting a module’s **I-V Curve** shows `I` nearly flat until the knee (**MPP — Maximum Power Point** `Vmp, Imp`), then plunging steeply toward `Voc`. Crucially, silicon **Voltage drops ~0.3%/°C** as rooftops bake at **65°C**!',
    tblHeaders: ['Parameter', 'Effect When Sunlight Drops 50%', 'Effect When Cell Temperature Jumps +35°C'],
    tblRows: [
      ['Current (Imp / Isc)', 'Halves proportionally (~50%)', 'Increases very slightly (< +2%)'],
      ['Voltage (Vmp / Voc)', 'Drops slightly (~5%)', 'Drops noticeably (~10–13% loss in power!)'],
      ['MPPT Advantage', 'Tracks shifted MPP knee continuously', 'Recovers optimum V × I even as roof heats up!']
    ],
    sec2: 'Compute hot afternoon Vmp losses upfront so your array Vmp never sags below the MPPT startup tracking window on blazing rooftops!',
    takeaways: [
      'Cell heat lowers solar panel Vmp and power output noticeably; leave rooftop airflow clearance under panels.',
      'Solar current varies almost linearly with irradiance (W/m²), whereas voltage shifts predominantly with cell temperature.'
    ],
    qs: [
      { q: 'On a clear cloudless afternoon when rooftop solar cells heat from 25°C (STC) up to 60°C, what happens to panel Voltage and total Power?', opts: ['Voltage doubles cleanly', 'Voltage (Voc/Vmp) drops noticeably (~10–12%), reducing net Watt output below STC rating', 'Current halves instantly', 'Watts triple'], ans: 1, exp: 'Semiconductor bandgap shifts under heat create negative voltage/power temperature coefficients.' },
      { q: 'What is the physical distinction between Solar Irradiance (W/m²) and Daily Solar Insolation (kWh/m²/day)?', opts: ['Identical metrics', 'Irradiance is instantaneous power density at one moment, whereas Insolation integrates total daily solar energy per m²', 'Insolation measures wind speed', 'Irradiance is AC'], ans: 1, exp: 'Integrating W/m² over daytime hours yields daily kWh/m² (Peak Sun Hours).' }
    ]
  },
  {
    w: 3,
    title: 'Precision Cable Sizing: Ampacity & Voltage-Drop Equations',
    subs: ['Using ρ (Copper Resistivity) in Vdrop = 2 × I × L × ρ / A', 'Allowable Drop (< 2% Battery, < 3% PV)', 'Derating Cables Inside Hot Plastic Trunking'],
    sum: 'Computing exact DC cable cross-sections (mm²) using round-trip copper resistance and thermal derating.',
    sec1: 'Guessing wire thickness causes fires or premature shutdowns! Use the round-trip copper DC voltage-drop equation (`2` accounts for **BOTH positive & negative leads**): **`Vdrop = (2 × I × L × 0.0175) ÷ A`**, or rearrange for minimum **`A (mm²) = (2 × I × L × 0.0175) ÷ (V_sys × 0.02)`** for strict **2% drop**!',
    tblHeaders: ['Worked Example (24V, 40A, 10m one-way)', 'Calculation', 'Result / Wire Pick'],
    tblRows: [
      ['Target 2% Max Vdrop', '24V × 0.02', '0.48 V maximum allowable drop'],
      ['Required Min Area (A)', '(2 × 40A × 10m × 0.0175) ÷ 0.48V', '29.2 mm² -> Pick 35 mm² copper!'],
      ['Compare If 6 mm² Used!', '(2 × 40 × 10 × 0.0175) ÷ 6', '2.33 V drop (almost 10% lost as heat!!)']
    ],
    sec2: 'NEVER forget the **`× 2`** in DC drop math—current flows out through Red (`+`) AND back through Black (`-`), covering twice the one-way distance!',
    takeaways: [
      'Always multiply one-way cable length by 2 in DC voltage-drop equations to cover both positive and return conductors.',
      'Re-check both Ampacity (safe heat limit) and <2–3% Voltage Drop before specifying DC wire gauges.'
    ],
    qs: [
      { q: 'Why does the DC cable voltage-drop equation Vdrop = (2 × I × L × ρ) ÷ A include the factor "2" ahead of one-way distance L?', opts: ['Panels have two sides', 'Current travels outward along the positive conductor AND returns along the negative conductor (2 × L total path)', 'Copper conducts twice slow', 'Inverters double frequency'], ans: 1, exp: 'Round-trip loop resistance encompasses both supply and return legs.' },
      { q: 'What happens to resistive DC voltage drop if you keep current and distance identical while doubling cable cross-section A (e.g., 16 mm² -> 35 mm²)?', opts: ['Voltage drop doubles', 'Voltage drop is cut roughly in half, saving energy and cutting heat', 'Current drops to zero', 'Breaker trips'], ans: 1, exp: 'Resistance is inversely proportional to cross-sectional area (R ∝ 1/A).' }
    ]
  },
  {
    w: 4,
    title: 'Combiner Boxes, String Blocking Diodes & Bypass Diodes',
    subs: ['Bypass Diodes Inside Junction Boxes Preventing Hot-Spot Fires', 'Parallel String Fuses vs Blocking Diodes', 'IP65 Weatherproof Outdoor Enclosures'],
    sum: 'Understanding internal bypass diodes versus combiner string fuses on multi-string rooftop arrays.',
    sec1: 'Inside every large solar panel’s rear junction box sit **2 or 3 Bypass Diodes** letting current detour smoothly around a shaded or bird-soiled section so shaded cells don’t cook into **burn hot spots**! Meanwhile, when wiring **3 or more parallel PV strings** (`2S3P`), install **individual string fuses (`15A–20A gPV`)** in a weatherproof **IP65 Combiner Box** so a faulted string cannot suck combined back-feed fire current from healthy strings!',
    tblHeaders: ['Component', 'Location', 'Protects Against'],
    tblRows: [
      ['Bypass Diodes', 'Inside panel rear junction box', 'Prevents localized leaf-shade "hot spot" cell burns'],
      ['gPV String Fuses (15A–20A)', 'Combiner box on >= 3 parallel strings', 'Stops 2+ healthy strings feeding fault fire into 1 shorted string'],
      ['IP65 UV Enclosure', 'Shaded wall near roof entry', 'Blocks driving Nigerian monsoon rain & fine Harmattan dust']
    ],
    sec2: 'Notice **2 parallel strings (`2P`)** cannot exceed single-string short-circuit rating in fault back-feed, whereas **3+ parallel strings (`3P+`)** MANDATE per-string fuses!',
    takeaways: [
      'Internal bypass diodes route current around shaded panel substrings to prevent destructive thermal hot spots.',
      'Arrays with 3 or more parallel PV strings require individual gPV string fuses inside IP65 combiner boxes.'
    ],
    qs: [
      { q: 'What specific protection do factory-installed Bypass Diodes inside a solar panel’s rear junction box provide?', opts: ['Convert DC into 230V AC', 'Route current smoothly around a shaded or damaged cell group to prevent destructive hot-spot overheating', 'Charge batteries overnight', 'Block lightning strikes alone'], ans: 1, exp: 'Bypass diodes divert current past high-resistance shaded substrings cleanly.' },
      { q: 'Why are per-string gPV fuses mandatory when combining 3 or more parallel PV strings inside a rooftop combiner box?', opts: ['Panels spin faster', 'If one string shorts, two or more parallel neighbour strings could back-feed dangerous combined fault current into it', 'Fuses boost Voc', 'Reduces dust accumulation'], ans: 1, exp: 'Multi-string back-feed currents can exceed conductor ampacity and ignite roof fires.' }
    ]
  },
  {
    w: 5,
    title: 'Battery Charging Stages: Bulk, Absorption, Float & Equalization',
    subs: ['Three-Stage MPPT Smart Charging Curve', 'Why Absorption Timing Prevents Lead-Acid Sulphation', 'Lithium CC–CV Charging Without Equalization!'],
    sum: 'Configuring MPPT Bulk, Absorption, and Float voltages accurately for Tubular vs LiFePO₄ chemistries.',
    sec1: 'Smart chargers never slam raw steady volts endlessly—they step cleanly through **3 stages**: **(1) Bulk** pumps full available solar Amps until ~80% SoC; **(2) Absorption** holds steady peak voltage (`~14.4V–14.8V` on 12V lead-acid) while current tapers down to desulphate plates cleanly; **(3) Float** (`~13.5V`) holds full silently without boiling water! **CRITICAL:** **Disable Lead-Acid "Equalization" (15.5V+!) on LiFePO₄ and Gel/AGM batteries!**',
    tblHeaders: ['Stage', '12V Tubular Lead-Acid Typical V', '12.8V (4S) LiFePO₄ Typical V'],
    tblRows: [
      ['Bulk / Absorb', '14.4V – 14.8V (with 2-hr absorb hold)', '14.2V – 14.6V (fast CC/CV; minimal absorb)'],
      ['Float Voltage', '13.5V – 13.7V', '13.4V – 13.6V (or stop/standby)'],
      ['Equalization (~15.5V)', 'Monthly brief controlled boil (Flooded ONLY)', 'STRICTLY OFF! Destroys Gel & trips Lithium BMS!']
    ],
    sec2: 'Default factory inverter profiles often guess wrong—ALWAYS program exact battery-datasheet Absorb/Float numbers cleanly during commissioning!',
    takeaways: [
      'Smart charging transitions cleanly through Bulk (max current), Absorption (constant top voltage), and Float (gentle maintenance).',
      'Never run high-voltage Lead-Acid Equalization cycles on sealed Gel/AGM or LiFePO₄ batteries.'
    ],
    qs: [
      { q: 'What damaging mistake occurs if an installer enables a 15.6V weekly "Lead-Acid Equalization" cycle on a sealed Gel or 12.8V LiFePO₄ battery bank?', opts: ['Capacity triples permanently', 'High equalization voltage dries out sealed Gel cells permanently or triggers instant LiFePO₄ BMS over-voltage protection shutdowns', 'Cables thicken', 'Solar watts double'], ans: 1, exp: 'Only vented flooded lead-acid plates safely accept controlled periodic equalization.' },
      { q: 'During which smart-charging stage does the MPPT controller hold steady peak voltage (e.g., 14.6V/29.2V/58.4V) while charging Amps gradually taper down to pack the final ~20% capacity cleanly?', opts: ['Night standby', 'Absorption stage', 'Dead short test', 'Float only'], ans: 1, exp: 'Constant-voltage Absorption finishes full state-of-charge gently without boiling plates.' }
    ]
  },
  {
    w: 6,
    title: 'Mounting Structures: Roof Trusses, Ballast & Corrosion Defense',
    subs: ['Anodized Aluminium vs Galvanized Steel Corrosion', 'Galvanic Corrosion Prevention (Isolating Dissimilar Metals)', 'Anchor Lag Bolts Into Structural Rafters—Not Thin Sheet Alone!'],
    sum: 'Engineering wind-safe roof mounts anchored cleanly to rafters using corrosion-resistant stainless hardware.',
    sec1: 'Strong Harmattan and tropical squall winds rip poorly bolted solar arrays straight off roofs! Drive roof **L-feet / hanger bolts strictly into solid timber/steel rafters**—NEVER screw merely into thin 0.45mm zinc roofing sheets! Use **EPDM rubber washers** against leaks, and **Stainless Steel A2/304 bolts** on **Anodized Aluminium rails** to stop rusty galvanic rot.',
    tblHeaders: ['Mechanical Risk', 'Improper Shortcut', 'Engineered Fix'],
    tblRows: [
      ['Wind Lift Blow-Off', 'Self-tapping short screws in thin sheet alone', 'Long hanger bolts seated firmly into structural rafters!'],
      ['Roof Rain Leaks', 'Bare metal bolts piercing ridge valleys', 'Bolt at crest ridge with compressed EPDM neoprene seals'],
      ['Galvanic Rust', 'Plain iron washers touching wet aluminium', '304 Stainless steel fasteners + dielectric nylon/EPDM pads']
    ],
    sec2: 'Leave at least **10–15 cm air gap** under tilted panels so rising cool breezes wash excess heat away from panel backsides.',
    takeaways: [
      'Anchor solar mounting feet directly into load-bearing structural roof rafters with EPDM leak seals—never solely into thin roofing sheets.',
      'Use compatible stainless steel hardware on anodized aluminium rails to prevent coastal galvanic corrosion.'
    ],
    qs: [
      { q: 'Why must rooftop L-feet or hanger bolts penetrate solidly into underlying wooden/steel roof trusses rather than gripping thin corrugated roofing sheets alone?', opts: ['Sheets look shiny', 'Storm wind uplift rips thin sheets off easily unless arrays lock structurally into main roof rafters', 'Solar cells weigh zero', 'Bolts conduct less'], ans: 1, exp: 'Structural truss anchoring resists severe seasonal uplift and suction forces.' },
      { q: 'Why do quality solar fasteners pair A2/304 Stainless Steel bolts with EPDM rubber washers on pierced corrugated roofs?', opts: ['Rubber boosts DC voltage', 'Resists coastal rust and compresses watertight around roof crest holes to prevent monsoon leaks', 'Eliminates panel cleaning', 'Blocks sun'], ans: 1, exp: 'Stainless durability and EPDM sealing guarantee leak-free multi-decade mounting.' }
    ]
  },
  {
    w: 7,
    title: 'Inverter Efficiency Curves, No-Load Idle Drain & Sleep Modes',
    subs: ['Why Big 5 kVA Inverters Waste Power Running One 15W Bulb', 'Measuring Standby Self-Consumption (35–80W)', 'Right-Sizing Dual Inverter or DC-Direct Night Circuits'],
    sum: 'Accounting for inverter no-load idle drain and conversion efficiency in 24-hour energy budgets.',
    sec1: 'Did you know a big **5 kVA inverter** switched ON overnight to power JUST one 15W porch bulb quietly burns **50W–75W just keeping its own internal fan and transformer alive**?! Over 12 overnight hours, `65W × 12h = 780 Wh` vanishes silently in idle overhead! Size inverters snugly to real peak loads, or keep overnight security lamps on **direct DC lines**.',
    tblHeaders: ['System Metric', 'Typical Range', 'Sizing Impact'],
    tblRows: [
      ['Peak Conversion Efficiency', '90% – 96% (Transformerless vs LF)', 'Account for ~10% DC-to-AC heat loss in load sheet'],
      ['Idle / Standby Drain', '15W (1kVA) up to 75W+ (5kVA)', 'Can drain half a small battery overnight with zero load!'],
      ['Right-Sizing', 'Pick needed kVA—never blindly huge!', 'Keep small night loads on controller DC port if idle huge']
    ],
    sec2: 'Add **`24 hrs × Idle Watts`** right onto every off-grid daily Watt-Hour budget—omitting idle draw is the #1 reason beginner off-grid designs run short!',
    takeaways: [
      'Include continuous inverter no-load standby consumption (often 30–75W × 24h) inside every off-grid energy budget.',
      'Avoid absurdly oversizing inverter kVA solely for tiny nightly loads.'
    ],
    qs: [
      { q: 'A 5 kVA inverter draws 60W continuous idle power just staying switched ON. How much battery energy vanishes daily solely to idle standby over 24 hours?', opts: ['60 Wh', '720 Wh', '1,440 Wh (60W × 24h)', '5,000 Wh'], ans: 2, exp: '60W × 24 hours = 1.44 kWh consumed internally before powering a single bulb!' },
      { q: 'Why do experienced off-grid engineers omit oversizing a huge 10 kVA inverter on a tiny cabin running only lights and a fridge?', opts: ['10 kVA forbids LEDs', 'Heavy transformer idle self-consumption drains modest solar batteries dry even with tiny loads connected', 'Small wires burn instantly', 'Solar Voc drops'], ans: 1, exp: 'Matching inverter capacity closely to peak load maximizes net usable battery efficiency.' }
    ]
  },
  {
    w: 8,
    title: 'Solar Generator–Grid Tri-Hybrid Coordination',
    subs: ['Connecting Petrol/Diesel Backup Generators Cleanly to Hybrid Inverters', 'Matching Frequency Tolerance & AVR Cleanliness', 'Automatic Generator Start (AGS) Dry Contacts'],
    sum: 'Integrating dirty backup generators safely with hybrid inverters without blowing sensitive rectifier boards.',
    sec1: 'During prolonged 5-day July rainstorms when NEPA vanishes, shops occasionally charge solar batteries via backup **generators**! Wait—cheap roaring portable generators often spit wild voltage spikes (`160V–275V` / `54Hz`) that fry delicate transformerless hybrid inverter inputs! Always ensure a healthy generator **AVR**, size generator **≥ 2× inverter charge load**, and set inverter charging Amps calmly!',
    tblHeaders: ['Gen-to-Inverter Rule', 'Reason', 'Safe Config'],
    tblRows: [
      ['Gen Rated ≥ 2× Charge Load', 'Inverter charger draws messy harmonic current', 'Limit AC Charge Amps to 20–30A on a 5 kVA gen'],
      ['Check Generator AVR & Hz', 'Wild 44Hz/58Hz trips inverter sync alarms', 'Service gen carburettor & AVR cleanly before connecting'],
      ['Dedicated Fuel vs Hybrid Cost', 'Run gen cleanly 3–4 hrs midday at peak load only', 'Bulk-charge batteries smartly instead of 18-hr fuel burn!']
    ],
    sec2: 'Using a generator just **2.5 hours at full efficient bulk charge** saves 70% petrol compared to idling a tiny noisy unit lightly all night long!',
    takeaways: [
      'Size backup charging generators generously and limit inverter AC charge Amps so harmonics and voltage sag never trip or blow boards.',
      'Short efficient bulk-charge cycles slash generator fuel burn compared to light overnight idling.'
    ],
    qs: [
      { q: 'Why should an installer limit AC charging current (e.g., 20A) when feeding a small 3.5 kVA petrol generator into a 5 kVA hybrid inverter?', opts: ['Cables turn warm orange', 'Unthrottled inverter battery charging plus house loads easily overload and stall small portable generators or spike unstable AVR voltage', 'Panels stop reading sunlight', 'Diesel vanishes'], ans: 1, exp: 'Capping AC charger draw stabilizes generator frequency and protects input rectifiers.' },
      { q: 'Why does running a fuel generator for 3 efficient bulk-charge hours outperform running it 14 hours straight to power three night LED bulbs?', opts: ['Lights burn brighter', 'Engines burn excess wasted fuel running lightly all night; batteries store high-efficiency bulk bursts silently overnight', 'Fuel cools off', 'Inverters sleep forever'], ans: 1, exp: 'Bulk-charging once into batteries keeps engines near efficient loads and saves huge fuel cash.' }
    ]
  },
  {
    w: 9,
    title: 'Introduction to Commercial Grid-Tie & Zero-Export Systems',
    subs: ['How Daytime Commercial Grid-Tie Cuts Factory Diesel Bills', 'CT Clamp Zero-Export Limiters for Nigerian Prepaid Meters', 'Grid-Tie Shutdown Without Batteries vs Hybrid'],
    sum: 'Exploring battery-less commercial daytime Solar Grid-Tie and CT-clamp Zero-Export limits for factories and schools.',
    sec1: 'Factories, bakeries, and schools operating mainly **8 am–4 pm** spend huge sums on daytime diesel! **Commercial Grid-Tie Solar** feeds solar AC synchronously straight into building machines **with ZERO costly batteries**, using a **CT Clamp Sensor** at the main NEPA meter to enforce **Zero-Export** (so Nigerian non-net-metered prepaid meters don’t bill you for exported Watts!).',
    tblHeaders: ['System Style', 'Needs Batteries?', 'Best Ideal Fit'],
    tblRows: [
      ['Pure Grid-Tie + CT Zero Export', 'NO (Shuts off if NEPA/Gen stops)', 'Daytime schools, factories & offices with steady NEPA/Gen sync'],
      ['Hybrid + CT Clamp', 'YES (Seamless outage backup!)', '24/7 hospitals, banks & modern Nigerian homes'],
      ['CT Clamp Arrow Direction', 'Point strictly toward Load / Grid per manual!', 'Reversed CT misreads export and throttles solar to 0W!']
    ],
    sec2: 'Check the **physical arrow etched on the CT sensor clamp** carefully during install—putting a CT on backwards reverses power readings!',
    takeaways: [
      'Zero-export CT clamps throttle daytime grid-tie solar cleanly to match building consumption without feeding uncredited watts onto prepaid utility meters.',
      'Pure battery-less grid-tie inverters rely on an active grid/generator reference wave and drop offline during outages unless paired with hybrid batteries.'
    ],
    qs: [
      { q: 'Why do commercial daytime solar installations on Nigerian buildings fitted with standard prepaid meters include a Zero-Export CT Clamp sensor?', opts: ['Increases cable length', 'Stops surplus solar AC flowing backward onto the utility meter where non-bidirectional meters might count export as billed consumption', 'Charges AA cells', 'Replaces DC breakers'], ans: 1, exp: 'Zero-export throttling matches solar output strictly to live building load.' },
      { q: 'What happens to a standard battery-less Grid-Tie inverter the instant NEPA power blacks out at 1:00 pm?', opts: ['Runs fridge overnight', 'Anti-islanding safety shuts the grid-tie inverter off immediately until grid/gen reference returns', 'Doubles wattage', 'Turns AC into DC'], ans: 1, exp: 'Battery-less grid-tie units cannot form an independent island grid safely.' }
    ]
  },
  {
    w: 10,
    title: 'Hands-On Commissioning Tests & Handover Protocol',
    subs: ['Step-by-Step Pre-Power Polarity & Continuity Checks', 'Measuring Open-Circuit Array Voc Before Closing MCB', 'Testing Outage Transfer Speed & Client Walkthrough'],
    sum: 'Executing disciplined safe commissioning sequences before flipping main breakers ON for clients.',
    sec1: 'Never flip every breaker simultaneously hoping nothing smokes! Follow a **6-Step Safe Commissioning Protocol**: **(1)** Tug-check every bolt & lug; **(2)** Verify polarity (`+` vs `-`) at battery & PV leads by multimeter BEFORE closing MCBs; **(3)** Confirm `Voc` within limit; **(4)** Close Battery Breaker FIRST -> verify inverter screen boots cleanly; **(5)** Close PV MCB; **(6)** Switch off NEPA input to test crisp `< 10ms` UPS seamless transfer!',
    tblHeaders: ['Commissioning Step', 'Measurement Taken', 'Pass Criterion'],
    tblRows: [
      ['1. Dead Continuity & Polarity', 'Multimeter DC V on open leads', 'Correct sign (+) matching terminals; zero dead shorts'],
      ['2. Battery First Power-Up', 'Battery Breaker ON -> Inverter screen', 'Matches configured 24V/48V smoothly'],
      ['3. Live Outage Cut Test', 'Drop NEPA breaker while laptop/PC ON', 'PC stays seamlessly lit without rebooting!']
    ],
    sec2: 'Measure and record **Array Voc, Initial Charge Amps, and Full Load Test Watts** cleanly on a signed **Handover Sheet**!',
    takeaways: [
      'Always verify polarity and safe Voc by multimeter before closing DC battery or PV breakers.',
      'Testing simulated grid loss confirms UPS transfer time protects computers cleanly without unexpected reboots.'
    ],
    qs: [
      { q: 'Why should an installer measure DC polarity and Voc at open breaker terminals with a multimeter BEFORE flipping the PV and Battery breakers ON?', opts: ['Warms meter batteries', 'Catches accidental reversed red/black cables or over-voltage strings before irreversible smoky inverter board damage occurs', 'Makes screens blue', 'Slows sun speed'], ans: 1, exp: 'Two-second meter verification prevents costly reverse-polarity blowouts.' },
      { q: 'In Step 4 of safe solar commissioning, which main breaker closes FIRST to wake the MPPT/hybrid inverter control logic cleanly?', opts: ['AC Grid input', 'Main Battery DC breaker first, followed by PV DC isolator after settings are verified', 'Kitchen socket', 'Streetlight switch'], ans: 1, exp: 'Powering from battery first prevents floating unregulated PV surges hitting uninitialized controllers.' }
    ]
  },
  {
    w: 11,
    title: 'Preventive Thermal Inspections & Warranty Ethics',
    subs: ['Spotting Hot Breakers, Lugs & Combiners Early', 'Documenting Serial Numbers & Ambient Airflow', 'Ethical Warranty vs Misuse Diagnosis'],
    sum: 'Learning proactive thermal/visual checks and honest diagnostic ethics for long-term warranty stewardship.',
    sec1: 'A tiny loose lug inside a busy shop’s 48V system quietly warms from `32°C` up to `85°C` weeks before catching fire! During maintenance visits, inspect breaker faces and cable lugs with an **infrared thermometer gun** (or safe insulated proximity scan), blow dust cleanly out of **inverter cooling fan filters**, and keep tidy **warranty logs**!',
    tblHeaders: ['Inspection Focus', 'Warning Threshold', 'Preventive Action'],
    tblRows: [
      ['Inverter Dust Filters', 'Caked grey Harmattan lint blocking fans', 'Vacuum/brush intake mesh every 3 months cleanly'],
      ['Breaker / Battery Lugs', '> 15°C hotter than neighbour cables', 'Isolate immediately, sand oxide lightly, torque cleanly'],
      ['Swollen Battery Case', 'Bulged plastic sides or pungent rotten-egg smell', 'Shut down charging immediately—unsafe thermal runaway!']
    ],
    sec2: 'NEVER spray pressurized liquid cleaner inside live inverters—brush fan meshes dry with power isolated!',
    takeaways: [
      'Cleaning clogged inverter fan filters every quarter prevents thermal derating and power-stage transistor failure.',
      'Swollen bulging batteries or rotten-egg hydrogen smell signal urgent charging shutdown and replacement.'
    ],
    qs: [
      { q: 'What dangerous emergency fault is indicated if a sealed solar battery smells strongly of pungent rotten-egg sulphur gas and feels hot or bulging along its plastic sides?', opts: ['Battery reaching peak perfection', 'Dangerous thermal runaway / severe overcharging venting toxic gas—disconnect charging safely immediately', 'Time to paint lid', 'Solar irradiance doubled'], ans: 1, exp: 'Overheating swollen sealed cells pose fire/rupture risks requiring prompt isolation and replacement.' },
      { q: 'Why should dusty Harmattan intake mesh filters on hybrid inverters be cleaned dry every 3 months?', opts: ['Dust blocks Wi-Fi only', 'Clogged vents choke cooling fans, overheating internal MOSFETs/IGBTs and shortening inverter life', 'Makes screen grey', 'Cuts PV Voc'], ans: 1, exp: 'Clean airflow prevents chronic thermal throttling and premature semiconductor aging.' }
    ]
  },
  {
    w: 12,
    title: 'SS 1 Solar PV Consolidation & Ready for SS 2 Design',
    subs: ['PSH, Vdrop Round-Trip, I-V Heat & Bypass Diodes', 'Bulk/Absorb/Float, Roof Rafters & Idle Self-Drain', 'Commissioning & Thermal Checks'],
    sum: 'Synthesizing SS 1 Term 2 quantitative solar engineering cleanly ahead of SS 2 commercial systems.',
    sec1: 'Remarkable progress across SS 1 Term 2! You now calculate **PSH array wattage**, size round-trip copper **`mm²` gauges (`× 2`)**, distinguish **bypass vs gPV string fuses**, program **Lithium vs Tubular absorption curves**, account for **24h inverter idle drain**, coordinate **generators + zero-export CTs**, and execute a disciplined **6-step commissioning flow**!',
    tblHeaders: ['Engineering Mastery', 'Formula / Standard', 'Zero-Slip Anchor'],
    tblRows: [
      ['PSH & Idle Budget', 'Wp = (Load + 24h Idle) ÷ (PSH × 0.72)', 'Never omit inverter self-consumption!'],
      ['Round-Trip Drop', 'Vdrop = (2 × I × L × 0.0175) ÷ A', 'Keep <= 2% battery, <= 3% PV'],
      ['Commissioning & Roof', 'Rafter bolts + Battery FIRST + Polarity check', 'Disable Equalize on LiFePO₄/Gel!']
    ],
    sec2: 'In SS 2, you’ll advance into **high-voltage MPPT strings, multi-inverter paralleling, commercial 3-phase solar, and financial payback ROI!**',
    takeaways: [
      'Accounting for temperature derating, round-trip wire drop, and inverter idle losses separates reliable pros from guessers.',
      'Strict commissioning polarity checks and rafter anchoring protect clients and installers alike.'
    ],
    qs: [
      { q: 'Why did a student’s calculated DC wire gauge fail inspection when they used one-way roof-to-ground distance L = 12 m without multiplying by 2?', opts: ['Copper expands outdoors', 'DC current traverses BOTH positive and negative wires (24 m total loop), cutting safety margin by half if omitted', 'Sunlight slows electrons', 'MPPT doubles volts'], ans: 1, exp: 'Loop voltage drop requires full supply-plus-return conductor distance.' },
      { q: 'Which complete commissioning & programming trio protects a brand-new 24V LiFePO₄ + Hybrid system?', opts: ['Turn Equalization ON, screw mounts into thin zinc sheet, connect PV first', 'Verify polarity -> Power Battery DC MCB first -> Set LiFePO₄ Absorb/Float with Equalization OFF -> Bolt mounts to structural rafters', 'Use AC breakers on PV', 'Reverse CT arrow'], ans: 1, exp: 'Proper hardware anchoring, polarity checks, battery-first boot, and chemistry-accurate charge limits guarantee longevity.' }
    ]
  }
];

const SS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'High-Voltage MPPT Strings, Shading Impact & Optimizer Options',
    subs: ['150V Low-Volt vs 450V–500V High-Volt Hybrid MPPTs', 'Half-Cut Cell Panels Resisting Partial Shade Better', 'String Sizing Under High Voc Safety Margins'],
    sum: 'Designing high-voltage 450V MPPT strings and leveraging half-cut cell modules for shaded urban rooftops.',
    sec1: 'Modern Nigerian **5 kVA–10 kVA Hybrid Inverters** pack **`450V–500V` High-Voltage MPPT** inputs! Wiring **8–10 panels in 1 slim series string** (`~400V Voc`, `12A`) transmits **4,500W** smoothly over thin `4 mm²` cable with almost zero voltage drop! Meanwhile, **Half-Cut Cell Panels** split modules into upper/lower halves so bottom parapet shade loses only 50% instead of 100%!',
    tblHeaders: ['MPPT Tier', 'Typical Max Voc', 'String Design Benefit'],
    tblRows: [
      ['145V / 150V MPPT', '2S max on 50V-Voc modules', 'Heavy parallel currents needing thicker roof wire'],
      ['450V / 500V High-Volt MPPT', '8S–9S single series string (~400V)', 'Tiny 12A current -> ultra-low drop on 4 mm²–6 mm² cable!'],
      ['Half-Cut Bifacial Module', 'Dual parallel upper/lower halves', 'Survives partial bottom roof shade vastly cleaner!']
    ],
    sec2: '**HIGH-VOLTAGE CAUTION:** `400V DC` is **LETHAL**—never touch live high-voltage strings with bare hands; isolate double-pole `1000V DC MCBs` wearing dry insulated gloves!',
    diagram: 'solar-pv-offgrid-wiring',
    takeaways: [
      'High-voltage 450V–500V MPPT strings slash roof copper losses by carrying high Watts at modest ~12A current.',
      'Half-cut cell panels retain half output when bottom edges experience partial roof shading.'
    ],
    qs: [
      { q: 'How do modern 5 kVA hybrid inverters with 500V High-Voltage MPPT inputs reduce roof-to-inverter copper cable losses dramatically?', opts: ['They delete batteries', 'Series strings raise voltage (~350–420V) while keeping current low (~12A), slashing I²R cable heat drop', 'They run AC down the roof', 'Cables thicken automatically'], ans: 1, exp: 'Delivering 4,500W at ~380V draws ~12A versus ~50A on low-voltage 90V strings.' },
      { q: 'Why do half-cut cell solar modules outperform older full-cell modules when a nearby roof parapet shades only the bottom row of cells?', opts: ['Half-cut glass bends light', 'Split upper and lower cell halves isolate shading effects cleanly so the unshaded upper half keeps generating near full power', 'They glow indoors', 'Diodes double Voc'], ans: 1, exp: 'Independent upper/lower parallel sub-circuits prevent bottom shadow choking top cells.' }
    ]
  },
  {
    w: 2,
    title: 'Lithium LiFePO₄ Architecture, BMS Communication & Rack Safety',
    subs: ['16S (51.2V) vs 15S (48V) Cell Counts', 'Closed-Loop CAN/RS485 BMS Communication Cables', 'Paralleling Smart Lithium Racks Safely'],
    sum: 'Configuring 51.2V (16S) LiFePO₄ racks with closed-loop BMS data links and proper DIP-switch addressing.',
    sec1: 'Look closely at 48V Lithium racks: premium banks pack **16 LiFePO₄ cells in series (`16 × 3.2V = 51.2V`)**, whereas older legacy banks use **15 cells (`48.0V`)**—NEVER guess; configure exact inverter voltage! Even better, plug the **CAN / RS485 BMS communication cable** between Master Battery and Hybrid Inverter so the battery dynamically governs exact charge Amps and low-temp/high-temp pauses automatically!',
    tblHeaders: ['LiFePO₄ Detail', '16S (51.2V)', 'Why BMS Comms Matters'],
    tblRows: [
      ['Cell Nominal / Charge', '16 × 3.2V = 51.2V (Charge ~56.8–57.6V)', 'True voltage match avoids overcharging 15S packs!'],
      ['Closed-Loop BMS (CAN/RS485)', 'Inverter obeys exact battery SoC % & temp limits', 'Far more accurate than guessing Lead-Acid Volts!'],
      ['DIP Address + Busbar', 'Master ID=1, Slaves ID=2, 3... via equal busbars', 'Prevents hidden communication collisions on multi-rack walls']
    ],
    sec2: 'Notice why **Volts-only SoC estimation** lies on LiFePO₄: LiFePO₄ holds a super **flat voltage curve (`52.8V–53.4V`)** from 30% to 85% full! Only closed-loop **BMS Coulomb Counting** reports accurate `SoC %`!',
    takeaways: [
      'Verify 15S (48V) vs 16S (51.2V) cell counts strictly before setting charge parameters or paralleling packs.',
      'Closed-loop BMS communication (CAN/RS485) provides accurate Coulomb-counted SoC% across LiFePO₄’s flat voltage curve.'
    ],
    qs: [
      { q: 'Why does estimating remaining battery State of Charge (%) strictly from terminal Voltage frequently mislead LiFePO₄ users compared to BMS Coulomb Counting?', opts: ['Lithium volts jump daily', 'LiFePO₄ maintains a nearly flat voltage plateau between ~25% and ~85% SoC, making voltage a poor gauge alone', 'Multimeters read AC', 'Solar breaks BMS'], ans: 1, exp: 'Only current-integrating Coulomb counters (BMS via CAN/RS485) track flat-curve lithium % precisely.' },
      { q: 'What purpose does setting DIP switches properly when connecting 3 smart LiFePO₄ rack batteries together via RS485?', opts: ['Controls fan speed', 'Assigns unique Master/Slave IDs so batteries coordinate telemetry cleanly to the inverter without bus conflicts', 'Doubles panel voltage', 'Turns off AC'], ans: 1, exp: 'Unique bus addresses allow clean daisy-chained Master-to-Slave BMS reporting.' }
    ]
  },
  {
    w: 3,
    title: 'Paralleling Multiple Inverters for Heavy Residential & School Loads',
    subs: ['Wiring Two 5 kVA Inverters in Parallel (10 kVA Single Phase)', 'Identical Firmware Versions & Communication Cables', 'Shared Single Battery Bank & Synced AC Breakers'],
    sum: 'Scaling single-phase or 3-phase capacity cleanly by paralleling matched hybrid inverters safely.',
    sec1: 'Need **10 kVA** for a computer lab or duplex? Wire **two identical 5 kVA parallel-capable inverters** sharing **ONE unified battery bank**! Install the **parallel sync & current-sharing cables**, confirm **identical firmware versions**, match **equal AC output wire lengths**, and configure Inverter 1 as **`PAL` / Single-Phase Parallel**!',
    tblHeaders: ['Parallel Requirement', 'Exact Rule', 'Failure If Skipped'],
    tblRows: [
      ['Shared Battery Bank', 'Both inverters MUST feed off ONE common busbar bank', 'Separate banks drift out of voltage sync -> instant fault!'],
      ['Sync & Current Cables', 'Cross-link parallel communication cards cleanly', '50Hz AC waveforms clash -> smoky output boom!'],
      ['Equal AC Output Lengths', 'Equal mm² & lengths to combined AC breaker', 'One inverter carries 80% load & trips prematurely!']
    ],
    sec2: 'NEVER connect AC outputs of two non-parallel inverters together—their un-synced `230V` sine waves instantly dead-short against each other!',
    takeaways: [
      'Parallel-capable inverters require shared unified battery busbars, sync communication cables, and identical firmware.',
      'Non-parallel inverters must never have their AC outputs joined together on a single breaker.'
    ],
    qs: [
      { q: 'What catastrophic fault occurs if an uninformed person wires the 230V AC outputs of two ordinary standalone non-parallel inverters onto one main breaker?', opts: ['Output boosts cleanly to 460V', 'Unsynchronized 50Hz sine waves dead-short instantaneously against each other, destroying both inverter output stages', 'Batteries top up faster', 'Fans run quieter'], ans: 1, exp: 'Inverter AC outputs require precise phase-locked parallel sync hardware before combining.' },
      { q: 'When paralleling two compatible 5 kVA hybrid inverters for 10 kVA single-phase output, how must their DC battery feeds be arranged?', opts: ['Completely separate isolated batteries', 'Wired via balanced copper busbars to ONE shared unified battery bank', 'One on 24V, one on 48V', 'No DC breaker needed'], ans: 1, exp: 'Shared battery voltage and closed-loop BMS coordination ensure balanced load sharing.' }
    ]
  },
  {
    w: 4,
    title: 'Three-Phase Commercial Solar Design (400V L-L / 230V L-N)',
    subs: ['Phase Balancing Across Red, Yellow & Blue Lines', '3-Phase Hybrid Inverters vs Tri-Single-Phase Parallel', 'Motor Pumps, Welders & Lab ACs'],
    sum: 'Balancing L1, L2, L3 loads smoothly on 3-phase Nigerian schools, clinics, and commercial workshops.',
    sec1: 'Larger schools and workshops receive **3-Phase NEPA (`400V` Phase-to-Phase, `230V` Phase-to-Neutral across Red/L1, Yellow/L2, Blue/L3)**! Either deploy a **dedicated 3-Phase Hybrid Inverter** OR configure **three synchronized single-phase parallel inverters set to `3P1`, `3P2`, `3P3` (`120°` apart)**—and distribute single-phase sockets evenly across all three phases so L1 isn’t overloaded while L3 naps!',
    tblHeaders: ['3-Phase Concept', 'Nigerian Voltage', 'Design Rule'],
    tblRows: [
      ['Line-to-Neutral (L-N)', '230 V AC', 'Standard classroom sockets, lights & laptops'],
      ['Line-to-Line (L1–L2)', '400 V AC', 'Heavy 3-phase borehole pumps & industrial motors'],
      ['Phase Load Balance', 'Spread loads evenly L1 ≈ L2 ≈ L3', 'Unbalanced heavy single phase trips 3-phase inverter!']
    ],
    sec2: 'Measure live **Clamp Meter Amps on L1, L2, and L3** during peak school hours to shift heavy circuits neatly onto under-loaded phases!',
    takeaways: [
      'Nigerian 3-phase commercial boards deliver 230V phase-to-neutral and 400V phase-to-phase (120° apart).',
      'Balance single-phase lighting and socket circuits evenly across L1, L2, and L3 to avoid single-phase inverter trips.'
    ],
    qs: [
      { q: 'On a balanced Nigerian 3-phase commercial solar installation, what AC voltage measures between Red Phase (L1) and Neutral vs between Red (L1) and Yellow (L2)?', opts: ['120V L-N / 230V L-L', '230V L-N / 400V L-L', '48V L-N / 96V L-L', '400V both'], ans: 1, exp: '√3 × 230V ≈ 400V line-to-line on standard 50Hz three-phase distribution.' },
      { q: 'Why must single-phase classroom sockets be spread thoughtfully across L1, L2, and L3 when feeding from a 15 kVA 3-phase hybrid inverter?', opts: ['Saves green tape', 'Each phase only supplies 1/3 (~5 kVA) capacity—piling 7 kVA onto L1 alone trips overload even while L2 and L3 sit nearly empty', 'Neutral vanishes', 'Lightbulbs flicker'], ans: 1, exp: 'Phase balancing utilizes full inverter rating cleanly without premature per-phase tripping.' }
    ]
  },
  {
    w: 5,
    title: 'Using Clamp Meters & Insulation Resistance (Megger) Testers',
    subs: ['Non-Contact DC/AC Clamp Amperes Measurement', 'Zeroing DC Hall-Effect Clamp Sensors', 'Safe High-Voltage Cable Insulation Testing (Disconnected!)'],
    sum: 'Measuring live array/battery currents safely without cutting circuits using True-RMS DC/AC clamp meters.',
    sec1: 'Never try breaking a live `120A` battery wire just to stick a handheld multimeter inline—use a **DC/AC Hall-Effect Clamp Meter**! Press **`ZERO / REL`** before clamping **around ONE single wire** (clamping BOTH `+` and `-` cancels currents to `0.0A`!). Verify damp roof conduit integrity before commissioning via **Insulation Resistance (`MΩ`)**—with inverter disconnected completely!',
    tblHeaders: ['Clamp Meter Rule', 'Why?', 'Common Beginner Mistake'],
    tblRows: [
      ['Clamp ONE Conductor Only', 'Opposite `+` and `-` currents cancel magnetic field!', 'Clamping twin-core cord reads 0.0 A!'],
      ['Press DC ZERO Near Wire', 'Clears stray Earth magnetic offset before clamping', 'Inaccurate DC Amp reading by ±2–5A'],
      ['Megger Insulation Test', 'Verify cable jacket > 50 MΩ to ground before live power', 'Testing while electronics stay plugged fries inverter boards!']
    ],
    sec2: 'Checking PV string-to-frame insulation (`MΩ`) catches pinched roof wire insulation BEFORE a rainy morning trips Earth-Fault shutdown!',
    takeaways: [
      'Always clamp around a SINGLE conductor (not bundled + and - pairs) and press DC Zero before measuring DC Amps.',
      'Disconnect all inverters and electronics strictly before running high-voltage Megger insulation tests.'
    ],
    qs: [
      { q: 'Why does clamping a DC/AC clamp meter jaws around BOTH the Red (+) and Black (-) wires together inside a twin cable display 0.0 Amps even while heavy current flows?', opts: ['Jaws ran out of battery', 'Equal and opposite supply and return currents produce cancelling magnetic fields yielding zero net flux', 'Red blocks magnetism', 'Clamp only reads AC'], ans: 1, exp: 'Clamp meters measure net magnetic flux; opposite paired conductors cancel out.' },
      { q: 'What fatal equipment damage occurs if an apprentice runs a 500V/1000V Megger insulation test on PV wires WITHOUT unplugging them from the MPPT inverter first?', opts: ['Batteries charge faster', 'High insulation-test voltage punches directly through MPPT electronic semiconductors', 'MC4 turns white', 'Sun shines brighter'], ans: 1, exp: 'Always isolate electronics completely prior to Megger insulation diagnostics.' }
    ]
  },
  {
    w: 6,
    title: 'Solar Economics: Capex, Diesel Savings & Payback Period (ROI)',
    subs: ['Comparing Fuel + Generator Servicing Costs Over 5 Years', 'Simple Payback Years Calculation', '25-Year PV Warranty vs 6–8 Year Battery Refresh'],
    sum: 'Calculating genuine Naira savings and Payback Periods proving why quality solar beats noisy generators financially.',
    sec1: 'Smart Nigerian businesses evaluate solar by **Total Cost of Ownership (TCO)**—not Sticker Price alone! Suppose a tailoring hub spends **`₦140,000/month` (`₦1,680,000/yr`)** on petrol and generator oil swaps. Installing a clean **`₦3,360,000`** solar–LiFePO₄ system pays itself back cleanly in **`3,360,000 ÷ 1,680,000 = 2.0 years`**—delivering near-free quiet power for years afterward!',
    tblHeaders: ['Financial Metric', 'Formula', 'Worked Business Example'],
    tblRows: [
      ['Annual Fuel & Service Saved', 'Monthly Gen Spend × 12', '₦140k × 12 = ₦1,680,000 / yr'],
      ['Simple Payback Period', 'Net Install Capex ÷ Annual Savings', '₦3.36M ÷ ₦1.68M = 2.0 Years'],
      ['Component Lifespans', 'Panels: 25 yrs; Inverter: 8–12 yrs; LiFePO₄: 8–10 yrs', 'Budget 1 battery refresh ~Year 8–10 inside 15-yr ROI']
    ],
    sec2: 'Show honest business owners a **Month-by-Month 5-Year Cashflow Sheet**—truthful ROI numbers win commercial contracts cleanly without exaggeration!',
    takeaways: [
      'Simple Payback Period divides upfront installation cost by annual generator fuel and maintenance savings.',
      'Honest multi-year ROI models budget inverter/battery refresh milestones over 25-year solar panel lifespans.'
    ],
    qs: [
      { q: 'A cold-room shop spends ₦200,000 monthly on diesel and generator servicing. If a reliable solar system costs ₦4,800,000 upfront, what is the approximate simple payback period?', opts: ['6 months', '2.0 years (₦4,800,000 ÷ ₦2,400,000/yr)', '10 years', '5.5 years'], ans: 1, exp: 'Annual savings = ₦200k × 12 = ₦2,400,000; ₦4.8M ÷ ₦2.4M = 2.0 years.' },
      { q: 'Across a 20-year commercial solar financial model, which component typically warrants budgeting a replacement cycle around Year 8–12 while panels keep generating?', opts: ['Aluminium roof rails', 'Battery bank (and eventually inverter electronics), while Tier-1 panels warrant 25+ years', 'Copper earth rods', 'Glass fronts'], ans: 1, exp: 'Tier-1 PV panels outlast electrochemical batteries and power electronics over multi-decade lifespans.' }
    ]
  },
  {
    w: 7,
    title: 'Solar Thermal Basics vs PV & Productive Agro-Dryers',
    subs: ['Comparing PV Electricity vs Solar Thermal Collectors', 'Solar Crop Dryers for Pepper, Tomato, Ginger & Fish', 'Preventing Mould & Post-Harvest Spoilage'],
    sum: 'Distinguishing PV electricity from passive/hybrid solar thermal crop drying saving Nigerian harvests.',
    sec1: 'While **Solar PV** turns sunlight into **electricity**, **Solar Thermal** harvests direct **heat** cleanly! Open roadside sun-drying exposes sliced tomatoes, pepper, and catfish to dust, flies, and rain mould. **Solar Cabinet & Greenhouse Dryers** trap clean heated air (`50°C–65°C`) vented smoothly by tiny **12V PV exhaust fans**—slashing drying time in half with hygienic export quality!',
    tblHeaders: ['Technology', 'Converts Sunlight To', 'Nigerian Application'],
    tblRows: [
      ['Solar PV', 'DC -> AC Electricity', 'Lighting, cooling, pumping, milling, POS'],
      ['Solar Thermal Water Heater', 'Heated Water (60–75°C)', 'Hospital laundry, hotels & poultry scalding'],
      ['Hybrid PV-Fan Solar Dryer', 'Clean Filtered Dry Air + Airflow', 'Hygienic dried tomatoes, ginger, pepper & fish']
    ],
    sec2: 'Pairing a tiny `30W` PV exhaust fan onto a black solar-thermal cabinet solves the old moisture condensation problem effortlessly!',
    takeaways: [
      'Solar PV converts irradiance to electricity, while Solar Thermal captures direct clean heat for water and crop drying.',
      'Hybrid PV-ventilated solar dryers protect harvested Nigerian produce from dust, insects, and rain mould.'
    ],
    qs: [
      { q: 'Why does adding a small 20–30W PV-powered DC exhaust fan dramatically improve enclosed solar food dryers for tomatoes and fish?', opts: ['Freezes water inside tomatoes', 'Continuously vents humid moisture-laden air outdoors so crops dry swiftly without steaming or growing mould', 'Turns plastic blue', 'Cooks salt'], ans: 1, exp: 'Active solar airflow removes saturated vapour rapidly while preserving clean temperature.' },
      { q: 'What is the core functional difference between a Solar Thermal Collector and a Solar PV Module?', opts: ['Thermal creates DC power', 'Solar Thermal captures direct heat energy (water/air heating), whereas Solar PV directly generates electrical current', 'Both only run TVs', 'Thermal requires diesel'], ans: 1, exp: 'PV converts photons via semiconductors into voltage/current; thermal absorbs heat directly.' }
    ]
  },
  {
    w: 8,
    title: 'Interfacing Lithium BMS, Inverters & Cloud Telemetry Portals',
    subs: ['Configuring Wi-Fi Dongles & Cloud Dashboards Safely', 'Reading Historical SoC, PV Yield & Fault Event Codes', 'Separating Client View Access From Installer Passwords'],
    sum: 'Setting up cloud monitoring portals, interpreting inverter fault codes, and managing client telemetry access.',
    sec1: 'Remote Wi-Fi dongles let skilled technicians monitor 50 client installations cleanly from their phone! Clients view clean daily yield charts via **Guest/End-User logins**, while sensitive **Grid-Profile & Battery-Voltage Settings** remain locked under Installer-level credentials so curious clicks don’t accidentally disable BMS or change voltage cutoffs!',
    tblHeaders: ['Telemetry Benefit', 'Real Scenario', 'Access Rule'],
    tblRows: [
      ['Pre-Visit Fault Diagnosis', 'Read Error Code #04 (Low Bat) or #08 (Bus High) before driving 40 km!', 'Log serial & Wi-Fi password cleanly in handover file'],
      ['Client Empowerment', 'Homeowner sees heavy iron spike on graph at 4 pm!', 'Grant Read-Only User view; keep Installer settings locked!'],
      ['Firmware Security', 'Use strong unique Wi-Fi/portal passwords', 'Never leave factory "12345678" defaults!']
    ],
    sec2: 'Reading exact inverter **Error Codes** remotely tells you BEFORE leaving your shop whether to pack a fuse, a fan, or just coach the client calmly by phone!',
    takeaways: [
      'Cloud telemetry portals enable fast remote fault-code diagnosis before costly field dispatches.',
      'Keep advanced inverter voltage settings password-protected while giving homeowners clean read-only dashboards.'
    ],
    qs: [
      { q: 'How does cloud inverter monitoring save a solar maintenance company significant travel cost across wide regions?', opts: ['Cleans dust remotely', 'Technicians inspect exact fault codes, overnight battery voltages, and solar curves remotely to diagnose problems or bring exact spares first visit', 'Replaces DC cables', 'Paints inverters'], ans: 1, exp: 'Remote telemetry eliminates blind diagnostic trips and wasted repeat commutes.' },
      { q: 'Why should installers separate End-User dashboard access from Installer Settings passwords on hybrid inverters?', opts: ['Saves Wi-Fi ink', 'Prevents accidental user taps from changing critical battery cutoff voltages, BMS modes, or grid protection rules', 'Increases watts 2x', 'Deletes history'], ans: 1, exp: 'Role separation preserves electrical safety while keeping usage transparent.' }
    ]
  },
  {
    w: 9,
    title: 'Sizing Hybrid Systems Around Variable Rainy Months',
    subs: ['Worst-Month Sizing (August Coastal / July Clouds)', 'Balancing Oversized Arrays vs Generator Top-Up Strategy', 'Calculating Days of Autonomy (1–2 Days)'],
    sum: 'Engineering dependable year-round resilience by modelling July–August rainy cloud minimums honestly.',
    sec1: 'Sizing solely on sunny March sky leaves southern Nigerian homes dark in rainy August! Model **two smart paths**: either add **1.5–2 Days of Battery Autonomy** + generous PV oversizing (`1.6×`), OR design **1-Day Battery + clean Hybrid NEPA/Gen rainy-week fallback**—saving massive battery capital while guaranteeing zero blackouts 365 days/year!',
    tblHeaders: ['Design Strategy', 'Capital Cost', 'Best Match'],
    tblRows: [
      ['3-Day Off-Grid Autonomy', 'Very High (3× battery racks!)', 'Isolated farms & rural clinics with zero grid or diesel'],
      ['1-Day Hybrid + Oversized PV', 'Balanced & Economical', 'Urban/peri-urban Nigerian homes with occasional NEPA/Gen'],
      ['Dual-MPPT Roof Split', 'Half arrays East + Half West', 'Broadens morning-to-evening harvest plateau smoothly!']
    ],
    sec2: 'Cool trick for urban hybrid roofs: an **East + West dual-MPPT split** starts charging early at **7:15 am** and keeps running late at **5:30 pm**, shrinking overnight battery drain!',
    takeaways: [
      'Model worst-month rainy irradiance alongside hybrid grid/generator fallback options to avoid wasteful battery oversizing.',
      'East–West dual-MPPT roof splits flatten and widen daytime solar power availability from early morning to late afternoon.'
    ],
    qs: [
      { q: 'What practical benefit does splitting panels across East-facing (MPPT 1) and West-facing (MPPT 2) roof slopes deliver on a school or office hybrid system?', opts: ['Cancels DC current', 'Produces power earlier at 7:30 am and sustains generation later toward 5:30 pm, reducing battery cycling stress', 'Eliminates DC breakers', 'Halves panel count'], ans: 1, exp: 'East–West arrays widen daily generation hours cleanly around typical daytime work schedules.' },
      { q: 'Why might an urban hybrid installation choose 1-day battery autonomy + generous PV panels + NEPA/Gen backup instead of 4-day off-grid battery autonomy?', opts: ['Batteries expire in 1 week', 'Halves expensive battery bank cost while covering rare multi-day rainstorms cleanly via occasional hybrid top-up', 'Panels hate rain', 'Inverters reject 4 days'], ans: 1, exp: 'Hybrid backup synergy optimizes capital efficiency without sacrificing reliability.' }
    ]
  },
  {
    w: 10,
    title: 'Arc-Fault Detection, Rapid Shutdown & Fire Safety Codes',
    subs: ['What Causes High-Voltage DC Series Arcs', 'Clear Roof Fire-Access Setbacks & Conduit Labelling', 'Installing Dry-Powder / CO₂ Class C Extinguishers Safely'],
    sum: 'Upgrading commercial solar fire safety with DC arc prevention, labelled conduits, and Class-C extinguishers.',
    sec1: 'Unlike an AC short that pops a breaker fast, a loose broken MC4 plug under **`380V DC`** can sustain a blazing **Series Arc Flash (`3,000°C`)** WITHOUT tripping a standard MCB because current didn’t go *above* normal! Prevent series arcs cleanly: **NEVER mate mismatched brand MC4 connectors**, torque every plug tight, route PV wires inside **galvanized/heavy-duty UV conduit**, and keep a **CO₂ or Dry Chemical fire extinguisher** near inverter rooms—**NEVER spray water on electrical/lithium fires!**',
    tblHeaders: ['Fire Rule', 'Why?', 'Action'],
    tblRows: [
      ['Match Exact MC4 Brands', 'Cross-mated knockoff MC4 pins loosen & arc hot!', 'Cut mismatched tails & crimp identical certified MC4 pairs!'],
      ['Labelled Metal/PVC Conduit', 'Alerts firefighters & builders "LIVE DC SOLAR"', 'Keep wires clear of sharp sheet-metal roof edges'],
      ['CO₂ / ABC Dry Extinguisher', 'Non-conductive flame suppression', 'NEVER throw water on energized inverters!']
    ],
    sec2: 'NEVER force two differently branded "lookalike" MC4 connectors together—microscopic tolerance gaps melt junction boxes silently months later!',
    takeaways: [
      'Never cross-mate different MC4 connector brands because slight pin tolerances create hidden high-heat series DC arcs.',
      'Keep CO₂ or ABC dry-chemical extinguishers near inverter banks—never apply water onto live electrical fires.'
    ],
    qs: [
      { q: 'Why do solar fire-safety codes strictly warn installers NEVER to mix different brands of MC4 plugs even if they physically snap together?', opts: ['Colours clash visually', 'Subtle pin diameter differences create loose contact resistance capable of igniting silent 3,000°C DC series arc fires', 'Electricity slows down', 'Voltages double'], ans: 1, exp: 'Matched genuine MC4 connector systems maintain gastight low-resistance spring contact.' },
      { q: 'Which fire extinguisher category should sit outside a commercial inverter/battery plant room—and what must NEVER be thrown on it?', opts: ['Bucket of river water only', 'CO₂ or ABC Dry-Powder non-conductive extinguisher (NEVER spray water on energized electrical equipment!)', 'Cooking oil', 'Wet sawdust'], ans: 1, exp: 'Water conducts lethal voltages across live circuits; CO₂/Dry Powder smothers cleanly without shock.' }
    ]
  },
  {
    w: 11,
    title: 'Design Project: Full 10 kVA Clinic / School Solar Proposal',
    subs: ['Auditing Classroom Computers, Lab Fans & Cold Storage', 'Producing Complete Schematic, BOS & 5-Yr ROI Deck', 'Reviewing Safety & Cable Calculations'],
    sum: 'Drafting a complete SS 2 commercial-grade 10 kVA solar engineering specification and ROI proposal.',
    sec1: 'Bring all SS 2 engineering together in a clean 1-page client spec for a **10 kVA School ICT Lab + Admin Block**: **2 × 5 kVA Parallel Hybrid (48V)** or **10 kVA 3-Phase Hybrid**, **3 × 51.2V 100Ah LiFePO₄ (`15.36 kWh`)**, **16 × 550W Half-Cut array (`2 strings × 8S = ~396V Voc`)**, **1000V DC MCBs + Type-2 SPD + Copper Earth**, and full 3-year payback summary!',
    tblHeaders: ['Proposal Component', 'Calculated Spec', 'Safety / Comm Link'],
    tblRows: [
      ['Inverter Stage', '10 kVA Parallel/3P 48V Hybrid', 'Sync cables + shared busbar + 30mA RCD'],
      ['Storage Stage', '3 × 51.2V 100Ah LiFePO₄ (15.36 kWh)', 'Closed-loop CAN/RS485 BMS + NH00 fuses'],
      ['PV Array (8.8 kWp)', '2 strings × 8S 550W (~396V Voc)', 'Matched brand MC4 + 1000V DC MCB + Type-2 SPD']
    ],
    sec2: 'Double-check every breaker Volt/Amp rating against worst-case Harmattan cold `Voc` and peak battery discharge current before submitting!',
    takeaways: [
      'Commercial proposals pair exact parallel/3-phase specs, matched BMS busbars, cold-checked HV strings, and truthful ROI timelines.',
      'Checking every protective fuse, SPD, RCD, and MC4 match catches costly installation hazards on paper first.'
    ],
    qs: [
      { q: 'In a proposed 8-panel series string of 550W modules (Voc = 49.5V each at 25°C), what approximate peak Voc must the inverter’s MPPT and DC MCB safely withstand on a cold morning (+12% safety margin)?', opts: ['~220V', '~396V nominal -> ~444V cold morning (requires >= 500V MPPT & 600–1000V DC gear)', '~100V', '~800V'], ans: 1, exp: '8 × 49.5V = 396V nominal; × 1.12 cold rise ≈ 443.5V—requiring 500V+ MPPT input.' },
      { q: 'When wiring 3 × 51.2V 100Ah LiFePO₄ racks onto a 10 kVA inverter via copper busbars, why are equal-length positive/negative whips to the central busbar recommended?', opts: ['Saves extra bolts', 'Equal cable impedance ensures all three smart battery packs share charge and heavy surge currents evenly', 'Turns racks blue', 'Skips DIP switches'], ans: 1, exp: 'Balanced busbar impedances prevent uneven thermal aging across parallel battery modules.' }
    ]
  },
  {
    w: 12,
    title: 'SS 2 Solar PV Synthesis & SS 3 Grid/Career Bridge',
    subs: ['500V MPPT, 16S LiFePO₄ BMS & Parallel/3-Phase Check', 'Clamp Meters, ROI Payback, Thermal Dryers & Fire Safety', 'Preparing for SS 3 Capstone & Certifications'],
    sum: 'Consolidating SS 2 Term 2 commercial solar systems, testing tools, ROI math, and arc-fire prevention.',
    sec1: 'SS 2 Term 2 propelled you solidly into commercial-grade solar engineering! You specify **500V HV MPPT strings**, configure **16S LiFePO₄ BMS communication**, balance **3-phase L1/L2/L3 loads**, measure safely with **DC clamp meters**, justify investments via **TCO payback**, and enforce **matched-MC4 / Class-C fire safety**.',
    tblHeaders: ['Domain', 'SS 2 Mastery Check', 'Exam/Field Anchor'],
    tblRows: [
      ['HV & Lithium', '8S strings (~400V); 16S=51.2V CAN BMS', 'Never use Megger while inverter plugged!'],
      ['3-Phase & Parallel', '230V L-N / 400V L-L; Shared busbar + sync', 'Single-wire clamp + DC ZERO first'],
      ['Economics & Safety', 'Capex ÷ Annual Gen Spend = Payback yrs', 'Zero cross-brand MC4s; ABC/CO₂ extinguishers']
    ],
    sec2: 'Entering SS 3, you will tackle **utility-scale mini-grids, advanced troubleshooting, certification portfolios, and WAEC/NECO distinction!**',
    takeaways: [
      'Commercial solar mastery integrates high-voltage string design, closed-loop lithium BMS, 3-phase balancing, and strict fire codes.',
      'True engineering discipline protects buildings and colleagues while proving unmistakable Naira ROI.'
    ],
    qs: [
      { q: 'Which two field testing practices ensure safety AND accuracy when inspecting an operational 10 kVA commercial solar installation?', opts: ['Clamp bundled +/- wire pairs & leave inverter connected during Megger test', 'Clamp single conductors after zeroing DC clamp meter, and isolate all inverters/electronics completely before Megger testing cables', 'Mix MC4 connector brands freely', 'Use water on hot breakers'], ans: 1, exp: 'Proper instrument isolation and single-conductor clamping yield safe, accurate diagnostics.' },
      { q: 'Why do commercial solar proposals track simple Payback Years alongside 25-year panel warranties?', opts: ['Warranties print blue ink', 'Shows business owners objectively when fuel savings repay Capex cleanly and reminds teams to plan realistic Year-8/10 battery refreshes', 'Hides breaker costs', 'Ignores NEPA tariffs'], ans: 1, exp: 'Transparent lifecycle economics builds durable commercial trust.' }
    ]
  }
];

const SS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Solar Mini-Grid Engineering: Load Forecasting & Generation Mix',
    subs: ['Surveying Productive Agro-Mills, Welders & Households', 'Building 24-Hour Load Profile Curves', 'Optimal PV + Battery + Backup Gen Dispatch'],
    sum: 'WAEC/NECO SS 3 capstone engineering designing community mini-grids using 24-hour load profiles and dispatch rules.',
    sec1: 'Designing a **50 kW Rural Mini-Grid** requires more than guessing totals—plot a **24-Hour Community Load Curve**! Notice shops and grain mills peak **9 am–4 pm** (feeding **straight off daytime PV arrays** cleanly without touching batteries!), while domestic fans/TVs peak **7 pm–11 pm** (cycling the **central LiFePO₄ container**). Smart daytime productive loads shrink costly battery size dramatically!',
    tblHeaders: ['Time Window', 'Dominant Load', 'Optimal Supply Path'],
    tblRows: [
      ['8 am – 4 pm', 'Cassava mills, barbers, welders, cold rooms', 'Direct Solar PV generation (minimal battery wear!)'],
      ['6 pm – 11 pm', 'Home LEDs, TVs, charging, streetlights', 'Central LiFePO₄ rack discharge'],
      ['Prolonged 4-Day Storm', 'Reserve low-SoC fallback (SoC <= 20%)', 'Automated Backup Diesel Gen auto-start (AGS) to 80%']
    ],
    sec2: 'Scheduling noisy grain milling strictly during sunny **9 am–3 pm daylight hours** cuts mini-grid battery Capex by over **40%**!',
    diagram: 'solar-pv-offgrid-wiring',
    takeaways: [
      'Shifting heavy productive-use motors into sunny 9 am–4 pm daylight hours allows direct PV supply and slashes battery Capex.',
      '24-hour hourly load curves—not flat daily averages—reveal true peak kVA inverter demand and battery dispatch needs.'
    ],
    qs: [
      { q: 'Why do solar mini-grid engineers actively encourage rural cassava mills, welders, and water pumps to operate primarily between 9 am and 3 pm?', opts: ['Motors spin backwards at night', 'Direct daytime sunshine powers heavy machinery straight from PV panels without needing huge expensive overnight batteries', 'NEPA lowers fees at noon', 'Wires stay shorter'], ans: 1, exp: 'Matching heavy productive daytime loads directly to solar generation maximizes efficiency and cuts storage cost.' },
      { q: 'What crucial engineering flaw occurs when sizing a mini-grid inverter strictly from total daily kWh ÷ 24 hours instead of checking hourly peak load curves?', opts: ['Panels overheat', 'Evening 7–9 pm simultaneous spikes vastly exceed the 24-hour flat average, tripping inverter overload immediately', 'Meters run backwards', 'Water freezes'], ans: 1, exp: 'Inverter kVA must cover instantaneous peak simultaneous load rather than 24h mean watts.' }
    ]
  },
  {
    w: 2,
    title: 'AC-Coupled vs DC-Coupled Large Solar Systems',
    subs: ['How DC-Coupled MPPTs Charge Batteries Efficiently', 'When AC-Coupled String Inverters Fit Large Existing Sites', 'Frequency-Shifting Control (50.2–52 Hz) Explained'],
    sum: 'Comparing DC-coupled vs AC-coupled architectures for scaling factories, campuses, and retrofits.',
    sec1: 'When building brand-new backup systems, **DC-Coupled** (`PV -> MPPT -> Battery -> Inverter`) converts power cleanly with minimal hops and charges even if batteries were completely flat! When retrofitting massive daytime rooftops (`100 kWp`) where power is consumed straight by daytime AC machines, **AC-Coupled** (`PV -> Grid-Tie String Inverter -> Building AC Bus <-> Bi-directional Battery Inverter`) shines—using **Frequency Shifting (`51 Hz+`)** to throttle string inverters smoothly when batteries hit 100%!',
    tblHeaders: ['Architecture', 'Best Fit', 'Signature Mechanism'],
    tblRows: [
      ['DC-Coupled (MPPT)', 'New off-grid / heavy night battery backup', 'Charges flat battery straight from morning sun ("black start"!)'],
      ['AC-Coupled', 'Massive daytime factories / adding batteries to old grid-tie', 'Uses frequency shifting (51–52 Hz) to throttle PV when battery full'],
      ['DC Efficiency Edge', 'PV -> Battery path skips extra AC-DC conversion', 'Saves ~5–8% charging loss into storage']
    ],
    sec2: 'Notice the **"Black-Start" limitation** of pure AC-Coupled sites: if batteries ever drain completely dead at 2 am, morning PV string inverters wait for a live AC grid wave to wake up—DC-coupled MPPTs wake flat batteries automatically at dawn!',
    takeaways: [
      'DC-coupled MPPT systems recover dead/blacked-out batteries cleanly at dawn and maximize PV-to-battery charging efficiency.',
      'AC-coupled designs excel for daytime-dominant campuses using grid-tie frequency shifting to regulate full battery states.'
    ],
    qs: [
      { q: 'What key operational advantage do DC-coupled MPPT charge controllers hold over pure AC-coupled setups after an accidental deep midnight blackout drains batteries totally flat?', opts: ['AC wires turn flexible', 'DC-coupled MPPTs wake up straight from morning rooftop sunshine to recharge flat batteries cleanly without needing an AC reference wave ("Black Start")', 'AC inverters produce DC waves', 'Panels glow indigo'], ans: 1, exp: 'AC-coupled string inverters stay asleep without an active AC waveform from grid or battery inverter.' },
      { q: 'In an off-grid AC-coupled solar system, how does the main Battery Inverter signal daytime AC String Inverters to throttle output down once batteries reach 100% full?', opts: ['Sends SMS text', 'Raises micro-grid AC frequency slightly (e.g., 51.0–52.0 Hz) triggering standard frequency-watt derating', 'Cuts main earth rod', 'Drops voltage to 50V'], ans: 1, exp: 'Frequency-shifting control provides seamless wireless throttling across the AC bus.' }
    ]
  },
  {
    w: 3,
    title: 'Solar Carports, Ground Mounts & Wind/Geotech Foundations',
    subs: ['Concrete Footings, Anchor Bolts & Uplift Calculations', 'Dual-Use Shaded School/Office Parking Carports', 'Drainage, Fencing & Weed Control Under Ground Arrays'],
    sum: 'Designing durable steel ground-mounted and shaded carport structures engineered against tropical storms.',
    sec1: 'When roofs are weak, asbestos-clad, or shaded, build **Ground-Mounted Arrays** or **Dual-Use Solar Carports** shading school buses and staff cars while generating clean kilowatts overhead! Keep lowest ground-mount edges **>= 0.8 m above earth** (preventing weed shading and monsoon mud splash), gravel the pad against weeds, and anchor posts in **reinforced concrete footings**!',
    tblHeaders: ['Ground / Carport Check', 'Standard', 'Protects Against'],
    tblRows: [
      ['Minimum Ground Clearance', '>= 0.8 m bottom edge (2.3 m+ carport)', 'Tall wet-season grass shading & mud splash on backsheets'],
      ['Concrete Pier Depth', 'Sized for local sandy/clay wind uplift', 'Tornado-squall overturning of wide sail-like arrays'],
      ['Row-to-Row Pitch', 'Check Dec 21 winter shadow length cleanly', 'Front array row shading rear row at 9 am–3 pm!']
    ],
    sec2: 'Check **inter-row shading angles**: space ground rows far enough apart that the front row’s morning/winter shadow never touches the base of Row 2!',
    takeaways: [
      'Maintain at least 0.8 m bottom clearance and weed-suppressed gravel beneath ground-mounted arrays.',
      'Calculate inter-row spacing cleanly so front panel rows never cast shadows onto rear rows.'
    ],
    qs: [
      { q: 'Why must ground-mounted solar arrays maintain at least ~0.8 metres clearance from lowest glass edge to bare soil alongside gravel ground cover?', opts: ['Goats charge phones easier', 'Prevents tall rainy-season grass/weeds shading bottom cells and blocks muddy rain splashback', 'Panels catch wind better', 'Cools inverters'], ans: 1, exp: 'Bottom-row grass shading triggers hot spots and cuts entire string output steeply.' },
      { q: 'When arranging 4 parallel ground rows of tilted solar tables behind one another, what geometric mistake slashes rear-row harvest?', opts: ['Using galvanized steel', 'Packing rows too close together so front rows cast shade across rear rows during lower sun angles', 'Facing South cleanly', 'Adding perimeter fence'], ans: 1, exp: 'Proper row-to-row pitch preserves unshaded sun windows year-round.' }
    ]
  },
  {
    w: 4,
    title: 'Advanced Inverter Fault-Code Diagnosis & Oscilloscope Basics',
    subs: ['Decoding Bus Overvoltage, Earth Leakage & Fan Faults', 'Testing Clean 50Hz Sine Waveforms Under Load', 'Safe Capacitor Discharge Before Board Servicing'],
    sum: 'Diagnosing deeper inverter internal alarms calmly and observing strict high-voltage DC capacitor safety.',
    sec1: 'Before opening ANY failed inverter chassis in an advanced workshop, remember a lethal hidden rule: **Big internal DC-Bus electrolytic capacitors store `400V+` minutes AFTER all breakers turn OFF!** Wait **10–15 minutes** and **verify `< 5V` across bus rails by multimeter** before touching any board! Learn core alarms: `Bus Overvoltage` = failing DC bus caps or cold PV surge; `Earth Fault` = pinched wet roof wire touching metal frame!',
    tblHeaders: ['Inverter Alarm', 'Primary Suspect Outside Unit', 'Safe Check'],
    tblRows: [
      ['Earth / Ground Fault', 'Rainwater entering nicked rooftop PV wire touching rail', 'Disconnect inverter; Megger PV+ & PV- to Earth rod'],
      ['DC Bus High / Surge', 'Cold Voc spike or dead battery dropping charge abruptly', 'Verify open Voc < limit; check loose battery fuse'],
      ['Internal Capacitor Wait', '400V DC lethal charge lingers after switch-off!', 'Wait 15 mins + measure 0–5V DC across bus terminals FIRST']
    ],
    sec2: 'Half of all "dead inverter" workshop tickets turn out to be **dead cooling fans or blown external battery fuses** rather than fried main boards!',
    takeaways: [
      'Always wait 10–15 minutes after isolating breakers and verify <5V on internal DC bus capacitors before servicing open inverters.',
      'Earth-fault alarms frequently trace back to moisture penetrating a nicked rooftop PV wire rather than internal board failure.'
    ],
    qs: [
      { q: 'After switching OFF all PV, Battery, and Grid breakers on a faulty 5 kVA inverter, why MUST a senior technician still wait 10–15 minutes and verify <5V by multimeter before touching internal circuit boards?', opts: ['Copper stays warm', 'Large internal DC-bus capacitors hold lethal 350V–450V charges well after external power is cut', 'LCD screen stays blue', 'Fuses re-close'], ans: 1, exp: 'Verifying capacitor discharge prevents fatal shocks during bench repair.' },
      { q: 'Following heavy overnight rain, a hybrid inverter trips with an "Earth Insulation Fault" every time morning sun hits the roof. What is the likeliest root cause?', opts: ['Clouds block sun', 'Rainwater seeped into a chafed/cracked rooftop PV cable or damp junction box leaking DC to the earthed metal frame', 'Battery full', 'AC plugs clean'], ans: 1, exp: 'Wet damaged PV insulation creates leakage paths to grounded array rails.' }
    ]
  },
  {
    w: 5,
    title: 'Sizing Industrial Boreholes, Flour Mills & AC Soft-Starters',
    subs: ['Why 3-Phase VFDs (Variable Frequency Drives) Slash Pump Startup Surges', 'Dedicated Solar Pump Inverters With MPPT', 'Calculating Hydraulic Flow Rate (Head × Daily Litres)'],
    sum: 'Eliminating crushing motor startup surges cleanly using Variable Frequency Drives (VFDs) on solar pumps and mills.',
    sec1: 'Plugging an ordinary **2 HP AC borehole pump** directly onto an off-grid inverter pulls **`6,000W+` locked-rotor startup surge** for 2 seconds—often crashing small inverters! Adding a **Solar Pumping VFD (Variable Frequency Drive)** ramps motor frequency smoothly **`0 Hz -> 50 Hz`** over 5 seconds—eliminating startup surge completely while adjusting speed smoothly to cloud cover!',
    tblHeaders: ['Motor Control Tech', 'Startup Surge', 'Cloud Behaviour'],
    tblRows: [
      ['Direct On-Line (DOL) AC Switch', '4× – 6× crushing surge (trips inverters!)', 'Stalls abruptly when clouds reduce volts'],
      ['Solar Pumping VFD', '~1.1× gentle smooth soft-start ramp', 'Slows flow gracefully from 50Hz to 32Hz in light clouds without tripping!'],
      ['Total Dynamic Head (TDH)', 'Well water depth + tank height + pipe friction', 'Determines required Pump kW & Solar array Watts!']
    ],
    sec2: 'Remember **Total Dynamic Head (TDH)**: depth to water + elevated tower height + pipe bends—underestimating TDH leaves farm tanks trickling dry!',
    takeaways: [
      'Variable Frequency Drives (VFDs) eliminate destructive 5× motor startup surges and adapt pumping speed smoothly to changing sunlight.',
      'Accurate solar pump sizing requires calculating Total Dynamic Head (vertical lift + elevation + pipe friction losses).'
    ],
    qs: [
      { q: 'How does using a Solar VFD (Variable Frequency Drive) solve the massive startup surge problem of a 3-HP borehole motor?', opts: ['Uses thicker tyres', 'Smoothly ramps voltage and frequency upward from 0 Hz to 50 Hz, cutting locked-rotor surge down cleanly', 'Connects motor straight to battery', 'Heats bore water'], ans: 1, exp: 'Soft-start VFD ramping prevents catastrophic current inrush spikes.' },
      { q: 'Why does a 100-metre deep borehole need a significantly larger solar array than a 15-metre shallow well delivering the exact same daily litres?', opts: ['Deep water weighs double per cup', 'Greater vertical lift (Total Dynamic Head) demands much higher mechanical hydraulic work per litre pumped', 'Shallow pipes use copper', 'Sun dims underground'], ans: 1, exp: 'Hydraulic power scales directly with Flow Rate × Total Dynamic Head.' }
    ]
  },
  {
    w: 6,
    title: 'Energy Efficiency Audits: Cutting Client Bills Before Sizing Solar',
    subs: ['Why Efficiency Always Beats Buying Extra Batteries!', 'Inverter Air Conditioners vs Old Fixed-Speed ACs', 'Drafting Clean Appliance Upgrade Savings Sheets'],
    sum: 'Applying "Negawatt" energy-efficiency audits before quoting solar—saving clients millions in excess battery Capex.',
    sec1: 'Smart consultants follow the **"Efficiency First" rule**! Replacing 12 old `60W` tube fluorescents with `18W` LEDs, swapping a worn `400W` chest freezer for a modern `110W` DC/inverter freezer, or upgrading an old noisy non-inverter AC to an **Inverter AC** cuts required solar battery cost by **`₦1,500,000+`** cleanly—making solar affordable for twice as many Nigerian households!',
    tblHeaders: ['Appliance Swap', 'Old Watt Draw', 'Modern Efficient Swap (Huge Solar Savings!)'],
    tblRows: [
      ['Lighting (10 rooms)', '10 × 60W = 600W', '10 × 10W LED = 100W (Saves 500W continuously!)'],
      ['1.5 HP Cooling', 'Non-inverter AC 1,600W spike', 'Inverter AC throttles softly down to ~550–700W steady!'],
      ['Water Heating', '2,000W Electric Tank Heater', 'Solar Thermal or LPG heater -> keeps inverter cool!']
    ],
    sec2: 'One **₦150,000 efficient appliance upgrade** routinely eliminates **₦600,000 of unnecessary battery bank capacity**!',
    takeaways: [
      'Conducting an appliance efficiency audit first shrinks required PV and battery budgets far cheaper than oversizing solar around wasteful gear.',
      'Inverter ACs and DC-inverter refrigeration avoid harsh startup spikes and sip power gently once cooled.'
    ],
    qs: [
      { q: 'Why do top Nigerian solar engineers audit old bulbs, fridges, and ACs for efficiency upgrades BEFORE finalizing battery bank kWh size?', opts: ['Stores offer free TVs', 'Spending modestly on LEDs and inverter-compressor appliances slashes total kWh demand, saving vastly larger amounts on batteries and panels', 'Old plugs burn copper', 'Solar dislikes white bulbs'], ans: 1, exp: 'Every saved Watt reduces downstream panel, controller, inverter, and battery Capex simultaneously.' },
      { q: 'How do modern "Inverter" air conditioners behave more cleanly on solar hybrid systems than legacy fixed-speed ACs?', opts: ['Run on diesel inside walls', 'Modulate compressor speed softly downward once cool without brutal recurring 3× restart current spikes', 'Use 12V DC sockets', 'Blow hot steam outdoors'], ans: 1, exp: 'Variable-speed inverter compressors eliminate jarring on/off surge peaks.' }
    ]
  },
  {
    w: 7,
    title: 'Nigerian Standards, Regulatory Ethics & Green Certification',
    subs: ['NEMSA / SON Quality Standards for Imported Solar Gear', 'Spotting Fake Repainted Batteries & Underspec Panels', 'NAPTIN / COREN Apprentice Pathways'],
    sum: 'Protecting clients from counterfeit panels and repainted batteries through SON verification and Nigerian certification standards.',
    sec1: 'Fake solar gear destroys public trust across markets! Watch out for **over-labelled panels** (tiny `1.2 m²` glass stamped fake `"450W"`—real 21%-efficient 450W needs ~`2.1 m²`!), **repainted used batteries** sold as new, and lightweight aluminum-clad fake `"copper"` cables (`CCA`) that melt under load! Source strictly from **SON-certified suppliers** with verifiable flash-test serial reports.',
    tblHeaders: ['Counterfeit Red Flag', 'Physical Reality Check', 'Why Deadly / Costly'],
    tblRows: [
      ['Tiny "450W" Panel', 'Sunlight delivers max 1,000 W/m² × ~21% eff ≈ 210W/m²!', 'A 1.0 m² panel physically CANNOT exceed ~220W on Earth!'],
      ['Fake Copper (CCA Cable)', 'Scrape wire strand tip—silvery white aluminium core!', 'High resistance heats lugs dangerously; snaps when bent!'],
      ['Repainted "220Ah" Battery', 'Suspiciously light weight & scratched terminal lead', 'Lead weighs heavy (~60+ kg for 220Ah tubular); light boxes mean missing plates!']
    ],
    sec2: 'Apply pure physics to spot fake panel stickers in 3 seconds: **`Max Possible Panel Watts ≈ Area (m²) × 220 W`**!',
    takeaways: [
      'Use physical area (~210–225 W/m² maximum) and battery weight checks to reject counterfeit over-labelled panels and hollowed batteries immediately.',
      'Scrape stranded cable tips to reject Copper-Clad Aluminium (CCA) imitations masquerading as pure copper.'
    ],
    qs: [
      { q: 'Using basic sunlight physics (~1,000 W/m² peak irradiance × ~22% commercial silicon cell efficiency), what immediately exposes a tiny 1.0 m × 1.0 m (1.0 m²) solar panel labelled "500W"?', opts: ['Wrong frame paint colour', 'Maximum realistic output for 1.0 m² of modern silicon is ~200–225W—making a "500W" claim physically impossible', 'Needs 24V label', 'Missing 5 MC4 plugs'], ans: 1, exp: 'Conservation of solar irradiance area limits genuine silicon module power density cleanly.' },
      { q: 'If an installer scrapes a single strand tip of suspiciously cheap red battery cable and sees bright silver aluminium inside a thin orange copper coat (CCA), what should they do?', opts: ['Double tape layers', 'Reject the counterfeit Copper-Clad Aluminium wire immediately—its higher resistance and brittleness overheat lugs', 'Grease with oil', 'Shorten by 10cm'], ans: 1, exp: 'High-current solar installations require genuine pure copper or tinned pure copper conductors.' }
    ]
  },
  {
    w: 8,
    title: 'Project Management: Site Survey to Clean Client Handover',
    subs: ['Conducting Accurate Tape-Measure & Shade Surveys', 'Coordinating Roofers, Masons & Electricians Cleanly', 'Handover Folder: SLD, Warranty Cards & Maintenance Calendar'],
    sum: 'Managing multi-day solar projects professionally from pre-visit checklist to punctual client training.',
    sec1: 'Great technical skill still stumbles if installation teams lose bolts or forget roofs! Follow a **4-Phase Project Rhythm**: **(1) Pre-Site Survey** (photograph DB board, rafters, cable route & GPS sun check); **(2) Prep Kit** (crimp lugs, torque wrench, PPE, SLD labels); **(3) Tidy Conduit Execution** (sweep dust, level trunking); **(4) Client 10-Min Walkthrough** showing emergency shutoff switches calmly!',
    tblHeaders: ['Phase', 'Key Deliverable', 'Prevents'],
    tblRows: [
      ['1. Site Survey', 'Measure roof pitch, DB space & cable metres +20%', 'Embarrassing 4 pm drive back to Alaba/Kano market for 5m cable!'],
      ['2. Neat Execution', 'Level spirit-leveled PVC/metal trunking + tidy labels', 'Dangling spaghetti wires hurting aesthetics & safety'],
      ['3. Client Training', 'Show emergency PV/Bat/AC shutdowns + WhatsApp tips', 'Panicked midnight calls over normal SBU mode!']
    ],
    sec2: 'Show the client’s household calmly where the **Main AC/Battery Emergency Off Switch** sits before collecting your final milestone check!',
    takeaways: [
      'Thorough site surveys measuring cable routes, rafters, and DB space prevent mid-job material shortages.',
      'Neatly level-mounted trunking and a calm 10-minute client shutoff training earn enthusiastic referrals.'
    ],
    qs: [
      { q: 'Why must a solar project lead measure exact conduit paths and photograph the client’s main Distribution Board during the initial Site Survey?', opts: ['Check wall colour only', 'Ensures accurate cable/breaker BOM ordering and identifies split-load DB space before installation morning arrives', 'Tests Wi-Fi speed', 'Replaces earth rods'], ans: 1, exp: 'Advance physical measurements eliminate mid-install delays and surprise compatibility issues.' },
      { q: 'What simple 5-minute gesture at project handover dramatically reduces unnecessary night support calls and boosts family safety?', opts: ['Hide inverter password', 'Walk the homeowner calmly through green backup vs heavy red sockets and point out the clear Emergency Shutdown breakers', 'Leave packing cartons outdoors', 'Skip SLD diagram'], ans: 1, exp: 'Informed homeowners operate backup limits smoothly and react calmly in emergencies.' }
    ]
  },
  {
    w: 9,
    title: 'Solar Entrepreneurship: Pricing Labour, Contracts & Growth',
    subs: ['Costing Technician Time, Transport & Warranty Reserves', 'Writing Clear Written Agreements & Milestone Invoices', 'Building Recurring Annual Maintenance Plans'],
    sum: 'Structuring sustainable solar contracting businesses with honest margins, written scopes, and service retainers.',
    sec1: 'Technical trades turn into thriving companies when business habits match craft excellence! Price jobs transparently: **Materials + Installation Labour (10–18% scope-dependent) + Logistics + Small Post-Install Support Buffer**. Always sign a **1-page Scope Agreement** listing exact brand/model numbers, deposit (`60–70%`), and handover (`30–40%`), plus offer optional **Annual Cleaning & Health Check Retainers**!',
    tblHeaders: ['Business Habit', 'Amateur Trap', 'Pro Contractor Standard'],
    tblRows: [
      ['Milestone Billing', 'Spending client hardware money on personal rent!', 'Buy verified hardware first; track material vs labour cleanly'],
      ['Written Spec Sheet', 'Verbal "I’ll bring good 5kVA" leading to bitter disputes', 'Specify exact panel Wp, inverter model & battery kWh upfront'],
      ['Annual Care Plan', 'Disappear after install day', 'Offer affordable biannual dawn wash + thermal torque checkups!']
    ],
    sec2: 'Recurring annual preventive-maintenance contracts provide steady predictable cashflow even during quiet sales months!',
    takeaways: [
      'Written contracts specifying exact equipment models, capacities, and exclusion terms protect both client and contractor.',
      'Offering scheduled biannual cleaning and torque maintenance generates reliable recurring income and spotless referrals.'
    ],
    qs: [
      { q: 'Why should an emerging Nigerian solar technician specify exact panel Wattage, battery kWh chemistry, and inverter model inside a written quote rather than agreeing verbally to "one strong solar setup"?', opts: ['Saves WhatsApp battery', 'Prevents painful post-install disputes by locking objective transparent deliverables both parties agree upon', 'Lowers panel temperature', 'Replaces earthing'], ans: 1, exp: 'Clear written technical scopes align client expectations with delivered assets.' },
      { q: 'How do proactive solar service companies turn one-off installations into steady multi-year recurring revenue?', opts: ['Delete customer phone numbers', 'Offer affordable scheduled cleaning, telemetry review, and terminal-torque maintenance contracts', 'Overcharge broken bulbs', 'Turn inverters off remotely'], ans: 1, exp: 'Preventive service retainers delight busy schools/businesses while stabilizing contractor income.' }
    ]
  },
  {
    w: 10,
    title: 'WAEC / NECO Solar PV Practical & Calculation Mastery Drill',
    subs: ['Multi-Step System Sizing Under Exam Time', 'Voc Cold Margins, Wire Drop (2×L) & Payback Drills', 'Interpreting Single-Line & Fault Scenarios'],
    sum: 'Focused SS 3 WAEC/NECO theory & calculation marathon covering every quantitative solar formula.',
    sec1: 'Drill all five core WAEC/NECO quantitative pillars cleanly: **(1)** `Wh -> Daily Budget (+ Idle Drain)`; **(2)** `Battery Ah = (Wh × Days) ÷ (V × DoD)`; **(3)** `PV Array = Wh ÷ (PSH × 0.72)`; **(4)** `Vdrop = (2 × I × L × 0.0175) ÷ A`; **(5)** `Payback = Capex ÷ Annual Savings`! Write formulas symbolically first—examiners award method points cleanly!',
    tblHeaders: ['Exam Drill Check', 'Exact Symbolic Anchor', 'Unit Trap Watch'],
    tblRows: [
      ['Energy vs Power', 'W = Power; Wh or kWh = Energy', '1 kWh = 1,000 Wh'],
      ['Wire Drop (DC)', 'Don’t forget 2 × L!', 'Check A in mm²; ρCu = 0.0175 Ω·mm²/m'],
      ['3-Phase Power', '230V L-N <-> 400V L-L', 'Verify single-phase balance across L1, L2, L3']
    ],
    sec2: 'Keep rough scratchpad estimates nearby: if sizing a fridge+TV home gives **`20,000W` array** or **`0.5 Ah` battery**, pause instantly—a decimal slipped!',
    takeaways: [
      'Writing full symbolic equations with clear units ensures maximum WAEC/NECO method credit.',
      'Sanity-check computed answers against realistic residential ranges to catch accidental 10× decimal slips.'
    ],
    qs: [
      { q: 'A clinic’s 48V solar bank must support 9,600 Wh nightly load using LiFePO₄ racks rated safely to 80% DoD. What minimum 48V Ah capacity satisfies this load?', opts: ['100 Ah', '200 Ah', '250 Ah (12,000 Wh ÷ 48V)', '500 Ah'], ans: 2, exp: 'Required gross storage = 9,600 ÷ 0.80 = 12,000 Wh -> 12,000 ÷ 48V = 250 Ah.' },
      { q: 'A DC pump draws 20A over a 15-metre one-way copper cable run (4 mm², ρ = 0.0175 Ω·mm²/m). Using Vdrop = (2 × I × L × ρ) ÷ A, what voltage drops across the wire?', opts: ['0.65 V', '1.31 V', '2.625 V', '5.25 V'], ans: 2, exp: '(2 × 20 × 15 × 0.0175) ÷ 4 = 10.5 ÷ 4 = 2.625 V!' }
    ]
  },
  {
    w: 11,
    title: 'Portfolio Defence: Presenting Your Capstone Solar Design',
    subs: ['Defending BOS Selection, Surge & Fire Logic', 'Auditing Peer Schematics for Missing Fuses/Earthing', 'Readiness for Industry Apprenticeships'],
    sum: 'Defending completed SS 3 solar design portfolios cleanly before peers and trade instructors.',
    sec1: 'Time to defend your **SS 3 Solar PV Blueprint** calmly! Present your site load profile, PSH sizing math, `2S/8S` cold-`Voc` check, wire gauge drop proof, **Single-Line Diagram**, and 3-year payback timeline. Invite classmates kindly to hunt missing fuses, backwards CT clamps, or unsafe DoD numbers—every question caught in class protects real roofs later!',
    tblHeaders: ['Defence Checklist', 'Examiner / Client Question', 'Confident Proof'],
    tblRows: [
      ['Voc Safety Proof', '"Why won’t Harmattan dawn fry your MPPT?"', 'Show Voc × 1.12 calculation strictly below MPPT ceiling'],
      ['Protection Proof', '"What stops lightning or roof short fires?"', 'Point to matched MC4s, gPV fuses, DC MCB, Type-2 SPD & copper earth'],
      ['ROI Honesty', '"When do batteries refresh & payback finish?"', 'Show diesel savings payback + honest Year 8–10 battery budget']
    ],
    sec2: 'Save your clean PDF Single-Line Diagram and sizing spreadsheet in your personal portfolio—employers love concrete technical designs from graduates!',
    takeaways: [
      'Confident technical defences back every component pick cleanly with physics calculations and safety standards.',
      'Archiving clean schematics and sizing models gives graduating apprentices immediate credibility in job interviews.'
    ],
    qs: [
      { q: 'During a peer review of a classmate’s solar schematic, you spot 4 parallel strings wired directly to one breaker with zero individual string fuses, plus a missing Earth connection on the SPD. What should you flag?', opts: ['Nothing—wires look tidy', 'Flag high back-feed fire risk on 4 parallel strings (needs gPV per-string fuses) and inoperable surge protection without dedicated low-resistance Earthing', 'Ask for brighter wall paint', 'Increase battery DoD to 100%'], ans: 1, exp: 'SPDs cannot shunt surges safely without an earth path, and 3+ parallel strings need individual fuses.' },
      { q: 'Which skill demonstrates genuine engineering maturity during a capstone project defence?', opts: ['Guessing random numbers confidently', 'Backing each inverter, wire gauge, and breaker decision transparently with verified calculations and honest trade-offs', 'Hiding heavy iron assumptions', 'Refusing peer questions'], ans: 1, exp: 'Quantified clarity and transparent risk awareness distinguish strong engineers.' }
    ]
  },
  {
    w: 12,
    title: 'SS 3 Solar PV Valediction: Clean Energy Builders for Nigeria',
    subs: ['Complete 6-Year Secondary Mastery Recap', 'Safety, Integrity & Zero-Shortcut Pledge', 'WAEC / NECO Distinction & Career Sendoff'],
    sum: 'Graduating SS 3 Solar PV Installation & Maintenance equipped for national trade exams and clean-energy careers.',
    sec1: 'Congratulations completing the full **2025 NERDC Solar PV Installation & Maintenance** journey! From lighting a first `12V LED` in JSS 1 to designing **500V HV hybrid schools**, **VFD borehole pumps**, **mini-grid load curves**, and **SON-verified fire-safe commissioning**, you hold one of Nigeria’s highest-demand practical trades. Never compromise on safety, honesty, or craftsmanship!',
    tblHeaders: ['Career Pillar', 'Core Commitment', 'Impact Ahead'],
    tblRows: [
      ['Uncompromised Safety', 'Real DC gear, matched MC4s, 30mA RCD, copper earth', 'Zero electrical fires; safe Nigerian families'],
      ['Engineering Rigour', 'PSH, 2×L drop, cold Voc, BMS & efficiency first', 'Systems thriving reliably 10+ years'],
      ['Ethical Craft', 'Reject CCA/fake panels; honest BOMs; recycle cells', 'Clean air, thriving shops & respected career!']
    ],
    sec2: 'Go earn top distinction in WAEC/NECO and power bright, silent, clean classrooms, clinics, and industries across Nigeria!',
    takeaways: [
      'Electrical safety, verified components, quantitative sizing, and honest client care define elite solar engineers.',
      'Solar PV mastery unlocks direct self-employment, mini-grid careers, and further electrical/renewable engineering study.'
    ],
    qs: [
      { q: 'Which lifetime pledge best honours everything learned across the JSS 1–SS 3 Solar PV Installation and Maintenance curriculum?', opts: ['Cut protection costs to win cheap bids', 'Verify genuine copper/SON gear, calculate loads and Voc/drop accurately, enforce DC/earth safety without shortcuts, and educate clients honestly', 'Run 12V banks on 10kVA inverters', 'Dump spent batteries outdoors'], ans: 1, exp: 'Integrity and disciplined electrical safety sustain both human lives and thriving careers.' },
      { q: 'Why does Solar PV Installation & Maintenance rank among Nigeria’s highest-impact practical skills for graduating SS 3 youths?', opts: ['Panels never need cleaning', 'Combines abundant tropical sunshine with urgent household, clinic, farm, and industrial demand for clean reliable power', 'Eliminates mathematics', 'Runs without tools'], ans: 1, exp: 'Clean energy addresses real nationwide productivity gaps with scalable entrepreneurship.' }
    ]
  }
];

export const TRADE_SOLAR_SS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('solar', 'Solar PV Installation and Maintenance', 'SS 1', '2nd Term', SS1_T2),
  ...buildTermTopics('solar', 'Solar PV Installation and Maintenance', 'SS 2', '2nd Term', SS2_T2),
  ...buildTermTopics('solar', 'Solar PV Installation and Maintenance', 'SS 3', '2nd Term', SS3_T2)
];
