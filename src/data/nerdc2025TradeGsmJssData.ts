import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const JSS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Hardware Workshop PPE, ESD Safety & Precision Toolkits',
    subs: ['Preventing Electrostatic Discharge (ESD) on Chips', 'Anti-Static Wrist Straps & Insulated Spudgers', 'Magnetic Screw Mats & Toolkit Care'],
    sum: '2025 NERDC foundational workshop safety protecting sensitive smartphone and PC microchips from static electricity and clumsy prying.',
    sec1: 'Dry Harmattan days build **3,000V–10,000V static charges** on your fingers without you feeling a spark—yet **100V** silently fries delicate smartphone RAM and CPU pins! Wear a **grounded ESD wrist strap**, lay repairs on an **anti-static silicone mat**, and pry delicate phone housings open strictly with **nylon/plastic spudgers** rather than metal screwdrivers!',
    tblHeaders: ['Workshop Tool', 'Correct Usage', 'Danger If Misused'],
    tblRows: [
      ['ESD Wrist Strap', 'Clamped on wrist + clipped to grounded metal pad', 'Dry static zap permanently damages motherboard ICs'],
      ['Nylon / Plastic Spudger', 'Pop battery plugs & phone clips gently', 'Steel screwdrivers gouge batteries -> lithium fire!'],
      ['Magnetic Screw Map', 'Arrange tiny 1.5 mm screws in exact phone pattern', 'Putting a long screw into a short motherboard hole ("Long Screw Damage")!']
    ],
    sec2: 'Golden Phone Repair Rule: **Keep screws mapped in exact positions**—driving a `2.8 mm` screw into a `1.4 mm` motherboard standoff crushes hidden copper traces below!',
    diagram: 'gsm-pcb-diagnostics',
    takeaways: [
      'Always wear ESD wrist protection during dry weather and disconnect internal batteries with plastic spudgers.',
      'Use a magnetic screw mat to return every micro-screw to its exact original depth.'
    ],
    qs: [
      { q: 'Why must phone and PC hardware apprentices pry battery connectors and screen clips using nylon plastic spudgers instead of metal flathead screwdrivers?', opts: ['Plastic turns brighter blue', 'Metal tools easily short adjacent motherboard pins or puncture lithium battery pouches causing fierce chemical fires', 'Nylon generates voltage', 'Screwdrivers dissolve'], ans: 1, exp: 'Non-conductive spudgers eliminate accidental shorts and pouch punctures.' },
      { q: 'What fatal motherboard flaw happens when a careless technician drives a longer phone frame screw into a shorter board standoff hole?', opts: ['Screen turns greener', 'Long Screw Damage tears through concealed PCB copper signal layers beneath the socket', 'Camera zooms further', 'Battery triples charge'], ans: 1, exp: 'Mapping exact screw lengths prevents piercing internal PCB traces.' }
    ]
  },
  {
    w: 2,
    title: 'Inside a Desktop Computer: Motherboard, CPU, RAM, PSU & SSD',
    subs: ['Identifying ATX/Micro-ATX Motherboard Slots', 'CPU Socket Cooling Paste & Fan Mounts', 'RAM Sticks, NVMe/SATA SSDs & Power Supply Units'],
    sum: 'Recognizing major desktop PC subsystems inside towers and understanding how they power and cool together.',
    sec1: 'Pop off a desktop tower side panel and map five clear subsystems: **(1) Motherboard** (central printed highway uniting everything); **(2) CPU** seated beneath a **heat sink + thermal paste + cooling fan**; **(3) RAM DIMMs** clicking squarely into notched latches; **(4) SSD/HDD storage**; and **(5) PSU (Power Supply Unit)** converting `230V AC` smoothly into `12V / 5V / 3.3V DC`!',
    tblHeaders: ['PC Component', 'Notch / Keyed Fit Rule', 'Service Tip'],
    tblRows: [
      ['CPU & Thermal Paste', 'Match gold corner triangle gently—zero brute force!', 'Thin pea-sized thermal paste fills microscopic cooler gaps'],
      ['RAM Stick (DDR4/DDR5)', 'Align center slot notch before pressing firm clicks', 'Dusty gold RAM pins cause classic "Fans Spin, Zero Display"!'],
      ['Power Supply (PSU)', 'Sealed mains unit—NEVER open PSU casing!', '24-pin ATX + 4/8-pin CPU power both must plug firm']
    ],
    sec2: 'NEVER force a RAM stick backward—every DDR generation shifts its tiny bottom notch so backwards insertion cannot clip unless slammed forcibly!',
    takeaways: [
      'Match gold triangle pins on CPUs and alignment notches on RAM modules without brute force.',
      'Never open sealed mains Power Supply Units—dangerous high-voltage capacitors remain inside even unplugged.'
    ],
    qs: [
      { q: 'What purpose does a tiny pea-sized dot of thermal paste serve between a desktop CPU’s metal lid and its aluminium heatsink?', opts: ['Glues chip forever', 'Fills microscopic air gaps cleanly so CPU heat transfers rapidly into the heatsink fins', 'Electrifies RAM', 'Silences keyboards'], ans: 1, exp: 'Air insulates badly; thermal compound maximizes heat conduction cleanly.' },
      { q: 'Why do desktop RAM slots feature an off-centre plastic key notch along the gold edge pins?', opts: ['Holds dust', 'Prevents backwards insertion and stops incompatible DDR generations fitting wrong boards', 'Cools motherboard', 'Speeds up fans'], ans: 1, exp: 'Keyed notches mechanically enforce proper orientation and generation fit.' }
    ]
  },
  {
    w: 3,
    title: 'Smartphone Anatomy: Display, Motherboard, Sub-Board & Battery',
    subs: ['Top Mainboard vs Bottom Charging Sub-Board', 'FPC Flex Ribbons & Coaxial Antenna Wires', 'Li-ion Pouch Safety & Battery Adhesive Strips'],
    sum: 'Mapping inside modern Android/iOS phones cleanly across mainboards, charging daughterboards, and flex cables.',
    sec1: 'Modern smartphones pack two tidy PCBs bridged by flat ribbon flexes: the **Top Mainboard** (CPU/SoC, NAND flash storage, RAM, cameras, SIM) and the **Bottom Sub-Board** (USB-C charging port, bottom mic, loudspeaker contacts) linked by a **Main Flex Ribbon** and thin round **Coaxial RF Antenna Wire**!',
    tblHeaders: ['Internal Zone', 'Holds What?', 'Care During Disassembly'],
    tblRows: [
      ['Top Logic Mainboard', 'SoC Processor, UFS Storage, PMIC & Cameras', 'Disconnecting battery flex is ALWAYS Step #1!'],
      ['Bottom Sub-Board', 'USB-C port, Primary Mic, Buzzer spring pins', 'Cheap replaceable module fixes 70% charging/mic issues!'],
      ['Battery Adhesive Pull Tabs', 'Stretch-release strips glued under pouch battery', 'Pull slowly flat—NEVER stab or bend a lithium battery with knives!']
    ],
    sec2: 'Notice how **USB-C charging faults** frequently fix in 15 minutes simply by replacing or cleaning the cheap **bottom Sub-Board** cleanly!',
    takeaways: [
      'Always disconnect the internal smartphone battery FPC flex FIRST before touching screen or camera connectors.',
      'Never bend, pry sharply, or puncture glued smartphone lithium pouch batteries with sharp metal blades.'
    ],
    qs: [
      { q: 'Right after opening the rear plastic cover and unscrewing the internal shield of a smartphone, which ribbon flex MUST a technician unplug FIRST?', opts: ['Earpiece speaker', 'The Battery FPC flex connector', 'Rear 50MP camera', 'Volume button ribbon'], ans: 1, exp: 'Cutting battery power immediately prevents blowing backlight or PMIC fuses while unplugging other flexes.' },
      { q: 'On most modern Android smartphones, why are USB-C charging port and bottom microphone repairs cleaner and safer than decades ago?', opts: ['Phones lack chargers', 'Charging ports sit modularly on a small separate bottom Sub-Board connected via simple ribbon flex', 'Soldering irons vanished', 'Screens float loose'], ans: 1, exp: 'Modular daughterboards localize port wear away from the expensive main SoC logic board.' }
    ]
  },
  {
    w: 4,
    title: 'Preventive PC Care: Harmattan Dust, Cooling & Thermal Health',
    subs: ['Why Caked Dust Turns Laptops Into Boiling Hot Bricks', 'Safe Blower/Brush Fan Hold Rule', 'Cleaning Laptop Keyboards & Hinges Gently'],
    sum: 'Extending school and home computer lifespans safely by cleaning dusty cooling vents without spinning fans wildly.',
    sec1: 'In dusty Nigerian classrooms, cooling fans suck fine Harmattan silt straight into tight copper heatsink fins—forming a thick grey felt blanket that overheats processors until laptops shut off unexpectedly! Before blasting compressed air or electric blowers into a laptop vent, **hold the fan blades gently still with a wooden toothpick** so overspinning doesn’t burn fan bearings or send reverse voltage back into the motherboard!',
    tblHeaders: ['Maintenance Step', 'Correct Safe Practice', 'Harmful Mistake'],
    tblRows: [
      ['Blowing Out Dust', 'Block fan blades gently with toothpick while blowing', 'Spinning fan screaming at 30,000 RPM burns bearing/MOSFET!'],
      ['LCD Screen Wipe', 'Damp microfibre slightly with distilled/screen mist', 'Spraying runny glass cleaner straight onto screen edges!'],
      ['Laptop Hinge Lift', 'Lift lid strictly from top-centre bezel', 'Pulling one upper corner twists & cracks brittle hinge plastics!']
    ],
    sec2: 'Tell every classmate: **Lift laptop lids gently from the middle**—corner pulling snaps expensive screen hinges inside one term!',
    takeaways: [
      'Hold cooling fan blades gently stationary before blowing Harmattan dust out of heatsink fins.',
      'Open laptop screens from the top centre rather than pulling one corner to protect hinges and LCD panels.'
    ],
    qs: [
      { q: 'Why should technicians gently brace cooling fan blades with a non-conductive toothpick before blasting dust out with an air blower?', opts: ['Blades change colour', 'Free-spinning overspeed ruins delicate fan bearings and induces harmful back-EMF voltage spikes into motherboard fan headers', 'Dust sticks tighter', 'Keyboards lock'], ans: 1, exp: 'Mechanical overspinning damages sleeve bearings and acts like a small spinning generator.' },
      { q: 'Which liquid mistake destroys laptop displays cleanly when enthusiastic helpers clean screens?', opts: ['Dry soft microfibre wipe', 'Spraying dripping liquid cleaner directly onto glass so drops seep inside bottom LCD driver flexes', 'Light dampened cloth mist', 'Distilled water dot'], ans: 1, exp: 'Liquid trickling down behind bottom bezels shorts delicate display COF driver chips permanently.' }
    ]
  },
  {
    w: 5,
    title: 'Cleaning Phone Charging Ports, Speakers & Water-Drop First Aid',
    subs: ['Clearing Pocket Lint Safely From USB-C / Lightning Ports', 'Gentle Mesh Brushing for Muffled Earpieces', 'Correct Immediate Action for Dropped-in-Water Phones (No Rice!)'],
    sum: 'Fixing "loose charger" lint blockages safely and debunking the damaging wet-rice myth cleanly.',
    sec1: 'Before blaming a broken charging port on a phone that needs "wiggling", peek inside with a flashlight! Compacted pocket lint stops plugs clicking flush! Pick it gently out sideways with a **thin carved wooden toothpick or ESD plastic pick** (avoid bending the fragile centre USB-C tongue!). And if a phone drops in water: **Power OFF immediately**, **do NOT plug a charger**, **skip raw dusty rice** (rice starch + dust muddies speakers & delays drying while motherboard corrodes!), and take cleanly for warm-air drying + **99% Isopropyl Alcohol (IPA)** board cleaning!',
    tblHeaders: ['Common Repair', 'Safe Practice', 'Damaging Myth'],
    tblRows: [
      ['Lint-Blocked USB-C Port', 'Gentle plastic/wood pick around outer edges', 'Scraping hard metal pins across centre wafer contacts!'],
      ['Muffled Speaker Mesh', 'Soft dry toothbrush + tiny touch 99% IPA on downward-held mesh', 'Poking sewing needles straight through speaker membrane!'],
      ['Wet Phone Rescue', 'Power OFF fast; disconnect battery if removable; professional IPA wash', 'Leaving wet in uncooked dusty rice for 3 days while battery corrodes board!']
    ],
    sec2: 'Never poke sharp safety pins into speaker grilles—one poke tears thin Mylar speaker diaphragms permanently!',
    takeaways: [
      'Compacted pocket lint cleared gently with a thin plastic/wooden pick resolves many "loose charging" phone complaints safely.',
      'Power off liquid-spilled phones immediately and avoid raw rice; swift battery disconnection and IPA cleaning stop galvanic corrosion.'
    ],
    qs: [
      { q: 'Why do modern GSM technicians warn users NOT to bury a water-soaked sealed smartphone in raw kitchen rice and wait 3 days?', opts: ['Rice cools batteries', 'Rice barely dries sealed interiors while rice starch clogs ports and connected internal battery power aggressively corrodes copper traces rapidly', 'Rice bends glass', 'Water boils inside'], ans: 1, exp: 'Time under live battery voltage drives electrolytic corrosion far faster than rice absorbs vapour.' },
      { q: 'When a USB-C charger cable refuses to click firmly and keeps slipping out, what harmless blockage should a technician check with a flashlight first before unsoldering the port?', opts: ['Dead CPU', 'Hard compacted pocket lint packed against the very back of the charging port housing', 'Corrupted OS', 'Broken wallpaper'], ans: 1, exp: 'Compressed lint blocks plug latches from seating fully onto port pins.' }
    ]
  },
  {
    w: 6,
    title: 'Using a Digital Multimeter on Phones & PC Power Lines',
    subs: ['Testing Battery Resting Volts (3.7V–4.35V Smartphone Li-ion)', 'Checking 5V USB Charger Output & Cable Resistance', 'Testing Continuity Across Fuses & Power Switches'],
    sum: 'Measuring smartphone lithium batteries, USB chargers, and broken cables safely using beginner multimeter modes.',
    sec1: 'A healthy **single-cell smartphone Li-ion battery** sits around **`3.7V–4.35V DC`** (below **`3.0V`** it drops into deep sleep and phones show zero life even when plugged in briefly!). Test charger bricks safely (`5.0V–5.2V` resting USB), and check dead desktop power buttons cleanly with **Continuity Beep (`🔊`)** when button is pressed!',
    tblHeaders: ['Test Target', 'Multimeter Dial', 'Healthy vs Fault Clue'],
    tblRows: [
      ['Phone Battery', 'DC Volts (20V)', '3.7V–4.2V normal; < 2.9V = deeply flat sleeping cell!'],
      ['5V Charger Output', 'DC Volts (20V)', '~5.0V–5.2V steady; < 4.5V = weak dying charger brick!'],
      ['PC Front Power Switch', 'Continuity (🔊) unplugged', 'Quiet idle -> Beeps ONLY while thumb holds power button!']
    ],
    sec2: 'Never charge a swollen puffy smartphone battery—dispose safely and replace immediately because punctured puffed cells burst into flame!',
    takeaways: [
      'A smartphone Li-ion battery resting below ~3.0V enters protection under-voltage sleep and may take a gentle boost to wake.',
      'Swollen puffy pouch batteries must always be replaced safely and never forced down or punctured.'
    ],
    qs: [
      { q: 'When probing an unplugged smartphone Li-ion battery cleanly with a DC multimeter, what resting reading indicates the battery is deeply over-discharged into protection sleep?', opts: ['3.85 V', '4.20 V', 'Below ~2.8 V (e.g., 1.9 V or 0 V tripped BMS)', '12.6 V'], ans: 2, exp: 'Healthy phone lithium cells range roughly 3.6V–4.3V; <2.8V triggers protection cutoff.' },
      { q: 'If a desktop PC refuses to start when pressing the front case button, how can an apprentice test the physical front button switch safely with the mains cord unplugged?', opts: ['Measure 230V AC on wall', 'Set multimeter to Continuity across the removed front-panel switch pins—it should beep ONLY while pressed', 'Pour IPA inside PSU', 'Short CPU socket'], ans: 1, exp: 'Momentary power buttons close continuity solely during press action.' }
    ]
  },
  {
    w: 7,
    title: 'PC Storage Upgrades: Installing SSDs & Migrating OS Cleanly',
    subs: ['SATA 2.5" SSD vs M.2 NVMe Speed Leap', 'Adding Extra RAM & Matching DDR4/DDR5 Speeds', 'Creating Bootable Windows/Linux USB Installers'],
    sum: 'Transforming sluggish school HDD laptops into crisp responsive machines with SSD + RAM upgrades.',
    sec1: 'Replacing an old spinning mechanical **5400 RPM HDD** with even a modest **256 GB SSD** (SATA 2.5" or thumb-sized **M.2 NVMe**) speeds up Windows/Linux boot time by **5×–8×**! Before cloning or clean-installing an OS from a **Bootable USB Drive** (`Rufus` / `Ventoy`), back up the owner’s **`Documents`, `Desktop`, and `Pictures` FIRST**!',
    tblHeaders: ['Upgrade / Tool', 'Key Compatibility Check', 'Performance Boost'],
    tblRows: [
      ['2.5" SATA vs M.2 NVMe SSD', 'Check physical slot—NVMe keys differ from M.2 SATA!', 'Drops OS boot from 2 mins down to 12 seconds!'],
      ['RAM Addition', 'Check DDR3L vs DDR4 vs DDR5 + max GB limit', 'Stops Chrome/spreadsheet freezing with 10+ tabs'],
      ['Bootable USB + Backup', 'Save Desktop/Docs BEFORE formatting disk!', 'Prevents wiping priceless student/family files!']
    ],
    sec2: 'NEVER format a customer’s drive before verifying they physically inspected and confirmed their backup folder copy!',
    takeaways: [
      'Upgrading from spinning HDD to SATA/NVMe SSD is the highest-impact performance revival for older school computers.',
      'Always verify intact user data backups cleanly before wiping or reinstalling any operating system.'
    ],
    qs: [
      { q: 'Which single hardware upgrade revives a slow, 3-minute-booting older school laptop dramatically for the lowest budget?', opts: ['Painting lid matte black', 'Swapping the mechanical spinning hard drive (HDD) for a Solid State Drive (SSD)', 'Buying a larger mouse pad', 'Removing cooling fan'], ans: 1, exp: 'Eliminating mechanical platter seek delays transforms OS startup and application responsiveness.' },
      { q: 'Before booting a clean OS installer USB to reformat a client’s buggy computer, what sacred non-negotiable step comes first?', opts: ['Snap CPU pins straight', 'Back up all important user files cleanly to an external drive and confirm nothing crucial sits inside Downloads/Desktop', 'Shake tower gently', 'Clear BIOS clock'], ans: 1, exp: 'Unbacked formatting wipes priceless academic, business, and family records permanently.' }
    ]
  },
  {
    w: 8,
    title: 'BIOS / UEFI Configuration, Boot Order & CMOS Resets',
    subs: ['Accessing Setup Keys (F2, F10, F12, Del)', 'Setting USB First in Boot Order & Secure Boot Basics', 'Fixing "Invalid System Date" via CR2032 CMOS Coin Battery'],
    sum: 'Navigating pre-boot BIOS/UEFI firmware menus and replacing dead CR2032 CMOS coin batteries cleanly.',
    sec1: 'When a desktop boots crying **`CMOS Checksum Error — Press F1 to Continue`** and shows year **`2009`** (breaking HTTPS websites automatically!), the tiny **CR2032 3V lithium coin cell** clipped onto the motherboard is dead! Swap in a fresh **CR2032** (`3.0V+`), set date/time cleanly inside **UEFI/BIOS (`F2` / `Del`)**, and learn **Boot Menu keys (`F12` / `F9`)** to boot recovery USB sticks smoothly!',
    tblHeaders: ['Firmware Symptom', 'Root Cause', 'Fast Fix'],
    tblRows: [
      ['Wrong Year ("2008") + HTTPS SSL Errors', 'Dead CR2032 3V CMOS coin battery', 'Replace CR2032 cell & save exact current date in BIOS!'],
      ['Boot Device Not Found', 'Loose SATA data cable or changed UEFI/Legacy mode', 'Reseat drive cable & verify UEFI AHCI boot mode'],
      ['Booting Installer USB', 'Tap One-Time Boot Menu key (F12/Esc/F9)', 'Select UEFI USB Partition cleanly without breaking permanent order']
    ],
    sec2: 'Notice why **dead CMOS dates break Google/HTTPS browsing**: browser TLS certificates look "not valid yet / expired" if system clock thinks it’s 2005!',
    takeaways: [
      'A dead CR2032 CMOS coin battery resets motherboard clocks and causes mysterious HTTPS certificate errors until replaced.',
      'One-Time Boot Menu keys (F12/F9/Esc) boot diagnostic USBs smoothly without permanently altering hard-drive boot priority.'
    ],
    qs: [
      { q: 'Why does a dead CR2032 CMOS coin cell causing a desktop’s clock to reset back to year 2008 break modern HTTPS websites in Chrome?', opts: ['Chrome dislikes odd numbers', 'TLS website security certificates validate current dates—making modern 2026 certificates appear invalid in 2008!', 'RAM freezes', 'USB ports lose 5V'], ans: 1, exp: 'Accurate system real-time clock (RTC) is required to validate TLS certificate validity windows.' },
      { q: 'Which firmware utility configures USB boot order, fan speeds, and hardware virtualization BEFORE Windows or Linux starts loading?', opts: ['WordPad', 'BIOS / UEFI Setup Firmware', 'Control Panel Sound', 'Google Chrome'], ans: 1, exp: 'Motherboard BIOS/UEFI initializes hardware and selects the bootable OS loader.' }
    ]
  },
  {
    w: 9,
    title: 'Android Software Troubleshooting: Safe Mode, Cache & Reset Rules',
    subs: ['Testing Suspicious Slowdowns in Android Safe Mode', 'Why Wiping Cache Helps Without Deleting Photos', 'Checking FRP (Google Lock) Before Factory Resetting!'],
    sum: 'Solving phone lag and buggy third-party apps calmly while preventing accidental Google FRP account locks.',
    sec1: 'Before erasing a sluggish Android phone complaining of weird pop-up ads, hold **Power -> Press-and-Hold "Power Off"** to enter **Android Safe Mode**! If pop-ups disappear cleanly in Safe Mode, a shady downloaded third-party app—NOT hardware—caused it! And **CRITICAL TRADE WARNING:** Before performing ANY Factory Reset, **remove/sign out the owner’s Google/Apple ID cleanly FIRST**, or **FRP (Factory Reset Protection)** locks the erased phone completely demanding old forgotten passwords!',
    tblHeaders: ['Software Step', 'Safe Purpose', 'Crucial Warning'],
    tblRows: [
      ['Android Safe Mode', 'Temporarily disables all downloaded 3rd-party apps', 'Proves cleanly whether problem is rogue app vs OS/hardware!'],
      ['Free Storage (>= 15% Free)', 'Android freezes badly at 99% full storage!', 'Clear WhatsApp duplicate memes/videos before resetting!'],
      ['Remove Google / iCloud ID First', 'Avoids anti-theft FRP Activation Lock', 'Never factory-reset a phone whose owner doesn’t know their Google/Apple credentials!']
    ],
    sec2: 'Checking **Storage Used (`98% Full!`)** solves half of all "frozen glitching WhatsApp phone" walk-ins in 5 minutes with zero wiping needed!',
    takeaways: [
      'Android Safe Mode isolates buggy or adware third-party apps rapidly without erasing personal user data.',
      'Always verify or cleanly remove active Google/Apple accounts (with owner proof!) before factory resets to prevent FRP lockouts.'
    ],
    qs: [
      { q: 'Why must a GSM technician ask the verified phone owner to confirm or sign out their Google/iCloud account BEFORE running a Factory Reset?', opts: ['Speeds Wi-Fi download', 'Anti-theft Factory Reset Protection (FRP) / Activation Lock will permanently block setup after wiping unless original credentials are entered', 'Saves battery %,', 'Turns screens bright'], ans: 1, exp: 'FRP protects stolen phones cleanly—forgetting verified owner sign-out traps legitimate repairs!' },
      { q: 'If annoying full-screen pop-up ads vanish completely while booting an Android device into Safe Mode, what does that prove?', opts: ['Screen glass cracked', 'One of the user’s recently installed third-party apps (not core Android OS or motherboard) is generating the adware', 'Battery died', 'SIM tray rusted'], ans: 1, exp: 'Safe Mode loads only factory system apps, cleanly isolating troublesome downloaded apps.' }
    ]
  },
  {
    w: 10,
    title: 'Replacing Phone Screens & Batteries Safely (Testing First!)',
    subs: ['Dry-Fit Testing Replacement LCD/OLED Screens Before Gluing!', 'B-7000 / T-7000 Frame Adhesive Cleanliness & Light Clamping', 'Calibrating & Checking Touch Dead Zones'],
    sum: 'Mastering the golden repair discipline: ALWAYS dry-test new screens completely BEFORE peeling protective glue liners!',
    sec1: 'Every seasoned GSM technician learns this once: **NEVER glue a brand-new replacement screen permanently into a phone frame before testing EVERY function!** Plug the new display flex gently while loose, connect battery, verify **zero dead touch rows** (drag an icon across every corner of the screen!), test **brightness slider**, **front camera/sensor**, and **earpiece**—ONLY THEN peel adhesive backing, apply thin even **T-7000/B-7000** glue along clean frame rails, and clamp gently with rubber bands!',
    tblHeaders: ['Screen Swap Stage', 'Pro Step', 'Costly Rookie Mistake'],
    tblRows: [
      ['1. Clean Old Frame', 'Scrape dried broken glass shards flat inside frame lip', 'Leaving 1 tiny glass shard cracks the brand-new screen on clamp!'],
      ['2. Pre-Glue Dry Test', 'Plug loose screen -> test full multi-touch & brightness', 'Gluing fast -> finding a dead row -> supplier voids warranty after glue!'],
      ['3. Gentle Adhesive Clamp', 'Thin bead on perimeter rail ONLY (avoid prox sensor!); elastic bands', 'Over-gluing floods backlight streaks; C-clamps shatter fresh glass!']
    ],
    sec2: 'Scrape EVERY microscopic shard of old glass from frame corners carefully—even **one speck left under a new OLED cracks it immediately** when gently clamped!',
    takeaways: [
      'Always perform a thorough pre-installation touch, brightness, and sensor test BEFORE removing protective films or gluing a replacement screen.',
      'Clean every trace of dried old glass shards and old glue out of the mid-frame lip to prevent instant pressure cracks.'
    ],
    qs: [
      { q: 'Why do phone screen suppliers void replacement LCD/OLED warranties immediately if technicians tear off protective films and glue the panel BEFORE testing it?', opts: ['Glue smells bitter', 'Pre-glue dry testing detects rare transit defects immediately; once glued and torn off again, physical stress damages delicate flexes', 'Films conduct touch', 'Screens shrink'], ans: 1, exp: 'Clean dry-testing preserves supplier warranty protection and catches faults upfront.' },
      { q: 'What tiny overlooked debris left in a phone’s outer mid-frame frequently causes a brand-new replacement display to crack during gentle final assembly?', opts: ['Clean dry air', 'One tiny unscraped grain of old shattered screen glass hiding along the frame bezel corner', 'Soft nylon brush hair', 'Battery tape'], ans: 1, exp: 'Microscopic rigid glass fragments focus pinpoint clamp pressure straight onto the new panel edge.' }
    ]
  },
  {
    w: 11,
    title: 'Customer Data Ethics, Trust & Honest Repair Estimates',
    subs: ['Zero Snooping Into Client Photos, Messages or Banking Apps', 'Explaining Exact Faults & Clear Itemized Parts vs Labour', 'Checking IMEI Legality & Rejecting Stolen Devices'],
    sum: 'Practising strict privacy ethics, transparent repair quoting, and refusing stolen-device tampering.',
    sec1: 'Customers trust technicians with their most private digital lives—family photos, bank OTPs, and academic files! Follow **3 unbreakable Workshop Integrity Rules**: **(1) ZERO snooping** through personal galleries or chats while testing a fixed screen; **(2) Quote clear original vs aftermarket screen options honestly**; **(3) Refuse unlocking suspicious stolen phones cleanly!**',
    tblHeaders: ['Ethical Pillar', 'Clean Workshop Practice', 'Trust Breached If Violated'],
    tblRows: [
      ['Client Privacy', 'Ask owner to enter lock PIN ONLY when needed—or test via emergency/test menu!', 'Snooping galleries destroys reputation & breaks Cybercrimes privacy rules'],
      ['Honest Part Grades', 'Offer Original Pulled/OEM vs Affordable High-Copy clearly with price gap', 'Charging Original prices while secretly fitting dim thick copy LCDs!'],
      ['Anti-Theft Verification', 'Ask purchase receipt/ID matching owner before major account resets', 'Facilitating stolen phone fencing invites serious police prosecution']
    ],
    sec2: 'Honesty in parts grading ("Original OLED = ₦X; High-Copy LCD = ₦Y") turns first-time walk-ins into decades-long loyal clients!',
    takeaways: [
      'Never browse personal photos, chats, or banking apps on customer devices under repair.',
      'Be transparent about genuine OEM vs aftermarket replacement quality tiers and reject unverified stolen devices.'
    ],
    qs: [
      { q: 'When quoting a screen replacement where both a genuine OEM OLED and a cheaper aftermarket LCD exist, what practice earns enduring client trust?', opts: ['Secretly fit the cheapest LCD while charging full OEM price', 'Explain durability, brightness, and price differences clearly between both grades upfront so the client chooses knowingly', 'Claim glass grows back', 'Refuse giving any written receipt'], ans: 1, exp: 'Transparent multi-tier options eliminate post-repair disappointment and build lifelong credibility.' },
      { q: 'While testing touch accuracy on a repaired smartphone, what strict privacy rule must every workshop technician obey?', opts: ['Inspect personal WhatsApp photos', 'Test solely keypad/touch diagnostic grid cleanly without opening personal chats, galleries, or banking apps', 'Copy contacts list', 'Read SMS OTPs'], ans: 1, exp: 'Strict data confidentiality upholds professional ethics and legal privacy duties.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 1 Hardware & GSM Term 2 Synthesis',
    subs: ['ESD, Long-Screw Prevention, PC Parts & Phone Sub-Boards', 'USB-C Lint vs Rice Myth, SSD Upgrades & CR2032 CMOS', 'Safe Mode, Pre-Glue Dry Test & Privacy Ethics'],
    sum: 'Consolidating JSS 1 Term 2 computer hardware maintenance, GSM teardown safety, and repair ethics cleanly.',
    sec1: 'Wonderful progress in JSS 1 Term 2! You mastered **ESD protection & screw mapping**, desktop **CPU/RAM/SSD/PSU** anatomy, smartphone **top mainboard vs bottom sub-board**, **blocking fans before blowing Harmattan dust**, **wooden-pick lint fixes & rejecting wet rice**, **SSD speedups & CR2032 CMOS**, **FRP account checks**, and **pre-glue dry screen tests**!',
    tblHeaders: ['Repair Pillar', 'Golden Habit', 'Fatal Trap Avoided'],
    tblRows: [
      ['Disassembly', 'ESD strap + nylon spudger + Battery FIRST', 'Long Screw Damage & steel pouch fires'],
      ['PC & Maintenance', 'Hold cooling fans still; SSD + CR2032 swaps', 'Open PSU shocks & wet-screen drips'],
      ['GSM Craft & Ethics', 'Dry-test screens BEFORE glue; remove Google/iCloud safely', 'Rice corrosion & FRP bricking!']
    ],
    sec2: 'Moving into JSS 2, you’ll advance straight into **PC OS troubleshooting, DC power-supply current draw diagnosis, motherboard short tracking, and soldering micro-ports!**',
    takeaways: [
      'Disciplined battery-first disconnection, pre-glue screen dry tests, and user data privacy form the bedrock of Hardware & GSM craft.',
      'Solid mechanical awareness prepares JSS 1 trainees cleanly for JSS 2 soldering and multimeter board diagnostics.'
    ],
    qs: [
      { q: 'Which repair trio demonstrates textbook JSS 1 GSM & PC maintenance excellence?', opts: ['Steel spudgers, kitchen rice baths, glue screen untested first', 'ESD strap + battery flex disconnected first, pre-glue touch dry-test on clean scraped frame, and backing up files before SSD/OS rebuilds', 'Spin fans at max air speed, bypass CMOS clock, never check FRP', 'Open live PSUs with wet hands'], ans: 1, exp: 'Protecting boards from static, shorts, pressure shards, and data loss ensures reliable first-time fixes.' },
      { q: 'Which symptom points straight to replacing an inexpensive CR2032 coin battery on a school desktop motherboard?', opts: ['Keyboard spacebar sticks', 'System clock keeps resetting back to year 2005 on every unplug alongside HTTPS certificate errors', 'Printer runs low on cyan ink', 'Monitor stand wobbles'], ans: 1, exp: 'CMOS RTC batteries preserve BIOS settings and system date while AC mains is off.' }
    ]
  }
];

const JSS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'PC Diagnostics, Power-On Self Test (POST) & Phone Board Tracking',
    subs: ['Decoding Motherboard Beep Codes & Diagnostic LEDs', 'Tracing Phone Charging Paths (USB -> PMIC -> Battery)', 'Checking Standby Current Draw on Bench Power Supply'],
    sum: '2025 NERDC JSS 2 trade foundations in POST fault isolation, USB power rails, and systematic mobile diagnostics.',
    sec1: 'Stepping deeper in JSS 2! When a desktop turns ON with spinning fans yet **black monitor**, listen carefully for motherboard **BIOS Beep Codes** or inspect tiny **EZ-Debug LEDs (`CPU` / `DRAM` / `VGA` / `BOOT`)**! Meanwhile on phones, trace charging step-by-step: **5V USB-C Pin (`VBUS`) -> Over-Voltage Protection IC (`OVP`) -> Charging IC -> `4.2V` Battery Rail (`VBAT`)**.',
    tblHeaders: ['Symptom', 'Quick Diagnostic Tool', 'Likely Fault Zone'],
    tblRows: [
      ['PC Spins Fans + DRAM LED / 3 Beeps', 'Reseat & gently eraser-clean gold RAM contacts', 'Oxidized RAM edge or faulty DIMM slot!'],
      ['Phone Draws 0.00A on USB Meter', 'Check VBUS 5V across sub-board flex', 'Damaged USB-C port, popped main flex, or dead OVP IC'],
      ['Phone Pulls 1.8A Instantly Off-Button!', 'DC Bench Power Supply Current Check', 'Direct main rail short (leaky capacitor on VBAT/VCC_MAIN)!']
    ],
    sec2: 'Adding a cheap **USB Voltage/Current Doctor Meter (`₦4,000`)** reveals instantaneously whether a dark phone draws **`0.00A`** (open path), **`0.45A`** (boot/trickle), or **`1.80A+`** (dead short)!',
    diagram: 'gsm-pcb-diagnostics',
    takeaways: [
      'Diagnostic EZ-Debug LEDs and POST beep codes isolate dark-screen desktop failures to CPU, RAM, GPU, or Boot storage quickly.',
      'A simple inline USB Amp meter immediately separates open charging breaks (0.00A) from active normal charging (1.0–2.0A) or shorted rails.'
    ],
    qs: [
      { q: 'On a modern desktop motherboard, the fans spin briskly yet the monitor stays dark while the tiny "DRAM" EZ-Debug LED glows steady orange. What clean first check solves this most often?', opts: ['Replace keyboard', 'Unplug AC cord, reseat RAM sticks firmly, and clean dusty gold contacts gently', 'Cut SATA drive wires', 'Install new monitor glass'], ans: 1, exp: 'Reseating oxidized RAM strips clears most DRAM POST stops effortlessly.' },
      { q: 'If a non-charging smartphone connected via a healthy USB tester draws 0.00 Amps consistently, what does that indicate?', opts: ['Battery overfilled past 200%', 'Open circuit—either bad port pins, detached sub-to-main flex, or blown OVP/charging input block', 'Screen resolution too high', 'Wi-Fi switched off'], ans: 1, exp: 'Zero current draw confirms power is not reaching active charging/PMIC circuitry.' }
    ]
  },
  {
    w: 2,
    title: 'Soldering Mastery I: Iron Care, Flux, Solder Types & Tip Tinning',
    subs: ['Setting Soldering Iron Temperatures (320°C–360°C Lead / 370°C Lead-Free)', 'Why Rosin/No-Clean Flux Makes Shiny Joints', 'Wet Brass Sponge vs Wet Foam Tip Cleaning'],
    sum: 'Developing steady soldering iron control, proper flux chemistry, and tip longevity for micro-repairs.',
    sec1: 'Dry ugly grey lumpy solder blobs break inside weeks! The secret of glass-smooth joints isn’t hotter scorching irons—it’s **clean oxide-free tip + quality Rosin Flux**! Flux chemically dissolves invisible copper oxidation when heated so solder flows like bright mirror mercury onto pads in **2 seconds cleanly**!',
    tblHeaders: ['Soldering Rule', 'Correct Technique', 'Ruined Board Mistake'],
    tblRows: [
      ['Tip Cleaning', 'Dip/wipe lightly in Brass Wool sponge; always re-tin tip!', 'Scraping oxidized tips on sandpaper ruins protective iron plating!'],
      ['Heat Contact', 'Touch iron tip simultaneously to PAD + PIN for 1–2s -> feed solder', 'Melting solder ball onto iron tip first then smearing cold onto pad!'],
      ['Solder Alloy', 'Fine 0.5–0.8 mm rosin-core electronics solder', 'Using chunky thick plumbing solder or acid plumber flux!']
    ],
    sec2: '**NEVER use acidic plumbing solder paste** on phone/PC circuit boards—acid eats delicate micro-copper tracks away completely within months!',
    takeaways: [
      'Quality electronics flux dissolves metal oxides so solder wets pads smoothly without cold brittle joints.',
      'Clean soldering tips in brass wool (never files or sandpaper) and coat tips cleanly with fresh solder before shutting off.'
    ],
    qs: [
      { q: 'Why must phone and PC repairers strictly avoid cheap hardware-store acidic plumbing flux paste on electronics motherboards?', opts: ['Melts copper instantly', 'Corrosive acid residues slowly eat away microscopic PCB copper traces and component legs long after repair', 'Turns boards invisible', 'Blocks USB voltage'], ans: 1, exp: 'Electronics require safe rosin or no-clean electronics flux formulations cleanly washed with IPA.' },
      { q: 'What happens if an apprentice scrubs a black oxidized soldering iron tip vigorously with coarse sandpaper or a steel file?', opts: ['Tip heats twice better', 'Strips off the thin protective iron-plated shell exposing bare copper core that rapidly pits and dissolves', 'Turns solder silver', 'Saves electricity'], ans: 1, exp: 'Use brass wool sponges and tip-tinner compounds rather than abrasive grinding.' }
    ]
  },
  {
    w: 3,
    title: 'Replacing Damaged Micro-USB / USB-C Ports & Soldering Wires cleanly',
    subs: ['Desoldering Broken Ports Safely With Hot Air & Flux (No Pulling!)', 'Masking Nearby Plastic Mics & Connectors With Kapton Tape', 'Checking Every Solder Pin Under Loupe Magnification'],
    sum: 'Replacing ripped charging ports cleanly using Kapton heat-shielding, braid wick, and patient pad preservation.',
    sec1: 'Torn PCB pads happen when impatient beginners yank ports before ALL four anchor legs and tiny rear pins melt! Protect nearby plastic ribbon sockets and **bottom MEMS microphones** using amber **Kapton Heat-Resistant Tape**, apply generous flux, warm evenly with **Hot-Air Station (`~360°C–380°C`)** until port lifts effortlessly with zero tug, wick holes clean with **Copper Solder Braid**, and tack the new USB-C cleanly!',
    tblHeaders: ['Port Swap Step', 'Tool / Spec', 'Critical Guard'],
    tblRows: [
      ['Protect Nearby Parts', 'Amber Polyimide Kapton Tape', 'MEMS microphones die instantly if hot air or IPA floods their pinhole!'],
      ['Lift Old Port Safely', 'Wait until solder turns mirror liquid before gentle tweezer lift', 'Pulling 1 second early rips delicate PCB copper data pads!'],
      ['Pin Check', 'Check VBUS, D+, D-, CC1/CC2, GND under 10× magnifier', 'Verify no solder bridges shorted adjacent pins BEFORE plugging 5V!']
    ],
    sec2: '**GOLDEN MEMS MIC WARNING:** NEVER spray Isopropyl Alcohol (`IPA`) straight into tiny pinhole phone microphones—liquid swells the internal diaphragm permanently dead!',
    takeaways: [
      'Shield nearby plastic FPC sockets and sensitive MEMS microphones with Kapton tape before applying hot air.',
      'Wait until every anchor and signal pin liquefies fully before lifting old ports so delicate PCB pads never tear.'
    ],
    qs: [
      { q: 'Why is wrapping tiny nearby MEMS microphones and plastic flex sockets with amber Kapton tape vital before hot-air port replacement?', opts: ['Kapton increases heat', 'High-temp polyimide tape shields heat-sensitive plastics and fragile mic diaphragms from melting or scorching under hot air jets', 'Tape cleans USB pins', 'Doubles battery voltage'], ans: 1, exp: 'Kapton resists 350°C+ hot air cleanly while shielding adjacent surface components.' },
      { q: 'What common disaster occurs when a trainee tugs an old charging port upward with tweezers 2 seconds BEFORE rear signal pins fully melt?', opts: ['Port heats faster', 'Delicate PCB copper pads tear completely off the fibreglass motherboard ("lifted pads")', 'Battery turns 12V', 'Solder turns white'], ans: 1, exp: 'Zero-force lifting waits until solder wets uniformly across every pin.' }
    ]
  },
  {
    w: 4,
    title: 'DC Bench Power Supply Usage: Boot Currents & Short Detection',
    subs: ['Setting Current-Limited 4.0V Safely Before Powering Dead Phones', 'Interpreting Boot Current Signatures (0 mA -> 80 mA -> 400 mA+)', 'Safely Exposing Shorted Heating Parts'],
    sum: 'Diagnosing dead "no-power" mobile boards quantitatively using an adjustable CC/CV Bench Power Supply.',
    sec1: 'Plug a dead phone’s battery terminals onto a **Current-Limited DC Bench Supply (`4.0V`, max `2.0A`)** instead of guessing with raw batteries! Read the live needle/Amps BEFORE even pressing Power: **(1) Instant high current (`1.5A+` at `0s`)** = dead **Primary Rail Short**; **(2) `0.00A` idle, then stays `0.00A` when Power pressed** = broken power button or dead **PMIC**; **(3) Jumps `60 mA -> 180 mA -> 600 mA` oscillating** = CPU booting cleanly (just dark screen/backlight)!',
    tblHeaders: ['Current Signature (4.0V Bench)', 'Moment Tested', 'Diagnostic Meaning'],
    tblRows: [
      ['> 1.0 A immediately (before Power press!)', 'Standby off-state', 'Direct short on VBAT / VCC_MAIN capacitor or PMIC!'],
      ['Stays 0.00 A even holding Power button', 'Power key pressed', 'Broken power flex, torn line, or unpowered PMIC!'],
      ['Cycles 0.08A -> 0.45A -> 0.85A steadily', 'Power key pressed', 'Phone actually BOOTS! Check LCD/OLED screen or backlight circuit!']
    ],
    sec2: 'Notice how current curves tell **whether a "dead phone" is actually booting cleanly behind a dark broken screen** in literally 5 seconds!',
    takeaways: [
      'Current-limited 4.0V bench power supplies prevent fiery battery blowouts while exposing primary rail shorts safely.',
      'Rising cyclic boot currents (80 mA -> 500 mA+) with a black display prove the CPU boots and localize trouble to the display/backlight.'
    ],
    qs: [
      { q: 'A "completely dead" smartphone with a black screen connects to a 4.0V bench supply. Before pressing the Power button, the meter reads 0.00A; after holding Power for 2 seconds, current climbs steadily 0.09A -> 0.35A -> 0.72A -> 0.48A while staying black. What does this prove?', opts: ['Motherboard CPU is totally burned dead', 'The mainboard processor is actively booting Android/iOS normally—pointing the fault cleanly to the LCD/OLED panel, flex, or display backlight circuit', 'Charger port broke', 'Battery swollen'], ans: 1, exp: 'Healthy oscillating boot current profiles confirm functional SoC/PMIC power-up despite missing visuals.' },
      { q: 'What does an immediate 1.8A current spike BEFORE even touching the phone’s Power button signify on a 4.0V current-limited bench power supply?', opts: ['Normal healthy sleep', 'A severe direct short circuit on the primary battery/main power rail (often a shorted ceramic capacitor or IC)', 'Fast Wi-Fi download', 'Full storage'], ans: 1, exp: 'Zero standby current should flow prior to power button initiation aside from microamp leakage.' }
    ]
  },
  {
    w: 5,
    title: 'Desktop & Laptop Power Rails, Adapters & Charging Faults',
    subs: ['Testing Laptop 19V–20V Bricks & Centre-Pin Identification', 'CMOS Battery Drain & "Plugged In, Not Charging" Fixes', 'Testing Desktop ATX Green-to-Black Paperclip Bench Trick'],
    sum: 'Isolating dead laptop chargers, DC-in jacks, and desktop ATX power supplies cleanly with safe tests.',
    sec1: 'Before condemning a silent laptop, check its **brick LED & 19.5V/20V DC plug voltage**! Many Dell/HP bricks carry a **3rd thin centre ID pin**—if snapped, the laptop runs slow at `800 MHz` and flashes *"Plugged In, Not Charging"*! On desktops, test an unplugged spare **ATX PSU** cleanly by bridging **`Green (PS_ON)` to any `Black (GND)`** on the 24-pin plug to verify `12V / 5V / 3.3V` rails!',
    tblHeaders: ['Laptop / PC Power Clue', 'Quick Test', 'Usual Root Cause'],
    tblRows: [
      ['Laptop runs slow + "Plugged In, Not Charging"', 'Inspect centre needle pin inside barrel plug / Type-C', 'Broken centre charger ID wire OR dead battery pack'],
      ['Brick LED blinks OFF when plugged to laptop', 'Check DC input plug with multimeter', 'Dead short inside laptop motherboard pulling charger into protection!'],
      ['ATX PSU Fan Dead on Button', 'Unplug board -> bridge Green-to-Black safely', 'Verify ATX PSU health cleanly apart from motherboard']
    ],
    sec2: 'When a laptop charger brick’s green LED immediately **blinks OFF** the split second plugged into the laptop, STOP plugging it back in repeatedly—the laptop has an internal short tripping the charger’s safety!',
    takeaways: [
      'A laptop charger brick whose status LED shuts off instantly upon plugging signals an internal laptop motherboard short circuit.',
      'Broken smart centre ID pins on Dell/HP barrel adapters cause CPU throttling and "Plugged in, not charging" warnings.'
    ],
    qs: [
      { q: 'When plugging a healthy 19.5V laptop charger brick into a client’s dead laptop, the charger’s glowing green LED immediately blinks completely OFF until unplugged. What is happening?', opts: ['Laptop finished charging 100%', 'A severe short circuit inside the laptop’s charging/power rail triggers the brick’s protective over-current shutdown', 'Keyboard light turned off', 'Room AC dropped'], ans: 1, exp: 'Short-circuit protection cuts brick output automatically to prevent cable fire.' },
      { q: 'Which subtle adapter plug flaw frequently causes Dell or HP laptops to show "Plugged In, Not Charging" and throttle CPU speed harshly?', opts: ['Dusty screen bezel', 'A snapped/bent thin inner Smart-ID centre pin inside the cylindrical barrel charger tip', 'Full SSD drive', 'Missing mouse'], ans: 1, exp: 'Motherboard EC chips throttle charge and turbo clocks if proprietary adapter wattage identification fails.' }
    ]
  },
  {
    w: 6,
    title: 'Hardware Drivers, Device Manager & OS Recovery Tools',
    subs: ['Spotting Yellow Warning Triangles in Device Manager', 'Windows Startup Repair, System Restore & Safe Boot', 'Recovering Data Safely Using a Live Linux USB!'],
    sum: 'Fixing driver conflicts and rescuing priceless unbootable Windows student files cleanly with a Live Linux USB.',
    sec1: 'When Windows refuses to boot after an abrupt NEPA outage (`Inaccessible Boot Device / Bluescreen`), never panic and wipe the drive! Boot calmly off a **Live Ubuntu/Linux USB ("Try Ubuntu")**—because the physical SSD is untouched, copy all saved **Desktop, Documents, and School Projects** straight onto an external USB drive cleanly, THEN run repair or clean OS install!',
    tblHeaders: ['OS Recovery Tool', 'When Used', 'Protects'],
    tblRows: [
      ['Device Manager Check', 'Missing Wi-Fi, Audio or GPU scaling after OS install', 'Install verified OEM chipset/network drivers offline'],
      ['Live Linux USB ("Try Mode")', 'OS won’t boot, yet user desperately needs thesis/work files', 'Copies intact user partitions safely BEFORE reformatting!'],
      ['DISM / sfc /scannow', 'Repairs corrupted Windows system files after power cuts', 'Restores OS stability without losing apps or files']
    ],
    sec2: 'Always keep **two clean USB sticks** in your kit: one **Ventoy OS Installer USB** and one **Live Linux Rescue USB**!',
    takeaways: [
      'Booting a Live Linux USB allows rescuing precious personal files off an unbootable PC drive before wiping or repairing Windows.',
      'Checking Device Manager after fresh OS installs catches missing chipset, Wi-Fi, and graphics drivers cleanly.'
    ],
    qs: [
      { q: 'A student’s laptop fails to boot Windows after a sudden power outage during an update, holding their unbacked term project on the intact SSD. What clean non-destructive method rescues those files first?', opts: ['Reformat SSD immediately', 'Boot into a Live Linux USB ("Try Ubuntu"), mount the intact disk read-only/safely, and copy project files onto external backup storage first', 'Swap CPU chip', 'Pull CMOS coin'], ans: 1, exp: 'Live OS USBs read healthy NTFS/FAT partitions independently of damaged Windows boot files.' },
      { q: 'After reinstalling Windows on a school desktop, the screen looks stretched at low resolution and Wi-Fi doesn’t appear. Where should you inspect missing software links?', opts: ['Printer paper tray', 'Windows Device Manager for missing Display Adapter & Network drivers', 'Laptop battery hinge', 'BIOS date'], ans: 1, exp: 'Installing OEM chipset, GPU, and wireless drivers restores full hardware acceleration and networking.' }
    ]
  },
  {
    w: 7,
    title: 'Keyboard, Hinges, Speakers & Thermal Paste Servicing in Laptops',
    subs: ['Removing Dried Crusty Thermal Paste Safely With IPA', 'Epoxy / Brass-Insert Repair for Broken Plastic Laptop Hinges', 'Replacing Sticky Laptop Keyboards Cleanly'],
    sum: 'Performing practical everyday laptop physical overhauls: hinge bracket anchoring, repasting, and keyboard swaps.',
    sec1: 'Broken hinges and scorching hot fans are Nigeria’s #1 laptop mechanical issues! After 3 years, grey factory thermal paste turns dry like chalk—wipe CPU & GPU copper plates shiny with **99% IPA** and apply fresh non-conductive **thermal compound**. For ripped plastic hinge mounts, clean brass nut inserts and anchor firmly with **two-part structural epoxy** while loosening tight metal hinge tension nuts 1/4 turn slightly!',
    tblHeaders: ['Laptop Service Job', 'Pro Detail', 'Prevents'],
    tblRows: [
      ['CPU/GPU Repaste', 'Wipe chalky old paste cleanly with 99% IPA; pea-dot fresh paste', 'Fan screaming at 100% & sudden thermal game/zoom shutdowns!'],
      ['Broken Hinge Fix', 'Clean area + seat brass nuts in 2-part epoxy + ease hinge nut 1/4 turn', 'Re-ripping fresh epoxy next week because stiff hinge pulled too hard!'],
      ['Ribbon Keyboard Swap', 'Flip tiny black ZIF latch gently UPWARD—never pull ribbon locked!', 'Tearing brittle ZIF plastic latch off motherboard!']
    ],
    sec2: 'Slightly easing an overly stiff metal laptop hinge nut (`1/4` turn) stops repaired hinge plastics snapping again a week later!',
    takeaways: [
      'Replacing dried chalky thermal paste with fresh compound stops chronic laptop overheating and noisy fan throttling.',
      'Slightly loosening overly stiff metal hinge tension alongside proper two-part epoxy prevents repaired laptop bezels from snapping again.'
    ],
    qs: [
      { q: 'When rebuilding ripped plastic screw mounts around a laptop screen hinge using structural epoxy, why do experienced technicians also slightly loosen the metal hinge nut ~1/4 turn?', opts: ['So lid falls limp completely', 'Factory hinges stiffen over years with corrosion; easing extreme stiffness prevents torque tearing the freshly glued plastic mount loose again', 'To speed RAM', 'To drain static'], ans: 1, exp: 'Lowering mechanical hinge torque protects plastic palmrest/lid housings while still holding angles firmly.' },
      { q: 'While replacing an internal laptop keyboard, what fragile plastic motherboard lock must be flipped open gently BEFORE sliding the thin wide flat keyboard ribbon out?', opts: ['HDMI shell', 'The tiny hinged ZIF (Zero Insertion Force) locking bail/latch', 'CMOS metal clip', 'RAM notch'], ans: 1, exp: 'Yanking ribbons with locked ZIF clasps snaps brittle connector ears permanently.' }
    ]
  },
  {
    w: 8,
    title: 'Understanding SMD Components: Resistors, Capacitors & Diodes on Phones',
    subs: ['Identifying Tiny Tan Ceramic Caps vs Black Resistors vs Coils', 'Understanding Why Shunted Filter Caps Short Whole Rails to Ground', 'Diode Mode Multimeter Testing (Red on Ground Rule!)'],
    sum: 'Recognizing tiny Surface-Mount Devices (SMDs) and testing mobile pads swiftly with Diode Mode.',
    sec1: 'Peek at a smartphone PCB through a `10×` loupe! Tiny **Tan/Brown blocks** (`Capacitors`) filter smooth DC voltage between power rails and Ground (`GND`)—if JUST ONE turns faulty shorted internally, it locks the entire power line straight to ground! Tiny **Black blocks** (`Resistors`) limit current; larger **Grey squares** (`Inductor Coils`) belong to buck converters and backlight boosts! Master **Diode Mode (`->|-`)** with **Red Probe on metal Ground shield**, Black probe touching test pins to check normal **`0.350V–0.650V`** vs **`0.000V` Dead Short** or **`OL` Open Line**!',
    tblHeaders: ['SMD Component', 'Visual Clue on Phone PCB', 'Diode Mode (Red=GND, Black=Pin)'],
    tblRows: [
      ['Tan Ceramic Capacitor', 'Shiny brown/tan rectangular block', 'One side Beeps `0.000` (GND); other reads ~`0.400V` (Dead short if BOTH sides beep!)'],
      ['Inductor Coil (Buck/Backlight)', 'Larger dark grey square near PMIC', 'Should conduct straight end-to-end (`~0.002V` across coil)'],
      ['Schottky Backlight Diode', 'Black chip with tiny white cathode bar stripe', 'Conducts one way (`~0.25V`), blocks reverse (`OL`)!']
    ],
    sec2: 'Notice a golden diagnostic shortcut: on a healthy parallel **Filter Capacitor**, ONE end beeps to Ground (`0.000V`) and the OTHER end reads **`~0.380–0.550V`**. If **BOTH ends beep to ground**, something on that power rail is shorted!',
    takeaways: [
      'A healthy parallel decoupling capacitor beeps to Ground on one side only; both sides beeping reveals a shorted rail.',
      'Diode mode checks (Red probe on Ground, Black probe on signal pad) quickly catch open disconnected pins (OL) and dead shorts (0.000).'
    ],
    qs: [
      { q: 'While inspecting a smartphone motherboard in Continuity mode, you find a small tan ceramic filter capacitor where BOTH ends beep loudly (0.000) to the metal ground shield. What does this reveal?', opts: ['Capacitor works perfectly', 'Either that capacitor itself or another chip sharing that exact DC power rail is dead-shorted to ground', 'Phone needs new wallpaper', 'Backlight battery full'], ans: 1, exp: 'Parallel filter caps sit across Power and Ground; Ground on both ends indicates a rail short.' },
      { q: 'In mobile motherboard "Diode Mode" pin testing, where do GSM technicians normally anchor the RED multimeter probe while probing connector pins with the BLACK probe?', opts: ['Directly inside 5V USB pin', 'Firmly onto any clean metallic Ground shield/chassis plate ("Red on Ground")', 'On rubber desk mat', 'In the camera lens'], ans: 1, exp: 'Reverse-biasing semiconductor protection diodes against Ground yields clean, consistent benchmark voltage drops (~0.3V–0.7V).' }
    ]
  },
  {
    w: 9,
    title: 'Android Firmware Flashing, Fastboot, Recovery & Bricked Risks',
    subs: ['When OS Corruption Causes Stuck Bootloops vs Hardware eMMC Faults', 'Matching Exact Phone Build/Chipset Before Flashing Stock ROMs', 'Backing Up IMEI / NVRAM Partitions Safely'],
    sum: 'Distinguishing recoverable software bootloops from failing flash storage and backing up NVRAM/IMEI safely.',
    sec1: 'Stuck endlessly on the glowing brand logo (**Bootloop**)? Sometimes an interrupted overnight OTA update corrupted system partitions—yet occasionally it signals failing **eMMC/UFS flash memory**! Before flashing verified **Official Stock ROMs**, triple-check exact **Model Number, Region, & SoC Chipset (`MediaTek`, `Unisoc`, `Qualcomm`)**, and NEVER format the sensitive **`NVRAM / Persist` IMEI partition**—erasing IMEI leaves the phone reading **"Invalid IMEI / No Cellular Signal"**!',
    tblHeaders: ['Flashing Rule', 'Why Critical', 'If Ignored'],
    tblRows: [
      ['Verify Exact Model & Build ID', 'Similar model names hide incompatible displays/modems!', 'Hard-bricks phone completely dead ("Zero Display / Wrong Preloader")!'],
      ['Preserve NVRAM / EFS / Persist', 'Stores unique factory IMEI & Wi-Fi/BT MAC calibration', 'Wiping loses cellular network registration ("No Service / Null IMEI")!'],
      ['Battery >= 60% + Original USB', 'Loose cable disconnecting mid-write corrupts bootloader', 'Use firm direct motherboard rear USB port on UPS-backed PC!']
    ],
    sec2: 'NEVER flash firmware off a laptop sitting at 12% battery without NEPA/UPS—power cuts mid-preloader write turn working phones into paperweights!',
    takeaways: [
      'Confirm exact hardware model, chipset, and firmware variant before flashing stock ROMs, and never wipe NVRAM/EFS IMEI partitions.',
      'Ensure >=60% battery, a firm USB cable, and UPS/laptop battery backup so flashing never aborts mid-bootloader write.'
    ],
    qs: [
      { q: 'What serious malfunction occurs if a careless technician executes a full "Format All" wipe erasing a smartphone’s protected NVRAM / EFS calibration partition?', opts: ['Screen turns purple', 'The phone loses its factory radio calibration and IMEI identity, failing to connect to MTN/Airtel/Glo cellular networks ("Invalid IMEI / No Service")', 'Speakers turn louder', 'Camera flips upside down'], ans: 1, exp: 'Preserving factory radio calibration partitions maintains legal cellular network connectivity.' },
      { q: 'Why must technicians verify BOTH external model name AND internal exact build/chipset variant before downloading stock Android recovery firmware?', opts: ['Logos look prettier', 'Identical retail model names often ship with different regional display drivers or preloader chips; flashing mismatched ROMs hard-bricks bootloaders', 'Files weigh 2 KB', 'Wi-Fi works faster'], ans: 1, exp: 'Preloader/display mismatches prevent bootloader initialization entirely.' }
    ]
  },
  {
    w: 10,
    title: 'Screen Backlight vs No-Display Diagnostics & Microphone/Speaker Swaps',
    subs: ['Shining a Flashlight Into "Black" LCD Screens (Spotting Faint Icons!)', 'Differentiating Dead LCD vs Blown Backlight Coil/Diode', 'Testing Earpiece, Buzzer & Microphones Cleanly'],
    sum: 'Diagnosing "black screen" phones fast with the simple angled flashlight check before ordering pricey displays.',
    sec1: 'Next time a wet or dropped LCD phone turns ON (vibrates & rings!) yet looks pure black: hold a **bright pocket flashlight angled sharply sideways close to the glass**! If you spot **super-faint icons or time digits hiding inside the dark**, the LCD pixels WORK fine—just the **Backlight LED line (`~18V–25V boost`)** (often blown backlight filter coil/diode after changing screen WITH BATTERY STILL PLUGGED!) died!',
    tblHeaders: ['Test Observation', 'Diagnostic Conclusion', 'Exact Target Fix'],
    tblRows: [
      ['Flashlight reveals faint dim desktop icons!', 'LCD image data works; BACKLIGHT circuit dead!', 'Inspect backlight filter fuse/coil/Schottky diode (NOT another screen!)'],
      ['Pure zero faint image + normal boot current', 'Dead LCD/OLED display panel OR open display connector pin', 'Try verified test screen & inspect FPC connector pins!'],
      ['Caller hears static; voice notes fail too', 'Primary bottom mic clogged/dead (not earpiece!)', 'Clear bottom pinhole gently or swap bottom sub-board/mic']
    ],
    sec2: 'Remember the #1 cause of blown smartphone backlight circuits worldwide: **plugging/unplugging LCD flexes while the battery stays connected!**',
    takeaways: [
      'A tight angled flashlight check reveals faint working LCD icons when a smartphone’s high-voltage backlight circuit has failed.',
      'Swapping displays without disconnecting the battery first frequently blows backlight boost fuses or coils instantaneously.'
    ],
    qs: [
      { q: 'A repaired phone rings and vibrates normally, yet the LCD stays black. Shining a bright LED flashlight at a sharp angle shows super-faint battery icons deep on the glass. What does this confirm?', opts: ['Motherboard CPU is dead', 'LCD pixel matrix works properly; only the Backlight illumination LED rail (fuse, boost coil, diode, or driver) failed', 'Touch screen cracked', 'SIM card upside down'], ans: 1, exp: 'LCD panels need external rear backlight illumination to make liquid-crystal images visible.' },
      { q: 'What careless assembly habit most commonly blows smartphone display backlight fuses instantly during repairs?', opts: ['Cleaning frame with IPA', 'Plugging or unplugging the display FPC ribbon while the battery connector remains plugged in and live', 'Using plastic spudgers', 'Updating apps'], ans: 1, exp: 'Hot-plugging display ribbons shorts ~20V backlight pins onto adjacent data lines instantaneously.' }
    ]
  },
  {
    w: 11,
    title: 'Small Repair Shop Operations: Parts Inventory, Tracking & Warranties',
    subs: ['Labelling Client Devices With Job Tags & Check-In Condition Lists', 'Tracking Spare Screen/Port/IC Stock Cleanly', 'Giving Fair 30–90 Day Workmanship Guarantees'],
    sum: 'Organizing job-intake tickets, static-safe parts drawers, and clear check-in testing to prevent customer misunderstandings.',
    sec1: 'Run a spotless, conflict-free repair bench! At **Client Check-In**, note pre-existing issues calmly **ON PAPER/WHATSAPP RECEIPT** (*"Screen cracked, Speaker untested until screen swaps, Water indicator tripped"*), tag every phone + tiny screw tray inside a **labelled ESD zip box**, test **ALL 7 basic checks at pickup** (Charge, Mic, Earpiece, Cameras, Wi-Fi, Touch, Sensors), and offer clear **30-day warranty seals excluding new drops/liquids**!',
    tblHeaders: ['Shop Control', 'Purpose', 'Prevents'],
    tblRows: [
      ['Signed Pre-Check Form', 'Documents cracked backs or non-working cameras upfront', 'Blame arguments claiming "My speaker broke in your shop!"'],
      ['Labelled Job Tray', 'Keeps phone, battery & screws strictly paired per Job ID', 'Scrambling two identical black Techno/Infinix screws!'],
      ['7-Point Pickup Test', 'Verify Charge, Wi-Fi, SIM, Mic, Speaker, Cams, Touch before client leaves', 'Embarrassing next-day returns over one forgotten antenna wire!']
    ],
    sec2: 'Reconnecting that tiny **round coaxial RF antenna wire** gets missed by distracted techs daily—checking **Live SIM Bars** on the 7-Point Pickup Test catches it every single time!',
    takeaways: [
      'Document pre-existing damage at intake and run a 7-point functional test (including SIM signal & mic) before returning repaired devices.',
      'Keep individual repairs inside dedicated labelled job trays so identical parts never mix.'
    ],
    qs: [
      { q: 'Why does a 7-point final quality check MUST verify live SIM cellular signal and Wi-Fi strength before handing a repaired smartphone back to the customer?', opts: ['Charges battery to 100%', 'Forgetting to snap the tiny round RF coaxial antenna cable cleanly back onto its socket leaves phones showing "No Service / Weak Wi-Fi" indoors', 'Updates Android OS', 'Cleans cameras'], ans: 1, exp: 'Tiny RF snap coaxial connectors easily detach or sit unseated during sub-board reassembly.' },
      { q: 'How do neat repair shops prevent disputes claiming "My fingerprint sensor worked before I brought it for a dead screen"?', opts: ['Refuse all customers', 'Record visible pre-repair physical condition and testable functions clearly on a dated intake ticket before opening the phone', 'Hide phones in back rooms', 'Delete warranty terms'], ans: 1, exp: 'Transparent intake inspection protects both customer transparency and technician honesty.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 2 Hardware & GSM Term 2 Synthesis',
    subs: ['POST LEDs, USB Amp Curves & Bench Short Tracing', 'Flux Chemistry, Kapton Shielding & MEMS Mic Guard', 'Flashlight Backlight Check, NVRAM Safety & 7-Point QA'],
    sum: 'Consolidating JSS 2 Term 2 board diagnostics, micro-soldering discipline, firmware safety, and QA operations.',
    sec1: 'Superb JSS 2 Term 2 work! You progressed from cleaning ports to **reading desktop POST LEDs & USB/Bench current signatures**, **soldering clean rosin-fluxed ports beneath Kapton shielding**, **testing SMD caps in Red-on-Ground Diode Mode**, **protecting NVRAM IMEIs**, **flashlight-diagnosing dark backlights**, and running **7-point pickup quality checklists**!',
    tblHeaders: ['Skill Tier', 'Diagnostic / Craft Anchor', 'Safety / QA Guard'],
    tblRows: [
      ['Diagnostics', 'USB 0A vs 1.8A; Bench 4.0V; Flashlight LCD check', 'Laptop brick LED blinking off = internal short!'],
      ['Micro-Soldering', 'Rosin flux + Brass wool; wait full melt before lift', 'Kapton tape shields plastic sockets & MEMS mics!'],
      ['Firmware & QA', 'Live Linux USB data rescue; keep NVRAM intact', '7-Point check (SIM/Wi-Fi/Mic/Charge) before handover']
    ],
    sec2: 'Next year in **JSS 3**, you’ll tackle **thermal camera / rosin-smoke short finding**, **laptop EC/charging MOSFET troubleshooting**, **BGA reballing concepts**, and **BECE distinction!**',
    takeaways: [
      'Quantitative USB/bench current readings plus Diode Mode tests eliminate blind parts swapping.',
      'Clean flux technique, Kapton heat protection, NVRAM preservation, and thorough pickup QA distinguish skilled technicians.'
    ],
    qs: [
      { q: 'Which trio correctly summarizes essential JSS 2 GSM & Hardware workshop safeguards?', opts: ['Acidic plumbing flux, file-scraped iron tips, format all NVRAM', 'Kapton shield around MEMS mics, Red-on-Ground Diode Mode checks, and Live Linux USB rescue before OS wipes', 'Plug chargers into wet rice phones, skip SIM signal checks', 'Pull unmelted ports hard'], ans: 1, exp: 'Thermal shielding, disciplined electronic measurements, and safe data backups prevent costly board and data damage.' },
      { q: 'If a laptop brick LED goes dark instantly on plug-in AND a desktop stops with its orange DRAM LED lit, what respective steps come first?', opts: ['Throw both in e-waste', 'Stop forcing brick and check laptop board short; unplug desktop AC and reseat/clean RAM sticks firmly', 'Sand CPU gold pins', 'Format SSD immediately'], ans: 1, exp: 'Observing power-brick shutdown and POST LED clues guides fast non-destructive isolation.' }
    ]
  }
];

const JSS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Short-Circuit Hunting: Rosin Smoke Method & Thermal Detection',
    subs: ['Why Dumping High Amps Blindly Cooks Traces', 'Coating Board Gently With White Rosin Vapour Smoke', 'Spotting the Single Blistered Shorted Capacitor Instantly'],
    sum: 'JSS 3 trade mastery isolating tiny shorted SMD capacitors safely using controlled current and the Rosin Smoke test.',
    sec1: 'Imagine 40 identical tiny tan capacitors sitting along one shorted smartphone **`VCC_MAIN` rail**—which ONE tiny speck is bad?! Don’t guess! Spray a misty white frost coat of **Rosin Flux Smoke** lightly across the suspect board area using your soldering iron tip, then inject a **safe voltage-clamped pulse (`1.0V–3.5V`, capped Amps)** via bench supply! Within **2 seconds**, ONLY the single broken shorted capacitor warms gently, melting its white rosin frosting into a shiny wet drop—bingo, found cleanly without desoldering 39 healthy parts!',
    tblHeaders: ['Short-Finding Method', 'How It Works', 'Safety Limit'],
    tblRows: [
      ['Rosin Vapour Frost Test', 'Rosin smoke coats zone frosty white; shorted part melts clear first', 'Start LOW voltage (~1.0V–2.0V) first so weak CPU never gets fried!'],
      ['Freeze Spray / IPA Check', 'Alcohol evaporates rapidly ONLY off the hot faulted chip', 'Avoid soaking microphones or LCD backlights with wet alcohol!'],
      ['Thermal IR Camera', 'Displays glowing bright orange hotspot instantly on phone/USB screen', 'Fastest non-contact inspection on complex multi-layer boards']
    ],
    sec2: '**CRITICAL VOLTAGE GUARD:** NEVER inject **`4.2V`** onto an unknown secondary `1.2V` or `1.8V` CPU/RAM line—check schematic rail voltage (`1.0V`–`1.8V` max!) before injecting even 1 milliamp!',
    diagram: 'gsm-pcb-diagnostics',
    takeaways: [
      'The Rosin Smoke Frost technique pinpoints single shorted SMD components rapidly without guesswork removal.',
      'Always verify rated line voltage before current-limited voltage injection—never inject 4V onto delicate 1.2V CPU rails.'
    ],
    qs: [
      { q: 'How does the classic "Rosin Smoke Test" expose one faulty shorted SMD capacitor out of thirty parallel capacitors on a phone board?', opts: ['Rosin explodes loudly', 'Current-limited injection warms ONLY the single resistive shorted component, melting its white rosin coating shiny clear while healthy neighbours stay frosty white', 'Capacitors jump upward', 'Rosin changes DC into AC'], ans: 1, exp: 'Localized I²R dissipation melts thin rosin frost right atop the single shorted part.' },
      { q: 'Why is blindly injecting 4.2V onto an unverified smartphone motherboard power rail near the CPU extremely dangerous?', opts: ['Wires freeze solid', 'Low-voltage CPU/RAM core rails operate strictly around 0.8V–1.8V; slamming 4.2V straight into them destroys the main SoC processor permanently', 'Screens spin', 'Soldering irons break'], ans: 1, exp: 'Always verify rail identity and limit injected voltage strictly below the rail’s maximum rating.' }
    ]
  },
  {
    w: 2,
    title: 'Reading Mobile & Laptop Schematics, Boardviews & Block Diagrams',
    subs: ['Tracing Named Rails (PP_BATT_VCC, VBUS, 1V8_IO, 3V3_ALW)', 'Using Digital Boardview Software to Locate Hidden Pads', 'Comparing Known-Good Diode Values'],
    sum: 'Navigating real repair schematics and PCB Boardview overlays to locate buried components on unlabelled boards.',
    sec1: 'Modern smartphone and laptop PCBs have **zero component labels printed on them**! **Boardview software** displays an interactive zoomed map showing every tiny speck’s ID (`C4402`, `R1105`, `U2300`), clicking a net highlights **every pad connected along `PP3V3_S5` across both sides of the board**, and **PDF Schematics** reveal exact resistance, voltage (`1.8V`), and signal direction (`->` input vs output)!',
    tblHeaders: ['Schematic Clues', 'Real Meaning', 'How Technicians Use It'],
    tblRows: [
      ['PP3V3_ALW / +3VALW', '3.3V "Always-On" laptop standby rail', 'Should exist immediately when brick plugs in BEFORE pressing Power!'],
      ['NC (No Connect)', 'Dummy mechanical anchor pad only', 'Don’t waste hours panicking over an "OL" reading on an NC corner pad!'],
      ['0Ω Resistor / Ferrite Bead', 'Fusable tiny link bridging lines', 'Often burns open gently saving expensive downstream ICs!']
    ],
    sec2: 'Notice how **Schematic + Boardview** turn blind poking into laser-guided surgical diagnostics!',
    takeaways: [
      'Boardview maps trace connected nets across multi-layer unlabelled PCBs while schematics list exact expected rail voltages.',
      'Look out for "NC" (No Connect) pins in Diode Mode so unused anchor pads aren’t mistaken for broken tracks.'
    ],
    qs: [
      { q: 'In a smartphone LCD connector schematic, why should seeing "OL" (Open Line) on two pins marked "NC" NOT alarm a technician during Diode Mode checks?', opts: ['OL means 50 Volts', '"NC" stands for No Connect (unused or mechanical pad), so it naturally reads infinite Open Line', 'Multimeter turned off', 'Probes shorted'], ans: 1, exp: 'Schematic pinouts prevent wasting time troubleshooting intentional unconnected pads.' },
      { q: 'On a laptop motherboard schematic, what does a rail named "+3VALW" (3.3V Always-On) signify?', opts: ['Only runs during gaming', 'Standby 3.3V power generated as soon as AC charger/battery is present to wake Embedded Controller & Power Button', 'Screen backlight 20V', 'Audio speaker AC'], ans: 1, exp: 'Missing Always-On 3V/5V standby rails explain why pressing the Power button does nothing.' }
    ]
  },
  {
    w: 3,
    title: 'Laptop Power Sequence: EC Chip, Standby 3.3V/5V & MOSFET Gate Checks',
    subs: ['Step-by-Step Laptop Startup Sequence (19V -> 3V/5V ALW -> Power Switch -> S0)', 'Testing Dual Input N-Channel MOSFETs for Shorts', 'Checking Crystal Oscillator & BIOS Chip Activity'],
    sum: 'Tracing how a laptop wakes step by step from 19V brick input through protection MOSFETs and 3V/5V standby.',
    sec1: 'Every modern laptop wakes along a strict **Power Sequence**: **(1)** `19.5V` passes two back-to-back **Input Protection MOSFETs** -> **`B+` (`CLR` current-sense resistor)**; **(2)** **3.3V / 5V Always-On (`ALW`)** turns ON; **(3)** **EC (Embedded Controller)** reads **`3.3V`** on Power Button (`NBSWON#` drops to `0V` on thumb press!); **(4)** EC enables RAM (`1.2V`), PCH (`1.0V`), and CPU Core (`VCORE`)! Measuring **`B+` right at the large Current-Sense Resistor (`PR101`/`CLR`)** reveals in 3 seconds whether Input MOSFETs passed `19V` safely!',
    tblHeaders: ['Sequence Checkpoint', 'Expected DC Voltage', 'If Missing -> Check Next'],
    tblRows: [
      ['CLR / Current-Sense Resistor', '~19.5 V (or 11–12V on battery alone)', 'Input dual MOSFET gate drive or shorted B+ capacitor!'],
      ['3.3V / 5V ALW Coils', '3.3 V and 5.0 V steady', '3V/5V buck PWM IC, BIOS VCC, or shorted standby line'],
      ['Power Switch Pin', '3.3 V idle -> drops to 0.0 V while pressed', 'Bad keyboard/switch flex if stuck 0V or stays 3.3V unchanged!']
    ],
    sec2: 'Checking the big **`R010` / `R020` Current-Sense Resistor** right past the input MOSFETs instantly splits laptop motherboard faults in half!',
    takeaways: [
      'Laptop startup follows a strict ordered power sequence: 19V B+ -> 3V/5V Always-On -> EC Power Switch -> RAM/CPU Core.',
      'Measuring voltage on the main B+ Current-Sense Resistor quickly isolates input MOSFET gate faults from downstream rail shorts.'
    ],
    qs: [
      { q: 'On a dead laptop motherboard with 19.5V measured cleanly at the DC jack yet 0.0V at the main B+ current-sense resistor (and zero short to ground), which front-end section blocked power?', opts: ['SSD drive cache', 'The Input Protection Dual MOSFETs / Charger IC Gate Drive circuit refusing to switch 19V onto B+', 'Screen LCD matrix', 'Cooling fan plastic'], ans: 1, exp: 'The charger IC only drives input MOSFET gates high when adapter ID, AC-detect, and safety checks pass cleanly.' },
      { q: 'When pressing a laptop’s functional Power Button, what healthy voltage transition occurs on the button’s signal pin going to the Embedded Controller (EC)?', opts: ['0V jumps to 230V AC', '3.3V standby drops momentarily down to 0V while held, then returns to 3.3V on release', '19V drops to 12V forever', 'Stays 5V constant'], ans: 1, exp: 'Active-low EC wake switches pull the 3.3V pull-up line momentarily to ground.' }
    ]
  },
  {
    w: 4,
    title: 'Micro-Soldering Jumpers, Trace Reconstruction & UV Solder Mask',
    subs: ['Rebuilding Ripped Copper Traces Under Magnification', 'Thin 0.02 mm Enamelled Copper Jumper Wires', 'Curing Green UV Curable Solder Mask Safely'],
    sum: 'Rescuing torn motherboard pads cleanly with hair-thin enamelled copper jumpers locked down by UV solder mask.',
    sec1: 'Someone before you ripped a `0.3 mm` charging data pad straight off a phone PCB! Can it live again? YES! Gently scrape bare bright copper **0.5 mm further along the surviving hair-thin trace** with a surgical blade tip, tin carefully with flux, solder a **`0.02 mm`–`0.05 mm` enamelled copper jumper wire**, test continuity cleanly, paint a tiny dot of **Green UV Solder Mask** over the fragile trace, and cure rock-solid under a **UV LED torch** for 60 seconds!',
    tblHeaders: ['Trace Repair Step', 'Material', 'Precision Habit'],
    tblRows: [
      ['Expose Track', '#11 curved micro-blade tip gently scraping green lacquer', 'Barely kiss surface—don’t saw right through the thin copper trace!'],
      ['Solder Micro-Jumper', '0.02–0.05 mm insulated magnet wire', 'Form tiny loop curl where pad sits to replace missing contact cleanly'],
      ['Lock Mechanics', 'UV Curable Solder Mask + UV Flashlight', 'Prevents jumper peeling up later when port/connector presses down!']
    ],
    sec2: 'Remember **enamelled magnet jumper wire** carries clear insulation—only the very tips burn clean shiny copper when touched with a hot fluxed solder blob!',
    takeaways: [
      'Ripped PCB copper pads can be rebuilt using scraped surviving trace points, fine enamelled jumper wire, and cured UV solder mask.',
      'Never flood thick non-curable glue over delicate rebuilt jumpers—UV solder mask insulates and anchors cleanly in thin coats.'
    ],
    qs: [
      { q: 'Why do micro-soldering technicians lock repaired hairline jumper wires onto phone PCBs with Green UV Solder Mask cured under a UV torch?', opts: ['Turns boards invisible', 'Anchors the delicate hairline copper wire mechanically against future plugging stresses and insulates exposed copper against short circuits', 'Boosts CPU clock speed', 'Replaces Wi-Fi chips'], ans: 1, exp: 'UV-cured solder mask restores both mechanical anchoring and dielectric insulation.' },
      { q: 'Why is using 0.02 mm–0.05 mm enamelled magnet jumper wire superior to thick uninsulated bare strands for bridging adjacent fine connector pads?', opts: ['Magnet wire resists heat', 'Its clear thin enamel coating insulates the wire body preventing shorts if crossing nearby tracks or shields', 'Thick bare strands carry zero amps', 'Enamel cleans screens'], ans: 1, exp: 'Insulated magnet wire only conducts at cleanly tinned contact ends.' }
    ]
  },
  {
    w: 5,
    title: 'IC Replacement & BGA Reballing Concepts (PMIC / Audio / Charge ICs)',
    subs: ['How Ball Grid Array (BGA) Solder Balls Hide Beneath Chips', 'Controlled Hot-Air Reflow Profiles & Pin-1 Orientation Marks', 'Intro to Stencils, Solder Paste & BGA Cleaning Wick'],
    sum: 'Understanding BGA surface-mount chips, Pin-1 alignment marks, and clean stencil reballing principles.',
    sec1: 'Notice sleek square phone chips like **Charging ICs, Audio Codecs, and PMICs** have **zero visible side legs**—scores of tiny microscopic solder balls sit underneath in a **BGA (Ball Grid Array)**! Before desoldering ANY BGA chip, **photograph its tiny `Pin 1` dot corner**! Clean old lead-free factory pads flat gently with low-temp solder + **Goot Wick (no scraping!)**, inspect every missing pad, and mount fresh pre-balled or **stencil-reballed** chips aligned neatly to **Pin 1**!',
    tblHeaders: ['BGA Concept', 'Core Standard', 'Rookie Trap'],
    tblRows: [
      ['Pin 1 Orientation Dot', 'Photo BEFORE lifting old IC; align dot identically!', 'Rotating a square BGA 90° dead-shorts rails instantly on boot!'],
      ['Airflow Speed Setting', 'Low-to-moderate steady airflow (~30–40%) at ~350–380°C', 'Blasting 100% hurricane hot air blows tiny neighbouring resistors flying!'],
      ['No Pulling Force', 'Wait until gentle sideways "nudge test" springs chip back into place!', 'Prying while half-molten tears 15 buried BGA pads forever!']
    ],
    sec2: 'Test readiness with the **Tiny Tweezer Nudge**: when all solder balls beneath a heated BGA turn liquid, surface tension pulls a tiny gentle sideways poke **snap cleanly back into alignment**!',
    takeaways: [
      'Always document the exact Pin-1 corner dot orientation before desoldering any square BGA or QFN IC.',
      'Moderate hot-air flow prevents blowing adjacent tiny 0201 SMD resistors off the board while waiting for clean surface-tension melt.'
    ],
    qs: [
      { q: 'Before applying hot air to lift a faulty square smartphone Charging IC or PMIC, what visual detail MUST a technician photograph or sketch first?', opts: ['Sticker barcode on back cover', 'Exact corner position of the tiny Pin-1 orientation dot relative to neighbouring resistors', 'Screen brightness setting', 'Customer wallpaper'], ans: 1, exp: 'Square symmetric chips can easily fit rotated 90°/180°, blowing components instantaneously if Pin 1 mismatches.' },
      { q: 'Why do micro-soldering instructors set Hot-Air Rework Stations to moderate-low airflow (~30–40%) around dense phone BGA chips?', opts: ['Air cools copper instantly', 'Excessive hurricane air velocity scatters nearby miniature SMD resistors and capacitors across the mat once solder melts', 'Low airflow doubles temperature', 'Nozzles melt'], ans: 1, exp: 'Controlled gentle airflow delivers steady heat without disturbing adjacent SMD passives.' }
    ]
  },
  {
    w: 6,
    title: 'Data Recovery Foundations: Logical vs Physical Drive Failures',
    subs: ['Deleted/Formatted Files vs Clicking Mechanical Heads', 'Why You Must NEVER Open Mechanical HDDs in Dusty Rooms!', 'Cloning Sick Drives Sector-by-Sector Before Attempting Recovery'],
    sum: 'Distinguishing safe logical file recovery from dangerous mechanical HDD clicks requiring cleanroom specialists.',
    sec1: 'If a client’s mechanical **HDD starts making rhythmic *"CLICK... CLICK... CLICK..."* sounds**, **UNPLUG IT IMMEDIATELY!** Every second powered scrapes scratched magnetic platters destroying data forever—never open HDD lids in an ordinary classroom (one dust speck crashes flying heads at 7,200 RPM!). For **unformatted/deleted healthy drives**, **NEVER save recovered files back onto that same drive** (overwriting remaining sectors!)—clone/recover onto a separate healthy disk!',
    tblHeaders: ['Drive Failure Type', 'Sound / Symptom', 'Safe Protocol'],
    tblRows: [
      ['Logical (Deleted / Raw Partition)', 'Quiet drive; Windows cries "Format Disk F:"', 'DO NOT FORMAT! Read-only scan -> recover onto SEPARATE healthy drive!'],
      ['Bad Sectors / Weak SSD', 'Freezes sluggishly copying specific folders', 'Sector-clone healthy -> weak image cleanly first; skip repeat retries!'],
      ['Physical Head Crash ("Click of Death")', 'Rhythmic clicking/grinding spins down', 'STOP POWER IMMEDIATELY! Refer to cleanroom specialist—never open lid!']
    ],
    sec2: 'Keep this unbreakable recovery oath: **NEVER install recovery tools or write output directly onto the patient drive containing lost files!**',
    takeaways: [
      'Never write recovered data or install recovery apps onto the same drive suffering accidental deletion—always recover onto a separate target drive.',
      'Power off clicking mechanical hard drives immediately and never break cleanroom lid seals in dusty workshops.'
    ],
    qs: [
      { q: 'A student accidentally deleted their graduation project off a healthy USB flash drive. What CRITICAL mistake destroys chances of full recovery?', opts: ['Unplugging safely', 'Downloading recovery software and saving recovered files straight back onto that SAME flash drive, overwriting deleted clusters', 'Connecting to a laptop', 'Checking properties'], ans: 1, exp: 'Any new writes onto the patient drive risk overwriting unallocated file clusters permanently.' },
      { q: 'What immediate action should a technician take when a customer’s external mechanical hard drive begins making loud rhythmic clicking sounds and failing to mount?', opts: ['Shake firmly to unstick heads', 'Power off immediately and refer to cleanroom data-recovery specialists without opening the sealed chassis', 'Format quickly in Windows', 'Freeze in water'], ans: 1, exp: 'Continued spinning with failing read/write heads scores magnetic platters irreversibly.' }
    ]
  },
  {
    w: 7,
    title: 'Smartphone Screen Refurbishing & OCA Glass Lamination Awareness',
    subs: ['Cracked Top Cover Glass vs Intact Expensive Original OLED', 'Cold/Hot Separator Wires & UV Polarizer Awareness', 'Why Protecting Factory Original OLEDs Saves Clients Cash'],
    sum: 'Understanding advanced front-glass-only refurbishing concepts preserving pricey authentic curved/AMOLED panels.',
    sec1: 'When an expensive flagship Samsung or iPhone drops and shatters its **outer front glass**, yet touch works flawlessly with **zero black ink spots or green/pink vertical lines**, the underlying **AMOLED matrix is STILL 100% healthy**! Specialized refurbishing labs slice cracked outer glass away cleanly using **`0.03 mm` molybdenum wire on a heated vacuum pad**, apply clear **OCA (Optically Clear Adhesive)** film inside a **vacuum laminator + bubble remover autoclave**, saving the owner’s original vivid screen!',
    tblHeaders: ['Display Damage Check', 'Glass-Only Refurbishing Possible?', 'Why?'],
    tblRows: [
      ['Spiderweb cracked outer glass ONLY; clear vivid image + full touch', 'YES (Specialized OCA Glass Swap)', 'Preserves authentic original OLED brightness & touch responsiveness cleanly!'],
      ['Black spreading ink blotch OR bright green/pink vertical laser line', 'NO (Requires Full Display Assembly Swap)', 'Internal OLED pixel lines or silicon glass layer fractured permanently']
    ],
    sec2: 'Knowing immediately when a bright green vertical line kills OLED vs harmless cracked top glass lets you advise high-end smartphone owners honestly!',
    takeaways: [
      'Bright green/pink vertical lines or spreading black ink blobs confirm internal OLED damage requiring complete display assembly replacement.',
      'Intact display brightness and full touch beneath cracked top glass allow specialized OCA front-glass refurbishing.'
    ],
    qs: [
      { q: 'A dropped smartphone arrives with spiderweb cracks across its front glass PLUS a thick solid black ink blob and glowing green vertical line across the display. Can cheap "glass-only" refurbishing fix this?', opts: ['Yes—new OCA glass erases green lines', 'No—the internal OLED matrix and driver traces themselves are fractured, requiring a complete replacement display assembly', 'IPA cleans black ink away', 'Update iOS/Android'], ans: 1, exp: 'Spreading black bleed and laser lines signify broken active matrix pixels inside the OLED panel.' },
      { q: 'In specialized OCA screen-refurbishing labs, why does heated glass separation rely on ultra-thin 0.03 mm molybdenum wire?', opts: ['Glows dark blue', 'High tensile strength withstands heated slicing smoothly between polarizer and cracked top glass without gouging delicate OLED cells', 'Costs more than copper', 'Conducts 230V AC'], ans: 1, exp: 'Thin high-strength wire slices adhesive cleanly along controlled plane depth.' }
    ]
  },
  {
    w: 8,
    title: 'Charging Infrastructure: USB-C PD Negotiation & Battery Calibration',
    subs: ['How USB-C Power Delivery (PD) Handshakes 5V -> 9V -> 20V Safely', 'CC1/CC2 Configuration Channel Pins Explained', 'Replacing Dead BMS Chips vs Genuine High-Capacity Cells'],
    sum: 'Demystifying USB-C Power Delivery fast charging handshakes (`CC1`/`CC2`) powering modern phones AND laptops.',
    sec1: 'Notice how one sleek **USB-C charger** safely charges a tiny `5V` earbud AND a powerful `20V` laptop without blowing the earbuds! That magic uses **USB Power Delivery (`PD`)** digital packets over dedicated **`CC1` and `CC2` pins**: charger starts politely at safe **`5V`** until laptop/phone negotiates **`9V`, `15V`, or `20V`**! If a USB-C laptop sticks permanently at slow `5V 0.5A`, check tiny **CC1/CC2 pins & PD Controller IC (`CD3215/TPS65987`)**!',
    tblHeaders: ['USB-C Pin / Term', 'Role', 'Fault Symptom'],
    tblRows: [
      ['VBUS', 'Carries negotiated 5V–20V power rail', 'Zero volts = burnt cable, blown fuse, or dead charger'],
      ['CC1 / CC2', 'Digital handshake requesting 9V / 15V / 20V PD', 'Damaged CC pin locks phone/laptop stuck on slow 5V trickle!'],
      ['D+ / D-', 'USB 2.0 computer data sync lines', 'Broken D+/D- prevents PC recognizing phone during firmware flashing!']
    ],
    sec2: 'Every time you swap a USB-C port on a modern laptop or phone, test BOTH **cable flip orientations** (`Flip Side A` AND `Flip Side B`)—one sloppy solder side misses `CC2` so charging only works one way up!',
    takeaways: [
      'USB-C starts safely at 5V and negotiates 9V–20V fast charging digitally across dedicated CC1/CC2 pins.',
      'Always test a newly soldered USB-C port with the cable flipped BOTH ways up to verify both CC1/CC2 and dual-side D+/D- joints.'
    ],
    qs: [
      { q: 'After replacing a USB-C charging port on a tablet, fast charging works ONLY when the plug faces one specific direction and fails completely when flipped upside down! Which pins are likely loose or cold-soldered?', opts: ['Audio speaker pins', 'One side of the symmetric CC (Configuration Channel) or VBUS/D+/D- contacts on the flipped row', 'HDMI pin', 'CMOS clock battery'], ans: 1, exp: 'Reversible USB-C relies on clean dual-row continuity across both plug orientations.' },
      { q: 'How does a single 65W USB-C Power Delivery laptop charger avoid instantly frying a small 5V Bluetooth earpiece plugged into it?', opts: ['Plugs differ physically', 'Starts strictly at safe 5V and only steps upward to 9V–20V after digital PD handshake packets confirm device support over CC pins', 'Reduces copper thickness', 'Runs on AC'], ans: 1, exp: 'Digital PD negotiation guarantees safe backwards voltage compatibility.' }
    ]
  },
  {
    w: 9,
    title: 'Network & Printer Hardware Servicing in Schools & Offices',
    subs: ['Crimping RJ45 Ethernet Patch Cables (T568B Standard)', 'Diagnosing Paper Jams, Fuser Smears & Toner Drums Cleanly', 'Replacing Swollen Router Power Bricks'],
    sum: 'Maintaining school computer-lab Ethernet cables and laser printers cleanly for reliable everyday office service.',
    sec1: 'Beyond phones and laptops, Nigerian school labs pay well for **RJ45 Ethernet crimping & Laser Printer servicing**! Learn the universal **T568B wire colour sequence** (`White-Orange, Orange, White-Green, Blue, White-Blue, Green, White-Brown, Brown`), test every cable with a **1–8 LAN Tester**, and on flickering/rebooting Wi-Fi routers check cheap swapped **12V DC wall adapters** before tossing good routers!',
    tblHeaders: ['Office / Lab Job', 'Precision Standard', 'Common Fix'],
    tblRows: [
      ['RJ45 T568B Crimp', 'W-Or, Or, W-Gr, Bl, W-Bl, Gr, W-Br, Br flush to tip', 'Verify pins 1–8 light sequentially on LAN Cable Tester!'],
      ['Laser Printer Paper Jam', 'Pull jammed sheet gently IN PAPER TRAVEL DIRECTION', 'Never yank violently against gear teeth; check worn pickup rubber roller!'],
      ['Ghostly / Faint Laser Print', 'Check low toner vs scratched green OPC Drum', 'Clean dusty pickup rollers with damp lint-free cloth—never dry paper!']
    ],
    sec2: 'When clearing a jammed printer page, pull **smoothly along the forward exit path**—pulling backwards shreds fragile **fuser film sleeves**!',
    takeaways: [
      'Crimp RJ45 Ethernet patch cables uniformly to T568B at both ends and verify sequential 1–8 continuity before deployment.',
      'Remove printer paper jams gently in the natural paper travel direction to protect delicate fuser sleeves and sensors.'
    ],
    qs: [
      { q: 'Which standard 8-wire Ethernet colour order (Pins 1–8) defines the T568B straight-through patch cable convention used across most school computer labs?', opts: ['All blue wires together', 'White-Orange, Orange, White-Green, Blue, White-Blue, Green, White-Brown, Brown', 'Red, Black, Yellow, Green twice', 'Random pairs matched at ends'], ans: 1, exp: 'Consistent T568B twisted-pair pinout (especially Green on pins 3 & 6) eliminates crosstalk interference at 100/1000 Mbps.' },
      { q: 'Why must school lab technicians inspect a rebooting Wi-Fi router’s 12V wall power adapter first before assuming the main router failed?', opts: ['Adapters never break', 'Cheap 12V switching bricks commonly fail under 24/7 heat causing voltage sag loops—fixed cheaply with a matching 12V replacement', 'Routers use 230V AC direct', 'Antennas carry 12V'], ans: 1, exp: 'Weak aging filter capacitors inside power bricks starve router radios during peak transmit bursts.' }
    ]
  },
  {
    w: 10,
    title: 'BECE Hardware & GSM Practical Diagnostic Sprint',
    subs: ['Rapid Recall: Rosin Smoke, Diode Mode, Laptop Sequence & T568B', 'USB Current Traces & Flashlight LCD Isolation', 'Spot-the-Unsafe-Shortcut Questions'],
    sum: 'Targeted JSS 3 BECE exam review drilling diagnostic logic, safe repair sequencing, and ethics scenarios.',
    sec1: 'Review five gold-medal BECE distinctions cleanly: **(1)** Always **disconnect battery FIRST** & **pre-glue dry test** screens; **(2)** **Red-on-Ground Diode Mode** reads `0.000` on shorted caps & `OL` on broken tracks; **(3)** **Rosin Smoke** locates shorted caps cleanly (verify rail voltage first!); **(4)** **Angled Flashlight** proves dead backlight vs dead LCD; **(5)** **Live Linux USB** rescues files BEFORE wipes + confirm **FRP/NVRAM** safety!',
    tblHeaders: ['Exam Scenario', 'Instant Winning Choice', 'Eliminate Trap'],
    tblRows: [
      ['Dead laptop brick LED turns OFF', 'Internal laptop short circuit tripping adapter', 'Don’t replace healthy brick!'],
      ['Wet phone on table', 'Power OFF + remove battery + IPA cleaning fast', 'Reject uncooked rice bath!'],
      ['Deleted thesis on healthy USB', 'Recover onto SEPARATE drive cleanly', 'Never save onto same USB!']
    ],
    sec2: 'Read every BECE troubleshooting stem carefully from power source toward load—logical tracing defeats tricky distractors fast!',
    takeaways: [
      'Linking observed symptoms (0A vs 1.8A, brick LED off, faint flashlight icon, 0.000 both-ends cap) directly isolates faults.',
      'Zero-shortcut safety habits (ESD, Kapton shielding, FRP sign-out, separate backup drives) guarantee full exam credit.'
    ],
    qs: [
      { q: 'A tablet arrives black after someone swapped its screen with the battery left connected. Flashlight shines faint readable home icons on screen. Which circuit blew and how could it have been prevented?', opts: ['CPU shattered; needed rice bath', 'Display Backlight boost circuit/fuse blew; prevented completely by unplugging battery connector FIRST before touching LCD flexes', 'Wi-Fi broke; needed T568B', 'CMOS battery died'], ans: 1, exp: 'Live hot-plugging shorts high-voltage backlight pins; angled light confirms active LCD matrix.' },
      { q: 'Which complete hardware/software diagnostic pair is completely accurate for JSS 3 BECE prep?', opts: ['Rosin Smoke -> isolates hot shorted SMD caps; Live Linux USB -> rescues files cleanly before wiping broken Windows', 'Plumbing acid flux -> cleans PCBs safely', 'Format NVRAM -> speeds SIM signal', 'Pulling jammed printer sheets backward -> cleans fuser'], ans: 0, exp: 'Controlled thermal localization and non-destructive Linux data rescue exemplify pro craft.' }
    ]
  },
  {
    w: 11,
    title: 'Planning a Lean Student GSM/PC Repair Startup Ethically',
    subs: ['Starter Bench Budget: Multimeter, Iron, Hot-Air, USB Meter & Mat', 'Choosing Niche Strengths (Software + Port/Screen Swaps First)', 'Building Referral Trust Across Campus & Town'],
    sum: 'Mapping an affordable realistic starter tool budget and ethical customer-trust growth plan for young repair techs.',
    sec1: 'You don’t need ₦5,000,000 of laser machines to start cleanly! An affordable **Tier-1 Starter Kit**—**Quality Soldering Station + Digital Multimeter + USB Amp Doctor + Brass Wool + ESD Mat/Spudgers + Rosin Flux + 99% IPA + 2 Rescue USBs**—handles **85% of lucrative screen, port, SSD, CMOS, thermal-paste, and software fixes** reliably, earning profit to reinvest cleanly into a **Bench DC Supply & Stereo Microscope** later!',
    tblHeaders: ['Growth Stage', 'Core Realistic Toolkit', 'Profitable Services'],
    tblRows: [
      ['Phase 1 (Starter Bench)', 'Multimeter, ESD kit, Soldering iron, USB meter, Live USBs', 'SSD/RAM upgrades, screen swaps, port repairs, repaste, OS fixes'],
      ['Phase 2 (Board Diagnostics)', 'Add 4V/30V Bench PSU, Hot-Air Station, Microscope, Rosin', 'Short hunting, BGA charging/audio ICs, jumper reconstruction'],
      ['Trust Multiplier', 'Written intake receipts + original vs aftermarket honesty + 30d warranty', 'Steady student, teacher & office referrals!']
    ],
    sec2: 'Start with **one spotless, honest desk corner** and reinvest **30% of profit steadily into better precision tools**!',
    takeaways: [
      'A modest core toolkit covers 85% of high-demand PC and smartphone repairs cleanly when backed by disciplined diagnostics.',
      'Reinvesting early profits steadily upgrades benches toward micro-soldering scopes and bench power supplies without debt traps.'
    ],
    qs: [
      { q: 'Why does starting a new repair bench by mastering clean SSD/RAM upgrades, repasting, port swaps, and pre-tested screen replacements outperform buying complex BGA machines immediately without board skills?', opts: ['SSDs grow infinitely', 'High-demand lower-risk services generate steady daily cashflow and diagnostic experience while building capital safely for advanced scopes', 'BGA machines cannot fix phones', 'Clients dislike SSDs'], ans: 1, exp: 'Staged capability growth reduces financial risk and accidental expensive board losses.' },
      { q: 'What ethical client habit differentiates thriving long-term repair workshops from struggling street roadside booths?', opts: ['Hiding broken screws inside frames', 'Providing signed intake checks, honest multi-grade part quotes, strict data privacy, and verified 7-point testing before handover', 'Guessing faults blindly', 'Using raw kitchen rice'], ans: 1, exp: 'Consistent integrity and clean QA turn one-off customers into lifelong advocates.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 3 Hardware & GSM Capstone & SS 1 Engineering Launch',
    subs: ['Synthesizing JSS 1–3 Bench, Software & Board Foundations', 'Transitioning to SS 1 Deep Power Architecture & Embedded Diagnostics', 'Pledge of Digital Privacy & Zero-Shortcut Repair'],
    sum: 'Closing Junior Secondary Computer Hardware & GSM Repairs prepared for BECE excellence and SS 1 engineering depth.',
    sec1: 'Bravo completing Junior Secondary **Computer Hardware & GSM Repairs**! From ESD wrist straps in JSS 1 to **3-rail POST codes & micro-soldering** in JSS 2, right through **Rosin Smoke short finding, Laptop 19V->3.3V EC sequences, BGA Pin-1 awareness, Live Linux data recovery, and USB-C PD `CC1/CC2` handshakes**, you enter **SS 1** equipped with formidable real-world engineering intuition!',
    tblHeaders: ['JSS Mastery Arc', 'Core Competency', 'SS 1 Next Horizon'],
    tblRows: [
      ['Physical & ESD Care', 'Battery-first, no long-screw damage, Kapton, UV mask', 'Multi-layer oscilloscope waveforms & hot-air BGA profiles'],
      ['Power & Board Logic', 'USB/Bench amps, Red-on-Ground Diode, Rosin, Laptop B+', 'Buck PWM ICs, Gate drivers & deep logic-board troubleshooting'],
      ['OS, Network & Ethics', 'T568B, Linux rescue, NVRAM/FRP safety & client privacy', 'Advanced firmware tooling, RAID/NVMe & enterprise service ops']
    ],
    sec2: 'Step proudly into national BECE exams and SS 1—skilled hands, curious minds, and unshakeable honesty!',
    takeaways: [
      'Methodical signal/voltage tracing replaces expensive guesswork across laptops, desktops, networks, and smartphones.',
      'Protecting user data privacy and honest diagnostics honours every household trusting you with their devices.'
    ],
    qs: [
      { q: 'Which capstone mindset captures the complete JSS 1–JSS 3 Computer Hardware and GSM Repairs curriculum?', opts: ['Swap costly boards blindly and snoop user photos', 'Diagnose methodically from source to load using safe ESD/current limits, protect client data/FRP/NVRAM integrity, and execute clean verified repairs', 'Use metal prying knives and plumbing acid flux', 'Never verify SIM signals after reassembly'], ans: 1, exp: 'Scientific diagnostics, precision workmanship, and ethical trust define top hardware engineers.' },
      { q: 'Upon entering SS 1 Hardware & GSM engineering, which foundational measurement habit from JSS 3 accelerates advanced motherboard troubleshooting most?', opts: ['Replacing parts randomly by colour', 'Checking schematic rail identities, standby 3.3V/5V/B+ voltages, and Red-on-Ground Diode Mode benchmarks systematically before applying heat', 'Skipping pre-checks', 'Forgetting Pin-1 marks'], ans: 1, exp: 'Structured non-destructive measurement narrows complex board faults cleanly before soldering starts.' }
    ]
  }
];

export const TRADE_GSM_JSS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('gsm', 'Computer Hardware and GSM Repairs', 'JSS 1', '2nd Term', JSS1_T2),
  ...buildTermTopics('gsm', 'Computer Hardware and GSM Repairs', 'JSS 2', '2nd Term', JSS2_T2),
  ...buildTermTopics('gsm', 'Computer Hardware and GSM Repairs', 'JSS 3', '2nd Term', JSS3_T2)
];
