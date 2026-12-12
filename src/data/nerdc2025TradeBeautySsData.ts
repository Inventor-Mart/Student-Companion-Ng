import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const SS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Salon Microbiology & Bloodborne Pathogen Control Standards',
    subs: ['Bacteria (Cocci/Bacilli), Dermatophyte Fungi & Bloodborne Viruses (HBV/HIV)', 'Validating Steam Autoclaves vs Hospital-Grade EPA Disinfectants', 'Blood-Spill Exposure First Aid & Accident Log Protocols'],
    sum: '2025 NERDC senior cosmetology microbiology protecting salons cleanly against resistant fungi, bacteria, and bloodborne pathogens.',
    sec1: 'As senior cosmetologists, understand **WHAT** hides invisibly on tools! Three primary microbe threats patrol busy salons: **(1) Dermatophyte Fungi (`Tinea Capitis / Barber’s Ringworm`)** shedding invisible spores inside dry clippers; **(2) Staph/Strep Bacteria (`Folliculitis` pus bumps)** thriving inside warm dirty basins; and **(3) Bloodborne Viruses (`Hepatitis B`—survives dried on uncleaned surfaces up to **7 DAYS!**—and `HIV`)** hiding inside microscopic razor/cuticle nicks! **Exposure Protocol:** If an accidental skin nick draws ONE drop of blood, **STOP service immediately -> put on disposable nitrile gloves -> rinse gently & wash client wound cleanly -> bandage waterproof -> wipe contaminated metal surfaces thoroughly with fresh tuberculocidal EPA disinfectant (`or freshly mixed 1:10 bleach on non-metal`) -> log incident calmly!**',
    tblHeaders: ['Microbe Hazard', 'Resilience Note', 'Senior Control Barrier'],
    tblRows: [
      ['Hepatitis B Virus (HBV)', 'Survives dried cleanly on scissors/razors up to 7 days!', 'Single-use disposable blades + immediate rigid Sharps bin + glove barrier!'],
      ['Tinea Fungi (Ringworm)', 'Resilient spores cling tightly inside hair oil biofilms', 'Soapy detergent scrub FIRST -> 10-min fresh EPA Barbicide/Quat soak!'],
      ['Pseudomonas Bacteria', 'Thrives inside damp warm pedicure pipes & lifted nail glue', 'Use disposable basin liners or flush circulating jets thoroughly with EPA cleaner!']
    ],
    sec2: '**NEVER reuse disposable nitrile/latex gloves** or touch your phone/door handles while wearing blood-soiled gloves—strip gloves inside-out cleanly first!',
    diagram: 'beauty-salon-sterilization',
    takeaways: [
      'Bloodborne pathogens like Hepatitis B can survive days on dry surfaces, making single-use razor blades and glove barriers non-negotiable.',
      'Immediate service pause, clean wound care, waterproof bandaging, and EPA surface disinfection manage accidental nicks safely.'
    ],
    qs: [
      { q: 'If a salon cosmetologist accidentally nicks a client’s cuticle slightly drawing a drop of blood during a manicure, what is the FIRST safe step before resuming or cleaning tools?', opts: ['Blow quickly on finger and apply red nail polish directly over cut', 'Stop service immediately, don clean disposable gloves, gently cleanse/apply pressure and cover the nick with a sterile bandage before disinfecting touched tools and surfaces', 'Dip finger inside shared Barbicide jar', 'Ignore and continue filing'], ans: 1, exp: 'Immediate bleeding containment and glove barrier separation prevent cross-surface bloodborne exposure.' },
      { q: 'Why does the Hepatitis B virus demand strict single-use razor discipline and fresh EPA disinfection between every single barber or nail client?', opts: ['Turns hair green overnight', 'Hepatitis B remains infectious even inside microscopic dried blood spots on blades or handles for up to 7 days at room temperature', 'Causes split ends only', 'Dissolves plastic combs'], ans: 1, exp: 'Extraordinary environmental viral stability requires zero-reuse sharp protocols and validated virucidal dwell times.' }
    ]
  },
  {
    w: 2,
    title: 'Clinical Trichology: Recognizing Alopecia & Scalp Disorders Ethically',
    subs: ['Distinguishing Non-Scarring (`Traction, Alopecia Areata, Postpartum`) vs Scarring (`CCCA`)', 'Recognizing Seborrheic Dermatitis vs Dry Scalp Flakes cleanly', 'Crafting Compassionate Trichology Referral Boundaries'],
    sum: 'Identifying common scalp disorders (`CCCA`, `Alopecia Areata`, `Seborrheic Dermatitis`) so stylists refer to dermatologists early before hair follicles scar dead.',
    sec1: 'Learn foundational **Trichology** (`scientific study of hair & scalp`) saving countless Nigerian women from losing crowns permanently! Distinguish **Two Classic Alopecias**: **(1) Smooth Coin-Sized Bald Patches appearing suddenly (`Alopecia Areata`)** — an autoimmune condition needing gentle stress-free care and **Dermatologist check**, NOT spicy ginger scrubbing!; **(2) Progressive Shiny Crown Thinning ("Hot-Comb / CCCA Central Centrifugal Cicatricial Alopecia")** very common in Black hair—notice **shiny smooth poreless crown skin** where follicles start scarring permanently! **STOP ALL tight weaves, glue, high heat & relaxers immediately** and refer respectfully to a **Dermatologist** early while follicles still live! And distinguish **Dry Flakes** (`tiny white powdery dots`) from **Seborrheic Dermatitis** (`thick oily yellowish greasy scales hugging red scalp` needing medicated antifungal Ketoconazole wash!).',
    tblHeaders: ['Scalp Clue Observed', 'Likely Condition', 'Ethical Salon Decision'],
    tblRows: [
      ['Shiny Smooth Scarred Crown Thinning', 'Suspected CCCA (Scarring Crown Alopecia)', 'HALT heat/glue/tight braids/relaxers on crown immediately + Refer to Dermatologist!'],
      ['Sudden Smooth Round Penny Bald Spots', 'Alopecia Areata (Autoimmune non-scarring)', 'Zero painful tight pulling; warm gentle support + medical clinic referral!'],
      ['Thick Greasy Yellow Sticky Scales', 'Seborrheic Dermatitis (Malassezia yeast flare)', 'Avoid slathering heavy raw kitchen oils on scalp (feeds yeast!); advise mild medicated shampoo!']
    ],
    sec2: '**STOP slathering thick heavy Olive/Coconut cooking oils straight onto greasy dandruff (`Seborrheic Dermatitis`) scalps!** That oily yeast (*Malassezia*) **EATS natural oil lipids for dinner**, exploding itchy flakes worse!',
    takeaways: [
      'Early shiny central crown thinning (possible CCCA scarring alopecia) demands immediate cessation of tight tension, heat, and chemicals alongside dermatological referral.',
      'Heavy raw plant oils can worsen greasy yeast-driven Seborrheic Dermatitis rather than curing it.'
    ],
    qs: [
      { q: 'When a stylist parts a client’s hair and notices shiny, smooth, poreless thinning skin radiating outward at the center crown ("possible CCCA"), what immediate ethical action can save remaining hair?', opts: ['Attach heavier tightly braided sew-in tracks straight across the crown', 'Immediately avoid all tight braids, heavy wigs, chemical relaxers, and high heat on the crown while referring politely to a Dermatologist', 'Scrub crown violently with raw garlic', 'Apply 40-Vol hair bleach'], ans: 1, exp: 'Early mechanical/chemical cessation combined with medical anti-inflammatory treatment preserves surviving follicles before permanent scarring occurs.' },
      { q: 'Why do trichologists warn against soaking itchy, greasy, yellow-scaled "Seborrheic Dermatitis" dandruff scalps nightly in heavy edible oils like olive or castor oil?', opts: ['Oils freeze follicles shut', 'Lipophilic Malassezia scalp yeast thrives by digesting fatty oils, rapidly multiplying inflammatory flaking and itching', 'Oils dye flakes green', 'Cleanses hair immediately'], ans: 1, exp: 'Excess surface triglycerides fuel Malassezia enzymatic proliferation across seborrheic scalps.' }
    ]
  },
  {
    w: 3,
    title: 'Cosmetic Emulsion Chemistry: Oil-in-Water (O/W) vs Water-in-Oil (W/O)',
    subs: ['Why Pure Oil & Water Separate Without Emulsifiers ("Hydrophilic Head + Lipophilic Tail")', 'Crafting Smooth Light O/W Lotions vs Rich Protective W/O Balms', 'Understanding HLB Balance & Gentle Shear Mixing Temperatures'],
    sum: 'Blending incompatible water and botanical oils permanently into silky non-greasy moisturizing lotions using safe cosmetic emulsifiers.',
    sec1: 'Shake water and Nigerian coconut oil in a glass jar—wait 10 seconds and **watch oil float stubbornly right back on top!** How do cosmetic chemists unite watery **Aloe/Hydrosol (`75%`)** smoothly with rich **Shea/Oil (`20%`)** into silky creamy body lotion? With an **Emulsifier (`5%`, e.g., Olivem 1000 or Emulsifying Wax NF)**! Picture tiny tadpole molecules possessing **TWO ends**: a **Water-Loving (`Hydrophilic`) Head** and an **Oil-Loving (`Lipophilic`) Tail**! Heat BOTH Water Phase (`~70°C`) and Oil+Emulsifier Phase (`~70°C`) separately to matching warmth, pour slowly together under **Stick-Blender High Shear**, and watch millions of microscopic oil droplets snap permanently suspended in water (**`Oil-in-Water O/W Emulsion`**) feeling cool, hydrating, and zero greasy!',
    tblHeaders: ['Emulsion Type', 'Continuous External Phase', 'Skin Feel & Use'],
    tblRows: [
      ['Oil-in-Water (O/W)', 'Water (~70%–80% Water; ~15%–25% Oils)', 'Light breathable refreshing daily body lotions & leave-in conditioners!'],
      ['Water-in-Oil (W/O)', 'Oil (~55%+ Oil; tiny suspended water droplets)', 'Rich heavy waterproof barrier diaper/winter/cracked-heel creams!'],
      ['Matched Temperature Rule', 'Heat BOTH Oil & Water phases equally (~70°C–75°C)', 'Pouring cold water into hot wax instantly freezes lumpy wax crumbs!']
    ],
    sec2: '**ALWAYS match BOTH Oil beaker AND Water beaker cleanly at ~70°C–75°C before mixing!** Pouring cold water onto hot melted emulsifying wax shocks wax instantly into ugly cottage-cheese lumps!',
    takeaways: [
      'Emulsifier molecules bridge oil and water via dual water-loving (hydrophilic) and oil-loving (lipophilic) ends.',
      'Matching water and oil phase temperatures (~70°C–75°C) prior to high-shear blending prevents lumpy wax separation in lotions.'
    ],
    qs: [
      { q: 'In cosmetic emulsion chemistry, how does an emulsifying wax molecule permanently stop water and vegetable oils from separating inside a body lotion bottle?', opts: ['Freezes water solid ice', 'Each emulsifier molecule possesses both an Oil-loving (lipophilic) tail and a Water-loving (hydrophilic) head bridging droplets seamlessly together', 'Dissolves plastic jars', 'Boils all moisture out'], ans: 1, exp: 'Amphiphilic molecular architecture reduces interfacial tension cleanly across suspended micro-droplets.' },
      { q: 'Why MUST a formulator heat both the Oil+Emulsifier beaker and the Water+Glycerin beaker to nearly identical temperatures (~70°C–75°C) before blending them together?', opts: ['Turns lotion purple', 'Pouring cold water into hot melted wax prematurely solidifies high-melt wax fractions into irreversible gritty lumps rather than smooth micro-emulsions', 'Saves stir spoons', 'Eliminates jar caps'], ans: 1, exp: 'Thermal phase equilibrium maintains continuous liquid dispersion smoothly through initial high-shear emulsification.' }
    ]
  },
  {
    w: 4,
    title: 'Sunscreen Science & NAFDAC Safe Brightening Standards in Nigeria',
    subs: ['UVA (Aging & Dark Spot Deepening) vs UVB (Surface Sunburn)', 'Chemical UV Filters vs Mineral Zinc/Titanium White-Cast Solutions', 'Evaluating NAFDAC Registration Numbers & Safe Active Limits'],
    sum: 'Comparing UV filters cleanly for melanin skin while learning NAFDAC consumer safety verification against counterfeit cosmetic fakes.',
    sec1: 'Understand **Two Distinct Solar Rays** hitting Nigeria daily: **`UVB`** burns top surface skin (`gives red sunburn!`), while longer **`UVA`** penetrates deeply straight through glass windows triggering **wrinkles AND stubborn dark hyperpigmentation patches (`Melasma / PIH`)**! Choose **Broad-Spectrum (`UVA + UVB` / `PA+++`)** protection smartly: **Mineral Zinc Oxide** deflects rays gently for babies/sensitive skin (`often leaves grey cast on deep brown skin unless tinted with Iron Oxides!`), whereas modern **Organic/Chemical filters (`Avobenzone, Tinosorb S, Uvinul`)** sink crystal-clear invisible! Always verify genuine **NAFDAC Registration Numbers (`e.g., A2-XXXX`)** via official NAFDAC checks and educate clients gently away from illegal mercury bleaching mixes!',
    tblHeaders: ['UV / NAFDAC Standard', 'Protection Detail', 'Practical Nigerian Advice'],
    tblRows: [
      ['SPF Rating (30–50)', 'Primarily measures UVB protection; reapply every 2–3 hrs outdoors!', 'Even indoors beside bright glass windows, UVA penetrates -> wear SPF daily!'],
      ['Broad Spectrum / PA+++', 'Confirms crucial UVA shielding blocking dark spot worsening', 'Essential alongside Vitamin C / Alpha-Arbutin hyperpigmentation serums!'],
      ['Iron-Oxide Tinted / Chemical Gel', 'Eliminates ugly ash-grey white film across rich dark melanin tones', 'Boosts daily compliance comfortably across warm humid mornings!']
    ],
    sec2: '**"Why did my expensive dark-spot Vitamin C serum barely work?"** Almost always because the client skipped daily **Broad-Spectrum SPF 30+ Sunscreen**—every sunny walk outside re-triggered fresh dark melanin faster than serums could fade it!',
    takeaways: [
      'UVA rays penetrate deep into skin year-round—even through windows—worsening dark hyperpigmentation unless blocked by Broad-Spectrum sunscreen.',
      'Transparent chemical UV filters or iron-oxide-tinted mineral lotions avoid chalky white casts on deep melanin complexions.'
    ],
    qs: [
      { q: 'Why does skipping daily broad-spectrum sunscreen frequently cause expensive hyperpigmentation serums (like Vitamin C or Alpha-Arbutin) to appear ineffective on Nigerian clients?', opts: ['Sunlight turns Vitamin C solid', 'Unblocked UVA/UVB daylight continuously stimulates fresh melanin synthesis faster than gentle brightening actives can gradually fade existing dark spots', 'Sunscreen opens pores', 'Heat washes serums clean'], ans: 1, exp: 'Photoprotection suppresses ongoing UV melanocyte activation while corrective serums turn over existing pigment.' },
      { q: 'How do modern cosmetic sunscreens solve the notorious chalky grey "White Cast" problem often caused by uncoated Zinc Oxide on rich dark skin?', opts: ['Mix raw dark shoe polish inside', 'Use transparent modern organic/chemical UV filters (e.g., Tinosorb/Uvinul gels) OR match mineral filters with sheer Iron-Oxide skin tints', 'Drop SPF straight to SPF 2', 'Apply only at midnight'], ans: 1, exp: 'Soluble organic chromophores and iron-oxide colour matching eliminate white mineral Mie scattering cleanly.' }
    ]
  },
  {
    w: 5,
    title: 'Advanced Barbering Ergonomics, Beard Care & PFB Ingrown Prevention',
    subs: ['Preventing Barber Wrist/Shoulder Strain via Hydraulic Chair Height', 'Formulating Lightweight Beard Oils & Glycolic/Salicylic Bump Serums', 'Executing Hot-Towel Steaming Safely (`Check Inside Wrist Heat First!`)'],
    sum: 'Protecting barber body joints cleanly alongside evidence-based beard bump (`Pseudofolliculitis Barbae`) skincare and safe hot-towel facials.',
    sec1: 'Tall barbers leaning stooped crooked over short locked chairs develop debilitating back disc injuries within 5 years! Pump **hydraulic barber chairs UP/DOWN** cleanly for EVERY client so clippers glide near **relaxed elbow height (`shoulders dropped calm!`)**! Master profitable **Gentleman’s Hot-Towel Beard Facial** too: **(1)** Test steamed damp towel squarely across **YOUR OWN INNER FOREARM FIRST** before draping client jaws (`steamer towels scald ears easily!` ); **(2)** Exfoliate coarse ingrown beard follicles gently with mild **Salicylic Acid (`BHA`)** serum rather than burning aftershave splash (`high-alcohol burns skin tight worsening razor bumps!` ); and **(3)** Condition beards with light **Jojoba + Sweet Almond Oil**!',
    tblHeaders: ['Barber Wellness / Grooming Step', 'Pro Ergonomic / Clinical Fix', 'Common Harm'],
    tblRows: [
      ['Chair Height Alignment', 'Pump client head UP near barber’s relaxed chest/elbow level', 'Hunching crooked forward all day -> chronic lower-back spine injury!'],
      ['Hot Towel Prep', 'Open towel 5 seconds waving steam + wrist-test BEFORE jaw wrap!', 'Wrapping boiling towel fresh from hot steamer -> blistering cheeks!'],
      ['Razor Bump (`PFB`) Serum', 'Alcohol-free gentle Salicylic (BHA) / Glycolic exfoliant + Jojoba drop', 'Harsh stinging 80% alcohol splash drying curly hairs sharper into bumps!']
    ],
    sec2: '**"BHA (Salicylic Acid) dissolves oily dead skin plugs INSIDE curly beard pores"** cleanly freeing trapped ingrown beard hairs without painful razor digging!',
    takeaways: [
      'Adjusting hydraulic chair height continuously keeps shoulders relaxed and prevents chronic spinal and wrist strain in barbers.',
      'Gentle Salicylic Acid (BHA) exfoliants clear ingrown razor bump follicles cleanly without stinging high-alcohol skin dehydration.'
    ],
    qs: [
      { q: 'What simple daily posture adjustment dramatically prevents lower-back and shoulder burnout across 10-hour barbershop shifts?', opts: ['Wearing tall heavy shoes', 'Continuously pumping hydraulic client chair height up and down so active cutting zones sit comfortably near relaxed barber elbow height', 'Standing exclusively on one leg', 'Cutting while sitting hunched low'], ans: 1, exp: 'Adaptive chair elevation keeps cervical and lumbar alignment neutral cleanly across varied client heights.' },
      { q: 'Why do gentle Salicylic Acid (BHA) serums reduce painful razor bumps (Pseudofolliculitis Barbae) on tightly coiled beards better than stinging high-alcohol aftershaves?', opts: ['Alcohol melts beard hairs clean', 'Oil-soluble BHA gently exfoliates trapped dead skin clogging follicle openings so curling hairs emerge smoothly instead of burrowing sideways while alcohol dries skin tight', 'Salicylic acid turns beards blonde', 'Alcohol grows hair double thick'], ans: 1, exp: 'Keratolytic pore clearing reduces mechanical follicular trapping without harsh barrier desiccation.' }
    ]
  },
  {
    w: 6,
    title: 'Colorimetry & Corrective Dark-Spot Concealing on Deep Skin',
    subs: ['Using Complementary Color Wheel Opposites (`Orange cancels Blue; Peach cancels Brown/Grey`)', 'Neutralizing Dark Melasma, Hyperpigmentation & Shaving Shadow Cleanly', 'Thin Minimal Layering Avoiding Cakey Heavy "Mask Makeup"'],
    sum: 'Using true Color Wheel Optics cleanly to erase dark scars, shaving shadows, and uneven melasma thinly without thick cakey foundation walls.',
    sec1: 'Beginners pile five heavy thick layers of full-coverage foundation trying to bury one dark scar—yet it still looks dull grey and cracks into thick cakey lines by lunch! **Use Physics Color Optics instead:** across the Color Wheel, **Complementary Opposites cancel straight to Neutral Grey-Brown!** **(1) Blue/Black Shaving Beard Shadow or Deep Undereye Dark Circles -> Neutralize lightly with Rich Burnt-Orange / Peach!** **(2) Angry Red Pimple Spots or Broken Capillaries -> Neutralize gently with sheer Mint-Green!** **(3) Yellowish Sallow Dullness -> Brighten softly with Lavender-Violet!** Tap **ONE RICE-GRAIN DOT** of corrector -> gently set lightly with skin-tone powder -> cover effortlessly in ONE feather-light thin foundation pass!',
    tblHeaders: ['Skin Discoloration Color', 'Color-Wheel Opposite Corrector', 'Application Rule'],
    tblRows: [
      ['Deep Dark Blue-Black Circles / Beard Shadow', 'Burnt Orange (deep skin) / Peach (medium-tan)', 'Tap rice-grain amount strictly ON dark spot—NEVER paint entire cheek orange!'],
      ['Bright Red Acne / Rosacea Flushes', 'Soft Sheer Mint-Green', 'Feather edges gently thin so pale green doesn’t peek chalky grey!'],
      ['Ashen Grey Over-Correction', 'Sheer Golden-Warm Caramel tint', 'Set corrector mildly before tapping foundation smoothly so layers don’t mix orange mud!']
    ],
    sec2: '**"Correct strictly ONLY the discolored spot—leave healthy normal skin untouched!"** Setting the tiny dab lightly with translucent powder keeps orange corrector from mixing wet into your foundation brush!',
    takeaways: [
      'Complementary colour opposites neutralize stubborn bluish shadows (orange/peach) and red acne (mint green) cleanly in thin micro-layers.',
      'Apply corrective tints strictly over discolored spots and set lightly before blending skin-matched foundation to avoid cakey muddiness.'
    ],
    qs: [
      { q: 'Using optical Color Wheel cancellation, which corrector shade cancels angry bright red inflamed acne spots cleanly before skin-matched concealer goes on top?', opts: ['Bright cobalt blue', 'Sheer Mint-Green tint', 'Neon purple', 'Jet black eyeliner'], ans: 1, exp: 'Opposing green wavelengths neutralize excessive red haemoglobin reflectance cleanly.' },
      { q: 'When erasing a dark hyperpigmentation scar on deep melanin skin with Burnt-Orange corrector, how does a skilled artist prevent the entire cheek turning visibly orange under foundation?', opts: ['Paint entire face orange thick first', 'Tap a tiny micro-dot strictly onto the dark spot boundaries ONLY, softly feather edges, and lightly lock with powder before stippling foundation', 'Rub dry tissue violently', 'Mix orange straight into lip gloss'], ans: 1, exp: 'Localized targeted placement and pre-setting prevent unintended pigment migration across healthy adjacent skin.' }
    ]
  },
  {
    w: 7,
    title: 'Hand-Ventilated Lace Closures & Custom Knot Craftsmanship',
    subs: ['Using Swiss Lace + Ventilating Hook Needles (`1–2 Strands Single vs Double Knot`)', 'Direction-Venting Hairlines ("Back-Facing vs Freestyle Parting!")', 'Calculating Hair Grams & Ventilating Time Realistically for Pricing'],
    sum: 'Learning true hand-knotted wig craft using microscopic brass ventilating needles—creating natural single-strand custom lace closures from scratch.',
    sec1: 'Every single luxury lace closure sold in Lagos markets starts bare: **one skilled craftsperson hand-knotting thousands of individual strands onto sheer Swiss mesh using a microscopic hooked `Ventilating Needle`!** Hold `2–3` loose hair strands gently looped along your left finger, dip the tiny brass hook **cleanly down/up through ONE tiny hexagonal Swiss lace hole**, catch **1–2 hairs ONLY** along the very front 1 cm hairline (**`Single-Strand Single-Knot` looks invisibly grown right from real skin!**), pull loop gently through, and wrap tail smoothly once cleanly locking the knot! Moving deeper behind the front hairline, catch **2–3 strands (`Double-Knot`)** for faster density and durable wash security!',
    tblHeaders: ['Ventilating Zone', 'Needle & Knot Choice', 'Visual & Durability Payoff'],
    tblRows: [
      ['First 1 cm Front Hairline', 'Ultra-fine #1-2 needle; 1 Strand + Single Knot', 'Tiny near-invisible knots mimicking real natural baby hairs!'],
      ['Center Parting & Crown', 'Fine #2-3 needle; 2 Strands + Split/Double Knot', 'Balanced fullness hiding dark mesh completely without shedding when combed!'],
      ['Directional Venting Angle', 'Pull strands leaning slightly FORWARD/SIDEWAYS vs straight back', 'Creates effortless Freestyle parting rather than stiff rigid slicked-back hair!']
    ],
    sec2: '**NEVER catch 6–8 hairs in one giant front hairline hole**—massive bulky black "spider knots" ruin the entire illusion of natural hair growth!',
    takeaways: [
      'Hand-ventilating 1–2 hair strands with fine single knots along the front hairline creates invisible realistic scalp growth illusions.',
      'Increasing strand density slightly (2–3 strands with secure double knots) across the crown balances volume and wash durability cleanly.'
    ],
    qs: [
      { q: 'Why do artisan wig makers carefully hook only 1 to 2 individual hair strands using single knots strictly along the very first 1 cm front edge of a Swiss lace closure?', opts: ['Hooks cannot lift 3 hairs', 'Minimal single-strand knots stay microscopic and nearly invisible against forehead skin, creating natural realistic hair growth rather than chunky black dots', 'Saves 100 grams hair', 'Eliminates elastic straps'], ans: 1, exp: 'Fine single-strand anchoring eliminates visually conspicuous bulky multi-strand root knots along exposed hairlines.' },
      { q: 'Moving backward from the exposed front hairline toward the hidden center crown of a ventilated closure, why do artisans increase to 2–3 strands per hole with double-knotting?', opts: ['Front wears faster', 'Provides durable natural fullness covering lace grid shadows completely while locking dense hair securely against frequent brushing', 'Makes lace heavier nicely', 'Changes hair curl'], ans: 1, exp: 'Graduated density builds interior opacity and mechanical knot retention safely behind delicate perimeter edges.' }
    ]
  },
  {
    w: 8,
    title: 'Facial Massage Mechanics, Steaming & Medical Contraindications',
    subs: ['Gentle Upward/Outward Effleurage Following Facial Muscle Fibers', 'When Facial Steamers MUST Stay OFF (`Active Rosacea, Asthma, Open Acne!`)', 'Recognizing High Blood Pressure / Pacemaker / Skin Infection Stops'],
    sum: 'Performing soothing facial lymphatic/effleurage massage cleanly while respecting strict medical contraindications against steam and heavy rubbing.',
    sec1: 'Soothing spa facials relax tired clients—YET reckless **Facial Steaming or Vigorous Rubbing** harms certain medical profiles severely! Master **Directional Gentle Touch**: glide relaxed fingertips smoothly **UPWARD & OUTWARD from center chin/nose toward temples/ears (`fighting downward gravity!` )**—NEVER yank sagging eyelid or cheek skin roughly downward! Now memorize **FOUR UNBREAKABLE FACIAL STOP-RULES**: **(1) Active Cystic Pus Acne?** **ZERO vigorous massage/scrubbing** (`spreads infected bacteria straight across healthy cheeks!` ); **(2) Asthma / Severe High Blood Pressure / Claustrophobia?** **SKIP closed facial steam plumes**; **(3) Rosacea / Fragile Broken Capillaries?** **ZERO hot steam** (`blasts blood vessels redder!` ); and **(4) Contagious Cold Sores (`Herpes Simplex`) or Open Wounds?** **Reschedule kindly!**',
    tblHeaders: ['Client Condition', 'Absolute Contraindication', 'Safe Alternative Care'],
    tblRows: [
      ['Active Infected Cystic Acne', 'NO heavy vigorous rubbing/extractions across pustules!', 'Calm touchless cooling gel mask + clean sanitized light mist only!'],
      ['Asthma / Uncontrolled High BP', 'NO thick hot enclosed steamer blowing breathing airways!', 'Cool damp soothing compresses gently over jaw/neck safely!'],
      ['Cold Sore (`Fever Blister`) / Impetigo', 'NO facial massage or lip service—highly contagious!', 'Reschedule warmly until healed completely; wipe chairs with EPA cleaner!']
    ],
    sec2: '**Use lightest "Ring Finger" tapping gently around delicate thin under-eye skin** (`ring fingers naturally carry weakest muscular pull`—never press heavy thumbs around eyes!)',
    takeaways: [
      'Always glide facial effleurage upward and outward, using ultra-gentle ring-finger taps around fragile under-eye skin.',
      'Avoid steam blasts on clients with asthma, rosacea, or uncontrolled blood pressure, and refuse facial massage over contagious cold sores or active cystic infections.'
    ],
    qs: [
      { q: 'Why MUST estheticians strictly avoid performing vigorous circular facial massage across a client’s cheeks when active oozing pustular acne or a contagious lip Cold Sore is present?', opts: ['Wastes facial massage oil', 'Friction spreads infectious bacteria or contagious Herpes virus smoothly across untouched healthy pores and contaminates hands/linens', 'Makes skin turn icy cold', 'Shrinks nostrils'], ans: 1, exp: 'Mechanical cross-seeding accelerates multifocal cutaneous contagion cleanly across unaffected facial zones.' },
      { q: 'For which client health profile must hot pressurized facial steam funnels be avoided in favour of cool soothing compresses?', opts: ['Healthy hydrated normal skin', 'Clients with Asthma, active Rosacea redness, fragile broken capillaries, or poorly controlled high blood pressure', 'Oily forehead pores only', 'Dry elbows'], ans: 1, exp: 'Thermal vasodilation and humid airway vapour aggravate vascular flushing and respiratory reactivity.' }
    ]
  },
  {
    w: 9,
    title: 'Salon Infrastructure Engineering: Clean Water, Drainage & Solar Backup',
    subs: ['Sizing Tankless/Solar Backwash Water Heating & Hair-Trap Sink Filters!', 'Why Unfiltered Hair Clogs Destroy Salon Floor Plumbing in 30 Days', 'Powering Clippers, Ring Lights & Hood Dryers Smoothly Off Solar Inverters'],
    sum: 'Designing practical Nigerian salons featuring reliable hair-trap shampoo plumbing and quiet off-grid solar inverter power sizing.',
    sec1: 'Ever walked inside a gorgeous new Lagos salon only to smell sour stagnant wash-basin water backing up across tiles? Classic infrastructure blunder: **zero hair-trap strainer baskets inside backwash drains!** Wet hair tangled with thick conditioner soap builds **concrete-hard drain plugs** within 3 weeks! Fit removable **fine stainless-steel Hair Catcher Baskets** inside every wash sink + **grease/sediment traps** under salon floors! And check power math cleanly: noisy petrol generator smoke drives bridal clients straight away—run **LED Ring Lights (`40W`), DC Clippers (`15W`), and Wax Pots (`80W`)** silently all day off a clean **24V Solar Inverter**, while reserving high-watt **`1,800W` Blow-Dryers** (`big surge loads!`) on grid/separate heavy 5 kVA lines so small inverters never trip overloaded mid-blowout!',
    tblHeaders: ['Salon Utility Detail', 'Smart Infrastructure Spec', 'Painful Breakdown'],
    tblRows: [
      ['Backwash Sink Strainers', 'Fine stainless Hair-Catcher + deep P-trap cleanout access', 'Rotted conditioner-hair clogs flooding expensive floor tiles!'],
      ['Solar Power Priority', 'Run LED mirrors, clippers, fans & steamers smoothly off 24V Solar', 'Plugging giant 2,000W hooded blow-dryers into tiny 1 kVA shop inverter -> dead shutdown!'],
      ['Backwash Ergonomics', 'Deep cushioned tilting neck-bowl lining up with gentle sloped chair', 'Hard sharp cold ceramic neck edge cutting painful "Salon Stroke" neck pressure!']
    ],
    sec2: '**"Cushion ceramic wash-bowl neck rests softly with a thick dry rolled towel!"** Extreme sharp backward hyper-extension over hard cold ceramic edges risks bruising delicate neck arteries!',
    takeaways: [
      'Fine stainless drain hair-traps and periodic cleanouts prevent stubborn conditioner-hair plumbing backups across wash basins.',
      'Separate lightweight LED/clipper/steamer loads cleanly onto modest solar backup while sizing heavier inverters strictly for high-watt blow-dryers.'
    ],
    qs: [
      { q: 'Why do salon planners NEVER plug multiple 1,800W handheld blow-dryers or heated dome dryers recklessly into a small 1.5 kVA salon solar backup inverter?', opts: ['Blow-dryers spin backwards on solar', 'Resistance heating coils draw massive continuous watts (~1,500–2,000W each) that instantly exceed 1.5 kVA capacity, triggering harsh overload shutdowns and straining batteries', 'Solar power burns nylon wigs', 'LED mirrors dim white'], ans: 1, exp: 'High-wattage resistive thermal appliances quickly exhaust small inverter surge ratings and battery C-rates.' },
      { q: 'Besides messy flooding, why is placing a thick soft rolled towel neatly across the hard neck notch of a ceramic shampoo bowl a critical client health precaution?', opts: ['Dries hair faster', 'Cushions cervical spine extension gently and reduces painful pressure against delicate neck blood vessels ("Beauty Parlour Stroke" syndrome risk)', 'Cleans conditioner foam', 'Hides drain pipe'], ans: 1, exp: 'Cervical neck support avoids hyperextension compression along vertebral arteries cleanly.' }
    ]
  },
  {
    w: 10,
    title: 'Evaluating Marketing Claims: Decoding Ingredient Labels (`INCI`)',
    subs: ['Reading Top-to-Bottom Descending Weight Order on Authentic Labels', 'Why "1% Line Rule" Exposes Tiny Fairy-Dust Extracts Listed Last!', 'Spotting Honest Claims vs Deceptive Scam Miracles'],
    sum: 'Reading international INCI cosmetic ingredient lists fluently like scientists—spotting real high-dose actives versus cheap 0.01% "fairy-dust" marketing tricks.',
    sec1: 'Pick up ANY bottle of serum or lotion globally and read its **INCI Ingredient List** cleanly using **Chemistry Law #1: Ingredients list STRICTLY in DESCENDING order of weight (`heaviest first -> lightest last`) down to the `1% threshold`!** Suppose a bottle shouts boldly *"PURE AVOCADO & SHEA MIRACLE LOTION!"* across the front label—flip it around and read: `Aqua (Water), Paraffinum Liquidum (cheap Mineral Oil!), Glycerin, Cetyl Alcohol, Parfum, Phenoxyethanol, Butyrospermum Parkii (Shea Butter), Persea Gratissima (Avocado)`! Spot the scam? **Anything sitting AFTER Fragrance (`Parfum`) or Preservative (`Phenoxyethanol` — legally capped at `<= 1%`!) sits at LESS THAN 1% tiny drop ("Fairy Dusting")**, while cheap **Mineral Oil** sits right at #2 filling 90% of the formula!',
    tblHeaders: ['INCI Label Clue', 'Scientific Meaning', 'Smart Buyer / Formulator Lesson'],
    tblRows: [
      ['Top 3–5 Listed Items', 'Typically account for ~80%–90% of entire bottle weight!', 'Check first 4 names first—NOT pretty flowers painted on front stickers!'],
      ['Anything Below Preservative / Parfum', 'Typically sits < 1.0% concentration ("Fairy Dusting"!) ', 'Don’t pay ₦25,000 for "Luxury Snail & Saffron" sitting below Parfum at 0.01%!'],
      ['Latin Botanical Names (`INCI`)', 'Standard global scientific nomenclature (`Butyrospermum Parkii = Shea`)', 'Learn key Latin tags so NAFDAC-ready labels look truly world-class!']
    ],
    sec2: '**"The Front Label is Marketing; the Back INCI Ingredient List is the Truth!"** Train students and clients to flip bottles around immediately in markets!',
    takeaways: [
      'INCI cosmetic ingredients appear in descending order of concentration down to 1%, exposing cheap filler oils vs tiny fairy-dusted extracts.',
      'Ingredients listed after preservatives or fragrance generally exist at less than 1% trace concentrations.'
    ],
    qs: [
      { q: 'On an authentic INCI cosmetic bottle label advertising "Pure Luxury Rosehip & Vitamin E Night Cream," if Rosehip Oil and Vitamin E appear AFTER `Phenoxyethanol` (preservative) and `Parfum`, what does this prove chemically?', opts: ['They make up 70% of the jar', 'Because preservatives/fragrance rarely exceed ~1%, any active ingredient listed below them sits at trace < 1% "fairy-dust" levels rather than main formula bulk', 'The bottle expired in 2010', 'Water came last'], ans: 1, exp: 'Mandatory descending weight ordering down to the 1% legal threshold exposes true active formulation bulk clearly.' },
      { q: 'Which top 3 to 5 lines on an INCI cosmetic label normally reveal what ~80%–90% of the actual product inside the bottle truly consists of?', opts: ['The tiny bottom 2 ingredients', 'The very FIRST 3 to 5 ingredients listed at the top of the panel', 'The barcode digits', 'The lid plastic number'], ans: 1, exp: 'Base solvents, emollients, and primary surfactants dominate mass fraction at the head of ingredient declarations.' }
    ]
  },
  {
    w: 11,
    title: 'SS 1 Formulation & Clinical Lab: Whipping a Smooth O/W Emulsion Lotion',
    subs: ['Weighing Phase A (Water + Glycerin) & Phase B (Shea/Oil + Olivem/Emulsifier) to 0.1 g', 'Matching 70°C Beakers -> High-Shear Stick Blend -> Cool-Down Vitamin E/Preservative', 'Recording Batch pH (~5.0–5.5) & Stability Notes cleanly'],
    sum: 'Formulating an authentic Water-in-Oil/Oil-in-Water moisturizing body lotion (`O/W Emulsion`) calmly using accurate digital scales, matching heat, and pH strips.',
    sec1: 'Bring Week 3 chemistry straight to life in class! Using **0.1 g Digital Kitchen Scales** (`NEVER volume spoons in real formulation—liquids and waxes vary wildly in density!`), weigh **Phase A (`~75% Distilled Water + 4% Glycerin`)** and **Phase B (`15% Sweet Almond/Shea + 5% Emulsifying Wax`)** into twin clean glass beakers! Warm BOTH cleanly inside gentle double-boiler bath to **`72°C`** -> pour B calmly into A -> blend smoothly 2 minutes with clean **Immersion Stick Blender** until glossy white cream cools smoothly below **`40°C`**, ONLY THEN adding delicate **Phase C (`0.5% Vitamin E + 0.5% Essential Oil + 1% Broad-Spectrum Preservative` — heating preservatives above 45°C kills efficacy!)**! Verify healthy **pH `~5.0–5.5`** matching skin’s protective acid mantle!',
    tblHeaders: ['Emulsion Lab Phase', 'Ingredients & Max Temp', 'Critical Lab Guardrail'],
    tblRows: [
      ['Phase A (Water) & Phase B (Oil+Wax)', 'Heat BOTH equally to ~70°C–75°C', 'Use STRICT Weight in Grams (`100 g total = 100%`)—never messy spoons!'],
      ['Cool-Down Phase C (`< 40°C`)', 'Add Preservative + Essential Oil + Vitamin E ONLY once cool < 40°C!', 'Hot > 50°C lotions evaporate essential oils & break fragile preservatives!'],
      ['Final pH Strip Verification', 'Target gentle skin-friendly pH 5.0–5.5', 'Too alkaline (>7) dries skin; strongly acidic (<3.5) stings burns!']
    ],
    sec2: '**"NEVER add Broad-Spectrum Preservative or Essential Oils into scorching hot `75°C` lotion!"** Wait patiently until the creamy beaker cools gently **below `40°C` (barely lukewarm to wrist!)** before mixing Phase C cleanly!',
    takeaways: [
      'Formulate strictly by precise weight in grams (not imprecise volume spoons) and match water/oil phase temperatures before shear mixing.',
      'Incorporate heat-sensitive preservatives, antioxidants, and fragrances ONLY after the emulsion cools safely below 40°C, followed by pH verification.'
    ],
    qs: [
      { q: 'During SS 1 moisturizing O/W lotion lab formulation, why MUST heat-sensitive preservatives and essential oils ("Phase C") wait until the freshly blended cream cools below 40°C before stirring in?', opts: ['Cold cools glass jars faster', 'Elevated 70°C–75°C emulsification heat evaporates volatile aromatic oils and degrades broad-spectrum preservatives, leaving water-rich lotion vulnerable to spoilage', 'Preservatives melt glass', 'Cold turns cream black'], ans: 1, exp: 'Thermal preservation maintains active antimicrobial potency and aromatic integrity smoothly.' },
      { q: 'Why do cosmetic chemists measure every ingredient (water, oils, wax, preservative) strictly in Grams on digital scales rather than using cooking tablespoons?', opts: ['Spoons scratch digital displays', 'Solids, flakes, light oils, and dense water possess vastly different densities—accurate 100% mass-based percentage formulas alone guarantee repeatable, safely preserved emulsions', 'Grams double emulsion sheen', 'Spoons hold water poorly'], ans: 1, exp: 'Gravimetric batching ensures reproducible stoichiometric emulsifier ratios and exact safe preservative concentrations.' }
    ]
  },
  {
    w: 12,
    title: 'SS 1 Beauty & Cosmetology Synthesis & SS 2 Advanced Formulation Launch',
    subs: ['Synthesizing Microbiology, Trichology, O/W Emulsions & Broad-Spectrum SPF', 'Consolidating Colorimetry, Lace Ventilation, Solar Salon Design & INCI Truth', 'Previewing SS 2 Preservative Science, Gel Nail Chemistry & NAFDAC GMP'],
    sum: 'Consolidating SS 1 clinical microbiology, trichology, cosmetic emulsification, and ethical marketing ahead of SS 2 preservative chemistry & luxury bridal craft.',
    sec1: 'What an extraordinary leap from beginner braiding straight into true cosmetic engineering! In SS 1 you mastered **Bloodborne Pathogen Control**, **Clinical Alopecia/CCCA Referral Boundaries**, **Matched-Temp O/W Emulsion Formulation**, **Melanin Broad-Spectrum UV Chemistry**, **Color-Wheel Concealing**, **Hand-Ventilated Single-Strand Lace Knots**, **Facial Contraindications**, **Solar/Plumbing Salon Design**, and **INCI 1%-Rule Truth Reading**! Next year in **SS 2**, we dive deep into **Broad-Spectrum Preservative Challenges, Safe UV/LED Gel Polish vs HEMA Allergies, Essential Oil Dermal Limits, Studio Bridal Photography & NAFDAC GMP Registration!**',
    tblHeaders: ['SS 1 Mastery Pillar', 'Verified Scientific Skill', 'SS 2 Horizon'],
    tblRows: [
      ['Clinical & Microbial Care', 'HBV 7-day survival, CCCA early referral, facial steam stops', 'Diabetic spa safety & NAFDAC clean-room GMP logs!'],
      ['Cosmetic Chemistry', 'Matched 72°C O/W Emulsions, < 40°C cool-down, INCI 1% reading', 'Broad-spectrum preservatives, Essential oil % caps & Gel Nail UV/HEMA safety!'],
      ['Craft & Salon Engineering', 'Hand-ventilated single knots, Hair-trap plumbing, Solar sizing', 'Studio Flash Makeup, Microlink extensions & Luxury Spa Business!']
    ],
    sec2: 'Keep every clean **formulation batch lab notebook** carefully indexed with weights, temperatures, and pH results—that discipline turns straight into real **NAFDAC GMP registration binders** in SS 2–SS 3!',
    takeaways: [
      'SS 1 bridges salon craft seamlessly with microbiology, dermatological referral boundaries, emulsion chemistry, and INCI literacy.',
      'Detailed batch logging (grams, temperatures, cool-down additions, and pH) builds professional readiness for NAFDAC compliance.'
    ],
    qs: [
      { q: 'Which pair integrates two essential SS 1 scientific practices accurately across hair care and cosmetic formulation?', opts: ['Soaking dandruff scalps in olive oil + mixing hot 75°C preservatives straight in', 'Referring shiny crown hair thinning (CCCA) gently to dermatologists with zero tight braids + formulating O/W lotions by weight in grams with <40°C preservative cool-down', 'Mixing spoons randomly + using high-alcohol splash on razor bumps', 'Ignoring INCI bottom labels'], ans: 1, exp: 'Clinical boundary recognition paired with gravimetric emulsion stability anchors safe modern cosmetology practice.' },
      { q: 'Previewing SS 2 Beauty & Cosmetology, why does mastering exact O/W mass percentages and <40°C cool-down limits in SS 1 directly protect commercial skin-care launches next year?', opts: ['Skips buying jars', 'SS 2 tackles Broad-Spectrum Preservative Chemistry, Essential-Oil safe dermal caps, and NAFDAC GMP documentation—all relying strictly on precise batch mass percentages and temperature logs', 'Eliminates water completely', 'Stops hair growth'], ans: 1, exp: 'Reproducible gravimetric records underpin microbial safety compliance and regulatory manufacturing audits.' }
    ]
  }
];

