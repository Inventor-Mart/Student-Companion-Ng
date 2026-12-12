import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const SS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Industrial Lockstitch & 4-Thread Overlock Serger Operations',
    subs: ['High-Speed Straight Stitch Clutch vs Servo Motor Safety', 'Threading Loopers & Setting Differential Feed on Sergers', 'Adjusting Stitch-Per-Inch (SPI) for Denim vs Chiffon'],
    sum: '2025 NERDC senior workshop transition from domestic plastic machines onto blazing-fast industrial straight-stitch and 4-thread serger setups.',
    sec1: 'Step onto a real commercial **Industrial Straight-Stitch (`Juki/Jack`)** and **4-Thread Overlocker (`Serger`)** cleanly! Modern direct-drive **Servo Motors** sit whisper-quiet until you press the pedal (`dial top RPM safely down to ~1,500 SPM while learning`—never jump straight to 4,500 SPM where fingers move slow!). On your **4-Thread Serger**, notice **two needles + upper/lower loopers** trim and stitch stretch jerseys simultaneously! Tune **Differential Feed (`1.0 normal`, `1.5–2.0 prevents stretchy Lycra waving!`)**, and calibrate **SPI (Stitches Per Inch)**: `8–10 SPI` for heavy Aso-Oke/denim; `12–14 SPI` for crisp shirt cottons!',
    tblHeaders: ['Machine Setting', 'Light Cotton / Silk', 'Heavy Denim / Stretch Knit'],
    tblRows: [
      ['Needle Size', '#9 / #11 sharp microtex', '#16/#18 jeans OR #11/#14 Ballpoint (stretch)'],
      ['Stitch Density (SPI)', '12–14 SPI (fine smooth seams)', '8–10 SPI (strong structural bite on thick weaves)'],
      ['Serger Differential Feed', '0.7–1.0 prevents thin chiffon puckers', '1.3–1.8 gathers slightly -> stops wavy lettuce hems on knits!']
    ],
    sec2: '**CRITICAL SERGER SAFETY:** NEVER sew straight pins under a serger blade—its razor-sharp steel trim knife **shatters straight steel pins straight toward your eyes** and gouges expensive looper blades!',
    diagram: 'fashion-pattern-seam',
    takeaways: [
      'Always remove every straight pin BEFORE fabric reaches a serger’s cutting knife to prevent blade shattering and eye hazards.',
      'Adjust serger differential feed above 1.0 when overlocking stretchy jersey knits so seams stay flat instead of rippling.'
    ],
    qs: [
      { q: 'Why is sewing over straight metal dressmaker pins with an industrial 4-thread Overlock Serger strictly hazardous?', opts: ['Turns thread orange', 'The serger’s moving steel trimming knife slices cleanly into solid pins, launching razor metal shards and snapping delicate internal loopers', 'Slows motor gently', 'Sharpens blades nicely'], ans: 1, exp: 'High-speed mechanical knives shatter hardened pins violently upon contact.' },
      { q: 'When overlocking stretchy cotton jersey T-shirts, what adjustment on an industrial serger stops the seam edge from stretching out into wavy "lettuce" ripples?', opts: ['Pull cloth hard backward', 'Increase Differential Feed dial gently above 1.0 (e.g. 1.3–1.6) so front feed dogs feed slightly faster than rear dogs', 'Remove upper needle', 'Use dull knife'], ans: 1, exp: 'Positive differential feed feeds stretch cloth comfortably without elongating seams.' }
    ]
  },
  {
    w: 2,
    title: 'Precision Tailored Bodice + Skirt Sloper Integration & Balance Lines',
    subs: ['Aligning Front/Back Torso Balance Lines (Chest, Waist, Hip)', 'Testing Armhole Scye Depth & Shoulder Pitch for Motion', 'Eliminating Cross-Chest Drag & Collar Stand Gaping'],
    sum: 'Integrating upper bodice and lower skirt blocks cleanly into full one-piece Nigerian fitted sheath dress slopers.',
    sec1: 'Combining separate skirt and bodice blocks into a sleek **One-Piece Fitted Dress Block** requires aligning **True Center Balance (`Waist Plumb Line + Side Seam Align`)**! Lay upper Bodice waist directly flush against Skirt waist matching **Center Front, Side Seam & Center Back**—note **bodice waist dart tips align right straight downward into matching skirt waist darts** creating flowing continuous diamond-shaped **"Fisheye / Contour Darts"** (`tucking cleanly at the narrow waist and flaring gently out both upward toward bust and downward over hips!`)! Keep `1.5 cm` minimum **waist drop ease** on non-stretch dresses unless belted!',
    tblHeaders: ['One-Piece Dress Feature', 'Alignment Standard', 'Fit Failure If Misaligned'],
    tblRows: [
      ['Contour / Fisheye Darts', 'Align bodice dart directly above skirt dart tip-to-tip', 'Crooked offset darts pinch ugly diagonal wrinkles across waist!'],
      ['Across-Chest vs Armhole', 'Check arm lifts comfortably 90° without tearing tight shoulder', 'Too-deep armhole pulls entire dress waist up when raising hand!'],
      ['Center-Back Sway Curve', 'Contour 1.5–2.0 cm smoothly inward at CB waist -> zero zip bubble', 'Straight stiff CB seam tents away from hollow lower spine!']
    ],
    sec2: 'Notice that classic tailoring truth: **A HIGHER, snugger armhole actually lets you raise your arm MUCH freer** than a giant low baggy armhole—low armholes chain your elbow tightly to your ribcage!',
    takeaways: [
      'Align bodice and skirt darts vertically tip-to-tip when merging one-piece dress slopers to form smooth contour darts.',
      'Closer, well-shaped higher armholes provide superior upward arm mobility compared to oversized low armholes.'
    ],
    qs: [
      { q: 'Counter-intuitively in jacket and fitted dress tailoring, why does a neatly shaped HIGHER armhole allow freer upward arm reach than a deep drooping baggy armhole?', opts: ['Sleeves stretch longer vertically', 'Deep low armholes anchor fabric straight across the ribs/chest, pulling the whole torso up whenever the arm lifts, whereas higher armholes pivot closer to the shoulder joint', 'Higher armholes skip stitching', 'Low holes lock buttons'], ans: 1, exp: 'Matching natural axillary pivot radius minimizes whole-garment drag during arm elevation.' },
      { q: 'When joining upper bodice and lower skirt blocks into a darted one-piece fitted sheath pattern without a waist seam, what do vertically aligned waist darts form?', opts: ['Box pleats', 'Continuous double-pointed Contour ("Fisheye") darts tapering gracefully above and below the waist', 'French pockets', 'Bias collars'], ans: 1, exp: 'Continuous diamond-shaped darts sculpt bust, waist, and hip curves smoothly in single-panel cuts.' }
    ]
  },
  {
    w: 3,
    title: 'Advanced Dart Equivalents: Yokes, Gathers, Cowls & Draped Folds',
    subs: ['Converting Shoulder & Waist Darts Into Crisp Shirt Yokes', 'Converting Bust Fullness Into Soft Pleated/Gathered Bodice Yokes', 'Drafting Clean Draped Neckline Cowls on True Bias'],
    sum: 'Transforming flat structural darts into flowing decorative yokes, soft chest gathers, and liquid cowl necklines.',
    sec1: 'High fashion hides engineering math cleanly inside gorgeous details! Look at three signature dart transformations: **(1) Back Shirt Yoke:** Draw horizontal cut line across upper shoulder blades (`~10–12 cm` below nape), close tiny paper shoulder dart straight into the yoke cut line, and transfer remaining slight back ease into **centre back pleat** cleanly beneath crisp lined yoke! **(2) Gathered Bust Yoke:** Rotate bust dart up straight into an under-bust or shoulder **Yoke Line** -> replace raw triangle opening cleanly with delicate soft gathers! **(3) Bias Cowl Neck:** Slash center-front neckline open fan-shaped on **45° True Bias** so cloth drapes liquid waterfall folds over collarbones!',
    tblHeaders: ['Style Feature', 'Hidden Dart Math', 'Essential Cutting Rule'],
    tblRows: [
      ['Double Shirt Yoke', 'Absorbs upper shoulder blade contour cleanly', 'Cut TWO layers; enclose main back seam invisibly inside ("Burrito Yoke")!'],
      ['Gathered Shoulder/Bust Panel', 'Rotates bust dart openness into soft airy gathers', 'Stay-stitch yoke seam cleanly before gathering curved panels!'],
      ['Waterfall Cowl Dress', 'Fans bodice bust dart sideways toward Center-Front neckline', 'MUST cut straight on 45° True Bias—lengthwise grain looks stiff as cardboard!']
    ],
    sec2: 'NEVER cut a soft **Cowl Neckline** on rigid lengthwise grain—it sticks straight out like folded paper plates! Only **45° True Bias** falls in liquid waterfall ripples!',
    takeaways: [
      'Any structural dart can be converted seamlessly into functional yokes, decorative gathers, or draped folds.',
      'Waterfall cowl necklines must be cut on 45° True Bias to drape smoothly across the collarbone.'
    ],
    qs: [
      { q: 'Why MUST a softly draped waterfall Cowl-Neck blouse front be cut strictly along the fabric’s 45° True Bias grain rather than lengthwise grain?', opts: ['Saves 80% thread', '45° diagonal bias yarns release stiffness and hang in smooth fluid gravity-draped ripples without poking out awkwardly', 'Lengthwise fabric lacks dye', 'Hides zippers completely'], ans: 1, exp: 'Diagonal bias shear flexibility enables supple soft-fold cascading drape.' },
      { q: 'When a designer rotates a bodice’s side bust dart into a decorative horizontal chest yoke seam and gathers the extra seam width gently, what remains preserved?', opts: ['Total seam width zero', 'The full three-dimensional bust room transferred smoothly from a sharp dart into soft feminine gathers', 'Neckline turns square', 'Sleeves double length'], ans: 1, exp: 'Structural cup volume remains invariant regardless of whether controlled by darts, pleats, or gathers.' }
    ]
  },
  {
    w: 4,
    title: 'Two-Piece Tailored Sleeves & Sleeve Pitch Geometry',
    subs: ['Dividing Single-Piece Sleeve Into Upper-Sleeve & Under-Sleeve', 'Shaping Natural Forward Elbow Curve & Vent Cuff Slits', 'Adjusting Sleeve Pitch Balance So Wrists Hang Naturally Forward'],
    sum: 'Drafting ergonomic two-piece jacket sleeves that curve naturally slightly forward matching relaxed human arms.',
    sec1: 'Notice when standing relaxed—your arms don’t hang stiff like steel poles; they bend slightly **FORWARD at the elbow!** Flat tube T-shirt sleeves wrinkle behind elbows on structured jackets! Professional tailors draft a **Two-Piece Sleeve (`Upper Sleeve + narrower Under Sleeve`)**: curving the **outer back seam gracefully forward** with slight extra **elbow ease/darts** while cupping the inner **Under Sleeve** neatly out of sight! Even the wrist **vent opening** hides seamlessly along the hidden back seam so blazer cuffs open cleanly for buttons!',
    tblHeaders: ['Two-Piece Sleeve Detail', 'Purpose', 'Tailoring Check'],
    tblRows: [
      ['Narrower Under-Sleeve', 'Hides back/front sleeve join seams completely out of sight!', 'Front seam sits concealed ~2 cm UNDER arm edge—never down middle!'],
      ['Elbow Curve Ease', 'Creates smooth forward arm bend without pulling upper back tight', 'Pin tiny ease along elbow zone between notch marks before stitching!'],
      ['Mitered Button Cuff Vent', 'Clean stepped overlap displaying 3–4 functional cuff buttons', 'Interface bottom 5 cm cuff smoothly so wrist edge holds razor-crisp!']
    ],
    sec2: 'Test sleeve pitch cleanly on any jacket armhole: if vertical wrinkles pull straight across upper back sleeve cap, rotate sleeve cap **1 cm forward or back** until arm hangs smooth and silent!',
    takeaways: [
      'Two-piece tailored sleeves place join seams discreetly underneath the arm and shape a natural forward elbow bend.',
      'Fine-tuning sleeve pitch rotation eliminates diagonal drag lines hanging from the shoulder cap.'
    ],
    qs: [
      { q: 'Why do tailored suit jackets and blazers use Two-Piece Sleeves rather than simple straight one-piece shirt sleeves?', opts: ['Easier for beginners', 'Follows natural forward elbow bend smoothly without dragging creases and tucks join seams discreetly beneath the arm', 'Saves lining fabric', 'Eliminates shoulder pads'], ans: 1, exp: 'Ergonomic forward curve matching elbow anatomy produces crisp wrinkle-free drape.' },
      { q: 'While fitting a basted jacket sleeve on a client standing naturally, diagonal drag lines twist from top cap down toward the front arm. What minor adjustment resolves it?', opts: ['Shorten skirt hem', 'Unbaste armhole slightly and rotate ("re-pitch") the sleeve cap slightly forward or backward until balanced smooth', 'Remove collar stand', 'Widen waist dart'], ans: 1, exp: 'Correcting rotational pitch aligns sleeve cap height cleanly with the wearer’s natural shoulder posture.' }
    ]
  },
  {
    w: 5,
    title: 'Pocket Tailoring Mastery: Patch, In-Seam & Single/Double Welt Pockets',
    subs: ['Crisp Mitred/Lined Patch Pockets With Top Corner Bar-Tacks', 'Concealed In-Seam Side Pockets Stay-Anchored Forward', 'Surgical Precision Cutting of Classic Double-Welt ("Bone") Pockets'],
    sum: 'Constructing razor-sharp rectangular Double-Welt ("Jetted / Bone") trouser and blazer pockets cleanly without jagged frayed corners.',
    sec1: 'Nothing showcases senior tailoring command faster than a crisp **Double-Welt ("Bone / Jetted") Pocket** on men’s Senator chests or tailored trousers! Draw your **exact rectangular box (`e.g., 13 cm wide × 1.4 cm tall`)** firmly over light fusible stay backing, place two folded welt strips strictly kissing the center line, sew BOTH parallel long rails stopping **EXACTLY at corner pencil dots (`backtack cleanly—NEVER overshoot one stitch!`)**, and now comes the heart-stopping **Y-Cut ("Tailor’s V-Snip")**: slice down center, clipping crisp **`45°` V-triangles** right into each corner stopping **`0.5 mm` shy of corner stitches**! Flip cleanly inside, press crisp rectangles, and sew triangular end-tabs firmly shut!',
    tblHeaders: ['Pocket Type', 'Best Nigerian Use', 'Non-Negotiable Precision Step'],
    tblRows: [
      ['Lined Patch Pocket', 'Ankara casual shirts, crisp blazers, school badges', 'Pre-shape smoothly over cardboard pressing template for identical twin pockets!'],
      ['In-Seam Side Pocket', 'Flared Ankara gowns, Kaftans, skirts', 'Understitch pocket edge + extend pocket top upward anchored into waist seam!'],
      ['Double-Welt ("Bone") Pocket', 'Senator chests, trouser back seats, suit jackets', 'Stop BOTH parallel stitch lines at IDENTICAL corner dots before Y-clipping 45° corners!']
    ],
    sec2: '**CARD-TEMPLATE TRICK:** Cut heavy manila card to exact Patch Pocket shape, fold seam allowances crisply over card edges, and steam—both left and right chest pockets come out **100% twin identical!**',
    takeaways: [
      'Both parallel stitch lines of a Double-Welt pocket must terminate cleanly at identical vertical corner dots before Y-cutting.',
      'Steaming patch pocket seam allowances around rigid cardboard templates ensures identical symmetrical corners.'
    ],
    qs: [
      { q: 'Why is stopping BOTH parallel stitching rows at the EXACT same vertical left and right corner dots mandatory before cutting a Double-Welt ("Bone") pocket opening?', opts: ['Hides lining colour', 'Uneven start/stop stitch ends twist the folded rectangle corners crookedly and risk ugly puckered pleats once flipped inside', 'Saves zipper length', 'Widens collar'], ans: 1, exp: 'Exact rectangular parallel alignment creates crisp 90-degree folded welt corners.' },
      { q: 'How do experienced tailors make left and right blazer chest patch pockets come out 100% identical in width and bottom curve?', opts: ['Fold blindly by finger guess', 'Steam-press both pocket allowances cleanly around a stiff cardboard template cut to the finished pocket shape before sewing', 'Stretch cloth wet', 'Cut thicker lining'], ans: 1, exp: 'Rigid pressing jigs standardize symmetrical edge folding across paired garment components.' }
    ]
  },
  {
    w: 6,
    title: 'Bias-Cut Flares & Circle Skirt Geometry (Full 360°, Half & Quarter)',
    subs: ['Using Circumference Formula C = 2πr for Exact Waist Radii!', 'Why Bias Drops Elongate Overnight ("Hang 24 Hours Before Hemming!")', 'Narrow Rolled Baby-Hems vs Horsehair Braid Couture Stiffening'],
    sum: 'Drafting effortless spinning 360° Full, 180° Half, and 90° A-Line flares mathematically using circle radii and overnight gravity hanging.',
    sec1: 'Unlock pure circle math cleanly! Every flared skirt cuts around a curved **Waist Radius (`r`)**: for a **Full `360°` Circle Skirt**, **`r = Waist ÷ 6.28`** (e.g., `70 cm ÷ 6.28 = 11.1 cm`—subtract `0.5 cm` slightly so bias stretch doesn’t gape huge!); for a lush **Half `180°` Circle Skirt**, **`r = Waist ÷ 3.14`** (`70 ÷ 3.14 = 22.3 cm`)! **THE UNBREAKABLE FLAIR RULE:** Bias sections along `45°` edges ALWAYS droop downward `3–6 cm` longer than rigid straight edges under gravity! **Hang every circle skirt on a hanger for 24 HOURS** BEFORE trimming the final hemline level off the floor—finish with silky rolled **Baby-Hem** or bounce-boosting **Horsehair Braid**!',
    tblHeaders: ['Flare Geometry', 'Radius Formula (Waist = W)', 'Drape Character'],
    tblRows: [
      ['Full 360° Circle', 'r = W ÷ 6.28 (2π)', 'Massive twirling party volume; heavy bias drop!'],
      ['Half 180° Semi-Circle', 'r = W ÷ 3.14 (π)', 'Flattering everyday A-line bounce using ~half as much cloth!'],
      ['Quarter 90° A-Line', 'r = (W × 2) ÷ 3.14', 'Sleek office flare clinging lightly over hips with subtle swing!']
    ],
    sec2: 'Measure **`W` slightly smaller (`-1 to -2 cm`) or stitch stay-tape immediately** around curved waist openings—bias curves stretch wide fast while handling!',
    takeaways: [
      'Circle skirt waist radii obey C = 2πr directly, with Half Circles using W/π and Full Circles using W/2π.',
      'Always hang newly stitched flared circle skirts overnight (24 hours) so bias gravity drop stabilizes before levelling the hemline.'
    ],
    qs: [
      { q: 'Using circle skirt mathematics (C = 2πr, π ≈ 3.14), roughly what Waist Radius r should a dressmaker draw from a corner fold to draft a Half-Circle (180°) skirt for a 62.8 cm waist?', opts: ['5 cm', '20 cm (62.8 ÷ 3.14)', '10 cm', '45 cm'], ans: 1, exp: 'Half-circle arc length equals πr, giving r = W / π cleanly.' },
      { q: 'Why MUST tailors hang freshly sewn 360° circular Ankara or chiffon party skirts upright on hangers for 24 hours before marking and cutting the bottom hem?', opts: ['Removes dye scent', 'Off-grain 45° diagonal bias regions naturally stretch longer under fabric weight; overnight hanging lets elongation settle before levelling evenly', 'Dries zipper tape', 'Prevents buttons fading'], ans: 1, exp: 'Pre-hemming gravitational relaxation eliminates uneven drooping corner tails later.' }
    ]
  },
  {
    w: 7,
    title: 'Textile Science: Fiber Identification, Drape & Market Burn Tests',
    subs: ['Natural Cellulose (Cotton, Linen) vs Protein (Silk, Wool) vs Synthetics (Polyester, Nylon)', 'Safe Market "Mini-Snip Burn Test" Spot Checks', 'Selecting Right Fabrics by GSM Weight & Drape Recovery'],
    sum: 'Identifying disguised polyester imitations from pure 100% cotton or silk safely using controlled burn-sniff-ash tests.',
    sec1: 'Traders often claim sleek shiny fabric is *"100% pure silk or pure cotton"*—how does a smart designer test a tiny **`2 cm` corner thread safely over a metal ashtray**? Watch **Flame, Scent & Ash!** **(1) Cotton / Linen (Cellulose):** Burns brisk bright orange flame -> smells just like **burning paper/wood** -> leaves soft airy **grey feathery ash**! **(2) Silk / Wool (Protein):** Smoulders slowly self-extinguishing -> smells unmistakably like **burning human hair/feathers** -> brittle crushable black bead! **(3) Polyester / Nylon (Synthetic Plastic!):** Shrinks away curling & **MELTS** into hot dripping black plastic -> smells sharp chemical sweet -> cools into **ROCK-HARD uncrushable plastic bead!**',
    tblHeaders: ['Fiber Group', 'Flame & Odor Clue', 'Cold Ash Test (Rub Fingers)'],
    tblRows: [
      ['Cellulose (Cotton / Linen / Viscose)', 'Crisp paper/leaves burning smell', 'Soft feathery pale ash crumbling cleanly into dust'],
      ['Protein (Real Silk / Wool)', 'Sizzles & self-extinguishes; burnt hair odor!', 'Dark crunchy black bead crushing easily into fine powder'],
      ['Synthetic (Polyester / Acetate / Nylon)', 'Melts dripping chemical plastic odor!', 'Cools into hard shiny plastic bead impossible to crush!']
    ],
    sec2: '**SAFETY FIRST:** Always clip just 2–3 tiny loose yarns and burn **strictly with tweezers over metal/ceramic bowls away from bolts and curtains**!',
    takeaways: [
      'Cellulose fibres (cotton) burn smelling like dry paper into soft feathery ash, whereas synthetic polyester melts into hard uncrushable plastic beads.',
      'Real protein silk and wool smell distinctly like burnt hair and extinguish cleanly into crushable charcoal ash.'
    ],
    qs: [
      { q: 'During a tiny corner thread burn test in a metal dish, a sample claimed to be "100% Pure Cotton" curls tightly away from the flame, drips shiny melt, smells sweet-chemical, and cools into a hard uncrushable black bead. What is it?', opts: ['Pure Nigerian cotton', 'Synthetic Polyester (or Nylon/synthetic blend)', 'Natural raw silk', 'Woven raffia palm'], ans: 1, exp: 'Thermoplastic petro-polymers melt and solidify into rigid vitreous beads rather than turning to soft ash.' },
      { q: 'How does authentic natural Silk react cleanly differently from artificial polyester satin during a controlled yarn burn check?', opts: ['Silk melts into green slime', 'Silk sizzles smelling distinctly like burnt hair and self-extinguishes into easily crushable dark ash', 'Silk explodes loudly', 'Both turn to identical hard plastic'], ans: 1, exp: 'Protein amino chains emit characteristic burnt-keratin odor and form friable carbonized ash.' }
    ]
  },
  {
    w: 8,
    title: 'Commercial Pattern Grading: Scaling Master Blocks Across S / M / L / XL',
    subs: ['Understanding Cardinal X/Y Grading Axes & Increment Tables', 'Grading Bust/Waist/Hip Cleanly Without Distorting Neck or Armholes!', 'Nesting Standard Size Charts for Ready-to-Wear Nigerian Brands'],
    sum: 'Scaling verified size-Medium master blocks mathematically upward and downward into consistent Ready-to-Wear Nigerian size runs.',
    sec1: 'Bespoke fits 1 person—**Grading unlocks Ready-to-Wear (RTW) commercial brands!** You don’t redraft Size S, M, L, XL blindly from scratch; you shift every landmark corner point smoothly along **X (width) and Y (length) coordinates** relative to **Center-Front / Center-Back anchor lines**! Watch standard **4 cm full-girth size jumps**: **`1/4` Bust/Waist/Hip moves `1.0 cm` horizontally**, **`Shoulder` edges shift `~0.6 cm` outward + `0.3 cm` slightly up**, while **Neck opening barely moves (`~0.3 cm`)**—keeping exact proportions crisp from Size 8 straight up to Size 18!',
    tblHeaders: ['Garment Landmark', '1 Full Size Step (+4 cm Girth)', 'Why Split Carefully?'],
    tblRows: [
      ['Side Seam (Bust/Waist/Hip)', '+1.0 cm outward horizontally per quarter panel', '4 × 1.0 cm = exact +4 cm total circumference jump!'],
      ['Center-Front / Center-Back Fold', '0.0 cm fixed reference axis!', 'All symmetrical widths grow strictly outward away from center!'],
      ['Armhole Depth & Shoulder', 'Shoulder tip +0.6 cm wide; Armhole drops ~0.5 cm', 'Over-enlarging necklines on XL clothes drops collars off shoulders!']
    ],
    sec2: 'NEVER grade **Neckline holes at full bust ratio**—an XL neck hole would swallow both shoulders! Notice human heads vary far less across S/M/L/XL than waistlines do!',
    takeaways: [
      'Pattern grading scales verified base slopers systematically across X/Y coordinate shifts relative to fixed Center Front/Back axes.',
      'Necklines and shoulder widths expand at tiny fractional increments compared to bust, waist, and hip circumference jumps.'
    ],
    qs: [
      { q: 'If a Nigerian RTW clothing line scales garments in standard +4 cm full-circumference size steps (e.g., Size 10 to Size 12), how far outward should each 1/4-panel side seam grade horizontally?', opts: ['+4.0 cm per quarter panel', '+1.0 cm per quarter panel (4 panels × 1.0 cm = +4.0 cm girth)', '+0.2 cm', '+8.0 cm'], ans: 1, exp: 'Total garment circumference distributes equally across Front Left, Front Right, Back Left, and Back Right seams.' },
      { q: 'Why do professional grading increment charts expand necklines by only ~0.3 cm per size while bust/hip side seams jump +1.0 cm per quarter panel?', opts: ['Collars stretch automatically', 'Human neck diameters vary minimally across adult clothing sizes compared to ribcage and hip circumferences—overscaling necks makes large tops fall off shoulders', 'Thread costs less', 'Saves cardboard'], ans: 1, exp: 'Proportional anthropometric ratios preserve secure collar fit across all graded sizes.' }
    ]
  },
  {
    w: 9,
    title: 'Tailor’s Pressing Arsenal: Hams, Seam Rolls, Clappers & Velvet Boards',
    subs: ['Using Tailor’s Hams for 3D Bust Curves & Sleeve Caps', 'Seam Rolls Preventing Seam Edge Imprints on Delicate Suiting', 'Hardwood Clappers Flattening Razor-Crisp Suit Lapels & Trousers'],
    sum: 'Using specialized pressing tools so every curved seam looks subtly sculpted and trouser creases stand razor-sharp.',
    sec1: 'Why does a store blazer lapel look paper-flat sharp while home ironed wool bounces puffy? One magical piece of **unfinished dry Hardwood called a Tailor’s Clapper!** Blast steam firmly onto a collar/trouser crease -> lift iron -> **SLAM wooden Clapper firmly straight down for 8 seconds**! Unfinished solid wood instantly traps heat and **sucks steam moisture straight out**, locking fibres flat forever without shiny scorch marks! Use **Tailor’s Hams** under 3D darts/busts and slip thin cylindrical **Seam Rolls** inside sleeves so seam flaps NEVER imprint shiny outlines onto right sides!',
    tblHeaders: ['Pressing Tool', 'Where Used', 'Why Essential'],
    tblRows: [
      ['Tailor’s Ham', 'Bust darts, Princess curves, Hip contours, Sleeve caps', 'Maintains 3D body shape instead of crushing cloth flat dead!'],
      ['Seam Roll', 'Inside long trouser legs & narrow sleeves', 'Lifts center seam away so edge ridges never press marks onto fabric face!'],
      ['Hardwood Clapper', 'Jacket lapels, crisp pant pleats, collar points, thick hems', 'Absorbs steam instantly under pressure -> razor flat seams with zero shine!']
    ],
    sec2: '**DIY STUDIO TIP:** You can sew your own **Tailor’s Ham & Seam Roll** right in class packed brick-tight with dry clean carpenter wood shavings (`sawdust`) inside sturdy cotton drill canvas!',
    takeaways: [
      'Tailor’s hams and cylindrical seam rolls preserve 3D curves and prevent pressed seam ridges telegraphing onto outer cloth.',
      'Pressing an unfinished hardwood clapper cleanly onto freshly steamed creases removes trapped heat and sets razor-flat seams without shiny iron scorch.'
    ],
    qs: [
      { q: 'How does pressing an unfinished solid hardwood "Tailor’s Clapper" firmly down immediately after steaming a jacket lapel produce razor-flat sharp creases without shiny scorch marks?', opts: ['Glues wool fibres stiff', 'Raw porous wood absorbs escaping steam moisture rapidly under firm compression while cooling fibres flat into shape', 'Melts cotton canvas', 'Adds indigo dye'], ans: 1, exp: 'Rapid heat and moisture extraction under compression sets crisp memory flat.' },
      { q: 'Why do tailors slip a long narrow cylindrical Seam Roll inside sleeves and trouser legs before pressing seams open?', opts: ['Stretches hems wider', 'Supports only the stitched seam ridge off the table so raw seam allowance edges do not stamp shiny outline impressions onto the front cloth face', 'Dries zippers faster', 'Sharpens shears'], ans: 1, exp: 'Elevated point-contact pressing isolates heat strictly to the stitch line.' }
    ]
  },
  {
    w: 10,
    title: 'Managing Ready-to-Wear (RTW) Sizing, Care Labels & Packaging',
    subs: ['Writing Accurate Wash, Iron & Bleaching Care Symbols', 'Consistent Brand Hang-Tags & Size Stickers', 'Foldable Gift Boxes & Eco-Friendly Paper Wrapping'],
    sum: 'Adding lawful care labels, clear size tagging, and thoughtful boutique packaging turning homemade sewn clothes into market brands.',
    sec1: 'When scaling beyond single neighbourhood commissions toward Nigerian **RTW boutiques**, clients ask instantly: *"How do I wash this Adire or beaded satin?"* Sew neat woven or printed **Care Labels** inside left side-seams (`10 cm above hem`) specifying exact **Fiber Content (e.g., 100% Cotton / Adire)** + **International Wash/Iron Icons** (`No Bleach triangle-X`, `Warm Iron 2-dot`, `Dry Clean P` for structured blazers)! Consistent woven size tags (`UK 8–18` or `S–XXL`), tissue paper folds, and clear barcode/price tags transform backyard sewing tables into trusted retail brands!',
    tblHeaders: ['Garment Label Element', 'Standard Placement', 'Protects Brand Against'],
    tblRows: [
      ['Brand Size Neck Tag', 'Center-Back neck seam (comfort soft satin!)', 'Scratchy stiff tags irritating necks -> cut soft satin folded loops!'],
      ['Fiber & Wash Care Tag', 'Inside Left side seam ~10 cm above hem', 'Clients ruining unlined Adire/velvet with boiling bleach then blaming you!'],
      ['Hang Tag & Poly/Kraft Pack', 'Clean pin-tag on left sleeve/armhole', 'Shows clear fabric story, price & WhatsApp/IG handle neatly!']
    ],
    sec2: '**Soft-Fold satin neck tags** cleanly inside collars—hard scratchy plastic corner tags make wearers instantly grab scissors and cut your brand logo straight off!',
    takeaways: [
      'Sew clear fibre-content and wash/iron care labels inside side seams to prevent avoidable laundry damage and customer complaints.',
      'Soft comfort-folded satin brand labels keep brand identity intact instead of irritating necks.'
    ],
    qs: [
      { q: 'Where should a standard laundry care and fibre-content label typically be stitched inside ready-to-wear dresses or tailored shirts?', opts: ['Outside down center chest', 'Inside the lower Left side seam roughly 8–10 cm above the hem (or smoothly tucked beneath neckline size loop)', 'Along bottom outer hem edge', 'Over pocket flap'], ans: 1, exp: 'Lower inside-left side seams remain accessible for laundry reference while hidden during wear.' },
      { q: 'Why do boutique Nigerian clothing labels use soft-folded satin neck tags instead of sharp rigid paper-plastic corner labels behind collars?', opts: ['Costs triple', 'Sharp stiff corner tags scratch sensitive neck skin constantly, prompting buyers to snip the brand label completely off', 'Satin absorbs bleach', 'Plastic dissolves dry'], ans: 1, exp: 'Wearer tactile comfort ensures long-term brand retention inside garments.' }
    ]
  },
  {
    w: 11,
    title: 'SS 1 Supervised Production Lab: Lined Half-Circle Skirt With Double-Welt Pocket',
    subs: ['Integrating Math Radius Waist + Concealed Zip + Bone Pocket', 'Finishing Cleanly on Industrial Lockstitch & 4-Thread Serger', '24-Hour Hang-Drop Hem Audit'],
    sum: 'Executing a technical SS 1 production sample combining circle radius math, industrial serging, and razor-crisp welt pockets.',
    sec1: 'Pull every SS 1 engineering standard into one clean boutique garment: a **Half-Circle (`180°`) Lined Skirt featuring a crisp Side/Front Double-Welt ("Bone") Pocket**! Calculate **`r = Waist ÷ 3.14`**, stay-stitch the curved waist opening immediately (`0.8 cm`) so bias curves don’t sag open, cut and sew clean **Double-Welt Pocket (`Y-snip` 45° corners cleanly)** onto outer shell backed by light woven interfacing, overlock internal edges neatly on the **4-Thread Serger (`Differential 1.0`)**, hang **24 hours**, trim level off floor, and press smooth with **Tailor’s Ham & Clapper**!',
    tblHeaders: ['SS 1 Lab Gate', 'Inspection Spec', 'Pass Proof'],
    tblRows: [
      ['Circle Waist Stay-Stitch', 'Stitch 0.8 cm inside raw waist curve IMMEDIATELY after cutting!', 'Prevents curved waist growing 5 cm too big during handling!'],
      ['Welt Pocket Corners', 'Square crisp 90° folds; zero ragged corner whiskers poking out', 'Verify corner stitch dots stop symmetric!'],
      ['Serger & Press Finish', 'Smooth even tension + level post-24-hr baby hem', 'Clapper-pressed flat seams with zero shine!']
    ],
    sec2: '**Stay-stitching curved waistlines (`0.8 cm`) within 5 minutes of cutting** is the secret reason pro flared skirts fit waistbands effortlessly without mysterious 4 cm stretch overhang!',
    takeaways: [
      'Stay-stitching curved cut edges immediately after cutting preserves exact drafted circumference before sewing.',
      'Combining circle math, welt precision, industrial overlocking, and 24-hour hem relaxation delivers true retail quality.'
    ],
    qs: [
      { q: 'Immediately after lifting scissors off a freshly cut Half-Circle skirt’s curved waist opening, what 2-minute step stops the off-grain waist curve from stretching 4–5 cm too wide during assembly?', opts: ['Iron with hot steam back and forth', 'Sew a single normal straight "Stay-Stitch" line ~8 mm inside the raw curved waist edge right away', 'Tie with thick rope', 'Cut 5 cm deeper'], ans: 1, exp: 'Directional stay-stitching stabilizes vulnerable bias arcs cleanly prior to handling.' },
      { q: 'During SS 1 inspection of a completed lined skirt with a double-welt pocket, which visual error indicates the tailor over-sliced or under-cut the Y-snip corners?', opts: ['Flat crisp 90° edges', 'Puckered pinched pleat creases OR exposed frayed triangle gaps at either end of the pocket opening', 'Concealed center zip', 'Even 2.5 cm shorter lining'], ans: 1, exp: 'Corner snip precision strictly governs flat rectangular pocket framing.' }
    ]
  },
  {
    w: 12,
    title: 'SS 1 Fashion & Garment Synthesis & SS 2 Bespoke Architecture Bridge',
    subs: ['Reviewing Industrial Sergers, Yokes, Two-Piece Sleeves & Welt Pockets', 'Consolidating Burn Tests, S–XL Grading & Pressing Clappers', 'Previewing SS 2 Tailored Trousers, Agbada & Corsetry'],
    sum: 'Consolidating SS 1 commercial engineering skills smoothly ahead of SS 2 trousers, Nigerian Agbada robes, and structural corsets.',
    sec1: 'Look at your leap in SS 1: you command high-speed **Industrial Lockstitch & 4-Thread Sergers**, merge one-piece **Fisheye Dress Slopers**, draft **Two-Piece Elbow Sleeves**, cut surgical **Double-Welt Pockets**, calculate **Circle Flare Radii**, verify fabrics via **Burn Tests**, **Grade S–XL Patterns**, and steam-lock razor seams using **Hams & Clappers**! Next year in **SS 2**, we scale into **Men’s Fly-Front Tailored Trousers, Grand Hand-Embroidered Agbada/Babban Riga Robes, Boned Bridal Corsets & Digital CAD Patterns!**',
    tblHeaders: ['SS 1 Commercial Pillar', 'Mastered Capability', 'SS 2 Horizon'],
    tblRows: [
      ['Industrial Machinery', 'Servo RPM safety, SPI scaling, Differential Feed overlocking', 'CAD Plotters, Blind-Hemmers & Specialized Feet!'],
      ['Pattern & Structural Craft', 'Two-piece sleeves, cowls, welt pockets, S–XL X/Y grading', 'Men’s Trouser Fly Zip, Boned Corsetry & Grand Agbada!'],
      ['Material & Finish Science', 'Fiber burn identification, 24-hr circle hems, Clappers & Care tags', 'Aso-Oke/Lace Appliqué, Tech Packs & Unit Costing!']
    ],
    sec2: 'Maintain clean thread oiling logs on industrial lockstitch sumps and keep spare **Ballpoint, Sharp & Leather needles** sorted neatly before SS 2 begins!',
    takeaways: [
      'SS 1 connects bespoke precision directly to industrial sergers, multi-size pattern grading, fibre testing, and retail care tagging.',
      'Mastery of pressing tools, welt geometry, and bias behaviour provides the direct foundation for SS 2 trousers and corsetry.'
    ],
    qs: [
      { q: 'Which pair connects two distinct SS 1 technical controls directly into retail-grade garment engineering?', opts: ['Using dull scissors + hot steam on velvet', 'Differential-feed serger tuning on knits + fractional X/Y grading across S–XL size charts preserving clean neckline fit', 'Skipping stay-stitches + ironing polyester wet', 'Cutting bias cowls lengthwise'], ans: 1, exp: 'Machine feed calibration paired with disciplined anthropometric grading anchors scalable apparel quality.' },
      { q: 'Previewing SS 2 Fashion Design, which iconic structured Nigerian & evening garment builds heavily upon SS 1’s welt pockets, fusible stays, and curved pressing hams?', opts: ['Simple flat pillowcase', 'Men’s Fly-Front Tailored Trousers, Senator Suits, Grand Agbada Robes, and Boned Bridal Corsets', 'Unlined rectangular aprons', 'Basic drawstring bags'], ans: 1, exp: 'SS 2 elevates structural tailoring across complex menswear, heritage robes, and structured eveningwear.' }
    ]
  }
];

