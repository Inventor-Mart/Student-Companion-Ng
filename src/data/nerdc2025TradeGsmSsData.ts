import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const SS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Buck Converters, PWM Controllers & Motherboard Power Architecture',
    subs: ['Stepping 19V/4.2V Efficiently Down to 1.0V CPU Cores', 'High-Side vs Low-Side MOSFETs & Bootstraps', 'Reading Inductor Coils & Filtering Ripple'],
    sum: 'Senior secondary hardware engineering exploring synchronous buck converters generating delicate 1V–3.3V processor rails.',
    sec1: 'How does a `19.5V` laptop charger cleanly feed a **`1.05V 40A` Intel/AMD CPU** without melting like a toaster? Via **Synchronous Buck Converters**! A **PWM Controller IC** rapidly switches **High-Side and Low-Side MOSFETs** hundreds of thousands of times per second (`~300–800 kHz`) into a **heavy Power Inductor Coil + Low-ESR Capacitors**, smoothing pulsed energy cleanly down to rock-steady `1.05V`!',
    tblHeaders: ['Buck Stage Part', 'Role', 'Classic Fault Symptom'],
    tblRows: [
      ['PWM Controller IC', 'Drives alternating MOSFET gates via Bootstrap caps', 'Missing Vout despite healthy 19V Vin & Enable signal!'],
      ['High-Side MOSFET', 'Connects 19V Vin briefly to Switching Node', 'If shorted Drain-to-Source -> slams lethal 19V STRAIGHT onto 1.0V CPU!!'],
      ['Buck Coil + Filter Caps', 'Smooths high-frequency pulses into flat DC', 'Cracked coil or shorted tantalum cap drags rail dead']
    ],
    sec2: '**CRITICAL BENCH CHECK:** Before soldering a new PWM IC on a dead CPU rail, ALWAYS check **High-Side MOSFET Drain-to-Source resistance**—a shorted High-Side MOSFET kills replacement chips in 1 millisecond!',
    diagram: 'gsm-pcb-diagnostics',
    takeaways: [
      'Synchronous Buck Converters step 19V/4.2V supplies efficiently down to 0.8V–3.3V using rapid MOSFET switching, inductors, and capacitors.',
      'A shorted High-Side buck MOSFET risks sending full 19V directly onto low-voltage CPU/GPU silicon.'
    ],
    qs: [
      { q: 'Why do modern laptop and smartphone boards use Synchronous Buck Converters rather than simple resistors to drop 19V/4.2V down to 1.0V for CPUs?', opts: ['Resistors cost ₦1 million', 'Dropping 18V across linear resistors at 30A wastes ~540W of catastrophic heat, whereas switching Buck converters achieve >90% cool efficiency', 'Buck coils create AC mains', 'Resistors block DC'], ans: 1, exp: 'High-frequency PWM switching stores energy efficiently in magnetic inductors with minimal heat waste.' },
      { q: 'What catastrophic board damage frequently happens if a laptop’s High-Side VCORE MOSFET fails shorted internally (Drain-to-Source)?', opts: ['Screen turns greener', 'Full 19.5V B+ voltage slams directly onto the delicate ~1.0V CPU core, frequently destroying the processor permanently', 'BIOS resets date', 'RAM doubles capacity'], ans: 1, exp: 'Testing Diode Mode across CPU/GPU power coils immediately reveals deadly low-ohm shorts.' }
    ]
  },
  {
    w: 2,
    title: 'Oscilloscope & Logic Analyzer Diagnostics on Motherboards',
    subs: ['Why Multimeters Miss Nanosecond Clock & SPI Signals', 'Checking 32.768 kHz RTC & 24 MHz Main Crystals', 'Sniffing BIOS SPI Flash Activity During Boot'],
    sum: 'Using oscilloscopes to observe crystal clocks and BIOS chip communication invisible to basic DC multimeters.',
    sec1: 'A plain DC multimeter averages fast signals into vague `~1.6V` guesses—it CANNOT tell whether a **`32.768 kHz` Watch Crystal** or **BIOS SPI Clock** is actually ticking! Touching a `10×` **Oscilloscope Probe** onto crystal pins immediately reveals crisp **sine/square oscillations** AND confirms **`SPI Chip Select (`CS#`) + Clock (`CLK`)` bursts** the moment Power is pressed!',
    tblHeaders: ['Signal Tested', 'Multimeter Shows', 'Oscilloscope Reveals'],
    tblRows: [
      ['32.768 kHz RTC Crystal', 'Static ~0.5V–1.2V DC guess', 'True crisp 32.768 kHz waveform confirming Southbridge/PCH life!'],
      ['SPI BIOS Chip (Pin 1 / Pin 6)', 'Flat ~3.3V look', 'Bursts of clean 3.3V square data packets proving EC/PCH reads BIOS!'],
      ['Buck Switching Node (LX)', 'Vague ~1.8V average', 'Clean crisp ~500 kHz square switching pulses -> PWM healthy!']
    ],
    sec2: 'Remember **Zero Activity on SPI BIOS Pin 1/6** at boot points straight to missing EC power/reset or dead crystal rather than corrupt Windows files!',
    takeaways: [
      'Oscilloscopes expose high-frequency clocks, PWM switching nodes, and SPI BIOS read bursts invisible to static DC multimeters.',
      'Verifying the 32.768 kHz RTC clock and BIOS SPI chip-select pulses rapidly confirms PCH/EC initialization health.'
    ],
    qs: [
      { q: 'Why can a digital multimeter NOT prove reliably whether a laptop’s 32.768 kHz RTC crystal oscillator is actively oscillating?', opts: ['Probes melt crystals', 'DC multimeters average fast AC waveforms slowly (~1 Hz), hiding missing clock pulses that an Oscilloscope reveals crisply', 'Crystals operate at 230V', 'Multimeters lack screens'], ans: 1, exp: 'High-bandwidth time-domain oscilloscope traces visualize kilohertz/megahertz wave presence directly.' },
      { q: 'Right after pressing a laptop’s Power button, seeing crisp data/clock bursts on Pin 1 (CS#) and Pin 6 (CLK) of the SPI BIOS chip confirms what?', opts: ['Hard drive full', 'The Embedded Controller / PCH chipset successfully woke up and began reading system BIOS boot instructions', 'Battery swollen', 'Fan backwards'], ans: 1, exp: 'Active SPI transactions prove core standby power, clocks, and controller reset lines are functioning.' }
    ]
  },
  {
    w: 3,
    title: 'BIOS / UEFI Chip Extraction, Hex Backups & Clean ME Region',
    subs: ['Unsoldering 8-Pin SOIC-8 BIOS Flash With Hot Air', 'Reading & Verifying Original Binaries With CH341A / RT809F Programmer', 'Why Backing Up Factory Serial/MAC Before Re-Flashing Matters'],
    sum: 'Programming 8-pin SPI BIOS chips safely with hardware programmers while preserving factory DMI/Windows keys.',
    sec1: 'When a power outage corrupts a laptop’s **UEFI BIOS Flash chip**, USB installers won’t even start! Carefully hot-air lift the **8-pin SOIC-8 SPI chip** (`1.8V` vs `3.3V`—CHECK DATASHEET FIRST so `3.3V` programmer doesn’t fry a `1.8V` chip!), clamp into a programmer (`RT809F` / `CH341A`), **READ & SAVE 2 COPIES OF THE ORIGINAL CORRUPT `.BIN` FIRST** (storing original Serial, Windows Key & **Intel ME Region**!), verify clean write, and solder back neatly!',
    tblHeaders: ['BIOS Flash Guard', 'Why Mandatory', 'If Ignored'],
    tblRows: [
      ['Check 1.8V vs 3.3V Chip Spec!', 'Modern thin laptops use 1.8V SPI Flash!', 'Slamming 3.3V programmer straight on 1.8V chip fries it permanently!'],
      ['Save Original .BIN Twice First', 'Retains unique Laptop Serial, Service Tag & Win Digital Key', 'Random internet BIOS loses fan speeds & slows boot 30 seconds (dirty ME)!'],
      ['Pin-1 Chamfer / Dot Mark', 'Align Pin 1 identically on ZIF adapter & board', 'Backwards chip burns hot within 3 seconds of power!']
    ],
    sec2: 'Notice that classic Intel clue: flashing an unmatched random `.bin` without cleaning the **Intel ME Region** makes the laptop sit black for **25–30 seconds** before showing the logo!',
    takeaways: [
      'Verify whether a SPI BIOS chip is 3.3V or 1.8V (using an adapter if 1.8V) before attaching hardware programmers.',
      'Always back up the original BIOS binary twice to preserve factory DMI serials and Intel Management Engine (ME) alignment.'
    ],
    qs: [
      { q: 'What fatal mistake destroys a modern laptop’s 1.8V Winbond SPI BIOS chip inside a standard cheap 3.3V USB EEPROM programmer socket?', opts: ['Wrong cable colour', 'Omitting the required 1.8V voltage-level adapter, subjecting the 1.8V flash silicon to damaging 3.3V programming stress', 'Chip faces north', 'Missing thermal paste'], ans: 1, exp: 'Always verify exact chip part-number voltage rating and mount 1.8V adapters whenever required.' },
      { q: 'Why do experienced laptop technicians ALWAYS save two copies of the original corrupted BIOS binary before flashing a replacement file?', opts: ['Sells online fast', 'Preserves factory motherboard serial numbers, Service Tags, Windows keys, and clean ME region structure needed to rebuild a clean boot image', 'Frees RAM sticks', 'Doubles SSD capacity'], ans: 1, exp: 'DMI metadata and clean ME transfer prevent 30-second black-boot delays and missing hardware IDs.' }
    ]
  },
  {
    w: 4,
    title: 'Smartphone PMICs, Sub-PMICs & Power-On Sequencing',
    subs: ['How Power Management ICs Generate LDO & Buck Rails', 'Tracing PWRKEY -> PMIC -> Reset -> CPU Clock', 'Distinguishing Dead PMIC From Dead Storage UFS/eMMC'],
    sum: 'Understanding multi-rail smartphone PMICs and separating failing PMIC power outputs from faulty NAND flash storage.',
    sec1: 'Inside modern phones, one **PMIC (Power Management IC)** orchestrates 15–25 distinct **Buck (`0.8V–1.3V`)** and **LDO (`1.8V / 2.8V / 3.0V`)** voltage rails in microsecond lockstep! Hold **Power Key**: PMIC checks battery ID/Temp (`BAT_THERM`), launches **`1.8V` VIO** -> **`1.2V/0.8V` CPU** -> **`2.8V` UFS/eMMC Storage** -> sends **`PS_HOLD`** reset release so the CPU executes boot! Notice if **`PS_HOLD` stays `0V`** or storage rail dies, the phone stalls steadily around **`70–110 mA`** indefinitely on bench supply!',
    tblHeaders: ['Bench Amp Stall Clue', 'Rail / Component Suspect', 'Next Diagnostic Test'],
    tblRows: [
      ['Jumps cleanly 70 mA -> drops straight to 0 mA on release', 'Missing CPU Hold / Dead PMIC LDO / Bad UFS', 'Probe PMIC Buck coils & 1.8V VIO during key hold!'],
      ['Freezes rock-steady at ~90–140 mA forever (no display)', 'CPU alive waiting—often dead/unseated eMMC/UFS storage or corrupt boot!', 'Plug USB to PC—does it show Qualcomm EDL 9008 / MTK Preloader?'],
      ['"Battery Temperature Too Low / High" Fake Warning!', 'Broken BAT_THERM NTC resistor line (not bad charger!)', 'Inspect thermistor resistor (~10kΩ/100kΩ) or battery ID middle pins!']
    ],
    sec2: 'Seeing **Qualcomm 9008 (`QDLoader`)** or **MTK USB Port** instantly on PC when a phone sits frozen at `~100 mA` tells you cleanly **CPU & PMIC live—it’s either software boot or damaged eMMC/UFS!**',
    takeaways: [
      'A smartphone frozen steadily near 80–140 mA showing Qualcomm 9008 / MTK USB on PC indicates active CPU/PMIC awaiting healthy flash storage or firmware.',
      'Fake "Battery Temperature Too Cold/Hot" charging blocks usually trace to open BAT_THERM thermistor sense lines or battery connector pins.'
    ],
    qs: [
      { q: 'A modern smartphone stops charging with a red triangle saying "Charging Paused: Battery Temperature Too Low" inside a warm 32°C room. What circuit is usually faulty?', opts: ['Speaker buzzer', 'The Battery Thermistor (BAT_THERM / NTC) sense resistor line or damaged battery connector ID pin', 'Screen glass', 'SIM card holder'], ans: 1, exp: 'If the NTC sense path reads open or wrong resistance, PMIC safety logic blocks charging cleanly.' },
      { q: 'A dead black smartphone freezes around ~110 mA on a 4.0V bench supply and pops up immediately in Windows Device Manager as "Qualcomm HS-USB QDLoader 9008". What does this prove?', opts: ['PMIC and CPU are both burnt dead', 'PMIC power rails and CPU core are alive and communicating over USB, isolating the fault cleanly to corrupt flash firmware or failing eMMC/UFS storage', 'USB-C cable cut', 'Screen backlight broken'], ans: 1, exp: 'EDL 9008 emergency boot-ROM enumeration proves SoC, crystal, USB lines, and core PMIC rails work.' }
    ]
  },
  {
    w: 5,
    title: 'RF Cellular Signals, Antennas, Basebands & Wi-Fi/BT Front-Ends',
    subs: ['Diagnosing "No Service", "Searching..." & "Radio Off"', 'Coaxial Cable, Antenna Tuner & Transceiver/PA Paths', 'Checking *#06# IMEI Presence to Separate Baseband vs Antenna Faults'],
    sum: 'Isolating smartphone "No Service" faults cleanly between physical antennas, Baseband ICs, and Power Amplifiers.',
    sec1: 'First step on EVERY *"No Network / Searching"* phone: dial **`*#06#`** (or check Settings -> About)! **If IMEI displays crisp 15 digits**, the **Baseband Processor & RF memory live**—so hunt physical breaks: **unplugged coaxial RF wire, crushed antenna spring finger, corroded SIM reader pin, or dead RF Power Amplifier (PA)**! **If `*#06#` comes up BLANK or Baseband shows `Unknown`**, the fault sits deep in **Baseband CPU power, solder cracks from heavy drop, or corrupted NVRAM!**',
    tblHeaders: ['Diagnostic Check (*#06#)', 'Finding', 'Fault Zone'],
    tblRows: [
      ['IMEI Visible + Shows Carriers in Manual Search, Fails Calls', 'Transmitter Power Amplifier (PA) or Antenna Switch problem', 'Inspect PA power supply rail & coaxial antenna continuity'],
      ['IMEI Visible + "Insert SIM" With Good SIM', 'SIM tray switch, corroded reader pins, or V_SIM 1.8V/3.0V missing', 'Diode-mode test all 6 SIM connector pads!'],
      ['IMEI Blank / "Baseband Version: Unknown"', 'Missing Baseband PMIC voltage OR cracked BGA solder balls under Baseband IC', 'Check Baseband Buck rails before touching software!']
    ],
    sec2: 'Dialing **`*#06#`** takes 3 seconds and immediately tells you whether to inspect an unplugged `₦1,000` antenna cord OR troubleshoot a deep motherboard Baseband rail!',
    takeaways: [
      'Dialing *#06# separates intact Baseband/IMEI (antenna, SIM pins, or RF PA faults) from dead Baseband chips or cracked BGA joints ("Unknown Baseband").',
      'Always test all 6 SIM card socket pins in Diode Mode before swapping baseband components.'
    ],
    qs: [
      { q: 'A customer drops their phone; afterwards it reads "No Service". Dialing *#06# shows "Invalid / Blank" and Settings lists "Baseband: Unknown". Where does the root fault most likely sit?', opts: ['Broken plastic back cover', 'Cracked solder balls under the Baseband Processor/PMIC or missing Baseband power rail rather than just a loose wire', 'SIM tray dust only', 'Dirty earpiece mesh'], ans: 1, exp: 'Missing Baseband enumeration indicates processor communication/power loss rather than simple antenna attenuation.' },
      { q: 'On a phone displaying a valid IMEI via *#06# and reading MTN SIM contacts cleanly, yet getting "Zero Bars" indoors while friends have full bars—what simple hardware part must be inspected FIRST?', opts: ['Battery glue', 'The internal round RF Coaxial Antenna wire and spring contact pins on the bottom sub-board', 'Volume buttons', 'Screen OCA layer'], ans: 1, exp: 'Detached coaxial connectors leave receivers severely deaf despite intact cellular chips.' }
    ]
  },
  {
    w: 6,
    title: 'Audio Codecs, Amplifiers & MEMS Microphones Troubleshooting',
    subs: ['Diagnosing Dead Mic vs Dead Earpiece vs Cracking Loudspeaker', 'Understanding Digital I2S Audio vs Analog Mic Lines', 'Using Voice Recorder + Headset Tests to Pinpoint Codec Faults'],
    sum: 'Isolating audio faults cleanly across bottom mics, earpieces, smart speaker amps, and main Audio Codecs.',
    sec1: 'Before opening an audio-faulty phone, run **3 fast non-invasive software checks**: **(1) Plug wired/Bluetooth headset** -> if crystal clear, Audio Codec + CPU process sound fine! **(2) Open Voice Recorder & tap screen softly** -> distinguishes **Bottom Call Mic** vs **Top Video/Noise-Cancel Mic**! **(3) Play loud ringtone** -> rattling crackle = torn physical **Loudspeaker coil** or iron filings stuck to speaker magnet; dead silence despite healthy speaker (`~8 Ω`) = blown **Smart Speaker Amp IC**!',
    tblHeaders: ['Audio Clue', 'Impedance / Diode Check', 'Probable Component'],
    tblRows: [
      ['Speaker & Earpiece Measure ~8 Ω / ~32 Ω OK', 'Test coils directly with multimeter Ω', 'If coils read good yet completely silent -> trace Audio Amp / Codec!'],
      ['Bluetooth / Headset Works; Phone Dead Both Ends', 'Internal I2S routing alive; check local rails/Codec', 'Check Audio Codec chip / cracked audio amplifier pads!'],
      ['Muffled Rattling Sound After Metal Shop Drop', 'Inspect magnet grille under lens', 'Tiny magnetic iron grinder shavings clinging onto speaker diaphragm!']
    ],
    sec2: 'Check clean **Bluetooth headset audio**: if BOTH calls AND music work over Bluetooth while phone speaker/mic stay dead, **Audio Codec / Speaker Amp IC** is isolated immediately!',
    takeaways: [
      'Testing wired/Bluetooth headsets and voice-recorder apps separates failing physical mics/speakers from deeper Audio Codec or Smart Amp IC faults.',
      'Healthy mobile loudspeakers measure ~6–8 Ω while earpieces measure ~28–32 Ω in resistance mode.'
    ],
    qs: [
      { q: 'A phone plays zero sound from BOTH its loudspeaker AND earpiece, and callers hear nothing from the internal mic—YET plugging a Bluetooth headset lets calls and music work flawlessly! What is isolated?', opts: ['Speaker dust only', 'System CPU is fine, pointing cleanly to the onboard Audio Codec / Amplifier circuit or shared board audio power rail', 'Dead battery', 'SIM expired'], ans: 1, exp: 'Bluetooth bypasses analog onboard DAC/Codec speakers and mic paths directly via wireless baseband.' },
      { q: 'What approximate resistance should a healthy disconnected smartphone bottom loudspeaker coil measure across its two brass pads?', opts: ['50,000 Ω', '0.00 Ω dead short', '6 Ω – 8 Ω (vs ~28–32 Ω on smaller earpieces)', '10 MΩ'], ans: 2, exp: 'Moving voice coils exhibit predictable low DC impedance confirming continuity.' }
    ]
  },
  {
    w: 7,
    title: 'Display & Touch Circuits: Backlight Drivers, I2C Touch & OLED Rails',
    subs: ['High-Voltage LCD Backlight (`+20V` Boost) vs Bipolar OLED (`+4.6V / -4.4V`)', 'Tracing I2C Touch Lines (SDA, SCL, INT, RST)', 'Why One Dropped Capacitive Filter Kills Multi-Touch'],
    sum: 'Contrasting LCD high-voltage backlight circuits against OLED dual-polarity supplies and diagnosing dead I2C touch panels.',
    sec1: 'Understand how **LCD** and **AMOLED/OLED** screens draw power differently! Classic **IPS LCDs** need a **`18V–25V` LED Boost Driver** (one tiny blown **Filter Coil / Boost Diode** blacks out the whole screen!). **OLEDs** skip backlights—instead requiring **`+4.6V (ELVDD)` AND `-4.4V (ELVSS)`** bipolar power from a tiny **Display PMIC**! Meanwhile, finger touches travel over **4 key I2C pins: `SDA`, `SCL`, `INT`, `RST`**—if **one I2C pull-up resistor (`1.8V`)** breaks, touch freezes 100% even on brand-new screens!',
    tblHeaders: ['Display Tech', 'Key Power Signature', 'Common No-Display / No-Touch Root'],
    tblRows: [
      ['IPS / TFT LCD', 'High-voltage LEDA (+20V) & LEDK returns', 'Blown backlight coil/fuse or shorted boost Schottky diode'],
      ['AMOLED / OLED', 'Dual ELVDD (+4.6V) + ELVSS (-4.4V) + AVDD (+7V)', 'Faulty Display PMIC or cracked corner OLED glass seals'],
      ['Capacitive Touch (Both)', 'I2C Bus (1.8V pull-ups on SDA & SCL + RST/INT)', 'Missing 1.8V pull-up or torn touch FPC filter coil!']
    ],
    sec2: 'Remember: OLEDs ONLY output **`+4.6V / -4.4V`** briefly **when a genuine OLED panel plugs in and responds via TE/ID handshake**—testing an empty unplugged OLED socket often reads `0V` safely!',
    takeaways: [
      'LCD displays depend on ~20V boost backlight drivers, while OLED panels require dual-polarity +4.6V / -4.4V display rails.',
      'Checking 1.8V I2C pull-ups (SDA/SCL) and Reset/Interrupt pins quickly diagnoses brand-new screens with dead touch.'
    ],
    qs: [
      { q: 'After trying two verified good replacement screens on a water-damaged smartphone, the display lights up vividly YET touch input refuses to respond completely. Which communication bus pins should be checked in Diode Mode?', opts: ['Charging VBUS pins', 'Capacitive Touch I2C lines (SDA, SCL, INT, RST) and their 1.8V power rail', 'Coaxial Wi-Fi antenna', 'Loudspeaker spring pins'], ans: 1, exp: 'Dead touch on proven screens points directly to broken or shorted I2C/SPI touch controller board lines.' },
      { q: 'Why does testing an EMPTY, unplugged OLED display connector on a smartphone often measure 0V on ELVDD (+4.6V) and ELVSS (-4.4V)?', opts: ['OLEDs use AC mains', 'The Display PMIC waits for an attached screen’s ID/enable confirmation handshake before turning on active bipolar OLED rails', 'Backlight battery dead', 'Multimeter probes reversed'], ans: 1, exp: 'Smart display drivers avoid powering high-contrast OLED rails into open empty sockets.' }
    ]
  },
  {
    w: 8,
    title: 'Liquid-Damage Board Restoration: Ultrasonic Baths & Corrosion Rules',
    subs: ['Why Tap Water & Salt Sweat Eat Board Traces Fast', 'Ultrasonic Cleaning With 99% IPA / Specialized Board Fluids', 'Inspecting Hidden Corrosion Under EMI Shields & Connectors'],
    sum: 'Restoring liquid-damaged phone and laptop boards safely through shield removal, ultrasonic IPA baths, and trace checks.',
    sec1: 'Rainwater, pocket sweat, or spilled Milo doesn’t fry chips magically—**dissolved minerals + live battery power trigger rapid galvanic electrolysis**, dissolving hair-thin copper legs into crusty green-white salt within hours! Save wet boards properly: **(1) Remove battery immediately**; **(2) Gently pop/desolder EMI metal shields** where liquid hides unseen; **(3) Run soft ultrasonic bath or toothbrush scrub with 99% Isopropyl Alcohol** (remove mics/screens/cameras FIRST!); **(4) Reflow/replace visibly green-rotted pins!**',
    tblHeaders: ['Liquid Rescue Step', 'Mandatory Safeguard', 'Fatal Error'],
    tblRows: [
      ['Remove Vulnerable Modules First', 'Detach screens, cameras, stickers & MEMS mics BEFORE IPA bath!', 'Alcohol destroys LCD layers, camera lens coatings & mic diaphragms!'],
      ['Inspect Under Metal Shields', 'Lift clip-on/soldered shields to clean green crusty pools underneath', 'Cleaning shiny outer board while acid stews silently under CPU shield!'],
      ['Dry Thoroughly', 'Warm gentle air (< 65°C) + visual microscope dry check before battery plug', 'Plugging battery while wet puddles linger under BGAs!']
    ],
    sec2: '**NEVER drop a complete phone motherboard WITH cameras or LCD still attached into an ultrasonic cleaner bath!** Strip every removable module off first!',
    takeaways: [
      'Always strip cameras, displays, batteries, and sensitive microphones off PCBs before ultrasonic or IPA liquid cleaning.',
      'Remove or inspect beneath EMI shields where trapped minerals drive silent galvanic trace decay.'
    ],
    qs: [
      { q: 'Which components MUST be physically removed or masked completely away from a smartphone motherboard BEFORE placing it in an Ultrasonic Isopropyl Alcohol cleaner?', opts: ['Copper ground shields', 'Camera modules, displays, batteries, and delicate pinhole MEMS microphones', 'Resistors', 'Screw holes'], ans: 1, exp: 'Ultrasonic vibration and solvent seep permanently ruin camera actuators, LCD backlights, and microphone diaphragms.' },
      { q: 'Why do half-hearted exterior toothbrush wipes often see water-damaged laptops fail again 3 weeks later?', opts: ['Brushes turn green', 'Minerals trapped invisibly underneath metal EMI shields and BGA chips continue slow electrochemical corrosion until flushed and re-flowed cleanly', 'Airplanes dry slower', 'Fans invert direction'], ans: 1, exp: 'Unflushed salts under shields slowly eat copper vias through humidity cycles.' }
    ]
  },
  {
    w: 9,
    title: 'Advanced Laptop Diagnostics: GPU Artifacts, RAM & Embedded Storage',
    subs: ['Diagnosing Coloured Vertical Blocks / Checkerboard GPU Crashes', 'Testing Suspect RAM With MemTest86 Before Replacing Boards', 'NVMe M.2 Thermal Throttling & SMART Health Reads'],
    sum: 'Separating failing laptop RAM and SSD SMART health alerts from genuine GPU/VRAM BGA hardware artifacts.',
    sec1: 'Strange flickering squares across a laptop screen don’t automatically mean broken LCD glass—plug an **external HDMI monitor**! **If clean external monitor works cleanly** while built-in lid glitches, suspect **LVDS/eDP Hinge Video Cable or Laptop Panel**; **if identical garbled checkerboard lines appear ON BOTH internal AND external screens**, suspect **GPU / VRAM memory or RAM**! Check **CrystalDiskInfo (SMART)** for dying SSDs and **MemTest86** for bad RAM!',
    tblHeaders: ['Display Glitch Test', 'External HDMI Result', 'Exact Diagnosis'],
    tblRows: [
      ['Flicker / Pink lines on laptop LCD', 'External HDMI crystal clear!', 'Broken hinge eDP ribbon cable or faulty LCD panel!'],
      ['Garbled geometric blocks / Driver BSOD', 'Identical corruption on BOTH screens!', 'Failing dedicated GPU / VRAM BGA solder joints or bad system RAM!'],
      ['Slow freezing + "Disk 100%" stalls', 'Check CrystalDiskInfo SMART attributes', 'Failing SSD spare blocks—clone data IMMEDIATELY before total sudden death!']
    ],
    sec2: 'Checking **External HDMI Output** takes 10 seconds and prevents ordering costly wrong replacement laptop screens!',
    takeaways: [
      'Testing an external HDMI display immediately separates broken laptop hinge cables/panels from motherboard GPU/RAM failures.',
      'Reading SMART drive health indicators (CrystalDiskInfo) alerts users early to failing SSDs before total data loss.'
    ],
    qs: [
      { q: 'A laptop screen flickers with horizontal purple stripes, yet plugging a classroom HDMI projector into the side HDMI port displays a razor-sharp clean picture. What is isolated cleanly?', opts: ['Dead GPU chip', 'The GPU and motherboard video generation work cleanly—the fault lies strictly inside the laptop’s internal eDP hinge video cable or LCD screen', 'Corrupt SSD', 'Dead battery'], ans: 1, exp: 'Clean external digital HDMI output exonerates GPU rendering hardware cleanly.' },
      { q: 'Why should technicians run a quick SMART SSD health check on laptops suffering sudden 10-second freezes and corrupt file errors?', opts: ['Increases SSD gigabytes', 'Reveals failing flash wear or reallocated bad sectors early so priceless user data can be cloned away safely before complete controller lockup', 'Clears RAM dust', 'Updates BIOS time'], ans: 1, exp: 'SSDs often degrade sharply with little audible warning compared to clicking HDDs.' }
    ]
  },
  {
    w: 10,
    title: 'Enterprise PC Fleet Maintenance: Imaging, Cloning & Asset Control',
    subs: ['Deploying 30 Identical School Lab PCs Fast via Golden Disk Images', 'Understanding BitLocker / FileVault Encryption Recovery Keys!', 'Why Updating OS Without Recovery Keys Locks Users Out'],
    sum: 'Managing 30-PC school computer labs efficiently via disk imaging while avoiding disastrous BitLocker lockouts.',
    sec1: 'Installing Windows, Python, Scratch, and drivers individually across **40 school ICT lab PCs** wastes an entire week! Configure **ONE perfect "Golden PC"**, then deploy across all 40 identical drives cleanly via **Network PXE / Clonezilla Disk Imaging** in hours! **CRITICAL MODERN WARNING:** Always check **`BitLocker Drive Encryption`** status BEFORE BIOS updates or motherboard swaps—if BitLocker locks without the **48-digit Microsoft Recovery Key**, all drive files become unreadable permanently!',
    tblHeaders: ['Lab Fleet Tool', 'Saves / Guards', 'Crucial Caution'],
    tblRows: [
      ['Golden Disk Image (Clonezilla)', 'Clones identical OS + educational apps cleanly across 40 lab PCs', 'Generate unique machine names/SIDs cleanly after cloning'],
      ['BitLocker Recovery Key', '48-digit key protecting stolen laptops cleanly', 'Back up 48-digit key BEFORE updating BIOS or swapping motherboards!'],
      ['Standard Non-Admin Student Accounts', 'Prevents accidental malware & driver deletions in shared labs', 'Keep Admin password strictly for IT staff!']
    ],
    sec2: 'Look up any Windows laptop’s **BitLocker 48-digit Recovery Key** BEFORE flashing a single BIOS update—modern laptops enable Device Encryption automatically out of the box!',
    takeaways: [
      'Disk cloning from a tested Golden Image cuts multi-PC school computer lab setup from days down to hours.',
      'Always back up BitLocker 48-digit recovery keys (or suspend BitLocker) prior to BIOS updates or motherboard repairs.'
    ],
    qs: [
      { q: 'Before executing a BIOS/UEFI firmware update or motherboard swap on a modern Windows 11 school laptop, why must a technician verify or suspend BitLocker encryption first?', opts: ['BIOS rejects silver drives', 'Changing motherboard TPM/firmware triggers BitLocker’s anti-tamper lockout screen demanding the owner’s 48-digit recovery key to read any files', 'Updates shrink fonts', 'Fans reverse'], ans: 1, exp: 'TPM PCR security checks lock encrypted volumes immediately upon firmware or board alterations.' },
      { q: 'Why do school ICT coordinators lock student lab desktops into Standard User accounts while keeping Administrator access separate?', opts: ['Limits screen brightness', 'Stops curious pupils accidentally installing adware, deleting shared software, or changing static lab network configurations', 'Doubles RAM capacity', 'Disables typing'], ans: 1, exp: 'Least-privilege standard accounts maintain uniform, malware-free classroom reliability.' }
    ]
  },
  {
    w: 11,
    title: 'Workshop Quality Assurance, ESD Audits & E-Waste Rules',
    subs: ['Auditing Grounding Resistance of Bench ESD Mats', 'Recovering Working Donor Boards Safely for Rare Components', 'Safe Lithium Pouch & Lead-Solder Scrap Handling'],
    sum: 'Auditing workshop ESD safety, organizing labelled donor-board libraries, and disposing spent Li-ion batteries cleanly.',
    sec1: 'Great senior workshops build **labelled Donor Board Libraries**: old water-wrecked or cracked boards hold priceless **tiny original `0402` resistors, coils, FPC sockets, and rare Schottky diodes** impossible to buy singly in local markets! Meanwhile, guard bench safety: verify ESD mats tie smoothly to ground via a **1 MΩ safety resistor** (never raw dead-short to mains earth!), wash hands after touching leaded solder, and store punctured/swollen batteries outdoors inside **metal fire-safe sand buckets**!',
    tblHeaders: ['Senior Shop Habit', 'Practical Reason', 'Safety Standard'],
    tblRows: [
      ['1 MΩ ESD Strap Resistor', 'Drains static safely without electrocuting tech if probing live fault!', 'Built inside quality wrist cords—NEVER use bare copper wire as wrist strap!'],
      ['Indexed Donor Boards', 'Instant authentic original coils, caps & connectors', 'Keep clearly bagged by exact phone/laptop model number'],
      ['Swollen Battery Sand Bin', 'Metal bucket filled with dry sand away from cartons', 'Prevents night shop fires from punctured damaged pouches!']
    ],
    sec2: 'NEVER tie a bare un-resisted copper wire straight from your wrist to a mains earth plug—real ESD cords contain a vital **1 Megaohm current-limiting resistor** protecting you if you accidentally touch mains voltage!',
    takeaways: [
      'Quality ESD wrist straps include an internal 1 MΩ safety resistor so static bleeds safely without turning the technician into a live shock path.',
      'Organized donor boards provide verified genuine micro-components while sand-filled metal bins store damaged batteries safely.'
    ],
    qs: [
      { q: 'Why do genuine anti-static ESD wrist straps contain an embedded 1 Megaohm (1 MΩ) resistor inline rather than using a plain zero-ohm bare copper strap to ground?', opts: ['Copper breaks too fast', '1 MΩ bleeds slow static safely away in milliseconds while protecting the technician from lethal current if their other hand touches live mains voltage', 'Boosts soldering heat', 'Makes straps lighter'], ans: 1, exp: 'Current-limiting series resistance separates safe static dissipation from deadly low-impedance grounding.' },
      { q: 'Why do experienced micro-soldering labs store failed water-damaged phone and laptop motherboards neatly indexed by model instead of dumping all boards immediately?', opts: ['Boards grow gold overnight', 'Donor boards serve as an instant reliable spare library for exact micro-sized coils, connectors, crystals, and rare ICs', 'They repel dust', 'Customers like clutter'], ans: 1, exp: 'Donor boards drastically reduce wait times when matching obscure OEM SMD parts.' }
    ]
  },
  {
    w: 12,
    title: 'SS 1 Hardware & GSM Synthesis & SS 2 Deep-Board Bridge',
    subs: ['Buck Converters, Oscilloscope SPI/Clocks & 1.8V BIOS Precautions', 'PMIC Sequences, *#06# Baseband, Audio Codecs & I2C Touch', 'Ultrasonic IPA Prep, HDMI Test & BitLocker Keys'],
    sum: 'Consolidating SS 1 Term 2 board-level architecture, oscilloscope checks, and safe servicing workflows.',
    sec1: 'Incredible SS 1 Term 2 milestone! You now trace **Synchronous Buck Converters**, check **32.768 kHz & BIOS SPI clocks**, protect **1.8V SPI Flash & BitLocker keys**, isolate **PMIC/Baseband/Audio/OLED rails**, safely strip **ultrasonic baths**, and verify **1 MΩ ESD safety**! In SS 2, you step straight into **advanced board schematic fault trees, embedded flashing protocols, and commercial IT workshop leadership**.',
    tblHeaders: ['Architecture Layer', 'Signature Diagnostic Anchor', 'Critical Protect Rule'],
    tblRows: [
      ['Power & Clocks', 'Buck PWM -> Coil; 32.768 kHz + BIOS SPI bursts', 'Never slam 3.3V programmer onto 1.8V BIOS chip!'],
      ['Mobile Subsystems', '*#06# Baseband check; ELVDD/ELVSS OLED; I2C touch', 'Strip mics/cams/LCDs before Ultrasonic IPA bath!'],
      ['PC Fleet & Safety', 'External HDMI GPU vs Cable split; BitLocker 48-digit key', 'Always use 1 MΩ resistor-protected ESD straps!']
    ],
    sec2: 'Review your Buck Converter, `*#06#`, and BitLocker/BIOS notes calmly—every piece interconnects seamlessly in SS 2!',
    takeaways: [
      'Integrating DC power sequencing, oscilloscope timing clues, and schematic pinouts turns daunting logic boards into predictable systems.',
      'Protecting BitLocker keys, 1.8V BIOS flash, and vulnerable optical/audio parts before cleaning or flashing preserves high first-pass success.'
    ],
    qs: [
      { q: 'Which pair matches two critical SS 1 Hardware & GSM preventive safeguards accurately?', opts: ['Strip mics/cameras before ultrasonic IPA bath + record/suspend BitLocker 48-digit key before laptop BIOS updates', 'Use zero-ohm bare wire wrist straps + leave screens glued in ultrasonic bath', 'Flash 3.3V programmer directly onto 1.8V BIOS chip', 'Ignore high-side shorted MOSFETs before swapping PWM ICs'], ans: 0, exp: 'Protecting solvent-sensitive parts and TPM/BitLocker encryption prevents costly preventable failures.' },
      { q: 'When a laptop shows corrupted colourful blocks on BOTH its built-in screen AND an external HDMI monitor, what diagnostic conclusion holds?', opts: ['Broken hinge cable', 'The problem originates on the motherboard GPU/VRAM or system RAM rather than the laptop lid cable or display panel', 'Dead front camera', 'Loose touchpad ribbon'], ans: 1, exp: 'Shared corruption across independent external display paths proves an upstream GPU/memory rendering fault.' }
    ]
  }
];