const SS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Preservative Chemistry: Defending Water-Based Lotions From Lethal Mold',
    subs: ['Why "Preservative-Free Water Lotion" Is a Dangerous Scam! (Vitamin E ≠ Preservative!)', 'Comparing Broad-Spectrum Preservatives (`Phenoxyethanol/Ethylhexylglycerin`, `Geogard ECT`)', 'Why Optimal pH (`~4.5–5.5`) Unlocks Preservative Power'],
    sum: 'Busting the deadliest DIY cosmetic myth ("Vitamin E / Grapefruit Seed preserves water creams!") while applying verified broad-spectrum preservatives cleanly.',
    sec1: 'Hear this alarm clearly across every Nigerian skincare startup: **Vitamin E (`Tocopherol`) and Rosemary Extract are ANTIOXIDANTS (`they ONLY stop oils smelling stale`)—they do ZERO killing of bacteria, yeast, or black mold in water-based lotions!!** Putting unpreserved water, milk, honey, or aloe inside jars lets invisible *Pseudomonas* and *Staph* explode to **millions per drop in 4 days**—even BEFORE ugly fuzzy mold shows visibly—causing blind eye infections and painful skin boils! **Rule of Safe Water Lotions:** Always include a **verified Broad-Spectrum Preservative (`covering Gram+ Bacteria, Gram- Bacteria, Yeast & Mold`)** matched strictly within its **active pH window** (`e.g., Geogard ECT / Sodium Benzoate requires pH <= 5.5 to stay active—at pH 7 it quits working completely!`)!',
    tblHeaders: ['Additive Role', 'Real Example', 'Common Fatal Myth'],
    tblRows: [
      ['Antioxidant ONLY (Oil Care)', 'Vitamin E (Tocopherol), Rosemary Oleoresin (ROE)', 'FALSE claim: "Vitamin E preserves my aloe lotion safely 1 year!"'],
      ['Broad-Spectrum Preservative', 'Liquid Germall Plus, Phenoxyethanol + EHG, Geogard 221/ECT', 'Must match exact allowed % (0.5%–1.5%) AND active pH window!'],
      ['Clean Jar Sanitation', 'Spray clean dry jars inside with 70% Isopropyl Alcohol & air dry', 'Filling unwashed damp tap-water-rinsed jars -> instant microbe seed!']
    ],
    sec2: '**"NEVER market water-containing body lotions, aloe hair mists, or liquid shampoos without verified lab-grade Broad-Spectrum Preservatives!"** Want genuinely preservative-free products? Stick strictly to **100% Water-Free Anhydrous oils and whipped Shea balms!**',
    diagram: 'beauty-salon-sterilization',
    takeaways: [
      'Vitamin E is strictly an oil antioxidant and provides zero protection against deadly bacteria or mold in water-containing cosmetics.',
      'Broad-spectrum preservatives must match both dosage limits and exact active pH boundaries to prevent silent microbial spoilage.'
    ],
    qs: [
      { q: 'Why is selling a homemade Water-plus-Aloe moisturizing hair mist claiming "100% Preservative-Free — Preserved Naturally by Vitamin E Oil Only" severely hazardous to buyers?', opts: ['Vitamin E turns water green', 'Vitamin E is strictly a lipid antioxidant that slows oil rancidity; it offers ZERO antimicrobial defense against explosive invisible bacteria and mold growth in water phases', 'Aloe boils jars open', 'Water cleans itself automatically'], ans: 1, exp: 'Aqueous cosmetics demand genuine broad-spectrum antimicrobial systems to prevent rapid pathogenic contamination.' },
      { q: 'When preserving gentle lotions using organic-acid systems (such as Geogard ECT or Potassium Sorbate/Benzoate), why is checking final product pH with a calibrated meter non-negotiable?', opts: ['Changes bottle price', 'Organic-acid preservatives exist in their active germ-killing protonated form ONLY at lower pH (typically <= 5.5)—above pH 6.5 they dissociate inactive, letting mold grow freely!', 'pH melts plastic lids', 'Increases lotion shimmer'], ans: 1, exp: 'Acid-salt preservative efficacy depends directly on maintaining acidic dissociation equilibria cleanly.' }
    ]
  },
  {
    w: 2,
    title: 'Essential Oil Toxicology: Dermal Limits, Phototoxicity & Safe Dilution',
    subs: ['Why "Natural" ≠ Harmless (`Max 0.5%–2% Adult Leave-On; 0.1%–0.25% Babies!`)', 'Deadly Phototoxic Sun Burns From Cold-Pressed Bergamot / Lime / Lemon Oils!', 'Mixing Pure Essential Oils Safely Inside Carrier Bases (Never Raw Straight Drops!)'],
    sum: 'Formulating safe fragrant oils within IFRA dermal limits—respecting severe citrus sunburn chemistry (`Phototoxicity`) and safe baby dilution.',
    sec1: 'Because essential oils come from pressed plants, naive beginners drop **15 pure undiluted drops of Peppermint, Cinnamon, or Cold-Pressed Lime Oil** straight into baby butter or daytime face oils—causing **blistering dark sunburns!** Learn **Essential Oil Toxicology cleanly**: **(1)** Essential oils pack **50×–100× plant concentration**; cap adult leave-on facial/body lotions gently around **`0.5%–1.5%` max** (`even lower `0.1%–0.2%` or zero for babies & pregnant moms!` ) and avoid "Hot Oils" (`Cinnamon Bark, Clove, Oregano`) on sensitive facial skin completely! **(2) PHOTOTOXICITY ALERT:** **Cold-Pressed Lime, Lemon, Bitter Orange & Bergamot** contain natural **`Furocoumarins`**—if worn on sunny daytime Nigerian skin, UV light turns them into severe **second-degree blistering dark brown burns!** Use Steam-Distilled citrus OR keep strictly inside wash-off soaps!',
    tblHeaders: ['Essential Oil Hazard', 'Science Mechanism', 'Safe Studio Limit'],
    tblRows: [
      ['Phototoxic Citrus (`Bergamot, Cold-Pressed Lime/Lemon`)', 'Furocoumarins react violently under UV sunlight scorching melanocytes!', 'ZERO leave-on daytime creams (`or strictly Steam-Distilled / FCF Bergamot!`)'],
      ['Hot Dermocaustic Oils (`Clove, Cinnamon, Raw Peppermint`)', 'Trigger severe contact stinging & allergic sensitization', 'Keep strictly <= 0.1%–0.5% wash-off or avoid leave-on faces cleanly!'],
      ['Pediatric / Infant Safe Ceiling', 'Thin infant skin absorbs aromatics deeply quickly', 'Max 0.1%–0.25% gentle Lavender/Chamomile ONLY (or completely unscented for < 6 mos!)']
    ],
    sec2: '**"Unscented Shea Butter is the gold standard for babies under 6 months!"** Remember **1 gram (`~20 drops`) inside `100 grams` lotion = `1.0%`**—never pour essential oils freehand without weighing!',
    takeaways: [
      'Concentrated essential oils must remain strictly diluted (typically <= 0.5%–1.5% for adult leave-on products) to prevent allergic sensitization.',
      'Cold-pressed citrus oils contain phototoxic furocoumarins that trigger blistering sunburns when worn on sun-exposed daytime skin.'
    ],
    qs: [
      { q: 'What severe skin reaction occurs if a client applies a daytime facial serum containing unbuffered Cold-Pressed Bergamot or Lime essential oil and steps out into bright afternoon Nigerian sun?', opts: ['Instant cool breeze glow', 'Phototoxicity—furocoumarin molecules absorb solar UV light intensely, inflicting painful dark blistering sunburn marks ("Berloque dermatitis")', 'Instant pore vanish', 'SPF doubles to 100'], ans: 1, exp: 'Photo-reactive plant furocoumarins generate cytotoxic free radicals directly under UVA irradiation.' },
      { q: 'To formulate a soothing gentle 100-gram adult daily body balm at a safe moderate 0.5% Lavender Essential Oil level, how much oil should be weighed accurately?', opts: ['10.0 grams', '0.5 grams (~10–12 drops cleanly balanced)', '25.0 grams', '5.0 grams'], ans: 1, exp: '0.5% mass fraction of 100 g corresponds exactly to 0.5 grams of fragrance oil.' }
    ]
  },
  {
    w: 3,
    title: 'Advanced Hair Extensions: Microlinks, Tape-Ins & Weight Balance',
    subs: ['MappingSafe Density Ratios So Heavy Extensions Don’t Rip Fragile Edges!', 'Installing Bead Microlinks & Sandwich Tape-Ins Safely Clear of Scalp Pull', 'Clean Safe Solvent Removal Without Ripping Natural Roots Out'],
    sum: 'Engineering seamless invisible hair extensions (`Microlinks / Tape-Ins`) respecting natural hair root strength and solvent-safe removal.',
    sec1: 'Modern Nigerian luxury hair styling reaches way past bulky old braids into flat undetectable **Microlinks (`I-tip beads`) and Tape-In Sandwiches**! Protect natural hair follicles with **Golden Ratio Mechanics**: **(1) Match Natural Hair Weight!** Never clamp heavy dense 200-gram coarse bundles onto ultra-fine delicate wispy natural strands (`equal mass-to-root parity!` ); **(2) Maintain Safe `0.5–1.0 cm` Scalp Float Margin!** Clamping metal silicone beads or sticky adhesive tapes tight glued against scalp skin traps sweat, pulls painfully on turns, and snaps roots straight off!; and **(3) 6-to-8-Week Move-Up Rule!** Shed daily hairs remain trapped inside locked beads—leaving tape/beads unmoved for 4 months fuses shedding hairs into rock-hard felt dreadlocks!',
    tblHeaders: ['Extension Method', 'Installation Safety Margin', 'Removal Rule'],
    tblRows: [
      ['Silicone-Lined Microlink Beads', 'Leave ~0.5–1.0 cm scalp slack; balance 1:1 natural hair strand size!', 'Squeeze bead OPEN opposite direction cleanly with flat pliers—never yank straight down!'],
      ['Medical Tape-In Sandwiches', 'Keep 1 cm off scalp/hairline; avoid conditioner straight onto tape glue!', 'Mist gently with 99% IPA / Oil tape solvent until tabs slide apart effortlessly!'],
      ['Maximum Wear Window', 'Schedule professional takedown/move-up cleanly at 6–8 weeks!', 'Over-wearing 4+ months matts daily shed hairs solidly at scalp!']
    ],
    sec2: '**"Use ONLY Silicone-Lined aluminium Microlink beads — never sharp bare naked copper/metal tubes!"** Inner silicone cushions protect hair cuticles cleanly against metal crimping!',
    takeaways: [
      'Always leave a small ~0.5–1.0 cm flexible gap off the scalp and use silicone-lined microlink beads sized proportionally to natural strand strength.',
      'Enforce 6–8 week professional removal windows using gentle solvents so natural daily shed hairs never matt at the root.'
    ],
    qs: [
      { q: 'Why MUST Microlink beads and Tape-In extension tabs NEVER be clamped tight flush straight against bare scalp skin without leaving a ~0.5–1.0 cm flexible clearance gap?', opts: ['Saves metal pliers', 'Zero clearance locks natural pivoting movement stiffly—causing severe sharp pulling tension, scalp soreness, and broken hair follicles when brushing or tying ponytails', 'Extensions drop straight out smoothly', 'Makes hair wash faster'], ans: 1, exp: 'Controlled root spacing accommodates natural radial hair pivot vectors cleanly without mechanical traction strain.' },
      { q: 'What damaging tangling problem happens when clients ignore the 6–8 week move-up window and keep Tape-In or Microlink extensions clamped unserviced for 4–5 months?', opts: ['Extensions absorb dye', 'Normally shed daily Telogen hairs trapped inside locked beads/tapes tangle tightly with new regrowth into rock-hard matted dreadlocks at the roots', 'Silicone dissolves water', 'Hair shrinks purple'], ans: 1, exp: 'Accumulated trapped shed fibres felt tightly around growing shafts unless periodically released.' }
    ]
  },
  {
    w: 4,
    title: 'Nail Enhancements Chemistry: UV/LED Gel Polish & HEMA Allergy Safety',
    subs: ['How Photoinitiators Polymerize Sticky Gel Monomers Under 365–405 nm UV/LED Light', 'Why Under-Cured Gel Touching Bare Skin Causes Permanent HEMA Allergies!', 'Safe Soak-Off Removal (`File Top Shine -> Foil Acetone Wrap -> Gentle Push!`)'],
    sum: 'Mastering modern UV/LED Gel manicure chemistry safely—preventing permanent itchy skin allergies from sloppy skin contact and zero harsh metal scraping!',
    sec1: 'Gel polish shines glass-glossy for 3 whole weeks—YET sloppy careless salons trigger **epidemic lifelong allergic skin rashes (`Contact Dermatitis to HEMA monomers!`)** destroying nail techs’ own careers! Learn why: wet gel contains tiny reactive **Acrylate/HEMA molecules** that ONLY lock safely inert when fully cured by **matched-wattage 365–405 nm LED lamps**! **THREE UNBREAKABLE GEL RULES:** **(1) ZERO Wet Gel on Cuticle Skin!** If brush slips onto skin, **wipe cleanly with an orangewood stick + alcohol BEFORE putting hand inside the UV lamp** (`curing wet gel glued onto skin burns allergens straight into dermis!`); **(2) Never mix thick dark black coats too deep** (`wrinkled rubbery under-cured center leaks toxic HEMA daily!`); and **(3) NEVER rip/chisel soak-off gel off nail plates brutally dry!** Buff shiny topcoat lightly -> wrap 10 mins in **warm Acetone cotton foil** -> nudge loosened crumbs gently off so natural nail keratin stays smooth thick healthy!',
    tblHeaders: ['Gel Chemistry Hazard', 'Root Cause', 'Healthy Studio Habit'],
    tblRows: [
      ['Lifelong HEMA Skin Allergy', 'Wet uncured acrylate touching cuticles OR thick under-cured black coats!', 'Leave razor-thin 0.5 mm clean cuticle margin + wipe skin slips BEFORE lamp cure!'],
      ['"Heat Spike" Nail Burn in Lamp', 'Piling thick builder gel all at once -> rapid exothermic chemical cure heat!', 'Apply two thin balanced coats + pull hand out 3 secs if warm!'],
      ['Paper-Thin Ruined Nails', 'Aggressively scraping or electric e-filing right into natural nail plates!', 'Buff ONLY shiny topcoat seal -> gentle 10-min foil Acetone wrap -> wooden push!']
    ],
    sec2: '**"Wear nitrile gloves while applying UV gel AND match lamps properly to brands!"** Thick wrinkled topcoats mean the bottom gel stayed wet raw—always cure thin clean layers!',
    takeaways: [
      'Always clean stray wet UV gel completely off skin before lamp curing, and apply thin even layers to prevent allergic HEMA under-curing.',
      'Never forcibly scrape unsoftened gel off natural nails—break topcoat seal gently and soak off cleanly with acetone wraps.'
    ],
    qs: [
      { q: 'Why do nail technicians wipe away stray wet UV Gel Polish smudges cleanly off cuticle skin BEFORE placing a client’s hand under the UV/LED curing lamp?', opts: ['Prevents nail polish glowing yellow', 'Uncured acrylate/HEMA gel cured directly against living skin triggers severe delayed Contact Dermatitis skin allergies—sometimes permanently preventing future gel or dental treatments', 'Cools LED bulbs', 'Saves acetone drops'], ans: 1, exp: 'Direct epidermal contact with reactive uncured monomers drives rapid Type-IV immunological sensitization.' },
      { q: 'After curing two super-thick clumsy layers of dark black UV gel polish under an aging weak lamp, the nail top feels hard yet wrinkles softly if pressed. What hazard exists underneath?', opts: ['Safe extra shine', 'Light cannot penetrate thick dark black layers fully, leaving dangerously toxic uncured monomer pooling underneath that leaches skin allergens steadily', 'Nail grows extra iron', 'Topcoat strengthens bed'], ans: 1, exp: 'Optical pigment shielding causes incomplete free-radical polymerization inside deep base strata.' }
    ]
  },
  {
    w: 5,
    title: 'Luxury Spa Pedicures & High-Risk Diabetic Client Precautions',
    subs: ['Checking Medical Intake Forms for Diabetes, Poor Circulation & Varicose Veins', 'Why Sharp Razor Callus Shavers ("Credo Blades") Are Strictly Dangerous!', 'Soothing Warm-Not-Hot Water & Safe Blunt Foot File Care'],
    sum: 'Providing safe relaxing spa pedicures cleanly while enforcing **strict no-scalpel, cool-warm water rules** protecting vulnerable diabetic feet.',
    sec1: 'Relaxing spa pedicures feel heavenly—yet one tiny accidental cut on a **Diabetic client’s foot** with impaired circulation (**Peripheral Neuropathy**) can spiral into non-healing foot ulcers and tragic medical emergencies! **Unbreakable Spa Pedicure Rules:** **(1) NEVER use sharp razor Callus Shavers (`Credo metal blades`)** slicing dead skin off heels (`banned for non-medical cosmetologists—one tiny deep slice draws blood fast!` ); smooth gently with **sanitizable flat stainless files** leaving natural protective cushion! **(2) Check Intake Form for Diabetes / Blood Thinners!** Diabetic feet lose sharp heat/pain sensation—**ALWAYS check footbath water gently cool-warm (`<= 37°C` body temp on wrist!), keep cuticle nippers OFF skin (`file nails straight flat across — zero deep corner digging causing ingrown nails!`), and use whisper-light feathery lotion strokes instead of deep shin pressing!**',
    tblHeaders: ['Spa Pedicure Safety Check', 'Safe Practice', 'Severe Clinical Danger'],
    tblRows: [
      ['Callus Removal', 'Gentle flat exfoliating scrub & smooth sanitized paddle file', 'Sharp razor "Credo blades" slicing raw bleeding trenches into heels!'],
      ['Diabetic / Neuropathy Client', 'Lukewarm bath (<= 37°C), straight nail cut, ZERO sharp cuticle nipping!', 'Burning numb feet in hot tubs or nicking poor-healing skin into ulcers!'],
      ['Toenail Corner Shape', 'Shape neatly straight across gently softening outer edges only', 'Digging deep V-corners sideways -> agonizing painful Ingrown Toenails!']
    ],
    sec2: '**"Cut toenails STRAIGHT ACROSS—never deeply curved down corners!"** Digging clippers deep inside big-toe corners guarantees swollen painful ingrown toenails weeks later!',
    takeaways: [
      'Avoid sharp razor callus blades entirely; smooth dry heels gently with controlled abrasive paddles leaving protective skin intact.',
      'Protect diabetic clients strictly using lukewarm water (<= 37°C), zero sharp cuticle cutting, and straight-across toenail shaping.'
    ],
    qs: [
      { q: 'Why MUST non-medical spa cosmetologists avoid cutting deep curved V-corners down the sides of big toenails and instead shape toenails fairly straight across?', opts: ['Looks brighter painted neon', 'Cutting corners deep back lets growing sharp nail edges pierce straight forward into surrounding toe flesh, triggering painful infected Ingrown Toenails', 'Saves nail clippers', 'Shortens drying time'], ans: 1, exp: 'Preserving lateral nail-plate corners guides forward plate growth smoothly past lateral nail folds.' },
      { q: 'When welcoming an older client noting "Type 2 Diabetes" on their salon intake card for a relaxing spa pedicure, which safety rule is mandatory?', opts: ['Scrub heels aggressively with sharp metal razor blades in steaming hot water', 'Check bath water strictly lukewarm (<= 37°C) due to numb neuropathy risk, use zero sharp cuticle nippers or callus blades, and apply ultra-gentle massage pressure', 'Dig deep into toe corners', 'Soak in strong bleach'], ans: 1, exp: 'Neuropathic thermal insensitivity and impaired microvascular healing mandate zero-trauma lukewarm care.' }
    ]
  },
  {
    w: 6,
    title: 'Studio Photography & Editorial Makeup for Bright Strobes vs Daylight',
    subs: ['Managing Harsh Flash Specular Shine Along T-Zones & Collarbones', 'Balancing Heavy Editorial Contrast So Cameras Don’t Wash Blush Flat', 'Adapting Colour Intensity Between Soft Natural Window & Video Ring Lights'],
    sum: 'Dialing blush, contour, and powder glow precisely across studio camera flashes, LED ring lights, and sunny outdoor Nigerian ceremonies.',
    sec1: 'Notice how calm everyday daytime makeup practically **vanishes pale washed-out** once bright studio flashlights fire! Studio strobe flashes flatten subtle skin dimensions—learn to adjust artistically: **(1) Layer Soft Rich Intensity:** Dial blush and contour roughly **25% deeper cleanly blended** for crisp studio cameras so cheekbones stay sculpted rather than washed blank flat; **(2) Spot-Matte Strategically:** Keep center forehead, nose bridge edge, and upper lip softly matte with warm powder (`avoid slapping frosty disco glitter across huge shiny pores—looks sweaty under video!` ), reserving radiant satin **Champagne/Bronze Glow strictly onto upper cheekbone tops and collarbones**; and **(3) Blend Down Past Ears & Collarbones** seamlessly!',
    tblHeaders: ['Lighting Environment', 'Camera Behaviour', 'Makeup Adjustment'],
    tblRows: [
      ['Bright Studio Strobes / Film', 'Flashes wash ~25% of subtle blush/contour colour invisible', 'Layer sculpted cream+powder cheek contrast cleanly + crisp matte T-zone!'],
      ['Harsh Midday Outdoor Ceremony', 'Amplifies cakey texture & heavy grease puddles fast!', 'Sheer waterproof thin layers + zero chunky shiny cheek sparkles!'],
      ['Close-Up LED Ring Light', 'Bounces bright clean donut highlights off moist gloss & cheeks', 'Tidy cleanly around crisp lip lines & zero stray brow hair flakes!']
    ],
    sec2: '**"Put luminous shimmer strictly on smooth high cheekbones—NEVER across textured bumps or oily T-zones!"** Light reflecting off bumpy textured pores magnifies every bump 3× under tight lenses!',
    takeaways: [
      'Studio camera strobes wash out subtle makeup dimensions, requiring ~25% richer blended contour and blush contrast alongside matte T-zones.',
      'Confine radiant highlighters strictly to smooth high planes (upper cheekbones/collarbones) so textured or oily zones stay crisp in high-resolution video.'
    ],
    qs: [
      { q: 'Why do experienced editorial makeup artists build cheek blush and contour roughly 20%–25% richer cleanly blended when prepping models for bright studio strobe photoshoots?', opts: ['Blush runs off quickly in cool AC', 'Powerful intense studio light pulses flatten subtle three-dimensional shadows and mute soft pigment tones on camera sensors', 'Models wipe cheeks continuously', 'Powders glow neon dark'], ans: 1, exp: 'High-key photographic illumination compresses subtle mid-tone contrast unless intentionally balanced deeper.' },
      { q: 'On a client with visibly enlarged pores or acne bumps along the middle cheeks and nose, why should shiny metallic frost highlighter stay far away from those bumpy spots?', opts: ['Makes pores expand physically', 'Specular metallic light reflections dramatically spotlight and exaggerate uneven raised skin texture on camera', 'Blocks sunscreen forever', 'Erases lipstick'], ans: 1, exp: 'Specular reflection accentuates surface micro-topography peaks sharply relative to soft matte diffusion.' }
    ]
  },
  {
    w: 7,
    title: 'NAFDAC Compliance, Good Manufacturing Practice (GMP) & Traceability',
    subs: ['Setting Up Clean Dedicated Mixing Zones (`Hair Ties, Gloves, Sanitized Stainless Tools`)', 'Writing Clear Batch Codes (`e.g., SB-2026-03A`) & Retaining Lab Control Samples', 'Overview of Mandatory Nigerian NAFDAC Cosmetic Labeling Standards'],
    sum: 'Structuring cosmetic formulation workspaces cleanly to satisfy Nigeria’s NAFDAC Good Manufacturing Practices (GMP) and safe batch recall tracking.',
    sec1: 'Dreaming of selling **authentic Nigerian Shea Creams or Hair Mists across major supermarkets, pharmacies & abroad?** You MUST graduate smoothly past kitchen plastic bowls onto **NAFDAC Good Manufacturing Practice (`GMP`)** standards! **(1) Clean Dedicated Zone:** Separate food kitchens strictly away from cosmetic compounding; work on smooth non-porous stainless/tile surfaces wearing **Hair Nets, Clean Aprons, Face Masks & Nitrile Gloves**! **(2) Sanitize Every Beaker** with warm soap -> clean rinse -> **70% Isopropyl Alcohol mist air-dry**! **(3) Assign Every Single Batch a Unique Code (`e.g., SB-26-04B`)** stamped clearly onto every jar alongside a **Retained Control Sample Jar (`saved calmly on shelf 12+ months`)** so if ANY buyer reports irritation or cloudiness 4 months later, you pull that exact batch jar immediately to test!',
    tblHeaders: ['NAFDAC GMP Pillar', 'Practical Action', 'Why Mandatory'],
    tblRows: [
      ['Food-Separate Clean Bench', 'Never mix lye soaps/lotions beside soup pots or spoons!', 'Eliminates hair/food crumbs, cross-contamination & kitchen poison risks!'],
      ['Unique Batch Code Stamp', 'Stamp e.g. `LOT 2603-01` clearly onto every unit + keep master binder', 'Enables razor-fast trace/recall of exact raw-material drums if a supplier oil fails!'],
      ['Mandatory Label Elements', 'Product Name, Net Weight, Full INCI Ingredients, Batch #, Expiry, Nigerian Address & NAFDAC Reg!', 'Required legally for legitimate Nigerian supermarket & export placement!']
    ],
    sec2: '**Keep ONE clean labelled "Retention Jar" (`50 g`) locked silently in a cool cabinet from EVERY production batch you ever bottle!** That single cheap habit is the gold standard of trustworthy quality stewardship!',
    takeaways: [
      'Cosmetic GMP separates formulation benches completely from food kitchens and enforces stainless non-porous sanitation alongside protective attire.',
      'Printing unique Lot/Batch numbers and storing sealed retention samples from every batch enables rigorous quality traceability for NAFDAC compliance.'
    ],
    qs: [
      { q: 'Under cosmetic Good Manufacturing Practice (GMP) standards, why do compliant producers ALWAYS seal and archive one small "Retention Sample Jar" from every production batch with its Lot Number?', opts: ['Tastes nice next year', 'Enables exact side-by-side laboratory stability, pH, or microbial inspection months later if any customer reports spoilage or reaction from that specific lot', 'Replaces expiry dates', 'Hides broken bottles'], ans: 1, exp: 'Archived batch control units allow empirical longitudinal verification of stability and safety claims cleanly.' },
      { q: 'Which workspace violation prevents an ambitious home skincare brand from clearing official NAFDAC inspection approvals cleanly?', opts: ['Wearing hair nets and sanitizing stainless bowls', 'Compounding lotions/soaps inside the family food kitchen sharing food blenders, spoons, and porous wooden tables', 'Stamping unique Lot codes', 'Listing complete INCI ingredients'], ans: 1, exp: 'Physical segregation from domestic culinary surfaces is strictly mandatory to avoid chemical and microbial cross-contamination.' }
    ]
  },
  {
    w: 8,
    title: 'Ethical Beauty Marketing: Truthful Claims vs Drug/Medical Fraud',
    subs: ['Cosmetic Claims ("Softens, Cleanses, Brightens Appearance") vs Illegal Drug Claims ("Cures Eczema / Regrows Baldness!")', 'Avoiding Deceptive Photo Editing & Unverified Medical Promises', 'Building Trustworthy Nigerian Beauty Education Brands'],
    sum: 'Writing persuasive compliant cosmetic marketing copy without crossing illegally into banned false medical/pharmaceutical drug claims.',
    sec1: 'Spot the sharp legal line separating **Legal Cosmetics** from **Unregistered Illegal Drugs**: **Cosmetics cleanse, beautify, moisturize, soften appearance, and scent healthy skin/hair (`"Leaves skin feeling smoother & visibly brighter"`).** **Drugs claim to cure, treat, heal, or alter biological disease/body structure (`"Cures Eczema permanently in 3 days! Stops Cancer! Grows dead bald hair follicles overnight!"`)!** Making false drug cure claims on unapproved herbal creams invites **strict NAFDAC seizure/fines** AND steals hope unfairly from sick consumers delaying real medical care! Educate proudly with calm scientific honesty—truth builds lasting household trust!',
    tblHeaders: ['Compliant Cosmetic Copy', 'Illegal/Unethical Drug Claim', 'Why Difference Matters'],
    tblRows: [
      ['"Soothes dry flaky skin feel cleanly with rich Shea & Oat"', '"Cures chronic Psoriasis & Eczema forever in 48 hours!"', 'Claiming to cure diagnosed skin diseases turns creams into unregistered illegal drugs!'],
      ['"Nourishes brittle ends helping retain visible hair length"', '"Regrows shiny smooth scarred bald crowns overnight!"', 'Honesty sets realistic expectations and encourages timely doctor care when scarred!'],
      ['"Helps reduce appearance of dark uneven spots + daily SPF"', '"Erases ALL melanin permanently into milk-white!"', 'Respects healthy melanin integrity while communicating safe realistic brightening!']
    ],
    sec2: '**Action Verbs Save You Cleanly:** Swap banned medical verbs (`"Cures, Heals, Kills fungus, Restores hormones"`) cleanly for honest cosmetic verbs (`"Cleanses, Softens, Hydrates, Brightens appearance, Protects moisture!"`)!',
    takeaways: [
      'Cosmetics safely cleanse, hydrate, soften, and enhance outward appearance, whereas claiming to cure diseases crosses illegally into unapproved drug marketing.',
      'Honest evidence-based education builds lasting consumer trust while protecting clients from delaying genuine medical treatment.'
    ],
    qs: [
      { q: 'Which skincare jar label statement crosses the legal/ethical boundary from a lawful Cosmetic into an unauthorized false Drug claim under regulatory standards?', opts: ['"Deeply moisturizes dry elbows and softens rough skin texture cleanly"', '"Medically cures fungal eczema, kills skin infections, and regrows permanently scarred follicles in 5 days"', '"Cleanses oily T-zones mildly and prepares skin cleanly for daily SPF"', '"Adds lightweight botanical shine onto coils"'], ans: 1, exp: 'Therapeutic disease cure and physiological tissue regeneration claims fall strictly under regulated pharmaceutical licensure.' },
      { q: 'How does replacing deceptive miracle claims with honest cosmetic education ("moisture retention + gentle care + SPF protection") serve Nigerian beauty brands long-term?', opts: ['Frightens buyers forever', 'Sets realistic transparent customer expectations, prevents regulatory shutdowns, and nurtures credible repeat loyalty across satisfied clients', 'Lowers batch quality', 'Eliminates labels cleanly'], ans: 1, exp: 'Credible expectation management drives sustainable retention and insulates brands cleanly from compliance penalties.' }
    ]
  },
  {
    w: 9,
    title: 'Salon HR, Commission Splits & Booth Rental Business Models',
    subs: ['Comparing Fixed Employee Salary vs Commission Split (e.g., 50/50 or 60/40) vs Chair/Booth Rental', 'Writing Clear Service-Quality Codes, Uniform Neatness & Client Ownership Policies', 'Calculating Stylist Retention & Fair Apprenticeship Growth'],
    sum: 'Comparing common Nigerian salon compensation structures (`Commission Splits vs Fixed Chair Rental vs Base+Bonus`) transparently.',
    sec1: 'Opening a multi-chair salon quickly stalls if pay rules sit vague! Understand **Three Global & Nigerian Salon Models**: **(1) Fixed Monthly Salary:** Steady predictable income for junior assistants (`yet star braiders sometimes slow down if zero volume incentive exists!`); **(2) Commission Split (`e.g., 50/50 or 40/60`):** Salon pays heavy rent, generator fuel, Wi-Fi, towels & backbar products while providing booked clients—stylist earns **40%–50% of every job** (`motivating top craft speed!` ); and **(3) Independent Chair / Booth Rental:** Experienced stylists with loyal existing client lists pay **fixed weekly/monthly chair rent**, bringing their own dryers/gel and keeping 100% net bookings! Pair ANY model calmly with **clear written hygiene rules & tool sterilization accountability**!',
    tblHeaders: ['Salon Pay Model', 'Best Suited Stylist Stage', 'Key Owner Risk/Rule'],
    tblRows: [
      ['Base Salary + Team Bonus', 'Receptionists, Junior Shampoo Assistants & Trainees', 'Reward punctual attendance & spotless hygiene maintenance clearly!'],
      ['Service Commission (`e.g., 45%–50%`)', 'Skilled Stylists using Salon Backbar Products & Salon Marketing', 'Verify whether backbar product fee deducts FIRST or from salon share fairly!'],
      ['Independent Chair/Booth Rental', 'Veteran Braiders/Barbers holding strong loyal personal clientele', 'Enforce strict uniform Salon Infection Control & client respect rules across all renters!']
    ],
    sec2: '**Put commission splits and "Who buys the edge gel/braiding hair?" clearly ON ONE SIGNED PAPER** Day 1—ambiguous oral pay splits ruin team harmony within 30 days!',
    takeaways: [
      'Matching salon pay models (base salary, transparent commission splits, or chair rental) to stylist seniority maintains motivation and sustainable shop margins.',
      'Written team agreements clearly defining product supply responsibility and shared infection-control standards prevent staff disputes.'
    ],
    qs: [
      { q: 'In a typical full-service Nigerian salon where the shop owner provides rent, solar/generator power, towels, marketing bookings, and expensive backbar shampoos/relaxers, which pay structure works fairly for experienced staff?', opts: ['Charging stylists 100% of total rent daily with zero supplies', 'A transparent Commission Split (e.g., ~40%–50% to stylist) OR clear Base Salary + Performance Commission defined cleanly in writing', 'Zero pay for 6 months', 'Paying arbitrarily only on holidays'], ans: 1, exp: 'Proportional commission structures align client volume incentives fairly against shared capital overhead.' },
      { q: 'What MUST a salon owner enforce strictly equally across even independent self-employed "Booth/Chair Renters" operating under the same shop roof?', opts: ['Exact same haircut price regardless of time', 'Universal shop Infection Control standards (clean Barbicide turnover, fresh neck strips, single-use razors, tidy floor sweeping) and respectful client conduct', 'Wearing identical personal shoes', 'Sharing bank PINs'], ans: 1, exp: 'Shared premises health compliance cannot vary across sub-tenants without endangering overall brand reputation and public safety.' }
    ]
  },
  {
    w: 10,
    title: 'Crafting Smooth Hair Conditioners & Cationic Detangling Slip',
    subs: ['Why Anionic Shampoos Need Opposite Cationic (+) Conditioners for Zero Static!', 'Using Gentle Plant-Derived Cationic Surfactants (`BTMS-50 / Cetrimonium`) Safely', 'Testing True Wet Comb-Glide Slip Across Dense Coiled Swatches'],
    sum: 'Understanding why opposite positive-charge (`Cationic`) conditioners cling smoothly onto negatively charged wet hair creating magical effortless finger-detangling slip!',
    sec1: 'Ever wondered chemically WHY body lotion feels horrible as a hair detangler while true creamy Hair Conditioner turns dense knotted **4C coils butter-slippery inside 10 seconds?!** Electrical Charge Chemistry! Damaged or washed hair cuticles naturally carry a **Negative (`-`) electrical charge (`causing frizzy static flyaways!`)**. Shampoos clean negatively (`Anionic`), while true Hair Conditioners build with mild **Positively Charged (`Cationic` `+`) Conditioning Emulsifiers like `BTMS-50 (Behentrimonium Methosulfate)` or `Cetrimonium Chloride`**! Just like opposite magnets snapping smoothly together, **Cationic (`+`) molecules cling softly straight onto Negative (`-`) hair spots**, sealing lifted cuticles flat silky-smooth with weightless **Detangling Slip** even right AFTER water rinses away!',
    tblHeaders: ['Hair Formula Role', 'Electrical Charge', 'Action on Hair Shaft'],
    tblRows: [
      ['Cleansing Shampoo', 'Anionic (`-` Negative) e.g., Sodium Lauroyl Isethionate / Cocamidopropyl', 'Lifts dirt, gel & excess sebum cleanly away in rinse foam!'],
      ['Detangling Conditioner', 'Cationic (`+` Positive) e.g., BTMS-50 / Behentrimonium Chloride!', 'Clings smoothly onto damaged negative spots -> melts knots & kills frizz static!'],
      ['Slip Enhancer Helpers', 'Marshmallow Root, Slippery Elm, Light Silicones / Cetyl Alcohol', 'Coats strands gliding wide-tooth combs effortlessly tip-to-root!']
    ],
    sec2: '**Don’t let the word "Methosulfate" inside `BTMS-50` scare clients!** Unlike harsh stripping *Sodium Lauryl Sulfate (SLS)* detergents, **BTMS** is a silky mild **rapeseed-derived conditioning emulsifier** beloved by natural hair formulators worldwide!',
    takeaways: [
      'True hair conditioners rely on positively charged (cationic) conditioning emulsifiers that bond electrostatically to negatively charged hair cuticles.',
      'BTMS-50 acts as a gentle plant-derived cationic conditioning emulsifier—chemically completely distinct from harsh stripping sulfate detergents.'
    ],
    qs: [
      { q: 'What electrical chemistry principle enables specialized hair conditioners (containing cationic agents like BTMS-50) to smooth frizzy knots effortlessly even after rinsing with plain water?', opts: ['Turns hair magnetic iron', 'Positively charged (+) cationic conditioner molecules bind softly onto negatively charged (-) damaged cuticle sites, flattening scales and adding weightless comb slip', 'Freezes water solid', 'Saponifies black soap'], ans: 1, exp: 'Electrostatic attraction selectively targets weathered anionic hair zones for smooth durable lubrication.' },
      { q: 'How should an educated cosmetologist reassure a natural-hair client worried by seeing "Behentrimonium Methosulfate (BTMS)" on a moisturizing conditioner label?', opts: ['Agree it strips hair bald immediately', 'Explain accurately that BTMS is a gentle rapeseed-derived cationic conditioning agent giving silky detangling slip—completely unrelated to harsh anionic Sodium Lauryl Sulfate (SLS) cleansers', 'Tell them it is bleach', 'Scratch label off'], ans: 1, exp: 'Distinguishing mild cationic conditioning esters from stripping anionic sulfate salts counters common ingredient misconceptions accurately.' }
    ]
  },
  {
    w: 11,
    title: 'SS 2 Clinical & Formulation Practical: Preserved Lotion/Conditioner + Editorial Look',
    subs: ['Formulating 100 g Preserved O/W Hair Conditioner OR Preserved Body Cream cleanly', 'Executing Clean UV/Gel Cure OR Color-Corrected Studio Flash Makeup', 'Presenting Full Batch Record, INCI Label & NAFDAC-Ready Claims'],
    sum: 'Uniting SS 2 laboratory formulation mastery (`exact preservative pH, cationic conditioning, INCI batch label`) with clean studio aesthetic precision.',
    sec1: 'Demonstrate full SS 2 mastery across TWO synchronized stations: **Station A (Cosmetic Lab):** Weigh and emulsify cleanly a **100 g Preserved Cationic BTMS-50 Leave-In Conditioner OR pH-Checked O/W Body Cream** (`matching 72°C heat, <40°C preservative cool-down, final pH ~5.0, dark jar + printed INCI & Lot # label with ZERO illegal drug claims!`); AND **Station B (Aesthetic Clinic):** Complete either **Clean Zero-Skin-Contact UV Gel Cure OR Color-Corrected Studio Flash Makeup + 1-min Flash Check!** Assessors audit your **Batch Log + Sanitation + Skin-Safety Boundaries!**',
    tblHeaders: ['SS 2 Assessment Station', 'Core Evidence Audited', 'Zero-Tolerance Deduction'],
    tblRows: [
      ['Cosmetic Lab & Label', 'Weight in grams + <40°C preservative + pH strip ~5 + full INCI/Lot label', 'Adding tap water with zero preservative OR claiming "Cures eczema!"'],
      ['Aesthetic Clinic Execution', 'Zero wet gel touching cuticles OR clean orange-corrector spot blend + flash test', 'Curing gel onto raw skin OR using unsterilized communal wands!']
    ],
    sec2: '**"Every jar MUST match its Lab Notebook Lot Code (`e.g., BTMS-26-S2`)!"** Complete traceability from beaker straight to label distinguishes true cosmetic formulators from hobbyists!',
    takeaways: [
      'Complete SS 2 lab projects verify accurate gravimetric batching, pH-matched preservation, compliant INCI labeling, and clean clinical technique.',
      'Traceable batch codes linking physical jars directly to workshop formulation logs establish ready-to-scale manufacturing discipline.'
    ],
    qs: [
      { q: 'During the SS 2 Formulation Practical Audit, which combination satisfies every safety, preservation, and regulatory standard simultaneously?', opts: ['Pouring unpreserved aloe juice straight into cold shea butter labelled "Cures Psoriasis!"', 'Gravimetric emulsification -> cool-down <40°C addition of pH-matched broad-spectrum preservative -> verified pH ~5.0 -> Lot-coded bottle with honest cosmetic INCI label', 'Spoons of bleach mixed in kitchen', 'Curing wet gel over cuticles'], ans: 1, exp: 'Disciplined formulation logs, thermal preservative integrity, acidic skin pH, and compliant labeling form a cohesive quality loop.' },
      { q: 'Inspecting the companion UV Gel nail station during SS 2 clinical grading, which subtle detail proves deep allergy-prevention awareness?', opts: ['Flooding thick black gel layers straight across skin folds', 'Maintaining a razor-clean ~0.5 mm gel-free margin around living cuticles and wiping any stray gel completely off skin BEFORE UV/LED lamp curing', 'Filing natural plates paper-thin raw', 'Skipping acetone foil soak'], ans: 1, exp: 'Zero skin contact during monomer polymerization guards both client and technician from irreversible acrylate sensitization.' }
    ]
  },
  {
    w: 12,
    title: 'SS 2 Beauty & Cosmetology Synthesis & SS 3 R&D Capstone Launch',
    subs: ['Reviewing Preservative pH, Citrus Phototoxicity, HEMA Allergies & Diabetic Foot Care', 'Consolidating NAFDAC GMP, Truthful Cosmetic Claims, Salon HR & Cationic Slip', 'Previewing SS 3 Lab Stability Testing, Export Brands & WAEC Capstone'],
    sum: 'Closing SS 2 cleanly with clinical, formulation, and ethical mastery—launching straight into SS 3 cosmetic stability labs and WAEC capstones.',
    sec1: 'Reflect proudly on your remarkable SS 2 depth! Today you command **Broad-Spectrum Preservative pH Chemistry**, **IFRA Essential Oil & Phototoxic Citrus Limits**, **Silicone Microlink Balance**, **UV/LED Gel HEMA Allergy Shields**, **Diabetic Pedicure Safety**, **Studio Strobe Color Correction**, **NAFDAC GMP Retention Logs**, **Lawful Claim Copywriting**, and **Cationic BTMS Conditioning Physics**! In **SS 3**, you ascend to **Cosmetic Stability/Centrifuge Testing, Eco-Packaging, Luxury Salon Financial P&L, Film/Bridal Portfolio Shoots, Export Readiness & WAEC Practical Capstones!**',
    tblHeaders: ['SS 2 Mastery Milestone', 'Scientific / Clinical Anchor', 'Final Year (SS 3) Capstone'],
    tblRows: [
      ['Preservation & Toxicology', 'Vitamin E ≠ preservative; active pH windows; Citrus phototoxicity', 'Accelerated Freeze-Thaw & Centrifuge Lab Stability Testing!'],
      ['Clinical & Nail/Hair Ethics', 'Diabetic lukewarm care, zero Credo blades, clean HEMA cure, 6–8 wk links', 'Trichology Clinic Management & Zero-Waste Eco Packaging!'],
      ['GMP & Brand Governance', 'Retention samples, Batch Lot #, truthful cosmetic verbs, HR splits', 'Full Salon P&L Financial Plans, Export NAFDAC & WAEC Capstone!']
    ],
    sec2: 'Start collecting **100% pure clean glass jars, digital pH strips, and concise brand story drafts** gently ahead of SS 3—next year you assemble an authentic export-grade beauty portfolio!',
    takeaways: [
      'SS 2 unifies preservation science, toxicology, advanced clinical nail/foot precautions, NAFDAC GMP traceability, and team pay models.',
      'SS 3 translates full technical command into accelerated stability validation, financial P&L management, and graduate WAEC showcases.'
    ],
    qs: [
      { q: 'Which two distinct SS 2 safety principles protect clients respectively during (A) sunlit skincare routines and (B) relaxing spa pedicures?', opts: ['Applying raw lime oil outdoors + slicing heels with sharp metal Credo blades', 'Avoiding phototoxic cold-pressed citrus oils in daytime leave-on lotions + using strictly lukewarm water (<=37°C) and zero razor blades or corner digging on diabetic feet', 'Preserving water mists solely with Vitamin E + curing wet gel on cuticles', 'Using kitchen spoons on lye'], ans: 1, exp: 'Photo-protective toxicology and zero-trauma podiatric precautions eliminate avoidable acute consumer injuries cleanly.' },
      { q: 'Previewing SS 3 Beauty & Cosmetology, why does saving structured GMP batch records and retention jars in SS 2 pay off directly next year?', opts: ['Jars turn gold', 'SS 3 executes multi-week Stability Testing (temperature/freeze-thaw/pH drift) and WAEC capstone product portfolios built directly upon organized GMP batch logs', 'Eliminates shampooing', 'Replaces client consultations'], ans: 1, exp: 'Longitudinal batch traceability forms the exact experimental baseline for formal stability validation studies.' }
    ]
  }
];

