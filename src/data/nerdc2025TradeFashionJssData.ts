import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const JSS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Sewing Studio Safety, Measuring Tapes & Fractional Precision',
    subs: ['Pin Cushion, Thimble & Shears Safety Habits', 'Reading Inches (1/8", 1/4", 1/2") & Centimetres', 'Keeping Needles Accounted For'],
    sum: '2025 NERDC foundational garment-making safety and crisp tape-measure reading across centimetres and fractional inches.',
    sec1: 'Every straight stylish garment begins with **accurate numbers and safe hands**! Never hold straight pins between your lips—park pins immediately in a wrist **pin cushion** and wear a metal **thimble** when pushing thick needles through denim or Aso-Oke! Read your flexible **150 cm / 60-inch tape measure** cleanly: notice each inch divides into **8 eighths (`1/8"`)**, with **`1/2"` (4/8)** and **`1/4"` (2/8)** marked clearly—match exact ruler lines without pulling stretchy cloth tight!',
    tblHeaders: ['Workshop Tool', 'Safe Purpose', 'Common Rookie Mistake'],
    tblRows: [
      ['Fabric Shears (8"–10")', 'Cut ONLY cloth—never cardboard or paper!', 'Cutting paper patterns with fabric shears dulls blades overnight!'],
      ['Magnetic Pin Cushion', 'Collect dropped straight pins cleanly off floors', 'Holding pins between teeth -> accidental swallowing risk!'],
      ['Tailor’s Chalk & Tracing Wheel', 'Mark seam allowances cleanly on wrong side', 'Using permanent ballpoint ink pens that bleed right through Ankara!']
    ],
    sec2: 'Remember the Sacred Tailoring Law: **Keep separate cheap scissors for paper patterns**—anyone cutting paper with good steel fabric shears dulls delicate blade edges permanently!',
    diagram: 'fashion-pattern-seam',
    takeaways: [
      'Never use steel dressmaking shears to cut paper patterns or cardboard; keep dedicated paper scissors.',
      'Store all sewing pins safely in pin cushions rather than holding them in your mouth while fitting garments.'
    ],
    qs: [
      { q: 'Why do experienced tailors strictly forbid cutting paper patterns with their sharp steel fabric shears?', opts: ['Paper turns cloth blue', 'Hard wood fibres and mineral fillers in paper rapidly blunt fine dressmaking blade edges so they chew cloth instead of slicing cleanly', 'Cloth catches fire', 'Shears gain weight'], ans: 1, exp: 'Reserving dedicated paper scissors preserves razor-sharp fabric-cutting micro-edges.' },
      { q: 'On a standard tailoring measuring tape, how many 1/8-inch (eighth) increments add up to 1/2 inch?', opts: ['Two eighths (2/8)', 'Four eighths (4/8)', 'Six eighths (6/8)', 'Eight eighths (8/8)'], ans: 1, exp: '4/8 simplifies directly to 1/2 inch cleanly on standard imperial tapes.' }
    ]
  },
  {
    w: 2,
    title: 'Essential Hand Stitches: Temporary Basting, Running, Backstitch & Hemming',
    subs: ['Even vs Uneven Tacking (Basting)', 'Strong Backstitch for Seam Repairs', 'Invisible Slip-Hemming on Skirts & Trousers'],
    sum: 'Mastering hand needles, knot discipline, temporary basting stitches, and near-invisible blind hems.',
    sec1: 'Before ever touching an electric pedal, your hands master four foundational stitches: **(1) Even Basting** holds two Ankara pieces temporarily together before machine sewing; **(2) Backstitch** overlaps slightly behind each previous entry—forming the **strongest hand stitch** nearly matching machine lockstitch; **(3) Overcasting** wraps raw edges to stop unravelling; and **(4) Slip-Hemming** picks just one or two single fabric threads along skirt hems so stitches stay hidden outside!',
    tblHeaders: ['Hand Stitch', 'Primary Job', 'Key Quality Standard'],
    tblRows: [
      ['Even Basting (Tacking)', 'Temporarily anchor seams/zippers for fitting', 'Easy to pull cleanly out after machine sewing'],
      ['Full Backstitch', 'High-strength hand seam repair or zipper pick', 'Zero gaps between underside stitches; resists firm pulling'],
      ['Slip / Blind Hemstitch', 'Finish skirt/trouser hems cleanly invisibly', 'Pick 1–2 yarns only so exterior looks completely smooth!']
    ],
    sec2: 'Cut hand-sewing thread strictly **arm-length (~50–60 cm)**—two-metre threads tangle into hopeless knots every five pulls!',
    takeaways: [
      'Backstitch is the strongest hand stitch for durable garment seams when a machine is unavailable.',
      'Use arm-length (~50 cm) waxed or tidy single threads to prevent tangling and uneven tension.'
    ],
    qs: [
      { q: 'Which manual hand stitch provides the highest seam strength resembling a sewing machine lockstitch for repairing split trouser seams?', opts: ['Loose running basting', 'Backstitch', 'Blanket trim', 'Chain tacking'], ans: 1, exp: 'Overlapping backward-forward needle entries lock thread tightly under tension.' },
      { q: 'Why should JSS 1 beginners avoid threading needles with extra-long 2-metre lengths of sewing cotton?', opts: ['Thread turns heavier', 'Excessively long threads twist, fray, and knot constantly during hand sewing, slowing work and weakening fibres', 'Needles shrink', 'Cloth stains yellow'], ans: 1, exp: 'Manageable ~50–60 cm lengths glide smoothly with crisp consistent loop tension.' }
    ]
  },
  {
    w: 3,
    title: 'Domestic Sewing Machine Parts, Threading & Bobbin Balance',
    subs: ['Spool Pin -> Tension Disc -> Take-Up Lever -> Needle Eye', 'Winding Bobbins Evenly & Seating Bobbin Cases', 'Diagnosing "Bird’s Nest" Loops Under Cloth'],
    sum: 'Threading domestic treadle and electric sewing machines smoothly while diagnosing upper vs bobbin tension loops.',
    sec1: 'Nine out of ten **"machine jamming with ugly thread tangles underneath the fabric"** problems trace back to ONE tiny beginner mistake: **threading the upper thread with the Presser Foot DOWN** or skipping the **Take-Up Lever slot**! When you lift the **Presser Foot UP**, internal tension discs open wide so upper thread slips neatly between them; dropping the foot clamps them firm! If messy loops ball up **UNDER** the cloth, check **UPPER threading** first—counter-intuitive yet 100% true!',
    tblHeaders: ['Stitch Problem', 'Where Loops Show', 'Immediate Fix'],
    tblRows: [
      ['Tangled "Bird’s Nest" Underneath', 'Bottom side of cloth', 'Rethread UPPER path with Presser Foot UP through Take-Up Lever!'],
      ['Upper Thread Lies Flat & Straight', 'Top surface', 'Check lower Bobbin Case seating & tiny bobbin spring tension!'],
      ['Needle Snapping / Skipped Stitches', 'Broken seam line', 'STOP pulling cloth hard—let Feed Dogs glide fabric gently + fit fresh needle!']
    ],
    sec2: 'NEVER yank fabric backward or pull hard forward behind the presser foot—**let bottom metallic Feed Dogs guide cloth calmly** so needles never deflect and snap near eyes!',
    takeaways: [
      'Always raise the presser foot while threading the upper path so thread seats properly inside open tension discs.',
      'Messy thread loops underneath fabric almost always indicate missing upper tension or skipped take-up lever threading.'
    ],
    qs: [
      { q: 'If thick ugly tangled loops ("bird’s nest") keep forming on the UNDERSIDE of fabric while stitching, what should a tailor re-check FIRST?', opts: ['Change fabric colour', 'Re-thread the UPPER thread path cleanly with the Presser Foot UP and ensure the Take-Up Lever was threaded', 'Oil the wooden table', 'Tighten bobbin case with hammer'], ans: 1, exp: 'Missing upper tension leaves top thread slack enough to be pulled downward in big knots beneath the plate.' },
      { q: 'Why must you ALWAYS raise the presser foot lever before passing thread through the upper tension discs?', opts: ['Turns lamp brighter', 'Raising the foot mechanically spreads tension discs apart so the thread seats deeply inside instead of sliding harmlessly outside', 'Lifts feed dogs', 'Winds bobbin faster'], ans: 1, exp: 'Lowered presser feet clamp tension discs shut, blocking proper upper thread seating.' }
    ]
  },
  {
    w: 4,
    title: 'Fabric Grainlines, Selvedge & Understanding Ankara Cotton',
    subs: ['Lengthwise Grain (Warp) vs Crosswise Grain (Weft) vs True Bias (45°)', 'Identifying Woven Selvedge Edges & Right/Wrong Sides', 'Pre-Shrinking Cotton Ankara Before Cutting'],
    sum: 'Recognizing warp, weft, bias stretch, and selvedge stability so home-sewn garments never twist crookedly after wash #1.',
    sec1: 'Pull woven Nigerian **100% cotton Ankara** three ways: **(1) Lengthwise Grain (parallel to sturdy woven Selvedge edges)** barely stretches at all—perfect vertically down dresses and trousers so hems stay straight! **(2) Crosswise Grain (side to side)** gives tiny gentle ease! **(3) True Bias (cut diagonally at `45°`)** stretches dramatically smoothly around curved necklines and flared hems! Always **pre-wash/pre-shrink stiff waxy cotton Ankara** once before cutting so finished outfits don’t shrink two inches tight after first laundry!',
    tblHeaders: ['Fabric Direction', 'Stretch Behaviour', 'Best Pattern Use'],
    tblRows: [
      ['Lengthwise (Warp / Selvedge)', 'Strongest, near-zero stretch', 'Vertical skirt panels, trousers, waistbands'],
      ['Crosswise (Weft)', 'Slight comfortable give', 'Horizontal wrap width across bust/hips'],
      ['True Bias (45° Diagonal)', 'High fluid stretch & smooth curve', 'Curved neckline binding, bias-cut flares!']
    ],
    sec2: 'Test right vs wrong side gently under daylight: printed Nigerian wax fabrics print crisper and deeper on the **Right Side (RS)**, though double-sided Java/wax prints demand tiny chalk X marks on the wrong side immediately!',
    takeaways: [
      'Align main garment patterns straight along the lengthwise grain parallel to the selvedge to avoid twisted seams.',
      'Pre-washing waxy cotton fabrics before cutting removes sizing starch and prevents post-sewing shrinkage.'
    ],
    qs: [
      { q: 'Which direction along a woven cotton Ankara fabric exhibits maximum diagonal stretch for wrapping smoothly around curved necklines?', opts: ['Directly parallel to the selvedge', 'True Bias (45° angle across warp and weft)', 'Straight across the fold line', 'Along cardboard tube'], ans: 1, exp: 'Diagonal crossing decouples rigid right-angle yarn tension, allowing supple elastic curve.' },
      { q: 'Why do conscientious dressmakers pre-wash waxy cotton Ankara before pinning and cutting fitted school skirts?', opts: ['Makes cloth heavier forever', 'Removes excess factory starch and completes initial cotton shrinkage BEFORE final fitted measurements are cut', 'Erases print motifs', 'Sharpens scissors'], ans: 1, exp: 'Pre-shrinking stops finished seams puckering or tightening after the customer’s first wash.' }
    ]
  },
  {
    w: 5,
    title: 'Core Seam Construction: Plain Seams, Seam Allowances & French Seams',
    subs: ['Sewing Even 1.5 cm (5/8") Seam Allowances Using Plate Lines', 'Backtacking Start & Finish Cleanly', 'French Seams for Sheer Chiffon & Unlined Shirts'],
    sum: 'Sewing flat consistent Plain Seams with crisp guide plates and enclosed French Seams for sheer fabrics.',
    sec1: 'Look at the shiny metal needle plate right beside your presser foot—etched lines mark **`1.0 cm (3/8")`** and **`1.5 cm (5/8")`**! Keep fabric edges gliding smoothly along that guide line (never stare at the bouncing needle!) and **backtack 3 stitches forward/back** at start and finish so seams never unravel! For airy see-through chiffon or delicate organza blouses, sew a **French Seam**: sew **Wrong Sides Together (`0.5 cm`)**, trim lightly, fold **Right Sides Together**, and sew **`0.8 cm`**—trapping raw frayed threads cleanly inside a crisp tunnel!',
    tblHeaders: ['Seam Type', 'Starting Fabric Face Match', 'Ideal Material Use'],
    tblRows: [
      ['Plain Open Seam', 'Right Sides Together (RST) -> press flat open', 'Medium cotton, Ankara, suiting, school uniforms'],
      ['French Seam', 'Wrong Sides Together FIRST -> flip RST -> enclose', 'Sheer silk, chiffon, net organza, light voile!'],
      ['Topstitched Flat Seam', 'Press seam allowance to 1 side -> stitch 2 mm from fold', 'Denim pockets, crisp shirt yokes, utility aprons']
    ],
    sec2: 'Watch your **needle plate guide line**, NOT the needle bouncing up and down—your seams instantly become dead-straight overnight!',
    takeaways: [
      'Guide raw fabric edges evenly along etched metal throat-plate measurements rather than watching the needle.',
      'French seams cleanly enclose raw edges inside two stitching passes for sheer and lightly fraying fabrics.'
    ],
    qs: [
      { q: 'When sewing a protective French Seam on lightweight chiffon fabric, which fabric sides MUST be pinned together for the very first stitching pass?', opts: ['Right Sides Together (RST)', 'Wrong Sides Together (WST)', 'Diagonal Bias Edges', 'Selvedge to Hem'], ans: 1, exp: 'Sewing WST first places raw edges inside once flipped Right Sides Together for the enclosing second pass.' },
      { q: 'What simple visual trick instantly stops beginners sewing wavy crooked seam allowances?', opts: ['Close both eyes calmly', 'Watch the fabric edge gliding straight along the etched guide line on the metal needle plate rather than staring at the moving needle', 'Pull fabric violently backward', 'Use dull pins'], ans: 1, exp: 'A fixed reference guide line stabilizes hand alignment cleanly during continuous feed.' }
    ]
  },
  {
    w: 6,
    title: 'Steam Pressing, Clipped Curves & Grading Bulky Corners',
    subs: ['Why "Pressing" Differs From Dragging an Iron ("Ironing")', 'Notching Outward Curves & Clipping Inward Neck Curves', 'Trimming Diagonal Corners Before Flipping Right-Side Out'],
    sum: 'Mastering clean tailoring press habits, clipping concave necklines, and grading corner bulk so collars turn razor-sharp.',
    sec1: 'True tailoring rule: **Every sewn seam MUST be pressed BEFORE another seam crosses it!** Use **"Up-and-Down Pressing"** (lift iron calmly, press straight down with steam, lift!) rather than scrubbing sideways ("ironing") which stretches soft bias cuts crooked! Before flipping a curved neckline right-side out, **snip tiny triangular V-clips nearly to the stitch line** (careful not cutting thread!)—otherwise curved fabric pulls tight in ugly wrinkles! And clip **collar corner points diagonally** before turning out crisp points!',
    tblHeaders: ['Curve / Corner Shape', 'Scissors Action Needed', 'Result Without Action'],
    tblRows: [
      ['Inward Curve (Neckline / Armhole)', 'Small straight snips stopping 2 mm shy of stitch line', 'Seam pulls tight and puckers awkwardly outside!'],
      ['Outward Curve (Peter-Pan Collar)', 'Cut small V-notches removing wedge bulk', 'Lumpy bumpy wrinkled outer edge after flipping!'],
      ['Sharp 90° Corner (Pocket / Waist Tie)', 'Clip tip diagonally at 45° + push corner softly with point turner', 'Fat round bulbous lump inside pocket corner!']
    ],
    sec2: 'Never poke sharp scissor tips hard inside turned collar corners—they punch straight through delicate cotton threads! Use a smooth blunt **wooden chopstick or point turner**!',
    takeaways: [
      'Always press each stitched seam open or flat before crossing it with another perpendicular seam.',
      'Clip inward curved seam allowances and notch outward curves so turned edges lie completely smooth without puckering.'
    ],
    qs: [
      { q: 'Why do tailors gently press straight up and down along fresh seams ("pressing") rather than pushing the hot iron rapidly back and forth ("ironing")?', opts: ['Saves electricity by 99%', 'Sideways scrubbing stretches off-grain curves and distorts carefully shaped seam lines', 'Flattens needles', 'Removes dye'], ans: 1, exp: 'Vertical pressing sets fibres smoothly into shape without dragging bias geometry.' },
      { q: 'What occurs cleanly when flipping a curved round pocket flap right-side out if you forgot to cut small wedge V-notches around the curved seam allowance?', opts: ['Flap glows white', 'Excess bunched fabric inside the curve creates bumpy rippled pleats instead of a smooth circular curve', 'Thread turns shorter', 'Zippers break'], ans: 1, exp: 'Reducing outer circumference wedge bulk allows allowances to sit smoothly inside tight curves.' }
    ]
  },
  {
    w: 7,
    title: 'Project 1: Cutting & Sewing a Lined Drawstring School Pouch / Apron',
    subs: ['Drafting Simple Rectangular Patterns With Seam Allowances', 'Creating Neat Folded Tunnel Casings for Drawstrings', 'Threading Twill Tape Smoothly With a Safety Pin'],
    sum: 'Cutting, assembling, casing, and threading your first practical lined drawstring pouch or kitchen/workshop apron.',
    sec1: 'Let’s put Weeks 1–6 straight into your first crisp take-home build: a **sturdy school drawstring tool pouch or kitchen apron!** Mark exact rectangular panels (`Width + 3 cm seam margin`; `Height + 6 cm top casing allowance`) cleanly using chalk and metal ruler along lengthwise selvedge grain! Sew side seams at **`1.5 cm`**, leaving `2.5 cm` gap near the top folded edge to slip your **drawstring casing**! Fold top edge neatly twice (`1 cm` raw fold under + `2.5 cm` wide tunnel), edgestitch smoothly, and glide cotton cord through via a closed safety pin!',
    tblHeaders: ['Project Step', 'Exact Measure Tip', 'Safety / Polish Check'],
    tblRows: [
      ['Pattern Chalking', 'Mark on Wrong Side along lengthwise grain', 'Leave clean 1.5 cm allowances on left, right, bottom'],
      ['Casing Tunnel Leave-Open', 'Stop stitching 3 cm below top edge + backtack strong!', 'Prevents casing tear when kids pull cords tight!'],
      ['Cord Insertion', 'Pin closed large safety pin onto cord tip', 'Tie neat knots on both cord ends so cord never pulls lost inside!']
    ],
    sec2: 'Tie tidy **figure-8 knots** at both ends of drawstring cords—nothing frustrates users faster than one cord pulling clear back inside the tunnel!',
    takeaways: [
      'Add seam and double-fold casing allowances cleanly onto rectangular patterns before cutting cloth.',
      'Backtack strongly around drawstring casing openings to resist daily pulling tension.'
    ],
    qs: [
      { q: 'When stitching side seams up toward the drawstring casing opening of a pouch, why is firm backtacking vital right below the opening gap?', opts: ['Looks brighter', 'Daily cord pulling concentrates heavy tearing force at the top edge of the side seam—backtacking prevents splits', 'Cools thread down', 'Adds length'], ans: 1, exp: 'Reinforced lock stitches withstand repeated mechanical friction at casing slits.' },
      { q: 'How can a beginner safely prevent drawstring cords from slipping completely out inside a finished bag tunnel?', opts: ['Glue tunnel shut flat', 'Tie neat firm end knots or attach toggle stoppers onto both protruding cord tails', 'Pull out one side weekly', 'Cut cord halfway'], ans: 1, exp: 'Terminal knots act as simple mechanical stops outside casing openings.' }
    ]
  },
  {
    w: 8,
    title: 'Fasteners Mastery: Sewing Buttons Cleanly & Hook-and-Eye Closures',
    subs: ['Creating a Thread Shank Under Shirt Buttons', 'Four-Hole Cross vs Parallel Stitch Patterns', 'Aligning Skirt Hook-and-Eye Pairs Without Gaps'],
    sum: 'Attaching durable 2-hole/4-hole buttons with protective thread shanks and crisp non-gap hook-and-eye closures.',
    sec1: 'Ever wonder why hastily sewn shirt buttons pop right off—tearing cloth—the first time you button up? Beginners sew buttons **tight flat against cloth** leaving zero breathing room for the overlapping buttonhole! Place a **thick toothpick or straight pin across the TOP of the button** while sewing 5–6 loops, pull the toothpick out, lift the button slightly, and **wrap 4 tight horizontal loops ("Thread Shank")** around the stem beneath! Now the button glides easily through thick buttonholes without pulling threads taut!',
    tblHeaders: ['Fastener Type', 'Key Installation Secret', 'Common Error'],
    tblRows: [
      ['Shirt / Blazer Button', 'Sew over toothpick spacer -> wrap 4-turn Thread Shank below!', 'Pulling tight flat so thick waistband fabric strains & rips!'],
      ['Waistband Hook & Bar', 'Sew hook 3 mm INWARD from edge using blanket stitches through loops', 'Hanging hook right past edge so waistband sags visibly!'],
      ['Press Studs (Snaps)', 'Socket side sits on overlapping top flap; Ball side sits under', 'Snapping with 1 stitch per hole -> pulls loose in 2 washes!']
    ],
    sec2: 'Always reinforce heavy coat or school uniform buttons on the inside using **two layers of fabric or small backing interfacing** so pulling doesn’t shred single thin cloth!',
    takeaways: [
      'Forming a thread shank beneath flat buttons leaves vital clearance for overlapping buttonhole thickness.',
      'Seat waistband hooks ~3 mm inward from fabric edges so closures overlap cleanly without unsightly gaps.'
    ],
    qs: [
      { q: 'Why do tailors temporarily lay a toothpick or matchstick across a flat button while sewing it onto a thick jacket or skirt waistband?', opts: ['Cleans wood grain', 'Creates clean thread slack that wraps into a flexible Thread Shank accommodating overlapping buttonhole thickness', 'Paints button white', 'Hides thread colour'], ans: 1, exp: 'A raised shank accommodates cloth thickness smoothly without straining buttonhole yarns.' },
      { q: 'On a school skirt waistband, where should the metal Hook component sit relative to the overlapping inside edge?', opts: ['Protruding 5 mm past the outer edge', 'Set roughly 3 mm inward from the overlapping end so the metal hook stays neatly concealed behind closed fabric', 'Sewn onto the hemline', 'Placed upside down'], ans: 1, exp: 'Recessing the hook prevents metal exposure and eliminates gaping waist openings.' }
    ]
  },
  {
    w: 9,
    title: 'Everyday Garment Mending: Patching, Seam Repairs & Elastic Fixes',
    subs: ['Turning Loose Rolled Waist Elastic Flat Again', 'Neat Inward Patching for Torn School Uniforms', 'Reinforcing Stress Points (Pocket Corners & Belt Loops)'],
    sum: 'Turning torn uniforms and twisted skirt elastics cleanly back into crisp wearable daily garments.',
    sec1: 'Practical Nigerian tailoring saves families thousands of Naira! Notice a child’s PE shorts where the **elastic twisted sideways inside the casing**? Pull flat gently, then **stitch vertically RIGHT THROUGH BOTH elastic and fabric** ("stitch-in-the-ditch") at both side seams—the elastic can NEVER twist inside again! For torn school trouser knees, trim loose ragged threads neatly square, place matching scrap backing underneath Wrong Side, and dense zig-zag across cleanly!',
    tblHeaders: ['Everyday Garment Fix', 'Clean Durable Method', 'Lazy Short-Lived Shortcut'],
    tblRows: [
      ['Twisted Waist Elastic', 'Smooth flat + anchor vertically at center-back & sides', 'Leaving loose inside casing -> curls tightly first wash!'],
      ['Split Underarm / Seam', 'Flip inside-out -> backtack 3 cm past BOTH ends of split', 'Sewing only split middle -> immediately pops right next week!'],
      ['Ripped Pocket Corner', 'Bar-tack back & forth across top corners with backing scrap', 'Single weak straight line -> tears right out again!']
    ],
    sec2: 'Whenever mending an open seam, ALWAYS **start and finish stitching 2–3 cm PAST the tear** into solid intact thread so the repair never unzips right beside the patch!',
    takeaways: [
      'Anchor waistband elastics cleanly at side seams or center-back so they never twist during washing.',
      'Extend seam repairs 2–3 cm past torn ends into healthy original stitching to prevent progressive unzipping.'
    ],
    qs: [
      { q: 'How can a garment maker permanently stop wide waistband elastic from folding and twisting inside a trouser or skirt tunnel during laundry?', opts: ['Cut elastic in halves', 'Stretch smoothly flat and anchor vertically through elastic and fabric at side seams or center-back', 'Use safety pins forever', 'Soak in cold salt'], ans: 1, exp: 'Vertical tacking locks elastic orientation stably inside the waist casing.' },
      { q: 'When machine-mending a 5 cm split along a dress side seam, why must stitching start 3 cm BEFORE the tear and end 3 cm AFTER it?', opts: ['Wastes bobbin cotton', 'Reinforces weakened adjacent original stitches so tension doesn’t immediately pop open right next to the fix', 'Shrinks seam width', 'Brightens print'], ans: 1, exp: 'Overlapping intact original stitching distributes mechanical seam tension evenly.' }
    ]
  },
  {
    w: 10,
    title: 'Exploring Nigerian Heritage Textiles: Ankara, Adire, Aso-Oke & George',
    subs: ['Wax-Resist Ankara vs Hand-Dyed Abeokuta Adire Cotton', 'Narrow-Strip Handwoven Aso-Oke & Igbo Akwete Care', 'Pressing Heat & Colorfast Salt/Vinegar Test Rules'],
    sum: 'Handling iconic Nigerian cultural fabrics with tailored respect—temperature limits, fray control, and dye care.',
    sec1: 'Nigeria boasts world-renowned textiles! **Ankara** prints bold wax/Java cotton motifs requiring cool-medium pressing and balanced motif alignment. **Adire (Abeokuta Indigo/Cassava-Resist)** uses rich artisanal dyes that must be cold-washed gently inside-out separately first so dye doesn’t stain white collars! **Aso-Oke (Yoruba strip-weave)** and **Akwete (Igbo broadcloth)** weave thick metallic/cotton yarns that **fray furiously when cut**—always **overlock or zigzag raw edges IMMEDIATELY** after cutting!',
    tblHeaders: ['Nigerian Textile', 'Handling Sensitivity', 'Tailor’s Golden Care'],
    tblRows: [
      ['Adire (Indigo / Batiked Cotton)', 'Initial indigo bleed on first washes', 'Wash separately cold inside-out; press medium iron with damp cloth'],
      ['Aso-Oke & Akwete Weave', 'Heavy metallic threads fray aggressively!', 'Zig-zag/overlock edges + line inside smoothly so skin never itches!'],
      ['Velvet / Embroidered George', 'High iron heat flattens pile or melts sequins!', 'Press STRICTLY from Wrong Side over fluffy towel—zero steam slam!']
    ],
    sec2: 'NEVER touch a glowing hot bare flatiron onto raised **velvet, Aso-Oke metallic lurex, or beaded George lace**—iron strictly from the reverse side using a protective cotton press cloth!',
    takeaways: [
      'Thick handwoven Aso-Oke and Akwete strips require immediate edge neatening and lining to prevent unravelling and skin scratchiness.',
      'Press delicate beaded George and textured weaves gently on the reverse side using protective pressing cloths.'
    ],
    qs: [
      { q: 'Why do experienced Nigerian tailors immediately finish cut edges of traditional Aso-Oke fabric with zig-zag/overlock stitching and add inner lining?', opts: ['Lightens colour', 'Heavy loose handwoven yarns unravel violently once cut and feel coarse directly against bare skin', 'Eliminates zippers', 'Shrinks fabric 50%'], ans: 1, exp: 'Edge sealing preserves heavy weave integrity while smooth lining boosts wearer comfort.' },
      { q: 'When pressing freshly sewn beaded George or delicate velvet fabrics, how should a tailor avoid crushing pile or melting metallic threads?', opts: ['Dry high scorching cotton setting on top face', 'Press lightly from the Wrong Side over a padded towel using a protective cotton pressing cloth and controlled warmth', 'Wash in boiling bleach', 'Use steel hammer'], ans: 1, exp: 'Reverse indirect warmth preserves decorative surface textures without scorching.' }
    ]
  },
  {
    w: 11,
    title: 'Calculating Fabric Yardage & Honest Pricing for Simple Commissions',
    subs: ['Understanding 45-Inch vs 60-Inch Fabric Bolt Widths', 'Estimating Yards Needed From Body Height + Ease', 'Itemizing Cloth, Zip, Thread, Interfacing & Labour Fairly'],
    sum: 'Measuring honest yardages across standard Nigerian "yards" (6-yard Ankara bundles) and costing beginner tailoring jobs accurately.',
    sec1: 'Walk into Balogun, Ariaria, or Kano Kantin Kwari markets knowing bolt math cleanly! Most Nigerian **Ankara sells in 6-yard bundles (~45" / 114 cm wide)**, while modern suiting/crepe runs wider at **`60"` (`150 cm`)**! On narrow `45"` cloth, an adult fitted knee skirt takes **~1.5–2 yards**; a full flared boubou needs **4–6 yards**! When costing, list **ALL inputs clearly**: Cloth + Lining + Zipper + Interfacing + Thread + Electric/Generator Fuel + Tailoring Skill Fee—never forget small items quietly draining your profit!',
    tblHeaders: ['Cost Component', 'Example Item', 'Why Never Omit?'],
    tblRows: [
      ['Fabric & Lining', '2 yds Ankara + 1.5 yds cotton lining', 'Always verify 45" vs 60" width BEFORE promising tight yardage!'],
      ['Haberdashery (Notions)', 'Zipper, bias tape, matching thread, stay/gum, buttons', 'Small ₦500–₦2,500 items quickly erase profit on cheap quotes!'],
      ['Power & Machine Time', 'Generator/solar cost + cutting + sewing + pressing hours', 'Fair skill pricing sustains clean quality & timely delivery']
    ],
    sec2: 'Check whether a client’s cloth is **45-inch narrow or 60-inch wide** BEFORE quoting yardage—guessing 2 yards on narrow `45"` velvet often leaves you fatally short!',
    takeaways: [
      'Always check fabric width (45" vs 60") before estimating required yards for wider flared garments.',
      'Include lining, zippers, thread, interfacing, power, and labour honestly in every tailoring cost sheet.'
    ],
    qs: [
      { q: 'Why does knowing whether a customer’s fabric bolt measures 45 inches wide versus 60 inches wide change how many yards you ask them to buy?', opts: ['Colours wash lighter', 'Wider 60" fabric allows front and back skirt panels to fit side-by-side cleanly in fewer linear yards than narrow 45" bolts', 'Wide cloth lacks bias', 'Scissors cut slower'], ans: 1, exp: 'Bolt width governs efficient two-panel pattern nesting across length.' },
      { q: 'Which hidden habit shrinks young dressmakers’ profits even when busy all week with new Ankara outfits?', opts: ['Using pressing cloths', 'Forgetting to include lining, matching thread, zippers, interfacing gum, and power/fuel costs inside price quotes', 'Measuring bust accurately', 'Finishing hems neatly'], ans: 1, exp: 'Cumulative unbilled haberdashery and overhead quietly erode net tailoring earnings.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 1 Fashion & Garment Making Term 2 Synthesis',
    subs: ['Integrating Safety, Stitching, Grain, Pressing & Seams', 'Reviewing Fasteners, Nigerian Textiles & Costing', 'Final Term 2 Quality Self-Check Rubric'],
    sum: 'Pulling every foundational JSS 1 Fashion skill smoothly into disciplined quality habits ready for JSS 2 skirt drafting.',
    sec1: 'Look at your JSS 1 transformation: you read **1/8" fractional tapes**, thread domestic sewing machines with **Presser Foot UP**, respect **Warp/Weft/Bias grainlines**, sew straight **1.5 cm Plain & French Seams**, notch curves smoothly, sew strong **shanked buttons**, and respect classic Nigerian **Ankara, Adire & Aso-Oke** textiles! Before stepping into **JSS 2 skirt slopers & zippers**, inspect every finished pouch/apron cleanly: **zero loose whiskers, flat crisp seams, strong backtacks!**',
    tblHeaders: ['Quality Audit Item', 'Pass Standard', 'Rework Trigger'],
    tblRows: [
      ['Seam Alignment & Tension', 'Smooth balanced stitches along 1.5 cm; zero bird’s nests', 'Looping under-thread -> adjust upper path & restitch!'],
      ['Curves & Pressing', 'Crisp flat seams pressed open; smooth curves with no puckers', 'Snip small inward curves cleanly & press upright!'],
      ['Finishing & Safety', 'Trimmed threads, solid knots, pins counted off table', 'Loose hanging tails or forgotten straight pins in hems!']
    ],
    sec2: 'Double-check every sewn garment gently by **running your open palm lightly across inside seams** before delivery—catching ONE hidden stray sewing pin saves a customer painful injury!',
    takeaways: [
      'Disciplined safety, upper tension mastery, lengthwise grain alignment, and flat seam pressing define great beginners.',
      'Always perform a final loose-thread trim and tactile pin sweep inside every completed piece before handoff.'
    ],
    qs: [
      { q: 'Before handing back any mended school uniform or newly sewn pouch to a client, what quick tactile safety check prevents sudden customer injury?', opts: ['Soak in vinegar', 'Run light fingertips calmly inside seams and trims to catch any stray hidden straight pins left from basting', 'Stretch bias edges', 'Fold wet'], ans: 1, exp: 'Final tactile pin sweeps protect clients from concealed sharp needle-point punctures.' },
      { q: 'Which sequence captures high-standard JSS 1 tailoring discipline from raw cotton cloth to finished clean seam?', opts: ['Cut paper with fabric shears -> skip grainline -> sew loops flat', 'Pre-wash cloth -> cut along true lengthwise grain with fabric shears -> sew straight along plate guide with foot properly threaded -> clip curves & press flat', 'Pull hard behind needle -> skip backtacking', 'Iron directly over velvet beads'], ans: 1, exp: 'Combining preparation, grain accuracy, balanced machine tension, and pressing creates durable boutique quality.' }
    ]
  }
];

const JSS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Taking Accurate Body Measurements & Ease Allowances',
    subs: ['Bust, Waist, Hip, Shoulder, Armhole & Skirt/Gown Lengths', 'Marking Natural Waistline Cleanly With Elastic String', 'Structural Wearing Ease vs Design Style Ease'],
    sum: 'Recording reliable client body profiles cleanly using waist-tie reference bands and proper breathing/sitting ease.',
    sec1: 'Even the neatest stitching fails if initial **measurements lie crooked!** Tie a thin string gently around the client’s **narrowest natural waistline** first—all vertical lengths (`Nape-to-Waist`, `Waist-to-Knee`, `Shoulder-to-Bust-Point`) measure consistently from that anchor! Never take measurements skin-tight without **Wearing Ease**: add **`2–4 cm` ease at waist/hips** on woven Ankara skirts so clients can sit down smoothly in church, exams, or taxis without popping seams!',
    tblHeaders: ['Key Body Measure', 'Exact Tape Path', 'Minimum Woven Wearing Ease'],
    tblRows: [
      ['Natural Waist', 'Snug level over thin waist-string above navel', '+1.5 to 2.5 cm comfortable breathing room'],
      ['Fullest Hip (~20 cm below waist)', 'Keep tape level parallel to floor over fullest seat', '+3 to 5 cm sitting ease on straight woven skirts!'],
      ['Shoulder-to-Nipple / Waist', 'Top shoulder neck corner -> bust apex -> waist string', 'Zero arbitrary stretching—let client stand relaxed!']
    ],
    sec2: 'Always ask the client smoothly to **slip off bulky jackets/belts and empty heavy pockets** before measuring hips—phones inside trouser pockets secretly add `3 cm` false width!',
    diagram: 'fashion-pattern-seam',
    takeaways: [
      'Tie a slim cord around the natural waist first so vertical upper and lower lengths share one exact horizontal anchor.',
      'Add realistic woven wearing ease (~2–5 cm) to skin measurements so garments allow comfortable breathing and sitting.'
    ],
    qs: [
      { q: 'Why must tailors add roughly 3–5 cm of "Wearing Ease" onto a client’s snug hip measurement before cutting a non-stretch woven Ankara pencil skirt?', opts: ['Makes cloth shine', 'Seated human hips spread outward wider than standing posture; zero-ease woven cloth tears or binds awkwardly when sitting', 'Eliminates zippers', 'Shrinks thread'], ans: 1, exp: 'Woven cotton lacks elastane recovery, requiring mechanical sitting expansion allowance.' },
      { q: 'What simple pre-measurement trick guarantees upper back-waist length and skirt length meet cleanly without overlapping or leaving belly gaps?', opts: ['Guess navel height mentally', 'Tie a thin level reference cord snugly around the client’s natural waist before recording vertical measurements', 'Measure over winter coat', 'Tilt tape diagonally'], ans: 1, exp: 'A physical waist-string anchor provides repeatable vertical measurement boundaries.' }
    ]
  },
  {
    w: 2,
    title: 'Drafting a Basic Straight Skirt Block Pattern (Front & Back)',
    subs: ['Calculating Quarter-Hip + Ease Pattern Grid', 'Shaping Waist Darts (Back Longer Than Front!)', 'Curving Smooth Side Hip Curves Without Sharp Corners'],
    sum: 'Drafting a personalized 1:1 cardboard/brown-paper straight skirt sloper with mathematically balanced waist darts.',
    sec1: 'Transform client numbers neatly into a crisp **Basic Skirt Block**! Draw a clean rectangle **Width = `1/4 Hip + 1 cm ease`** (`Back = 1/4 Hip + 0.5–1 cm` and `Front = 1/4 Hip + 1 cm` so side seams balance nicely) by **`Skirt Length`**! Draw **Hip Line `18–20 cm` below Waist**! Now calculate **Total Waist Suppression = `1/4 Hip - 1/4 Waist`**: tuck half smoothly along the **side hip curve** (rising `1 cm` above hip line softly!) and fold the rest into clean **Waist Darts (`2.5–3 cm` wide)**: make **Back Dart `13–14 cm` long** over seat curves and **Front Dart shorter (`9–10 cm`)** over flatter tummy!',
    tblHeaders: ['Skirt Block Feature', 'Front Panel Standard', 'Back Panel Standard'],
    tblRows: [
      ['Waist Dart Length', 'Shorter (~9–10 cm) ending cleanly above belly curve', 'Longer (~13–14 cm) shaping smooth buttock contour'],
      ['Side Seam Rise at Waist', 'Rise ~1.0–1.5 cm smoothly toward side waist corner', 'Matches Front side seam exact height identically!'],
      ['Center Back Seam', 'Cut on FOLD at Center Front', 'Allow 2.0 cm center-back zipper + walking slit/vent allowance!']
    ],
    sec2: '**Walk your Front and Back side seams paper-edge to paper-edge** before cutting cloth—verify they measure identical lengths right from hip up to waist!',
    takeaways: [
      'Back skirt darts extend longer (~13–14 cm) than front darts (~9–10 cm) to contour cleanly over natural anatomy.',
      'Always walk and verify equal front and back side-seam lengths on paper slopers before cutting fabric.'
    ],
    qs: [
      { q: 'In standard straight skirt block drafting, why are Back Waist Darts drafted longer (~13–14 cm) than Front Waist Darts (~9–10 cm)?', opts: ['Saves chalk dust', 'Accommodates greater curved projection over the buttocks in back versus flatter lower abdomen contours in front', 'Hides zippers', 'Reduces hem width'], ans: 1, exp: 'Dart depth and length mirror three-dimensional anatomical contour gradients cleanly.' },
      { q: 'Before cutting expensive Ankara from newly drafted front and back paper skirt patterns, what critical verification check prevents uneven waist steps?', opts: ['Weigh both papers', '"Walk" front and back side-seam pattern curves edge-to-edge confirming identical seam length and smooth continuous hip transition', 'Cut hem first', 'Drop dart widths'], ans: 1, exp: 'Trueing intersecting pattern edges ensures seamless alignment during stitching.' }
    ]
  },
  {
    w: 3,
    title: 'Mastering Waist Darts: Marking, Stitching & Pressing Flat',
    subs: ['Pinning Along Dart Legs & Tying Thread Ends (No Backtack Bulges!)', 'Pressing Vertical Darts Toward Center Front/Back', 'Eliminating Ugly "Dimple Bubbles" at Dart Tips'],
    sum: 'Sewing silky tapered waist darts cleanly off fabric folds without bumpy puckered bubbles at dart tips.',
    sec1: 'Nothing screams homemade amateur faster than pointy **lumpy "Madonna bubbles"** poking right at the tip of every dart! Secret rule: **Never backtack sharply right at the delicate tapered point of a dart!** Instead, start sewing smoothly at the wide raw waist edge (`backtack here!`), glide gently curving off the folded dart tip **stitching 2–3 tiny stitches right ON THE VERY FOLD EDGE** cleanly off the cloth, and tie two tidy hand knots leaving `1.5 cm` tails! Press vertical skirt darts neatly **toward Center Front and Center Back** over a padded tailor’s ham!',
    tblHeaders: ['Dart Stage', 'Master Technique', 'Puckering Mistake'],
    tblRows: [
      ['Chalk / Pin Transfer', 'Mark dart point clearly with tiny horizontal pin/chalk crossbar', 'Sewing past or short -> uneven waist fit!'],
      ['Tapering Off Point', 'Curve smoothly zero-width onto edge fold; hand-tie 2 knots', 'Heavy thick reverse backtack right at tip -> harsh sharp dimple bubble!'],
      ['Pressing Direction', 'Vertical waist darts press toward Center Front / Center Back', 'Pressing crooked sideways twists waist grainline']
    ],
    sec2: 'Place a rounded **tailor’s pressing ham** (stuffed tightly with sawdust/cotton scraps) underneath curved skirt darts while steaming—flattens darts smoothly without crushing bust/hip shape!',
    takeaways: [
      'Taper darts gently onto the fabric fold edge and tie thread tails cleanly instead of backtacking thick knots at dart points.',
      'Press vertical waist darts toward Center Front and Center Back over a curved pressing ham.'
    ],
    qs: [
      { q: 'How do experienced tailors avoid creating an awkward hard pointed dimple ("bubble") at the tapered tip of a skirt or bodice dart?', opts: ['Cut dart tip off with scissors', 'Taper last stitches smoothly parallel right off the folded edge without reverse-backtacking at the tip, securing tails with hand knots', 'Use thicker denim thread', 'Skip ironing'], ans: 1, exp: 'Gradual tangent run-off blends tension invisibly into surrounding flat cloth.' },
      { q: 'Toward which direction are standard vertical skirt waist darts traditionally pressed?', opts: ['Toward outer side pockets', 'Inward toward Center Front and Center Back', 'Folded upward toward belt', 'Split open raw'], ans: 1, exp: 'Consistent inward pressing maintains balanced waist alignment across side seams.' }
    ]
  },
  {
    w: 4,
    title: 'Zipper Installation Mastery: Centred & Lapped Dress Zippers',
    subs: ['Basting Closed Zipper Seam -> Attaching Zipper Foot', 'Centred Slot vs Overlapping Lapped Skirt Zipper', 'Keeping Bottom Kick Pleat / Walking Vent Aligned'],
    sum: 'Inserting smooth flat non-wavy zippers cleanly using temporary seam basting and a one-sided Zipper Presser Foot.',
    sec1: 'Stop fighting crooked wavy zippers! Follow the magic **"Baste-First Centred Zip Method"**: **(1)** Machine-baste the Center-Back seam **CLOSED** using longest stitch length (`4–5 mm`) from top waist down to zipper stop, then switch back to normal `2.5 mm` stitch and **backtack strong down to hem/vent**! **(2)** Press the seam cleanly flat OPEN! **(3)** Lay closed zip face-down directly centered over pressed seam and stitch both sides evenly using your narrow **Zipper Foot**! **(4)** Rip open top basting stitches with seam ripper—ta-da, crisp concealed zipper alignment in 6 minutes!',
    tblHeaders: ['Zip Method', 'Visual Appearance', 'Best Application'],
    tblRows: [
      ['Centred (Slot) Zip', 'Two parallel stitch lines flanking center seam evenly', 'Simple practice skirts, cushions, clean daily wear'],
      ['Lapped Skirt Zip', 'Single narrow fabric flap conceals teeth neatly on 1 side', 'Classic tailored school uniform skirts & structured slacks'],
      ['Zipper Foot Setup', 'Snaps right/left clearing raised coil teeth smoothly', 'Trying normal wide flat foot bends needle & rides crooked!']
    ],
    sec2: 'NEVER forget to switch onto your **narrow Zipper Presser Foot**—forcing a wide flat general foot next to raised zip teeth bends needles straight into eye hazards!',
    takeaways: [
      'Machine-basting the zipper opening shut and pressing it flat first guarantees straight, centred zipper placement.',
      'Always fit a narrow Zipper Presser Foot to stitch cleanly beside raised zipper coils without deflecting the needle.'
    ],
    qs: [
      { q: 'In the "Baste-First" zipper insertion method, why do dressmakers temporarily stitch the entire zipper opening closed with long basting stitches and press it flat open before pinning the zipper?', opts: ['Wastes thread nicely', 'Creates an exact crisp flat crease line holding both sides perfectly symmetrical while stitching the zipper evenly underneath', 'Melts nylon teeth', 'Replaces waistband'], ans: 1, exp: 'Temporary closure eliminates side-to-side shifting during zipper foot stitching.' },
      { q: 'What dangerous mechanical fault occurs if a student tries sewing tight beside chunky zipper teeth using a standard wide flat presser foot?', opts: ['Zipper glides faster', 'Wide presser foot rides up crookedly over teeth, bending or snapping steel sewing needles sharply', 'Bobbin cools down', 'Cloth shrinks'], ans: 1, exp: 'Narrow offset zipper feet clear coil topography while guiding vertical needle entry cleanly.' }
    ]
  },
  {
    w: 5,
    title: 'Skirt Waistbands, Fusible Interfacing & Belt Carriers',
    subs: ['Ironing Medium Fusible Stay (Paper-Stay / Collar-Stay) Smoothly', 'Attaching Waistband -> Folding Cleanly -> "Stitch-in-the-Ditch"', 'Preventing Ugly Rope-Like Diagonal Waist Twists'],
    sum: 'Constructing crisp non-collapsing skirt waistbands reinforced with fusible interfacing and tidy stitch-in-the-ditch finishing.',
    sec1: 'Why do flimsy homemade skirt waistbands fold ugly in half after 20 minutes sitting in class? Zero **Interfacing (`Fusible Stay / Hair-Stay`)**! Fuse crisp medium-weight interfacing onto one half of your straight waistband strip (`Waist + 3 cm overlap + 3 cm seam allowances`), leaving shiny glue-dot side facing cloth **Wrong Side** (`protect your iron plate with scrap cloth so stray glue never burns onto soleplate!`)! Sew waistband flat right-sides-together around skirt top, fold over, press crisply, and **stitch-in-the-ditch** right inside the waist seam groove cleanly catching the hidden folded inside rim!',
    tblHeaders: ['Waistband Layer', 'Purpose', 'Clean Execution Tip'],
    tblRows: [
      ['Fusible Interfacing (Stay)', 'Stops waistband rolling/crushing sideways while seated', 'Match glue side to Wrong Side; cover iron with press cloth!'],
      ['Extension Overlap Tab (3 cm)', 'Seats hook/button securely past center zipper', 'Underlap goes flush with zip; Overlap crosses 3 cm cleanly!'],
      ['Stitch-in-the-Ditch', 'Secures inside folded edge nearly invisibly outside', 'Keep inside edge slightly 2 mm PAST seam line so bottom stitch catches!']
    ],
    sec2: 'Make sure the folded inside edge of the waistband extends **just `2 mm` PAST the exterior seam groove**—that tiny `2 mm` drop guarantees outside "stitch-in-the-ditch" catches every centimeter neatly inside!',
    takeaways: [
      'Reinforce woven waistbands with fusible interfacing to keep edges crisp and prevent waist rolling.',
      'Extend the inner folded waistband edge 2 mm past the stitching ditch so exterior edgestitching catches it cleanly all around.'
    ],
    qs: [
      { q: 'Why must a tailor ALWAYS inspect which side of fusible interfacing holds shiny dried adhesive dots before pressing with a hot iron?', opts: ['Dots change print pattern', 'Pressing glue-side-UP directly sticks melted plastic resin stubbornly onto the bare hot iron soleplate and stains future clothes', 'Glue shrinks cloth by half', 'Stay turns pink'], ans: 1, exp: 'Adhesive faces strictly toward fabric wrong side beneath a protective press cloth.' },
      { q: 'When finishing a waistband cleanly from the outside via "stitch-in-the-ditch", how does allowing the hidden inside folded rim to hang 2 mm below the outer seam groove help?', opts: ['Creates loose pockets', 'Ensures the exterior needle stitching down the groove reliably catches and locks the inner folded waistband completely around the waist', 'Shortens zipper', 'Tightens hips'], ans: 1, exp: 'A 2 mm overlap prevents frustrating missed inner-edge skips.' }
    ]
  },
  {
    w: 6,
    title: 'Neckline Facings vs Clean Bias-Tape Finishes on Tops',
    subs: ['Cutting Exact Matching Shaped Neckline Facings (No Guessing!)', 'Understitching Facings So They NEVER Flip Outward in Public!', 'Single-Fold vs Hidden Bias Binding on Sleeveless Armholes'],
    sum: 'Finishing round and V-necklines crisply using shaped facings with secret Understitching that keeps linings locked invisibly inside.',
    sec1: 'Everyone has seen cheap homemade dresses whose **inner neck facing keeps rolling lazily outside onto the collarbone!** What ONE 3-minute secret stops facings rolling outward FOREVER? **UNDERSTITCHING!** After sewing your exact neck facing right-sides-together around a bodice neckline and clipping inward curves cleanly, flip facing UP away from the garment, push BOTH seam allowances toward the facing side, and **stitch `2 mm` along the facing right through the layers**! Understitching locks the facing naturally inward so outer necklines look sleek from 10 metres away!',
    tblHeaders: ['Neck Finish Option', 'When Preferred', 'Essential Neatness Secret'],
    tblRows: [
      ['Shaped Interfaced Facing', 'V-necks, square necks, keyhole slits, crisp blazers', 'Clip inward corners + UNDERSTITCH 2 mm on facing side!'],
      ['Concealed Bias Binding', 'Light cotton summer shifts, kids’ tops, sleeveless edges', 'Stretch bias strip gently slightly on inward neck curves so it hugs flat!'],
      ['Visible Decorative Bias Trim', 'Contrasting bold colour piping around Ankara necks', 'Use clean mitered folds around crisp square corners']
    ],
    sec2: 'NEVER trace neck facings wildly by eye—lay your **exact Front & Back bodice shoulder patterns** right onto folded cloth (`~6 cm wide`) so curves align to the exact millimeter!',
    takeaways: [
      'Always trace shaped neck facings directly from your actual bodice shoulder/neckline patterns.',
      'Understitch seam allowances onto the facing side so inner linings naturally roll neatly inside and stay hidden.'
    ],
    qs: [
      { q: 'What vital internal stitching technique permanently stops a shaped bodice neckline facing from curling lazily outward onto the front of a dress?', opts: ['Applying school chalk', 'Understitching the pressed seam allowances tightly onto the inner facing 2 mm beside the seam line', 'Sewing buttons around collar', 'Pulling bias sideways'], ans: 1, exp: 'Understitching anchors the allowance toward the facing, rolling the main garment slightly inward cleanly.' },
      { q: 'When sewing curved bias tape onto a sleeveless Ankara armhole, why must you NEVER pull the garment armhole itself taut while stitching?', opts: ['Tape cools needles', 'Pulling off-grain armhole curves permanently stretches them out into wavy gaping loops', 'Armhole turns blue', 'Thread knots'], ans: 1, exp: 'Curved garment armholes stretch easily and benefit from tiny stay-stitching rather than pulling.' }
    ]
  },
  {
    w: 7,
    title: 'Sleeves & Armhole Engineering: Set-In Sleeves vs Raglan & Cap Ease',
    subs: ['Measuring Armhole Curve & Sleeve Cap Height', 'Running Two Gathering Basting Rows Inside Sleeve Caps', 'Matching Top Shoulder Notch & Underarm Seam Cleanly'],
    sum: 'Setting smooth rounded puff-free sleeves cleanly into bodice armholes using twin cap-easing basting rows.',
    sec1: 'Notice a sleeve pattern top is actually **3–4 cm WIDER around its curved cap** than the bodice armhole it drops into! Why? Because human shoulders curve rounded in 3D—that tiny invisible **"Sleeve Cap Ease"** moulds smooth soft shoulder roundness without ugly pleats! Run **two loose `4.5 mm` basting rows** (`1 cm` and `1.3 cm` inside cap edge between Front & Back notches), pin underarms + top shoulder dot right-sides-together inside armhole, gently pull **bobbin threads** until cap hugs armhole smoothly with **ZERO pleats**, steam gently, and sew with sleeve facing UP toward you!',
    tblHeaders: ['Sleeve Type', 'Visual Shoulder Line', 'Tailoring Benefit'],
    tblRows: [
      ['Classic Set-In Sleeve', 'Crisp vertical armhole seam sitting right on shoulder bone', 'Sharp formal shirts, fitted Ankara gowns, jackets'],
      ['Raglan Sleeve', 'Diagonal seams running cleanly from underarm straight to collar', 'Sporty T-shirts, comfortable PE jerseys, easy arm mobility!'],
      ['Grown-On (Kimono) Sleeve', 'Cut all-in-one continuously from bodice pattern', 'Zero armhole seam—fast breezy caftans & shift blouses!']
    ],
    sec2: 'Always place the **fuller Sleeve side DOWN against toothed Feed Dogs** (or check carefully up/down) so feed teeth gently ease subtle fullness cleanly without pinching sudden pleats!',
    takeaways: [
      'Sleeve caps intentionally carry ~3 cm of extra ease over the armhole to accommodate natural 3D shoulder rounding.',
      'Using twin easing basting threads between sleeve notches distributes cap fullness evenly without unwanted pleats.'
    ],
    qs: [
      { q: 'Why is a standard tailored Set-In Sleeve cap cut roughly 3 cm larger around its top curve than the exact armhole opening it sews into?', opts: ['Factory printing mistake', 'Provides hidden 3D Sleeve Cap Ease needed to mould smoothly over the curved human shoulder cap without pulling tight', 'Hides sleeve hems', 'Reduces cotton thread'], ans: 1, exp: 'Controlled micro-easing shapes flat 2D fabric cleanly around spherical shoulder anatomy.' },
      { q: 'How do tailors gently shrink a slightly oversized sleeve cap edge evenly into an armhole without creating visible ugly pleats or tucks?', opts: ['Slash notches straight into top cap', 'Stitch twin loose basting rows along the sleeve cap crown and gently pull bobbin threads to distribute subtle ease evenly', 'Iron sleeve half wet', 'Cut bodice armhole larger'], ans: 1, exp: 'Twin easing threads keep seam allowance flat and distribute micro-gathers uniformly.' }
    ]
  },
  {
    w: 8,
    title: 'Elastic Casings & Gathered / Pleated Skirts (Knife & Box Pleats)',
    subs: ['Calculating 2.5×–3× Fabric Ratios for Knife & Box School Pleats', 'Running Twin Gathering Threads for Even Flounce Ruffles', 'Balancing Elastic Comfort Stretch (~80% Waist Ratio)'],
    sum: 'Drafting mathematical pleat folds for Nigerian school skirts alongside crisp twin-row ruffled gathers.',
    sec1: 'School uniform skirts and festive Ankara peplums rely on rhythmic fabric folds! **Knife Pleats** all fold neatly one direction (`e.g., 3 cm visible pleat tucked smoothly behind 6 cm underfold = 3× total waist cloth!`); **Box Pleats** fold two edges meeting edge-to-edge like gift boxes! For crisp **Gathered Tier Skirts**, run **two parallel `5 mm` basting rows** (`0.8 cm` and `1.2 cm` from raw top) leaving long thread tails, divide skirt + waistband cleanly into **4 matching quarters** with chalk/pins, and pull gently so fullness looks rhythmic everywhere—never bunched awkwardly in one corner!',
    tblHeaders: ['Fold Style', 'Required Cloth Width', 'Visual Character'],
    tblRows: [
      ['Knife Pleats (School Skirt)', 'Typically 2.5× to 3× Waist measurement', 'Crisp rhythmic repeating pleats circling one way cleanly'],
      ['Box / Inverted Pleats', 'Typically 3× across pleated zone width', 'Symmetrical flat-panel pleat popular on pinafores & skirts'],
      ['Gathered Flounce / Peplum', '1.8× to 2.5× base circumference', 'Soft festive billowing drape pulled along twin basting threads']
    ],
    sec2: 'NEVER pull single-row gathering threads on heavy Ankara—**ONE row snaps cleanly mid-pull**! **Two parallel basting rows** distribute pull tension cleanly and stop wavy flip-flops!',
    takeaways: [
      'Knife and box pleats require 2.5×–3× fabric width over finished waist circumference to hang deeply without opening.',
      'Quarter-pinning skirts before tightening twin gathering threads ensures uniform ruffle distribution around the whole waist.'
    ],
    qs: [
      { q: 'If a client wants deep uniform Knife Pleats wrapping all around a 70 cm waist school skirt (full 3× pleat ratio), roughly how wide should the uncut skirt strip be?', opts: ['70 cm', '210 cm (plus seam allowances)', '100 cm', '40 cm'], ans: 1, exp: 'Each 1 cm visible pleat hides 2 cm of folded under-layer behind it (3× width).' },
      { q: 'Why do experienced dressmakers stitch TWO parallel basting rows (instead of just ONE row) before pulling gathered Ankara ruffles?', opts: ['Uses extra colour', 'Twin threads share pulling strain so threads rarely snap and hold gathers neat upright evenly without twisting', 'Hides raw selvedge', 'Replaces zippers'], ans: 1, exp: 'Parallel anchoring stabilizes gather distribution uniformly during attachment.' }
    ]
  },
  {
    w: 9,
    title: 'Simple Shirt Plackets, Overlocking & Clean Seam Finishing',
    subs: ['Folded Buttonhole Placket Widths & Interfacing', '3-Thread Serger / Domestic Zig-Zag Edge Sealing', 'Hong Kong Bias-Bound Luxury Interior Seams'],
    sum: 'Neatening interior seams like boutique garments using zig-zag overcasting, sergers, or clean bias-wrapped Hong Kong finishes.',
    sec1: 'True luxury shows **WHEN YOU TURN A GARMENT INSIDE OUT!** Raw exposed Ankara edges unravel stringy threads after three wears! Choose your clean edge guard: **(1) Serger / Overlocker (`3/4-thread`)** trims and wraps raw edges ultra-fast; **(2) Domestic Machine Zig-Zag + `3 mm` trim** works great at home without an overlocker; and **(3) Hong Kong Seam Finish** wraps narrow contrasting silky bias around open plain seam edges—stunning inside unlined jackets! And on **Shirt Front Plackets**, always interface the buttonhole side cleanly so buttonholes don’t pucker open!',
    tblHeaders: ['Inside Seam Finish', 'Equipment Required', 'Best Garment Fit'],
    tblRows: [
      ['Machine Zig-Zag Overcast', 'Standard domestic sewing machine only', 'Everyday home Ankara dresses, uniforms, kids’ shirts'],
      ['Overlock / Serger Edge', 'Dedicated 3/4-thread overlocker machine', 'High-speed boutique production & stretch jerseys!'],
      ['Hong Kong Bias Wrap', 'Lightweight contrast rayon/silk bias tape', 'Unlined couture blazers, luxury linen coats!']
    ],
    sec2: 'Test your domestic zig-zag stitch gently on scrap edge first: if tight tension rolls thin cotton edges into hard round cords, loosen upper tension slightly (`~3.0`) or sew `5 mm` inward then trim excess raw whiskers cleanly!',
    takeaways: [
      'Clean interior edge finishing prevents post-wash fraying and distinguishes boutique craftsmanship from amateur work.',
      'Always interface button and buttonhole shirt plackets to prevent stretched sagging buttonholes.'
    ],
    qs: [
      { q: 'If a student only owns a standard domestic zig-zag machine (no dedicated overlocker), what clean edge habit keeps thin Ankara seams from rolling into hard tight cords under zig-zag stitching?', opts: ['Set tension to 9 maximum', 'Slightly ease tension, stitch ~5 mm inside raw edge with balanced width, or trim tiny whisker excess cleanly afterward', 'Glue edges tight', 'Double thread width'], ans: 1, exp: 'Controlled inward placement or light overcast feet support edges cleanly without cord tunneling.' },
      { q: 'What premium interior tailoring finish wraps exposed open plain-seam allowances cleanly inside lightweight silk or rayon bias strips on unlined coats?', opts: ['Basting stitch', 'Hong Kong seam finish', 'Box pleat', 'Pinking zig-zag'], ans: 1, exp: 'Hong Kong bias binding showcases neat durable luxury interiors without heavy lining bulk.' }
    ]
  },
  {
    w: 10,
    title: 'Ankara Motif Placement, Pattern Matching & Optical Proportions',
    subs: ['Centering Bold Circles/Motifs Symmetrically Down Center Front', 'Cutting Directional Prints "One-Way" (Nap / Head-Up Layout!)', 'Using Vertical Stripes & Colour-Blocking Flatteringly'],
    sum: 'Positioning striking Nigerian print patterns thoughtfully so bold geometric medallions frame faces cleanly rather than clashing sideways.',
    sec1: 'Look closely at gorgeous Ankara prints before slapping patterns flat! Check **Print Direction (Nap)**: do drums, crowns, umbrellas, or portraits face **UPWARD**? Never accidentally cut back skirt panels upside-down ("two-way cutting") on directional prints—order extra 0.5 yard so **ALL panels cut One-Way UPWARD**! And always center big bold **medallions/circles symmetrically down Center Front**, never leaving half an awkward target circle stuck awkwardly over one bust corner!',
    tblHeaders: ['Print Layout Rule', 'Smart Cut Decision', 'Unflattering Oops'],
    tblRows: [
      ['Directional Motifs (Faces/Crowns)', 'Cut ALL front, back & sleeves strictly One-Way UP!', 'Flipping back panel upside-down to save cloth -> inverted umbrellas on back!'],
      ['Giant Medallion / Border Prints', 'Center bold motif symmetrically along Center Front line', 'Unbalanced circular bullseye landing haphazardly on one hip!'],
      ['Plaid / Bold Stripes', 'Match horizontal stripes neatly across side seams & zippers!', 'Staggered broken stripes jutting awkwardly across front zipper!']
    ],
    sec2: '**Always lay patterns singly (Right-Side Up)** on loud bold-circle Ankara prints rather than cutting blind on double folds—you see EXACTLY where every motif lands!',
    takeaways: [
      'Always inspect Ankara designs for directional motifs before laying out patterns so all pieces face one direction.',
      'Single-layer flat layout lets tailors align prominent motifs symmetrically across center fronts and side seams.'
    ],
    qs: [
      { q: 'Before pinning blouse patterns onto an Ankara print covered in printed guitars and crowns, why must a tailor inspect motif direction first?', opts: ['Saves button costs', 'Directional prints must be laid strictly One-Way upright so crowns/guitars don’t stand upside down on back panels or sleeves', 'Makes seams thicker', 'Prevents dye washout'], ans: 1, exp: 'Nap-aware single-direction cutting maintains clean visual orientation across every panel.' },
      { q: 'Why do skilled Nigerian designers cut single-layer (opened flat, Right-Side Up) rather than blind double-folded layouts on giant medallion Ankara prints?', opts: ['Uses dull shears nicely', 'Lets you visibly center symmetrical bold geometric medallions cleanly down Center Front and match patterns across side seams', 'Reduces measurement accuracy', 'Skips grainlines'], ans: 1, exp: 'Visual right-side placement avoids awkward asymmetric motif clipping across major seams.' }
    ]
  },
  {
    w: 11,
    title: 'Project 2: Assembling & Fitting a Complete Lined Skirt With Zip & Waistband',
    subs: ['Constructing & Pressing Front/Back Darts Cleanly', 'Attaching Lining Shorter by 2 cm Than Outer Hem', 'Final Live Fitting Check Around Waist, Hips & Vent'],
    sum: 'Completing a polished lined straight pencil skirt featuring smooth waist darts, centred zip, interfaced waistband, and walking vent.',
    sec1: 'Pull Weeks 1–10 smoothly into your showcase **JSS 2 Straight Skirt!** Sew **Front & Back waist darts** first and press neatly toward center! Stitch **Center-Back seam & Lapped/Centred Zipper**, leaving the **bottom `15 cm` walking slit/vent** open cleanly so legs move freely! Attach smooth **Cotton Lining (`cut 2.5 cm shorter than outer skirt` so lining NEVER peeks awkwardly beneath your hem!)**, baste waist layers together, sew your **interfaced waistband cleanly**, mark level floor hem with yardstick, and blind-slip hem smoothly!',
    tblHeaders: ['Skirt Construction Milestone', 'Key Pro Rule', 'Common Fitting Check'],
    tblRows: [
      ['Lining Length Rule', 'Cut & hem cotton lining ~2.5 cm SHORTER than outer skirt', 'Lining peeking below Ankara skirt spoils crisp silhouette!'],
      ['Back Walking Slit / Vent', 'Reinforce top of vent cleanly with tiny horizontal bar-tack!', 'Unreinforced slit tops rip upward first long stair step!'],
      ['Horizontal Hem Check', 'Measure height UP from flat floor (not down from waist!)', 'Curved bodies dip front/back hems if measured down blindly!']
    ],
    sec2: '**GOLDEN HEM SECRET:** Always level skirts cleanly by measuring **UP FROM THE FLAT FLOOR** with a yardstick while standing flat-footed—bodies aren’t flat cylinders!',
    takeaways: [
      'Finish skirt linings ~2.5 cm shorter than the outer shell so lining never drops visibly below the hemline.',
      'Reinforce the top corner of back walking slits with sturdy bar-tacking to prevent vertical splitting when climbing stairs.'
    ],
    qs: [
      { q: 'Why is a straight lined skirt’s inner lining ALWAYS hemmed roughly 2–2.5 cm shorter than the outer Ankara or suiting shell?', opts: ['Saves 5 metres cloth', 'Prevents the lighter inner lining from shifting downward and peeking visibly beneath the outer hemline during movement', 'Tightens zippers', 'Hides darts'], ans: 1, exp: 'Slightly recessed lining hemlines stay cleanly concealed inside all day.' },
      { q: 'When levelling the hemline on a finished fitted skirt before blind-hemming on a live model, why should you measure evenly UPWARD from the flat floor rather than blindly downward from the waist?', opts: ['Floors grow taller', 'Curved hips and posture variations pull hems unevenly—measuring up from flat floor guarantees a razor-level horizontal hemline visually', 'Skips pinning', 'Adds wearing ease'], ans: 1, exp: 'Floor-referenced levelling compensates naturally for three-dimensional hip protrusion.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 2 Fashion & Garment Making Term 2 Synthesis',
    subs: ['Integrating Body Ease, Skirt Slopers, Zippers & Facings', 'Reviewing Set-In Sleeve Ease, Pleats & Motif Placement', 'Transition Preview to JSS 3 Bodice & Collars'],
    sum: 'Consolidating JSS 2 skirt engineering, zipper precision, sleeve cap ease, and Ankara pattern artistry.',
    sec1: 'What a giant leap from JSS 1 pouches! Today you draft personalized **1:1 Straight Skirt Blocks** from true ease-adjusted measurements, sew flat dimple-free **Waist Darts**, insert centred/lapped **Zippers** seamlessly, keep **Neckline Facings hidden via Understitching**, balance **Set-In Sleeve Cap Ease**, and showcase striking **Nigerian Print Symmetry**! Next year in **JSS 3 BECE**, we expand smoothly up the torso into **Bodice Blocks, Collars, Trouser Drafting & Kaftan Construction**!',
    tblHeaders: ['JSS 2 Mastery Pillar', 'Verified Technique', 'Next Step (JSS 3)'],
    tblRows: [
      ['Skirt & Waist Construction', 'Waist cord, 3–5 cm hip ease, dimple-free darts, interfaced waistband', 'Full Fitted Bodice Block & Princess Seams!'],
      ['Closures & Cleanliness', 'Baste-first centred zip, understitched facings, serged/zig-zag interiors', 'Invisible Zippers & Two-Piece Shirt Collars!'],
      ['Fabric & Design Intelligence', '3× Knife pleats, 2-row gathers, One-Way medallion cutting', 'Trouser Crotch Curves & Kaftan Embroidery!']
    ],
    sec2: 'Save your sturdy **cardboard/brown-paper JSS 2 Skirt Block** cleanly hung on a pattern hook—tailors treasure verified slopers for years!',
    takeaways: [
      'Accurate body ease, verified pattern seams, understitching, and baste-first zippers create clean boutique garments.',
      'Archiving clean verified paper slopers accelerates custom commissions across future classes.'
    ],
    qs: [
      { q: 'Which trio of precision JSS 2 techniques solves (1) dimpled darts, (2) outward-flipping neck facings, and (3) wavy misaligned zippers cleanly?', opts: ['Big backtacks, raw iron glue, pulling cloth hard', 'Tangent dart run-off with hand-tied tails + 2 mm facing understitching + baste-first flat seam zipper insertion', 'Skipping pins, narrow darts, giant needles', 'Cutting paper with fabric shears'], ans: 1, exp: 'Each targeted structural control eliminates a classic rookie garment defect completely.' },
      { q: 'How does measuring vertical lengths cleanly from a tied natural-waist cord benefit both JSS 2 skirts and upcoming JSS 3 full bodice blocks?', opts: ['Eliminates hip ease', 'Gives upper bodice lengths and lower skirt lengths an identical verified horizontal meeting line so waist seams sit level cleanly', 'Replaces overlockers', 'Shrinks bias tape'], ans: 1, exp: 'Consistent horizontal waist referencing guarantees seamless upper-to-lower garment joining.' }
    ]
  }
];

const JSS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Drafting the Basic Female Bodice Block (Bust, Shoulder & Armhole)',
    subs: ['Upper Body Profile: Bust, Across-Back, Across-Front & Nape-to-Waist', 'Calculating Bust Dart Depth & Armhole Scye Depth', 'Why Front Bodices Differ Widthwise From Back Bodices!'],
    sum: 'Drafting a personalized upper-torso bodice sloper balancing front bust projection cleanly against narrower back shoulders.',
    sec1: 'Unlike flat cylinders, the human ribcage curves deeply forward over the chest! Therefore, your **Front Bodice (`1/4 Bust + 1.5–2 cm ease`)** sits slightly **WIDER** than your **Back Bodice (`1/4 Bust + 0.5–1 cm ease`)** AND includes a **`3–5 cm` Front Bust Dart** pulling excess vertical front fabric neatly toward the **Bust Apex** so side seams never swing crooked forward! Notice also **Back Shoulder Seam carries `~1 cm` extra length eased subtly onto Front Shoulder** to hug curved upper shoulder blades softly without gaping!',
    tblHeaders: ['Bodice Section', 'Front Block Trait', 'Back Block Trait'],
    tblRows: [
      ['Center Line Cut', 'Cut Center Front on FOLD (unless buttoned!)', 'Center Back holds zipper OR 1.5 cm shaping sway curve'],
      ['Shoulder Slope & Length', 'Steeper front neck drop; zero shoulder dart', 'Higher back neck; ~1 cm shoulder ease or tiny shoulder dart'],
      ['Bust Projection Control', 'Includes side/waist Bust Dart aimed 2.5 cm shy of Bust Apex!', 'Smooth narrower Across-Back avoiding baggy wings!']
    ],
    sec2: '**GOLDEN BUST RULE:** Every bodice bust dart **STOPS `2.5 cm` (`1 inch`) SHORT OF THE EXACT BUST POINT (APEX)**—pointing right into a tiny soft dome rather than poking sharply onto the nipple!',
    diagram: 'fashion-pattern-seam',
    takeaways: [
      'Front bodice blocks carry slightly more bust width and dedicated bust darts than back blocks to cover chest projection cleanly.',
      'Aim all bust and waist darts toward the Bust Apex while stopping stitching ~2.5 cm short for smooth anatomical rounding.'
    ],
    qs: [
      { q: 'Why must tailored bust and waist darts on a bodice pattern STOP roughly 2.5 cm (1 inch) short of the actual Bust Point (Apex)?', opts: ['Saves cotton', 'Stopping 2.5 cm short distributes fabric softly around the rounded breast mound instead of creating harsh sharp pointed cones', 'Hides zippers', 'Widens armhole'], ans: 1, exp: 'Offsetting dart termination prevents awkward peaked fabric distortion right at the apex.' },
      { q: 'When drafting custom upper bodice patterns, why is the Front Across-Chest + Bust block usually drafted slightly wider with a side/waist dart compared to the Back block?', opts: ['Arms bend backwards', 'Forward chest projection requires additional horizontal and vertical fabric contour that converts into smooth bust shaping', 'Back cloth stretches more', 'Collars sit behind'], ans: 1, exp: 'Anterior thoracic curvature demands asymmetric front depth controlled via bust darts.' }
    ]
  },
  {
    w: 2,
    title: 'Dart Manipulation: Slash-and-Spread & Classic Princess Seams',
    subs: ['Rotating Side Bust Dart Cleanly Into Shoulder, Armhole or Waist', 'Transforming Two Bodice Darts Into Sleek Princess Lines', 'Notching Curved Princess Panels for Foolproof Matching'],
    sum: 'Converting plain boxy bodice darts artfully into sculpted Princess Seams using paper slash-and-spread geometry.',
    sec1: 'Want that sleek timeless Nigerian **6-panel Ankara gown silhouette** hugging curves without a single exposed triangular dart? Use **Dart Manipulation (`Slash-and-Spread`)**! All darts radiating around the Bust Apex belong to ONE 360° circle—close the side bust dart cleanly on paper and slash upward along a sweet smooth curve from **mid-armhole (or shoulder) straight through the Bust Apex down into the Waist Dart!** Separate Front into **Center-Front & Side-Front Princess Panels**, mark matching **double notches right across the apex curve**, and stitch smoothly—zero visible darts, couture fit!',
    tblHeaders: ['Design Transformation', 'Method', 'Match Safety Tip'],
    tblRows: [
      ['Side -> Waist Dart Rotate', 'Close paper side dart; slash & open waist dart wider', 'Gives clean sleek side seams for bold geometric prints!'],
      ['Armhole Princess Seam', 'Curve from mid-armhole -> Bust Apex -> waist dart edge', 'Cut 2 matching notches right around bust curve so panels match cleanly!'],
      ['Shoulder Princess Seam', 'Line sweeps smoothly from mid-shoulder -> Apex -> waist', 'Ideal for corporate structured Ankara office dresses & corsets']
    ],
    sec2: '**ALWAYS notch curved Princess Seam panels cleanly across the apex!** Since one edge curves outward (convex) and its mate curves inward (concave), **stitches ONLY meet accurately along the stitched `1.5 cm` seam line**, NOT raw outer paper edges!',
    takeaways: [
      'Darts pivoting around the Bust Apex can be rotated cleanly into any seam direction—creating sculpted Princess seams.',
      'Notching bust curves and aligning actual 1.5 cm seam lines (rather than raw edges) prevents twisted Princess seams.'
    ],
    qs: [
      { q: 'When converting a basic two-dart bodice block into a sleek curved Princess-Seam dress pattern, why does closing the paper side bust dart force the waist or armhole line to spread wide open cleanly?', opts: ['Paper grew wet', 'Total 3D anatomical bust contour volume stays mathematically constant—rotating away from one location transfers exact shaping seamlessly to the new cut line', 'Scissors stretched grain', 'Sleeves shrank'], ans: 1, exp: 'Conservation of surface angle keeps total garment ease and bust room invariant.' },
      { q: 'When pinning an outward-curved Center-Front Princess panel to an inward-curved Side-Front panel, which lines MUST match accurately at matching notches?', opts: ['Outer raw frayed fabric edges only', 'The actual 1.5 cm internal stitching seam lines (with small curve clips along the concave side!)', 'Bottom hem only', 'Selvedge dots'], ans: 1, exp: 'Opposite curve radii differ in length at raw margins; matching true stitch paths yields smooth contours.' }
    ]
  },
  {
    w: 3,
    title: 'Diagnosis & Fitting Alterations: Gaping Armholes, Tight Hips & Swayback',
    subs: ['Pinning Out Gaping Armhole Voids ("Pinch-Out" Pattern Fix)', 'Slashing Tight Hip / Bust Blocks With Extra Parallel Ease', 'Correcting Center-Back Wrinkle Pools ("Swayback Fix")'],
    sum: 'Diagnosing why ready-made patterns pucker on real Nigerian postures and altering paper blocks smoothly before cutting good cloth.',
    sec1: 'Real humans vary wildly in posture—learn **3 signature fitting rescues!** **(1) Gaping Armhole:** If sleeveless armholes poke ugly open flaps outward, pinch `1–1.5 cm` wedge shut along the paper armhole right toward the Bust Apex (`closing a mini-dart`) and rotate it cleanly down into your waist dart! **(2) Swayback Horizontal Folds:** Horizontal puddles wrinkling just above the buttocks? Pinch a horizontal tapered wedge (`0 cm` at sides -> `2 cm` at Center-Back waist) smoothly out of the Center-Back paper pattern! **(3) Tight Hip:** Slash vertically down the paper hip curve and spread cleanly adding `1–2 cm` per panel!',
    tblHeaders: ['Fitting Symptom on Body', 'Root Cause', 'Clean Pattern Fix'],
    tblRows: [
      ['Sleeveless Armhole Gapes Open', 'Excess bust-cup depth escaping into open armhole', 'Pin out 1–1.5 cm wedge at armhole & transfer down into waist dart!'],
      ['Horizontal Wrinkles Above Seat', 'Curved hollow lower back ("Swayback" posture)', 'Remove tapered horizontal wedge across Center-Back waist (2 cm -> 0 cm side)!'],
      ['Pulling Horizontal Folds Across Hip', 'Skirt circumference too narrow for fullest seat', 'Let out side seam allowances OR add tapered ease panel on pattern!']
    ],
    sec2: '**ALWAYS test complex expensive bridal/Ankara blocks first in cheap plain brown calico ("Toile / Muslin")**—fixing a gaping armhole on ₦2,000 calico saves ruining ₦35,000 lace!',
    takeaways: [
      'Horizontal fabric folds sitting above the buttocks indicate a hollow Swayback posture resolved by shortening Center-Back waist length.',
      'Testing new pattern blocks in inexpensive cotton toile prevents costly errors on expensive ceremonial lace or Ankara.'
    ],
    qs: [
      { q: 'Seeing horizontal fabric wrinkles pooling directly above the buttocks along a fitted dress’s Center-Back waist usually diagnoses which common posture adjustment?', opts: ['Oversized sleeves', 'Swayback (hollow lower-back curvature requiring a tapered Center-Back horizontal waist tuck)', 'Too narrow neckline', 'Long shoulder pads'], ans: 1, exp: 'Shortening Center-Back torso length cleanly removes slack excess over concave lumbar curves.' },
      { q: 'Why do bespoke dressmakers stitch a quick cheap cotton "Toile" (muslin mock-up) before cutting costly imported lace or Aso-Ebi silk?', opts: ['Uses spare leftover bobbins', 'Reveals exact fit adjustments (armhole gaps, bust apex height, hip ease) safely before permanently cutting expensive delicate cloth', 'Cleans sewing machine feed dogs', 'Eliminates measuring tapes'], ans: 1, exp: 'Low-cost prototyping catches structural posture differences risk-free.' }
    ]
  },
  {
    w: 4,
    title: 'Mastering Invisible Zippers & Seamless Back Closures',
    subs: ['Steaming Coils Open Flat Gently Before Stitching!', 'Using an Authentic Twin-Groove Invisible Zipper Foot', 'Finishing Clean Top Waistband Hooks Over Concealed Zips'],
    sum: 'Installing near-magic invisible dress zippers where zero external stitching shows anywhere down the center back.',
    sec1: 'Modern Nigerian evening gowns demand **Invisible Zippers** where fabric colors kiss invisibly with ZERO visible topstitching! Secret pro trick #1: **Iron-press the curled plastic zipper coils gently FLAT OPEN** at low warmth right before pinning (`turns coils upright so needle stitches deep inside the crease!`)! Secret pro trick #2: Snap on your specialized **Twin-Groove Invisible Zipper Foot**—one tunnel groove hugs and rolls the coils slightly aside so your straight needle hits dead inside the root ditch! Sew **BEFORE** closing the lower Center-Back skirt seam cleanly!',
    tblHeaders: ['Invisible Zip Step', 'Pro Trick', 'Why Ordinary Feet Fail'],
    tblRows: [
      ['1. Prep Coils', 'Press coils gently open flat (low heat!) right side down', 'Curled factory teeth hide root crease -> leaving ugly visible zip gap!'],
      ['2. Sew Open Seam FIRST', 'Sew left & right zip tapes BEFORE closing lower Center-Back seam', 'Reversing order traps bottom zip stop awkwardly!'],
      ['3. Twin-Groove Foot', 'Snug coil inside groove; stitch right up against plastic root', 'Standard wide foot can’t roll coil edge aside cleanly']
    ],
    sec2: 'Finish the final `4 cm` transition seam below the invisible zip stop cleanly using your narrow **regular one-sided zipper foot** shifted 1 mm tightly beside the closed tail—zero puffy "butt dimple" below the zipper!',
    takeaways: [
      'Gently pressing invisible zipper coils open flat and stitching down the root crease with an invisible zipper foot yields a seam-like closure.',
      'Attach invisible zippers to open back edges BEFORE stitching the remaining lower center-back seam.'
    ],
    qs: [
      { q: 'What simple pre-stitching iron preparation lets a dressmaker stitch tightly right inside the hidden crease of an invisible zipper so teeth vanish completely when zipped?', opts: ['Melt teeth flat shut completely', 'Gently press the curled nylon zipper coils open flat with a low-heat iron before pinning', 'Stretch tape diagonally', 'Cut metal stop off'], ans: 1, exp: 'Opening curled coil folds exposes the true root seam groove cleanly to the presser foot tunnel.' },
      { q: 'In what sequence do pros sew a dress’s Invisible Zipper relative to closing the rest of the Center-Back seam below it?', opts: ['Sew bottom Center-Back closed first then force zip inside', 'Stitch both sides of the invisible zipper onto OPEN back panels first, zip shut, then connect the remaining lower back seam snugly using a regular zipper foot', 'Sew zipper upside down', 'Glue lower seam'], ans: 1, exp: 'Open flat panels simplify precise coil alignment along both garment sides before lower closure.' }
    ]
  },
  {
    w: 5,
    title: 'Drafting & Constructing Collars: Peter-Pan vs Two-Piece Shirt Collars',
    subs: ['Flat Peter-Pan Collar Trace From Overlapping Bodice Neckline', 'Two-Piece Shirt Collar: Curved Stand + Pointed Fall', 'Clipping Curves, Grading Allowances & Crisp Corner Points'],
    sum: 'Drafting flat rounded Peter-Pan collars alongside structured two-piece school/office shirt collars with fused crisp stands.',
    sec1: 'Learn BOTH iconic collars cleanly! For a sweet **Peter-Pan Collar** (nursery & girls’ uniforms), overlap front and back bodice shoulder patterns by **`1.5 cm` at outer shoulder tips** (zero-neck gap!) and trace directly around the curve! For a sharp structured **Shirt Collar**, draft TWO separate pieces: **(1) Curved Collar Stand** (wraps upright smoothly around neck) and **(2) Upper Collar Fall** (folds neatly down over the stand)! **Grade seam allowances** (`trim inner under-collar allowance narrower to ~4 mm, outer upper collar ~7 mm`) so thick seam ridges never print through crisp pressed collars!',
    tblHeaders: ['Collar Style', 'Pattern Construction Rule', 'Pro Crispness Secret'],
    tblRows: [
      ['Flat Peter-Pan Collar', 'Overlap front/back shoulder TIPS 1.5 cm -> trace flat edge', 'Cut Under-Collar ~2 mm narrower on outer curve ("Turn-of-Cloth")!'],
      ['Two-Piece Shirt Collar', 'Separate curved Collar Stand + Pointed Fall', 'Interface Top Collar + Outer Stand firmly; snip corners cleanly!'],
      ['Mandarin / Nehru Stand', 'Curved band hugging neck without folded top leaf', 'Ideal sleek collar for Senator suits & clean corporate tunics!']
    ],
    sec2: '**"Turn-of-the-Cloth" Pro Rule:** Make the upper collar piece **`2 mm` wider along the outer curve** than the under-collar—that micro-allowance subtly pulls the seam slightly underneath so under-collar NEVER peeks visibly upward!',
    takeaways: [
      'Overlapping outer shoulder points slightly when tracing bodice necklines prevents flat Peter-Pan collars from rippling outward.',
      'Grading enclosed collar allowances and adding tiny upper-collar roll allowance keeps points crisp and seams invisible from above.'
    ],
    qs: [
      { q: 'When drafting a flat Peter-Pan collar directly from front and back bodice patterns, why do patternmakers overlap the outer shoulder tips by ~1.5 cm rather than laying shoulders flat edge-to-edge?', opts: ['Saves chalk', 'Creates a controlled shorter outer collar circumference that sits hugged smoothly flat around sloping human shoulders without wrinkling', 'Widens chest', 'Shortens sleeves'], ans: 1, exp: 'Reducing outer-edge sweep mirrors curved shoulder slope cleanly when rolled.' },
      { q: 'Why do bespoke shirtmakers trim one inner seam allowance layer narrower than its partner ("grading seams") inside thick interfaced shirt collars?', opts: ['Lightens button weight', 'Staggers enclosed fabric thickness smoothly like staircases so lumpy bulky steps don’t stamp visibly onto the pressed top collar', 'Hides thread colour', 'Replaces pins'], ans: 1, exp: 'Staggered seam trimming prevents thick stepped ridges telegraphing through pressed layers.' }
    ]
  },
  {
    w: 6,
    title: 'Introduction to Trouser & Short Block Drafting (Crotch Depth & Seat)',
    subs: ['Measuring Outseam, Inseam & Seated Body Rise (Crotch Depth)', 'Extending Front & Back Fork Hooks Correctly (Back Hook Twice Front!)', 'Understanding Why Back Rise Sits Higher Than Front Waist'],
    sum: 'Unlocking the geometry of comfortable trousers and shorts—why back seat hooks extend wider and back waists rise higher.',
    sec1: 'Why do cheap badly drafted trousers pull tight painfully between the legs OR drop awkwardly low in back whenever you sit down? Wrong **Crotch Rise & Fork Geometry**! Measure **Body Rise (Crotch Depth)** cleanly with the client **sitting straight on a flat wooden stool** (`waist string straight down to stool wood` = exact seat height!)! Now note the two unbreakable trouser truths: **(1) Back Crotch Fork extension is roughly TWICE as wide as Front Fork (`~1/8–1/10 Hip` vs `~1/20 Hip`)**; and **(2) Center-Back Waist rises `2–3 cm` HIGHER** than Center-Front so sitting down NEVER flashes underwear!',
    tblHeaders: ['Trouser Geometry Zone', 'Front Pattern Rule', 'Back Pattern Rule'],
    tblRows: [
      ['Seated Body Rise', 'Measure waist-to-chair straight seated height (+1 cm ease)', 'Identical base rise line—then extend Center-Back waist UP +2.5 cm!'],
      ['Crotch Fork Extension', 'Shorter (~1/20 Hip) shallow curve', 'Much deeper (~1/8 to 1/10 Hip) sweeping curve cradling seat cleanly!'],
      ['Grainline Check', 'Exact straight Crease Line centered along thigh/knee!', 'Keep Center Crease strictly parallel to selvedge or pant leg twists!']
    ],
    sec2: '**NEVER ignore the center Crease Grainline on trousers!** Twisting one pant leg off-grain makes the trouser seam twist weirdly around your ankle every step!',
    takeaways: [
      'Measure Body Rise accurately with the client seated flat on a hard bench so trouser crotch depth fits comfortably.',
      'Back trouser blocks require roughly twice the crotch fork extension and ~2.5 cm extra Center-Back waist rise to allow comfortable sitting.'
    ],
    qs: [
      { q: 'How should a tailor accurately measure a student’s true "Body Rise / Crotch Depth" before drafting fitted shorts or uniform trousers?', opts: ['Measure standing from shoulder to knee', 'Seat the student upright on a flat hard chair/bench and measure vertically from waist string straight down to the chair surface', 'Wrap tape diagonally around ankle', 'Guess half of outseam'], ans: 1, exp: 'Seated vertical measurement captures exact pelvic sitting height cleanly.' },
      { q: 'Why does a well-drafted back trouser block feature a significantly longer crotch fork hook and a ~2.5 cm higher Center-Back waistline than the front block?', opts: ['Hides socks', 'Accommodates curved gluteal mass and downward skin/fabric pull while bending or sitting so the back waist stays covered', 'Saves zip cost', 'Tightens ankles'], ans: 1, exp: 'Deeper back fork length and elevated waist rise compensate cleanly for seated pelvic rotation.' }
    ]
  },
  {
    w: 7,
    title: 'Garment Linings, Bagging Out Sleeveless Dresses & Concealed Hems',
    subs: ['Constructing Matching Inner Cotton Lining Smoothly', 'Bagging-Out Sleeveless Armholes Using the "Burrito Pull" Trick!', 'Securing Loose Floating Lining Hems With French Tacks'],
    sum: 'Lining sleeveless gowns impeccably cleanly using the "Burrito Method" with zero raw seams exposed anywhere inside.',
    sec1: 'Want inside seams on sleeveless Ankara party dresses to look **$500-boutique spotless**? Learn the **Sleeveless "Burrito Pull-Through" Method**! Sew outer dress shoulders + lining shoulders **apart FIRST**, lay them right-sides-together, and stitch the entire **Neckline & Front/Back Armholes? Wait—for clean Burrito:** stitch Neckline RST -> flip right-side-out -> roll left half neatly rolled inside like a tight sausage ("Burrito") -> wrap front/back right armhole lining right-sides-together around the rolled sausage -> sew clean curve -> pull whole dress magically right-side-out through the rolled gap -> repeat other armhole -> close side seams neatly continuously down outer & lining!',
    tblHeaders: ['Lining Step', 'Smart Trick', 'Result'],
    tblRows: [
      ['Neck & Shoulder First', 'Understitch lining along neckline so it hugs inside invisibly', 'Clean sharp scoop/V-necklines with zero bulky edge bindings!'],
      ['Burrito Armhole Roll', 'Tuck garment softly inside open shoulder/side tunnel -> stitch armhole -> pull through!', '100% enclosed sleek sleeveless armholes with zero messy hand-slip stitches!'],
      ['French Thread Tacks', '2.5 cm braided thread swing-tacks linking lining hem softly at side seams', 'Prevents loose linings bunching up awkwardly around knees!']
    ],
    sec2: 'Finish loose floating coat/gown linings cleanly at side hems with tiny **2 cm French Thread Tacks**—keeps linings anchored cleanly while still letting outer cloth hang naturally free!',
    takeaways: [
      'The Burrito roll-and-pull method encloses sleeveless armholes cleanly inside outer fabric and lining with zero exposed allowances.',
      'Flexible French thread tacks gently tether floating skirt linings to outer side seams without pulling outer hems distorted.'
    ],
    qs: [
      { q: 'What problem does a 2 cm flexible "French Thread Tack" solve at the lower side seams between a dress’s outer shell and loose hanging lining?', opts: ['Replaces zippers', 'Keeps the lining softly anchored from twisting or bunching up without locking the hem stiffly flat', 'Shortens sleeves', 'Adds neckline lace'], ans: 1, exp: 'Flexible thread tacks preserve independent fabric drape while stopping internal shifting.' },
      { q: 'Why do modern Nigerian couture houses love the "Burrito Method" on lined sleeveless Ankara dresses?', opts: ['Adds cheese flavour', 'Produces completely enclosed, seamless, fray-free sleeveless armholes cleanly by machine without tedious slow hand-blind-stitching', 'Skips side seams', 'Requires zero lining'], ans: 1, exp: 'Rolling the bodice through open shoulder/side passages encloses raw armhole seams cleanly.' }
    ]
  },
  {
    w: 8,
    title: 'Traditional Nigerian Garments: Buba, Wrapper, Kaftan & Adire Craft',
    subs: ['Constructing Traditional Yoruba Buba & Sleeves cleanly', 'Drafting Sleek Nigerian Kaftan Neck Plackets & Pocket Bags', 'Balancing Bold Ankara Borders Across Flowing Wrappers'],
    sum: 'Drafting iconic indigenous Nigerian Buba tops, neat Kaftan/Senator fronts, and crisp concealed side-seam wrapper pockets.',
    sec1: 'Celebrate heritage craftsmanship with clean modern engineering! Classic **Buba** blouses cut effortlessly with grown-on flowing sleeves and deep graceful wide boat necklines—upgrade fit cleanly by **rounding underarm curves smoothly (`6 cm` corner radius)** so stiff seams never tear under lifted arms! On sleek men’s/boys’ **Nigerian Kaftans & Senator Tunics**, cut crisp **Square/Round Interfaced Front Neck Plackets**, reinforce bottom placket corners solidly with **double-folded triangle/square box tacks**, and slip deep **Concealed In-Seam Side Pockets** cleanly `12 cm` below waistlines!',
    tblHeaders: ['Heritage Piece', 'Traditional Weakness If Rushed', 'Modern Tailored Upgrade'],
    tblRows: [
      ['Wide Buba Underarm', 'Sharp 90° underarm corner rips easily when reaching!', 'Smooth generous curve + bias reinforce underarm curve!'],
      ['Kaftan Front Placket', 'Wrinkled flimsy front neckline curls after 1 laundry', 'Crisp light fusible cotton stay + sharp 1 mm clean edgestitch + box-tack!'],
      ['In-Seam Side Pocket', 'Drooping pocket bags flip outside side seams awkwardly', 'Understitch pocket opening + anchor top pocket corner cleanly into waistband/stay!']
    ],
    sec2: 'NEVER skip **clipping right into inside placket seam corners cleanly** (`stopping 1 mm shy of corner stitches!`) before folding crisp Senator/Kaftan neck plackets flat—otherwise corners bulge crooked!',
    takeaways: [
      'Smoothly curved underarm intersections prevent classic 90-degree sleeve tears in traditional Nigerian Buba silhouettes.',
      'Cleanly interfaced front neck plackets and corner box-tacking elevate Kaftan and Senator tops to tailored quality.'
    ],
    qs: [
      { q: 'When crafting traditional wide-sleeved Nigerian Buba blouses, how can a tailor stop underarm seams from tearing suddenly when the wearer reaches high upward?', opts: ['Use loose running basting', 'Draft a smooth generous curved underarm transition and clip/reinforce the curve cleanly rather than stitching a sharp rigid 90° corner', 'Cut fabric diagonally', 'Omit shoulder join'], ans: 1, exp: 'Curved stress transitions eliminate sharp fabric tear concentrations under arm extension.' },
      { q: 'What guarantees a sharp wrinkle-free front neckline opening on sleek Nigerian Kaftan or Senator tunics?', opts: ['Thick plastic wire', 'Firm fusible cotton interfacing inside the placket, crisp corner clipping, and tight 1 mm edgestitching with reinforced bottom box-tack', 'Zig-zag outside only', 'Raw unpressed seams'], ans: 1, exp: 'Structured stay reinforcement paired with crisp corner grading locks geometric collar alignment.' }
    ]
  },
  {
    w: 9,
    title: 'BECE Fashion & Garment Practical Sprint: Timed Pattern-to-Finish Drill',
    subs: ['Decoding BECE Practical Instructions & Seam Allowance Specs', 'Organizing Pressing Iron, Pins & Overlocking Stations Efficiently', 'Quality-Checking Stitches, Tension & Thread Trims Under Time'],
    sum: 'Practising calm timed Junior WAEC / BECE garment practical assembly with tidy workstation workflow.',
    sec1: 'External **BECE (JSS 3) Fashion practicals** test accuracy, speed, and neatness cleanly together—never panic! Read the whole instruction card **TWICE** (`check exact seam allowances requested, e.g., 1.5 cm, and whether darts or French seams are specified!`), notch patterns carefully BEFORE lifting fabric pins, batch-sew all straight lines cleanly together before rising to press (**"Chain-Sewing & Batch-Pressing"** cuts wasted bench walking in half!), and guard the final **10 minutes STRICTLY** for trimming wispy threads, neat steam pressing, and counting EVERY straight pin out!',
    tblHeaders: ['Timed BECE Phase', 'Recommended Split (2-Hr Practical)', 'Critical Marks Saver'],
    tblRows: [
      ['1. Read, Layout & Cut', '25 minutes calm prep', 'Verify lengthwise grain + double-check EVERY notch & chalk dart mark!'],
      ['2. Batch Sew & Finish', '65 minutes steady workflow', 'Sew matching darts/seams in tidy batches -> press before crossing seams!'],
      ['3. Trim, Steam & Sweep', 'Final 15–20 minutes protected!', 'Zero loose threads; remove all basting stitches; sweep EVERY pin out!']
    ],
    sec2: '**Batching saves huge minutes:** Sew ALL four darts cleanly -> press all four together -> sew ALL side/shoulder seams -> press open -> finish hem! Jumping up to iron after every single 10-cm seam wastes 25 minutes!',
    takeaways: [
      'Batching repetitive sewing steps before moving to the pressing table maximizes neat accuracy within timed BECE practicals.',
      'Reserve the final 15 minutes strictly for removing temporary basting, trimming threads, crisp pressing, and removing pins.'
    ],
    qs: [
      { q: 'During a timed 2-hour BECE Fashion practical exam, what production habit ("batching") saves major minutes without sacrificing tailoring quality?', opts: ['Skip ironing completely', 'Group consecutive sewing operations (e.g., all darts, then seams) together before rising smoothly to batch-press at the ironing board', 'Leave pins inside', 'Use fastest messy longest stitches'], ans: 1, exp: 'Minimizing repeated transitions between sewing chair and pressing station boosts rhythm cleanly.' },
      { q: 'Which overlooked leftover item frequently costs BECE practical candidates easy finishing marks right at the bell?', opts: ['Neat blind hems', 'Forgetting to pull out visible contrasting temporary basting threads, unclipped dangling thread tails, or stray pins', 'Pressed flat seams', 'Backtacked zipper ends'], ans: 1, exp: 'Final clean-up inspection protects hard-earned construction marks.' }
    ]
  },
  {
    w: 10,
    title: 'Fabric Defects, Stain Rescue & Professional Garment Presentation',
    subs: ['Spotting Mill Dye Streaking & Snags BEFORE Cutting!', 'Emergency Chalk/Grease & Iron-Shine Rescue in the Studio', 'Folding, Packaging & Hanging Finished Bespoke Outfits'],
    sum: 'Inspecting fresh cloth bolts over bright light first, saving accidental workshop marks calmly, and packaging outfits attractively.',
    sec1: 'Rule #1 when a client drops cloth off: **Unroll & inspect the ENTIRE length over daylight BEFORE scissors touch!** Catch weaving holes, dye streaks, or damp mildew stains immediately and alert the client upfront so defective bolt spots can hide in tiny cuffs or be exchanged at market! Oops—got tiny pencil/machine-oil spot on crisp white cotton? Dab **cornstarch/baby powder** immediately onto fresh oil (`NEVER scrub wet with dirty water!`) to lift oil gently out overnight, and press gently with diluted white vinegar on slight glossy iron marks!',
    tblHeaders: ['Studio Mishap / Defect', 'Immediate Smart Rescue', 'Worsening Panic Error'],
    tblRows: [
      ['Tiny Drop Sewing-Machine Oil', 'Sprinkle clean white cornstarch/talc immediately -> brush dry next morning!', 'Rubbing hard with bare fingers smears grease permanently wider!'],
      ['Mill Dye Streak on Bolt', 'Spot BEFORE cutting! Call client or route cleanly into underside waist lining', 'Cutting blind then discovering giant white stripe down front chest!'],
      ['Finished Gown Delivery', 'Steam crisp -> hang inside clear breathable garment bag + care note!', 'Crumpling warm clothes straight into tight sweaty polythene bags!']
    ],
    sec2: 'Let steamed finished garments **cool flat/hanging for 15 minutes completely dry** BEFORE slipping into polythene garment covers—warm steam trapped inside plastic creates instant deep wrinkles and mildew!',
    takeaways: [
      'Inspect full fabric lengths for weaving defects or dye flaws before pinning or cutting client cloth.',
      'Allow steamed garments to cool completely dry on hangers before bagging so trapped moisture never re-creases fabric.'
    ],
    qs: [
      { q: 'What crucial pre-cutting check prevents discovering a factory printing streak right across the chest AFTER cutting a client’s fabric?', opts: ['Wash scissors first', 'Unroll and inspect the entire fabric bolt under bright light for mill flaws, snags, or stains BEFORE pinning any pattern', 'Fold cloth four times fast', 'Measure shoulder last'], ans: 1, exp: 'Early inspection allows defective regions to be avoided cleanly or exchanged before cutting.' },
      { q: 'Why should freshly steam-pressed Ankara gowns hang openly for 15 minutes to cool completely before slipping them into client garment bags?', opts: ['Saves garment hanger paint', 'Hot fabric retains subtle damp vapour; cooling dry sets fibres permanently crisp instead of steaming wrinkles back inside bags', 'Lightens thread colour', 'Shrinks zippers'], ans: 1, exp: 'Moisture and heat retention while shifting inside packaging rapidly sets fresh creases.' }
    ]
  },
  {
    w: 11,
    title: 'Launching a Student Mini-Atelier: Portfolio, Alterations & Ethics',
    subs: ['Starting Zero-Rent Alteration & School Badge Services', 'Photographing Clean Well-Lit Garment Before/Afters', 'Honest Delivery Deadlines ("Under-Promise, Over-Deliver")'],
    sum: 'Building reliable student income through quick alterations, crisp photography, and rock-solid Nigerian customer deadline integrity.',
    sec1: 'Nigerian fashion is famous globally—and notorious locally for **"My tailor disappointed me on Saturday morning!"** Build an unbeatable reputation right from JSS 3 simply by keeping **ONE iron rule: NEVER promise a Friday wedding delivery unless finished Thursday afternoon!** Start modestly with profitable quick-turnaround niches: **school uniform trouser tapering, zipper swaps, custom tote/laptop sleeves, and neat Ankara scrunchies/headwraps**! Snap photos near bright **window natural daylight** (`never dark blurry orange bulbs!`) over clean neutral walls to build an impressive starter portfolio!',
    tblHeaders: ['Studio Growth Habit', 'Winning Practice', 'Trust Killer'],
    tblRows: [
      ['Deadline Discipline', 'Buffer +2 days real buffer; finish 24 hrs early cleanly!', 'Saying "Tomorrow 100%!" while cloth sits uncut on Saturday morning!'],
      ['Photo Portfolio', 'Bright natural morning window light + tidy steamed fit', 'Hanging wrinkled unhemmed dresses over messy workshop chairs!'],
      ['Fair Deposit Rules', 'Take 60% upfront deposit covering cloth/zipper inputs safely', 'Working wholly on vague verbal credit and losing cash flow!']
    ],
    sec2: '**Be the reliable designer who delivers 24 hours EARLY!** In Nigeria’s vibrant bespoke clothing economy, punctuality alone makes clients gladly pay double!',
    takeaways: [
      'Consistent on-time delivery and realistic scheduling immediately differentiate trusted tailors in crowded Nigerian markets.',
      'Clear upfront deposits and crisp natural-light garment photography protect small workshop cash flow and brand reputation.'
    ],
    qs: [
      { q: 'In Nigeria’s booming bespoke tailoring market, what single professionalism habit turns first-time customers into lifelong high-paying referrals faster than anything else?', opts: ['Hiding leftover Ankara quietly', 'Finishing garments neatly and honoring honest delivery deadlines without last-minute delays', 'Using longest basting stitches', 'Turning phones off Fridays'], ans: 1, exp: 'Reliability eliminates stress around ceremonies and earns unshakeable client loyalty cleanly.' },
      { q: 'When photographing completed JSS 3 garment creations for a clean student lookbook without expensive studio strobes, what lighting setup looks sharpest?', opts: ['Pitch-black flash in dark closet', 'Bright natural diffused morning daylight beside a clean window against an uncluttered neutral wall', 'Dim flickering yellow bulb', 'Direct harsh afternoon overhead sun'], ans: 1, exp: 'Soft directional window light renders true textile colours and crisp stitch definition naturally.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 3 Fashion & Garment Capstone & Senior Secondary Launch',
    subs: ['Synthesizing Bodice Blocks, Princess Seams, Invisible Zips & Collars', 'Reviewing Trouser Crotch Depth, Burrito Linings & Kaftans', 'Previewing SS 1 Industrial Sergers, Pockets & Grading'],
    sum: 'Celebrating complete Junior Secondary garment mastery and launching smoothly into Senior Secondary industrial fashion engineering.',
    sec1: 'Congratulations on completing JSS 1–JSS 3 **Fashion Design and Garment Making**! From basic hand basting and Ankara grainlines in JSS 1, through straight skirts in JSS 2, you now command **full Bodice Slopers, Princess-Line Dart Manipulation, Swayback Alterations, Invisible Zippers, Two-Piece Shirt Collars, Trouser Crotch Geometry, Sleeveless Burrito Linings & Nigerian Kaftans**! In **SS 1**, we unlock industrial **Juki high-speed machines, 4-thread overlockers, tailored welt pockets, full S/M/L Pattern Grading & fiber burn testing**!',
    tblHeaders: ['Junior Mastery Milestone', 'Skill Unlocked', 'Senior Secondary Horizon (SS 1–SS 3)'],
    tblRows: [
      ['JSS 1 Foundations', 'Safety, grainlines, Plain/French seams, shank buttons', 'Industrial high-speed Juki & 4-thread serger tension!'],
      ['JSS 2 Skirts & Fits', 'Body ease, skirt slopers, zippers, understitched facings', 'Bias circle flares, welt pockets & standard S/M/L grading!'],
      ['JSS 3 Full Silhouettes', 'Bodice princess lines, invisible zips, collars & trousers', 'Bespoke Agbada, corsets, tailored blazers & WAEC Collections!']
    ],
    sec2: 'Archive your JSS 3 verified **Bodice, Skirt, Sleeve & Trouser paper blocks** cleanly on cardboard hooks—they become your personal master template library across SS 1–SS 3!',
    takeaways: [
      'JSS 1–3 builds seamlessly from basic grainlines and seams into full fitted upper/lower blocks, collars, and traditional attire.',
      'Senior Secondary transitions from domestic machines into industrial sergers, pocket tailoring, grading, and commercial couture.'
    ],
    qs: [
      { q: 'Which combination accurately spans the cumulative technical progression mastered from JSS 1 through JSS 3 Fashion Design?', opts: ['Only cutting cardboard with shears', 'From grainlines, Plain/French seams and skirt slopers -> into Bust-dart Princess seams, Invisible Zippers, Two-piece Collars and Seated-rise Trouser blocks', 'Gluing all shirts shut', 'Skipping measurements completely'], ans: 1, exp: 'Every class builds logically from flat seam control toward full three-dimensional garment architecture.' },
      { q: 'Which SS 1 industrial transition builds directly upon your JSS 3 collar, trouser, and sloper literacy?', opts: ['Buying smaller toothpicks', 'Operating high-speed industrial lockstitch & 4-thread sergers, drafting tailored welt pockets, and grading multi-size S/M/L pattern nests', 'Using only hand needles forever', 'Cutting without yardsticks'], ans: 1, exp: 'Senior Secondary scales bespoke domestic pattern fluency smoothly toward industrial boutique production.' }
    ]
  }
];

export const TRADE_FASHION_JSS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('fashion', 'Fashion Design and Garment Making', 'JSS 1', '2nd Term', JSS1_T2),
  ...buildTermTopics('fashion', 'Fashion Design and Garment Making', 'JSS 2', '2nd Term', JSS2_T2),
  ...buildTermTopics('fashion', 'Fashion Design and Garment Making', 'JSS 3', '2nd Term', JSS3_T2)
];