const SS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Multi-Layer PCB Repair: Via Reconstruction & Short-to-Ground Recovery',
    subs: ['Understanding Blind/Buried Copper Vias Across 8-Layer Boards', 'Recovering "Long Screw Damage" & Torn Pad Vias Cleanly', 'Validating Ground Return Paths After Jumper Work'],
    sum: 'SS 2 board-level engineering reconstructing torn multi-layer PCB vias and restoring delicate high-speed lines.',
    sec1: 'Smartphone motherboards pack **8 to 12 paper-thin fibreglass layers** inside `< 1 mm` thickness! When a rough drop or long screw tears a pad off, tiny microscopic circular **Copper Vias** (vertical tunnels linking Layer 1 down to Layer 4!) often snap just below surface level. Gently reveal tiny bright **copper pinheads inside the crater** under `20×` stereo magnification, tin with high-activity gel flux, draw a crisp **`0.01 mm` micro-coil jumper**, and anchor rock-solid with **cured UV Solder Mask**!',
    tblHeaders: ['Layer / Via Concept', 'What It Connects', 'Precision Verification'],
    tblRows: [
      ['Micro-Via Crater', 'Vertical copper barrel bridging hidden internal PCB layers', 'Check Diode Mode BEFORE & AFTER UV curing to confirm continuous signal!'],
      ['Differential Pair (MIPI / USB)', 'Two twin wavy traces carrying high-speed camera/LCD packets', 'Keep twin jumper lengths nearly equal—wild uneven loops scramble cameras!'],
      ['Ground Plane Return', 'Huge copper heat-sink layer soaking soldering iron warmth!', 'Use slightly wider chisel tip + pre-heat gently (~120°C) on Ground pads']
    ],
    sec2: 'Notice why big Ground pads refuse to melt cleanly: giant internal copper planes suck iron heat away like a radiator—use a **chisel/knife tip** instead of needle tips on ground anchors!',
    diagram: 'gsm-pcb-diagnostics',
    takeaways: [
      'Expose surviving inner-layer copper micro-vias gently under stereo magnification to reconstruct ripped multi-layer traces.',
      'Use broad knife/chisel iron tips on thick Ground planes while preserving equal length across twisted/differential MIPI jumpers.'
    ],
    qs: [
      { q: 'Why does soldering a single ground shield anchor leg on a heavy motherboard feel frustratingly stubborn using a needle-thin micro-soldering tip?', opts: ['Ground copper rejects tin completely', 'Huge internal multi-layer Ground planes conduct heat rapidly away from tiny needle tips; switching to a broad chisel/knife tip delivers rapid thermal transfer cleanly', 'Flux turns acidic on Ground', 'Gravity pulls solder down'], ans: 1, exp: 'Higher tip thermal mass matches heat sink dissipation without overheating surrounding components.' },
      { q: 'When jumping two torn parallel MIPI camera/display differential traces on a phone PCB, what geometric habit keeps high-speed video from flickering?', opts: ['Make one jumper 8 cm longer', 'Keep repaired twin differential traces neat, short, and matched closely in length', 'Twist around battery pouch', 'Skip UV solder mask'], ans: 1, exp: 'High-speed differential pairs rely on matched signal timing and clean impedance.' }
    ]
  },
  {
    w: 2,
    title: 'Dual-Gate Chargers, Battery Fuel Gauges & BMS I2C Diagnostics',
    subs: ['How Laptop & Phone Fuel Gauge ICs Track Cycles & Authentic Batteries', 'Reading I2C Clock/Data (`SCL`/`SDA`) Between Battery & Charger IC', 'Diagnosing "Battery Reads 0% Forever" After Swap'],
    sum: 'Troubleshooting smart battery fuel gauges (`I2C / SMBus`) that refuse charging when data pins or pull-up resistors break.',
    sec1: 'Modern batteries aren’t dumb chemical bricks—every laptop battery and smartphone pouch pack holds a tiny **BMS Fuel-Gauge IC** chatting continuously with the motherboard via **`SCL` & `SDA` (I2C / SMBus)**! If a technician tears one tiny **Battery Data (`I2C`) filter resistor** near the smartphone socket, the phone boots from wall power yet shows **"0% — Not Charging"** or shuts down in **3 minutes** even with a brand-new battery!',
    tblHeaders: ['Battery Socket Pin', 'Function', 'If Open / Shorted'],
    tblRows: [
      ['VBAT (+)', 'Main 3.8–4.4V high-current pack line', 'No power off battery; fails bench check'],
      ['BAT_ID / I2C SDA & SCL', 'Fuel gauge reports exact %, temp & authentic BMS', 'Stuck at 0% / 50%, shuts off in 180s, or refuses fast charge!'],
      ['BAT_THERM (NTC)', 'Pack temperature sensor (~10kΩ at 25°C)', 'Triggers instant Red Thermometer pause!']
    ],
    sec2: 'Notice the **3-Minute Apple/Android Auto-Reboot Clue**: if a phone **reboots identically every 180 seconds** like clockwork, check **Panic Logs / Missing Battery I2C Data / Charging Port Thermistor** immediately!',
    takeaways: [
      'Smart batteries communicate real-time percentage and thermal safety over I2C/SMBus data lines; torn data pull-ups cause stuck 0%/1% gauges and 3-minute reboot loops.',
      'Always probe Battery Data and Thermistor lines in Diode Mode alongside VBAT when diagnosing "stuck percentage" charging issues.'
    ],
    qs: [
      { q: 'After replacing a cracked battery cleanly, a smartphone boots yet stubbornly displays "0% Battery", charges zero Amps, and reboots strictly every 3 minutes. Which tiny circuit next to the battery socket likely suffered damage?', opts: ['Loudspeaker mesh', 'The Battery Fuel-Gauge I2C Data (SDA/SCL) or Battery ID sense resistor/line broken during prying', 'Rear camera lens', 'SIM ejector pin'], ans: 1, exp: 'Watchdog timers force 180-second safety restarts whenever the SoC fails polling smart battery BMS telemetry.' },
      { q: 'Why do experienced board technicians probe EVERY pin of a smartphone battery FPC socket in Diode Mode rather than just Positive (+) and Ground (-)?', opts: ['Tests screen colour', 'Catches knocked-off tiny 0201 SMD resistors on crucial BAT_ID, I2C data, and NTC thermal lines caused by careless spudger slips', 'Doubles mAh storage', 'Resets Android'], ans: 1, exp: 'Spudgers frequently knock adjacent tiny SMD sense passives off right beside battery sockets.' }
    ]
  },
  {
    w: 3,
    title: 'Hardware Programmer Workflows: Reading & Repairing eMMC / UFS Storage',
    subs: ['Difference Between Legacy eMMC & High-Speed UFS Flash Memory', 'Health Warnings ("90% SLC Wear Life Used" / Read-Only Mode)', 'Safely Backing Up User Data Partitions Before Chip Swaps'],
    sum: 'Diagnosing failing mobile eMMC/UFS storage chips and recovering data prior to flash replacement.',
    sec1: 'When a smartphone freezes mid-app, fails factory reset with `"Mount /data failed"`, or locks completely read-only (photos still visible, yet every deleted app returns after reboot!), the internal **eMMC or UFS NAND Flash Chip** has worn out its write blocks! Specialized **eMMC/UFS BGA Sockets & Programmers** read intact **Userdata + Security Partitions** before transferring onto a fresh healthy flash IC cleanly!',
    tblHeaders: ['Storage Symptom', 'Underlying NAND State', 'Honest Technician Advice'],
    tblRows: [
      ['Deleted apps reappear after reboot; new photos vanish!', 'NAND entered protective Read-Only EOL state!', 'Back up photos IMMEDIATELY before chip dies completely black!'],
      ['Stuck Logo + "Mount /data Error" in Recovery', 'Corrupted partition table OR dying flash sectors', 'Attempt safe firmware check; check 90%+ SLC health warning'],
      ['UFS vs eMMC Pinout', 'UFS uses fast differential RX/TX lanes (needs exact UFS socket)', 'Never drop UFS chip into old eMMC adapters—different ballouts!']
    ],
    sec2: 'Whenever a client’s phone **"resets itself back to yesterday"** every reboot, **READ-ONLY FAILING NAND** is screaming a final warning—back up their family photos **THAT SAME HOUR!**',
    takeaways: [
      'A phone whose deleted texts or photos mysteriously reappear after every restart is usually in NAND End-of-Life Read-Only mode—back up immediately.',
      'UFS storage uses distinct differential ballouts from legacy eMMC and requires matching UFS socket programmers.'
    ],
    qs: [
      { q: 'A customer’s phone suddenly refuses saving new photos and whenever restarted, deleted messages from this morning magically reappear untouched! What hardware fault is flashing a final warning?', opts: ['Full SIM card', 'Internal eMMC/UFS NAND Flash storage hit end-of-life wear limit and locked permanently into Read-Only mode—back up data immediately!', 'Broken Wi-Fi antenna', 'Dirty charging cable'], ans: 1, exp: 'Flash controllers lock out writes permanently when spare block pools exhaust to preserve remaining readable data briefly.' },
      { q: 'Why are high-speed UFS mobile storage chips incompatible with legacy eMMC programming adapters?', opts: ['Colours differ', 'UFS utilizes high-speed differential serial lanes and completely distinct BGA pinouts requiring dedicated UFS programmers', 'UFS holds no OS', 'eMMC uses AC'], ans: 1, exp: 'Physical ball configurations and communication protocols differ fundamentally between parallel eMMC and serial UFS.' }
    ]
  },
  {
    w: 4,
    title: 'Laptop Charger IC Circuits & Smart Adapter Recognition',
    subs: ['Decoding BQ24780 / ISL9240 Charger IC Enable Pins (ACDET, ACOK, REGN)', 'Calculating Divider Resistors Triggering ACDET (~2.6V)', 'Why Wrong Adapter Wattage Throttles Performance'],
    sum: 'Analysing classic laptop Charger IC pins (`ACDET`, `REGN`, `ACOK`) to fix stubborn zero-charge motherboards cleanly.',
    sec1: 'Why won’t a clean non-shorted laptop turn ON or charge? Zoom straight onto its **Charging IC (`BQ24780` / `ISL` family)**! Check three magic pins with your multimeter: **(1) `VCC` (~19V)** entering chip; **(2) `ACDET` (~2.4V–2.8V)** set by a tiny two-resistor voltage divider from 19V confirming *"Valid Adapter Voltage!"*; and **(3) `ACOK / ACIN`** signalling *"All Clear!"* to the Embedded Controller! If ONE tiny `ACDET` resistor drifts high (`> 10%`), the whole laptop plays dead completely!',
    tblHeaders: ['Charger IC Pin', 'Target Healthy Voltage', 'If Wrong -> Check'],
    tblRows: [
      ['VCC', '~19.5 V', 'Input diode/resistor from DC jack'],
      ['ACDET', '~2.4 V – 2.8 V (Check 2-resistor divider!)', 'Corroded voltage-divider SMD resistor drops voltage too low -> charger stays OFF!'],
      ['REGN / LDO', '6.0 V internal reference', 'Shorted REGN capacitor or dead Charger IC itself']
    ],
    sec2: 'Computing **`V_acdet = 19.5V × R2 ÷ (R1 + R2)`** takes 10 seconds and solves countless mystery "Zero Power" water-touched laptops effortlessly!',
    takeaways: [
      'Checking VCC (~19V), ACDET (~2.6V divider), REGN (6V), and ACOK immediately isolates laptop charger IC wake faults.',
      'A single corroded high-value SMD resistor in the ACDET divider stops an entire healthy laptop motherboard from booting.'
    ],
    qs: [
      { q: 'On a laptop Charger IC (e.g., BQ24780), VCC reads 19.5V cleanly yet ACDET measures only 1.1V (below its ~2.4V threshold) because water slightly corroded one resistor in the 19V-to-ground resistor divider. What happens?', opts: ['Screen brightens double', 'The Charger IC believes the adapter voltage is invalid/under-voltage, keeping input MOSFETs and ACOK completely OFF ("No Power")', 'Fans spin backwards', 'Battery charges faster'], ans: 1, exp: 'Valid ACDET window comparator gating blocks startup unless precise divider voltage arrives.' },
      { q: 'Inside a laptop Charger IC, what does a missing or shorted 6.0V REGN LDO output rail directly confirm when 19V VCC enters normally?', opts: ['Broken keyboard ribbon', 'Either an external short on the REGN filter capacitor or an internally dead Charger IC requiring replacement', 'Dead CMOS clock', 'Missing OS drivers'], ans: 1, exp: 'REGN is the primary internal linear regulator driving high-side/input MOSFET gate charge pumps.' }
    ]
  },
  {
    w: 5,
    title: 'Thermal Imaging & Freeze-Spray Micro-Diagnosis Workshops',
    subs: ['Setting Thermal Camera Emissivity Correctly on Shiny Metal Shields!', 'Why Reflective Copper Fools Cheap Thermal Scans (Kapton Matte Trick)', 'Using Freeze Spray Safely Without Condensing Moisture Inside'],
    sum: 'Operating thermal IR cameras accurately around shiny reflective boards and interpreting heat gradients smartly.',
    sec1: 'New technicians point an expensive **Thermal Infrared Camera** at a shiny silver EMI shield—and see **`32°C` cold reflection of their own face** while the chip underneath cooks at `95°C`! Shiny polished metal reflects room temp instead of emitting true heat (**low Emissivity**). Stick a tiny square of **matte black electrical tape or Kapton matte rosin** over shiny metal surfaces for crystal-accurate readings—and remember the **First Hot Spot isn’t ALWAYS the dead chip** (sometimes a downstream shorted cap forces the **upstream PMIC** to glow hot supplying fault current)!',
    tblHeaders: ['Thermal Scan Trap', 'Why Tricky', 'Pro Fix'],
    tblRows: [
      ['Shiny Metal Shields', 'Mirror reflection hides true 90°C heat underneath', 'Remove shield or spray light matte rosin/alcohol contrast!'],
      ['Glowing Warm PMIC', 'PMIC might be innocent victim pumping 2A into a shorted cap across board!', 'Check Diode Mode BEFORE blaming hot PMIC—inject low V right onto shorted rail!'],
      ['Secondary Faint Heat', 'Tiny 0201 capacitor warming +3°C quietly', 'Use low-voltage pulse + Rosin frost to confirm exact culprit!']
    ],
    sec2: '**GOLDEN THERMAL RULE:** Always double-check whether a **glowing PMIC** is actually shorted internally OR merely working overtime feeding a shorted **output filter cap** three centimetres away!',
    takeaways: [
      'Shiny metal shields reflect ambient temperatures on IR cameras; remove shields or coat lightly with matte rosin before scanning.',
      'Confirm whether a glowing PMIC is internally shorted or merely heating up while driving a shorted downstream capacitor.'
    ],
    qs: [
      { q: 'On a thermal camera scan of a dead smartphone board, the main PMIC glows warm orange at 55°C. Why must a smart technician check output coils in Diode Mode BEFORE replacing the PMIC?', opts: ['PMICs never fail', 'A tiny shorted output capacitor elsewhere on a buck rail can force a completely healthy PMIC to overheat pumping fault current into that short', 'Cameras reverse colours', 'Thermal heat fixes chips'], ans: 1, exp: 'Suppliers of fault current naturally dissipate heat; isolating shorted rails first prevents pointless repeated PMIC swaps.' },
      { q: 'Why do shiny polished stainless-steel motherboard EMI shields look deceivingly cool under an infrared thermal camera?', opts: ['Steel freezes electrons', 'Low surface emissivity makes polished metal act like an infrared mirror reflecting cool room temperatures instead of radiating underlying heat accurately', 'Air stops infrared', 'Batteries shade steel'], ans: 1, exp: 'High-emissivity matte surfaces or rosin coats yield true surface temperature readings.' }
    ]
  },
  {
    w: 6,
    title: 'Modern Type-C Controllers, DisplayPort Alt-Mode & Thunderbolt Basics',
    subs: ['How USB-C Carries Power + USB Data + 4K HDMI Video Simultaneously', 'Diagnosing Dead Type-C Port vs Failed Retimer / PD Controller IC', 'Inspecting Tiny Crushed Middle pins Inside Heavy-Use Ports'],
    sum: 'Troubleshooting multi-function USB-C ports on ultrabooks carrying 100W charging, data, and external displays.',
    sec1: 'Modern ultrabooks ditch bulky round jacks—routing **`100W` PD Charging, `10 Gbps` Data, AND `4K DisplayPort Video`** straight through ONE tiny **24-pin USB-C receptacle**! When a laptop charges yet refuses external monitors—or only reads flash drives one way up—inspect the **`24-pin` inner solder row under magnification** and check the dedicated **USB-C PD / Retimer IC** (`TPS65987` / `CD3217`) sitting cleanly right behind the socket!',
    tblHeaders: ['Type-C Subsystem', 'Fault Clue', 'Check First'],
    tblRows: [
      ['Mechanical Plug / Receptacle', 'Charges fine, no external monitor or slow USB 2.0 only', 'Inspect 24 micro-pins for lifted High-Speed TX/RX legs or bent tongue'],
      ['PD Controller IC', 'Stuck strictly at 5V 0.4A across ALL verified cables', 'Check PD 3.3V LDO, I2C link to BIOS/EC & CC1/CC2 Diode Mode!'],
      ['ESD Protection Diodes', 'Zero detection after cheap faulty ungrounded hub plugged in!', 'Look for tiny 5-pin/DFN ESD arrays shorted on D+/D- or CC lines!']
    ],
    sec2: 'Notice **tiny cheap USB-C ESD Array Chips** right beside the socket often sacrifice themselves cleanly when static or bad car chargers hit—removing a shorted ESD diode restores charging instantly!',
    takeaways: [
      'Ultrabook 24-pin USB-C receptacles carry PD power, USB data, and DisplayPort Alt-Mode video—requiring thorough multi-function testing after swaps.',
      'Check sacrificial ESD protection diodes beside USB-C ports cleanly when CC or D+/D- lines read shorted.'
    ],
    qs: [
      { q: 'After replacing a torn 24-pin USB-C port on a modern ultrabook, 65W charging works cleanly BOTH ways up, yet external HDMI adapters fail completely. Which pin group likely has a cold solder joint?', opts: ['Ground legs only', 'The high-speed SuperSpeed TX/RX differential pairs handling DisplayPort Alt-Mode video', 'Battery screw', 'Speaker wire'], ans: 1, exp: 'Video Alt-Mode relies on high-frequency SuperSpeed lane pairs separate from basic VBUS/CC charging pins.' },
      { q: 'If a customer plugged a defective ungrounded cheap hub into their laptop’s USB-C port causing instant dead USB detection, which small protective component right beside the socket should be inspected for a short?', opts: ['CPU heat pipe', 'The tiny low-capacitance ESD Protection Diode array guarding D+/D- and CC lines', 'LCD backlight hinge', 'RAM slot clip'], ans: 1, exp: 'Sacrificial TVS/ESD diodes shunt electrostatic/surge pulses to ground protecting deeper PD/CPU chips.' }
    ]
  },
  {
    w: 7,
    title: 'Mobile Boot Repair: Partition Tables, Bootloaders & Secure Boot Chains',
    subs: ['Chain of Trust: BootROM -> Preloader/BL1 -> Bootloader -> Kernel -> System', 'Understanding Verified Boot (dm-verity / AVB) Errors', 'Why Unlocking Bootloaders Wipes Data & Disables Banking Security'],
    sum: 'Understanding cryptographic mobile boot chains, "Your Device Is Corrupt" alerts, and banking security impacts.',
    sec1: 'Modern smartphones enforce a cryptographic **Chain of Trust**: immutable **BootROM** checks **Preloader** signature -> checks **Android Verified Boot (`AVB`)** -> mounts OS! If an unverified tampered system image fails signature checks, screens display **"dm-verity / Device Is Corrupt"**! Furthermore, unlocking a bootloader immediately **cryptographically wipes user data** and often breaks Nigerian **Banking Apps (`Play Integrity` / `SafetyNet`)**—so ALWAYS explain trade-offs clearly and prefer signed official OEM firmware!',
    tblHeaders: ['Boot Stage', 'Role', 'Why Official Stock ROMs Win'],
    tblRows: [
      ['Hardware BootROM', 'Permanent chip silicon (cannot be erased)', 'Enters Qualcomm 9008 / BROM recovery if flash blanks cleanly'],
      ['AVB / Verified Boot', 'Verifies cryptographic OS integrity before startup', 'Stops invisible stealth rootkit tampering'],
      ['Bootloader Lock State', 'Banking apps check Locked Official Bootloader!', 'Leaving client bootloader unlocked breaks fintech & streaming apps!']
    ],
    sec2: 'Check **Play Integrity / Banking App compatibility** before advising clients on custom ROMs—most Nigerian fintech apps refuse rooted or unlocked-bootloader phones cleanly for fraud safety!',
    takeaways: [
      'Cryptographic Verified Boot checks OS authenticity step-by-step from immutable BootROM upward to protect against malware.',
      'Re-lock bootloaders on clean stock firmware rather than leaving devices unlocked, as banking apps block unlocked states.'
    ],
    qs: [
      { q: 'Why do Nigerian mobile banking apps routinely block transactions on smartphones whose Bootloader was left unlocked or rooted?', opts: ['Phones heat quickly', 'Unlocked/rooted environments weaken Verified Boot and OS isolation, exposing PINs and session tokens to tampered app attacks', 'Screens drop pixels', 'Sim cards shrink'], ans: 1, exp: 'Play Integrity / SafetyNet hardware attestation enforces verified unmodified OS states for financial apps.' },
      { q: 'In smartphone boot repair, why can a Qualcomm 9008 or MediaTek BROM port STILL respond over USB even when flash OS partitions are totally wiped?', opts: ['Cable stores Android', 'The lowest-level BootROM recovery code sits permanently inside read-only CPU silicon, independent of external flash memory', 'Battery creates Wi-Fi', 'LCD acts as RAM'], ans: 1, exp: 'Immutable on-die BootROM provides an unbreakable last-resort recovery loader.' }
    ]
  },
  {
    w: 8,
    title: 'Server & Enterprise Hardware Basics: RAID, ECC RAM & Redundant PSUs',
    subs: ['Why Schools & Banks Use ECC Memory Correcting Bit Flips', 'RAID 1 Mirror vs RAID 5 Parity vs True Off-Site Backups!', 'Hot-Swap Server Drives & Dual Redundant Power Supplies'],
    sum: 'Expanding hardware literacy to small-office servers, ECC memory reliability, and why RAID is NOT a backup.',
    sec1: 'School CBT servers and clinic databases run 24/7! **ECC (Error-Correcting Code) RAM** adds parity bits detecting and fixing single-bit memory glitches silently before crashing databases. Meanwhile, **RAID 1 (Mirror)** copies every write instantly onto two drives so if Disk 1 dies mid-exam, **Disk 2 keeps CBT running seamlessly**! **CRITICAL RULE:** **RAID is uptime availability—NOT a Backup!** If ransomware encrypts files or someone runs `DELETE`, RAID mirrors that deletion across ALL disks instantly!',
    tblHeaders: ['Server Tech', 'What It Solves', 'What It Does NOT Solve'],
    tblRows: [
      ['RAID 1 (2-Disk Mirror)', '1 drive mechanical death with zero exam downtime!', 'Ransomware, fire, flood, or accidental DELETE (needs offline backup!)'],
      ['ECC RAM', 'Fixes silent cosmic/electrical 1-bit RAM corruption', 'Cannot run inside non-ECC consumer gaming slots unless supported'],
      ['Dual Hot-Swap PSUs', 'Swap dead PSU or survive 1 blown UPS line live!', 'Still needs clean external UPS & lightning surge protection']
    ],
    sec2: 'Teach every Nigerian school ICT coordinator this one sentence: **`"RAID keeps exams running when 1 disk dies; ONLY an off-site offline backup saves you from ransomware or theft!"`**',
    takeaways: [
      'RAID protects against physical single-drive hardware failure for high uptime, NEVER replacing isolated off-site backups against ransomware or accidental deletion.',
      'ECC server RAM automatically detects and corrects single-bit memory errors to maintain 24/7 database stability.'
    ],
    qs: [
      { q: 'A school principal says: "We put our exam records server on a RAID-1 two-disk mirror, so we don’t need any off-site backups anymore!" Why is this a dangerous misconception?', opts: ['RAID-1 halves speed only', 'RAID-1 mirrors deletions, corrupt database bugs, fire theft, and ransomware encryption instantaneously to BOTH drives; separate offline backups remain vital', 'RAID deletes CSVs', 'Servers ban mirrors'], ans: 1, exp: 'RAID provides hardware fault tolerance (uptime), not point-in-time disaster/cyber recovery.' },
      { q: 'What specialized capability makes ECC RAM essential inside critical clinic, bank, and university servers?', opts: ['RGB light strips', 'Extra hardware parity bits automatically detect and correct random single-bit memory flips before causing database corruption or crashes', 'Doubles storage gigabytes', 'Eliminates SSDs'], ans: 1, exp: 'Single-error correction keeps long-running server memory error-free continuously.' }
    ]
  },
  {
    w: 9,
    title: 'Designing ESD-Safe Benches, Fume Extraction & Occupational Health',
    subs: ['Why Solder Lead & Rosin Flux Smoke Irritate Lungs Long-Term', 'Active Carbon Fume Extractors & Bench Exhaust Ducting', 'Mat Grounding Testing With Surface Resistivity Checkers'],
    sum: 'Protecting long-term technician lungs, eyesight, and clean workspace standards inside growing repair labs.',
    sec1: 'Repair careers span decades—protect your lungs and eyes starting now! Rosin flux plumes contain fine **colophony asthma irritants**, and leaded solder residue demands strict hygiene: **(1) Place an Activated-Carbon Fume Extractor 15–20 cm beside your iron** (or duct straight out a fan window!); **(2) NEVER eat snacks directly on soldering mats**; **(3) Wash hands with soap right after bench sessions**; and **(4) Use bright glare-free task LEDs under stereo microscopes**!',
    tblHeaders: ['Health Hazard', 'Silent Long-Term Risk', 'Easy Workshop Habit'],
    tblRows: [
      ['Rosiny Flux Fumes', 'Chronic bronchial irritation & occupational asthma', 'Run quiet carbon fume extractor pulling smoke AWAY from your face!'],
      ['Lead / Solder Dust', 'Cumulative heavy-metal ingestion risk', 'No food/cups on rework bench; wash hands cleanly before meals!'],
      ['Microscope Neck Strain', 'Severe upper-back & eye fatigue', 'Adjust ergonomic chair height & trinocular camera monitor upright']
    ],
    sec2: 'Notice cheap small fans merely blow smoke onto your neighbour—position **activated-carbon filters or window exhaust hoses** so fumes actually leave the room!',
    takeaways: [
      'Use active fume extraction pulling flux plumes away from breathing zones and keep food/drinks strictly off solder benches.',
      'Ergonomic microscope heights and wash-up routines protect long-term technician health across multi-decade careers.'
    ],
    qs: [
      { q: 'Why do professional repair labs enforce "Zero Food/Drinks on Soldering Benches" plus active carbon fume extractors?', opts: ['Drinks cool flux', 'Flux plumes irritate lungs chronically (colophony asthma) and heavy-metal solder traces must never contaminate hands or snacks', 'Carbon charges laptops', 'Fans speed drying'], ans: 1, exp: 'Industrial hygiene practices prevent cumulative respiratory and heavy-metal exposure.' },
      { q: 'Why is blowing soldering smoke sideways with a naked desk fan inferior to an activated-carbon fume extractor or window exhaust duct?', opts: ['Desk fans use DC', 'Side fans merely disperse harmful fumes around the shared classroom air rather than trapping/exhausting particulates away', 'Carbon glows orange', 'Ducts increase solder melt'], ans: 1, exp: 'Capture-at-source filtration protects everyone in shared technical rooms.' }
    ]
  },
  {
    w: 10,
    title: 'Client Service Management: Turnaround SLAs, Parts Sourcing & Margins',
    subs: ['Sourcing Genuine OEM Spares vs High-Copy Grading Transparency', 'Managing Repair Queue Tickets Without Lost Devices', 'Pricing Diagnostic Fees Fairly Even When Client Declines Repair'],
    sum: 'Pricing advanced board-level micro-soldering diagnostics fairly while maintaining ethical parts sourcing.',
    sec1: 'Advanced board work takes hours of schematic hunting, microscope prep, and test equipment! Charge a modest transparent **Upfront Diagnostic / Inspection Bench Fee** (waived/credited cleanly toward final repair if approved!)—covering technician time honestly even when a client hears *"Your CPU is dead—buy a new phone cleanly instead of wasting ₦90,000!"* Build clean **Ticket Status Tracking (`Diagnosing -> Waiting Part -> QA Testing -> Ready`)** so walk-ins never chase silent updates!',
    tblHeaders: ['Business Discipline', 'Why Essential', 'Customer Win'],
    tblRows: [
      ['Upfront Bench Diagnostic Rule', 'Prevents 3 hours free trace work ending in uncompensated "I’ll come back"', 'Waived/credited toward approved repairs—super fair!'],
      ['Honest "Total Loss" Advice', 'Advising clients NOT to dump huge cash into warped water-rotted boards', 'Earns fierce lifelong trust & whole-family referrals!'],
      ['Clear Status SMS/WhatsApp', 'Automated friendly pickup message after 7-point QA passes', 'Zero chaotic shop counter delays!']
    ],
    sec2: 'Telling a customer truthfully *"Madam, repairing this heavily corroded board costs more than a neat used phone—save your cash for a replacement and let’s just rescue your photos!"* builds unstoppable reputation!',
    takeaways: [
      'Credited diagnostic bench fees value technical labour fairly while encouraging honest no-fix-recommended transparency.',
      'Structured ticket statuses and timely proactive client messaging run calm, scalable workshops.'
    ],
    qs: [
      { q: 'Why is advising a client honestly NOT to spend ₦120,000 trying to rebuild a badly warped, corrosion-riddled motherboard actually profitable long term?', opts: ['Techs hate money', 'Preventing painful repeat failure builds immense customer trust—turning that client into a repeat buyer for data rescue, new phones, and lifelong family referrals', 'Boards recover alone', 'Courts forbid repairs'], ans: 1, exp: 'Trust-centred ethical guidance drives sustained reputation and zero warranty nightmares.' },
      { q: 'How do busy repair workshops compensate fair diagnostic effort cleanly without scaring away genuine repair clients?', opts: ['Charge random penalties', 'Collect a small transparent Diagnostic Inspection Fee upfront that deducts cleanly in full toward the final repair price if approved', 'Keep chargers permanently', 'Skip testing'], ans: 1, exp: 'Credited diagnostic fees deter abandoned junk inquiries while remaining zero extra cost for committed repairs.' }
    ]
  },
  {
    w: 11,
    title: 'Mock Logic-Board Fault Tree Challenge (Team Diagnostics)',
    subs: ['Walking Complex No-Power Laptop & Phone Fault Cases', 'Choosing Exact Next Test Point Rather Than Blind Swaps', 'Documenting Clear Schematic Evidence'],
    sum: 'Practising logical fault-tree deduction across complex multi-symptom SS 2 logic board scenarios.',
    sec1: 'Test your board instincts on **two tough real cases**: **(A) Laptop `19V` jack OK -> `CLR` resistor `0V` -> Diode Mode on `CLR = 0.002V`!** Answer: **DO NOT swap Input MOSFETs blindly**—`0.002V` on `CLR` proves a **dead `B+` rail short** downstream (use **1.5V Rosin Smoke** to pop the single shorted `19V` ceramic cap, and MOSFETs wake right up!); **(B) Smartphone draws `0mA` -> `5V` enters sub-board -> `0V` at top mainboard `VBUS`!** Answer: **Broken Main Flex Ribbon or loose FPC pin**, NOT a dead Charging IC!',
    tblHeaders: ['Case Clue', 'Wrong Expensive Guess', 'Exact Logical Next Check'],
    tblRows: [
      ['Laptop CLR = 0.002V to GND', 'Swap Charging IC + Input MOSFETs blindly', 'Inject 1.5V–2V current-limited on CLR + Rosin Smoke -> find shorted 19V ceramic cap!'],
      ['Phone 5V on Sub-Board, 0V on Top Mainboard VBUS', 'Reball main Charging IC immediately!', 'Inspect & swap Main Flex ribbon / clean loose sub-to-main FPC socket!'],
      ['Phone Stuck 0%, Reboots Every 180s', 'Flash Android OS 5 times', 'Probe Battery I2C (SDA/SCL) & NTC lines next to battery connector!']
    ],
    sec2: 'Every single step cuts uncertainty in half without lifting a single healthy chip unnecessarily!',
    takeaways: [
      'Checking Diode Mode on main power rails and checking voltage halfway across sub-to-main flexes isolates faults swiftly without destructive hot air.',
      'Fault trees prioritize quick, reversible, non-invasive probe checks ahead of chip extraction.'
    ],
    qs: [
      { q: 'On a dead smartphone, 5.0V measures cleanly on the bottom USB-C Sub-Board connector, yet 0.0V arrives at the top Mainboard VBUS test pad. What cheap non-soldering check comes IMMEDIATELY next?', opts: ['Reball the main CPU', 'Inspect and test continuity across the Main Interconnect Flex Ribbon and clean/reseat both top and bottom FPC connectors', 'Flash stock firmware', 'Replace screen glass'], ans: 1, exp: 'Testing voltage along the bridge splits bottom sub-board from top mainboard immediately.' },
      { q: 'Measuring Diode Mode on a dead laptop’s main B+ Current-Sense Resistor reads 0.001V to ground (dead short). What should you execute BEFORE lifting any MOSFETs?', opts: ['Swap the BIOS chip', 'Apply Rosin frost / thermal scan under controlled low-voltage (~1–2V) current-limited injection on B+ to find the single shorted 19V ceramic filter capacitor', 'Raise wall voltage to 260V', 'Pour IPA in keyboard'], ans: 1, exp: 'Input MOSFETs naturally shut off to protect the brick whenever downstream B+ carries a dead short.' }
    ]
  },
  {
    w: 12,
    title: 'SS 2 Hardware & GSM Synthesis & SS 3 Capstone Launch',
    subs: ['Via/MIPI Jumpers, Battery I2C, UFS Read-Only & ACDET', 'Thermal Emissivity, USB-C PD Video, AVB & RAID vs Backup', 'Setting SS 3 Research & WAEC Targets'],
    sum: 'Consolidating SS 2 Term 2 deep micro-soldering diagnostics, firmware chains, and enterprise hardware standards.',
    sec1: 'Remarkable technical maturity through SS 2 Term 2! You now reconstruct **torn multi-layer vias**, trace **Battery I2C & 180s reboot dogs**, recognize **Read-Only EOL NAND**, calculate **Laptop `ACDET` dividers**, eliminate **thermal mirror errors**, test **24-pin Type-C Alt-Mode**, distinguish **RAID uptime vs offline backups**, and enforce **carbon fume extraction**.',
    tblHeaders: ['Domain', 'SS 2 Mastery Anchor', 'Real-World Rule'],
    tblRows: [
      ['Micro-Rework', 'Knife tip on GND; matched MIPI length; UV mask', 'Verify Diode Mode before/after UV cure!'],
      ['Laptop & Mobile Power', 'ACDET ~2.6V; Battery I2C SDA/SCL; matte thermal scan', 'Verify hot PMIC isn’t victim of downstream short cap!'],
      ['Systems & Hygiene', 'RAID != Backup; Locked Bootloaders for Fintech; Carbon fume fan', 'Never format Read-Only EOL drives—backup fast!']
    ],
    sec2: 'Entering **SS 3**, you step up into **full enterprise lab operations, complex schematic mastery, trade entrepreneurship, and WAEC/NECO distinction!**',
    takeaways: [
      'Precision board rework rests on clear multi-layer via understanding, proper iron heat mass, and disciplined non-invasive probing.',
      'Server reliability principles (RAID vs backups, ECC, Verified Boot) expand graduate value across both GSM shops and corporate IT.'
    ],
    qs: [
      { q: 'Which pair combines two vital SS 2 diagnostic & data-safety truths accurately?', opts: ['RAID-1 replaces backups completely + shiny shields give true thermal reads', 'Check output coils before replacing a warm PMIC + back up Read-Only failing NAND phones immediately without formatting', 'Inject 5V blindly onto CPU lines', 'Leave bootloaders unlocked for banking apps'], ans: 1, exp: 'Confirming downstream shorts and rescuing read-only flash saves costly unnecessary rework and irreplaceable client data.' },
      { q: 'Why does cleaning shiny stainless EMI shield lids or spraying light rosin contrast improve infrared thermal camera fault-hunting accuracy?', opts: ['Shields absorb sun', 'Matte emissivity stops polished metal reflecting misleading cool room ambient temperatures, exposing genuine internal hot spots', 'Camera zooms closer', 'Rosin conducts 20V'], ans: 1, exp: 'Accurate surface emissivity is essential for trustworthy non-contact thermography.' }
    ]
  }
];