const SS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Cosmetic R&D Stability Testing: pH Drift, Freeze-Thaw & Centrifuge Checks',
    subs: ['Why Emulsions Separating 3 Weeks Later Ruin Supermarket Trust!', 'Running 3-Cycle Freeze-Thaw Stress Tests (`-5°C <-> 40°C`) & Ink/Mold Checks', 'Measuring 12-Week Viscosity, Odor & pH Stability Curves'],
    sum: 'Validating cosmetic shelf stability scientifically before launching products onto Nigerian retail shelves using low-cost freeze-thaw and incubator checks.',
    sec1: 'Imagine proudly stacking 200 bottles of new Nigerian Lotion inside a pharmacy—only to get angry phone calls 4 weeks later saying ***"Water pooled on top, the cream smells sour, and it separated!"*** Professional R&D chemists run **Accelerated Stability Testing BEFORE selling Jar #1!** Even without a ₦10M lab centrifuge, run **Three Accessible Stability Tests**: **(1) Warm/Hot Stability Test:** Sit test jars smoothly at **`40°C–45°C` (`warm sunny-climate simulation`) for 4–8 weeks** checking weekly for oil weeping, watery pooling, colour fade, or pH shift (`drift > +/- 0.5 pH warns instability!` ); **(2) 3-Cycle Freeze-Thaw Shock:** Freeze jar 24 hrs -> thaw room temp 24 hrs -> warm 40°C 24 hrs (repeat **3×**—if smooth emulsion stays united, transport resilience rocks!); and **(3) Microbial Swab Dip-Slides** checking clean preserved formulas!',
    tblHeaders: ['Stability Stress Test', 'What Failure Exposes', 'Pass Standard'],
    tblRows: [
      ['40°C–45°C Warm Oven/Box (4–8 Wks)', 'Predicts 1-year Nigerian shelf separation & antioxidant fade quickly!', 'Zero oil layer, zero water syneresis, pH stays within +/- 0.5!'],
      ['3-Cycle Freeze-Thaw (`-5°C <-> 40°C`)', 'Tests emulsifier bond resilience during rough shipping freight', 'Returns silky unified texture smoothly without grainy separation!'],
      ['Microbial Dip-Slide / Challenge Check', 'Verifies preservative holds even against messy wet fingers dipping in!', 'Zero yeast/mold/bacterial colonies blooming on dip agar plates!']
    ],
    sec2: '**"NEVER ship untested Lot #1 straight onto retail shelves off Week-1 excitement!"** Wait calmly through a **2–4 week Freeze-Thaw + 40°C heat test**—saving your brand’s hard-earned name!',
    diagram: 'beauty-salon-sterilization',
    takeaways: [
      'Accelerated 40°C–45°C storage checks and 3-cycle freeze-thaw stress tests expose weak emulsification long before retail spoilage.',
      'Monitoring periodic pH drift (+/- 0.5 maximum tolerance) and microbial dip-slides validates true preservative durability cleanly.'
    ],
    qs: [
      { q: 'Before placing 300 newly formulated moisturizing lotion bottles into commercial Nigerian pharmacies, what low-cost R&D stress test quickly exposes weak emulsifiers likely to separate on warm retail shelves?', opts: ['Shaking one jar 5 seconds and guessing', 'Running multi-week 40°C–45°C warm stability checks plus 3-cycle Freeze-Thaw thermal shocks while monitoring pH drift and visual unity', 'Adding triple perfume', 'Storing dark inside freezer only'], ans: 1, exp: 'Elevated kinetic thermal cycling accelerates phase-separation failure modes deterministically prior to distribution.' },
      { q: 'During an 8-week accelerated stability check on a preserved body cream, noticing pH jumping sharply from pH 5.2 up to pH 7.4 alongside thin watery separation alerts the formulator to what risk?', opts: ['Cream grew extra vitamins', 'Chemical breakdown or microbial metabolic shift—rendering acid-dependent preservatives inactive and demanding full formula rework before launch', 'Bottles shrank nicely', 'Oil turned pure water'], ans: 1, exp: 'Substantial pH drift signals chemical hydrolysis or microbial degradation breaching preservative thresholds.' }
    ]
  },
  {
    w: 2,
    title: 'Managing Trichology & Healthy Hair Growth Clinics Ethically',
    subs: ['Designing Structured 12-Week Client Scalp Photography & Moisture Logs', 'Partnering Smoothly With Dermatologists & Nutritionists (`Iron / Ferritin / Vitamin D Links!`)', 'Never Selling False "7-Day Edge-Miracles" — Evidence-Based Regimens'],
    sum: 'Operating ethical holistic hair-restoration consultations linking gentle salon regimens seamlessly with medical blood-panel root causes (`iron deficiency, thyroid, CCCA`).',
    sec1: 'Hair grows from living scalp blood vessels inside the body—NO magic bottle rubbed outside heals internal **Iron-Deficiency Anemia (`low Ferritin` — massively common in young Nigerian women!)** or autoimmune thyroid imbalance! Stand apart as a wise **Cosmetic Trichology Advisor**: **(1) Conduct Thorough Intake:** Ask gently about **recent childbirth (`Postpartum Telogen Effluvium` resolves naturally!), tight hairstyles, fever, sudden weight shifts & anemia fatigue**; **(2) Standardized Progress Photos:** Take crisp identical overhead crown/temple photos under identical bright room lamps at **Week 1, Week 6 & Week 12** (`never stretch heads or lie with tilted mirrors!` ); **(3) Partner Ethically With Local Doctors:** Suggest polite medical blood-test checkups (`Ferritin, Vitamin D, Thyroid`) alongside gentle **Low-Tension Styles + Balanced Hydration + Clean Scalp Hygiene!**',
    tblHeaders: ['Hair Thinning Clue', 'Likely Underlying Trigger', 'Ethical Clinic Support'],
    tblRows: [
      ['Sudden Diffuse Shedding 3–4 Mos Post-Baby / Typhoid', 'Telogen Effluvium (temporary resting shock phase)', 'Reassure calmly! Gentle low-manipulation care + protein nutrition—normalizes smoothly in 6 mos!'],
      ['Chronic Fatigue + Pale Nails + Thin Ponytail', 'Possible Low Iron / Ferritin or Nutritional Deficit', 'Refer warmly to doctor for simple blood panel alongside protective gentle trims!'],
      ['Smooth Shiny Scarred Temple/Crown', 'Advanced Traction / CCCA Scarring', 'Immediate tension/chemical STOP + swift Dermatologist prescription intervention!']
    ],
    sec2: '**"Honest Week-1 vs Week-12 identical lighting scalp photography"** proves genuine steady recovery clearly without lying behind blurry wigs or thick black hair-fiber spray tricks!',
    takeaways: [
      'Internal triggers including postpartum recovery, febrile stress, or low iron ferritin drive hair shedding that external oils alone cannot cure.',
      'Combining gentle low-tension regimens with standardized lighting progress photos and polite physician referrals defines ethical hair clinics.'
    ],
    qs: [
      { q: 'A young mother arrives terrified 3 months after childbirth because handfuls of full-length white-bulb hairs shed daily during washing despite healthy scalp skin. How should a knowledgeable cosmetologist respond?', opts: ['Sell an expensive harsh ₦80,000 chemical scalp peel claiming permanent cure', 'Reassure her kindly about normal temporary Postpartum Telogen Effluvium hair cycling, advise ultra-gentle low-tension styles and nutrition, and refer to her doctor only if shedding persists unusually long', 'Relax hair immediately twice', 'Shave scalp with dry razor'], ans: 1, exp: 'Postpartum estrogen shifts synchronize resting follicles into temporary normal shedding that recovers spontaneously.' },
      { q: 'Why do reputable healthy-hair clinics ask clients experiencing persistent unexplained shedding plus pale nails and fatigue to request an Iron/Ferritin check from a doctor?', opts: ['Ferritin dyes hair darker black', 'Low systemic iron stores starve rapidly dividing hair matrix cells of oxygen/building blocks—no external scalp oil can replace deficient internal iron', 'Iron makes combs magnetic', 'Eliminates shampoo'], ans: 1, exp: 'Optimal follicular matrix mitosis relies critically upon adequate systemic serum ferritin and micronutrient reserves.' }
    ]
  },
  {
    w: 3,
    title: 'Salon Financial Engineering: Profit & Loss (P&L), Utilization & Break-Even',
    subs: ['Calculating Chair Utilization Rate (`Empty Tuesday Hours vs Sold Hours!`)', 'Separating Gross Revenue From Real Net Profit (`Rent + Solar + Backbar + Payroll`)', 'Boosting Average Ticket Value Ethically via High-Margin Add-On Treatments'],
    sum: 'Engineering profitable salon economics—calculating daily chair break-even targets and increasing calm Tuesday revenue through ethical steam add-ons.',
    sec1: 'A full bustling Saturday followed by a dead silent Tuesday ruins careless salons! Master **Three Key Salon Financial Numbers**: **(1) Monthly Break-Even Cost:** Add `Rent + Solar/Fuel + Staff Base Salaries + Backbar Restock + Taxes` (`say ₦360,000/month` = **`₦14,400/working day` BEFORE making ₦1 profit!**); **(2) Chair Utilization %:** Track actual paid booked hours vs empty idle open hours (`offer smart "Tuesday/Wednesday Off-Peak Deep-Steam Student Specials" filling quiet mornings!` ); and **(3) Average Ticket Lift:** Ethically suggest a **15-minute ₦3,500 Deep Hydrating Steam Mask or Brow Tidy** while a client sits washing—adds joyful value while multiplying net chair profitability effortlessly!',
    tblHeaders: ['Salon Finance Metric', 'Formula / Meaning', 'Smart Action'],
    tblRows: [
      ['Daily Break-Even Point', 'Monthly Fixed Costs ÷ Active Working Days (e.g., 25 days)', 'Know exact daily target needed strictly to cover shop overhead!'],
      ['Off-Peak Utilization Boost', 'Paid Hours ÷ Total Available Chair Hours × 100%', 'Run gentle Tuesday morning loyalty bundles filling dead weekday chairs!'],
      ['Backbar Product Leak Guard', 'Keep Shampoo/Conditioner usage strictly <= 8%–10% of service fee!', 'Install measured pump dispensers stopping sloppy half-bottle pours!']
    ],
    sec2: '**Put measured `5 mL` pump tops onto giant salon backbar shampoo & conditioner gallons!** Stopping hurried apprentices from dumping giant ₦1,500 handfuls per wash saves **₦50,000+ silently every quarter!**',
    takeaways: [
      'Knowing daily break-even costs and filling quiet Tuesday–Wednesday weekday capacity stabilizes salon cash flow beyond weekend peaks.',
      'Calibrated pump dispensers and helpful add-on treatments keep backbar product percentages low and boost average client ticket margins.'
    ],
    qs: [
      { q: 'If a salon’s total monthly fixed overhead (rent, power, base salaries, Wi-Fi, water) equals ₦350,000 across 25 operating days per month, roughly how much daily Gross Margin must the shop clear simply to break even before profit?', opts: ['₦2,000', '₦14,000 per day (₦350,000 ÷ 25)', '₦100,000', '₦350,000 daily'], ans: 1, exp: 'Dividing fixed monthly operating costs by active operating days establishes clear daily financial survival baselines.' },
      { q: 'How does fitting measured 5 mL pump dispensers onto salon wash-station shampoo gallons immediately strengthen business profitability?', opts: ['Turns conditioner thicker', 'Eliminates wasteful accidental glug-pouring by busy assistants, locking backbar supply costs sustainably below ~8%–10% of wash fees', 'Makes hair grow triple fast', 'Replaces running water'], ans: 1, exp: 'Portion metering directly controls variable consumable shrinkage across high-frequency wash services.' }
    ]
  },
  {
    w: 4,
    title: 'Eco-Beauty & Sustainable Salons: Refills, Biodegradable Glitter & Zero Waste',
    subs: ['Offering Bring-Back Refill Discounts on Heavy Glass Shea & Oil Bottles', 'Swapping Microplastic Polyester Festival Glitters for Plant Cellulose Biodegradable Shimmer!', 'Safe Hazardous Chemical Waste & Water Stewardship in Salons'],
    sum: 'Pioneering green eco-friendly Nigerian beauty practices—refillable glass packaging, microplastic-free glitters, and clean hair-oil waste sorting.',
    sec1: 'Modern global buyers actively reject mountains of single-use plastic glitter and unrecyclable foil pouches! Lead clean green Nigerian beauty smoothly: **(1) Glass Bottle Refill Loyalty:** Reward clients **₦500–₦1,000 discount** bringing clean empty glass bottles back for **Sanitized Refills** (`cuts bottle cost 35% and locks lifelong repeat habits!` ); **(2) Biodegradable Plant Glitter:** Swap shiny cut plastic polyester festival glitter (`never biodegrades in Nigerian rivers!`) smoothly for **Eucalyptus-Cellulose Biodegradable Glitter** or natural coated Mica minerals; and **(3) Hair-Clipping Compost / Oil Containment:** Sweep clean **un-dyed natural hair clippings** nicely into organic garden nitrogen mulch, while keeping leftover ammonia dye bowls OUT of storm gutters!',
    tblHeaders: ['Eco-Salon Initiative', 'Sustainability Impact', 'Business Advantage'],
    tblRows: [
      ['Sanitized Refill Discount', 'Cuts virgin glass/plastic waste sharply', 'Hooks loyal returning clients straight back into your store monthly!'],
      ['Cellulose Biodegradable Glitter / Mica', 'Eliminates persistent ocean/river microplastic pollution', 'Softer rounded edges safer around delicate eyelids too!'],
      ['Safe Dye Bowl Neutralize/Dispose', 'Protects local community boreholes & drains from peroxide/ammonia', 'Clean professional shop smell & greener municipal compliance!']
    ],
    sec2: '**NEVER pour whole half-mixed cups of unused raw peroxide hair dye straight out onto sandy compound soil near water boreholes!** Mix ONLY exact measured grams needed per client (`zero leftover waste + lower cost!`)!',
    takeaways: [
      'Offering clean bottle refill discounts slashes packaging overheads while locking loyal recurring customer visits.',
      'Measuring exact hair-dye bowl quantities per client minimizes leftover chemical drainage and protects surrounding soil and groundwater.'
    ],
    qs: [
      { q: 'How does introducing a "Clean Bottle Return & Refill Discount" strengthen both environmental sustainability AND customer retention for a Nigerian skincare brand?', opts: ['Forces dirty unwashed sharing', 'Slashes repetitive glass/PET bottle procurement waste while incentivizing customers to return reliably back to the brand’s own counters monthly', 'Melts labels', 'Eliminates preservatives'], ans: 1, exp: 'Closed-loop container returns lower marginal packaging expense while reinforcing habitual repeat purchasing.' },
      { q: 'Beyond protecting local drains and community groundwater, what immediate cost benefit comes from weighing exact modest dye quantities in bowls rather than mixing huge excess leftovers?', opts: ['Makes hair dye dry faster', 'Cuts expensive chemical color/developer product waste dramatically on every single appointment', 'Turns dark dyes lighter', 'Eliminates patch tests'], ans: 1, exp: 'Precision per-service dispensing directly improves colour-service gross margins alongside cleaner waste stewardship.' }
    ]
  },
  {
    w: 5,
    title: 'Editorial, Film & Special-Effects (SFX) Prosthetic Makeup Careers',
    subs: ['Nollywood & Theatre Film Continuity Sheets (`Matching Scars/Lipstick Across 14 Days!`)', 'Safe Scar Wax, Gelatin, Water-Activated Body Paints & Silicone Adhesives', 'Why Never Use Industrial Superglue or Non-Cosmetic Paint on Actor Skin!'],
    sum: 'Exploring booming Nollywood film/TV beauty careers—continuity binders, sweat-proof theatre makeup, and skin-safe SFX prosthetics.',
    sec1: 'Nigeria’s **Nollywood film industry** hires skilled continuity and SFX makeup artists constantly! Discover **Two Essential Film-Set Rules**: **(1) Continuity Bible (`"Same Wound, Same Day!"`):** Movies shoot out of chronological order (`Scene 45 on Monday; Scene 46 three weeks later!` )—log **exact lip liner code, eyebrow shade, blush brush, AND crisp ruler photos of every fake scratch/bandage** inside a tidy set Continuity Binder so bruised heroes don’t magically heal or switch cheeks between cuts! **(2) Skin-Safe SFX Only:** Build wounds strictly with **Cosmetic Scar Wax, Spirit Gum/Pros-Aide, Edible Gelatin/Glycerin & FDA-Grade Water/Alcohol Body Paints**—**NEVER glue prosthetic masks or paint actor faces with hardware-store acrylic wall paint or instant Superglue!**',
    tblHeaders: ['Film / Stage Skill', 'Set Execution', 'Dangerous Amateur Blunder'],
    tblRows: [
      ['Continuity Logbook', 'Snap sharp close-up phone photos + write exact lipstick/scar widths daily', 'Actor’s forehead bruise hops mysteriously from left to right eye mid-fight!'],
      ['Safe SFX Adhesives', 'Skin-safe Pros-Aide / Spirit Gum + dedicated oil adhesive remover', 'Hardware-store contact cement or toxic Superglue burning eyelids shut!'],
      ['High-Definition Camera Blend', 'Airbrush/stipple thin translucent skin textures matching actors’ ears/necks', 'Thick chalky mask lines glowing painfully obvious under 4K cinema lenses!']
    ],
    sec2: 'Pack clean **un-scented wet wipes, lip balm, blotting tissue & tiny powder touch-up puffs** inside a neat shoulder waist-pouch on set—standing calm beside directors between **"Cut!" and "Action!"**!',
    takeaways: [
      'Film continuity sheets and calibrated reference photos maintain identical makeup and wound placement across non-sequential shooting days.',
      'Special-effects artistry strictly mandates cosmetic-grade Pros-Aide, scar wax, and skin paints rather than toxic industrial adhesives or wall paints.'
    ],
    qs: [
      { q: 'On a multi-week Nigerian Nollywood movie set where scenes are filmed out of story order, why does the lead makeup artist keep a detailed daily "Continuity Binder" with close-up photos?', opts: ['Sells selfies cleanly', 'Ensures exact lipstick shades, beard trim levels, and fake SFX bruises stay 100% consistent seamlessly between back-to-back story cuts filmed weeks apart', 'Replaces script pages', 'Cleans sponges'], ans: 1, exp: 'Temporal visual continuity tracking prevents jarring aesthetic discrepancies across edited film sequences.' },
      { q: 'Why MUST film and costume makeup artists strictly use skin-safe Pros-Aide, Spirit Gum, and cosmetic body paints instead of hardware acrylic wall paint or industrial superglue?', opts: ['Wall paint shines mildly', 'Industrial paints and cyanoacrylate glues release toxic solvents, trigger violent chemical burns/blisters, and lock pores dangerously when worn under hot stage lights', 'Superglue washes off with water', 'Cosmetic paint weighs triple'], ans: 1, exp: 'Dermatologically vetted theatrical materials safeguard skin barrier integrity under intense heat and prolonged wear.' }
    ]
  },
  {
    w: 6,
    title: 'Scaling Authentic Nigerian Botanical Brands Globally (Export & Packaging)',
    subs: ['Understanding Fair-Trade Nigerian Shea Co-ops (`Women’s Cooperatives Across Kwara/Niger/Oyo`)', 'Meeting EU/US/ECOWAS Micro-Counts, Batch Certificates of Analysis (`CoA`) & Barcodes', 'Building Pride Around Made-in-Nigeria Value-Added Finished Cosmetics!'],
    sum: 'Transforming raw bulk Nigerian exports (`raw Shea nuts`) cleanly into high-value packaged Nigerian beauty brands earning global retail shelves.',
    sec1: 'For decades, raw Nigerian **Shea Nuts & Cocoa Pods** shipped out cheap in burlap sacks while foreign European factories whipped them into luxury jars sold back to Nigeria at **20× markup!** You are the generation keeping that **value-added wealth right inside Nigeria cleanly!** To export finished packaged Nigerian cosmetics globally, master **Four Export Readiness Pillars**: **(1)** Partner ethically with transparent **Women’s Shea Harvesting Cooperatives** paying fair living bonuses; **(2)** Pair genuine **Batch Certificates of Analysis (`CoA` testing microbial cleanliness & pure moisture limits)** with **GS1 Scannable Retail Barcodes**; **(3)** Meet strict destination **INCI & Allergen Labeling**; and **(4)** Seal tamper-evident neck bands smoothly under **Leak-Proof Shrink Sleeves** for international air freight!',
    tblHeaders: ['Export Upgrade Step', 'Global Requirement', 'Economic Impact for Nigeria'],
    tblRows: [
      ['Value-Added Bottling Here', 'Export finished jarred creams/soaps vs raw crushed agricultural nuts', 'Retains 5×–15× higher jobs, taxes & skilled manufacturing wealth domestically!'],
      ['Tamper-Evident Seals + GS1', 'Heat-shrunk neck security band + official scannable GTIN/EAN barcode', 'Stops mid-freight leaks & unlocks international retail supermarkets cleanly!'],
      ['CoA Lab Testing & Ethical Co-ops', 'Microbial/stability CoA sheet + verified women’s co-op provenance story', 'Builds fierce authentic luxury prestige across London, US & diaspora shelves!']
    ],
    sec2: '**Use clean Leak-Proof Induction Foil Liners** inside export jar caps—cargo holds experience sudden low air pressure aloft that pops unsealed plastic cream lids open cleanly at 35,000 feet!',
    takeaways: [
      'Processing and bottling finished botanical cosmetics inside Nigeria retains dramatically higher economic value than exporting raw agricultural nuts.',
      'Export compliance relies on leak-proof induction cap seals, GS1 barcodes, accurate INCI allergen declarations, and verified laboratory CoA testing.'
    ],
    qs: [
      { q: 'Why do global cosmetic exporters install induction-sealed foil liners or tamper-evident bands cleanly onto finished Nigerian Shea lotion and oil bottles before air shipping?', opts: ['Hides colour flaws', 'Prevents messy mid-flight cargo leaks caused by lower cabin air pressure and assures retail buyers zero jar tampering occurred during transit', 'Adds citrus scent', 'Replaces preservatives'], ans: 1, exp: 'Hermetic barrier seals withstand barometric freight swings while providing verifiable consumer safety assurance.' },
      { q: 'What major national economic advantage grows when Nigerian cosmetology graduates process raw Shea and Black Soap domestically into certified packaged finished exports instead of shipping raw unrefined agricultural bags?', opts: ['Increases burlap bag taxes', 'Captures high-value manufacturing margins, youth/women co-op employment, branding equity, and skilled laboratory jobs locally within Nigeria', 'Lowers product quality', 'Eliminates NAFDAC rules'], ans: 1, exp: 'Domestic value-addition retains multiplied industrial profit and branding ownership inside local communities.' }
    ]
  },
  {
    w: 7,
    title: 'Client Diversity & Inclusive Textured Beauty (All Ages, Skin & Abilities)',
    subs: ['Serving Silver/Grey Mature Hair (`Course Brittle Melanin-Free Strands`) Smoothly', 'Adapting Low-Heat/Non-Irritating Care for Post-Chemotherapy & Sensitive Clients', 'Designing Wheelchair-Accessible Salon Basins & Compassionate Reception'],
    sum: 'Expanding compassionate clinical skill across ageing silver hair, gentle post-medical recovery regrowth, and wheelchair-friendly salon design.',
    sec1: 'True beauty leadership welcomes **every age, texture, and mobility respectfully!** Learn two heartwarming inclusive niches often ignored: **(1) Mature Silver/Grey Hair (`Melanin-Free Keratin`)** loses natural sebum rapidly and absorbs **yellow cigarette/hard-water/high-heat stains fast**—use mild **Purple Toning Shampoos gently once monthly** (`keeps silver sparkling bright snow-white!`), rich creamy moisture, and **LOW flat-iron temps (`<= 160°C`—scorching hot irons turn grey hair irreversibly fried yellow!)**; **(2) Gentle Wheelchair & Post-Medical Accessibility:** Keep **clear 90 cm wide aisles**, offer **portable front-tilt neck trays OR hydraulic sliding wash chairs** so wheelchair users wash hair comfortably WITHOUT painful transfers, and treat delicate post-illness baby-soft regrowth with fragrance-free patience!',
    tblHeaders: ['Inclusive Client Group', 'Unique Hair / Skin Need', 'Compassionate Adaptation'],
    tblRows: [
      ['Mature Silver/Grey Hair', 'Coarser dry cuticle; yellows easily under hot irons > 165°C!', 'Low heat (< 160°C) + extra rich moisture + gentle monthly Violet wash!'],
      ['Post-Illness Delicate Regrowth', 'Ultra-tender scalp & thin baby-fine soft curl texture', 'Zero tight tension, fragrance-free soothing wash & soft silk scarves!'],
      ['Wheelchair Mobility Clients', 'Tight cramped steps & fixed high backwash bowls block access', '90 cm clear aisle paths + portable front wash tray / accessible hydraulic station!']
    ],
    sec2: '**"Never use blazing `210°C` heat on snow-white or silver hair!"** High iron heat permanently scorches crisp white keratin **ugly burnt cigarette-yellow** in ONE single pass!',
    takeaways: [
      'Melanin-free silver/grey hair scorches irreversibly yellow under high flat-iron heat, requiring cool gentle thermal limits (< 160°C) and rich moisture.',
      'Wheelchair-clear aisles and gentle low-irritation post-medical protocols allow salons to serve every community member with dignity.'
    ],
    qs: [
      { q: 'Why must cosmetologists drop flat-iron and blow-dryer heat temperatures significantly lower (typically <= 150°C–160°C) when styling crisp natural silver or grey hair?', opts: ['Silver hair melts into liquid mercury', 'Melanin-free grey keratin turns irreversibly scorched yellow-amber under excessive heat alongside drier natural cuticle elasticity', 'Purple shampoo explodes', 'Coils vanish instantly'], ans: 1, exp: 'Absence of photoprotective melanin increases oxidative keratin yellowing cleanly under thermal stress.' },
      { q: 'What simple thoughtful equipment option lets a wheelchair-using salon client enjoy relaxing hair washing comfortably without risky strenuous chair transfers?', opts: ['Refuse wash appointments completely', 'Maintain clear 90 cm aisle access alongside an ergonomic portable front-reclining wash tray or wheelchair-accessible height-adjustable wash sink', 'Wash cold over garbage cans', 'Use heavy dry bleach only'], ans: 1, exp: 'Barrier-free spatial clearance and adaptable basin ergonomics uphold independent dignified accessibility cleanly.' }
    ]
  },
  {
    w: 8,
    title: 'WAEC / NECO Beauty & Cosmetology Theory Revision I',
    subs: ['Reviewing Sanitation vs Disinfection vs Sterilization + Bloodborne Rules', 'Revising Hair Layers, Porosity, Relaxer pH & PPD Patch Testing', 'Checking Emulsion Chemistry, Preservative Windows & Cosmetic vs Drug Claims'],
    sum: 'Comprehensive WAEC/NECO theory revision tying clinical safety, hair chemistry, and formulation science tightly to official marking schemes.',
    sec1: 'Walk straight into external WAEC/NECO exams commanding **exact technical marking keywords!** Review high-yield exam pairings crisply: **(1) Sanitation/Cleaning** (`removes soil/oil BEFORE disinfection`) vs **Disinfection** (`Barbicide/EPA kills active fungi/bacteria/viruses`) vs **Sterilization** (`Autoclave kills tough endospores`); **(2) Lye (`Sodium Hydroxide`, faster clean rinse) vs No-Lye (`Calcium/Guanidine`, mineral buildup needing Chelating wash)** + **Pink-to-White Neutralizing Proof**; **(3) `O/W` vs `W/O` Emulsions** + **Vitamin E ≠ Preservative!** + **Broad-Spectrum Preservatives (`< 40°C` cool-down + `pH <= 5.5` for acid systems)**; and **(4) Mandatory 48-Hr PPD Patch Test!** Write clean arrowed definitions and practical hospital/salon examples cleanly!',
    tblHeaders: ['High-Yield WAEC Contrast', 'Item A', 'Item B'],
    tblRows: [
      ['Antioxidant vs Preservative', 'Vitamin E — slows oil rancidity ONLY', 'Phenoxyethanol/Geogard — blocks lethal bacteria/mold in water!'],
      ['Shedding vs Breakage', 'Telogen full strand + white root bulb', 'Dry snapped mid-shaft fragment with zero bulb'],
      ['Cosmetic vs Drug Claim', 'Softens / cleanses / brightens appearance', 'Cures eczema / heals disease / regrows scarred dead follicles!']
    ],
    sec2: 'Read every multi-part exam question carefully: when asked *"Explain why soapy washing precedes Barbicide soaking"*, name **"organic lipid/oil biofilm physically shields microbes and deactivates chemical disinfectants"** cleanly!',
    takeaways: [
      'Mastering clear distinctions between cleaning, disinfection, sterilization, antioxidants, and antimicrobial preservatives captures maximum theory credit.',
      'Supporting definitions with concrete physiological or chemical mechanisms (e.g., disulfide cleavage, pH indicators, lipid films) aligns with WAEC marking keys.'
    ],
    qs: [
      { q: 'In WAEC/NECO Beauty & Cosmetology examinations, why does answering "Vitamin E stops oil rancidity ONLY whereas broad-spectrum preservatives kill water-borne bacteria and mold" earn full chemical precision marks?', opts: ['Both mean identical water cleaning', 'Clearly differentiates lipid Oxidation defense (antioxidants) from aqueous Microbial proliferation control (preservatives)', 'Vitamin E melts plastic jars', 'Preservatives dye lotions purple'], ans: 1, exp: 'Functional distinction directly exposes the top cosmetic formulation safety misconception.' },
      { q: 'When explaining why Sodium Hydroxide ("Lye") or Guanidine Hydroxide ("No-Lye") relaxer retouches require Color-Indicator Neutralizing Shampoo afterward, which key chemical fact unlocks full marks?', opts: ['Shampoo makes hair curly again', 'Acids safely drop hair pH from caustic ~13 back down near pH ~4.5–5.5, with pink indicator suds proving remaining alkali until turning pure white', 'Removes dust only', 'Permanently dyes roots black'], ans: 1, exp: 'Explicit acid-base pH restoration linked to visual phenolphthalein colour verification captures complete chemical explanation points.' }
    ]
  },
  {
    w: 9,
    title: 'WAEC / NECO Beauty & Cosmetology Practical Sprint II',
    subs: ['Timed Full Setup: Sanitized Trolley, Clean Draping, Diagnosis & Execution', 'Demonstrating Hygienic Comb Drop Protocol, Safe Razor/Clipper Turnover & Mask Blend', 'Final Clean Breakdown & Verbal Safety Rationale'],
    sum: 'Full timed mock practical drilling exam poise across draping, safe tool handling, natural/bridal execution, and spotless cleanup.',
    sec1: 'Own the WAEC/NECO practical floor with calm visible hygiene! Follow our crisp **5-Checkpoint Practical Flow**: **(1) Handwash & Sanitize Bench** right before assessor’s eyes; **(2) Consult & Drape** (`disposable Neck Strip folded over Cape!`); **(3) Clean Service Execution** (`if ANY comb drops onto floor -> straight into Dirty Bin, wash hands, grab fresh spare! Zero wet gel on skin; zero damp flat ironing! Mix facial masks/bleaches cleanly using wooden spatulas rather than bare dipped fingers!`); **(4) Final Wipe & Floor Sweep**; and **(5) Soapy Brush -> 10-Min Barbicide -> Neatly Packed Clean Kit!**',
    tblHeaders: ['Timed Mock Practical Gate', 'Examiner High-Score Signal', 'Critical Failure Trap'],
    tblRows: [
      ['Product Scooping Hygiene', 'Use clean disposable wooden/stainless spatulas scooping creams out of jars!', 'Digging bare fingers directly inside communal cream/mask jars!'],
      ['Hand Sanitation Rhythm', 'Sanitize visibly BEFORE touching client, AFTER dropped tools, AFTER cleanup', 'Touching hair/shoes/phone then straight onto client’s open facial cheeks!'],
      ['Clean Workstation Exit', 'Clean swept floor, labelled upright capped bottles, soaked disinfected combs', 'Sticky jars left uncapped atop hair-strewn towels!']
    ],
    sec2: '**Use disposable wooden spatulas (tongue depressors) or clean metal spatulas EVERY TIME you scoop cream, wax, or clay masks out of jars**—NEVER poke bare fingers into communal client jars!',
    takeaways: [
      'Always scoop facial creams, masks, and waxes cleanly with sanitized spatulas rather than dipping bare fingers into communal jars.',
      'Visible hand hygiene, immediate dropped-tool isolation, swept floors, and full post-service sanitation secure top practical marks.'
    ],
    qs: [
      { q: 'During an external Beauty & Cosmetology practical assessment, how should a candidate extract facial cleanser or soothing clay mask from a multi-use studio jar onto their mixing bowl?', opts: ['Scoop generously straight out using bare fingers', 'Use a clean sanitized stainless or single-use wooden spatula onto a clean dish without touching jar contents directly with fingers', 'Pour onto floor towel first', 'Dip used facial sponge inside jar'], ans: 1, exp: 'Spatula extraction isolates bulk product jars completely from skin flora contamination.' },
      { q: 'Which trio guarantees zero unexpected hygiene point deductions during timed WAEC/NECO salon practical exams?', opts: ['Reusing neck strips, scooping masks with thumbs, and picking floor combs back up', 'Handwashing before touching client, disposable neck strip + clean spatula scooping, and locking any floor-dropped tool immediately into the Used/Dirty bin', 'Ironing damp hair fast', 'Covering green nails calmly'], ans: 1, exp: 'Consistent aseptic barriers throughout preparation, application, and recovery protect marks completely.' }
    ]
  },
  {
    w: 10,
    title: 'SS 3 Capstone Portfolio Build: Product Line + Clinical Look Showcase',
    subs: ['Completing Stability-Checked 3-SKU Nigerian Beauty Mini-Line (`e.g., Cleanser, Cream, Hair Oil`)', 'Executing Coordinated Live Model Look (`Healthy Hair Style + Editorial/Bridal Makeup`)', 'Assembling Complete GMP Binder, COGS Sheet & Safe Brand Story'],
    sum: 'Uniting cosmetic R&D formulation (`3 tested products with Lot numbers and INCI labels`) alongside a polished live hair & makeup look.',
    sec1: 'Showcase your 6-year mastery cleanly inside ONE cohesive **SS 3 Cosmetology Capstone Portfolio**! Build **Two Connected Pillars**: **(1) Formulated 3-SKU Nigerian Beauty Mini-Line** (`e.g., Buffered Gentle Cleanser + Preserved pH-5 Shea Lotion + Dry-Herb Rosemary Scalp Oil`) backed by **Exact Mass-Percentage Formulas, 3-Cycle Stability Notes, Full Compliant INCI Labels & Honest COGS Margins**; AND **(2) Live Model Aesthetic Look** (`flawlessly neat glueless wig/protective coil style + flash-tested color-corrected makeup!`), keeping every brush, spatula, and neck strip spotless at your booth!',
    tblHeaders: ['Capstone Portfolio Element', 'Required Evidence', 'Assessor Standard'],
    tblRows: [
      ['3-SKU Tested Product Suite', 'Cleanly sealed amber/opaque bottles + Lot # + full INCI + pH proof', 'Zero unpreserved water claims; zero illegal medical cure copy!'],
      ['Live Model / Mannequin Look', 'Flash-tested sweat-proof makeup OR seamless ventilated glueless hair look', 'Healthy edge protection (zero traction tension!) + hygienic disposable wands!'],
      ['GMP & Finance Binder', 'Full gram formula sheet + Freeze-Thaw logs + Break-Even / Retail Pricing', 'Demonstrates readiness for real NAFDAC scale-up & salon profitability!']
    ],
    sec2: '**Run a quick 5-second rear-camera Flash Test on your live model AND double-check batch lot dates matching your binder 24 hours ahead**—total calm polish!',
    takeaways: [
      'A graduate cosmetology capstone unites verified stable formulations, compliant INCI/GMP records, hygienic live styling artistry, and sound business pricing.',
      'Transparent batch stability logs and lawful cosmetic claims prove complete readiness for commercial industry entry.'
    ],
    qs: [
      { q: 'What unified evidence inside an SS 3 Beauty & Cosmetology Capstone Binder proves true readiness to launch a lawful commercial Nigerian skincare brand?', opts: ['A jar of raw butter with zero label', 'Mass-percentage gram formulas, <40°C preservative cool-down & pH logs, Freeze-Thaw stability check records, honest INCI labels, and clear retail/COGS pricing', 'Promises to cure baldness in 3 days', 'Uncapped water aloe tea'], ans: 1, exp: 'Verifiable scientific stability, regulatory labeling, and unit economics validate real enterprise readiness.' },
      { q: 'Alongside a formulated skincare suite, how does the live hair/makeup portion of the SS 3 capstone verify unshakeable clinical hygiene ethics?', opts: ['Applying wet gel onto fingers and heavy edge glue', 'Displaying tension-safe glueless edge protection, single-use eye/lip applicators, clean spatula scoops, and flash-tested seamless blending', 'Sharing communal mascara wands', 'Leaving dropped brushes on chair'], ans: 1, exp: 'Consistent infection control and zero-trauma styling reflect authentic client stewardship.' }
    ]
  },
  {
    w: 11,
    title: 'External Jury Showcase & Comprehensive Studio Sterilization Reset',
    subs: ['Presenting Science, Ethics & P&L Confidently in 3-Minute Defence', 'Executing Deep End-of-Year Autoclave/Barbicide Reset & Oil Clipper Storage', 'Handing Over Clean Labelled Lab Beakers & Inventory to SS 2'],
    sum: 'Defending capstones calmly before external assessors while restoring beauty studios, clippers, and formulation glassware sparkling clean.',
    sec1: 'Own the exhibition floor warmly! Deliver a crisp **3-minute Capstone Pitch**: *(1) Client Need & Botanical Heritage -> (2) Preservation/pH/Safety Engineering -> (3) Stability Proof & Honest Retail Margin!* When applause fades, honor your studio home: **empty and dry all Barbicide glass jars (`never leave stagnant murky disinfectant sitting 3 months over summer!`), scrub silicone brushes clean & dry flat, oil stainless shears and clipper blades lightly against coastal rust, verify digital pH probes sit stored moist inside proper KCl electrode storage cap solution (`NEVER let glass pH bulbs dry crisp!`), and lock unused oils cool and dark!**',
    tblHeaders: ['End-of-Term Studio Reset', 'Pro Care Detail', 'Why Essential'],
    tblRows: [
      ['pH Meter Electrode Cap', 'Store glass probe tip inside KCl Storage Solution (NEVER distilled water or bone dry!)', 'Dried-out pH meter glass bulbs read wildly wrong forever!'],
      ['Barbicide & Autoclave', 'Empty, scrub, rinse & dry Barbicide jars clean; drain autoclave distilled water', 'Stops stagnant evaporated chemical crust & rusting seals over breaks!'],
      ['Clippers & Steel Shears', 'Brush clean -> light protective oil coat across steel teeth/pivots -> dry sheath', 'Blocks humid coastal salt air rusting precision blades shut!']
    ],
    sec2: '**"Keep glass digital pH probes capped inside KCl Storage Solution—NEVER let them dry out or store sitting in plain pure distilled water!"** Plain distilled water leaches vital ions right out of delicate pH glass bulbs!',
    takeaways: [
      'Emptying disinfectant jars clean, oiling steel shears and clippers, and storing pH meter bulbs strictly inside KCl storage solution preserves lab gear over breaks.',
      'Confident concise defences connect formulation chemistry, client safety boundaries, and commercial economics clearly.'
    ],
    qs: [
      { q: 'How MUST a digital glass pH meter electrode probe be stored safely inside a beauty formulation lab between sessions so its sensitive glass bulb stays accurate?', opts: ['Bone dry open on a warm windowsill', 'Capped neatly inside dedicated KCl Electrode Storage Solution (never left bone-dry or submerged in pure distilled water)', 'Soaked inside coconut oil', 'Wrapped in dry chalk'], ans: 1, exp: 'Buffered potassium chloride storage maintains hydrated gel-layer ion equilibrium across sensitive glass pH membranes.' },
      { q: 'Before closing a school salon workshop down for long summer holidays, why should stainless steel hair shears and clipper blades be thoroughly brushed, wiped dry, and lightly coated in blade oil?', opts: ['Turns handles black', 'Humid coastal moisture causes destructive edge oxidation/rusting unless guarded by a thin dry hydrophobic oil barrier', 'Makes teeth dull quickly', 'Dissolves plastic guards'], ans: 1, exp: 'Protective oil films isolate precision ground steel cutting edges cleanly from atmospheric corrosion.' }
    ]
  },
  {
    w: 12,
    title: 'SS 3 Beauty & Cosmetology Valediction: Ethical Wellness Leaders',
    subs: ['Celebrating 6-Year Progression From Combs to Formulators & Salon Directors', 'Championing Safe Natural Melanin Care & Zero Steroid Fraud', 'Stepping Into Dermatology/Cosmetic Science Universities & Thriving Wellness Brands'],
    sum: 'Graduating SS 3 Beauty and Cosmetology ready to lead ethical salons, formulate NAFDAC-ready Nigerian beauty brands, or pursue cosmetic chemistry.',
    sec1: 'Look back proudly over **6 transformative years**: from holding combs cleanly in Barbicide in JSS 1, through porosity tests & barber fades in JSS 2, relaxer pH neutralization in JSS 3, clinical microbiology & O/W emulsions in SS 1, preservative pH & NAFDAC GMP in SS 2, straight up to **SS 3 Stability Labs, Trichology Clinics, P&L Engineering & Export-Ready Brands**! Wherever your future shines—building **Africa’s next NAFDAC-certified luxury skincare house**, styling **Nollywood & global runways**, or studying **Cosmetic Chemistry & Pharmacy**—guard three eternal pillars: **Scientific Safety First, Uncompromising Sanitation Always, and Fierce Pride in Healthy Natural Beauty!**',
    tblHeaders: ['6-Year Mastery Milestone', 'Technical Anchor', 'Lifelong Industry Oath'],
    tblRows: [
      ['Hygiene & Clinical Ethics', 'From 10-min Barbicide & neck strips to HBV/CCCA/Diabetic boundaries', 'Never compromise client health for shortcuts or rushed money!'],
      ['Formulation Integrity', 'From safe anhydrous Shea to preserved pH-5 O/W lotions & Freeze-Thaw labs', 'Zero fake unpreserved water claims; zero toxic unlabelled steroids!'],
      ['Entrepreneurial Pride', 'From transparent menus to Salon P&L, GMP batches & Global Nigerian exports', 'Elevate Nigerian botanical wealth cleanly onto world shelves!']
    ],
    sec2: 'Go forward proudly as educated, ethical **Nigerian Beauty & Cosmetic Science Leaders**—your clean science and kind skilled hands uplift dignity across every community!',
    takeaways: [
      'Complete JSS 1–SS 3 mastery integrates salon infection control, trichology, aesthetic artistry, gravimetric emulsion science, and salon economics.',
      'Scientific formulation honesty, uncompromising sanitation, and deep respect for healthy melanin beauty anchor lifelong industry leadership.'
    ],
    qs: [
      { q: 'Which defining trilogy separates truly educated, trustworthy SS 3 Beauty & Cosmetology graduates from dangerous uncertified market mixers across Nigeria?', opts: ['Mixing fast steroid creams blindly + reusing razors + hiding INCI lists', 'Uncompromising microbial/clinic safety boundaries, honest scientifically preserved & stability-tested formulations, and dignified natural beauty education', 'Clamping irons straight onto wet hair', 'Ignoring pH probes and GMP logs'], ans: 1, exp: 'Clinical safety discipline, formulation transparency, and ethical business leadership sustain enduring consumer trust cleanly.' },
      { q: 'Across the full 6-year NERDC Beauty & Cosmetology pathway, how does foundational JSS 1 hygiene and LOC hydration literacy remain vital inside advanced SS 3 cosmetic clinics and exports?', opts: ['Replaces NAFDAC numbers', 'Whether coaching natural hair clients or bottling export lotions, cuticle/epidermal barrier science and disciplined microbial sanitation underpin every advanced clinical and formulation standard', 'Eliminates hair brushes', 'Uses only kitchen water'], ans: 1, exp: 'Fundamental cutaneous biology and aseptic infection prevention anchor every advanced dermatological and formulation practice cleanly.' }
    ]
  }
];

export const TRADE_BEAUTY_SS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('beauty', 'Beauty and Cosmetology', 'SS 1', '2nd Term', SS1_T2),
  ...buildTermTopics('beauty', 'Beauty and Cosmetology', 'SS 2', '2nd Term', SS2_T2),
  ...buildTermTopics('beauty', 'Beauty and Cosmetology', 'SS 3', '2nd Term', SS3_T2)
];