const SS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Men’s Tailored Trouser Architecture: Fly Zippers & Waistband Curtains',
    subs: ['Constructing Clean Left-Over-Right J-Stitch Fly Shield & Guard', 'Two-Piece Split Back Waistband With Alteration Allowance!', 'Reinforcing Belt Loops & Deep Front Side Slant Pockets'],
    sum: 'Tailoring classic structured menswear trousers featuring J-stitched zipper flies and alterable split back waistbands.',
    sec1: 'Why do real tailored suit trousers split down the **Center-Back Seam right through the Waistband** instead of cutting one solid hoop band? Because tailored menswear anticipates future weight gain (`+4 cm` tucked smoothly inside **split Center-Back seam + waist allowance** so adjusting waist fit takes 10 minutes cleanly!)! Construct the classic **Men’s Fly Zipper (`Left side overlapping Right`)**: attach **Fly Shield + Fly Facing**, stitch crisp curved **J-Stitch** safely clear of metal/nylon teeth, and anchor bottom **Bar-Tack** right beside the fork curve!',
    tblHeaders: ['Tailored Trouser Feature', 'Structural Role', 'Clean Execution Tip'],
    tblRows: [
      ['J-Stitched Fly & Fly Guard', 'Conceals front zip completely + guards skin behind teeth', 'Keep curved J-stitch ~3.2 cm clean; NEVER catch inner Fly Shield while topstitching!'],
      ['Split Two-Piece Waistband', 'Allows effortless future +/- 3 cm waist tailoring cleanly!', 'Press Center-Back waistband seam OPEN neatly with internal curtain!'],
      ['Side Slant Pocket Stay', 'Stops diagonal pocket mouths sagging open wide across hips', 'Sew straight woven selvedge stay-tape right inside pocket slash line!']
    ],
    sec2: '**PRO FLY CHECK:** Pin or flip the **underneath Fly Shield (`Guard`) out of the way** BEFORE sewing the decorative curved top **J-Stitch**—catching the lower guard sews your fly shut permanently!',
    diagram: 'fashion-pattern-seam',
    takeaways: [
      'A two-piece split back waistband enables clean future size alterations down the center-back trouser seam.',
      'Stitching straight woven stay-tape along slanted front pocket mouths prevents pockets from gaping open across the thighs.'
    ],
    qs: [
      { q: 'Why do authentic tailored menswear trousers traditionally feature a two-piece split waistband joined along the Center-Back seam instead of one continuous uncut loop band?', opts: ['Saves 15 cm thread', 'Allows a tailor to let out or take in waist circumference seamlessly straight through the Center-Back seam and waistband together', 'Makes zipper fly backward', 'Eliminates belt loops'], ans: 1, exp: 'Continuous back center seams accommodate lifetime size modifications cleanly.' },
      { q: 'What simple reinforcement inside a slanted front trouser pocket prevents the diagonal pocket edge from stretching open awkwardly while sitting?', opts: ['Heavy thick elastic', 'Sewing a thin straight strip of non-stretch woven stay-tape or selvedge right inside the slanted pocket opening edge', 'Omitting lining bags', 'Using zig-zag stitches'], ans: 1, exp: 'Rigid selvedge tape locks diagonal off-grain pocket openings firmly against hip pull.' }
    ]
  },
  {
    w: 2,
    title: 'Grand Nigerian Agbada & Babban Riga Architectural Tailoring',
    subs: ['Calculating Full Grand-Robe Width Ratios & Underarm Gussets', 'Aligning Traditional Neck Embroidery Panels Smoothly Without Puckering', 'Layering Inner Dansiki / Kaftan + Trouser Sokoto Ensembles'],
    sum: 'Constructing sweeping dignified Agbada and Babban Riga ceremonial robes with balanced embroidery framing and underarm drape.',
    sec1: 'Drafting a commanding **Nigerian Agbada (`Babban Riga`)** demands mastering width, symmetrical embroidery, and weight distribution! Cut classic wide **Body Panels (`~110–145 cm` wide wings spanning wrist-to-wrist cleanly)** paired with crisp **Side Gussets / Open Wing Folds** so massive sweeping folds stack neatly atop shoulders rather than slipping off! Before stitching heavy **Zanna / Spiral Embroidery** around the iconic front **Pocket & Keyhole Neck**, bond firm crisp **Cotton/Woven Interfacing** underneath BOTH embroidery zone and pocket corner—otherwise dense machine stitches scrunch fabric up into crooked waves!',
    tblHeaders: ['Agbada Architecture Zone', 'Proportion Standard', 'Craftsmanship Secret'],
    tblRows: [
      ['Shoulder-Wing Span', 'Matches wearer fingertip/wrist span comfortably (~120–140 cm)', 'Wide symmetrical drape stays parked cleanly when folded onto shoulders'],
      ['Asymmetric Front Pocket & Neck', 'Traditional square/shield pocket perched just below chest right', 'Interface backing cleanly FIRST so dense embroidery lies dead-flat!'],
      ['Companion Inner Sokoto & Top', 'Matching trouser Sokoto (drawstring or tailored zip) + clean tunic', 'Keep matching fabric grain consistent across all 3 pieces!']
    ],
    sec2: '**ALWAYS trim inner Agbada embroidery backing cleanly away (`leaving ~1.5 cm neat margin`)** after stitching and line throat/chest zones with smooth soft cotton—keeps stiff stabilizer threads from scratching skin!',
    takeaways: [
      'Stabilizing Agbada neck and front pocket zones with crisp backing interfacing prevents dense decorative embroidery from puckering fabric.',
      'Balancing sweeping horizontal robe width proportions enables traditional shoulder folds to rest gracefully without slipping.'
    ],
    qs: [
      { q: 'Why must tailors fuse crisp backing stabilizer or woven interfacing beneath Agbada necklines and front chest pockets BEFORE executing dense multi-row embroidery?', opts: ['Doubles fabric price', 'High stitch density pulls unstabilized cotton threads inward violently, shrinking and puckering finished embroidery unevenly', 'Makes thread glow neon', 'Replaces sewing needles'], ans: 1, exp: 'Backing stability counteracts compressive tension across thousands of dense embroidery stitches.' },
      { q: 'To ensure a majestic Agbada wing panel rests cleanly atop the wearer’s shoulders when folded back ceremonially rather than collapsing awkwardly off arms, what cutting dimension matters most?', opts: ['Narrow 30 cm sleeve tubes', 'Generous proportional wing width balancing smoothly from center neck out toward wrist spans with crisp hem weights', 'Tiny back dart', 'Zero hem fold'], ans: 1, exp: 'Balanced horizontal fabric mass provides natural draped stability on the shoulders.' }
    ]
  },
  {
    w: 3,
    title: 'Structured Corsetry, Bustier Cup Shaping & Rigilene/Steel Boning',
    subs: ['Reducing Bustier Measurements for Negative Support Ease', 'Drafting Clean Multi-Panel Underbust & Cup Seams', 'Enclosing Boning Channels Safely With Protective Bias Covers!'],
    sum: 'Engineering modern Nigerian Aso-Ebi & bridal corsets that lift, contour, and stay comfortable cleanly all night without poking skin.',
    sec1: 'Modern Nigerian **Aso-Ebi & Bridal Couture** thrives on sculpted **Corsets & Bustiers**! Unlike loose blouses, structured strapless corsets draft with **Zero or Slight Negative (`-2 to -4 cm`) Ribcage/Waist Compression** so the bodice grips the ribcage firmly upward instead of sliding down hips! Line **Outer Satin + Thick Bridal Satin/Couture Coutil (`heavy zero-stretch corset lining`)** and stitch **8–12 straight Boning Channels** along princess & side seams! **SAFETY RULE:** Tip-cap EVERY cut plastic **Rigilene / Spiral Steel Bone** (`burn/round plastic ends smooth OR slip rubber caps onto steel`) and terminate **1.5 cm SHORT of top/bottom edges** so stiff bones NEVER stab through satin into armpits!',
    tblHeaders: ['Corset Engineering Layer', 'Job', 'Comfort & Safety Rule'],
    tblRows: [
      ['Strength Core (Coutil / Heavy Canvas)', 'Carries lacing & boning tension cleanly so lace doesn’t rip!', 'NEVER build heavy laced corsets on thin flimsy bridal satin alone!'],
      ['Boning Channels (Rigilene / Steel)', 'Holds bodice smoothly vertical without rolling wrinkles at waist', 'Stop boning 1.5 cm SHORT of seam edges & round/seal cut bone tips!'],
      ['Back Modesty Panel & Lacing Grommets', 'Reinforced double-interfaced eyelet strips', 'Set brass grommets through 3+ layers + stiff fusible canvas cleanly!']
    ],
    sec2: '**NEVER stitch right over hard plastic or spiral steel boning tips with your sewing needle**—hitting solid bone tips shatters machine needles straight toward your face!',
    takeaways: [
      'Always build structured laced corsets over an internal non-stretch strength layer (coutil or heavy canvas) so outer fashion fabric never tears.',
      'Trim boning strips ~1.5 cm short of seam edges and smooth or cap cut ends cleanly so bones never poke through cloth or break needles.'
    ],
    qs: [
      { q: 'Why MUST every boned corset or strapless bridal bustier leave ~1.5 cm clear boning-free seam margins at top and bottom edges with rounded/capped tips?', opts: ['Saves 2 cm steel', 'Stops sharp cut bone ends from poking painfully through satin into the wearer’s skin and prevents shattering sewing needles during final seam closure', 'Reduces chest sizing', 'Hides zippers'], ans: 1, exp: 'Clear seam allowances protect needle paths and prevent abrasive tip poke-through.' },
      { q: 'When crafting a tight lace-up Nigerian Aso-Ebi corset covered in delicate floral lace, what internal lining layer absorbs pulling force cleanly so the outer lace doesn’t tear around eyelets?', opts: ['Single thin stretchy Lycra', 'A firm non-stretch structural strength layer (such as cotton coutil, heavy duck canvas, or reinforced bridal dull satin)', 'Paper tissue', 'Open chiffon'], ans: 1, exp: 'Load-bearing inner strength layers carry mechanical lacing tension safely away from fragile surface laces.' }
    ]
  },
  {
    w: 4,
    title: 'Handling Beaded Lace, Corded Guipure, Tulle & Couture Appliqué',
    subs: ['Crushing Delicate Pearls/Sequins Clear Along Seam Paths First!', 'Hand-Cutting & Invisible Thread Appliqué Placement on Illusion Tulle', 'Using Heavy Leather/Denim Needles? NO—Microtex #9 & Zipper Feet!'],
    sum: 'Sewing glittering beaded Aso-Ebi laces smoothly without shattering dozens of sewing needles or damaging sheer illusion mesh.',
    sec1: 'Sewing beaded Nigerian ceremony lace with bare speed snaps **5 needles in 30 seconds!** Follow the calm **"Crush-and-Clear Seam Prep"** routine: mark your exact `1.5 cm` seam path lightly -> take small wire cutters/needle-nose pliers and **gently crack & clear EVERY hard glass bead/sequin strictly inside the `1.5 cm` stitching track** BEFORE taking fabric near your machine! Next, drop in a narrow **One-Sided Zipper Foot** (`slides gracefully beside nearby un-crushed pearls!`), sew smoothly over tissue paper backing if sheer tulle wants to jam inside feed teeth, and **hand-stitch rescued spare beads back cleanly over finished seams**!',
    tblHeaders: ['Couture Lace Skill', 'Smart Pro Method', 'Costly Disaster'],
    tblRows: [
      ['Beaded Seam Prep', 'Crack & clear hard beads along exact 1.5 cm stitching path first!', 'Running machine needle straight onto glass beads -> broken eye shrapnel!'],
      ['Illusion Mesh Appliqué', 'Cut intricate lace motifs carefully around flowers -> hand-tack invisibly!', 'Visible heavy straight black lines running across transparent skin tulle!'],
      ['Sheer Tulle Feed Guard', 'Lay thin crisp tissue paper beneath tulle over feed dogs -> tear gently away!', 'Tulle eaten jammed down inside throat plate!']
    ],
    sec2: 'Save every shiny pearl and sequin you cleared along seam paths in a tiny tray—you’ll **hand-tack them smoothly right back over bare seam joins** at the end so seams look magically uninterrupted!',
    takeaways: [
      'Always crush and remove hard beads strictly along the exact 1.5 cm seam stitching lane before machine sewing beaded lace.',
      'Re-sewing cleared beads cleanly back over finished seam lines creates seamless uninterrupted couture surface continuity.'
    ],
    qs: [
      { q: 'Before sewing side seams on heavily hand-beaded Nigerian ceremony lace fabric, what tedious 10-minute prep step saves sewing needles from shattering dangerously?', opts: ['Press with blazing dry iron straight onto pearls', 'Crack and clear all hard beads/sequins cleanly along the exact 1.5 cm stitching track before touching the sewing machine', 'Soak cloth in acid', 'Switch to dull thicker #22 awl needles'], ans: 1, exp: 'Clearing hard glass/acrylic obstacles prevents destructive needle-tip deflection and snapped shafts.' },
      { q: 'How can a dressmaker prevent wispy ultra-sheer illusion net tulle from getting chewed down inside sewing machine feed-dog slots?', opts: ['Pull tulle violently forward', 'Place thin crisp tissue paper underneath the tulle while stitching, then gently tear the perforated paper away afterward', 'Tape over presser foot', 'Skip bobbin thread'], ans: 1, exp: 'Sacrificial tissue paper bridges feed-dog openings without trapping delicate mesh.' }
    ]
  },
  {
    w: 5,
    title: 'Digital CAD Pattern Software (Optitex, Clo3D, Seamly2D) & Plotters',
    subs: ['How Digital Parametric Patterns Update Every Size Automatically', '3D Virtual Cloth Simulation Saving Physical Calico Wastes', 'Exporting A0 PDF / DXF Cut Files for Commercial Print Plotters'],
    sum: 'Exploring modern digital apparel design workflows—parametric pattern rules, 3D avatar drape checks, and wide A0 plotter printing.',
    sec1: 'Modern Lagos, Abuja, and global fashion studios pair scissors cleanly with **CAD Pattern Software (`Seamly2D / Clo3D / Optitex`)**! Instead of redrawing every size paper block when one client gains weight, parametric CAD formulas link every curve mathematically directly to a measurement table (`Bust, Waist, Length`)—**update ONE cell from 92 cm to 98 cm and EVERY dart, armhole, and grading nest recalculates cleanly in 1 second!** Even cooler: **3D Virtual Simulation (`Clo3D / Marvelous`)** drapes digital Ankara prints directly onto realistic avatars checking **pressure heat-maps (red tight spots vs green comfortable fit!)** before cutting 1 cm of real fabric!',
    tblHeaders: ['CAD / 3D Capability', 'Real Studio Payoff', 'File Format Link'],
    tblRows: [
      ['Parametric Formulas (Seamly2D)', 'Change Bust cell -> whole block & darts update instantly!', 'Exports crisp tiled A4 PDFs OR wide A0 shop plotter prints!'],
      ['3D Tension Heatmap (Clo3D)', 'Spots tight armhole/hip stress colors BEFORE cutting expensive silk!', 'Cuts physical calico/toile waste by 70%+!'],
      ['AAMA / DXF Marker Nesting', 'Packs 20 garment pieces tight together saving 12% yardage per bolt!', 'Send directly to commercial laser cutters or wide-format plotters!']
    ],
    sec2: '**Free Open-Source Launch:** Students can download **Seamly2D** cleanly on home school laptops today to draft sharp parametric bodice & trouser blocks printable even on normal **tiled A4 home printers**!',
    takeaways: [
      'Parametric CAD software links pattern dimensions dynamically to measurement tables so custom size adjustments update instantly.',
      '3D cloth tension simulation identifies tight fit zones virtually before spending fabric and studio hours on physical samples.'
    ],
    qs: [
      { q: 'What major commercial efficiency does 3D virtual garment draping software (such as Clo3D) bring to fashion houses before cutting physical fabric?', opts: ['Replaces sewing needles completely', 'Displays visual tension heat-maps and realistic fabric fall on 3D avatars, catching tight fit flaws virtually and slashing costly sample cloth waste', 'Washes finished dresses', 'Buys Ankara automatically'], ans: 1, exp: 'Virtual prototyping accelerates fit verification cleanly prior to physical sampling.' },
      { q: 'Why does parametric CAD pattern drafting outperform static drawn lines when scaling custom Nigerian ready-to-wear sizes repeatedly?', opts: ['Uses bright rainbow screens only', 'Pattern points obey mathematical formulas tied to client measurements—editing Bust or Length updates curves, darts, and print markers automatically', 'Prints without paper', 'Skips grainlines'], ans: 1, exp: 'Rule-driven geometry streamlines custom sizing and multi-size marker generation effortlessly.' }
    ]
  },
  {
    w: 6,
    title: 'Nigerian Heritage Weaving & Dyeing Mastery: Adire Eleko, Akwete & Aso-Oke',
    subs: ['Cassava-Paste Stenciling (Adire Eleko) vs Tie-Dye (Adire Oniko)', 'Understanding Traditional Broadloom vs Strip-Loom Craftsmanship', 'Ethical Collaborations With Indigenous Artisan Guilds'],
    sum: 'Honoring deep indigenous Nigerian textile artistry from Abeokuta cassava-resist Adire to Abia Akwete and Yoruba Aso-Oke looms.',
    sec1: 'True Nigerian fashion leadership honors its textile roots cleanly! Master three iconic traditional crafts: **(1) Adire Eleko (Abeokuta):** Artisans paint intricate traditional geometric stories (`Oba, Ibadandun`) using cooked **Cassava-Flour Resist Paste (`Lafun`)** via metal stencils or palm ribs before dipping into deep indigo vats—paste cracks leave delicate marble veins! **(2) Akwete Cloth (Abia State):** Woven brightly on wide **vertical Igbo broadlooms** by master women weavers using reversible weft-float inlay motifs! **(3) Aso-Oke (`Etu, Alaari, Sanyan`):** Woven cleanly in sleek narrow **`~12–15 cm` strips** joined invisibly edge-to-edge (`Fagba / strip-joining`)!',
    tblHeaders: ['Nigerian Heritage Cloth', 'Origin & Technique', 'Designer Value-Add Rule'],
    tblRows: [
      ['Adire Eleko', 'Abeokuta cassava-starch paste resist dipped in indigo', 'Pair modern structured tailoring (trench coats, blazers) with crisp natural Adire!'],
      ['Akwete Broadloom', 'Ndoki/Abia handwoven geometric double-faced broadcloth', 'Never trim bold motif borders blind—feature woven selvedge art along hems!'],
      ['Aso-Oke (Sanyan / Alaari / Etu)', 'Yoruba narrow-strip loom (~13 cm wide) joined lengthwise', 'Credit weaving guilds openly & pay fair craft value above cheap machine imitations!']
    ],
    sec2: '**NEVER pass cheap Chinese factory printed "Ankara-Aso-Oke imitations" off as genuine handwoven Aso-Oke!** Educating clients cleanly on authentic artisan strip weaves protects Nigerian weaver livelihoods!',
    takeaways: [
      'Adire Eleko uses cooked cassava-starch resist paste to block indigo dye into expressive hand-painted heritage patterns.',
      'Integrating authentic indigenous weaves respectfully into modern silhouettes creates high-value global Nigerian luxury fashion.'
    ],
    qs: [
      { q: 'In traditional Yoruba Abeokuta textile craft, what natural biodegradable substance forms the painted resist barrier blocking blue indigo dye in "Adire Eleko"?', opts: ['Synthetic petroleum wax melted hot', 'Cooked cassava-starch resist paste (Lafun)', 'Raw machine oil', 'Cement slurry'], ans: 1, exp: 'Starch-paste application followed by natural indigo dipping defines classic Adire Eleko craft.' },
      { q: 'How can contemporary Nigerian designers ethically uplift indigenous Akwete and Aso-Oke weaving communities while targeting international luxury buyers?', opts: ['Sell cheap factory polyester prints calling them handwoven', 'Source genuine handwoven cloth at fair weaver rates, feature intact woven borders thoughtfully in modern tailored cuts, and credit artisan heritage honestly', 'Bleach all motifs white', 'Hide origin tags'], ans: 1, exp: 'Transparent sourcing and contemporary design integration preserve artisan equity and market prestige.' }
    ]
  },
  {
    w: 7,
    title: 'Fashion Business Math: Tech Packs, Bills of Materials & True Unit Costing',
    subs: ['Drafting Clear Tech Packs (Flat Sketches, Spec Sheets & Stitch Callouts)', 'Building Full Bill of Materials (BOM) With 10% Cut-Loss Waste', 'Calculating Wholesale vs Retail Profit Margins Cleanly'],
    sum: 'Writing crystal-clear production Tech Packs and accurate Unit Costing spreadsheets preventing workshop bankruptcy.',
    sec1: 'Scaling from 1 seamstress to hiring 5 workshop tailors requires **Tech Packs (Technical Specification Sheets)** so ZERO oral misunderstandings ruin 50 dresses! A sharp Tech Pack includes: **(1) Clean Black-and-White Flat Sketch** (`Front + Back` showing exact pocket width, stitch placement & zip length); **(2) Measurement Spec Table** (`S/M/L tolerances +/- 0.5 cm`); and **(3) Bill of Materials (BOM)** calculating **exact fabric + 8%–10% cutting-room waste**, thread cones, zippers, labels, **direct tailor cutting/sewing piece-rates**, plus workshop **Rent/Power Overhead**! Rule of thumb: **Retail Price ≈ 2.2×–2.5× Wholesale Cost** (`Wholesale ≈ 1.8×–2× Direct Production Cost`)!',
    tblHeaders: ['Unit Cost Sheet Line', 'Example (1 RTW Midi Dress)', 'If Ignored'],
    tblRows: [
      ['Fabric + Lining + 8% Cut Waste', '2.5 yds @ ₦3,000 + 8% scrap = ₦8,100', 'Tight exact yardage math fails when pattern end-remnants remain!'],
      ['Notions + Tags + Pack', 'Invisible zip + stay + labels + bag = ₦2,400', 'Small accessories wipe out gross margins across 100 units!'],
      ['Direct Labour + Overhead Share', 'Cut/Sew/Press + Generator/Rent per garment = ₦7,500', 'Underpricing workshop time makes busy shops go broke!']
    ],
    sec2: '**NEVER multiply only fabric price × 2** for retail price—true **Total Cost of Goods (`COGS`) MUST include cutting waste, labels, packaging, generator power, AND tailor salaries** BEFORE applying profit markup!',
    takeaways: [
      'Technical Specification Packs (Tech Packs) use flat front/back drawings, measurement tolerances, and BOM tables to eliminate production errors.',
      'Accurately calculating Unit Costing includes fabric cut-waste percentages, notions, labour, packaging, and workshop power overheads.'
    ],
    qs: [
      { q: 'Why MUST a factory Bill of Materials (BOM) budget an extra ~5%–10% fabric allowance above exact theoretical pattern area?', opts: ['Tailors keep big robes', 'Accounts realistically for interlocking pattern marker end-gaps, bolt edge flaws, and slight shrinkage during cutting', 'Makes patterns wider', 'Covers thread dyes'], ans: 1, exp: 'Practical cutting-room waste margins ensure multi-unit bulk runs never stall short on final garments.' },
      { q: 'What fatal mistake happens when an emerging Nigerian RTW brand sets Retail Price blindly as "2× Fabric Purchase Cost" without counting notions, piece-rate tailoring, power, and rent overhead?', opts: ['Sales skyrocket profitably forever', 'Real hidden overhead, thread, zippers, labels, packaging, and salaries swallow all apparent margin, leaving the business cash-broke despite busy orders', 'Labels fall off', 'Zippers stretch wider'], ans: 1, exp: 'Full absorption costing ensures every unit sold contributes genuinely toward overhead and sustainable profit.' }
    ]
  },
  {
    w: 8,
    title: 'Production Layout Efficiency: Cutting Room Markers & Assembly Lines',
    subs: ['Laying Multi-Layer Fabric Smoothly Without Tension Pulls', 'Optimizing Pattern "Marker Layouts" Minimizing Scrap Triangles', 'Bundling & Numbering Cut Stacks So Left/Right Panels Never Mix Dye Lots!'],
    sum: 'Organizing efficient multi-garment cutting tables—marker nesting, fabric relaxing, and bundle ticketing.',
    sec1: 'Ever notice two supposedly identical factory trousers where the **left leg looks subtly darker navy than the right leg?!** That classic defect happens when cut stacks mix panels from **different dye-lot fabric bolts!** Fix it like real Nigerian garment hubs: **(1) Relax rolled knit/stretch cloth flat overnight** BEFORE laying so stretched cloth doesn’t shrink 3 cm right after rotary cutting! **(2) Nest interlocked Paper Marker patterns head-to-toe** (`where non-nap prints allow`) saving 15% yardage! **(3) Apply sequential Ply Stickers (`Bundle #01 - Layer 4`)** immediately onto EVERY cut piece off the table so Piece 4 Front ALWAYS sews strictly to Piece 4 Back from the exact same dye shade!',
    tblHeaders: ['Cutting Room Rule', 'Purpose', 'Consequence If Skipped'],
    tblRows: [
      ['Relax Rolled Knits Overnight', 'Releases manufacturing roll tension BEFORE cutting', 'Cut T-shirts unexpectedly shrink narrow 3 cm off the table!'],
      ['Sequential Ply Ticketing (#1..#20)', 'Keeps parts from identical dye-lot layer matched together', 'Shade-mismatch ("Shading Defect"): darker left sleeve vs lighter right!'],
      ['Sharp Rotary Straight Knife', 'Slices crisp stacked edges vertically with zero bevel shift', 'Blunt blades push lower plies sideways -> sloppy smaller bottom sizes!']
    ],
    sec2: '**Ticket EVERY cut ply layer (`#1..#15`) BEFORE moving pieces off the cutting table**—two slightly different white/navy dye rolls look identical under dim bulbs until stepped outside in bright noon sunshine!',
    takeaways: [
      'Unrolling stretched knit bolts to relax overnight before cutting prevents post-cut elastic shrinkage.',
      'Sequential ply bundling guarantees matching garment pieces come from identical dye shades within stacked fabric lays.'
    ],
    qs: [
      { q: 'Why do commercial apparel cutting rooms immediately slap numbered ply tickets ("Layer 1, Layer 2...") onto cut trouser panels before moving stacks to sewing lines?', opts: ['Helps customers fold laundry', 'Prevents accidental mixing of subtle shade variations between different dye bolts—known as costly "Shading Defects"', 'Cools hot shears', 'Adds button strength'], ans: 1, exp: 'Ply ticketing pairs panels cut strictly from identical dye-lot strata within multi-bolt lays.' },
      { q: 'What happens if a factory unrolls stretchy cotton-spandex jersey tightly off a cardboard tube and slices 50 T-shirts straightaway without relaxing the fabric first?', opts: ['Shirts gain soft sheen', 'Released roll tension makes freshly cut pieces snap narrower unevenly afterward, ruining size tolerances', 'Thread dyes fade', 'Needles overheat'], ans: 1, exp: 'Rested relaxation restores natural zero-tension fabric equilibrium prior to precise marker cutting.' }
    ]
  },
  {
    w: 9,
    title: 'Garment Alterations & Re-Styling: Taking In, Letting Out & Restoring Vintage',
    subs: ['Inspecting Hidden Side Seam Allowances Before Accepting Tight Fits', 'Adjusting Dropped Shoulders Without Ruining Collar Pitch', 'Modernizing Older Traditional Wrappers Into Tailored Jumpsuits'],
    sum: 'Assessing tricky client alteration requests calmly so you never accept impossible "let out 6 inches from a serged seam" jobs!',
    sec1: 'Alteration work builds steady cash flow—YET accepting an impossible alteration ruins your week! Inspect inside seams **FIRST before pricing!** If a serger already trimmed off inside allowances leaving only `0.6 cm`, you CANNOT magic `10 cm` of invisible fabric out! Offer creative stylish **Side Contrasting Panel Inserts / Lace-Up Gussets** instead! Watch **Shoulder Alterations** too: NEVER blindly chop a sagging jacket shoulder straight off the top seam—taking `2 cm` off shoulder height shrinks the armhole smaller, forcing you to open & drop the bottom armhole scye slightly by equal depth so sleeves don’t pinch armpits!',
    tblHeaders: ['Alteration Request', 'Smart Check First', 'Creative Pro Rescue'],
    tblRows: [
      ['"Make Tight Dress 3" Wider!"', 'Flip inside—are generous 2.5 cm allowances present or serged tight?', 'If serged tight -> propose sleek contrasting side velvet/lace panels or corset-back insert!'],
      ['Shorten Long Blazer Sleeve', 'Can button cuffs slide cleanly OR alter from TOP sleeve cap?', 'When working button vents block wrist shortening -> carefully lift sleeve from top cap!'],
      ['Lift Dropped Wide Shoulder', 'Must match armhole depth reduction cleanly!', 'Shave shoulder tip inward + deepen underarm curve lightly so armhole stays roomy!']
    ],
    sec2: '**Always inspect inside allowances BEFORE saying "Yes!"** Checking inside seams in front of the client takes 15 seconds and prevents embarrassing broken promises!',
    takeaways: [
      'Always verify hidden interior seam allowances before quoting enlargement alterations on ready-made or serged garments.',
      'When functional cuff buttonholes prevent shortening sleeves from the wrist, shorten smoothly from the top sleeve cap.'
    ],
    qs: [
      { q: 'A customer brings an expensive ready-made blazer with working button-through cuff vents asking to shorten both sleeves cleanly by 3 cm. How should a master tailor shorten them without wrecking the cuffs?', opts: ['Chop straight across the buttonholes with shears', 'Unhook the sleeve smoothly from the top armhole shoulder and trim excess height cleanly off the upper cap curve (or move vent carefully if seam lines match)', 'Fold raw ends inside with glue', 'Shrink sleeve in hot bleach'], ans: 1, exp: 'Upper sleeve-cap shortening preserves intricate tailored cuff vent alignment undisturbed.' },
      { q: 'Before accepting an enlargement alteration ("Let out this dress by 8 cm!"), what quick 10-second check inside the garment prevents agreeing to an impossible job?', opts: ['Smell collar tag', 'Inspect inside side-seam allowances to see if generous spare folded cloth exists or if tight overlocking already trimmed excess away', 'Test zipper sound', 'Count buttons'], ans: 1, exp: 'Insufficient hidden inlay requires contrasting design gussets rather than simple seam release.' }
    ]
  },
  {
    w: 10,
    title: 'Portfolio Sketching: Fashion croquis (9-Head Proportions) & Technical Flats',
    subs: ['Illustrating Expressive 9-Head Fashion Figures vs Accurate Technical Flats', 'Rendering Ankara Prints, Velvet Sheen & Sheer Chiffon Textures', 'Building Cohesive 4-Outfit Mini-Collection Storyboards'],
    sum: 'Communicating original garment concepts clearly using both inspiring 9-head fashion illustrations and precise production flat drawings.',
    sec1: 'Learn the clear visual distinction between **Two Essential Fashion Drawings**: **(1) Fashion Illustration (`Croquis`)** elongates stylized graceful **9-Head Human Proportions** (`capturing dynamic runway movement, joyful Ankara folds, velvet shadows & mood!`) to inspire clients and buyers! **(2) Technical Flat Sketch (`Flat`)** draws the garment laid dead-flat straight off a hanger with **exact symmetrical dart angles, stitch lines, pocket proportions & button spacing**—strictly what tailors actually cut from! Pair both cleanly onto a **Collection Storyboard** alongside tiny pinned fabric swatches!',
    tblHeaders: ['Drawing Type', 'Audience', 'Visual Focus'],
    tblRows: [
      ['Stylized 9-Head Croquis', 'Clients, Magazine Judges, Moodboards', 'Silhouettes, fabric drape, colour harmony, attitude & emotion'],
      ['Technical Flat Sketch', 'Patternmakers & Sample Tailors', 'Exact seam count, topstitch lines, darts, button spacing, pocket scale'],
      ['Swatched Storyboard', 'SS 3 Capstone Panels & Buyers', 'Harmonized 3–5 outfits unified by shared fabric/colour palette!']
    ],
    sec2: '**Add tiny real `3 cm × 3 cm` fabric & trim swatches** neatly stapled/glued beside your technical flat sketches—judges and clients feel real drape instantly!',
    takeaways: [
      'Stylized 9-head croquis illustrations sell mood and drape, while symmetrical Technical Flat drawings instruct exact garment construction.',
      'Mounting cohesive fabric and trim swatches onto storyboards anchors color stories and material feasibility.'
    ],
    qs: [
      { q: 'How does a garment "Technical Flat Sketch" differ fundamentally in purpose from a stylized 9-head Fashion Illustration?', opts: ['Flats only use neon chalk', 'Flats show symmetrical front/back structural construction details (seams, darts, pockets, zippers) strictly for patternmakers, whereas croquis convey styling mood and movement', 'Illustrations list zipper lengths in mm', 'Flats exclude back views'], ans: 1, exp: 'Technical flats serve as unambiguous engineering blueprints for workshop execution.' },
      { q: 'Why do designers attach small actual cloth and trim swatches right onto client moodboards and collection storyboards?', opts: ['Covers pencil smudges', 'Allows buyers and tailors to inspect exact colour harmony, fabric weight, weave texture, and trim finishes tactilely alongside sketches', 'Replaces measuring tapes', 'Saves ink'], ans: 1, exp: 'Physical textile samples validate surface finish and drape realism during concept approval.' }
    ]
  },
  {
    w: 11,
    title: 'SS 2 Couture Workshop Sprint: Lined Menswear Trouser or Structured Bustier',
    subs: ['Constructing Fly Shield & Split Back Waistband OR Boned Bustier Lining', 'Executing Crisp Inside-Out Quality Audit', 'Steaming Over Seam Rolls & Tailor’s Hams'],
    sum: 'Producing an impressive SS 2 centerpiece garment showcasing either structured fly-front trousers or a safely boned bustier.',
    sec1: 'Choose your advanced SS 2 capstone showcase track: **Option A — Men’s Tailored Trouser** (`curved J-fly, stay-taped slant pockets, split alterable back waistband & crisp trouser clapper creases!`) OR **Option B — Structured Boned Aso-Ebi Corset/Bustier** (`non-stretch inner coutil core, 8–10 neat boning channels stopping 1.5 cm clear of seams, bead-cleared lace overlay & smooth invisible zip/grommets!`). Present inside-out FIRST to your teacher/assessor so **interior seams, neatness, edge sealing, and pressing discipline shine identically inside as outside!**',
    tblHeaders: ['Showcase Track', 'Key Technical Gate', 'Assessor Inside-Out Check'],
    tblRows: [
      ['Track A: Tailored Trouser', 'J-fly shield free; slant pocket stay-taped; split CB waistband', 'Clean serged allowances + neat curtain band + razor creases!'],
      ['Track B: Boned Bustier/Corset', 'Internal strength lining + bone tips 1.5 cm clear + clean beads', 'Zero sharp bone pokes + neat enclosed boning tape + smooth curves!']
    ],
    sec2: '**Present inside-out proudly!** Real master tailors judge skill in 5 seconds simply by peeking inside waistbands and boning channels!',
    takeaways: [
      'True tailoring excellence shows equally neatly inside-out across interior linings, enclosed seams, and hardware anchors.',
      'Both structured trousers and boned corsets rely on concealed internal reinforcement layers rather than outer fashion cloth alone.'
    ],
    qs: [
      { q: 'When presenting an advanced SS 2 menswear trouser or structured corset to an external assessor, why do master tailors turn the garment completely inside-out first?', opts: ['Hides pretty Ankara outside', 'Internal construction—clean seam finishing, stay-tape anchors, split waistbands, and safely enclosed boning—proves genuine structural durability', 'Makes clothes shrink', 'Tests button colour'], ans: 1, exp: 'Internal engineering reflects craftsmanship durability hidden beneath outer surface flair.' },
      { q: 'Across both Track A (Slant Pocket Trousers) and Track B (Laced Bustiers), what hidden material principle provides lasting shape integrity?', opts: ['Thin stretchy polyester seams', 'Concealed non-stretch internal reinforcement (selvedge pocket stays or coutil strength cores) carrying stress cleanly away from fragile outer fabric', 'Double-thick buttons', 'Long loose basting stitches'], ans: 1, exp: 'Internal non-stretch structural support preserves silhouette geometry across extended wear.' }
    ]
  },
  {
    w: 12,
    title: 'SS 2 Fashion & Garment Synthesis & SS 3 Couture Mastery Launch',
    subs: ['Reviewing Trouser Flys, Agbada Embroidery, Corsetry & Beaded Lace', 'Consolidating Digital CAD, Nigerian Heritage Textiles & BOM Costing', 'Previewing SS 3 Tailored Blazers, Moulage & Capstone Collection'],
    sum: 'Wrapping up SS 2 commercial & heritage mastery and preparing smoothly for SS 3 bespoke blazers, draping, and WAEC collections.',
    sec1: 'What phenomenal growth across SS 2! You now tailor split-band **Menswear Trousers**, craft ceremonial **Agbada/Babban Riga robes**, construct comfortably **Boned Aso-Ebi Corsets**, handle **Beaded Couture Laces** safely, navigate **Digital CAD & 3D Draping**, honor authentic **Adire/Akwete/Aso-Oke**, and draft real factory **Tech Packs & BOM Costing**! In **SS 3**, you rise to the pinnacle: **3D Dress-Form Draping (Moulage), Pad-Stitched Structured Blazers, Zero-Waste Upcycling, AQL Quality Audits & WAEC Capstone Fashion Collections!**',
    tblHeaders: ['SS 2 Mastery Arc', 'Verified Skill', 'Final Year (SS 3) Pinnacle'],
    tblRows: [
      ['Menswear & Couture', 'Split-band fly trousers, Agbada embroidery stays, boned corsets', 'Pad-stitched Notched-Lapel Tailored Blazers!'],
      ['Artisanal & Tech Craft', 'Beaded lace prep, Adire/Aso-Oke ethics, Clo3D/CAD concepts', '3D Dress-Form Moulage Draping & Zero-Waste Patterns!'],
      ['Production & Business', 'Tech packs, BOM waste %, Ply dye bundling, Alternation limits', 'AQL Defect Audits, Fashion E-Commerce & Capstone Collection!']
    ],
    sec2: 'Start gathering **cohesive fabric swatches and sketch themes** gently over the holiday—your SS 3 Capstone Collection theme launches Day 1 next year!',
    takeaways: [
      'SS 2 integrates iconic Nigerian heritage garments, structured couture engineering, CAD workflows, and commercial unit costing.',
      'SS 3 culminates in dress-form draping, bespoke blazer tailoring, sustainability, quality audits, and WAEC portfolio collections.'
    ],
    qs: [
      { q: 'Which skill combination mastered in SS 2 equips emerging Nigerian fashion entrepreneurs to manage multi-tailor production lines reliably without hidden losses?', opts: ['Verbal size guesses + charging 2× raw cloth only', 'Clear Tech Packs with symmetrical Flats, BOMs factoring 8%–10% cutting waste and overheads, plus sequential ply dye-lot bundling', 'Leaving beads inside seams', 'Skipping cuff tolerances'], ans: 1, exp: 'Standardized technical specs, full-absorption costing, and dye-lot discipline anchor scalable apparel operations.' },
      { q: 'Which SS 3 capstone craft shifts beyond flat 2D paper drafting to sculpt asymmetric evening silhouettes directly in 3D onto padded mannequins?', opts: ['Only tracing cardboard pockets', 'Couture Draping on the Stand (Moulage) paired with structured blazer pad-stitching', 'Cutting paper with fabric shears', 'Hand-basting aprons'], ans: 1, exp: 'Moulage translates sculptural 3D fabric behavior directly into bespoke couture patterns.' }
    ]
  }
];