const SS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Comprehensive Logic-Board Fault Trees: No-Power to Full Boot',
    subs: ['End-to-End Smartphone & Laptop Diagnostic Trees', 'Eliminating Branches Scientifically Under Time Pressure', 'Documenting Measured Bench Evidence'],
    sum: 'WAEC/NECO SS 3 synthesis linking current draw, Diode Mode, power sequences, and schematic trees cleanly.',
    sec1: 'True senior diagnosticians never poke components randomly—they climb crisp **Decision Trees** eliminating half the board every 30 seconds! **Laptop No-Power Tree:** Check Brick `19.5V` -> Check `CLR B+` voltage & `0.00V` short -> Check `ACDET/3V/5V ALW` -> Check `PWR_SW 3.3V->0V` -> Check `VCORE` & `SPI BIOS` bursts! **Phone No-Power Tree:** Check Battery `3.8V+` -> Bench `4.0V` pre-press amps (Short?) -> Post-press amps (`0mA` / `~100mA 9008` / `Cyclic Boot`) -> Display/Backlight vs NAND/Firmware!',
    tblHeaders: ['Decision Node', 'Branch A (Pass)', 'Branch B (Fail -> Isolate Here!)'],
    tblRows: [
      ['Pre-Press Bench Draw == 0.00A?', 'No primary short! Proceed to Power Button press', 'Shorted VBAT/VCC_MAIN -> Rosin Smoke + low-V inject!'],
      ['Phone Cycles 100->600mA Yet Black?', 'CPU booting! Test flashlight + display FPC lines', 'Stalls flat ~100mA -> Check PC USB (9008/BROM) & NAND!'],
      ['Laptop CLR = 19.5V & 3V/5V OK?', 'Standby good! Check Power Switch -> EC -> VCORE', 'CLR = 0V non-shorted -> Charger IC ACDET/MOSFET gate!']
    ],
    sec2: 'Print your **2-Page Fault Decision Tree** cleanly beside your bench—following step-by-step branches cuts average diagnostic time from **3 hours down to 12 minutes**!',
    diagram: 'gsm-pcb-diagnostics',
    takeaways: [
      'Binary decision trees split complex mobile and laptop motherboards systematically along voltage, current, and USB milestones.',
      'Measuring intermediate nodes (CLR, 3V/5V ALW, Bench Amps, USB enumeration) prevents wasteful unnecessary chip replacements.'
    ],
    qs: [
      { q: 'Following a clean Laptop No-Power Fault Tree: 19.5V measures at jack AND CLR (B+) measures 19.5V, yet 3.3V/5V Always-On coils read 0.0V (with clean healthy Diode resistance). What node sits next to investigate?', opts: ['Replacement keyboard keys', 'The 3.3V/5V Standby Buck PWM IC (its Vin, Enable EN signal, LDO/VREG, and feedback pins)', 'Screen hinge screws', 'CMOS speaker'], ans: 1, exp: 'Healthy B+ reaching a non-shorted standby buck points directly to missing Enable or faulty standby PWM chip.' },
      { q: 'In a Smartphone No-Power Decision Tree, what single observation splits "Hardware Primary Short" immediately from "Clean Standby Awaiting Boot"?', opts: ['Screen glass cracks', 'Checking standby current draw at 4.0V on the bench supply BEFORE pressing the power button (1A+ vs 0.00A)', 'Reading WhatsApp storage', 'Checking SIM brand'], ans: 1, exp: 'Pre-press bench draw instantly flags direct battery/primary rail shorts.' }
    ]
  },
  {
    w: 2,
    title: 'Complex CPU / SoC & Sandwich Board Rework Awareness',
    subs: ['Why Double-Stacked Flagship "Sandwich Boards" Use Interposer Frames', 'Underfill Glue Softening Temps & Avoiding Pad Rips', 'Knowing Honest Economic Repair Ceilings'],
    sum: 'Understanding modern dual-layer "sandwich" flagship phone boards, black underfill epoxy, and smart economic repair judgment.',
    sec1: 'Modern flagship phones stack **two motherboards vertically ("Sandwich Boards")** soldered around an outer **Interposer Rim** to pack huge 5G antennas and batteries neatly! Worse, manufacturers glue critical CPUs and NANDs beneath rock-hard **Black Underfill Epoxy**! Reworking stacked boards requires **controlled bottom pre-heaters (`~175°C–220°C`)**, delicate scraping around glue edges—and mature **commercial realism** knowing when an intense CPU reball costs more risk/time than an authorized board swap or client data rescue!',
    tblHeaders: ['Advanced Flagship Factor', 'Engineering Challenge', 'Wise Workshop Decision'],
    tblRows: [
      ['Stacked Sandwich Board', 'Requires precision pre-heater split + interposer reball socket', 'Test upper logic half on test fixture BEFORE gluing halves back shut!'],
      ['Black Underfill Epoxy', 'Pulls tiny neighbouring pads off if pried cool!', 'Warm evenly to soften underfill cleanly; zero brute pry force!'],
      ['CPU Failure vs Data Priority', 'Client cares solely about wedding/thesis photos on dead board!', 'CPU + UFS paired swap onto working donor board rescues priceless encrypted keys!']
    ],
    sec2: '**ENCRYPTION SECURITY FACT:** On modern Android/iOS phones, storage is **hardware-encrypted using keys unique inside that exact CPU!** Swapping *ONLY* the storage chip onto another phone gives unreadable scrambled ciphertext—**both paired CPU + UFS** must stay together for true donor-board data recovery!',
    takeaways: [
      'Modern mobile storage is hardware-encrypted to its paired SoC CPU, meaning CPU and storage must move together during donor-board data recovery.',
      'Pre-heaters prevent PCB board warping and pad tearing when servicing stacked sandwich boards and underfilled chips.'
    ],
    qs: [
      { q: 'Why does unsoldering ONLY the UFS storage chip from a dead modern Android/iPhone and soldering it onto another identical working donor board fail to recover client photos?', opts: ['UFS shrinks in heat', 'Hardware File-Based Encryption locks data keys uniquely inside the original paired SoC CPU; CPU + UFS must move together for decryption', 'Donor board needs Wi-Fi', 'Photos delete on unplug'], ans: 1, exp: 'Hardware-bound encryption protects user data even if storage chips are physically extracted alone.' },
      { q: 'Why do experienced senior technicians place dual-layer stacked "sandwich" flagship phone boards onto a regulated bottom PCB Pre-Heater before separating interposer layers?', opts: ['Recharges dead battery', 'Even uniform bottom warming melts wide perimeter interposer solder smoothly at lower top-air heat, preventing board warping ("popcorning") and ripped corner pads', 'Turns solder silver', 'Erases IMEI'], ans: 1, exp: 'Controlled bottom pre-heating minimizes thermal gradient stress across dense multi-layer stacks.' }
    ]
  },
  {
    w: 3,
    title: 'Battery Health, Spot-Welding Tabs & Safe Power Bank Servicing',
    subs: ['Why You MUST NEVER Solder Directly Onto Lithium Can Ends!', 'Capacitive Spot-Welding Nickel Strips Safely', 'Replacing Swollen Laptop Internal Polymer Cells Cleanly'],
    sum: 'Learning why soldering irons damage cylindrical Li-ion cells and how capacitive nickel spot-welders work safely.',
    sec1: 'Need to rebuild a cordless drill or replace a protective BMS strip across `18650` cells? **NEVER hold a 360°C soldering iron directly onto bare lithium cylindrical cell caps!** Long iron contact melts internal plastic separator films inside the cell—causing silent delayed **internal shorts and violent thermal fires**! Real battery builders use **millisecond pulse Spot-Welders** fusing **pure Nickel strips** instantaneously with almost zero internal cell heating!',
    tblHeaders: ['Battery Fabrication', 'Safe Method', 'Dangerous Shortcut'],
    tblRows: [
      ['Joining 18650 / LiFePO₄ Tabs', 'Millisecond Spot-Welder + pure Nickel ribbon', 'Holding hot 380°C soldering iron on cell end for 10 seconds!'],
      ['Swapping Laptop Polymer Pack', 'Order exact matching voltage & OEM connector pinout', 'Cutting & twisting bare battery wires without heat-shrink or BMS!'],
      ['Punctured / Hissing Cell', 'Drop swiftly outside into dry sand/water-safe outdoor isolation!', 'NEVER inhale sweet toxic electrolyte fumes or squeeze shut!']
    ],
    sec2: 'Notice if you ever smell a **sweet fruity nail-polish scent (`ethyl methyl carbonate`)** around a punctured phone battery—evacuate the bench swiftly and carry the phone safely outdoors onto non-flammable stone/sand!',
    takeaways: [
      'Use millisecond pulse spot-welders with nickel strips rather than prolonged soldering irons directly on lithium cell cans.',
      'Sweet chemical odour or hissing around a damaged pouch battery warns of immediate electrolyte breach and fire hazard.'
    ],
    qs: [
      { q: 'Why must technicians NEVER hold a hot soldering iron tip directly against the metal end-caps of bare 18650 lithium-ion cells for several seconds?', opts: ['Tin evaporates cold', 'Conducted heat melts thin internal polymer separators right beneath the battery cap, risking delayed violent internal short-circuit fires', 'Voltage flips negative', 'Nickel melts at 50°C'], ans: 1, exp: 'Capacitive/pulse spot-welding fuses nickel tabs in milliseconds without heating delicate internal separators.' },
      { q: 'What immediate danger does smelling a sweet fruity chemical scent accompanied by gentle hissing during a battery removal signal?', opts: ['Battery fully charged', 'The sealed lithium pouch jacket was nicked/punctured—stop immediately, step safely clear, and isolate outdoors in non-flammable sand away from combustibles', 'Flux smells fruity', 'Screen polarizer tore'], ans: 1, exp: 'Venting flammable organic carbonate electrolyte frequently precedes rapid thermal runaway ignition.' }
    ]
  },
  {
    w: 4,
    title: 'Display Calibration, True-Tone, Touch ID / Face ID Pairing Ethics',
    subs: ['Why Replacing Home Buttons or Ear-Speaker Flexes Disables Biometrics!', 'Transferring Serial Profiles Safely Across Genuine Screens', 'Honest Client Advisories on Biometric Serialization'],
    sum: 'Understanding hardware cryptographic pairing (Touch ID / Face ID / True-Tone) so repairs never accidentally break security sensors.',
    sec1: 'Modern smartphones cryptographically lock **Touch ID home buttons** and **Face ID flood-illuminator ear-flexes** tightly to the original motherboard! Accidentally nicking the **original Top Ear-Speaker / Proximity Flex** during a screen swap permanently breaks **Face ID** even if you fit a brand-new aftermarket flex! Always transfer **original factory sensor flexes gently** onto new displays—or use programmer transfer boxes cleanly for **True-Tone ambient colour calibration** while educating clients transparently!',
    tblHeaders: ['Biometric / Calibration Part', 'Sensitivity', 'Pro Safeguard'],
    tblRows: [
      ['Original Ear-Speaker / Face ID Flex', 'Crytographically paired to CPU Secure Enclave!', 'Heat gently with 99% IPA/low heat to transfer original flex intact onto new screen!'],
      ['Touch ID Home Ribbon', 'Paired uniquely per motherboard', 'Disconnect calmly; never tear thin brittle under-screen cable!'],
      ['True-Tone / Ambient Light', 'Matches display white warmth naturally to room light', 'Copy display serial cleanly from old panel via programmer before discarding cracked original']
    ],
    sec2: 'NEVER toss the client’s broken **original display assembly** in the bin immediately—keep it until pickup in case **True-Tone serial data** or tiny **original ear-sensor brackets** need verifying!',
    takeaways: [
      'Transfer original motherboard-paired biometric sensor flexes carefully rather than discarding or nicking them during screen swaps.',
      'Retain broken original panels cleanly until repair completion for sensor transfers and True-Tone calibration.'
    ],
    qs: [
      { q: 'During a smartphone screen replacement, why does a skilled GSM technician carefully warm and transfer the phone’s ORIGINAL top earpiece/proximity flex onto the new screen rather than simply tossing the old broken assembly away?', opts: ['New screens lack glass', 'Original front proximity/flood-illuminator flexes are cryptographically paired to the mainboard Secure Enclave; damaging or discarding them disables Face ID permanently', 'Old flexes weigh more', 'Loudspeakers turn louder'], ans: 1, exp: 'Preserving factory-paired biometric assemblies maintains full security functionality.' },
      { q: 'Before throwing out an old cracked original LCD/OLED panel, what subtle calibration advantage does holding onto it briefly give?', opts: ['Stores SIM contacts', 'Allows reading original factory screen serial calibration data cleanly for True-Tone / ambient display transfer', 'Charges spare batteries', 'Unlocks FRP'], ans: 1, exp: 'Screen programmers read ambient/True-Tone serial profiles directly from intact original driver chips.' }
    ]
  },
  {
    w: 5,
    title: 'Advanced Networking & Small-Office IT Support Services',
    subs: ['Configuring Dual-WAN Backup Routers & Mesh Access Points for Schools', 'Diagnosing Slow School Wi-Fi (Channel Congestion & 2.4 vs 5 GHz)', 'Securing Lab Printers & File Shares Cleanly'],
    sum: 'Adding profitable small-office Wi-Fi optimization, Dual-WAN failovers, and printer networking to repair skills.',
    sec1: 'Businesses and schools rely heavily on reliable Wi-Fi! Learn two quick professional fixes: **(1) Channel Congestion on `2.4 GHz`** — use a free Wi-Fi Analyzer app and pick strictly non-overlapping **Channels `1`, `6`, or `11`** (or move nearby classrooms onto clean fast **`5 GHz`**!); **(2) Dual-WAN / 4G Failover Routers** let school CBT halls blend fibre ISP + automatic 4G SIM backup seamlessly when one ISP dips!',
    tblHeaders: ['Wi-Fi Band / Tool', 'Strength', 'Classic Mistake'],
    tblRows: [
      ['2.4 GHz (Channels 1, 6, 11 ONLY)', 'Passes cleanly through thick Nigerian block walls!', 'Picking Channel 3 or 8 overlaps BOTH 1 & 6 creating heavy interference!'],
      ['5 GHz Band', 'Blazing congestion-free speed inside single classrooms', 'Weak penetrating two thick reinforced concrete walls'],
      ['Dual-WAN Router', 'Seamless auto-failover from Fibre -> 4G LTE', 'Manual frantic hotspot switching mid-exam!']
    ],
    sec2: 'Remember the classic 2.4 GHz golden trio: **ONLY ever configure Channels `1`, `6`, or `11`**—picking "Channel 4" interferes noisily with neighbours on both Channel 1 and Channel 6!',
    takeaways: [
      'Configure 2.4 GHz Wi-Fi access points strictly on non-overlapping Channels 1, 6, or 11 while placing nearby high-speed labs on 5 GHz.',
      'Dual-WAN routers with automatic 4G failover keep school CBT labs online smoothly when primary ISPs dip.'
    ],
    qs: [
      { q: 'When setting up three neighbouring 2.4 GHz Wi-Fi Access Points across adjacent school blocks to minimize mutual radio channel interference, which non-overlapping channel trio should be selected?', opts: ['Channels 1, 2, 3', 'Channels 1, 6, and 11', 'Channels 4, 5, 6', 'All on Channel 8'], ans: 1, exp: 'In 2.4 GHz 20 MHz spacing, only Channels 1, 6, and 11 sit completely clear of each other.' },
      { q: 'Why does a 5 GHz Wi-Fi signal inside an ICT classroom deliver faster CBT performance than 2.4 GHz, yet drop weaker two thick concrete rooms down the hall?', opts: ['5 GHz uses thicker cables', 'Higher frequency waves carry wider congestion-free channels nearby yet attenuate much faster through solid masonry block walls', '2.4 GHz runs offline', '5 GHz turns off routers'], ans: 1, exp: 'Frequency–penetration trade-offs favour 5 GHz close-range high density and 2.4 GHz wider wall reach.' }
    ]
  },
  {
    w: 6,
    title: 'Solar-Powered Workshop Design & Uninterrupted Repair Benches',
    subs: ['Why Sudden Power Cuts Mid-BIOS-Flash or Phone Update Brick Boards!', 'Sizing an Affordable 1.5 kVA / 24V Pure-Sine Bench UPS', 'Voltage Cleanliness for Sensitive Hot-Air Stations & Microscopes'],
    sum: 'Protecting Nigerian repair shops from voltage surges and deadly mid-flash NEPA cuts using pure-sine solar/UPS benches.',
    sec1: 'Imagine flashing a customer’s `₦800,000` laptop BIOS or iPhone firmware—and NEPA cuts power at **`72%` write progress!** Pairing your trade skills cleanly with a modest **Pure-Sine 1.5–2 kVA Solar/Battery Inverter Bench** keeps your **Flashing PC, Stereo Microscope, Hot-Air Station, and Bench PSU** rock-steady all day with zero grid spikes or petrol generator fumes!',
    tblHeaders: ['Bench Equipment', 'Why Needs Clean Sine UPS', 'Power Budget Tip'],
    tblRows: [
      ['Flashing Desktop + Monitor', 'Sudden blackout mid-flash corrupts customer bootloaders!', 'Keep PC + Monitor strictly on fast <10ms UPS-mode inverter line!'],
      ['Hot-Air Rework (~500–700W)', 'Heavy heating coil draws peak wattage briefly per 3-min job', 'Include 700W intermittent surge inside inverter kVA margin!'],
      ['Microscope + Bench PSU', 'Tiny ~25W–60W draw runs effortlessly all afternoon on battery!', 'Direct clean illumination saves eyes across cloudy hours']
    ],
    sec2: 'Notice how **Solar PV + Computer/GSM Repairs** reinforce each other brilliantly in Nigeria: clean quiet solar power eliminates deafening generator vibration under `40×` microscopes!',
    takeaways: [
      'UPS-mode Pure Sine backup protects critical flashing workstations from bricking customer bootloaders during sudden grid cuts.',
      'Size workshop inverters thoughtfully to handle brief 500–700W hot-air rework heater peaks safely alongside laptops and scopes.'
    ],
    qs: [
      { q: 'Why is running a PC firmware-flashing station directly off erratic NEPA grid power WITHOUT a fast UPS or hybrid solar inverter dangerously risky in a GSM workshop?', opts: ['Fans smell dusty', 'An abrupt power cut at 65% bootloader/BIOS write leaves the customer’s device hard-bricked, requiring costly chip-extraction recovery', 'Windows deletes screenshots', 'Cables turn silver'], ans: 1, exp: 'Interrupting flash writes mid-erase/write leaves critical boot code incomplete.' },
      { q: 'Beside protecting against mid-flash power cuts, what daily ergonomic bonus helps delicate micro-soldering when switching a workshop from a petrol generator to quiet solar backup?', opts: ['Solder melts at 50°C', 'Eliminating loud generator vibration and exhaust fumes leaves hands steady under high-magnification stereo microscopes', 'Microscopes double zoom', 'Screens dim brighter'], ans: 1, exp: 'Quiet vibration-free benches enhance precision fine-pitch SMD alignment and technician focus.' }
    ]
  },
  {
    w: 7,
    title: 'Workshop Cybersecurity, Safe Service PCs & Anti-Theft Due Diligence',
    subs: ['Isolating Customer USB Drives on a Dedicated Sandboxed Scan PC', 'Keeping Shop Laptops Malware-Free From Infected Client Flash Sticks', 'Verifying Legal Device Ownership Documentation'],
    sum: 'Hardening repair shop service computers against infected client drives and enforcing strict legal intake checks.',
    sec1: 'Repair shops are prime **cross-infection hubs**—if a client’s infected USB virus jumps onto your shop PC, your next **20 innocent customers leave infected too!** Maintain strict hygiene: **(1) Scan EVERY client USB drive on an isolated Windows Defender / read-only Linux kiosk FIRST**; **(2) Never transfer customer files via your own flashing PC**; and **(3) Require verifiable ownership proof (purchase receipt, box IMEI, or ID log)** before unlocking or resetting any phone/laptop!',
    tblHeaders: ['Security Rule', 'Protects', 'Standard Practice'],
    tblRows: [
      ['Sandboxed Scan PC', 'Stops ransomware jumping from Client A’s USB to Client B’s drive!', 'Turn AutoRun OFF; scan drives cleanly before copying backups'],
      ['Clean Firmware Repo', 'Avoids backdoored shady "free unlock tool" trojans!', 'Download official OEM images & verified tools onto clean isolated OS'],
      ['Ownership Receipt Log', 'Protects shop legally from stolen-property prosecution', 'Record national ID / box match cleanly on locked-device intake forms']
    ],
    sec2: 'Watch out for shady `"One-Click Free Unlock Crack.exe"` downloads on random forums—most pack **infostealer trojans** hunting your shop’s saved banking passwords!',
    takeaways: [
      'Quarantine client USB media on an isolated scan environment so customer malware never cross-infects other devices or shop flashing rigs.',
      'Avoid unverified "cracked" unlock executables and demand verifiable ownership documentation before resetting locked devices.'
    ],
    qs: [
      { q: 'How can a repair shop accidentally infect 15 innocent customers’ laptops with ransomware or shortcut-worms in a single week?', opts: ['Using too much IPA', 'Backing up an infected client drive onto the main shop computer and plugging subsequent clean customer USBs/phones into that same infected machine', 'Cleaning keyboards', 'Using T568B cables'], ans: 1, exp: 'Unisolated shared service PCs rapidly propagate removable-media worms across client devices.' },
      { q: 'Why do security-minded GSM technicians strictly reject downloaded "cracked free unlock tool" executables from random file-sharing blogs?', opts: ['Icons look orange', 'Pirated crack tools frequently bundle hidden keyloggers and banking trojans compromising the shop’s entire network and client phones', 'They turn USB into HDMI', 'Monitors stop scrolling'], ans: 1, exp: 'Licensed official vendor tools and verified open-source suites keep service environments clean.' }
    ]
  },
  {
    w: 8,
    title: 'Building a Sustainable Tech Repair & Refurbishing Business',
    subs: ['Value-Added Refurbishing: Rescuing & Reselling Graded School Laptops', 'Building Recurring B2B Maintenance Contracts With Local Schools', 'Clear Financial Separation: Parts Capital vs Owner Profit'],
    sum: 'Scaling from solo bench repairs into reliable school IT maintenance retainers and certified laptop refurbishing.',
    sec1: 'Beyond walk-in cracked screens, **two high-margin business pillars** await graduating techs: **(1) School & Clinic Retainers**—sign monthly/termly contracts keeping 30 lab desktops, printers, Wi-Fi, and projectors running smoothly at predictable fees! **(2) Certified Refurbishing**—buy tired slow bulk laptops, swap **SSD + RAM + Fresh Repaste + Clean Keyboard**, run full **MemTest + Battery + 7-Point QA**, and sell reliable affordable student laptops with honest **90-day warranties!**',
    tblHeaders: ['Business Pillar', 'Cashflow Strength', 'Reputation Key'],
    tblRows: [
      ['School / Office Retainer', 'Steady predictable monthly/termly income year-round', 'Preventive Harmattan dust cleans + fast 24h swap priority!'],
      ['Honest Refurbished PCs', 'High value helping students afford snappy SSD study laptops', 'Show honest battery-health % + real SSD SMART report upfront!'],
      ['Parts Capital Discipline', 'Keep "Parts Reorder Purse" strictly separate from personal spending!', 'Never spend replacement screen money before finishing the job!']
    ],
    sec2: 'Showing a student buyer the live **CrystalDiskInfo `100% Good` SSD report & Battery Wear check** right at purchase builds instant unquestionable credibility!',
    takeaways: [
      'School ICT maintenance retainers and transparently graded SSD-refurbished laptops create steady scalable business income.',
      'Strict separation between parts replacement funds and personal profit keeps operations solvent.'
    ],
    qs: [
      { q: 'What simple practice instantly builds buyer confidence when selling an honestly refurbished SSD-upgraded laptop to a university student?', opts: ['Spray perfume inside vents', 'Show genuine live SSD SMART health and real battery-wear test percentages openly alongside a clear written 60–90 day warranty', 'Erase Windows license stickers', 'Paint lid metallic gold'], ans: 1, exp: 'Verifiable diagnostic metrics distinguish quality refurbishers from shady hidden-fault flippers.' },
      { q: 'Why do recurring school/clinic IT maintenance contracts strengthen a technician’s business stability compared to waiting solely for broken walk-in screens?', opts: ['Schools never use printers', 'Scheduled preventive cleanings and prioritized support deliver predictable multi-term cashflow with fewer emergency peaks', 'Screen tools stop wearing', 'NEPA stops blinking'], ans: 1, exp: 'Preventive B2B retainers convert seasonal repair ups and downs into steady base income.' }
    ]
  },
  {
    w: 9,
    title: 'WAEC / NECO Hardware & GSM Practical & Theory Revision I',
    subs: ['High-Yield Hardware Architecture: Buck, BIOS, CMOS, ECC & RAID', 'Pinpointing Logic Board Faults From Bench & Multimeter Clues', 'Safe Rework Sequence & ESD Rules'],
    sum: 'Comprehensive SS 3 WAEC/NECO revision covering PC/server hardware, buck power, BIOS, and ESD safety.',
    sec1: 'Consolidate high-yield Hardware & Architecture truths cleanly: **Synchronous Buck (`19V->1V`)**, **Shorted High-Side MOSFET peril**, **Oscilloscope vs Multimeter for 32.768 kHz/SPI**, **1.8V vs 3.3V SPI BIOS**, **BitLocker 48-digit recovery before BIOS/board swaps**, **ECC vs RAID-1 (Uptime != Backup)**, and **1 MΩ ESD strap resistor safety**!',
    tblHeaders: ['Exam Contrast', 'Item A', 'Item B'],
    tblRows: [
      ['RAID vs Backup', 'RAID = single-disk hardware failure uptime', 'Offline Backup = ransomware/delete recovery'],
      ['ECC vs Regular RAM', 'ECC corrects silent single-bit flips', 'Regular RAM crashes/corrupts on bit flips'],
      ['ESD Strap vs Raw Wire', '1 MΩ resistor bleeds static safely', 'Bare zero-ohm wire risks lethal mains shock']
    ],
    sec2: 'Pair every hardware component directly with its failure symptom and safest non-destructive test!',
    takeaways: [
      'Distinguish clearly between hardware availability (RAID), memory integrity (ECC), and recoverable offline backups.',
      'Pair every BIOS, BitLocker, and Buck-MOSFET test with its safety precaution to earn full Paper 2 theory credit.'
    ],
    qs: [
      { q: 'Which trio correctly matches three core SS 1–SS 3 PC & server hardware safeguards?', opts: ['Disable 1 MΩ ESD resistor, swap 1.8V BIOS on 3.3V socket, skip BitLocker check', 'Use 1.8V adapter for 1.8V SPI BIOS, back up 48-digit BitLocker keys before BIOS/board swaps, and keep offline backups separate from RAID-1 mirrors', 'Hold soldering iron on 18650 cans 10 seconds', 'Run flashing rigs direct on unstable mains'], ans: 1, exp: 'Voltage-accurate programming, TPM recovery awareness, and true off-site backups guard hardware and data alike.' },
      { q: 'When checking a dark laptop via external HDMI projector gives a crystal-clear desktop picture, which parts are cleanly proven healthy?', opts: ['Broken hinge cable', 'Motherboard GPU rendering, VRAM, system RAM, and SSD boot OS are all functioning cleanly', 'Internal LCD backlight', 'Laptop webcam'], ans: 1, exp: 'Clean external video proves upstream compute/GPU stages operate normally.' }
    ]
  },
  {
    w: 10,
    title: 'WAEC / NECO Hardware & GSM Practical & Theory Revision II',
    subs: ['Mobile Diagnostics: *#06#, Battery I2C, ELVDD/ELVSS OLED & Read-Only UFS', 'Micro-Soldering: Rosin Frost, UV Mask, Pin-1 BGA & Kapton Mics', 'USB-C PD Negotiation & Cryptographic Pairing'],
    sum: 'Comprehensive SS 3 WAEC/NECO revision covering GSM mobile logic boards, micro-soldering, and cryptographic repairs.',
    sec1: 'Lock mobile-board mastery: **Rosin Frost + low-V inject (`<= rail limit!`)**; **Dial `*#06#` (IMEI OK = RF/Ant; Blank = Baseband)**; **Flashlight LCD Backlight check**; **OLED `+4.6V/-4.4V`**; **Bluetooth working = Audio Codec/Amp fault**; **180s reboot + 0% = Battery I2C/NTC**; **Read-Only NAND = Back up immediately**; **Original Paired Face ID/CPU-UFS encryption rules**; and **Test USB-C BOTH orientations (`CC1/CC2`)**!',
    tblHeaders: ['Mobile Clue', 'Immediate Technical Meaning', 'Next Action'],
    tblRows: [
      ['Reboots every 180s + "0%"', 'Missing Battery I2C Data / NTC link', 'Diode-mode battery socket pins!'],
      ['Bluetooth OK, phone silent', 'Speaker amp / Audio Codec path dead', 'Check 8Ω speaker coil + Codec power rails'],
      ['CPU dead, encrypted photos wanted', 'UFS locked to CPU hardware key', 'Paired CPU + UFS swap onto healthy donor board!']
    ],
    sec2: 'Practise reading full diagnostic symptoms calmly—nearly every GSM exam case contains one unmistakable numerical or functional tell!',
    takeaways: [
      'Symptoms like 180-second reboots, Bluetooth-only audio, *#06# blanks, and read-only flash map deterministically to exact hardware blocks.',
      'Honouring paired biometric flexes and CPU–UFS encryption rules protects security and priceless user memories.'
    ],
    qs: [
      { q: 'Which mobile diagnostic conclusion accurately interprets "Headset/Bluetooth call audio works fine, yet both phone earpiece and bottom speaker stay silent even though speaker coils read 8 Ω"?', opts: ['Bad SIM tray', 'Fault sits in the internal Audio Codec / Smart Speaker Amplifier IC or its audio routing/power rail rather than physical speaker coils or cellular modem', 'Dirty screen glass', 'Wrong APN settings'], ans: 1, exp: 'Verified coil impedance plus functional wireless audio isolates the onboard audio amplification/codec block.' },
      { q: 'Why must a technician NEVER toss away a customer’s cracked old smartphone screen assembly until AFTER final pickup testing succeeds?', opts: ['Old glass regrows', 'Paired original biometric proximity/Face-ID flexes or True-Tone serial calibration chips often must be transferred cleanly from that original assembly', 'Batteries stick to boxes', 'Law demands storing glass 10 years'], ans: 1, exp: 'Original serialized sensor modules remain vital until full system verification completes.' }
    ]
  },
  {
    w: 11,
    title: 'Capstone Bench Demonstration & Portfolio Defence',
    subs: ['Presenting End-to-End Repair Case Log Cleanly', 'Demonstrating Safe Probe Technique, ESD, Soldering & QA Sheet', 'Peer Critique & Career Readiness'],
    sum: 'Defending final SS 3 Hardware & GSM capstone diagnostic reports and live bench workflow checklists.',
    sec1: 'Showcase six years of skilled craft in your **SS 3 Capstone Portfolio**! Present one complete end-to-end repair case study cleanly: **Signed Intake Sheet -> Measured Initial Voltage/Current Clue -> Schematic Fault Isolation -> Precision Clean Fix -> 7-Point Final Pickup Checklist -> Written Warranty Advice**! Answer peer questions calmly explaining *why* every safety check protected both motherboard and customer privacy.',
    tblHeaders: ['Portfolio Section', 'Pro Standard', 'Assessor Look-For'],
    tblRows: [
      ['Measurement Evidence', 'Logged exact pre-fix vs post-fix Diode / Volt / Amp reads', 'Proves logical non-guessing diagnosis'],
      ['Safety & Data Proof', 'Documented battery-first, ESD, backup/BitLocker & privacy steps', 'Demonstrates mature zero-shortcut workshop ethics'],
      ['Clean QA Sign-Off', 'All 7 functional points (Charge flip A/B, SIM, Wi-Fi, Mic, Cam, Touch, Sensors)', 'Zero overlooked antenna cables or mic blockages!']
    ],
    sec2: 'Keep clean anonymized before-and-after repair logs in your personal portfolio—corporate IT employers and senior GSM labs love seeing tidy measurement discipline!',
    takeaways: [
      'Well-documented diagnostic logs pairing measurements, schematic rationale, and 7-point QA checks prove engineering readiness.',
      'Transparent customer communication and privacy respect carry identical weight alongside soldering skill.'
    ],
    qs: [
      { q: 'What evidence in a graduating SS 3 technician’s repair portfolio proves genuine diagnostic skill rather than lucky blind part swapping?', opts: ['Long list of randomly bought screens', 'Recorded step-by-step Voltage, Bench Current, and Diode Mode measurements pinpointing the exact faulty rail prior to soldering, verified by clean post-fix QA tests', 'Fancy coloured plastic bags', 'Skipping intake checks'], ans: 1, exp: 'Quantitative measurement trails verify true cause-and-effect electronic mastery.' },
      { q: 'During a final bench practical check, why should every USB-C port swap be tested by plugging the charging cable BOTH top-side up AND flipped 180°?', opts: ['Checks cord colour', 'Confirms clean solder continuity across BOTH symmetric rows of reversible CC, VBUS, and data pins', 'Warms connector', 'Erases cache'], ans: 1, exp: 'Reversible operation requires dual-side mechanical and electrical verification.' }
    ]
  },
  {
    w: 12,
    title: 'SS 3 Hardware & GSM Valediction: Trusted Technologists for Africa',
    subs: ['Reflecting on Growth From Basic Tools to Logic-Board Mastery', 'Lifelong Integrity, Privacy & Environmental E-Waste Care', 'WAEC / NECO Excellence Sendoff'],
    sum: 'Graduating Computer Hardware and GSM Repairs prepared for distinction exams, university study, and ethical tech workshops.',
    sec1: 'Congratulations completing the full **2025 NERDC Computer Hardware & GSM Repairs** secondary track! You rose from mapping tiny `1.5 mm` screws in JSS 1 to diagnosing **Buck Converters, Oscilloscope clocks, Laptop `ACDET` sequences, Rosin-frost shorts, Paired CPU–UFS encryption, Dual-WAN schools, and ESD/Carbon-safe labs**. Carry crisp hands, sharp analytical eyes, and fierce data integrity into WAEC/NECO and Nigeria’s booming tech economy!',
    tblHeaders: ['Graduate Standard', 'Core Commitment', 'Lifelong Impact'],
    tblRows: [
      ['Diagnostic Precision', 'Measure first, isolate rails cleanly, solder with flux & zero brute force', 'High first-pass repair success; minimal e-waste!'],
      ['Data & Privacy Honour', 'Back up before wipes, guard BitLocker/FRP, never snoop galleries', 'Deep trusted bond with Nigerian families & institutions'],
      ['Continuous Growth', 'Study schematics, keep tools clean, recycle lithium safely', 'Thrive across university Computer Eng & entrepreneurial tech hubs!']
    ],
    sec2: 'Every reliable laptop and smartphone you rescue keeps another Nigerian student connected, another clinic running, and tones down electronic waste cleanly!',
    takeaways: [
      'Scientific step-by-step diagnosis, micro-soldering cleanliness, and unshakeable client privacy build enduring careers.',
      'Repairing and upgrading hardware sustainably bridges Nigeria’s digital access gap while curbing toxic e-waste.'
    ],
    qs: [
      { q: 'Which core principle unifies technical mastery, business success, and civic ethics across the entire JSS 1–SS 3 Computer Hardware and GSM Repairs curriculum?', opts: ['Fast shortcuts skipping safety and privacy', 'Methodical non-destructive testing, clean safe rework & fume hygiene, strict customer data confidentiality, and honest repair transparency', 'Guessing with hot air at max blast', 'Ignoring swollen batteries'], ans: 1, exp: 'Precision engineering paired with personal integrity creates lasting trust and community impact.' },
      { q: 'How does skilled computer & smartphone repair contribute meaningfully to environmental sustainability across Nigeria?', opts: ['Creates extra burning smoke', 'Extends useful device lifespans via SSD upgrades, port/battery swaps, and logic-board rescues while safely recycling retired lithium cells', 'Encourages tossing laptops yearly', 'Forces buying cracked clones'], ans: 1, exp: 'Right-to-repair craftsmanship shrinks toxic e-waste streams while saving families massive hardware costs.' }
    ]
  }
];

export const TRADE_GSM_SS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('gsm', 'Computer Hardware and GSM Repairs', 'SS 1', '2nd Term', SS1_T2),
  ...buildTermTopics('gsm', 'Computer Hardware and GSM Repairs', 'SS 2', '2nd Term', SS2_T2),
  ...buildTermTopics('gsm', 'Computer Hardware and GSM Repairs', 'SS 3', '2nd Term', SS3_T2)
];
