import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const JSS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Salon Hygiene: Sanitation, Disinfection & Sterilization Protocols',
    subs: ['Removing Visible Hair & Oil Before Disinfecting Tools', 'Barbicide Contact Times vs Boiling/UV Cabinets', 'Preventing Ringworm (Tinea Capitis) & Fungal Spread'],
    sum: '2025 NERDC foundational salon hygiene separating cleaning, chemical disinfection, and full sterilization across Nigerian barbershops and hair salons.',
    sec1: 'Think shining clippers with a quick dry rag makes them safe? Think again! Invisible scalp fungi (**Ringworm / Tinea Capitis**) and bloodborne viruses cling to tiny oil films! Master the **Three-Step Hygiene Ladder**: **(1) Cleaning / Sanitation** washes away hair, gel, and sweat with warm soapy water (`you CANNOT disinfect dirty oily tools—soil blocks chemicals!`); **(2) Disinfection** submerges non-porous steel combs and clipper guards inside fresh hospital-grade **Barbicide / Quat solution for full 10 minutes**; and **(3) Sterilization** destroys 100% microbes including tough bacterial spores on skin-breaking manicure/razor tools!',
    tblHeaders: ['Hygiene Level', 'Kills What?', 'Required Tool Prep'],
    tblRows: [
      ['Cleaning (Soap + Scrub)', 'Removes visible hair, gel, oil & dirt debris', 'MANDATORY Step 1 before ANY chemical soak works!'],
      ['Disinfection (Barbicide / Alcohol 70%)', 'Eliminates bacteria, viruses & scalp fungi on combs/clippers', 'Mix fresh daily; maintain full wet contact time (10 mins)!'],
      ['Sterilization (Autoclave Steam)', 'Destroys ALL living microbes & tough bacterial spores', 'Essential for reusable steel cuticle nippers & tweezers!']
    ],
    sec2: '**GOLDEN BARBER RULE:** Never pour water onto cloudy murky blue Barbicide trying to stretch it a week—**mix fresh clear solution daily** and keep dry wooden handles strictly OUT of wet soak jars!',
    diagram: 'beauty-salon-sterilization',
    takeaways: [
      'Always scrub away hair, grease, and product debris with soap and water BEFORE soaking tools in disinfectant.',
      'Observe full manufacturer wet contact times (e.g., 10 minutes in Barbicide) and keep clippers and combs cleanly disinfected between every client.'
    ],
    qs: [
      { q: 'Why MUST a stylist wash visible styling gel, scalp oils, and loose hairs off a plastic comb with soapy water BEFORE dipping it into a disinfectant jar?', opts: ['Makes blue liquid prettier', 'Organic oil and debris physically shield microbes from disinfectant contact and rapidly deactivate chemical solutions', 'Softens plastic teeth', 'Doubles shampoo scent'], ans: 1, exp: 'Effective chemical disinfection strictly requires prior mechanical removal of soil and lipid biofilms.' },
      { q: 'Which infection control level destroys 100% of all microbial life—including tough dormant bacterial spores—on reusable metal skin/nail instruments?', opts: ['Dry wiping with a towel', 'Sterilization (e.g., pressurized steam Autoclave)', 'Spraying cold perfume', 'Rinsing in tap water'], ans: 1, exp: 'Only validated sterilization processes eradicate resilient endospores cleanly.' }
    ]
  },
  {
    w: 2,
    title: 'Hair & Scalp Anatomy: Cuticle, Cortex, Medulla & Follicle Health',
    subs: ['Three Concentric Hair Shaft Layers (Cuticle, Cortex, Medulla)', 'Role of Sebaceous Oil Glands & Natural pH 4.5–5.5 Mantle', 'How Hair Grows in Anagen, Catagen & Telogen Cycles'],
    sum: 'Exploring hair structure under magnification so students protect outer protective cuticles rather than snapping strands.',
    sec1: 'Pull one shed hair strand cleanly and picture a tiny wooden pencil covered in overlapping fish scales! **(1) The Cuticle** forms clear flat overlapping outer scales—when lying **smooth flat (`at natural hair pH 4.5–5.5`)**, hair gleams shiny and locks water inside! Harsh alkaline soaps raise scales rough like open pine cones, causing frizz and snaps! **(2) The Cortex** sits inside the core holding **90% of hair’s strength, springy elasticity & natural Melanin pigment**! **(3) The Follicle beneath scalp skin** feeds hair from blood vessels (`shedding 50–100 resting Telogen hairs daily is 100% healthy normal!` — panic only when broken short shafts litter combs!).',
    tblHeaders: ['Hair Structure Part', 'Primary Biological Role', 'Care Implication'],
    tblRows: [
      ['Cuticle (Outer Scales)', 'Armour shield regulating shine & moisture loss', 'Cool-water rinse + mildly acidic conditioner closes scales flat shiny!'],
      ['Cortex (Middle Strength Core)', 'Holds keratin strength, curl bounce & Melanin colour', 'Over-bleaching/over-relaxing eats Cortex permanently -> mushy snaps!'],
      ['Sebaceous Gland (Sebum)', 'Natural protective scalp lipid coating', 'Tight kinky coils slow scalp oil glide down shafts -> needs gentle oil sealing!']
    ],
    sec2: 'Notice why **shed hairs carry tiny white root bulbs** (natural old *Telogen* drop) while **snapped broken hairs show crisp blunt ends with ZERO bulb**—checking fallen hairs immediately reveals whether hair is **shedding naturally OR breaking off dry!**',
    takeaways: [
      'A smooth flat outer Cuticle layer creates shine and retains internal Cortex moisture and elasticity.',
      'Checking fallen strands for white root bulbs distinguishes normal daily shedding from preventable dry breakage.'
    ],
    qs: [
      { q: 'Which concentric layer of a hair strand contains natural Melanin pigment and provides most of the hair’s tensile strength and curl elasticity?', opts: ['Outer clear Cuticle', 'Middle Cortex layer', 'Inner scalp sweat pore', 'Dandruff flake'], ans: 1, exp: 'Keratin macro-fibrils and melanin granules inside the cortex govern elasticity, strength, and colour.' },
      { q: 'When inspecting hair collected from a detangling comb, how does a cosmetologist distinguish healthy natural daily "shedding" from damaging hair "breakage"?', opts: ['Breakage looks longer', 'Naturally shed Telogen hairs extend full length ending in a tiny white root bulb at one tip, whereas broken hairs are short fragments missing bulbs', 'Broken hair glows green', 'Shed hairs lack colour'], ans: 1, exp: 'Retained keratin root bulbs confirm completed telogen cycle release rather than mid-shaft mechanical fracture.' }
    ]
  },
  {
    w: 3,
    title: 'Textured & Coily Hair Science (Types 4A–4C): Moisture & Shrinkage',
    subs: ['Why Tight Z-Shaped Coils Look Shorter Than True Length ("Shrinkage!")', 'Why 4C Hair Breaks Fast When Combed Bone-Dry', 'Gentle Finger-Detangling & Sectioning With Slip Conditioners'],
    sum: 'Understanding lush Type 4 Nigerian coiled hair—preventing comb breakage using moisture, slip, and sectioning instead of yanking dry hair.',
    sec1: 'Tight Type **4B and 4C coiled hair** is a gorgeous protective spring—yet every sharp curve along each tiny Z-bend creates a vulnerable **dry hinge point!** Pulling a fine narrow rat-tail comb furiously straight through **bone-dry tangled coils** snaps hundreds of delicate hairs mid-shaft! Golden Moisture Rules: **(1) Shrinkage (`up to 70%`) proves healthy intact elasticity**, NOT "short hair"! **(2) NEVER detangle Type 4 hair bone-dry**—mist softly with water + slippery creamy conditioner first, divide cleanly into **4 to 8 twisted sections**, and finger-detangle or glide a **wide-tooth comb cleanly from ENDS upward gently toward ROOTS!**',
    tblHeaders: ['Detangling Practice', 'Correct Type-4 Technique', 'Common Breakage Habit'],
    tblRows: [
      ['Moisture & Slip', 'Spritz warm water + slippery leave-in conditioner first', 'Combing brittle dry coils straight after unbraiding!'],
      ['Combing Direction', 'Start gently at bottom TIPS -> work smoothly UP toward scalp', 'Jamming narrow comb straight down from roots into tight knots!'],
      ['Sectioning', 'Clip/twist hair cleanly into 4–8 manageable parts', 'Trying to tackle entire huge dry afro in one rushed yank!']
    ],
    sec2: '**ALWAYS detangle ends -> up -> roots!** Starting from roots jams ten tiny loose knots together into one rock-hard mat at the bottom!',
    takeaways: [
      'Healthy high hair shrinkage (up to 70% in Type 4C hair) indicates intact cortical elasticity rather than lack of length.',
      'Sectioning and detangling moist conditioned coils from tips upward toward the scalp drastically cuts breakage.'
    ],
    qs: [
      { q: 'Why does detangling tightly coiled Type 4C hair starting gently at the bottom TIPS and working gradually UP toward the roots dramatically reduce snapping?', opts: ['Shortens coils fast', 'Gently unties lower tangles cleanly in small free zones instead of shoving scalp tangles downward into compacted tight knots', 'Makes hair completely flat', 'Removes melanin'], ans: 1, exp: 'Tip-to-root progression clears minor entanglements sequentially without compounding knot tension.' },
      { q: 'In Nigerian cosmetology, what does dramatic coiled "shrinkage" (where stretched shoulder-length hair bounces back shorter near the ear when wet) actually demonstrate?', opts: ['Severely dead burnt hair', 'Healthy elastic cortex strength and intact curl resilience', 'Ringworm infection', 'Permanent bleaching'], ans: 1, exp: 'Tight spring rebound reflects unbroken cortical keratin structure and balanced hydration.' }
    ]
  },
  {
    w: 4,
    title: 'Shampooing, Conditioning & Safe Scalp Massage Techniques',
    subs: ['Shampooing Cleanly With Soft Fingertip Pads (ZERO Scratchy Nails!)', 'Sulfate-Free Moisturizing vs Periodic Clarifying Shampoos', 'Why Conditioners Sit on Hair Shafts—Not Clogged Onto Scalp!'],
    sum: 'Executing spa-grade shampooing with gentle fingertip pads and strategic conditioner application keeping scalps fresh without itchy buildup.',
    sec1: 'Every salon client remembers how calm—or painful—your wash-basin touch felt! **UNBREAKABLE SCALP RULE: Scrub strictly using soft cushioned FINGERTIP PADS**, **NEVER long sharp fingernails** (`scratching open tiny raw micro-cuts lets hair relaxers burn scalps AND invites infections!`)! Wash hair gently in **loose sections or straight downward flow** rather than scrubbing ends wildly up atop the crown (`which knots curls into giant birds’ nests!`). Apply **rinse-out Cream Conditioner generously from mid-length straight to dry ENDS**—keep heavy silicones lightly off scalp skin so pores stay clear!',
    tblHeaders: ['Wash Basin Step', 'Pro Technique', 'Rookie Error'],
    tblRows: [
      ['Scalp Cleansing', 'Circular soft cushion fingertip pads across scalp skin', 'Digging jagged fingernails scraping micro-wounds in scalp!'],
      ['Hair Wash Direction', 'Smooth downward stroke along sectioned strands', 'Piling all hair atop head and scrubbing round wildly like laundry!'],
      ['Conditioner Placement', 'Mid-shaft down to fragile old ends + detangle gently', 'Glopping thick greasy wax straight onto itchy clogged hairline!']
    ],
    sec2: 'Test water temperature smoothly **on the inside of your own wrist** BEFORE spraying a client’s scalp—never blast hot boiling surprises straight onto ears or necks!',
    takeaways: [
      'Cleanse scalps gently using soft fingertip pads—never sharp fingernails—to avoid painful scalp micro-abrasions.',
      'Work shampoo downward along hair growth direction and apply heavy rinse-out conditioners primarily from mid-shafts to dry tips.'
    ],
    qs: [
      { q: 'Why MUST salon stylists scrub client scalps gently with soft cushioned fingertip pads instead of scraping with fingernails during shampooing?', opts: ['Saves shampoo foam', 'Fingernails inflict tiny invisible scalp scratches that burn severely during later chemical treatments and expose scalp to bacterial/fungal entry', 'Makes water warmer', 'Turns hair straight'], ans: 1, exp: 'Intact epidermal integrity safeguards clients from chemical burns and microbial colonization.' },
      { q: 'Why should stylists avoid piling long hair upside-down atop the crown and scrubbing rapidly in circles during shampooing?', opts: ['Uses too much towel', 'Wild circular friction entangles raised wet hair cuticles into severe stubborn mid-shaft mats ("felting")', 'Drains sink slowly', 'Fades wall paint'], ans: 1, exp: 'Directional downward smoothing keeps overlapping cuticle scales aligned cleanly without inter-locking.' }
    ]
  },
  {
    w: 5,
    title: 'Protective Styling Ethics: Braiding, Cornrowing & Preventing Traction Alopecia',
    subs: ['Spotting Tiny "Tension Bumps" Around Forehead Hairlines Early', 'Why Heavy Jumbo Braids Rip Thin Fine Temple Edges Out Permanently!', 'Leaving Fragile Fine "Baby Hairs" Out Safely From Tight Grips'],
    sum: 'Creating neat durable Nigerian braids and cornrows WITHOUT causing irreversible receding forehead edges (Traction Alopecia).',
    sec1: 'Look around countless markets—beautiful Nigerian women hiding thin bare scarred temples under scarves because of **Traction Alopecia (`chronic tight pulling hair loss!`)**! Protect every client’s edges ethically: **(1) NEVER grip tiny ultra-fine wispy temple hairs tightly into heavy box braids** (`leave baby edges gently unbraided or use tiny feed-in soft loops!`); **(2) Zero tiny white "tension pimples"**—if tiny red bumps or stabbing headaches appear within 2 hours of braiding, **unbraid tight edge braids IMMEDIATELY!** **(3) Dip synthetic braiding extensions cleanly in diluted Apple Cider Vinegar (`ACV`) rinse first** to strip irritating alkaline chemical coatings off cheap Kanekalon packs!',
    tblHeaders: ['Braiding Guardrail', 'Healthy Salon Practice', 'Traction Alopecia Trigger'],
    tblRows: [
      ['Temple Edge Tension', 'Loose feed-in start; respect fragile thin edge hairs!', 'Gripping 4 tiny hairs around 20-inch heavy jumbo extension weight!'],
      ['Client Pain Signal', 'Ask politely: *"Does any front edge sting tightly when you blink?"*', 'Saying *"Beauty is pain, endure 3 days till it loosens!"* -> permanent follicle scarring!'],
      ['Synthetic Hair Prep', 'Pre-rinse alkaline-coated packs in cool water + ACV vinegar!', 'Placing raw chemical coating straight onto sensitive neck causing itchy rash!']
    ],
    sec2: '**"Beauty is NEVER pain!"** When a client winces moving their eyebrows after cornrowing, **loosen tight edge rows cleanly RIGHT THEN**—injured follicles scar over permanently within months!',
    takeaways: [
      'Excessive pulling tension and heavy extension weight on delicate frontal hairlines cause irreversible Traction Alopecia.',
      'Pre-rinsing alkaline synthetic braiding hair in mild Apple Cider Vinegar solution prevents scalp itchiness and contact rashes.'
    ],
    qs: [
      { q: 'When a client develops painful tiny white bumps around their forehead hairline right after finishing tight cornrows, what dangerous condition is developing?', opts: ['Healthy fast growth', 'Acute Mechanical Tension / early Traction Alopecia requiring immediate loosening before permanent hair follicle scarring occurs', 'Vitamin excess', 'Simple shampoo bubble'], ans: 1, exp: 'Sustained follicular traction provokes perifollicular inflammation that destroys dermal papillae if unaddressed.' },
      { q: 'Why do smart Nigerian stylists briefly soak brand-new synthetic Kanekalon braiding hair packs in diluted Apple Cider Vinegar (ACV) water and rinse dry before braiding?', opts: ['Turns black hair orange', 'Neutralizes and washes away alkaline chemical lye/coating residue applied during factory flame-retardant manufacturing that causes severe scalp itching', 'Makes hair grow alive', 'Glues extensions straight'], ans: 1, exp: 'Mild acidic rinsing removes irritating alkaline manufacturing finishes cleanly prior to skin contact.' }
    ]
  },
  {
    w: 6,
    title: 'Nigerian Natural Lipids: Unrefined Shea Butter (Ori), Coconut & Oils',
    subs: ['Moisturizing (Water) vs Sealing (Butter/Oil) — The LOC Method!', 'Refined White Shea vs Golden Raw Unrefined Nigerian Shea (`Ori`)', 'Avoiding Heavy Petroleum Jelly Build-Up on Dry Scalps'],
    sum: 'Mastering Nigeria’s gold-standard botanical butter (Shea/`Ori`) cleanly via the LOC Moisture-Seal method rather than coating dry hair in heavy petroleum.',
    sec1: 'Here is a HUGE Nigerian hair-care eye-opener: **Oils & Shea Butter DO NOT moisturize dry hair by themselves—ONLY WATER hydrates hair!** Slapping thick grease or pure oil straight onto bone-dry parched coils simply **seals the dryness INSIDE like plastic wrap over straw!** Follow the world-famous **LOC Method (`Liquid -> Oil -> Cream/Butter`)** in exact order: **(1) `L` — Mist pure Water or Aloe** cleanly onto strands (`hydration!`); **(2) `O` — Smooth light Coconut/Jojoba/Moringa Oil**; **(3) `C` — Lock in with whipped Creamy Conditioner or Unrefined Nigerian Shea Butter (`Ori`)** sealing moisture softly inside for 4–5 humid days!',
    tblHeaders: ['LOC Step', 'Ingredient Role', 'Nigerian Staple Example'],
    tblRows: [
      ['L — Liquid (True Hydrator!)', 'Penetrates hair cuticles softening dry brittle keratin', 'Clean spray water, mild rosewater, fresh Aloe juice'],
      ['O — Penetrating Oil', 'Reduces protein wash loss & adds lightweight gleam', 'Pure Virgin Coconut Oil, Palm Kernel (`Adi`), Avocado, Moringa Oil'],
      ['C — Cream / Shea Sealant', 'Coats exterior cuticles trapping water safely inside', 'Whipped Unrefined Nigerian Shea Butter (`Ori` / `Kadanya`)!']
    ],
    sec2: '**Smell real unrefined Shea Butter (`Ori`):** mild nutty earthy ivory-cream colour (`not neon artificial yellow dye or chalk-white over-bleached butter stripped of healing cinnamic esters!`)!',
    takeaways: [
      'Water—not oil or grease—provides true hair hydration; oils and Nigerian Shea butter seal moisture cleanly inside the strand.',
      'Following the L-O-C (Liquid, Oil, Cream/Butter) layering order maximizes prolonged coil softness and prevents brittle breakage.'
    ],
    qs: [
      { q: 'Why does rubbing pure heavy petroleum hair grease straight onto bone-dry brittle hair fail to actually moisturize hair strands?', opts: ['Grease turns hair neon', 'Water alone hydrates keratin fibres; applying hydrophobic oil/grease without prior water simply coats dry brittle strands and repels future moisture out', 'Petroleum melts hair roots', 'Grease washes away dust'], ans: 1, exp: 'Occlusive emollients slow water evaporation only when moisture is already introduced underneath.' },
      { q: 'In the proven "LOC Method" for sealing Type 4 textured hair softness, what correct layering order should follow spraying Water (Liquid)?', opts: ['Cream first then dry powder', 'Light penetrating Oil followed by richer Cream or Shea Butter sealant (L -> O -> C)', 'Bleach then salt', 'Hot iron before water'], ans: 1, exp: 'Sequential hydrating liquid, penetrative oil, and occlusive butter sealing locks elasticity sustainably.' }
    ]
  },
  {
    w: 7,
    title: 'Hand & Foot Care Safety: Basic Manicure & Pedicure Hygiene',
    subs: ['Why Cutting Living Cuticle Skin Causes Painful Infected Hangnails!', 'Filing Nails Smoothly One Direction (Zero Back-and-Forth Sawing!)', 'Single-Use Foot Basin Liners & Disposable Emery Boards'],
    sum: 'Performing gentle hygienic beginner manicures cleanly—pushing softened cuticles smoothly back instead of slicing living protective skin!',
    sec1: 'Look closely at nail anatomy: the thin flap around your nail base (**Proximal Nail Fold & Cuticle**) forms nature’s **waterproof rubber gasket sealing deadly germs OUT of nail roots!** Cutting live healthy skin aggressively with sharp nippers triggers swollen red pus infections (**Paronychia**)! Safe Beginner Protocol: soak fingers 5 minutes in warm mild soapy water -> nudge softened cuticle skin gently back using a **clean wooden orangewood stick** -> file nail tips cleanly in **ONE smooth direction (`outer corner -> center`, NEVER sawing violently back-and-forth which splits layered keratin into peeling tips!)**, and toss paper emery files cleanly after one use!',
    tblHeaders: ['Nail Care Practice', 'Safe Salon Standard', 'Dangerous Myth'],
    tblRows: [
      ['Cuticle Care', 'Soften warm -> gently push back -> snip ONLY hanging white dead flap!', 'Slicing living pink cuticle skin deep until fingertips bleed!'],
      ['Filing Motion', 'Smooth strokes sweeping ONE direction gently (`edge -> center`)', 'Fast back-and-forth saw filing tearing nail keratin plates apart!'],
      ['Pedicure Basins', 'Disposable clear plastic tub liners OR full 10-min scrub + EPA soak!', 'Dumping next client’s feet straight into dirty rinsed basin water!']
    ],
    sec2: '**NEVER reuse spongy cheap foam toe separators or porous paper emery files** on multiple clients—porous foam traps athlete’s foot fungi impossible to disinfect cleanly!',
    takeaways: [
      'Gently push softened cuticles back rather than slicing living skin seals that block bacterial entry into nail matrices.',
      'File natural nails smoothly in one direction and discard porous single-use paper files and foam toe-spacers between clients.'
    ],
    qs: [
      { q: 'Why must cosmetologists NEVER saw back-and-forth violently across natural fingernail tips with coarse emery files?', opts: ['Files turn hot', 'Back-and-forth sawing shreds microscopic keratin nail layers apart, causing split peeling tips and snagging breakage', 'Nails grow shorter', 'Polish dries sticky'], ans: 1, exp: 'Unidirectional edge-to-center filing seals overlapping nail plate layers smoothly.' },
      { q: 'What dangerous risk occurs when nail technicians aggressively cut away intact living skin around nail beds instead of gently pushing softened dead cuticles back?', opts: ['Nails grow double thick', 'Breaks the protective waterproof seal guarding the nail matrix, inviting painful bacterial or fungal Paronychia infections', 'Polish glows brighter', 'Cuticles vanish forever'], ans: 1, exp: 'Intact eponychium seals prevent microbial invasion into vulnerable nail-growth matrices.' }
    ]
  },
  {
    w: 8,
    title: 'Skin Basics for Teens: Barrier Cleansing, Acne Myths & Sunscreen',
    subs: ['Why Scrubbing Pimples With Harsh Sponge & Lemon Juice Burns Face!', 'Three Simple Essentials: Gentle Cleanser -> Light Moisturizer -> SPF 30+', 'Why Rich Dark Melanin Skin STILL Needs UV Sunscreen Daily!'],
    sum: 'Clearing stubborn teen skincare myths cleanly—gentle pH-balanced cleansing, zero harsh lemon/toothpaste burns, and daily sunscreen on melanin skin.',
    sec1: 'Teen skin faces oily T-zones and breakouts—yet harsh DIY hacks make acne **ten times darker!** **Myth Bust #1:** Rubbing raw acidic **lemon juice, baking soda, or harsh mint toothpaste** straight onto pimples causes raw chemical burns leaving dark stubborn **Post-Inflammatory Hyperpigmentation (`PIH` dark spots)** lasting 10 months! **Myth Bust #2:** Dark glowing Nigerian skin has strong natural melanin (`~SPF 13 equivalent`), yet UVA rays still deepen **dark acne scars, uneven patches, and skin cancer risk**—using broad-spectrum **SPF 30+ Gel/Fluid Sunscreen** leaves **ZERO chalky white cast** while fading acne dark spots twice as fast!',
    tblHeaders: ['Skincare Step', 'Healthy Gentle Choice', 'Harmful Trap'],
    tblRows: [
      ['Daily Face Wash', 'Gentle non-stripping cleanser morning & bedtime', 'Harsh antiseptic household soap or rough body sponge scrubbing!'],
      ['Spot Care / Acne', 'Don’t squeeze! Gentle Salicylic acid / Benzoyl peroxide spot care', 'Squeezing hard with dirty nails or burning with raw lime/toothpaste!'],
      ['Sun Protection', 'Broad-spectrum SPF 30–50 invisible gel/chemical lotion', 'Skipping sunscreen completely assuming dark skin needs zero protection!']
    ],
    sec2: '**Hands OFF pimples!** Popping pimples bursts infected oil sacs sideways **deep underneath your skin**, turning a small 3-day spot into a months-long dark pitted scar!',
    takeaways: [
      'Avoid squeezing pimples or burning skin with raw lemon juice, toothpaste, or abrasive scrubbing sponges that worsen dark hyperpigmentation spots.',
      'Broad-spectrum SPF 30+ sunscreen protects melanin-rich skin from deeper UV darkening of acne marks and photoaging.'
    ],
    qs: [
      { q: 'Why do modern Nigerian skincare educators strongly advise teens with deep melanin skin to wear lightweight invisible SPF 30+ Sunscreen daily—especially when treating dark acne spots?', opts: ['Turns skin orange', 'Although natural melanin offers mild SPF protection, UV daylight dramatically darkens Post-Inflammatory Hyperpigmentation (acne scars) and accelerates sun damage', 'Clogs pores completely', 'Replaces washing face'], ans: 1, exp: 'UV-induced melanogenesis rapidly intensifies healing inflammatory marks unless filtered by broad-spectrum sunscreen.' },
      { q: 'What harmful consequence typically follows applying raw squeezed lemon juice, baking soda, or abrasive scrubbing sponges straight onto teen facial pimples?', opts: ['Heals smoothly overnight', 'Strips the acid mantle, inflames hair follicles, and leaves chemical burns that trigger stubborn dark hyperpigmentation scars', 'Shrinks oil pores permanently', 'Whitens teeth nicely'], ans: 1, exp: 'Extreme pH disruption and mechanical abrasion compromise epidermal barrier recovery severely.' }
    ]
  },
  {
    w: 9,
    title: 'Client Consultation, Draping & Professional Salon Etiquette',
    subs: ['Warm Welcoming Greeting & Allergies/Chemical History Check', 'Proper Neck-Strip + Waterproof Cape Draping (`Zero Cape Touching Neck Skin!`)', 'Active Listening Without Unsolicited Criticism'],
    sum: 'Practising dignified hospitality, hygienic neck-strip cape draping, and honest pre-service allergy questionnaires.',
    sec1: 'Great stylists greet clients cleanly BEFORE picking up combs! Take **2 calm minutes for Consultation**: check past chemical relaxers/dyes, scalp tenderness, and true hair goals—don’t start trimming 4 inches when the client pointed to **"just tiny split dust ends!"** Next, drape impeccably: **wrap a clean disposable white paper Neck Strip snugly around the client’s collar FIRST** -> fold it softly DOWN OVER the black plastic salon cape clasp! Why? Because reused nylon salon capes touch 15 sweaty necks a week—that crisp disposable neck strip guarantees the shared cape **NEVER touches bare neck skin!**',
    tblHeaders: ['Draping / Consult Rule', 'Clean Salon Standard', 'Amateur Lapse'],
    tblRows: [
      ['Sanitary Neck Strip', 'Disposable paper strip folded neatly over vinyl cape collar', 'Clipping dirty sweaty communal cape Velcro straight onto bare client neck!'],
      ['Visual Length Check', 'Pinch exact 1 cm / 2 cm trim amount between fingers in mirror FIRST!', 'Cutting 10 cm blind without mirror check -> devastated crying client!'],
      ['Warm Body Language', 'Eye-level calm smile; zero gossip about previous clients!', 'Whispering loudly or chewing gum aggressively over client’s head!']
    ],
    sec2: '**Show exact trim length in the mirror (`"Is trimming right up to my finger line okay?"`)** BEFORE making scissors touch dry/wet hair!',
    takeaways: [
      'Always wrap a fresh disposable sanitary neck strip between client skin and reusable salon capes to block cross-contamination.',
      'Hold visual mirror confirmation on exact cut lengths and gather chemical history before starting any hair service.'
    ],
    qs: [
      { q: 'Why MUST barbers and stylists wrap a fresh disposable paper neck strip cleanly around a client’s collar and fold it down over the reusable salon cape edge?', opts: ['Catches dropped scissors', 'Prevents reusable multi-client plastic salon capes from touching sweaty bare skin directly and stops itchy clipped hairs sliding inside collars', 'Warms client shoulders', 'Adds perfume scent'], ans: 1, exp: 'Disposable collar barriers block cross-client skin flora transfer cleanly.' },
      { q: 'Before making the first scissor snip during a hair trim consultation, what brief visual habit prevents huge customer regrets over unexpected hair loss?', opts: ['Close mirror curtains shut', 'Pinch and hold the exact proposed cut length clearly between fingers in the front mirror for explicit verbal client approval', 'Cut behind back quickly', 'Guess while client checks phone'], ans: 1, exp: 'Shared mirror calibration aligns client expectations visually with physical ruler perception.' }
    ]
  },
  {
    w: 10,
    title: 'Formulating Safe Whipped Nigerian Shea Body Butter in Class',
    subs: ['Why Anhydrous (Zero-Water) Shea + Coconut Balms Need Zero Preservatives!', 'Double-Boiler Gentle Melting Temperature (`Below 65°C` Avoiding Graininess!)', 'Safe Essential Oil Scent Drops (<1%) & Clean Jar Filling'],
    sum: 'Formulating luxurious airy Whipped Shea Body Butter cleanly via cool double-boiling—zero synthetic preservatives needed when water-free!',
    sec1: 'Craft Nigeria’s iconic export cosmetic cleanly in class: **Whipped Unrefined Shea Body Butter!** Learn crucial chemistry **Rule #1**: **Oil + Butter ALONE (`zero water / zero hydrosol / zero fresh aloe juice added!`) contains NO water for mold/bacteria to drink (`Anhydrous`)**, so clean dry glass jars stay fresh naturally for 6+ months with ONLY a drop of antioxidant **Vitamin E**! Watch **Secret #2 (`Preventing Sandy Gritty Shea!`)**: melt gently over mild **Double Boiler (`hot water bath`, keep below `65°C`!)**, then **CHILL smoothly in refrigerator 20 mins until cloudy semi-solid** BEFORE whipping airy white peak peaks with hand mixer—slow rapid chill locks crystals tiny silky-smooth instead of sandy grains!',
    tblHeaders: ['Formulation Step', 'Chemistry Reason', 'Rookie Trap'],
    tblRows: [
      ['Zero Water Included (Anhydrous)', 'Mold & dangerous bacteria cannot grow without free water!', 'Blending tap water or aloe juice straight into whipped butter without preservative -> deadly mold in 5 days!'],
      ['Rapid Fridge Chill Post-Melt', 'Prevents large fatty-acid stearic crystals forming gritty sand!', 'Letting hot melted shea cool slowly overnight in hot room -> hard gritty pebbles!'],
      ['Fragrance Limit (<= 0.5%–1%)', 'Gentle citrus/lavender scent safe on skin without rashes', 'Dumping big spoons of neat peppermint/clove oil -> burning skin!']
    ],
    sec2: '**NEVER melt raw Shea butter directly over crackling stove flames**—scorching breaks soothing fatty acids and smokes burnt smells permanently into your butter!',
    takeaways: [
      'Pure oil-and-butter anhydrous formulations require no synthetic antimicrobial preservatives only when kept 100% free of added water.',
      'Gentle double-boiler melting followed by rapid fridge cooling prior to whipping eliminates gritty fatty-acid crystallization in shea butter.'
    ],
    qs: [
      { q: 'Why can pure anhydrous whipped Shea Butter and Coconut Oil balms sit safely unrefrigerated in clean jars for months without synthetic antimicrobial preservatives—UNLIKE aloe-water lotions?', opts: ['Shea smells sharp', 'Microbes (bacteria, yeast, and mold) strictly require free water to multiply; 100% water-free lipid blends starve microbial growth cleanly', 'Glass stops oxygen', 'Coconut boils cold'], ans: 1, exp: 'Zero aqueous phase creates an inhospitable anhydrous environment against microbial spoilage.' },
      { q: 'How does quickly cooling gently melted Shea/Coconut oil mixture in a refrigerator until cloudy semi-solid BEFORE whipping prevent annoying "sandy/gritty" grains later?', opts: ['Adds sugar crystals', 'Rapidly solidifies disparate stearic and oleic fatty acids together into microscopic smooth crystals instead of slow separation into coarse lumps', 'Melts jar lid', 'Evaporates oil'], ans: 1, exp: 'Accelerated crystallization nucleates uniform micro-crystals yielding velvety whipped emulsion texture.' }
    ]
  },
  {
    w: 11,
    title: 'Clean Makeup Kit Hygiene: Brushes, Sponges & Single-Use Applicators',
    subs: ['Washing Makeup Brushes Weekly With Gentle Soap & Flat-Towel Drying', 'Why Never Dip Used Mascara Wands Back Into Tubes ("Double-Dipping!")', 'Alcohol-Misting Pressed Powder Palettes Between Clients'],
    sum: 'Establishing zero-pinkeye makeup sanitation habits—flat brush drying, zero mascara double-dipping, and alcohol powder misting.',
    sec1: 'One unclean makeup artist sharing crusty mascara across five bridesmaids spreads agonizing **viral Conjunctivitis ("Apollo / Pinkeye")** cleanly in 24 hours! Master three unbreakable makeup kit laws: **(1) ZERO Double-Dipping:** Dip a fresh cheap disposable spoolie wand into mascara/lip gloss ONCE -> sweep client lashes -> toss in trash (`NEVER dunk a used wand straight back inside the communal bottle!`); **(2) Alcohol Mist Palettes:** Spritz pressed eyeshadows & blushes lightly with **70% Isopropyl Alcohol** and air-dry between clients; and **(3) Dry Brushes Angled Bristles-Down/Flat**—standing soaked brushes straight UP lets water soak down into glue handles loosening metal ferrules permanently!',
    tblHeaders: ['Makeup Kit Item', 'Sanitary Pro Standard', 'Infection Hazard'],
    tblRows: [
      ['Mascara & Lip Gloss', 'Disposable spoolie / doe-foot wand per eye/client -> discard!', 'Pumping used shared wand straight back inside wet dark tube!'],
      ['Brush Drying Angle', 'Lay brushes flat or angled bristles downward over towel lip!', 'Standing wet brushes upright -> water rots wooden handles & loosens glue!'],
      ['Cream Foundations / Lipsticks', 'Scoop tiny dab onto clean stainless steel mixing palette with spatula!', 'Rubbing communal lipstick tube straight across stranger mouths!']
    ],
    sec2: 'Scoop liquid/cream foundation onto a shiny clean **stainless steel hand palette (`spatula`)** instead of touching bottles directly onto brushes or fingers—keeps full-size bottles 100% germ-free!',
    takeaways: [
      'Never dip used mascara wands or lip applicators back into multi-client cosmetic containers; always use single-use disposable wands.',
      'Dry washed makeup brushes flat or bristles angled downward so water never weakens handle ferrule adhesives.'
    ],
    qs: [
      { q: 'Why MUST professional makeup artists dry freshly washed brushes flat or slightly bristles-downward over a towel edge instead of standing them upright in jars?', opts: ['Dries bristles grey', 'Standing soaked brushes upright drains water straight into the metal ferrule collar, dissolving glue and cracking wooden handles apart', 'Brushes bend sideways', 'Soap turns thick'], ans: 1, exp: 'Downward or horizontal drainage protects adhesive ferrule joints and porous timber cores.' },
      { q: 'What simple rule stops communal client mascara bottles from turning into bacterial eye-infection incubators during bridal group makeovers?', opts: ['Wash mascara inside sink daily', 'Dip a clean disposable mascara wand ONCE per client/eye and discard immediately—never double-dip used wands back inside the bottle', 'Blow air inside tube', 'Share brushes tightly'], ans: 1, exp: 'Single-use sterile spoolies isolate ocular flora completely away from shared dark liquid reservoirs.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 1 Beauty & Cosmetology Term 2 Synthesis',
    subs: ['Integrating Disinfection, Hair Anatomy, Type-4 Moisture & Hygiene', 'Reviewing LOC Method, Nail Safety, Teen SPF & Makeup Sanitation', 'Transition Preview to JSS 2 Hair Porosity & Facial Skin Typing'],
    sum: 'Consolidating JSS 1 cosmetology hygiene, textured hair mechanics, skin protection, and safe natural butter formulation.',
    sec1: 'Look at your JSS 1 cosmetology foundation: you wash soils off FIRST before **10-min Barbicide disinfection**, distinguish **Telogen shed bulbs vs dry breakage**, nourish **Type 4C coils gently tip-to-root via the Water-first LOC method**, guard foreheads against **Traction Alopecia**, formulate smooth water-free **Whipped Shea Butter**, protect dark skin cleanly with **SPF 30+**, and run **zero double-dipping** makeup sanitation! Next year in **JSS 2**, we dive into **Hair Porosity Tests, Barber Fade Sanitation, Facial Skin Typing & Custom Wig Caps!**',
    tblHeaders: ['JSS 1 Core Pillar', 'Mastered Rule', 'JSS 2 Next Frontier'],
    tblRows: [
      ['Microbial & Skin Safety', 'Clean -> Disinfect (10m) -> Sterilize; neck strips; zero double-dipping', 'Clipper blade zero-gap safety & Folliculitis prevention!'],
      ['Textured Hair & Nails', 'LOC moisture sealing, tip-to-root detangle, push cuticles gently', 'Low vs High Porosity protein balance & thermal heat protection!'],
      ['Natural Cosmetics & Skin', 'Anhydrous shea chill whip; gentle cleansers + zero lemon burns + SPF', 'Clay/Honey masks, facial skin typing & herbal oil infusions!']
    ],
    sec2: 'Every luxurious hairstyle or glowing facial starts with **clean tools, gentle hands, and zero shortcuts on client health!**',
    takeaways: [
      'Clean soap pre-washing, full disinfectant contact time, single-use eye applicators, and protective neck strips form non-negotiable salon hygiene.',
      'True cosmetology blends natural hair/skin biology with safe formulation chemistry and respectful client consultation.'
    ],
    qs: [
      { q: 'Which trio captures three critical protective rules mastered in JSS 1 Beauty & Cosmetology?', opts: ['Dry-combing 4C hair from roots, sharing nail nippers unwashed, and scrubbing pimples with lemon', 'Pre-washing combs before 10-min disinfection + hydrating Type 4 hair via Water-first LOC + never double-dipping disposable mascara wands', 'Tightening front baby edges heavy + standing wet makeup brushes upright', 'Adding tap water unpreserved straight into shea butter'], ans: 1, exp: 'Sanitation, aqueous hydration layering, and sterile eye barriers protect client scalp, hair, and ocular health cleanly.' },
      { q: 'How does understanding hair cuticle scales and moisture sealing in JSS 1 prepare learners cleanly for JSS 2 Hair Porosity & Thermal Heat Styling?', opts: ['Replaces shampoo', 'Understanding how raised vs flat cuticles absorb and lose water explains directly why Low-Porosity vs High-Porosity hair demands different heat and protein care', 'Stops braiding', 'Uses cold oil only'], ans: 1, exp: 'Cuticle architecture directly governs porosity behavior and safe thermal styling margins.' }
    ]
  }
];

const JSS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Hair Porosity Science (Low vs High) & Protein-Moisture Balance',
    subs: ['Spray-Water Mist & Strand Feel Test (`Roughness vs Beading Droplets`)', 'Why Low-Porosity Hair Needs Warm Steam Conditioning & Light Oils', 'Why High-Porosity Bleached/Heat Hair Craves Protein Masks + Heavy Butters'],
    sum: 'Diagnosing hair cuticle openness accurately so clients stop wasting money on mismatched hair oils and heavy greases.',
    sec1: 'Ever wonder why lightweight Almond Oil sinks cleanly into one sister’s curls while thick Shea Butter leaves her twin’s hair sitting greasy flat like candle wax? **Hair Porosity (`how wide cuticle scales sit open`)!** Skip inaccurate *"glass-of-water float tests"* (`surface tension fools light strands!`) and test real hair directly with a **Clean-Strand Spray Bottle**: **(1) Low Porosity** (`tight flat scales`): water droplets **bead up glistening like raindrops on polished car paint** for 30+ seconds! Solution: **warm steam deep conditioning + lighter warm liquid oils (`jojoba/sweet almond`)**! **(2) High Porosity** (`raised damaged gaps from dye/heat`): hair drinks spray **instantly dry in 2 seconds**—craving **Protein Masks + rich Shea/Castor sealing!**',
    tblHeaders: ['Porosity Tier', 'Cuticle State & Mist Clue', 'Smart Nigerian Regimen'],
    tblRows: [
      ['Low Porosity (Tight Scales)', 'Water beads up stubbornly on clean bare strands; slow drying', 'Use gentle steam hood/warm cap + lighter liquids; avoid heavy protein overload!'],
      ['Medium Porosity (Ideal)', 'Balanced subtle sheen; holds styles smoothly without extreme dryness', 'Alternate mild moisture deep conditioner & light quarterly protein!'],
      ['High Porosity (Open Gaps)', 'Absorbs water instantly yet dries straw-crisp within 30 mins!', 'Restore strength cleanly with hydrolyzed Protein/Egg/Rice masks + thick Shea/Castor seals!']
    ],
    sec2: '**Too much Protein on Low-Porosity hair turns hair stiff brittle like dried broomsticks!** Always follow any strong protein treatment immediately with soft moisturizing conditioner!',
    diagram: 'beauty-salon-sterilization',
    takeaways: [
      'Low-porosity hair has tightly shut cuticles requiring mild warmth and lighter humectants to absorb moisture cleanly.',
      'High-porosity hair absorbs water rapidly yet loses it quickly, benefiting from restorative protein treatments and heavier butter sealants.'
    ],
    qs: [
      { q: 'When misting water onto freshly shampooed clean bare hair strands, water drops sit beaded like tiny pearls atop the hair without soaking in quickly. What Hair Porosity type is shown?', opts: ['Severely burnt High Porosity', 'Low Porosity (tightly flat overlapping cuticles)', 'Dead follicle hair', 'Protein overload'], ans: 1, exp: 'Tightly imbricated cuticle scales resist immediate aqueous penetration without mild thermal steam opening.' },
      { q: 'Which careful salon follow-up prevents Low-Porosity hair from turning stiff, wiry, and snapping brittle after a heavy protein hair mask?', opts: ['Dry under scorching heat blast', 'Avoid excessive frequent heavy protein on low-porosity strands and always follow protein treatments with a moisture-rich hydrating conditioner', 'Add pure lemon juice', 'Skip rinsing completely'], ans: 1, exp: 'Balancing rigid structural keratin reinforcement with humectant hydration preserves pliable elasticity.' }
    ]
  },
  {
    w: 2,
    title: 'Safe Thermal Heat Styling: Blow-Dryers, Flat Irons & Heat Protectants',
    subs: ['Silicone/Polymer Thermal Barrier Sprays (`Dimethicone / Cyclopentasiloxane`)', 'Setting Correct Flat-Iron Temps (`160°C–190°C` vs Frying `230°C!` )', 'Why NEVER Flat-Iron Damp Hissing Hair ("Bubble Hair Burn!")'],
    sum: 'Achieving sleek silky blowouts and silk-presses WITHOUT permanently scorching hair straight into limp dead "heat damage".',
    sec1: 'Walk past careless salons and hear hair **SIZZLING loud like plantain frying in hot oil (`TSSSHHH!`)** while clamping flat irons at `232°C (450°F)`! That sizzling noise means water inside the hair shaft **literally exploded into steam bubbles**, fracturing the cortex into permanent dead **"Bubble Hair" heat damage**! **Three Thermal Safety Laws:** **(1) Hair MUST be 100% BONE-DRY BEFORE a flat iron touches it** (`use blow-dryer cool/medium first!`); **(2) Spray an even **Heat Protectant mist** (`slows thermal shock across cuticles`)**; and **(3) Keep iron max **`175°C–195°C`** for normal healthy hair (`never 232°C on delicate fine/dyed hair!`) with ONE smooth slow chase-comb pass!**',
    tblHeaders: ['Heat Tool Setting', 'Safe Target Limit', 'Irreversible Damage Zone'],
    tblRows: [
      ['Moisture Status Before Flat Iron', '100% Bone Dry (`cool blow-dry complete`)', 'Clamping damp hissing hair -> explosive Bubble-Hair fractures!'],
      ['Fine / Chemically Dyed / Relaxed Hair', '150°C–175°C max + Heat Protectant mist', '220°C–235°C melts keratin cuticles & turns black hair coppery orange!'],
      ['Healthy Coarse Natural Hair', '185°C–205°C max; 1 slow pass with comb-chase!', 'Clamping over same spot 5 times straight -> curls never revert back when washed!']
    ],
    sec2: '**"If you hear sizzling OR smell burnt toast, DROP THE IRON HEAT IMMEDIATELY!"** One clean slow **"Chase Method"** pass (`fine carbon comb gliding smoothly just ahead of the warm flat iron`) beats 5 scorching clamps every time!',
    takeaways: [
      'Never clamp flat irons onto damp hair—trapped internal steam fractures hair cuticles permanently ("Bubble Hair").',
      'Applying heat protectant sprays and limiting flat-iron temperatures below ~200°C with single comb-chased passes prevents permanent heat damage.'
    ],
    qs: [
      { q: 'What permanent structural disaster occurs inside hair strands when a careless stylist clamps a glowing hot flat iron onto visibly damp, hissing wet hair?', opts: ['Curls bounce stronger', 'Superheated internal moisture flashes explosively into trapped steam pockets ("Bubble Hair"), snapping cortical keratin permanently', 'Cuticle seals double shiny', 'Scalp grows thicker'], ans: 1, exp: 'Rapid internal steam expansion ruptures cortical walls cleanly beyond repair.' },
      { q: 'Why does gliding a heat-resistant carbon comb slowly right IN FRONT of a moderate-temperature flat iron ("Chase Method") protect hair health better than cranking irons up to 232°C?', opts: ['Cools plastic handles', 'Separates and tensions hair smoothly once so sleek silk-press results occur cleanly at safer moderate temperatures (~185°C) in a single pass', 'Adds water weight', 'Removes melanin cleanly'], ans: 1, exp: 'Single-pass mechanical tensioning eliminates damaging repetitive multi-pass thermal exposure.' }
    ]
  },
  {
    w: 3,
    title: 'Barbering Fundamentals: Clipper Hygiene, Guards & Razor Bump Care',
    subs: ['Safe Clipper Adjustment (Never Sharp "Over-Zero-Gapped" Blades!)', 'Brushing Loose Hair -> Cool Spray Disinfection -> Oiling Blades', 'Understanding Razor Bumps (`PFB`) on Curly Beards & Napes'],
    sum: 'Practising clean crisp barbering tool setup, cool-disinfectant blade rotation, and gentle neck shave rules preventing painful razor bumps.',
    sec1: 'Clean Nigerian barbershops thrive on razor-sharp fades—yet **dangerously "Over-Zero-Gapped" clippers** slice bleeding nicks along client foreheads and transmit **Pseudofolliculitis Barbae (`painful curly Razor Bumps`!)** and fungal **Keloids**! **Barber Safety Checks:** **(1)** Never push fixed sharp cutting blade teeth **past** the flat stationary guard teeth (`leave tiny hairline ~0.2 mm safety margin!`); **(2)** Between EVERY client: brush hair clean -> soak/spray **Clippericide disinfectant (`full 5–10 min wet dwell` or swap between TWO clipper sets!)** -> apply **2 tiny clear blade oil drops** while running (`keeps motors cool so hot blades don’t burn necks!`); and **(3)** Shave tightly curled nape hair slightly **WITH grain** using calm clippers rather than scraping skin raw against grain with sharp straight razors!',
    tblHeaders: ['Barber Care Step', 'Safe Pro Habit', 'Hazard / Skin Injury'],
    tblRows: [
      ['Blade Zero-Gap Margin', 'Keep moving cutter edge strictly slightly BEHIND stationary teeth (~0.2 mm)!', 'Overhanging blade teeth slice bleeding razor-cuts across foreheads!'],
      ['Cooling Hot Blades', 'Rotate TWO active clippers cleanly + mist Clippercide coolant/oil!', 'Overheated burning steel blade scalds behind tender children’s ears!'],
      ['Curly Nape Razor Bumps', 'Leave tiny stubble with crisp trimmer; shave WITH natural growth grain', 'Digging close double-edge blades backward against grain -> painful curling ingrown bumps!']
    ],
    sec2: '**Touch the flat metal clipper blade against the back of YOUR OWN WRIST calmly every 5 minutes during haircuts**—metals heat up brutally fast on thick hair without you realizing until a kid cries out!',
    takeaways: [
      'Ensure moving trimmer teeth stay safely slightly behind stationary guard teeth to prevent bleeding micro-nicks.',
      'Brush, fully disinfect, lubricate, and cool clipper blades between clients—and avoid aggressive against-the-grain straight shaving on tightly coiled nape hair.'
    ],
    qs: [
      { q: 'Why do experienced Nigerian barbers avoid scraping tightly curled nape and beard hair flat backward against the grain using aggressive bare razors on razor-bump-prone clients?', opts: ['Blades wear too fast', 'Coiled sharp cut hairs sheared cleanly below skin level naturally curl straight back inward through follicle walls, creating painful Razor Bumps (PFB)', 'Hair stops growing black', 'Clipper oil evaporates'], ans: 1, exp: 'Sub-epidermal sharp curly hair re-entry triggers chronic foreign-body dermal inflammation.' },
      { q: 'How can a busy barber prevent clipper blades from scorching tender neck and ear skin hot while keeping full sanitation between back-to-back haircuts?', opts: ['Dip running electric clippers straight inside bucket water', 'Maintain two rotated clipper sets cleanly brushed, sprayed/immersed for full disinfectant dwell time, lubricated with blade oil, and cool-checked on wrist skin', 'Remove guard teeth completely', 'Blow saliva gently'], ans: 1, exp: 'Dual-tool rotation guarantees complete microbial contact time and safe blade temperatures simultaneously.' }
    ]
  },
  {
    w: 4,
    title: 'Facial Skin Typing & Soothing Natural Clay / Honey Masks',
    subs: ['Diagnosing Normal, Dry, Oily, Combination & Sensitive Skin Safely', 'Balancing Bentonite/Kaolin Clay With Raw Honey & Yogurt (Not Harsh Vinegar Straight!)', 'Patch-Testing Inside Inner Wrist / Behind Ear Before Facial Application'],
    sum: 'Diagnosing five distinct facial skin types cleanly and mixing balanced gentle Nigerian Kaolin clay & raw honey facial masks.',
    sec1: 'Walk past the guesswork of slapping harsh drying green clay onto flaky dry cheeks! **Know your 5 Facial Skin Profiles** cleanly (`inspect washed skin gently 45 minutes bare without creams`): **(1) Oily:** Shiny everywhere, large nose/cheek pores; **(2) Dry:** Tight flaky dull feel, tiny invisible pores; **(3) Combination (`most Nigerian teens!`):** Oily shiny **T-Zone (`forehead + nose + chin`)** alongside normal/dry cheeks! **(4) Sensitive:** Stings or flushes red instantly! Tailor natural masks gently: pair mild oil-absorbing **White Kaolin Clay + Raw Honey + Warm Water** on **Combination/Dry skin**, reserving tighter **Bentonite Clay** purely for oily T-zones—and **WASH CLAY OFF WHILE STILL SLIGHTLY TACKY (`NEVER wait till rock-hard cracked dust sucking skin moisture bone dry!`)**!',
    tblHeaders: ['Skin Type', 'Visual/Tactile Clue', 'Balanced Facial Mask Blend'],
    tblRows: [
      ['Oily / Blemish-Prone', 'Visible shine across cheeks & forehead; enlarged pores', 'Bentonite or Kaolin Clay + clean water + drop soothing Neem/Honey'],
      ['Dry / Dehydrated', 'Tight uncomfortable feel; fine dry flakes around mouth', 'Creamy Raw Honey + mashed Oatmeal + soothing Aloe/Yogurt (skip strong drying clay!)'],
      ['Combination (T-Zone)', 'Shiny oily nose/forehead; normal or tight outer cheeks', '"Multi-Mask": Kaolin clay down oily T-Zone + soothing Honey/Oat on cheeks!']
    ],
    sec2: '**GOLDEN CLAY MASK RULE:** Rinse clay masks off cleanly at **~8–10 minutes right while cool damp-tacky** (`when just starting to lighten`)—leaving clay cracking dry shrinks capillaries and leaves skin red parched!',
    takeaways: [
      'Correctly identifying Oily, Dry, Combination, Normal, and Sensitive facial skin profiles prevents harsh mask reactions.',
      'Rinse clay facial masks gently while still slightly damp-tacky rather than waiting until painful bone-dry cracking occurs.'
    ],
    qs: [
      { q: 'When treating a Nigerian teen with classic "Combination Skin" (oily shiny forehead/nose T-zone yet tight flaky dry outer cheeks), what smart custom approach works best?', opts: ['Scrub whole face dry with thick Bentonite clay until cracked', 'Multi-mask selectively: mild oil-absorbing Kaolin/Bentonite solely down the oily T-zone while soothing dry cheeks cleanly with Raw Honey & Oat paste', 'Coat entire face in coconut oil', 'Use hot bleach'], ans: 1, exp: 'Zonal multi-masking matches active absorption and calming hydration accurately to disparate skin regions.' },
      { q: 'At what stage should natural Kaolin or Bentonite facial clay masks be gently rinsed off cleanly with warm water?', opts: ['After 2 full hours cracked like dry mudflat', 'Around 8–10 minutes right as edges begin lightening while the clay still feels slightly cool and damp-tacky', 'Immediately after 5 seconds', 'Wait overnight sleeping'], ans: 1, exp: 'Removing clay prior to complete desiccation extracts excess surface sebum without dehydrating epidermal moisture reserves.' }
    ]
  },
  {
    w: 5,
    title: 'Precision Eyebrow Shaping & Clean Everyday Makeup Artistry',
    subs: ['Mapping Three Natural Brow Landmarks (`Start, Arch Peak, Tail End`)', 'Tweezing Along Growth Direction With Warm-Softened Skin', 'Daytime "No-Makeup" Natural Skin Finish Across Rich Undertones'],
    sum: 'Mapping symmetrical eyebrow proportions effortlessly with clean tweezers and crafting luminous sweat-resistant natural daytime makeup.',
    sec1: 'Symmetrical eyebrows frame eyes instantly—never shave off natural brows completely and draw sharp high surprised rainbow lines! Map **Three Foolproof Natural Landmarks** gently holding a clean straight wooden stick alongside the nose edge: **(1) Brow Start:** straight vertical line up from side nostril dimple (`never way past eye inner corner!`); **(2) Arch Peak:** straight diagonal line passing softly from side nostril **right across the outer iris pupil center** looking straight ahead; **(3) Tail End:** diagonal line from nostril corner grazing outer eye corner (`never drooping way down past temples!`)! Tweeze stray outer hairs briskly **IN DIRECTION OF GROWTH** holding skin taut!',
    tblHeaders: ['Brow Landmark', 'Pencil Alignment From Nostril Edge', 'Proportion Mistake'],
    tblRows: [
      ['Start Head', 'Vertical straight up through inner corner of eye', 'Over-plucked wide middle gap makes eyes look pulled apart!'],
      ['Highest Arch Peak', 'Diagonal line crossing outer iris edge (looking straight!)', 'Peaking right in exact middle creates shocked surprised triangles!'],
      ['Tapered Outer Tail', 'Diagonal line passing outer corner of eye', 'Dragging long drooping tails downward makes faces look sleepy sad!']
    ],
    sec2: '**Stop 1 step BEFORE over-tweezing!** Step back 2 feet from the mirror gently between tweezers—tiny missing inner hairs take **3–6 months** to grow back!',
    takeaways: [
      'Mapping brow start, outer-iris arch peak, and outer-eye tail from the nostril wing produces balanced natural proportions.',
      'Hold skin gently taut and tweeze stray hairs one at a time along natural growth direction to minimize discomfort and ingrown hairs.'
    ],
    qs: [
      { q: 'Using the classic straight-pencil brow mapping guide aligned at the nostril side wing, where should the highest Arch Peak of a natural eyebrow sit?', opts: ['Directly above the inner corner tear duct', 'Along the diagonal line extending from nostril edge across the outer edge of the iris while looking straight ahead', 'Straight behind the ear', 'Level with bottom eyelashes'], ans: 1, exp: 'Aligning peak elevation near the lateral limbus opens the eye orbit harmoniously cleanly.' },
      { q: 'Why should stylists step back periodically from a zoomed magnifying mirror when tweezing eyebrow stray hairs?', opts: ['Saves eyebrow pencil', 'Zoomed close-ups warp global facial proportion perception—leading easily to progressive over-plucking and thin uneven brows', 'Blunts stainless tweezers', 'Stops eyelid blinking'], ans: 1, exp: 'Periodic full-face distance checks guard against micro-trimming overcorrection.' }
    ]
  },
  {
    w: 6,
    title: 'Nail Health Disorders & Medical Referral Boundaries',
    subs: ['Distinguishing Harmless White Nail Spots From Yellow Fungal Thickening', 'Recognizing Green Pseudomonal "Greenies" Under Lifted Gel/Acrylic!', 'Ethical Cosmetologist Rule: When to Say "See a Doctor, Not Paint Over!"'],
    sum: 'Recognizing nail plate bacterial "Greenies", yellow fungal infections, and bruises clearly—knowing strictly when to refuse polish and refer to doctors!',
    sec1: 'Cosmetologists care for **healthy intact nails**—never diagnose or paint over active disease! **Know Your Stop Signs Immediately:** **(1) Green Nail Syndrome ("Greenies"):** Dark emerald/olive smudge hiding under lifted old acrylic/gel nails caused by trapped damp *Pseudomonas* bacteria thriving in moist lifted air pockets! **Action:** Remove lifted fake nail cleanly, wash & dry open air, NEVER slap fresh polish/glue back on (`trapping water deepens green rot!` )! **(2) Thick Crumbling Yellow Nail (`Onychomycosis` fungus)** or **Red Swollen Pus (`Paronychia`):** **STOP SERVICE POLITELY**, keep tools isolated, and refer kindly to a licensed medical clinic/pharmacist!',
    tblHeaders: ['Nail Observation', 'Likely Cause', 'Ethical Salon Action'],
    tblRows: [
      ['Emerald Green Patch Under Old Acrylic', 'Pseudomonas bacteria thriving inside damp lifted pocket', 'Remove fake nail gently; clean & leave bare airy dry—ZERO new glue cover!'],
      ['Thick Yellow Chalky Crumbling Plate', 'Possible fungal nail infection (Onychomycosis)', 'Refuse polish service calmly; use zero reusable porous tools; refer medically!'],
      ['Red Hot Throbbing Swollen Sidewall', 'Bacterial Paronychia around damaged cuticle', 'Refer straight to pharmacy/clinic—NEVER lance or poke pus with salon nippers!']
    ],
    sec2: '**"If it is broken, bleeding, oozing pus, or discolored green/crumbling yellow — NEVER cover it with opaque nail polish!"** Painting over trapped nail infections traps dark wet moisture turning tiny problems severe!',
    takeaways: [
      'Cosmetologists must never apply nail polish or acrylic overlays atop lifted "Greenie" bacterial stains, swollen pus, or suspected fungal nails.',
      'Reassuringly refer any infectious, bleeding, or diseased skin/nail conditions promptly to licensed medical professionals.'
    ],
    qs: [
      { q: 'After soaking off a client’s old lifted acrylic nails, a nail technician spots a faint greenish-olive stain under one nail plate ("Greenie"). What is the ONLY safe salon response?', opts: ['Buff slightly and glue thick new red acrylic tightly over top quickly', 'Gently cleanse and expose the clean natural nail open to dry air cleanly with ZERO new polish or glue overlays until grown out', 'Soak toe file inside communal Barbicide bottle', 'Bleach finger in raw acid'], ans: 1, exp: 'Air exposure dries out moisture-dependent Pseudomonas bacteria while preventing trapped anaerobic aggravation.' },
      { q: 'When a client sits down with a visibly swollen, red, throbbing pus pocket right alongside a torn fingernail edge, what legal and ethical boundary MUST the cosmetologist uphold?', opts: ['Pop pus cleanly with manicure scissors and paint pink polish', 'Polite refusal of service around the infected digit and warm referral to a qualified doctor or clinic—never diagnosing or performing medical lancing', 'Hide under silk wrap', 'Share nipper directly on other clients'], ans: 1, exp: 'Scope-of-practice ethics restrict invasive infection treatment strictly to credentialed medical providers.' }
    ]
  },
  {
    w: 7,
    title: 'Custom Wig Construction Basics: Dome Caps, Track Sewing & Elastic Fit',
    subs: ['Measuring Clean Client Head Circumference & Ear-to-Ear Crown', 'Sewing Curved Weft Tracks Without Ugly Bulky "Puckered Speed-Bumps"', 'Installing Adjustable Elastic Bands for Glueless Secure Comfort!'],
    sum: 'Constructing comfortable glueless custom Nigerian wig caps cleanly—measuring accurate head curves and sewing flat track turns.',
    sec1: 'Wig making powers thousands of Nigerian campus & creative entrepreneur businesses! Accuracy starts with **Six Head Measurements** over smoothly braided cornrows: **(1) Circumference** (`~21.5"–22.5"`), **(2) Front-to-Nape**, **(3) Ear-to-Ear across top crown**, and **(4) Temple-to-Temple round back**! Pick a breathable ventilated mesh **Spandex Dome Cap** stretched gently over a properly sized canvas mannequin head (`pin exact client circumference size!` — stretching a small 21" canvas head stretches a tight wig too small for a 23" head!). Use the **"Fold-Over Track Method"** (`flipping weft seamlessly smooth without cutting loose shedding tracks!`) and attach a flat **2.5 cm wide inner Elastic Band ear-to-ear** so the wig stays secure **100% Glueless!**',
    tblHeaders: ['Wig Craft Detail', 'Pro Trick', 'Rookie Problem'],
    tblRows: [
      ['Canvas Head Block Size Match', 'Buy 22" / 23" block matching client exact circumference!', 'Making every wig on a tiny 20.5" mannequin -> painful tight migraine fits!'],
      ['Fold-Over Weft Turns', 'Pin and tack corner folds flat gently without snipping weft track unnecessarily', 'Slicing weft ends raw every row -> endless itchy loose shedding hairs!'],
      ['Glueless Elastic Strap', 'Sew wide plush elastic ear-to-ear inside back hairline', 'Drowning hairline skin daily in sticky toxic edge glue pulling edges bald!']
    ],
    sec2: '**"Glueless Elastic-Band Wigs save Nigerian hairlines!"** Teaching clients to take breathable glueless wigs cleanly OFF at bedtime protects natural hair growth tenfold!',
    takeaways: [
      'Matching canvas wig blocks strictly to measured client head circumference prevents painfully tight finished caps.',
      'Stitching fold-over weft turns without unnecessary cuts minimizes hair shedding, while wide internal elastic bands secure comfortable glueless wear.'
    ],
    qs: [
      { q: 'Why does constructing custom wigs by stretching a dome cap tightly over an undersized 20.5-inch mannequin head cause complaints when delivered to a client measuring 22.5 inches?', opts: ['Thread turns black', 'Tensioned spandex shrinks back tightly off the block, producing painfully tight edges that ride up behind ears and trigger tension headaches', 'Wefts grow extra weight', 'Glue burns ears'], ans: 1, exp: 'Matching block geometry strictly to client head measurements ensures comfortable ergonomic cap tension.' },
      { q: 'What simple internal wig construction addition secures a stylish closure wig firmly around the wearer’s head safely WITHOUT irritating forehead lace glue?', opts: ['Heavy steel bobby pins hammered in', 'An adjustable wide plush elastic strap stitched neatly inside ear-to-ear across the back interior', 'Double masking tape', 'Hot wax edge seal'], ans: 1, exp: 'Strategic occipital elastic anchoring holds perimeter tension stably without hairline adhesives.' }
    ]
  },
  {
    w: 8,
    title: 'Botanical Hair Infusions: Rosemary, Hibiscus (Zobo), Neem & Aloe',
    subs: ['Warm-Oil vs Cold-Infusion Extraction of Dried Botanicals (Zero Fresh Wet Herbs!)', 'Why Infusing Fresh Wet Leaves Directly Into Oil Breeds Dangerous Mold!', 'Soothing Itchy Dandruff Scalps Gently With Neem & Tea Tree'],
    sum: 'Creating aromatic Nigerian herbal hair oils cleanly using strictly bone-dry botanicals so infused bottles never grow slimy mold.',
    sec1: 'Nigerian botanical hair care booms globally (`Rosemary, Hibiscus/Zobo, Neem/Dogonyaro, Fenugreek`)—yet beginners make ONE dangerous kitchen chemistry blunder: dropping **fresh green wet leaves or raw garlic/onions straight into olive/coconut oil bottles!** Fresh plant cells burst full of invisible **water droplets**, sinking straight to the bottle bottom and growing nasty rancid slimy **Botulism/Mold sludge within 10 days**! **Safe Herbal Oil Rule:** Infuse strictly **100% BONE-DRY crisp dried petals/herbs (`dry rosemary sprigs, crisp Zobo calyces, dried neem powder`)** gently inside warm oil (`~55°C–65°C` double-boiler 2 hrs OR cool dark shelf 3 weeks), then strain impeccably through clean unbleached coffee filters or folded cheesecloth!',
    tblHeaders: ['Botanical Ingredient', 'Traditional Hair Benefit', 'Safe Preparation Rule'],
    tblRows: [
      ['Dried Rosemary Leaves', 'Gentle scalp micro-circulation fragrance boost', 'Must be crisp bone-dry snap-dry—ZERO fresh damp leaves in pure oil!'],
      ['Dried Zobo (Hibiscus) Petals', 'Antioxidant sheen & mild natural slip rinse', 'Steep boiled water tea as fresh 1-day wash-day Rinse (discard leftover tea after 48h!)'],
      ['Neem (`Dogonyaro`) / Peppermint', 'Calms flaky itchy scalp discomfort gently', 'Dilute strongly inside carrier oil (< 1% essential / mild infusion)—never burn eyes!']
    ],
    sec2: '**Water teas (`Hibiscus / Rice Water`) go into hair ONLY on Wash Day and pour extra straight down drain/fridge max 48 hrs**—never bottle fresh unpreserved plant tea for sale!',
    takeaways: [
      'Always use strictly bone-dry herbs rather than fresh water-filled leaves when making shelf-stable herbal hair oils to stop rancid mold.',
      'Water-based botanical hair teas (Zobo/rice rinses) spoil rapidly like fresh food and must be used fresh or refrigerated briefly without long storage.'
    ],
    qs: [
      { q: 'Why do botanical hair-oil makers strictly insist on infusing ONLY crisp bone-dry rosemary or hibiscus flowers into carrier oils—never freshly picked juicy wet garden leaves?', opts: ['Dry herbs weigh double', 'Fresh moist leaves release trapped cellular water droplets into the oil bottle, breeding dangerous slimy bacteria and mold quickly', 'Wet leaves dissolve glass jars', 'Dry herbs cost more'], ans: 1, exp: 'Eliminating bound intracellular plant water prevents aqueous microbial proliferation inside lipid infusions.' },
      { q: 'If a stylist brews fresh antioxidant Hibiscus (Zobo) or fermented Rice Water rinse for client scalp shine without commercial preservatives, how long can leftover brew sit safely unrefrigerated in a warm salon?', opts: ['12 months freely', 'Zero unrefrigerated shelf life—use fresh on wash day cleanly and discard unused water portions immediately (or chill briefly <= 24–48 hrs)', '6 months in sun', 'Forever if shaken'], ans: 1, exp: 'Nutrient-rich aqueous botanical extracts undergo rapid microbial spoilage at warm ambient temperatures.' }
    ]
  },
  {
    w: 9,
    title: 'Everyday Eye-Safe Makeup: Hygiene, Undertone Prep & Color Basics',
    subs: ['Warm Golden vs Neutral vs Cool Red/Blue Undertones Across Deep Skin', 'Matching Foundation Down Onto Jawline & Neck (`Never Grey Cast!`)', 'Color Correcting Dark Eye Circles Smoothly With Orange/Peach Tints'],
    sum: 'Matching rich Nigerian complexions cleanly without chalky grey masks using jawline swatching and warm peach-orange correctors.',
    sec1: 'Ever notice foundation looking ghostly grey or chalky pink in wedding photos? That happens when makeup ignores **Undertone (`cool vs golden warm vs rich olive/neutral`)** or shades sit lighter than the wearer’s chest! **Golden Foundation Match Rule:** Swipe **three clean thin stripes along the SIDE JAWLINE extending lightly down onto bare NECK** in natural daylight (`NEVER test on the back of your hand—hands tan way darker than faces/chests!`)—whichever stripe **melts completely invisible** wins! And before piling bright pale concealer straight over dark under-eye shadows (`which turns grey muddy!` ), tap a sheer whisper of **Peach or Deep Burnt-Orange Corrector** first to neutralize cool blue-purple shadows cleanly!',
    tblHeaders: ['Melanin Undertone', 'Vein / Jewelry / Warmth Clue', 'Flattering Match Fix'],
    tblRows: [
      ['Warm / Golden / Olive', 'Golden-yellow or olive glow; gold jewelry shines effortlessly', 'Choose golden/warm caramel shades (never pinky-red beige!)'],
      ['Cool / Rich Red-Mahogany', 'Deep berry-red richness under dark brown skin; crisp cool tones', 'Choose rich neutral-red/espresso undertones (avoid orange-yellow chalk!)'],
      ['Dark Under-Eye Neutralizing', 'Blue-grey purple shadows peeking under light concealer', 'Tap whisper-thin Orange/Peach corrector BEFORE skin-tone concealer!']
    ],
    sec2: '**NEVER swipe heavy foundation across someone’s clean hand to match a face!** Faces, necks, and chests vary by two whole shades from sun-exposed hands—match straight across the **side jaw & chest!**',
    takeaways: [
      'Swatch foundation shades directly across the jawline and neck under natural daylight rather than testing on darker hands.',
      'Neutralizing cool dark under-eye shadows with sheer peach or orange corrector prevents concealer from turning dull ashy grey.'
    ],
    qs: [
      { q: 'Why do professional Nigerian makeup artists test three candidate foundation shades along the side jawline extending onto the neck instead of the back of the hand?', opts: ['Hands hold too much makeup', 'Hands tan markedly darker and possess different undertones than the neck and chest, whereas jawline-to-neck matching creates seamless continuous skin tone', 'Jawlines wash off soap', 'Hands swell quickly'], ans: 1, exp: 'Direct neck-adjacent blending prevents disconnected floating face-mask tone mismatches.' },
      { q: 'What happens when light concealer is applied directly over deep bluish-dark under-eye circles without first tapping on a whisper of Peach/Orange corrector?', opts: ['Turns bright lime green', 'Blue shadows mixing directly beneath yellow/pale beige pigment create a dull muddy grey/ashy cast', 'Erases eyelashes', 'Wipes off primer'], ans: 1, exp: 'Complementary orange hues cancel blue-violet optical scattering cleanly before skin-matched coverage.' }
    ]
  },
  {
    w: 10,
    title: 'Salon Inventory Math: Pricing Services, Product Markup & Tipping Ethics',
    subs: ['Calculating True Per-Head Cost of Shampoo, Foils, Power & Labour', 'Preventing Underpricing ("Busy All Saturday, Zero Savings Monday!")', 'Fair Transparent Price Menus Displayed Clearly Before Chair Service'],
    sum: 'Calculating honest per-client product consumption and transparent wall price lists building trustworthy profitable salons.',
    sec1: 'Busy Saturday braids feel thrilling—until Tuesday arrives and rent plus generator fuel leave **zero Naira profit!** Break services cleanly into **Four Honest Cost Buckets**: **(1) Direct Per-Client Consumables** (`2 sachets/pumps shampoo, edge gel, cotton pads, disposable neck strip, Sanitizer = ₦X`); **(2) Power & Overhead** (`generator/solar inverter fuel + shop water/rent split per chair hour!`); **(3) Direct Stylist Skill Time** (`3 hours tight feed-in braiding cannot sell at ₦1,500 without exploiting yourself!`); and **(4) Clean Business Savings Margin (`15%–25%`)**! ALWAYS post a **Clear Transparent Service Price Menu** at reception—surprise inflated bills at wash-out kill repeat trust instantly!',
    tblHeaders: ['Salon Business Standard', 'Why Vital', 'Common Mistake'],
    tblRows: [
      ['Clear Visible Price Menu', 'Clients know base wash, trim & braid cost BEFORE sitting', 'Whispering arbitrary random doubled prices depending on client’s handbag!'],
      ['Consumable Backbar Budget', 'Price shampoo, Barbados/gel, foils & caps per appointment', 'Using full jar of costly ₦12,000 imported cream on low ₦3,000 blowout!'],
      ['Power & Chair-Hour Math', 'Value 3-hour intricate braiding fairly per hour worked', 'Charging flat tiny fees that net below minimum hourly upkeep!']
    ],
    sec2: '**Always agree total final add-on prices politely UPFRONT** (`e.g., "Adding deep steam conditioning plus waist-length extensions adjusts total cleanly to ₦X — shall we proceed?"`) before touching the hair!',
    takeaways: [
      'Pricing services sustainably requires calculating per-client consumables, hourly power/rent overheads, stylist labour time, and savings margins.',
      'Visible upfront price menus and clear pre-service quotes for add-on treatments eliminate awkward billing surprises.'
    ],
    qs: [
      { q: 'What common business error traps busy starter hair salons into finishing exhausting 12-hour Saturdays with almost zero real cash savings left?', opts: ['Having mirrors on walls', 'Pricing braids and blowouts arbitrarily low without counting exact backbar product usage, generator/solar power per hour, rent overhead, and fair hourly labour time', 'Using disposable neck strips', 'Posting printed price menus'], ans: 1, exp: 'Hidden consumable and utility burn silently consume uncosted flat-rate service fees.' },
      { q: 'When a client requests extra waist-length feed-in extensions or a steam hydration treatment mid-service, what polite practice keeps client trust 100% intact?', opts: ['Say nothing and charge double angrily at exit', 'Clearly confirm the exact updated add-on price politely BEFORE applying the extra materials or extra braiding hours', 'Wait until client walks outside', 'Skip wash completely'], ans: 1, exp: 'Transparent pre-authorization prevents surprise billing disputes completely.' }
    ]
  },
  {
    w: 11,
    title: 'Supervised JSS 2 Studio Lab: Porosity Diagnosis, Silk-Press / LOC & Makeup',
    subs: ['Diagnosing Volunteer Model Hair Porosity & Facial Skin Type Cleanly', 'Executing Either Safe Thermal Comb-Chase Silk Press OR Glueless Dome Wig Track Drill', 'Auditing Full Tool Sanitization Before & After Session'],
    sum: 'Synthesizing JSS 2 consultation, porosity/skin diagnostics, hygienic tool turnover, and safe execution in one practical studio audit.',
    sec1: 'Step onto the JSS 2 Practical Floor like an emerging certified cosmetologist! Pair cleanly with a partner model: **(1) Wash-Prep Hygiene:** Drape cleanly with a **fresh sanitary neck strip**, wash hair using **cushion fingertip pads only**, and perform the **Water-Mist Porosity Check** alongside **5-Type Facial Skin Observation**! **(2) Core Service Track:** Demonstrate either a **Controlled Heat-Protected Single-Pass Comb-Chase Press (`checked bone-dry, <= 185°C!`)** OR **Sew & Fit Clean Fold-Over Wefts onto a Glueless Elastic Cap** + **Jawline Foundation & Brow Mapping Check**! **(3) Breakdown Reset:** Scrub combs soapy clean -> **10-min Barbicide soak** -> wipe station spotless!',
    tblHeaders: ['Lab Evaluation Gate', 'Required Standard', 'Automatic Penalty'],
    tblRows: [
      ['Pre-Service Safety', 'Clean disposable neck strip + consultation allergy/heat history check', 'Bare reusable cape touching neck OR skipping consultation!'],
      ['Execution Skill', 'Bone-dry heat protectant press (zero sizzling!) OR clean flat fold-over wefts', 'Clamp sizzling wet hair OR scratch scalp hard with nails!'],
      ['Post-Service Disinfection', 'Soapy wash BEFORE Barbicide soak + trash disposable wands/strips cleanly', 'Dropping dirty gel-coated combs straight into Barbicide!']
    ],
    sec2: 'Assessors watch your **transition sanitation cleanup** closely—how you strip, scrub, and disinfect tools AFTER your model stands up carries equal points to the hairstyle itself!',
    takeaways: [
      'True salon readiness integrates accurate hair/skin diagnosis, safe execution, and complete post-client disinfection cycles.',
      'Pre-service consultations and sanitary neck-strip draping demonstrate disciplined hospitality from minute one.'
    ],
    qs: [
      { q: 'During a practical JSS 2 salon evaluation, which critical step performed AFTER the client stands up proves thorough professional infection control?', opts: ['Tossing combs straight unwashed into blue disinfectant', 'Disposing single-use strips/wands into covered bins, washing combs/clippers cleanly with warm soapy brush FIRST, then soaking full contact time in fresh disinfectant', 'Hiding dirty towels under sinks', 'Spraying air freshener over dirty brushes'], ans: 1, exp: 'Soil removal prior to chemical dwell time completes the full hygienic turnover loop reliably.' },
      { q: 'Which mistake during the heat-styling practical demonstration triggers an immediate safety intervention by the assessor?', opts: ['Testing hair bone-dry and using heat protectant spray', 'Clamping a high-heat flat iron straight onto visibly damp hair producing sizzling steam', 'Drape-folding neck strip neatly', 'Mapping brow landmarks from nostril wing'], ans: 1, exp: 'Applying high-temperature plates to wet hair threatens immediate severe cortical Bubble-Hair trauma.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 2 Beauty & Cosmetology Term 2 Synthesis',
    subs: ['Reviewing Porosity Tests, Safe Heat Limits, Barber Hygiene & Skin Types', 'Consolidating Nail Referrals, Glueless Wigs, Dry-Herb Oils & Salon Math', 'Previewing JSS 3 Relaxer Chemistry, Hair Colour & Bridal Melanin Makeup!'],
    sum: 'Consolidating JSS 2 intermediate hair, skin, barbering, and nail diagnostics ahead of JSS 3 chemical services and bridal makeup.',
    sec1: 'What huge technical strides you achieved across JSS 2! You diagnose **Low vs High Porosity** cleanly, guard coils with **100% dry Comb-Chase Heat limits**, protect barbershop necks via **0.2 mm safe blade margins & dual-clipper rotation**, blend custom **Kaolin/Honey Multi-Masks**, spot nail **Greenies & medical referrals**, build **Glueless Elastic-Band Wigs**, infuse safe **Bone-Dry Herbal Oils**, match **Jawline Foundations**, and calculate **Backbar Salon Costs**! Next year in **JSS 3 BECE**, we unlock **Chemical Relaxer & Scalp-Basing Chemistry, Hair Colouring Patch Tests, Lace-Frontal Melting & Bridal Sweat-Proof Makeup!**',
    tblHeaders: ['JSS 2 Mastery Pillar', 'Verified Competence', 'JSS 3 Horizon'],
    tblRows: [
      ['Hair & Barber Science', 'Porosity mist test, bubble-hair prevention, PFB grain clipping', 'Hydroxide Relaxer pH chemistry & Hair Colour Patch Tests!'],
      ['Skin, Nails & Formulations', 'Multi-masking, Nail medical stop signs, Bone-dry herbal infusions', 'Black Soap pH safety & Safe Eyelash Adhesive Ventilation!'],
      ['Wigs, Makeup & Business', 'Glueless elastic dome caps, Jawline swatching, Transparent menus', 'Bridal Sweat-Proof Prep, Lace Plucking & BECE Sprint!']
    ],
    sec2: 'Keep reviewing **medical vs cosmetic nail boundaries and dry-herb oil rules** cleanly—both carry heavy exam marks in JSS 3 BECE and SS 1!',
    takeaways: [
      'JSS 2 integrates diagnostic hair porosity, thermal safety, barbershop infection control, facial skin typing, and glueless wig craft.',
      'Knowing strict safety boundaries (zero wet-hair ironing, zero painting over green/infected nails, bone-dry oil infusions) builds unshakeable client trust.'
    ],
    qs: [
      { q: 'Which pair combines two essential JSS 2 Beauty & Cosmetology safety boundaries accurately?', opts: ['Clamping wet sizzling hair + adding fresh wet spinach straight into oil bottles', 'Wait until hair is 100% bone-dry with protectant before flat-ironing + infuse ONLY crisp bone-dry herbs into pure carrier oils', 'Paint thickly over green lifted nails + over-gap clippers violently past guards', 'Test foundation only on dark knuckles'], ans: 1, exp: 'Thermal moisture clearance and anhydrous botanical preparation prevent structural hair damage and microbial oil spoilage cleanly.' },
      { q: 'Previewing JSS 3 Cosmetology, why does mastering skin sensitivity checks and scalp abrasion prevention in JSS 1–2 directly save lives/scalps next year?', opts: ['Eliminates towels', 'JSS 3 introduces strong alkaline Chemical Relaxers (pH 12–13) and oxidative Hair Dyes requiring flawless scalp integrity checks, protective basing, and 48-hour patch tests', 'Replaces combs', 'Uses only cold water'], ans: 1, exp: 'High-pH chemical wave/straightening and oxidative tinting demand intact epidermal barriers and disciplined allergy screening.' }
    ]
  }
];

const JSS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Chemical Hair Relaxers: Lye vs No-Lye Chemistry & Scalp Basing',
    subs: ['Sodium Hydroxide ("Lye", pH ~13) vs Calcium/Guanidine ("No-Lye", pH ~12.5)', 'Why Protective Petroleum Basing MUST Coat Ears, Hairline & Scalp!', 'Neutralizing Shampoo Colour-Cue & Strand Elasticity Checks ("Never Overlap!")'],
    sum: 'Understanding high-alkali hair relaxer chemistry, mandatory protective scalp basing, and preventing chemical scalp burns and over-processed breakage.',
    sec1: 'Chemical hair relaxers hold blazingly caustic **`pH 12–13.5`** alkalinity breaking hair’s structural **Disulfide Bonds (`S-S`)** permanently straight! Master **Two Major Relaxer Classes**: **(1) Lye (`Sodium Hydroxide`)** works fast with cleaner rinsability (`slightly hotter scalp sting if unbased!`), whereas **(2) No-Lye (`Calcium/Guanidine Hydroxide`)** feels milder on scalp yet deposits gritty **calcium mineral buildup** unless washed with **Chelating Shampoo**! **FOUR UNBREAKABLE RELAXER LAWS:** **(1) NEVER relax within 48 hrs of tight braiding, scratching, or wet shampooing!** **(2) Coat hairline, ears, neck & scalp cleanly in Petroleum Basing Cream first!** **(3) Apply ONLY to NEW UNRELAXED REGROWTH (`never overlap previously relaxed ends—they snap off smooth mushy!` )**; and **(4) Wash out cleanly with **Color-Indicator Neutralizing Shampoo** until suds rinse 100% white (`no pink foam!`) confirming hair pH dropped safely back down near **`pH 5.0`!**',
    tblHeaders: ['Relaxer Safety Step', 'Chemical Purpose', 'Disaster If Ignored'],
    tblRows: [
      ['No-Scratch / 48-Hr Rule', 'Skin oil mantle shields scalp against caustic pH 13 burn', 'Raw washed or scratched scalp suffers deep oozing chemical burns!'],
      ['New-Growth-Only Touch-Up', 'Protects fragile previously straightened mid-shafts/ends', 'Overlapping double-breaks disulfide bonds -> hair melts off in sink!'],
      ['Pink -> White Neutralizer', 'Phenolphthalein indicator stays PINK while high pH remains!', 'Un-neutralized hidden alkali keeps eating hair gently for days afterward!']
    ],
    sec2: '**Watch that magic Pink-to-White Neutralizing Foam test!** As long as neutralizing shampoo lathers **PINK**, dangerous caustic relaxer remains hiding inside hair—keep rinsing and lathering gently until foam turns **100% pure crisp WHITE!**',
    diagram: 'beauty-salon-sterilization',
    takeaways: [
      'Always base scalps, hairlines, and ears thoroughly and apply relaxer retouches strictly to new unrelaxed regrowth without overlapping.',
      'Color-indicator neutralizing shampoo must be lathered repeatedly until suds turn completely white, verifying safe pH restoration.'
    ],
    qs: [
      { q: 'During a chemical hair relaxer retouch, why MUST a cosmetologist strictly apply relaxer cream ONLY onto the new wavy scalp regrowth—carefully avoiding previously relaxed ends?', opts: ['Saves 10 grams cream', 'Overlapping strong caustic hydroxide onto already straightened ends destroys remaining disulfide keratin bonds, causing severe gummy mid-shaft breakage', 'Turns hair blue', 'Speeds up drying'], ans: 1, exp: 'Cumulative alkaline disulfide cleavage strips structural cortex integrity permanently.' },
      { q: 'When washing out a chemical relaxer using a Color-Indicator Neutralizing Shampoo, what does pink-tinted foam on the second lather immediately warn the stylist?', opts: ['Client shampooed with strawberry juice', 'Dangerous high-alkaline relaxer residue remains trapped inside hair cuticles—keep washing cleanly until shampoo suds turn completely pure WHITE', 'Hair is already pH 4.5', 'Water is too cold'], ans: 1, exp: 'Alkaline-sensitive pH dye indicators signal incomplete acid neutralization immediately.' }
    ]
  },
  {
    w: 2,
    title: 'Hair Colouring Fundamentals & Mandatory 48-Hour Allergy Patch Tests',
    subs: ['Temporary vs Semi-Permanent vs Permanent Oxidative Dye Chemistry', 'How Hydrogen Peroxide Developer Volumes (10, 20, 30 Vol) Lift Pigment', 'Why Skipping a 48-Hour PPD Patch Test Risks Life-Threatening Anaphylaxis!'],
    sum: 'Understanding hair dye classes cleanly and executing non-negotiable 48-hour PPD Predisposition Skin Patch Tests safely.',
    sec1: 'Before touching any bottle of permanent black or golden box dye, learn the **Deadly Dye Trap**: permanent dark dyes rely heavily on **PPD (`p-phenylenediamine`)**—a chemical capable of triggering explosive **swollen eyes, blistering scalps, and suffocating allergic anaphylaxis** EVEN on clients who dyed their hair safely 10 times before (`allergies develop suddenly over years!`)! **UNBREAKABLE SALON LAW:** Dab a tiny coin-sized drop of mixed dye gently behind the **ear or inner elbow bend (`cleaned mildly`) 24–48 HOURS BEFORE EVERY PERMANENT COLOUR SERVICE**! Check **Developer Volumes** too: **`10 Vol` (`3%`)** gently deposits tone; **`20 Vol` (`6%`)** lifts 1–2 levels covering stubborn grey cleanly; **`30–40 Vol`** lifts fiercely—**NEVER touch strong 40 Vol straight onto bare scalp!**',
    tblHeaders: ['Colour / Developer Type', 'Action on Hair Shaft', 'Critical Guardrail'],
    tblRows: [
      ['Semi-Permanent Rinse', 'Coats exterior cuticle gently; zero ammonia/peroxide; washes out 6–12 washes', 'Safe friendly tone-refresh EVEN shortly after relaxing!'],
      ['Permanent Dye (`Oxidative`)', 'Ammonia swells cuticle -> Peroxide bleaches melanin -> PPD forms trapped colour inside cortex!', 'MANDATORY 48-hour Patch Test behind ear! NEVER mix box black dye right over fresh relaxer!'],
      ['Henna / Metallic Box Salt Dyes', 'Coats hair in stubborn metallic salts', 'NEVER apply peroxide bleach over mystery metallic henna—reacts smoking boiling hot!']
    ],
    sec2: '**"NEVER relax AND permanently oxidative-dye hair on the exact same day!"** Wait minimum **10–14 days** (`with protein/moisture recovery`) between strong chemical relaxers and oxidative ammonia dyes!',
    takeaways: [
      'A 48-hour predisposition skin patch test before permanent oxidative hair colouring prevents severe delayed allergic reactions.',
      'Never perform high-alkali chemical relaxing and permanent peroxide hair colouring on the same day.'
    ],
    qs: [
      { q: 'Why do licensed salons require an unwashed 24–48 hour skin Patch Test behind the ear BEFORE permanent oxidative black/blonde hair colouring—even for repeat clients?', opts: ['Tests colour brightness', 'Sensitivity to PPD dye chemicals can develop suddenly at any point in life, risking severe facial swelling or life-threatening allergic shock if skipped', 'Softens ear skin', 'Removes grey strands'], ans: 1, exp: 'Delayed Type-IV allergic sensitization may arise cumulatively regardless of past uneventful dye exposures.' },
      { q: 'What dangerous chemical reaction occurs if an impatient stylist puts a chemical hydroxide relaxer AND a high-volume peroxide permanent dye onto hair during the same salon visit?', opts: ['Hair grows twice thickness', 'Compounded disulfide bond destruction plus cuticle swelling severely melts hair elastic strength, resulting in immediate shedding breakage and scalp burns', 'Colour locks forever smoothly', 'Turns hair snow white'], ans: 1, exp: 'Back-to-back extreme oxidative and alkaline assaults overwhelm cortical protein stability completely.' }
    ]
  },
  {
    w: 3,
    title: 'Eyelash Extension & Nail Acrylic Fume Ventilation Safety',
    subs: ['Cyanoacrylate Lash Adhesive Humidity Sensitivity & Eye Irritation', 'Understanding Methyl Methacrylate (`Banned MMA!`) vs Safe EMA Acrylic Liquid', 'Cross-Ventilation Extraction Fans & Mask Discipline'],
    sum: 'Protecting eyes and lungs safely from harsh lash/acrylic fumes—plus spotting illegally cheap banned MMA dental monomer.',
    sec1: 'Sit inside an unventilated cramped nail/lash booth and feel eyes water and headaches throb? Beware **Toxic Monomer Vapour**! Nail technicians MUST distinguish two clear liquids cleanly: **(1) Legal Safe EMA (`Ethyl Methacrylate`)** cures clean flexible acrylic nails cleanly soaking off smoothly in acetone; **(2) Illegal Ultra-Cheap Banned MMA (`Methyl Methacrylate` — smells bitingly sharp fruity-chemical like dead fish/plastic!)** bonds rock-solid like cement onto nails (`tearing real nail plates straight off beds if bumped!` ), numbs fingers, and harms lungs! Always run **cross-breeze fresh window extraction fans**, cap monomer jars strictly tight between dips, and wear **gloves + N95/carbon dust masks** when filing fine acrylic dust!',
    tblHeaders: ['Chemical Safety Standard', 'Safe Salons Use', 'Toxic Hazard To Reject'],
    tblRows: [
      ['Acrylic Liquid Monomer', 'Odour-controlled pure EMA (Ethyl Methacrylate)', 'Ultra-cheap smelly banned MMA (`rips natural nail off bed & numbs nerve tips!`)'],
      ['Eyelash Extension Glue', 'Low-fume cosmetic Cyanoacrylate applied strictly 1 mm ABOVE eyelid skin!', 'Cheap hair-weave rubber latex glue slapped straight onto delicate eyelid pores!'],
      ['Air & Dust Control', 'Keep monomer dishes small/capped + wear dust masks when filing', 'Filing heavy clouds of fine acrylic powder in shut unventilated cubicles!']
    ],
    sec2: '**NEVER let cheap rubber-latex hair-bonding glue touch someone’s eyelids for strip or cluster lashes!** Use ONLY genuine eye-safe **cosmetic eyelash adhesives**, keeping individual lashes **0.5–1.0 mm clear off bare eyelid pores**!',
    takeaways: [
      'Use only safe cosmetic-grade EMA nail monomers rather than banned rock-hard MMA liquid that permanently damages natural nail beds.',
      'Enforce active workstation ventilation, tight-capped monomer bowls, and dust masks during acrylic filing and lash gluing.'
    ],
    qs: [
      { q: 'Why is ultra-cheap banned MMA (Methyl Methacrylate) acrylic nail liquid strictly dangerous compared to legal cosmetic EMA (Ethyl Methacrylate) monomer?', opts: ['Dries too softly', 'MMA cures excessively rock-hard gripping natural nails so severely that bumping a tip often rips the entire natural nail plate clean off the bleeding bed alongside severe fume allergies', 'Smells like pure water', 'Dissolves instantly in soap'], ans: 1, exp: 'Extreme polymer rigidity and high monomer toxicity pose severe traumatic avulsion and sensitization risks.' },
      { q: 'What severe eye injury occurs when uncertified operators attach temporary lash clusters onto bare eyelids using cheap rubber hair-weaving bonding glue instead of proper eye-safe lash adhesive?', opts: ['Lashes turn silvery grey', 'Harsh latex/ammonia solvents burn corneal and eyelid membranes violently, gluing lashes clumps shut and risking permanent follicle loss', 'Grows eyelashes double fast', 'Clears blurry vision'], ans: 1, exp: 'Non-ophthalmic hair adhesives release volatile irritants toxic to delicate ocular tissues.' }
    ]
  },
  {
    w: 4,
    title: 'Nigerian Bridal Makeup Prep: Sweat-Proofing & Flash Photography Readiness',
    subs: ['Layering Oil-Control Matte Primers Under High Humidity ("Lagos Heat Lock!")', 'Preventing Ghostly White Camera "Flashback" From Heavy Silica/SPF Powders', 'Choosing Waterproof Transfer-Resistant Setting Sprays & Lip Stains'],
    sum: 'Engineering glamorous 12-hour sweat-proof Nigerian bridal makeup that photographs luminous cleanly under heavy camera flash without ghostly white dust.',
    sec1: 'Nigerian weddings run **12 joyful dancing hours under blazing spotlights and 34°C outdoor receptions**! Keep bridal skin glowing—never melting greasy or flashing ghostly white! **4-Step Bridal Lock Workflow:** **(1) Skin Prep:** Light gel oil-control hydration + clean **Mattifying Silicone-Grip Primer ONLY down shiny T-zone**; **(2) Flashback Check!!** Avoid heavy pure **Zinc Oxide / Titanium Dioxide sunscreens OR bright white HD pure Silica finishing powders** on evening wedding shoots—heavy bright flash cameras reflect pure silica bright snow-white across under-eyes! Pick **sheer yellow/banana or warm bronze-tinted finely milled setting powders** instead; **(3) Cream-Before-Powder Layering** (`cream blush -> lock gently with matching powder blush!`); and **(4) Polymer Setting Spray Mist** locking all layers into one unified waterproof film!',
    tblHeaders: ['Bridal Endurance Layer', 'Pro Selection', 'Photo / Sweat Failure'],
    tblRows: [
      ['T-Zone Prep', 'Water-light gel lotion + pore-blurring matte primer on nose/forehead', 'Slapping heavy oily Shea/Vaseline under wedding foundation -> melts off in 45 mins!'],
      ['Under-Eye Setting Powder', 'Warm golden-banana or translucent warm-brown tinted loose powder', 'Pure bright white chalk HD Silica powder -> shocking white ghost raccoon flash photo!'],
      ['Finish Lock', 'Micro-fine polymer setting spray lightly pressed in with dry clean sponge', 'Skipping spray leaves liquid blush transferring straight onto white Agbada collars!']
    ],
    sec2: '**FLASH-TEST EVERY BRIDE BEFORE SHE STEPS OUT!** Snap ONE quick **phone rear-camera photo WITH FLASH ON** inside a dim room right after setting powder—catches ghostly under-eye flashback cleanly in 3 seconds!',
    takeaways: [
      'Avoid thick chalky white silica finishing powders on deep complexions to prevent stark ghostly white flashback under camera flashes.',
      'Layering matte T-zone primers, cream-under-powder pigments, warm tinted powders, and polymer setting sprays delivers 12-hour sweat resistance.'
    ],
    qs: [
      { q: 'Why do bright white "HD Pure Silica" setting powders frequently create shockingly pale ghostly patches under a bride’s eyes in Nigerian wedding flash photography?', opts: ['Camera lens broke', 'High-density micro-silica crystals reflect harsh white camera flash energy intensely back into the lens—especially stark against rich melanin skin', 'Powder freezes sweat', 'Flash erases eyelashes'], ans: 1, exp: 'Retro-reflective unpigmented silica particles scatter intense strobe light unevenly across deep skin tones.' },
      { q: 'What quick 5-second quality check should a Nigerian bridal makeup artist perform right after setting under-eye powders before letting a bride leave the chair?', opts: ['Splash cold water on cheeks', 'Snap one quick dim-room test photo using rear camera FLASH ON to inspect cleanly for hidden white flashback or unblended seams', 'Scrape powder off with fingers', 'Spray hair oil over brows'], ans: 1, exp: 'Pre-departure strobe testing verifies true optical colour uniformity prior to professional event photography.' }
    ]
  },
  {
    w: 5,
    title: 'Authentic Nigerian Black Soap (`Alata Samina`) Customization Safely',
    subs: ['How Traditional Plantain-Skin Ash & Cocoa-Pod Lye Form Authentic Black Soap', 'Why Raw Alkaline Black Soap Stings Dry Faces (`pH 9–10`) Without Cushioning!', 'Safely Blending Soothing Honey, Camwood (`Osun`), Turmeric & Glycerin Gently'],
    sum: 'Respecting West Africa’s iconic natural Black Soap (`Dudu-Osun / Alata Samina`) while buffering harsh natural alkalinity safely for tender skin.',
    sec1: 'West Africa’s traditional **`Ose Dudu / Alata Samina`** boasts centuries of real natural craftsmanship: **roasted dried Plantain Skins & Cocoa Pods** yield genuine natural Potassium Hydroxide (`potash ash`), saponified cleanly alongside **Palm Kernel Oil (`Adi`) and Unrefined Shea Butter**! Yet raw artisanal Black Soap naturally measures strongly alkaline **`pH 9.5–10.5`**! Using raw stinging block soap scrubbed hard daily onto dry faces strips skin tight! Safe **Cosmetic Customization Rule:** grate clean pure raw Black Soap shavings, gently soften inside double boiler with **15%–25% Soothing Humectants (`Raw Honey, Vegetable Glycerin, Rosewater`) + tiny calming pinch of Camwood (`Osun`) or Turmeric**, leaving silky soft balanced body bars—AND **NEVER boil strong synthetic Hydroquinone or steroids straight into herbal soaps!**',
    tblHeaders: ['Black Soap Ingredient', 'Authentic Benefit', 'Formulation Caution'],
    tblRows: [
      ['Roasted Cocoa-Pod / Plantain Ash', 'Natural mineral potash base saponifying soothing oils', 'Naturally high pH ~10—rinse off quickly; follow immediately with hydrating lotion!'],
      ['Honey + Vegetable Glycerin', 'Draws gentle moisture & cushions alkaline sting smoothly', 'Keep total water/honey ratio low enough or add safe preservative so jars don’t mold!'],
      ['Camwood (`Osun`) & Turmeric', 'Gentle antioxidant golden glow & traditional skin soothe', 'Excess raw turmeric powder stains white bath towels bright neon yellow!']
    ],
    sec2: '**Warn clients cleanly against leaving raw alkaline Black Soap sitting 20 minutes dry as a "face mask"!** Leaving pH 10 soap baking dry on cheeks burns sensitive moisture barriers raw!',
    takeaways: [
      'Traditional Nigerian Black Soap derives natural alkalinity (pH 9–10) from roasted plantain-skin and cocoa-pod potash ash.',
      'Buffering grated black soap gently with glycerin or honey—and rinsing promptly rather than leaving it on like a long mask—protects skin barriers.'
    ],
    qs: [
      { q: 'Why do experienced Nigerian skincare formulators warn clients NOT to rub thick raw Black Soap (`Ose Dudu`) onto bare cheeks and leave it sitting dry for 20 minutes like a clay mask?', opts: ['Black soap shrinks nose pores overnight', 'True saponified potash-ash soap carries high alkalinity (pH ~9.5–10.5) that strips protective lipids and triggers stinging dryness if left prolonged without rinsing', 'Honey turns poisonous', 'Soap melts eyebrows'], ans: 1, exp: 'Prolonged elevated pH contact disrupts natural acidic skin barrier homeostasis cleanly.' },
      { q: 'In traditional West African soap craft, what natural botanical agricultural by-products are roasted to generate the potassium alkali ("potash") needed to saponify palm kernel and shea oils?', opts: ['Synthetic plastic bottles', 'Dried Plantain peelings and Cocoa pod husks', 'Crushed concrete blocks', 'Used car batteries'], ans: 1, exp: 'Calcined potassium carbonate from plantain and cocoa wastes historically provides natural saponification alkali.' }
    ]
  },
  {
    w: 6,
    title: 'Lace Frontal Wig Customization: Plucking, Bleaching Knots & Safe Melting',
    subs: ['Bleaching Tiny Dark Lace Knots Safely With 20 Vol (Zero Over-Bleached Orange!)', 'Graduated Realistic Tweezing Without Bald Holes', 'Glueless Lace Melts vs Safe Waterproof Wig Adhesives (`Remove Safely With Oil!`)'],
    sum: 'Customizing natural-looking hairlines cleanly on HD/Swiss lace frontals without shredding delicate tulle or ruining natural edges with harsh removal.',
    sec1: 'Spot a stiff blocky *"wig helmet"* from 20 metres away vs a dreamy invisible hairline melting straight from scalp! Master **3 Gentle Lace Customization Steps**: **(1) Bleaching Knots Cleanly:** Mix thick paste (`Bleach Powder + 20 Vol Developer`, `NEVER runny water-thin mix that leaks through holes bleaching wig roots bright brassy orange!` ), lightly dab ONLY across undersides of dark knots, watch sharply **`15–20 mins MAX`**, rinse upside-down cleanly, and wash instantly with **Purple Toning Shampoo** (`cancels yellow brassiness!` ); **(2) Realistic Plucking:** Gently tweeze small gaps behind front line **leaving thin fine spacing**—never pull all hairs from one spot creating bald holes!; and **(3) Safe Removal:** **NEVER rip glued lace dry off skin (`pulls eyebrows & forehead edges out!`)**—soak edge glue softly 5 minutes with **Oil/Alcohol Adhesive Remover** until lace glides loose!',
    tblHeaders: ['Lace Customization Step', 'Pro Precision', 'Classic Disaster'],
    tblRows: [
      ['Knot Bleaching Mix', 'Thick toothpaste-consistency mix + 20 Vol + Purple Shampoo wash', 'Runny thin 40 Vol soup leaking through mesh -> glowing orange hair roots!'],
      ['Natural Plucking', 'Work damp gently behind very first 5 mm edge -> move randomly across width', 'Tweezing hard repeatedly in one dry spot -> gaping hole ripped straight in lace!'],
      ['Adhesive Removal', 'Saturate gently with oil/remover until lace lifts effortless zero pull!', 'Ripping dry glued lace fast -> permanent bleeding eyebrow & temple bald patches!']
    ],
    sec2: '**"NEVER mix runny watery bleach onto lace knots!"** If bleach feels runny like milk, add a tiny scoop more powder until thick like **frosting** so it kisses ONLY the underside knots without bleeding onto hair shafts!',
    takeaways: [
      'Thick-consistency 20-Vol bleach paste kissed lightly onto lace undersides avoids runny seepage that turns wig roots brassy orange.',
      'Always dissolve lace adhesives thoroughly with oil or specialized adhesive removers rather than dry-ripping wigs off sensitive edge hairs.'
    ],
    qs: [
      { q: 'Why MUST hair-bleach paste used to lighten dark knots on the underside of a lace wig frontal be mixed to a thick non-drip consistency rather than watery fluid?', opts: ['Watery bleach fades blue', 'Runny bleach seeps straight down through fine mesh holes onto hair shafts, turning entire front wig hair roots irreversibly brassy orange and brittle', 'Thick paste doubles hair length', 'Saves towel washing'], ans: 1, exp: 'Controlled viscosity limits oxidative melanin lift strictly to tiny underside anchor knots.' },
      { q: 'What serious hair-loss mistake happens when impatient wearers pull glued lace-front wigs straight off their foreheads dry without soaking with proper oil or adhesive remover first?', opts: ['Lace grows longer', 'Dry waterproof polymer glue yanks precious natural frontal hairlines cleanly out by the root, worsening Traction Alopecia rapidly', 'Glue melts into water', 'Scalp turns smooth'], ans: 1, exp: 'Solvent or lipid softening breaks adhesive bonds smoothly without mechanical epilation of fragile baby edges.' }
    ]
  },
  {
    w: 7,
    title: 'Barbering Craft: Precision Fades, Beard Line-Ups & Clean Tool Disposal',
    subs: ['Graduating Seamless Taper Fades (#0 -> #0.5 -> #1 -> #1.5 Lever Blend)', 'Single-Use Straight-Razor Blade Loading & Rigid Sharps Box Disposal!', 'Soothing After-Shave Witch Hazel Mist Without Harsh Alcohol Burn'],
    sum: 'Blending smooth barbershop taper fades cleanly alongside strict one-client-one-razor disposal into puncture-proof Sharps containers.',
    sec1: 'Look at the difference between a messy choppy hairline cut and a smooth **Lagos Gradient Taper Fade**: master the **Clipper Taper Lever** (`closed = crisp tight 0.5 mm -> open = smooth 1.5 mm blend!`), flickering gently upward off curved skull contours (`"C-scoop wrist motion"` — never digging sharp inward straight ledges up the side head!)! Even more critical than crisp fades: **ZERO REUSED RAZOR BLADES!!** Snap a fresh half double-edge stainless blade into your straight razor holder **right in front of the client** -> shave cleanly -> eject used bloody/skin blade straight into a locked **Rigid Puncture-Proof Yellow/Red SHARPS CONTAINER** (`NEVER toss loose razor blades inside soft plastic trash bags where cleaners’ fingers slice open!`)!',
    tblHeaders: ['Barber Standard', 'Technique / Safety Rule', 'Why Non-Negotiable'],
    tblRows: [
      ['Seamless Fade Blend', 'Flick wrist outward in gentle "C-Scoop" using open/half/closed taper lever', 'Eliminates harsh uneven shelf lines ringing around temples!'],
      ['Razor Blade Hygiene', 'Unwrap brand-new sealed half-blade BEFORE client; dispose immediately after!', 'Used blades transmit deadly Hepatitis B/C & HIV invisibly through tiny micro-nicks!'],
      ['Rigid Sharps Box', 'Drop used blades straight into hard thick plastic puncture-proof bin', 'Soft polythene trash sacks slice sanitation workers’ hands dangerously!']
    ],
    sec2: '**"Unwrap every fresh razor blade visibly right in front of the client’s eyes!"** Seeing that crisp new paper wrapper open builds immediate deep peace of mind!',
    takeaways: [
      'Using curved "C-scoop" outward wrist flicks with graduated guards and taper levers blends smooth transitions without harsh lines.',
      'Always use strictly single-use razor blades opened visibly before clients and dispose into hard puncture-proof Sharps containers immediately.'
    ],
    qs: [
      { q: 'Why MUST barbershops drop every single used straight-razor blade immediately into a rigid puncture-proof plastic Sharps Container rather than wrapping it lightly inside soft tissue in normal waste bins?', opts: ['Saves metal weight', 'Exposed razor corners easily slice right through paper and plastic bin liners, putting sanitation cleaners and barbers at severe risk of Hepatitis B/HIV needle-stick infection', 'Blades rust water pipes', 'Makes trash bins quiet'], ans: 1, exp: 'Rigid impenetrable containment eliminates accidental occupational bloodborne biohazard lacerations cleanly.' },
      { q: 'How does the curved outward "C-Scoop" wrist flicking motion help barbers create seamless blurry taper fades instead of harsh jagged haircut steps?', opts: ['Slows motor battery', 'Feathering blades gently outward away from the scalp at each guideline softens length transitions naturally rather than carving sharp flat shelves', 'Bends blade teeth', 'Eliminates combs'], ans: 1, exp: 'Gradual radial disengagement blends adjacent guard lengths invisibly across curved cranial contours.' }
    ]
  },
  {
    w: 8,
    title: 'Skin Bleaching Awareness: Dangerous Hydroquinone, Mercury & Steroids',
    subs: ['Spotting Hidden Illegal Steroids & Mercury in Unlabelled "7-Day Glow" Creams', 'Understanding Exogenous Ochronosis, Stretch Marks & Kidney/Liver Toxicity', 'Championing Luminous Healthy Melanin Care Ethically (`Vitamin C, Niacinamide, Licorice`)'],
    sum: 'Protecting Nigerian youth courageously against unlabelled "Organic 3-Day Whitening" steroid/mercury creams causing irreversible skin thinning and kidney harm.',
    sec1: 'Step boldly as an ethical Nigerian cosmetology guardian against Nigeria’s dangerous **"7-Day Organic Snow-White Bleaching" epidemic!** Many unlabelled market mixtures sold as *"natural organic herbal glow creams"* secretly grind powerful prescription **Topical Corticosteroids (`Clobetasol`), heavy toxic Mercury salts, and harsh unbuffered Hydroquinone** inside pretty jars! Results within months: **paper-thin easily torn skin showing painful purple veins, deep red fiery stretch marks, stubborn dark "Ochronosis" soot patches impossible to fade, AND silent mercury kidney poisoning!** Teach clients safe radiant alternatives cleanly: gentle **Niacinamide, Vitamin C, Alpha-Arbutin, Kojic Dipalmitate, Licorice & Daily SPF 30+** brightening uneven spots safely WITHOUT destroying healthy melanin dignity!',
    tblHeaders: ['Hazardous Bleaching Chemical', 'Hidden Market Trap Name', 'Long-Term Damage'],
    tblRows: [
      ['Clobetasol / Strong Steroids', 'Unlabelled "Triple Action / Half-Cast Snow Cream"', 'Thin fragile skin tearing easily during stitching/surgery + exploding facial hair & fiery stretch marks!'],
      ['Toxic Mercury Salts', 'Unregistered harsh "7-Day Instant Clear Spot"', 'Accumulates silently in kidneys & nervous system; severe rebound charcoal blotches!'],
      ['High Unmonitored Hydroquinone', 'Mixed recklessly without doctor or SPF sun shield', 'Irreversible blue-black Exogenous Ochronosis scarring across cheekbones!']
    ],
    sec2: '**"If an unlabelled market cream promises dramatic shade change in 3 to 7 days with ZERO printed NAFDAC number or full ingredient list — WALK AWAY!"** Radiant glowing skin comes from **health, hydration, and barrier protection**—never toxic steroids!',
    takeaways: [
      'Unlabelled "fast-whitening" market mixtures frequently conceal harmful steroids, mercury, or unmonitored hydroquinone causing irreversible skin thinning and organ toxicity.',
      'Safe evening brightening relies on NAFDAC-compliant barrier nutrients like Niacinamide, Vitamin C, Licorice root, and consistent SPF sunscreen.'
    ],
    qs: [
      { q: 'What severe chronic skin complication can result from abusing high-strength unmonitored Hydroquinone creams daily in hot tropical sunshine without sunscreen or medical guidance?', opts: ['Thick elastic young collagen', 'Exogenous Ochronosis—stubborn permanent blue-black charred pigment deposits along sun-exposed cheekbones alongside thin easily torn skin', 'Zero future freckles forever', 'Instant healthy vitamin D'], ans: 1, exp: 'Prolonged uncontrolled tyrosinase blockade coupled with UV exposure triggers paradoxical dermal pigment deposition.' },
      { q: 'Why are unlabelled market "organic instant 5-day whitening mixes" spiked secretly with potent Corticosteroid creams (like Clobetasol) especially hazardous?', opts: ['Make pores shrink politely forever', 'Prolonged strong steroids rapidly thin epidermal skin fragile, trigger deep purple-red stretch marks, weaken immunity to fungal infections, and cause severe rebound acne', 'Hydrate deeper layers smoothly', 'Increase natural collagen cleanly'], ans: 1, exp: 'Chronic potent glucocorticoid absorption suppresses dermal fibroblast collagen synthesis and local cutaneous immunity.' }
    ]
  },
  {
    w: 9,
    title: 'BECE Beauty & Cosmetology Practical Sprint: Timed Service & Safety Check',
    subs: ['Simulating Full Client Welcome -> Consultation -> Treatment -> Sanitation Reset', 'Managing Clean Towels, Covered Waste Bins & Timed Transitions', 'Checking Hygiene Checklist Against Zero-Tolerance Errors'],
    sum: 'Practising calm timed Junior WAEC / BECE beauty practical exams combining neat styling/skin execution with spotless infection control.',
    sec1: 'During external **BECE Beauty & Cosmetology practical assessments**, half of all scoring marks sit silently on **HYGIENE, SAFETY & WORKSTATION DISCIPLINE**! Pace your practical smoothly: **(1) Arrival 5 mins:** Wipe chair & counter crisp -> wash YOUR OWN HANDS (`20 sec soap scrub!`) BEFORE touching client -> drape **Neck Strip + Cape neatly** -> ask allergy/scalp history! **(2) Core Skill Execution:** Maintain clean tidy trolley (`never drop fallen combs back onto tray without wiping/setting in "Dirty To-Disinfect" bin!` ); **(3) Final 10 mins:** Sweep floor clear (`slip hazard!`), soak combs in fresh soapy clean -> **Barbicide**, pack bottles upright wiped spotless!',
    tblHeaders: ['BECE Practical Zone', 'Instant High-Mark Habit', 'Instant Deduction Error'],
    tblRows: [
      ['Dropped Tool Recovery', 'Pick fallen comb up -> straight into "Used / To Disinfect" tray -> grab fresh spare!', 'Blowing dust off a floor-dropped comb and sticking it right back in hair!!'],
      ['Wash-Hand Discipline', 'Wash or sanitize hands visibly BEFORE touching client AND after handling trash!', 'Scratching own nose/phone then immediately touching client face/lips!'],
      ['Floor & Cable Tidiness', 'Sweep cut hair immediately; coil blow-dryer cord smoothly clear of foot paths', 'Slippery loose hair piles under rolling stool wheels!']
    ],
    sec2: '**"If a comb hits the floor — IT IS DEAD FOR THAT CLIENT!"** Pick it straight up, park inside your **"Dirty Tools Bin"**, wash hands/sanitize, and pull a fresh sanitized comb cleanly off your covered tray!',
    takeaways: [
      'A comb or brush dropped onto the salon floor must immediately enter the dirty-tool bin for full cleaning and disinfection before reuse.',
      'Visible handwashing, swept hair-free floors, and tidy covered waste stations anchor top BECE practical scores.'
    ],
    qs: [
      { q: 'Midway through a BECE practical hair styling exam, a clean comb slips out of the student’s hand onto the tiled floor. What MUST the candidate do immediately?', opts: ['Blow floor dust off and keep combing smoothly', 'Move the dropped comb directly into the Dirty/Used Tools bin, sanitize hands cleanly, and pick a fresh sanitized spare comb', 'Wipe quickly on apron front', 'Dip straight unwashed back into Barbicide jar and drip onto scalp'], ans: 1, exp: 'Floor contact breaches sanitation instantly, requiring isolation from active clean tray stock.' },
      { q: 'Why do cosmetology assessors instruct candidates to sweep damp or dry cut hair scraps off surrounding floor tiles promptly before finishing a haircut?', opts: ['Hair looks nicer in dustpans', 'Loose hair clippings on smooth tiled floors act like slippery ball bearings risking dangerous slips for both stylist and standing clients', 'Hair turns gray overnight', 'Saves electricity'], ans: 1, exp: 'Immediate sweeping removes acute slip hazards cleanly around swivel chairs.' }
    ]
  },
  {
    w: 10,
    title: 'Client Relations, Social Media Portfolio & Trust Building',
    subs: ['Using Honest Before/After Lighting (`No Fake Skin Smoothing Filters on Skincare!`)', 'Respecting Client Privacy (`Ask Before Posting Bare-Head / Unfiltered Photos!`)', 'Handling Unhappy Hair/Makeup Feedback Gracefully Without Arguments'],
    sum: 'Building an authentic admired Nigerian beauty brand built around honest unedited proof, consent before camera clicks, and calm service recovery.',
    sec1: 'Nothing hurts trust in beauty pages faster than **heavily blurred beauty filters pretending to show skincare results**, OR **posting a client’s bare unbraided cornrows online without asking consent first!** **Golden Studio Ethics:** **(1)** ALWAYS ask warmly ***"May I snap a crisp quick photo/reel for our studio page?"*** before lifting phones around clients in wash-basins or bonnets! **(2)** Turn **Beauty Filters OFF** (`natural clear daylight shows genuine silky texture and real makeup blending!`); and **(3)** If a client gently expresses unhappiness (*"My shade feels slightly too bright"*), say calmly *"Thank you for speaking up early—let’s warm it up smoothly in 3 minutes so you step out radiant!"*, earning lifelong 10× referrals!',
    tblHeaders: ['Beauty Marketing Ethics', 'Trust-Building Standard', 'Reputation Destroyer'],
    tblRows: [
      ['Consent Before Filming', 'Ask explicit polite permission BEFORE taking bare-face/wash photos', 'Secretly filming clients in wet hair wraps for viral comedy laughs!'],
      ['Filter Honesty', 'Real crisp window light showing genuine skin texture & true curl blend', 'Blurring skin poreless white claiming "1-week cream miracle!"'],
      ['Graceful Fix Recovery', 'Calm polite tone + quick complimentary colour/edge tweak while in chair', 'Shouting defensively or accusing client of having "bad skin/hair"!']
    ],
    sec2: '**"Never film or post any client inside a wash-basin or half-done makeup chair without warm explicit consent!"** Respecting personal dignity turns nervous clients into loyal VIP ambassadors!',
    takeaways: [
      'Always seek explicit polite consent before photographing or posting clients during vulnerable wash or prep stages.',
      'Unfiltered daylight portfolio photos and calm, gracious resolution of mid-chair feedback build authentic market credibility.'
    ],
    qs: [
      { q: 'Why should beauty creators strictly switch OFF artificial blur/skin-smoothing filters when posting portfolio proof of facial treatments and bridal makeup?', opts: ['Filters consume printer ink', 'Unfiltered honest textures showcase true blending precision and genuine skin results without misleading clients into false expectations', 'Filters erase eyeshadow color', 'Phones refuse bright daylight'], ans: 1, exp: 'Authentic high-resolution clarity builds durable buyer credibility cleanly.' },
      { q: 'What respectful policy should govern photographing or filming clients wearing plastic capes, hair bonnets, or half-done makeup inside a Nigerian salon?', opts: ['Record hidden clips quietly for funny social trends', 'Ask clear polite verbal permission beforehand and honour "No thank you" gracefully without pressure', 'Post every client automatically', 'Charge fines for declining'], ans: 1, exp: 'Informed consent safeguards personal client privacy and professional dignity completely.' }
    ]
  },
  {
    w: 11,
    title: 'Startup Lean Salon Budgeting & Safe Natural Product Packaging',
    subs: ['Designing Starter Mobile Kit vs Rented Chair vs Small Studio', 'Selecting Clean Amber Glass / PET Plastic Jars With Batch Labels', 'Costing Raw Shea, Essential Oils, Jars, Labels & Margin Cleanly'],
    sum: 'Launching lean debt-free mobile beauty kits cleanly alongside neat consumer-safe batch labeling on handmade balms.',
    sec1: 'Graduating JSS 3 students don’t need a ₦5M glass storefront on Day 1! Launch smart **Mobile / Home-Visit Braiding, Barbering, or Makeup Kits** keeping overhead near ZERO while building happy repeat clients! If packaging natural **Whipped Shea Butter or Dry-Herb Rosemary Oils** for sale, follow clean **Packaging Rules**: pour oils inside **Dark Amber/Cobalt Glass or UV-Opaque PET Bottles** (`sunlight spoils delicate botanical antioxidants fast!` ) + stick crisp smudge-proof labels showing **Product Name, Exact Net Weight (`g / mL`), Full Ingredient List (`Transparency!` ), Batch Date, Usage Note & Creator Contact!**',
    tblHeaders: ['Startup Packaging Rule', 'Purpose', 'Amateur Mistake'],
    tblRows: [
      ['Dark Amber / Opaque Bottles', 'Shields delicate natural oils & vitamins from sunny shelf oxidation', 'Clear glass jars parked right beside blazing sunny shop windows -> rancid smelling oil!'],
      ['Full Ingredient List Label', 'Alerts nut/shea/mint allergy buyers safely before skin contact!', 'Blank plastic jars with zero ingredients or expiry guidance!'],
      ['Lean Mobile Kit Launch', 'High profit margin immediately without crippling Day-1 shop rent!', 'Borrowing giant risky loans for marble couches before mastering steady weekly bookings!']
    ],
    sec2: '**Store natural oil jars away from hot sunlit shop windows**—UV light and ambient heat rapidly turn fresh delicate coconut/moringa oils smelly **rancid**!',
    takeaways: [
      'Amber or UV-opaque containers shield delicate botanical oils from photo-oxidative rancidity.',
      'Every packaged natural skincare item should list complete ingredients clearly to protect consumers with botanical or nut allergies.'
    ],
    qs: [
      { q: 'Why do reputable botanical skincare makers bottle delicate herbal hair oils inside dark Amber glass or opaque containers rather than clear see-through bottles sitting in sunny shop windows?', opts: ['Amber costs zero Naira', 'UV sunlight and warmth accelerate lipid oxidation rapidly, turning delicate natural oils rancid and degrading active vitamins', 'Clear glass melts oil', 'Amber thickens rosemary leaves'], ans: 1, exp: 'Light-filtering packaging protects unsaturated botanical fatty acids and antioxidants from photodegradation.' },
      { q: 'What critical consumer safety purpose does printing a FULL honest ingredient list on handmade Shea/Botanical butter jars serve beyond looking professional?', opts: ['Makes jars heavier', 'Allows shoppers with specific botanical, nut, or essential-oil sensitivities to check safety BEFORE applying onto skin', 'Doubles shelf life cleanly', 'Replaces jars'], ans: 1, exp: 'Full ingredient disclosure empowers informed allergy avoidance cleanly.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 3 Beauty & Cosmetology Capstone & Senior Secondary Launch',
    subs: ['Consolidating Relaxer pH Safety, Patch Tests, Bridal Flash Prep & Sharps', 'Reviewing Black Soap Buffering, Lace Customization & Clean Business', 'Previewing SS 1 Microbiology, Cosmetic Emulsions & Trichology!'],
    sum: 'Celebrating Junior Secondary Beauty & Cosmetology mastery and launching smoothly into Senior Secondary cosmetic science & trichology.',
    sec1: 'Congratulations on completing JSS 1–JSS 3 **Beauty and Cosmetology**! You progressed from cleaning starter combs and learning Type-4 moisture mechanics (JSS 1), through porosity diagnostics, thermal protection & barber fades (JSS 2), straight up to **Hydroxide Relaxer pH Neutralization, 48-Hr PPD Dye Patch Tests, MMA Acrylic Risks, Flashback-Proof Bridal Makeup, Black Soap Buffering & Rigid Sharps Safety!** Next year in **SS 1**, we step boldly into **Hospital-Grade Microbiology, Oil-in-Water Emulsion Formulation Chemistry, Scalp Trichology Disorders, NAFDAC Regulations & Hand-Ventilated Lace Closures!**',
    tblHeaders: ['Junior Mastery Arc', 'Core Safety & Craft Mastered', 'Senior Secondary Horizon (SS 1–SS 3)'],
    tblRows: [
      ['JSS 1 Hygiene & Coils', 'Barbicide 10-min dwell, LOC Water->Oil->Shea, zero double-dip', 'Microbiology Autoclaves & Scalp Trichology Clinics!'],
      ['JSS 2 Diagnostics & Wigs', 'Porosity mist, bone-dry heat limit, Greenie nail referral, glueless caps', 'Water-Oil Emulsion Creams, Preservatives & Hand Lace Ventilation!'],
      ['JSS 3 Chemicals & Bridal', 'New-growth relaxers, pink->white test, 48h PPD, Sharps box, flash test', 'NAFDAC GMP Compliance, Cosmetic Stability Labs & Export Brands!']
    ],
    sec2: 'Carry your golden cosmetology oath confidently into SS 1: **Clean Tools, Intact Skin & Scalp First, Honest Ingredients Always!**',
    takeaways: [
      'JSS 1–3 establishes rigorous infection control, safe chemical service boundaries, flash-ready makeup, and ethical Nigerian beauty practices.',
      'Senior Secondary expands practical craft into microbiology, emulsion formulation science, clinical trichology, and NAFDAC cosmetic compliance.'
    ],
    qs: [
      { q: 'Which critical safety triad connects JSS 3 chemical services cleanly into Senior Secondary (SS 1) cosmetic science and trichology?', opts: ['Skipping patch tests + reusing razors + mixing hot steroids', 'Enforcing 48-hr PPD dye patch tests + preventing relaxer overlap with Pink-to-White neutralization + rigid Sharps disposal for single-use blades', 'Applying flat irons to wet hair', 'Covering green nails quickly'], ans: 1, exp: 'Disciplined chemical screening, pH restoration, and bloodborne sharps containment anchor clinical-grade cosmetology practice.' },
      { q: 'Previewing SS 1 Beauty & Cosmetology, which scientific skill evolves directly beyond JSS 1–3 anhydrous shea butters and black soap mixtures?', opts: ['Only sweeping hair', 'Formulating true Oil-in-Water moisturizing lotions using emulsifiers and safe preservatives alongside Trichology scalp diagnostics and NAFDAC quality standards', 'Using boiling water only', 'Buying unlabelled market jars'], ans: 1, exp: 'Senior cosmetic chemistry advances from simple water-free balms into preserved emulsified aqueous skincare and clinical scalp study.' }
    ]
  }
];

export const TRADE_BEAUTY_JSS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('beauty', 'Beauty and Cosmetology', 'JSS 1', '2nd Term', JSS1_T2),
  ...buildTermTopics('beauty', 'Beauty and Cosmetology', 'JSS 2', '2nd Term', JSS2_T2),
  ...buildTermTopics('beauty', 'Beauty and Cosmetology', 'JSS 3', '2nd Term', JSS3_T2)
];