const SS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Couture Draping on the Dress Stand (Moulage Foundations)',
    subs: ['Marking Center-Front, Bust & Waist Style Tapes on Mannequins', 'Draping Classic Asymmetric Pleats Directly in Calico/Muslin', 'Trueing Drape Pins Back Smoothly Onto Flat Cardboard Patterns'],
    sum: 'Sculpting organic asymmetric gowns and dramatic sculptural folds directly in 3D on padded dress stands (Moulage).',
    sec1: 'Sometimes geometric paper formulas freeze stiff—**Moulage (French "Moulding")** lets creative designers sculpt liquid asymmetrical gowns **straight on a 3D mannequin!** First, tape clear black **Princess Style-Tape Lines** (`Center-Front, Bust, Waist, Hip, Side Seam`) right onto your dress form! Next, mark clear grainlines on soft calico muslin (`draw straight horizontal Bust Cross-Grain line!`), pin smoothly along Center-Front, slash excess safely around curves, fold breathtaking **asymmetric shoulder pleats or twisted waist knots**, dot pin marks clearly with sharp pen, unpin flat onto brown paper, **true curved rulers smoothly**, and extract a flawless 2D pattern from pure 3D sculpture!',
    tblHeaders: ['Moulage Step', 'Why Essential', 'Pro Detail'],
    tblRows: [
      ['Mannequin Style Tapes', 'Marks exact horizontal Balance & vertical grain anchors', 'Pad cheap smaller stands cleanly with foam/wadding to match client exact measurements!'],
      ['Cross-Grain Balance Line', 'Keeps cloth level so pleats don’t twist off-balance!', 'Pin bust balance line strictly parallel to the floor first!'],
      ['Trueing Extracted Marks', 'Converts bumpy pin dots back into smooth production curves', 'Add 1.5 cm clean seam allowances ONLY AFTER truing raw pencil lines!']
    ],
    sec2: '**ALWAYS pad a standard dress form up cleanly with tailored foam pads** inside a fitted zip-up cover whenever draping bespoke clients larger than the stand—never drape blindly on skinny mannequins!',
    diagram: 'fashion-pattern-seam',
    takeaways: [
      'Moulage (3D draping) translates sculptural folds directly from padded mannequins onto trued 2D production patterns.',
      'Marking horizontal bust balance lines on muslin prior to pinning preserves grain equilibrium across asymmetrical styles.'
    ],
    qs: [
      { q: 'In 3D Couture Draping (Moulage), why must designers draw clear horizontal Balance Lines (across Bust and Hip) on muslin cloth before pinning asymmetrical pleats onto a dress form?', opts: ['Wastes chalk sticks', 'Maintains strict grainline alignment parallel to the floor so complex diagonal pleats hang balanced instead of twisting around the body', 'Eliminates scissors', 'Colors muslin pink'], ans: 1, exp: 'Horizontal cross-grain anchors preserve structural plumb orientation throughout sculptural manipulation.' },
      { q: 'What crucial step happens AFTER unpinning a 3D-draped muslin off a mannequin onto flat brown paper before cutting real fashion cloth?', opts: ['Sew immediately with raw pin dots', '"True" all rough penciled pin dots smoothly using curved French rulers, verify matching seam lengths, and add consistent seam allowances', 'Throw muslin away quickly', 'Stretch paper wet'], ans: 1, exp: 'Trueing removes geometric jaggedness and enforces accurate symmetrical seam joins.' }
    ]
  },
  {
    w: 2,
    title: 'Bespoke Tailored Blazer Engineering: Horsehair Canvas & Notched Lapels',
    subs: ['Why Floating Hair-Canvas Outlasts Cheap Glued Fusible Jackets', 'Pad-Stitching Roll Lines Into Crisp Curved Jacket Lapels', 'Constructing Clean Stepped Notched Collar Corners'],
    sum: 'Mastering high-craft menswear/womenswear jacket architecture—floating canvas chests, hand pad-stitching, and crisp notched lapels.',
    sec1: 'Ever notice why an ordinary fused blazer turns bubbly and stiff after 6 dry-cleanings, while a true tailored jacket molds effortlessly like a second skin across decades? **Floating Hair-Canvas (`Hymos / Horsehair Chest Canvas`) & Pad-Stitching!** Instead of gluing stiff plastic interlining straight across the entire front panel, tailors **hand pad-stitch (`tiny angled diagonal blind stitches!`) gently OVER a curved finger** along the blazer’s **Roll Line**—physically bending wool and canvas naturally **INWARD toward the chest** so lapels curl gracefully soft WITHOUT ever popping open flat! Pair cleanly with tapered **Notched Collar (`Upper Collar + Under-Collar joined cleanly at crisp 1.5 cm step notch`)**!',
    tblHeaders: ['Blazer Structure', 'Cheap Mass-Market Method', 'Master Tailoring Engineering'],
    tblRows: [
      ['Front Chest Body', 'Full glued fusible interlining (bubbles over time!)', 'Floating breathable horsehair chest canvas molding smoothly!'],
      ['Lapel Roll Line', 'Crushed flat hard by scorching steam press', 'Curved hand Pad-Stitching holding graceful 3D lapel roll naturally!'],
      ['Under-Collar Craft', 'Thin polyester printed self-fabric', 'Bias-cut Melton wool/felt under-collar hugging shirt collars cleanly!']
    ],
    sec2: '**Hold the lapel curled gently OVER your curved left fingers while pad-stitching!** That subtle bend permanently builds natural 3D roll curve straight into the lapel forever!',
    takeaways: [
      'Floating horsehair canvas and curved hand pad-stitching give tailored blazers smooth breathable durability and effortless 3D lapel roll.',
      'Bias-cut under-collars contour smoothly around neck curves without puckering against shirt collars.'
    ],
    qs: [
      { q: 'Why do bespoke Savile-style blazer tailors hold the lapel gently curled over their fingers while sewing rows of small diagonal "Pad-Stitches" into the hair-canvas?', opts: ['Hides finger rings', 'Builds slightly tighter thread tension on the underside so the finished wool lapel curls gracefully back toward the chest naturally without popping flat', 'Attaches metal buttons', 'Shortens sleeve length'], ans: 1, exp: 'Controlled geometric curvature differential permanently locks graceful three-dimensional lapel roll.' },
      { q: 'What long-term failure makes cheap fully-glued fusible blazer fronts lose shape faster after rain or steam pressing compared to stitched floating horsehair canvas?', opts: ['Wool shrinks 50%', 'Heat and moisture gradually break cheap plastic glue dots apart causing unsightly permanent bubbling ("delamination") across chest panels', 'Buttons fade black', 'Thread dissolves'], ans: 1, exp: 'Unbound mechanical canvas layers withstand moisture cycles smoothly without adhesive blistering.' }
    ]
  },
  {
    w: 3,
    title: 'Zero-Waste Pattern Engineering & Upcycling Ankara Offcuts Profitably',
    subs: ['Designing Interlocking Full-Bolt Patterns Leaving Zero Trash Scraps', 'Upcycling Leftover Tailor Offcuts Into Patchwork Bombers & Bags', 'Circular Nigerian Fashion Sustainability Economics'],
    sum: 'Turning costly cutting-room Ankara triangles creatively into high-margin patchwork outerwear, quilted bags, and zero-waste tunics.',
    sec1: 'Every Nigerian tailoring workshop sweeps bags full of gorgeous colorful **Ankara offcuts** straight into trash weekly—throwing away **15%–20% of paid textile equity!** Fight waste smartly two ways: **(1) Zero-Waste Pattern Engineering** designs interlocking squares, gussets, and bias pockets fitting every square centimeter of `45"` width cleanly (`zero floor scraps!`); **(2) High-Value Upcycling** joins bright offcut triangles via crisp quilted stitching into **statement Patchwork Bomber Jackets, padded Laptop Sleeves, stylish Headwraps, and Bow-Ties!** Young Nigerian ethical luxury labels charge PREMIUM prices globally for soulful one-of-a-kind patchwork couture!',
    tblHeaders: ['Workshop Scrap Stream', 'Wasteful Disposal', 'Profitable Circular Product'],
    tblRows: [
      ['Medium Rectangular Offcuts', 'Swept into rubbish sacks / burned outside', 'Quilted Patchwork Bomber Jackets, Tote Bags & Cosmetic Pouches!'],
      ['Long Thin Selvedge Strips', 'Tied around broken fences', 'Braided Statement Belts, Piping Trim & Colorful Scrunchies!'],
      ['Tiny Shredded Cotton Scraps', 'Dumped onto gutters', 'Clean crisp Stuffing inside DIY Tailor’s Hams, Pincushions & Floor Poufs!']
    ],
    sec2: '**Stuff every tiny fingernail-sized cotton scrap** cleanly inside firm canvas sacks to sew workshop **Tailor’s Hams, Seam Rolls, and Pincushions**—zero waste leaves your door!',
    takeaways: [
      'Zero-waste pattern layouts arrange interlocking garment panels across full cloth width to eliminate unutilized offcuts.',
      'Upcycling colourful leftover Ankara strips into quilted patchwork garments, accessories, and pressing stuffing turns scrap losses into extra revenue.'
    ],
    qs: [
      { q: 'How can a Nigerian garment studio convert the ~15% colourful leftover Ankara offcuts normally swept off cutting tables into high-margin new profit streams?', opts: ['Burn scraps behind shop cleanly', 'Construct curated quilted Patchwork Jackets, Laptop Bags, Accessories, and stuff tiny shred scraps into Tailor’s Hams', 'Flush scraps inside pipes', 'Glue scraps onto scissors'], ans: 1, exp: 'Structured upcycling monetizes paid textile equity while advancing sustainable circular manufacturing.' },
      { q: 'What distinguishes true "Zero-Waste Pattern Cutting" from traditional garment drafting?', opts: ['Skips measuring clients completely', 'Shapes pattern pieces like interlocking puzzle tiles across the entire bolt width so collars, gussets, and pockets consume leftover gaps leaving virtually zero trash', 'Uses no needles', 'Only sews bags'], ans: 1, exp: 'Unified geometric puzzle nesting utilizes 100% of raw textile surface area productively.' }
    ]
  },
  {
    w: 4,
    title: 'Quality Control Engineering: AQL Defect Audits & Stitch Inspection',
    subs: ['Major vs Minor vs Critical Defects (Broken Needle Inside Garment!!)', 'Running 12-Point Final Quality Inspection Before Client Shipping', 'Pull-Testing Buttons & Checking Seam Slippage'],
    sum: 'Implementing industrial Quality Assurance (AQL) defect sorting preventing embarrassing flaws—and fatal hidden needles—reaching buyers.',
    sec1: 'Exporting Nigerian fashion globally to London, Johannesburg, or New York requires strict **Quality Control (`QC`)**! Factories classify faults strictly: **(1) CRITICAL DEFECT (`Zero Tolerance — Immediate Rejection!`):** A broken needle tip left hidden inside baby/adult clothing, sharp pin, mold! **(2) MAJOR DEFECT (`Unsaleable Retail Fault`):** Open burst seam, crooked zip wave, obvious dye-shade mismatch, oil stain! **(3) MINOR DEFECT:** Tiny stray untrimmed thread tail (`quickly snipped clean!`). Always run a **Broken-Needle Return Policy** (`no tailor gets a fresh needle until turning in EVERY snapped fragment of the broken needle!`)!',
    tblHeaders: ['QC Defect Severity', 'Concrete Garment Example', 'Action Required'],
    tblRows: [
      ['CRITICAL (Zero Allowed)', 'Snapped needle fragment hidden inside padded jacket or kids’ dress', 'Halt line immediately; run metal-sweep detector until all metal pieces accounted!'],
      ['MAJOR (Customer Return)', 'Puckered uneven zip, mismatched pocket height, skipped overlock stitch', 'Send back cleanly for rework BEFORE boxing!'],
      ['MINOR (Quick Polish)', '2 cm dangling bobbin thread tail or faint chalk line', 'Snip cleanly & steam away right at final QC bench!']
    ],
    sec2: '**GOLDEN FACTORY RULE:** Enforce a strict **"Broken-Needle Exchange Log"**—if a machine needle snaps into three pieces, find ALL THREE shards taped onto a log sheet before issuing a fresh needle!',
    takeaways: [
      'Accounting for every snapped needle fragment protects customers from zero-tolerance Critical Defects.',
      'Systematic QC tables distinguish Critical safety hazards and Major structural rework faults from minor thread cleanups prior to packing.'
    ],
    qs: [
      { q: 'Under international apparel Quality Control (AQL) standards, why do professional workshops require tailors to tape ALL recovered pieces of a snapped sewing needle onto a log sheet before receiving a new one?', opts: ['Collects museum trophies', 'Prevents razor-sharp invisible broken needle tips remaining concealed inside finished garments—a zero-tolerance Critical Safety Defect', 'Saves scrap iron', 'Measures machine speed'], ans: 1, exp: 'Full fragment accounting guarantees zero hidden metallic puncture hazards reach consumers.' },
      { q: 'Which issue discovered at the final QC inspection table constitutes a "Major Structural Defect" requiring full seam rework rather than a simple Minor snip?', opts: ['One tiny 1 cm dangling thread tail', 'Crooked misaligned collar points, skipped open overlock stitches down a leg, or glaring dye-shade mismatch between sleeves', 'Tiny chalk dot easily brushed off', 'Folded tissue crease'], ans: 1, exp: 'Structural construction errors compromise garment wearability and retail value unless properly corrected.' }
    ]
  },
  {
    w: 5,
    title: 'Niche Specialization: Bridal Couture vs Corporate Uniforms vs Athleisure',
    subs: ['Comparing Seasonal High-Ticket Bridal Cash Flow vs Steady Uniform Contracts', 'Understanding Stretch Recovery & Flatlock Needs in Athleisure', 'Positioning Brand Authority Around One Signature Craft'],
    sum: 'Choosing a sustainable high-margin apparel niche—matching machinery, cash cycles, and brand voice cleanly.',
    sec1: 'Trying to sew weddings, gym leggings, dog coats, AND corporate overalls all on one machine dilutes mastery! Compare three booming Nigerian niches: **(1) School & Corporate Uniforms:** Steady predictable year-round **bulk volume** (`500+ identical shirts!`) requiring high-speed industrial straight/overlock/buttonhole machines and tight size grading! **(2) Bridal & Ceremony Couture:** High emotional margin per gown (`₦150k–₦1M+`) requiring deep patience, **Moulage, Corsetry & Hand-Beading**! **(3) Afro-Athleisure & Activewear:** High growth urban youth fitness wear demanding **4-Way Spandex/Lycra**, ballpoint needles, and elastic **Flatlock / Coverstitch** hems!',
    tblHeaders: ['Fashion Niche', 'Primary Machinery Edge', 'Revenue Rhythm'],
    tblRows: [
      ['School / Bank Uniforms', 'High-speed Lockstitch, Auto-Buttonholer & Serger', 'Predictable bulk term contracts smoothly scaling team shifts'],
      ['Bridal / Aso-Ebi Couture', 'Beading foot, Dress Stand, Delicate Iron & Handwork', 'High margin per piece; weekend wedding peaks & repeat family referrals'],
      ['Activewear / Athleisure', '4-Thread Serger + Coverstitch / Flatlock stretchy hems', 'Booming direct-to-consumer e-commerce & gym apparel drops!']
    ],
    sec2: 'You can offer occasional extras early—yet **anchoring your brand around ONE crystal-clear specialty** makes marketing effortless and multiplies profit margins!',
    takeaways: [
      'Aligning equipment investments and skills closely with a distinct apparel niche accelerates craft mastery and profitability.',
      'Uniform contracts provide predictable bulk volume, whereas bridal couture yields high per-unit craftsmanship margins.'
    ],
    qs: [
      { q: 'If a Nigerian garment entrepreneur wants steady predictable high-volume bulk orders using standard lockstitch, overlock, and industrial buttonhole machines rather than seasonal weekend rushes, which niche fits best?', opts: ['One-off crystal beaded wedding trains', 'Institutional school, hospital, and corporate uniform supply contracts', 'Hand-draped silk evening capes', 'Custom gymnastics spandex'], ans: 1, exp: 'Institutional uniform procurement provides repeatable multi-unit production schedules.' },
      { q: 'Which specialized stitch/machine characteristic becomes essential when expanding a casual line into performance Lycra/Spandex gym Athleisure leggings?', opts: ['Heavy non-stretch horsehair canvas', 'High-stretch recovery seams using sergers, ballpoint needles, and elastic Coverstitch/Flatlock hems that won’t snap during squats', 'Thick steel collar stays', 'Paper interfacing'], ans: 1, exp: 'Stretch-capable stitch loops elongate smoothly with four-way elastomeric fibres without thread breakage.' }
    ]
  },
  {
    w: 6,
    title: 'Fashion E-Commerce, Size-Chart Honesty & Export Readiness',
    subs: ['Publishing Exact Flat-Garment & Body Size Guides for Online Shoppers', 'Packing Safe Export-Ready DHL/FedEx Bundles With Care Tags', 'Minimizing Costly Online Sizing Returns Across Nigeria & Diaspora'],
    sum: 'Reducing online clothing returns by pairing truthful Nigerian size guides, honest model stats, and export-compliant labeling.',
    sec1: 'Nigerian designers sell briskly across Lagos, Abuja, London, and Atlanta on Instagram & websites—yet **unclear sizing kills online profits via expensive returns!** Always publish **TWO clear guides** cleanly beside every online dress listing: **(1) Exact Nigerian/UK Bust-Waist-Hip Body Chart in BOTH cm & inches** + **(2) Model Stats ("Model is 5’8", Bust 34", wearing Size UK 10")**! And for **International Export (`AGOA / UK DCTS`)**, never ship blank clothes—confirm **100% Fiber Label, Country of Origin ("Made in Nigeria"), Wash Care Symbols, and Safe Metal-Free QC Packaging**!',
    tblHeaders: ['Online / Export Requirement', 'Protects Against', 'Customer Trust Boost'],
    tblRows: [
      ['Exact cm/inch Size + Model Height', 'Customers guessing wrong M vs L -> expensive return shipping!', 'Confident 1-click checkout from diaspora buyers!'],
      ['"Made in Nigeria" + Fiber % Tag', 'Customs delays & international export fines!', 'Authentic pride in verified Nigerian luxury craftsmanship!'],
      ['Waterproof + Breathable Inner Pack', 'Rain-soaked courier boxes staining silk/Adire in transit!', 'Crisp unboxing turning clients into vocal Instagram brand advocates!']
    ],
    sec2: 'State **"Fabric Stretch: None / Low / High"** right next to every online product description—an honest two-word note saves dozens of angry tight-zipper returns!',
    takeaways: [
      'Providing exact cm/inch body charts, model sizing stats, and fabric stretch notes dramatically slashes e-commerce returns.',
      'Export shipments require accurate fibre-composition labels, care symbols, and "Made in Nigeria" origin tags.'
    ],
    qs: [
      { q: 'What simple product-page detail dramatically lowers online clothing returns when selling fitted Ankara garments to diaspora customers shopping remotely?', opts: ['Using blurry dark filters', 'Posting clear cm/inch Bust-Waist-Hip sizing charts alongside model measurements and explicit "Fabric Stretch: None/High" notes', 'Removing all zippers', 'Quoting sizes only as "One Size"'], ans: 1, exp: 'Explicit dimensional data and stretch clarity empower accurate remote fit selection.' },
      { q: 'Before shipping a box of Nigerian ready-to-wear shirts to overseas boutiques, which mandatory interior label element prevents customs holds?', opts: ['Personal tailor phone number only', 'Accurate Fibre Composition percentages, Care Symbols, and Country of Origin ("Made in Nigeria")', 'Discount coupon stickers', 'Chalk price marks'], ans: 1, exp: 'International textile import regulations mandate transparent material composition and origin labeling.' }
    ]
  },
  {
    w: 7,
    title: 'Managing Workshop Teams, Fair Apprenticeships & Safe Ergonomics',
    subs: ['Preventing Back Strain & Repetitive Wrist Fatigue at Machines', 'Structuring Clean Daily Task Flow Between Cutters, Sewers & Pressers', 'Mentoring Ethical Apprentices Fairly Without Exploitation'],
    sum: 'Leading productive calm workshops built around ergonomic chairs, specialized workflow stations, and dignified mentorship.',
    sec1: 'Great creative founders collapse quickly when workshops operate in chaos! Set up **Ergonomic Healthy Stations**: adjust sewing chair heights so elbows bend cleanly at **90° level with the sewing table** (`stops chronic neck/shoulder burning!`), position bright **LED magnetic goose-neck machine lamps** straight onto needle plates so eyes never squint, and clear tangled floor cords cleanly! Organize clear fair roles (`Lead Cutter -> Assembly Tailors -> Serger/Finish -> Steam QC`) and mentor junior apprentices with **scheduled practical milestones** instead of endless meaningless sweeping!',
    tblHeaders: ['Workshop Health / Org Practice', 'Daily Benefit', 'Risk If Ignored'],
    tblRows: [
      ['90° Elbow Chair + Magnetic LED', 'Zero squinting & chronic neck pain across 8-hr studio days', 'Blurred eyestrain & crooked seam lines after 3 pm!'],
      ['Dedicated Finishing & Iron Station', 'Stops unfinished hems piling unpressed on dusty floors', 'Clean rhythm separating assembly speed from crisp final polish!'],
      ['Structured Apprentice Milestones', 'Turns trainees into proud loyal skilled tailors inside 6–12 mos', 'High staff turnover & frustrated sloppy work!']
    ],
    sec2: 'Clip a **₦6,000 magnetic gooseneck LED lamp** directly onto every dark cast-iron Juki machine head—eye comfort and seam accuracy skyrocket instantaneously!',
    takeaways: [
      'Ergonomic 90° chair alignment and focused LED needle lighting cut eyestrain and boost daily stitching precision.',
      'Clear workflow stations and milestone-based mentorship develop loyal, high-performing Nigerian tailoring teams.'
    ],
    qs: [
      { q: 'When adjusting a sewing machine operator’s chair height for healthy 8-hour workshop productivity, what ergonomic angle minimizes shoulder and wrist strain?', opts: ['Hunched tightly chin-on-table', 'Forearms level roughly parallel to the sewing bed with relaxed elbows near 90° and flat planted feet', 'Standing crooked on tiptoes', 'Chair 30 cm below table'], ans: 1, exp: 'Neutral forearm alignment reduces repetitive shoulder elevation and carpal wrist stress.' },
      { q: 'Why does separating dedicated "Assembly Sewing" from "Final Pressing & QC Finishing" stations increase total workshop garment output?', opts: ['Wastes space', 'Maintains rhythmic specialization so finished garments flow straight to clean steam tables instead of sitting crushed on sewing tables', 'Needs fewer lights', 'Eliminates patterns'], ans: 1, exp: 'Dedicated station handoffs streamline movement and preserve crisp post-press quality.' }
    ]
  },
  {
    w: 8,
    title: 'WAEC / NECO Fashion & Garment Making Theory & Pattern Review I',
    subs: ['Reviewing Garment Construction Terms: Ease, Stay-Stitch, Understitch, Grade', 'Revising Drafting Steps for Skirts, Bodices, Collars & Sleeves', 'Checking Textile Fiber & Laundry Symbols Recall'],
    sum: 'Comprehensive WAEC/NECO theory revision locking down exact tailoring vocabulary, seam choices, and pattern geometry.',
    sec1: 'Exam examiners love crisp exact tailoring terminology! Contrast classic tricky exam pairs calmly: **Understitching** (`locks facings inward 2 mm beside seam`) vs **Stay-Stitching** (`stabilizes curved cut edges against bias stretch before sewing`) vs **Topstitching** (`visible decorative/strengthening row on Right Side`)! Contrast **Grading Seam Allowances** (`staggered trimming inside enclosed collars to eliminate ridge bulk`) vs **Pattern Grading** (`scaling base blocks mathematically across sizes S–XL`)! Review **French Seams** (`sheer chiffon`), **Flat-Felled Seams** (`rugged jeans`), and **Burn Tests** (`cotton=paper/ash; silk=hair/crushable; poly=melts/hard plastic bead`)!',
    tblHeaders: ['Frequently Confused Exam Pair', 'Term A Meaning', 'Term B Meaning'],
    tblRows: [
      ['Stay-Stitch vs Understitch', 'Stabilizes single curved cut edge pre-assembly', 'Anchors seam allowance invisibly onto inner facing post-assembly'],
      ['Grading Seams vs Pattern Grading', 'Trimming enclosed layers unevenly to cut bulk', 'Scaling verified base blocks across S/M/L/XL size charts'],
      ['Plain Seam vs French Seam', 'Single RST pass -> finish raw edges separately', 'Double pass enclosing raw sheer fabric threads completely inside']
    ],
    sec2: 'Draw clean little **arrowed seam cross-section sketches** beside WAEC/NECO construction answers—clarity wins full method marks fast!',
    takeaways: [
      'Distinguish clearly between stay-stitching, understitching, topstitching, seam grading, and multi-size pattern grading.',
      'Pair concise tailoring definitions with clean seam and pattern annotations to score full theory marks.'
    ],
    qs: [
      { q: 'In WAEC/NECO Garment Making examinations, which term specifically describes stitching a single layer of fabric ~8 mm inside an open curved neckline immediately after cutting to stop bias stretching?', opts: ['Understitching', 'Stay-stitching', 'Basting', 'Grading'], ans: 1, exp: 'Stay-stitching locks single curved edges prior to handling and assembly.' },
      { q: 'What clear difference distinguishes "Grading a Seam" from "Pattern Grading"?', opts: ['Both mean drawing straight lines', 'Seam grading trims enclosed fabric allowances to staggered widths to reduce bulk, whereas Pattern grading scales master patterns smoothly across sizes S/M/L/XL', 'Neither touches scissors', 'Seam grading uses calculators only'], ans: 1, exp: 'Shared word "grading" denotes stepped thickness reduction versus stepped size progression.' }
    ]
  },
  {
    w: 9,
    title: 'WAEC / NECO Fashion & Garment Making Practical Revision II',
    subs: ['Timed Pattern Layout, Notching, Cutting & Batch Assembly Simulation', 'Verifying Bias Piping, Buttonholes & Zip Perfection Under Exam Clocks', 'Final Presentation & Zero-Defect Self-Audit'],
    sum: 'Full timed mock practical sharpening exam calm across layout cutting, seam symmetry, closures, and steam finishing.',
    sec1: 'Approach external practical tests like a calm master! Before touching cloth: **(1) Inspect grainline arrow (`parallel to selvedge`)**, **(2) Transfer EVERY dart dot, center notch & fold symbol** cleanly (`never guess!` ), **(3) Sew darts & stay-stitches FIRST**, **(4) Batch-press every seam BEFORE crossing**, and **(5) Protect final 15 minutes** strictly for neat hand-finishing, clipping dangling threads, steam pressing, and counting EVERY straight pin out cleanly! Judges inspect inside-out alignment, even seam widths, crisp corners, and zero scorched shininess!',
    tblHeaders: ['Mock Practical Check', 'Zero-Mistake Standard', 'Exam Point Killer'],
    tblRows: [
      ['Grainline Layout', 'All lengthwise arrows measure identical distance to selvedge!', 'Tilted off-grain panels twisting ugly after pressing!'],
      ['Dart & Seam Finish', 'Smooth point run-off; consistent 1.5 cm seam lines; backtacked', 'Sharp puckered dart dimples or split seam ends!'],
      ['Clean Finishing', 'Basting threads fully removed; crisp corners; zero pins left', 'Dangling loose cotton tails or melted scorched synthetic shine!']
    ],
    sec2: 'Double-measure BOTH top and bottom ends of pattern grainline arrows straight to the woven **Selvedge edge** with a tape measure (`e.g., 14.2 cm top AND 14.2 cm bottom`)—zero eye-guessing!',
    takeaways: [
      'Measuring both ends of pattern grainline arrows equally to the selvedge guarantees distortion-free garment hanging.',
      'Consistent seam allowances, completely removed temporary basting, and spotless pressing maximize practical scoring.'
    ],
    qs: [
      { q: 'How does a candidate mathematically guarantee a dress front pattern lies dead-straight on true lengthwise grain before pinning down to cut?', opts: ['Hold paper up toward ceiling lamp', 'Measure perpendicularly from BOTH top and bottom ends of the pattern grainline arrow straight to the fabric selvedge confirming identical distances', 'Align against ragged tear edge', 'Pin center only'], ans: 1, exp: 'Equal dual-point selvedge distance enforces exact geometric parallelism cleanly.' },
      { q: 'Why should temporary contrasting-colour basting threads ALWAYS be gently snipped and pulled completely out before final pressing and grading?', opts: ['Reduces thread bill', 'Hot irons stamp permanent crease dents under basting threads into delicate cloth and exposed basting loses finishing marks', 'Makes cloth stretch wider', 'Hides zippers'], ans: 1, exp: 'Extracting temporary tacking prior to final high-steam setting leaves flawless unmarred fabric faces.' }
    ]
  },
  {
    w: 10,
    title: 'Capstone Collection Construction: Bespoke Nigerian Statement Piece',
    subs: ['Constructing Final Flagship Garment (Blazer, Couture Gown or Agbada)', 'Coordinating Matching Accessories (Headwrap, Belt or Pocket Square)', 'Completing Tech Pack, BOM & True Unit Cost Sheet'],
    sum: 'Assembling your culminating SS 3 flagship showcase garment pairing elite tailoring craft with transparent business documentation.',
    sec1: 'Bring six years of craftsmanship alive in ONE unforgettable **SS 3 Capstone Showcase Piece**! Whether you build a **Floating-Canvas Ankara Tailored Blazer**, a **Moulage-Draped Aso-Oke/Silk Gown**, or a **Precision-Embroidered Senator/Agbada Ensemble**, accompany the physical garment cleanly with: **(1) Swatched Inspiration & Technical Flat Storyboard**, **(2) Full Production Tech Pack & Size Chart**, and **(3) Honest Itemized BOM + Retail Cost Sheet**! Let every curved lapel, concealed seam, and hand-finished hem speak silently for your discipline!',
    tblHeaders: ['Capstone Portfolio Element', 'Required Evidence', 'Quality Standard'],
    tblRows: [
      ['Physical Showcase Garment', 'Custom fitted blazer, couture gown, or heritage ensemble', 'Spotless inside-out seams, balanced drape, crisp clapper finish'],
      ['Technical Design Binder', 'Croquis + Technical Flat + Real Swatches + Paper Slopers', 'Shows mathematical drafting & cohesive aesthetic narrative cleanly'],
      ['Commercial Viability Sheet', 'Full BOM (+8% waste) + Direct Labour + Overhead + Retail Price', 'Demonstrates readiness for real Nigerian boutique enterprise!']
    ],
    sec2: 'Steam cleanly one final time 12 hours before presentation, stuff tissue lightly inside structured blazer shoulders on sturdy **wide contoured wooden hangers**, and cover neatly!',
    takeaways: [
      'A complete SS 3 fashion capstone unites physical bespoke craftsmanship with technical blueprints and commercial costing math.',
      'Wide contoured hangers and light tissue support preserve crisp shoulder and sleeve form prior to runway presentation.'
    ],
    qs: [
      { q: 'Why do tailored couture collections display finished blazers and structured gowns on wide contoured wooden hangers with shoulder support rather than thin wire dry-cleaner hangers?', opts: ['Wire changes dye colour', 'Thin sharp wire bends crease permanent ugly dents straight into padded curved blazer shoulders', 'Wood increases garment size', 'Wire melts beads'], ans: 1, exp: 'Wide anatomical hanger contours support shoulder padding uniformly without gravity dimpling.' },
      { q: 'What three deliverables make an SS 3 Fashion Capstone portfolio truly industry-ready beyond sewing a single garment cleanly?', opts: ['Only an empty price tag', 'Cohesive Swatched Storyboard + Accurate Technical Flat/Tech Pack + Complete Unit-Costing BOM accounting for cut waste and overhead', 'Used scrap pins only', 'Blank paper roll'], ans: 1, exp: 'Combining physical craft with technical documentation and commercial finance reflects real fashion leadership.' }
    ]
  },
  {
    w: 11,
    title: 'Runway Lookbook, External Critique & Studio Asset Handover',
    subs: ['Presenting Fit, Inspiration & Cost Logic Before External Panel', 'Capturing Crisp High-Contrast Lookbook Photos', 'Servicing Workshop Machines & Restocking Pattern Hooks'],
    sum: 'Defending capstone collections confidently before industry judges while leaving school studios clean, oiled, and ready for juniors.',
    sec1: 'Present your capstone boldly! Walk judges calmly through **3 concise pillars in 3 minutes**: **(1) Creative Story & Textile Heritage (`why Adire/Ankara/Aso-Oke`)**, **(2) Technical Highlight (`pad-stitched lapel / hidden welt / bias balance / zero-waste panel`)**, and **(3) Honest Unit Costing & Market Niche (`₦ wholesale vs ₦ retail`)**! Right after showcase applause settles, honor stewardship cleanly: **brush lint completely out of feed-dog races, drop clean clear sewing oil gently onto hook tracks, loosen presser-foot springs lightly, and park needles neatly inside cloth scraps!**',
    tblHeaders: ['Showcase & Closeout Duty', 'Pro Execution', 'Why Valuable'],
    tblRows: [
      ['3-Min Designer Pitch', 'Story -> Construction Engineering -> Pricing -> Target Client', 'Demonstrates true founder command blending art and economics'],
      ['Machine Holiday Prep', 'Brush fuzz out of bobbin race + oil + slip scrap under lowered foot', 'Prevents bare steel presser foot teeth scratching bare feed dogs!'],
      ['Pattern Archive', 'Hang labelled cardboard blocks cleanly by size on wall hooks', 'Builds lasting reference heritage for upcoming SS 1–SS 2 juniors!']
    ],
    sec2: 'Always lower the presser foot gently onto a **folded scrap of soft cotton** before covering machines for break—prevents bare metal teeth biting bare metal feed dogs AND absorbs spare oil drops!',
    takeaways: [
      'Concise designer pitches unite textile storytelling, construction mastery, and realistic unit economics.',
      'De-linting bobbin cases, oiling hook races, and resting lowered presser feet over soft cloth scraps protects school machines over breaks.'
    ],
    qs: [
      { q: 'Before covering an industrial or domestic sewing machine for long term-break storage, why do careful technicians park the lowered presser foot resting gently on a folded scrap of soft cloth?', opts: ['Keeps foot warmed up', 'Prevents bare metal presser feet clashing directly onto sharp metal feed-dog teeth while absorbing stray residual oil drops', 'Sharpens needle eye', 'Tightens belt tension'], ans: 1, exp: 'Sacrificial fabric cushions metallic contact surfaces and prevents residual oil staining future projects.' },
      { q: 'During an external SS 3 Fashion jury defence, what structured 3-minute pitch demonstrates true industry leadership rather than amateur hobby sewing?', opts: ['Apologizing for stitch mistakes repeatedly', 'Explaining textile heritage choices, highlighting structural engineering techniques cleanly, and defending transparent BOM unit pricing for a clear target niche', 'Hiding inside seams fast', 'Refusing to name fabric fibre'], ans: 1, exp: 'Integrating aesthetic vision, engineering precision, and viable unit economics defines professional designers.' }
    ]
  },
  {
    w: 12,
    title: 'SS 3 Fashion Valediction: Ethical Nigerian Fashion Leaders',
    subs: ['Tracing 6-Year Craft Journey From Hand Basting to Couture Collections', 'Champions of Zero-Waste, Artisan Respect & Punctual Delivery', 'Stepping Into Nigerian Fashion Houses, Universities & Global Brands'],
    sum: 'Graduating SS 3 Fashion Design equipped to launch ethical Lagos-to-London apparel labels or pursue textile & design degrees.',
    sec1: 'Look back warmly across **6 transformative years**: from holding needles safely in JSS 1 pouches, drafting JSS 2 skirts and JSS 3 collars/trousers, through SS 1 industrial sergers & grading, SS 2 corsetry & grand Agbada, right up to **SS 3 3D Moulage, Pad-Stitched Blazers & Zero-Waste Collections**! As Africa’s fashion powerhouse grows onto global runways, carry three unshakeable values everywhere you go: **uncompromising inside-out craftsmanship, deep respect for indigenous Nigerian weavers, and 100% punctual integrity on every promise!**',
    tblHeaders: ['6-Year Mastery Milestone', 'Skill Foundation', 'Lifelong Brand Pillar'],
    tblRows: [
      ['Technical Craft Mastery', 'From plain grainlines to 3D moulage, grading & canvas blazers', 'Quality shines equally spotless inside-out as outside!'],
      ['Heritage & Sustainability', 'Adire/Akwete/Aso-Oke ethics + zero-waste upcycling', 'Honor artisan roots while inventing forward-thinking cuts!'],
      ['Marketplace Trust', 'Accurate BOM costing, tech packs & punctual delivery', 'Deliver early, measure honestly, and keep standards unshakeable!']
    ],
    sec2: 'Whether launching an e-commerce Afro-urban brand, leading bespoke bridal couture, or studying Textile Engineering at university, your **tape measure, sharp eye, and honesty** open doors globally!',
    takeaways: [
      'Complete JSS 1–SS 3 progression masters manual craft, pattern geometry, industrial machinery, digital CAD, and apparel economics.',
      'Inside-out construction quality, indigenous artisan respect, and dependable punctual delivery anchor enduring fashion brands.'
    ],
    qs: [
      { q: 'Which timeless trilogy of professional standards empowers SS 3 Fashion graduates to thrive competitively in both local Nigerian studios and international apparel markets?', opts: ['Cutting corners quietly, copying trends blindly, and delaying Friday weddings', 'Uncompromising inside-out construction quality, authentic Nigerian textile/sustainability respect, and transparent punctual business discipline', 'Only sewing unlined aprons', 'Ignoring Tech Packs and BOM costs'], ans: 1, exp: 'Technical rigor, cultural authenticity, and operational trustworthiness sustain world-class fashion enterprises.' },
      { q: 'Across the full 6-year NERDC Fashion Design curriculum, how does foundational JSS 1 fabric-grain and seam-allowance precision remain directly decisive inside advanced SS 3 bespoke blazer tailoring?', opts: ['Needles replace patterns completely', 'Complex pad-stitched lapels, bias under-collars, and floating canvases only hang smoothly without twisting when exact grainlines and graded seam allowances are respected continuously', 'Blazers omit grainlines', 'Serge knives flatten lapels'], ans: 1, exp: 'Advanced couture engineering rests continuously upon disciplined grain alignment and structural tolerance.' }
    ]
  }
];

export const TRADE_FASHION_SS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('fashion', 'Fashion Design and Garment Making', 'SS 1', '2nd Term', SS1_T2),
  ...buildTermTopics('fashion', 'Fashion Design and Garment Making', 'SS 2', '2nd Term', SS2_T2),
  ...buildTermTopics('fashion', 'Fashion Design and Garment Making', 'SS 3', '2nd Term', SS3_T2)
];
