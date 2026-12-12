import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const JSS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Digital Devices, Binary Representation & Safe Computing',
    subs: ['Smartphones, Tablets, Laptops & IoT Devices', 'Binary Digits (Bits & Bytes) for Text & Pictures', 'File Organization & Passphrases', 'Ergonomics & Screen-Time Balance'],
    sum: '2025 NERDC Digital Technologies introduction to modern hardware ecosystems, binary encoding, file folders, and safe passwords.',
    sec1: 'Modern **Digital Technologies** power smartphones, bank POS terminals, school tablets, and smart sensors across Nigeria. Inside every microchip, billions of tiny switches represent **0 (OFF)** and **1 (ON)** (**Binary**): **1 Byte = 8 Bits**, enough to encode one typed character like `A` (`01000001`).',
    tblHeaders: ['Unit', 'Exact Size', 'Typical Classroom Example'],
    tblRows: [
      ['Bit (b)', 'Single binary state (0 or 1)', 'One switch flag (True / False)'],
      ['Byte (B)', '8 Bits', 'One typed letter like "N"'],
      ['Megabyte (MB) -> GB', '1,024 KB -> 1,024 MB', '2–4 MB photo -> 32 GB tablet storage']
    ],
    sec2: 'Protect every account with a **12+ character passphrase** (`Mango!River72#Kano`) and **NEVER share banking/login OTP codes** over phone calls or WhatsApp!',
    diagram: 'digital-tech-logic-flow',
    takeaways: [
      '1 Byte equals 8 Bits and encodes a single standard text character.',
      'Never share One-Time Passwords (OTPs) or PINs with callers claiming to be bank staff.'
    ],
    qs: [
      { q: 'How many individual binary bits make up 1 Byte of computer memory?', opts: ['2 bits', '4 bits', '8 bits', '16 bits'], ans: 2, exp: 'Eight bits combine to form 1 Byte (256 possible values).' },
      { q: 'Why are POS terminals and smart electricity meters classified as digital technologies?', opts: ['They burn wood', 'They use microprocessors processing binary data (0s and 1s) electronically', 'They run without circuits', 'They hold zero memory'], ans: 1, exp: 'Embedded processors execute binary software instructions across digital hardware.' }
    ]
  },
  {
    w: 2,
    title: 'Inside Hardware: Input, Processing, Memory & Output',
    subs: ['Keyboard, Mic & Scanner Input', 'CPU (ALU + Control Unit)', 'RAM vs SSD/HDD Storage', 'Monitor, Printer & Speaker Output'],
    sum: 'Understanding the Input–Process–Output–Storage cycle inside laptops and smartphones.',
    sec1: 'Every computing device follows the **IPOS cycle**: **Input** captures data (touchscreen, keyboard, mic); the **CPU** executes arithmetic/logic steps inside **RAM** (fast temporary workspace); **SSD/Flash Storage** saves files permanently even when powered off; and **Output** displays results.',
    tblHeaders: ['Component', 'Persistence', 'Core Role'],
    tblRows: [
      ['CPU (Processor)', 'Active logic engine', 'Fetches, decodes & executes instructions'],
      ['RAM (Volatile Memory)', 'Erased when power turns off', 'Holds open apps & active documents fast'],
      ['SSD / Flash Drive', 'Non-volatile permanent storage', 'Keeps OS, photos & notes saved without power']
    ],
    sec2: 'Whenever your school laptop feels sluggish with 25 browser tabs open, **RAM** has filled up—closing unused tabs frees workspace immediately!',
    takeaways: [
      'RAM is fast volatile workspace cleared on shutdown, whereas SSD/Flash retains files permanently.',
      'The CPU processes input signals into useful output following the IPOS cycle.'
    ],
    qs: [
      { q: 'Which memory loses unsaved typed paragraphs immediately if NEPA/grid power trips while using a desktop without a UPS?', opts: ['Solid State Drive (SSD)', 'RAM (Random Access Memory)', 'USB Flash Stick', 'Printed Paper'], ans: 1, exp: 'RAM is volatile memory requiring continuous electrical power to retain contents.' },
      { q: 'Which device category converts human voice or keystrokes into digital signals for processing?', opts: ['Output unit', 'Input device (Microphone / Keyboard)', 'Power supply only', 'Paper tray'], ans: 1, exp: 'Input hardware captures external actions into binary computer data.' }
    ]
  },
  {
    w: 3,
    title: 'Operating Systems, Files, Folders & Naming Discipline',
    subs: ['Android, Windows, macOS & Linux Roles', 'Organizing Hierarchical Subject Folders', 'Common File Extensions (.pdf, .docx, .jpg, .csv)'],
    sum: 'Mastering desktop and mobile OS file trees, extensions, and tidy backup habits.',
    sec1: 'An **Operating System (OS)** (Android, iOS, Windows, Ubuntu Linux) acts as the school principal of your device—coordinating memory, screen touch, battery, and apps cleanly. Save work inside tidy folders (`Documents/JSS1/Maths/Week3_Assignment.pdf`) instead of dumping 200 unnamed `Untitled(1)` files in `Downloads`!',
    tblHeaders: ['Extension', 'File Type', 'Best Classroom Use'],
    tblRows: [
      ['.pdf', 'Portable Document Format', 'Final submitted assignments & printable notes'],
      ['.png / .jpg', 'Digital Raster Images', 'Diagrams (PNG crisp) & camera photos (JPG)'],
      ['.xlsx / .csv', 'Spreadsheet / Tabular Data', 'Class test scores & budget logs']
    ],
    sec2: 'Remember the **3-2-1 Backup Habit**: important school projects deserve a copy on your device AND a clean folder backup on cloud drive or flash stick!',
    takeaways: [
      'The Operating System manages hardware, memory allocation, and user file systems.',
      'Descriptive folder structures and file extensions make finding school assignments effortless.'
    ],
    qs: [
      { q: 'Which file format best preserves exact page fonts and layout when submitting a finished essay to a teacher across different devices?', opts: ['.raw audio', '.pdf (Portable Document Format)', '.exe program', '.tmp cache'], ans: 1, exp: 'PDF locks typography and layout consistently across phones and laptops.' },
      { q: 'What is the primary role of an Operating System like Android or Windows?', opts: ['Cooling bedrooms', 'Managing device hardware, memory, apps, and user interface seamlessly', 'Charging solar panels alone', 'Manufacturing keyboards'], ans: 1, exp: 'The OS bridges user apps and underlying CPU/memory/storage hardware.' }
    ]
  },
  {
    w: 4,
    title: 'Word Processing & Clean Document Formatting',
    subs: ['Headings Hierarchy & Margins', 'Inserting Clean Tables & Lists', 'Spellcheck, Citations & Exporting PDF'],
    sum: 'Producing clean, legible Nigerian school reports with proper heading styles, tables, and spellchecks.',
    sec1: 'Good formatting guides the reader’s eye! Use **Heading 1 / Heading 2 styles** rather than manually enlarging bold text everywhere, align columns inside neat **tables**, avoid mixing 5 screaming colours on one page, and run spellcheck before exporting to **PDF**.',
    tblHeaders: ['Shortcut / Feature', 'Keyboard Key (Windows)', 'Formatting Purpose'],
    tblRows: [
      ['Copy / Paste', 'Ctrl + C / Ctrl + V', 'Reuse text cleanly without retyping'],
      ['Undo Last Mistake', 'Ctrl + Z', 'Reverse accidental deletions instantly'],
      ['Find / Bold', 'Ctrl + F / Ctrl + B', 'Jump to words or highlight key terms']
    ],
    sec2: 'Practise formatting a 1-page *Young Farmers Club Report* using Heading 1, a 3-column budget table, and bulleted next steps.',
    takeaways: [
      'Semantic Heading styles make long essays readable and generate automatic tables of contents.',
      'Ctrl + Z reverses accidental edits immediately without losing work.'
    ],
    qs: [
      { q: 'If you accidentally delete an entire paragraph in a word processor, which shortcut restores it immediately?', opts: ['Ctrl + X', 'Ctrl + Z (Undo)', 'Ctrl + P', 'Alt + F4'], ans: 1, exp: 'Ctrl + Z undoes the latest edit safely.' },
      { q: 'Why should writers use built-in Heading styles instead of manually changing font sizes line by line?', opts: ['Adds bright colours', 'Ensures consistent hierarchy and enables automatic navigation outlines', 'Shrinks file size to zero', 'Deletes spelling errors automatically'], ans: 1, exp: 'Heading styles standardize layout and create structured document outlines.' }
    ]
  },
  {
    w: 5,
    title: 'Digital Wellness, Eye Care & Keyboarding Habits',
    subs: ['20-20-20 Eye Rule During Study', 'Proper Posture & Wrist Alignment', 'Home-Row Touch Typing Practice'],
    sum: 'Building lifelong ergonomic posture, eye comfort, and fast accurate home-row typing habits.',
    sec1: 'Long screen study without posture care strains necks and eyes! Sit upright with screen top near eye level, elbows near 90 degrees, rest wrists neutral, and follow the **20-20-20 Rule**: every **20 minutes**, look at an object **20 feet away** for **20 seconds** to relax eye focusing muscles.',
    tblHeaders: ['Ergonomic Habit', 'Healthy Standard', 'Prevents'],
    tblRows: [
      ['20-20-20 Eye Break', 'Look 20 ft away 20s every 20m', 'Dry eyes, headaches & blurred close focus'],
      ['Screen Distance', 'Arm’s length (~50–65 cm)', 'Neck stooping & glare fatigue'],
      ['Home Row Keys', 'ASDF (left) and JKL; (right)', 'Slow two-finger hunting & wrist twist']
    ],
    sec2: 'Notice the tiny raised bumps on **F** and **J** keys—they let your index fingers locate the home row without looking down!',
    takeaways: [
      'The 20-20-20 rule relieves digital eye strain during extended study sessions.',
      'Raised tactile bumps on F and J keys guide proper home-row touch typing.'
    ],
    qs: [
      { q: 'Under the 20-20-20 eye-health guideline, what should a student do every 20 minutes on a laptop?', opts: ['Raise brightness to 100%', 'Look away at something ~20 feet distant for 20 seconds', 'Sit 10 cm closer', 'Rub eyes with chalk'], ans: 1, exp: 'Looking across the room relaxes ciliary eye muscles cleanly.' },
      { q: 'Which two keyboard keys feature small raised tactile ridges to position touch-typing index fingers?', opts: ['Q and P', 'F and J', 'Z and M', 'Space and Shift'], ans: 1, exp: 'Left index rests on F and right index on J on standard QWERTY keyboards.' }
    ]
  },
  {
    w: 6,
    title: 'Internet Basics, Browsers, URLs & Safe Search',
    subs: ['Browser vs Search Engine Difference', 'Decoding HTTPS Padlock & .edu.ng/.gov.ng', 'Using Quotes & Keywords for Fast Research'],
    sum: 'Distinguishing web browsers from search engines and verifying safe trustworthy Nigerian and global websites.',
    sec1: 'A **Web Browser** (Chrome, Firefox, Safari) is the software window opening pages; a **Search Engine** (Google, Bing, DuckDuckGo) is a website index inside it! Check the address bar carefully: **`https://`** encrypts your connection, and official domains end cleanly (e.g. `education.gov.ng`, never `freeprizes-gov-ng-claim.xyz`).',
    tblHeaders: ['Concept', 'Plain Meaning', 'Example'],
    tblRows: [
      ['Web Browser', 'Software application viewing web pages', 'Chrome, Edge, Firefox'],
      ['URL Address', 'Exact web location of a page', 'https://studentcompanion.com.ng'],
      ['Search Operator "..."', 'Forces exact phrase match', '"NERDC 2025 Livestock Farming"']
    ],
    sec2: 'Never click pop-ups shouting *"CONGRATULATIONS! Your phone has 14 viruses—tap CLEAN NOW!"*—close the tab calmly; real antivirus scanners live in system settings, never flashing web ads.',
    takeaways: [
      'Browsers render web pages locally while search engines index public pages across the internet.',
      'Always verify HTTPS encryption and exact official domain endings before logging in.'
    ],
    qs: [
      { q: 'What is the functional difference between Google Chrome and Google Search?', opts: ['Identical hardware cables', 'Chrome is a web browser app; Google Search is an online search engine queried inside a browser', 'Chrome only prints ink', 'Search works without internet'], ans: 1, exp: 'Browsers display web documents; search engines index URLs by keywords.' },
      { q: 'Why does seeing "https://" before a school or bank address matter more than plain "http://"?', opts: ['Loads bright red fonts', 'HTTPS encrypts passwords and form traffic between browser and server', 'Doubles speaker loudness', 'Deletes bookmarks'], ans: 1, exp: 'TLS encryption blocks eavesdroppers on public Wi-Fi from reading sent data.' }
    ]
  },
  {
    w: 7,
    title: 'Email Etiquette, Cloud Drive Sharing & Attachment Safety',
    subs: ['Clear Subject Lines & Polite Salutations', 'To vs CC vs BCC Privacy Rule', 'View vs Edit Permissions on Cloud Docs'],
    sum: 'Writing respectful academic emails and safely sharing cloud study folders without leaking data.',
    sec1: 'Email remains essential for scholarships, exams, and school projects! Always write a **clear Subject line** (`JSS1 Basic Science Week 7 Lab Report - Tunde A.`), use **BCC** when emailing 30 classmates so private emails aren’t exposed, and set cloud study links to **"Viewer"** unless collaborators actively need edit access.',
    tblHeaders: ['Email Field', 'Purpose', 'Common Mistake'],
    tblRows: [
      ['Subject Line', 'Summarizes message clearly in 5–8 words', 'Typing whole essay inside Subject line!'],
      ['CC vs BCC', 'Visible copy vs Hidden privacy copy', 'Putting 50 parents in To/CC exposing addresses'],
      ['Cloud Link Access', '"Viewer" vs "Editor"', 'Setting "Anyone with link can Edit" on a shared test']
    ],
    sec2: 'Avoid downloading mystery `.exe`, `.apk`, or `.zip` attachments from unknown senders—verify with the teacher or sender via a separate channel first!',
    takeaways: [
      'Use BCC to protect recipients’ email addresses when sending bulk announcements.',
      'Set shared cloud study folders to View-only unless collaborative editing is required.'
    ],
    qs: [
      { q: 'Which email field hides all recipients’ email addresses from seeing each other in a bulk parent circular?', opts: ['Subject', 'BCC (Blind Carbon Copy)', 'Reply-All', 'Font Size'], ans: 1, exp: 'BCC keeps recipient addresses private and curbs accidental Reply-All clutter.' },
      { q: 'If you share your class project summary link so classmates can read without accidentally deleting text, which permission should you select?', opts: ['Owner transfer', 'Viewer (Read-only)', 'Admin delete', 'Public editor'], ans: 1, exp: 'Viewer mode prevents unintentional edits or deletions.' }
    ]
  },
  {
    w: 8,
    title: 'Intro to Logic & Step-by-Step Computational Thinking',
    subs: ['Decomposition (Breaking Big Tasks Small)', 'Pattern Recognition & Abstraction', 'Writing Crisp Recipe-Style Instructions'],
    sum: 'Building core computational thinking—decomposition, patterns, and clear step-by-step instructions.',
    sec1: 'Before touching any programming language, engineers think computationally! **Decomposition** splits a huge project (like organizing Inter-House Sports) into bite-sized pieces (track lines, water, timers, scoreboard). **Pattern Recognition** spots repeated rules, and **Abstraction** hides messy clutter to focus on vital details.',
    tblHeaders: ['CT Pillar', 'Plain Question', 'School Example'],
    tblRows: [
      ['Decomposition', 'How do I split this big problem?', 'Break school quiz app into questions, timer, scoring'],
      ['Pattern Recognition', 'What repeats similarly?', 'Every quiz question checks user choice vs answer key'],
      ['Algorithm', 'What exact order runs cleanly?', 'Step 1 Read input -> Step 2 Check -> Step 3 Update score']
    ],
    sec2: 'Try writing an unambiguous 5-step algorithm for locking a bicycle or making instant noodles—notice how missing even one step confuses a literal computer!',
    diagram: 'digital-tech-logic-flow',
    takeaways: [
      'Decomposition breaks intimidating tasks into manageable, testable sub-problems.',
      'Computers execute algorithms literally—ambiguous steps produce wrong outcomes.'
    ],
    qs: [
      { q: 'Splitting a big "Class Timetable App" design into smaller jobs—Login screen, Period list, and Bell Alert—demonstrates which computational thinking skill?', opts: ['Random guessing', 'Decomposition', 'Hardware soldering', 'Overclocking'], ans: 1, exp: 'Decomposition divides complex problems into smaller tractable parts.' },
      { q: 'Why do human-written algorithms require exact ordered steps without vague skips?', opts: ['Screens like long essays', 'Computers follow instructions literally and cannot guess skipped assumptions', 'Keyboards jam otherwise', 'Batteries expand'], ans: 1, exp: 'Precision eliminates ambiguity during automated execution.' }
    ]
  },
  {
    w: 9,
    title: 'Visual Presentations & Effective Slide Design',
    subs: ['6x6 Slide Readability Rule', 'High Contrast Fonts & Clean Charts', 'Speaking to the Audience Instead of Reading Walls'],
    sum: 'Designing punchy classroom presentation slides that reinforce spoken points visually.',
    sec1: 'Slide decks are visual billboards—not typed essay pages! Apply the **6×6 guideline** (max ~6 concise bullets, ~6 words each), pick high-contrast colours (dark slate text on pale cream or crisp white on deep navy), and explain diagrams naturally facing classmates instead of turning your back to read tiny paragraphs!',
    tblHeaders: ['Slide Element', 'Poor Habit', 'Strong Clean Design'],
    tblRows: [
      ['Text Density', '120-word paragraph shrunk to 10pt', '3–5 punchy phrases at 24pt+ font'],
      ['Contrast', 'Yellow neon text on bright white', 'Deep navy text on clean off-white'],
      ['Visuals', 'Blurred low-res watermarked clip-art', 'Crisp labeled diagram or summary table']
    ],
    sec2: 'Always test your slide projector HDMI/USB connection 5 minutes before morning assembly or class presentation begins.',
    takeaways: [
      'Keep slides concise with large readable typography (24pt+) and strong text contrast.',
      'Use slides as visual anchors while speaking directly to your audience.'
    ],
    qs: [
      { q: 'Why do presentation designers recommend large 24pt+ fonts and brief bullets rather than full paragraphs on slides?', opts: ['Projectors run out of ink', 'Back-row viewers can read key points at a glance while listening to the speaker', 'Slides cost extra money', 'Animation crashes otherwise'], ans: 1, exp: 'Clean visual anchors keep listeners engaged instead of squinting at walls of tiny text.' },
      { q: 'Which colour combination provides the strongest accessible readability on a bright classroom projector?', opts: ['Light grey text on white background', 'Very dark navy or charcoal text on crisp white/cream background', 'Yellow text on pale cream', 'Neon green on bright cyan'], ans: 1, exp: 'High luminance contrast ensures legibility even in sunlit classrooms.' }
    ]
  },
  {
    w: 10,
    title: 'Digital Graphics: Pixels, Resolution & Vector vs Raster',
    subs: ['Pixels & RGB Colour Channels', 'Raster Photos (.jpg/.png) vs Vector Logos (.svg)', 'Respecting Image Copyright & Attribution'],
    sum: 'Distinguishing pixel-grid raster photos from sharp mathematical vector graphics and ethical image sourcing.',
    sec1: 'Zoom deeply into a phone selfie and tiny squares appear—those are **pixels (picture elements)**! **Raster images** (`.jpg`, `.png`) store pixel grids that blur if stretched huge, while **Vector graphics** (`.svg`) store mathematical lines and curves that stay tack-sharp on both phone icons and stadium banners!',
    tblHeaders: ['Image Type', 'Stored As', 'Best Use Case'],
    tblRows: [
      ['Raster (JPG / PNG)', 'Grid of coloured RGB pixels', 'Real photographs & detailed textures'],
      ['Vector (SVG)', 'Scalable geometric paths & formulas', 'School crests, icons, diagrams & logos'],
      ['RGB Channels', 'Red + Green + Blue light mixtures', 'Screen pixel display (0–255 per channel)']
    ],
    sec2: 'Never grab random photographers’ images for commercial posters without checking Creative Commons licenses or snapping your own crisp photo!',
    takeaways: [
      'Raster images pixelate when enlarged heavily, whereas Vector SVG graphics scale sharply to any size.',
      'Screens mix Red, Green, and Blue (RGB) light intensities per pixel.'
    ],
    qs: [
      { q: 'Why does a school emblem exported as a Vector (.svg) file remain razor-sharp on both a tiny phone icon and a huge wall banner?', opts: ['Vectors have 1 billion pixels', 'Vectors draw using resolution-independent mathematical equations rather than fixed pixel grids', 'SVG prints louder', 'JPG deletes corners'], ans: 1, exp: 'Mathematical curves recalculate cleanly at every screen or print size.' },
      { q: 'Which primary colour trio do digital phone and monitor pixels combine to display millions of hues?', opts: ['Red, Yellow, Blue paint', 'Red, Green, Blue (RGB light)', 'Cyan, Black, Orange', 'Brown, White, Violet'], ans: 1, exp: 'Additive RGB light mixing generates digital screen colour spectra.' }
    ]
  },
  {
    w: 11,
    title: 'Cyber Hygiene, Phishing Scams & Two-Factor Protection',
    subs: ['How Phishing Impersonates Banks & Schools', 'Enabling App/SMS 2-Factor Auth (2FA)', 'Securing Lost Phones Remotely'],
    sum: 'Defending student and family accounts from social engineering, malware links, and SIM/account hijacks.',
    sec1: 'Hackers rarely crack strong encryption mathematically—they trick humans! **Phishing** sends urgent fake alerts (*"Your WAEC portal closes in 10 mins—verify password here!"*) pointing to lookalike links. Turning on **Two-Factor Authentication (2FA)** means even a stolen password fails without your secondary authenticator code!',
    tblHeaders: ['Attack Trick', 'Psychological Bait', 'Smart Student Shield'],
    tblRows: [
      ['Phishing SMS / Email', '"Urgent! Account suspended today!"', 'Inspect actual domain; log in only via official app'],
      ['Fake Free Wi-Fi', 'Unencrypted "Free_Airport_Fast"', 'Avoid banking/sensitive logins on open public Wi-Fi'],
      ['Shoulder Surfing', 'Watching PIN entry over shoulders', 'Shield ATM/phone keypad; enable biometric/PIN lock']
    ],
    sec2: 'Keep a separate recovery email with 2FA active so even if a school tablet breaks, accounts recover smoothly.',
    takeaways: [
      'Phishing manipulates urgency and fake lookalike URLs to steal real passwords.',
      'Two-Factor Authentication blocks attackers even when a password leaks.'
    ],
    qs: [
      { q: 'How does enabling Two-Factor Authentication (2FA) protect a student’s email or portal account?', opts: ['Makes fonts double size', 'Requires a second verification step beyond just a typed password', 'Erases emails weekly', 'Speeds up downloads'], ans: 1, exp: '2FA adds a second possession/biometric barrier even if passwords leak.' },
      { q: 'Which clue identifies a suspicious phishing link claiming to come from your school or bank?', opts: ['Clean official domain name', 'Misspelled lookalike address like "student-cornpanion-prize.top" + urgent threat', 'HTTPS padlock on verified site', 'No password requested'], ans: 1, exp: 'Misspelled domains combined with artificial panic urgency signal phishing traps.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 1 Digital Technologies Term 2 Synthesis',
    subs: ['Binary, IPOS & File Extensions Check', '20-20-20 Ergonomics, Slide 6x6 & Vector/Raster', 'Phishing Defence & CT Pillars'],
    sum: 'Consolidating JSS 1 Term 2 Digital Technologies concepts cleanly for terminal exams.',
    sec1: 'Across Term 2, you unlocked hardware inside-out (**Binary 8-bit Bytes**, **CPU/RAM/SSD IPOS cycle**), productivity habits (**PDF formatting, 6×6 slides, SVG vectors**), computational thinking (**Decomposition**), and lifelong **cyber hygiene (HTTPS, 2FA, zero OTP sharing)**.',
    tblHeaders: ['Domain', 'Must-Know Fact', 'Daily Practice'],
    tblRows: [
      ['Hardware & Data', '1 Byte = 8 Bits; RAM volatile vs SSD permanent', 'Save files neatly inside subject folders'],
      ['Productivity & Web', 'SVG scales sharp; BCC hides bulk emails', 'Use Ctrl+Z, Heading styles & verify HTTPS'],
      ['Health & Security', '20-20-20 eye rule; 2FA stops password theft', 'Never share OTPs or click prize pop-ups']
    ],
    sec2: 'Next term and in JSS 2, you’ll turn algorithmic thinking directly into interactive flowcharts and Scratch code!',
    takeaways: [
      'Hardware speed, tidy file systems, accessible slide design, and 2FA security work hand in hand.',
      'Computational decomposition turns complex digital problems into clean orderly steps.'
    ],
    qs: [
      { q: 'Which pairing correctly matches two JSS 1 Term 2 file concepts?', opts: ['.svg -> scalable vector logo; .pdf -> fixed portable document', '.svg -> raw sound wave; .pdf -> CPU fan', '.jpg -> spreadsheet math; .ram -> permanent disk', '.exe -> word heading'], ans: 0, exp: 'SVG stores resolution-independent vectors while PDF preserves finished document layouts.' },
      { q: 'Which action simultaneously protects physical eyesight AND digital account security?', opts: ['Staring 10cm away using "123456" password', 'Practising 20-20-20 eye breaks and securing accounts with 12-char passphrases + 2FA', 'Sharing OTP codes fast', 'Ignoring HTTPS warnings'], ans: 1, exp: 'Healthy screen ergonomics and strong authentication keep both learner and data safe.' }
    ]
  }
];

const JSS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Algorithms, Flowcharts & Block-Based Coding (Scratch)',
    subs: ['Algorithmic Thinking & Decomposition', 'Flowchart Symbols (Oval, Parallelogram, Rectangle, Diamond)', 'Loops, Conditionals (If-Else) & Variables', 'Debugging Logic Errors'],
    sum: 'Hands-on coding foundations teaching standard flowcharts, branching logic, loops, and Scratch programming.',
    sec1: 'An **algorithm** is a finite, unambiguous set of steps solving a task—like guiding a student through an exam grading rule! Visualizing steps with standard **flowchart symbols** before dragging Scratch blocks eliminates tangled logic bugs fast.',
    tblHeaders: ['Flowchart Shape', 'Standard Meaning', 'Concrete Example'],
    tblRows: [
      ['Oval (Terminator)', 'Start or Stop boundary', 'Start / End Grading'],
      ['Parallelogram', 'Input or Output action', 'Read Score / Print "Pass"'],
      ['Rectangle & Diamond', 'Process math & Yes/No Decision', 'score >= 50? (Diamond branch)']
    ],
    sec2: 'Every real program—from banking apps to rockets—combines just three flow structures: **Sequence** (top-down), **Selection** (`If/Else` Diamond), and **Iteration** (`Repeat / Forever` loop).',
    diagram: 'digital-tech-logic-flow',
    codeBlock: ['```text', 'START (Oval)', '  INPUT score (Parallelogram)', '  IF score >= 50 THEN (Diamond -> Yes)', '      OUTPUT "Pass" (Parallelogram)', '  ELSE (Diamond -> No)', '      OUTPUT "Revise" (Parallelogram)', 'STOP (Oval)', '```'].join('\n'),
    takeaways: [
      'Flowcharts use Diamonds for Yes/No decisions, Parallelograms for Input/Output, and Rectangles for processing.',
      'Sequence, Selection (If/Else), and Iteration (Loops) compose all structured algorithms.'
    ],
    qs: [
      { q: 'Which standard flowchart symbol represents a branching Yes/No condition such as "Is score >= 50?"?', opts: ['Oval', 'Rectangle', 'Diamond', 'Circle'], ans: 2, exp: 'Diamonds mark decision branches yielding True/False (Yes/No) flow lines.' },
      { q: 'Which control construct repeats a block of instructions automatically until a target goal is achieved?', opts: ['Terminator', 'Iteration (Loop)', 'Comment tag', 'Keyboard buffer'], ans: 1, exp: 'Loops iterate steps cleanly without duplicating identical blocks manually.' }
    ]
  },
  {
    w: 2,
    title: 'Variables, Data Input & Arithmetic in Visual Code',
    subs: ['Storing Dynamic Scores & Timers in Variables', 'Incrementing vs Resetting Counters', 'Concatenating Greeting Messages'],
    sum: 'Using named memory containers (variables) to track player scores, countdowns, and inputs.',
    sec1: 'A **variable** is a labelled storage box inside memory whose value can change while a program runs—such as `score`, `lives`, or `time_left`! Always **initialize** variables (e.g., `set score to 0` at Green Flag clicked) so old game points don’t leak into fresh runs.',
    tblHeaders: ['Variable Action', 'Pseudocode Example', 'Common Bug When Forgotten'],
    tblRows: [
      ['Initialization', 'set score = 0', 'New player starts with yesterday’s 95 points!'],
      ['Incrementing', 'change score by +10', 'Correct answers never update scoreboard'],
      ['Constant', 'PASS_MARK = 50', 'Accidental overwrite mid-quiz']
    ],
    sec2: 'In Scratch, avoid naming variables vague things like `x1` or `var`—use crystal-clear names like `student_score` so teammates understand your code at a glance.',
    takeaways: [
      'Variables hold changeable named values such as game scores and countdown timers.',
      'Initializing variables to known starting states at program start prevents leftover state bugs.'
    ],
    qs: [
      { q: 'What bug typically occurs if a Scratch quiz game forgets "set score to 0" when the Green Flag is clicked?', opts: ['Screen turns monochrome', 'New games inherit leftover scores from the previous round', 'Variables vanish forever', 'Audio speeds up'], ans: 1, exp: 'Explicit initialization guarantees every fresh run begins cleanly.' },
      { q: 'Which identifier name follows clean readable coding style for tracking remaining quiz seconds?', opts: ['zz', 'remaining_seconds', 'a1', 'thing'], ans: 1, exp: 'Descriptive names communicate intent immediately to any reader.' }
    ]
  },
  {
    w: 3,
    title: 'Conditionals, Boolean Logic & Compound Decisions',
    subs: ['Comparison Operators (=, >, <)', 'Logical AND, OR, NOT Gates in Decisions', 'Nested If-Else Grading Rules'],
    sum: 'Combining conditions cleanly using AND, OR, and NOT boolean operators in games and grading tools.',
    sec1: 'Boolean expressions evaluate strictly to **TRUE** or **FALSE**. Combining comparisons with **AND** requires *both* checks true (`attendance >= 75 AND score >= 50`), while **OR** succeeds if *at least one* side is true! **NOT** flips True to False.',
    tblHeaders: ['Operator', 'Rule', 'Example Result'],
    tblRows: [
      ['A AND B', 'True ONLY when both A and B are True', '(80 >= 50) AND (90 >= 75) -> TRUE'],
      ['A OR B', 'True if EITHER A or B (or both) is True', '(30 >= 50) OR (prize == True) -> TRUE'],
      ['NOT A', 'Inverts True <-> False', 'NOT (gameOver == True)']
    ],
    sec2: 'Carefully check boundary values like `>= 50` vs `> 50`—if a pass mark is 50, writing `> 50` accidentally fails someone scoring exactly 50!',
    takeaways: [
      'AND requires every linked condition true, whereas OR passes when at least one condition holds.',
      'Test exact boundary numbers (e.g. 49, 50, 51) to catch off-by-one comparison bugs.'
    ],
    qs: [
      { q: 'If scholarship eligibility requires "(mathScore >= 70) AND (conduct == \'Good\')", what happens to a pupil with mathScore = 85 and conduct = "Fair"?', opts: ['Condition evaluates TRUE', 'Condition evaluates FALSE because both sides of AND must be true', 'Program turns off CPU', 'Only mathScore counts'], ans: 1, exp: 'AND returns False whenever any constituent condition fails.' },
      { q: 'Which test input best verifies a grading check meant to pass scores 50 and above without an off-by-one error?', opts: ['0 and 100 only', '49, 50, and 51 right on the boundary', 'Text words', 'Negative 500 only'], ans: 1, exp: 'Boundary testing exposes whether > was mistakenly typed instead of >=.' }
    ]
  },
  {
    w: 4,
    title: 'Loops, Patterns & Avoiding Infinite Loops',
    subs: ['Count-Controlled (Repeat 10) vs Condition-Controlled (Repeat Until)', 'Drawing Polygons With Loops', 'Spotting Stuck Infinite Loops'],
    sum: 'Automating repetition efficiently with Repeat-N and Repeat-Until loops while preventing frozen loops.',
    sec1: 'Instead of writing `move 100; turn 90` four times to draw a square, wrap it inside `repeat 4`! Use **Count-Controlled loops** (`repeat N`) when exact repetitions are known, and **Condition-Controlled loops** (`repeat until touching goal`) when waiting for an event—always ensuring the condition can actually become true so the app never freezes!',
    tblHeaders: ['Loop Type', 'When to Choose', 'Square Example'],
    tblRows: [
      ['Repeat (N times)', 'Fixed known count of steps', 'repeat 4 { move 80; turn 90 }'],
      ['Repeat Until (Condition)', 'Unknown count until target met', 'repeat until hp <= 0'],
      ['Forever Loop', 'Main game animation heartbeat', 'Listen for arrow key presses continuously']
    ],
    sec2: 'Notice the polygon angle magic: to draw any regular polygon with *N* sides, turn **`360 / N` degrees** inside `repeat N` (Triangle = 120°, Hexagon = 60°)!',
    takeaways: [
      'Fixed-count loops simplify drawing geometric shapes cleanly using 360 / N exterior turns.',
      'Condition-controlled loops must alter state inside the loop so they eventually terminate.'
    ],
    qs: [
      { q: 'To draw a regular 6-sided hexagon in Scratch using a "repeat 6" loop, how many degrees should the sprite turn after each side?', opts: ['45°', '60° (360 ÷ 6)', '90°', '120°'], ans: 1, exp: 'One full closed rotation totals 360°, so 360° ÷ 6 sides = 60° per exterior turn.' },
      { q: 'What causes an unintentional "infinite loop" bug inside a Repeat-Until condition?', opts: ['Too many colours', 'Nothing inside the loop updates the condition variable toward becoming True', 'Monitor unplugged', 'Too few comments'], ans: 1, exp: 'Without updating the loop variable toward its exit goal, the condition remains forever unsatisfied.' }
    ]
  },
  {
    w: 5,
    title: 'Events, Broadcast Messages & Interactive Storytelling',
    subs: ['User Click/Key Events vs Broadcast Triggers', 'Coordinating Scene Changes Across Sprites', 'Adding Sound & Accessibility Captions'],
    sum: 'Coordinating multi-sprite animations and interactive classroom quizzes using event broadcasts.',
    sec1: 'Modern apps are **event-driven**: they wait cleanly for user clicks, key presses, or custom internal **Broadcast Messages** (`broadcast "level_2"`). Broadcasting lets background stages, scoreboards, and characters react together in sync without brittle `wait 4.5 seconds` guesses!',
    tblHeaders: ['Communication Tool', 'How It Works', 'Why Better Than Fixed Waits'],
    tblRows: [
      ['Key / Sprite Click Event', 'Triggers instantly on user tap', 'Responsive human-driven games'],
      ['Broadcast Message', 'One sprite signals all listening sprites', 'Exact scene sync without timing drift'],
      ['Show / Hide State', 'Controls visible actors per scene', 'Prevents Stage 1 characters lingering in Stage 3']
    ],
    sec2: 'Include clear text speech-bubbles alongside sound effects so classmates using muted lab PCs or with hearing needs still follow every instruction.',
    takeaways: [
      'Event broadcasts synchronize multiple sprites cleanly without brittle time delays.',
      'Dual visual captions + sound cues make interactive apps accessible to everyone.'
    ],
    qs: [
      { q: 'Why do experienced Scratch programmers prefer "broadcast [next_scene]" over guessing "wait 5 seconds" across sprites?', opts: ['Broadcasts cost zero electricity', 'Exact event signals keep sprites synchronized even if users read or play at different speeds', 'Waits delete scores', 'Broadcasts speed up Wi-Fi'], ans: 1, exp: 'Event messaging reacts precisely to actual game milestones rather than rigid clocks.' },
      { q: 'How does adding text captions beside audio narration improve a digital learning story?', opts: ['Slows CPU', 'Allows muted labs and hearing-impaired learners to understand fully', 'Blocks screenshots', 'Removes characters'], ans: 1, exp: 'Inclusive multimodal design improves accessibility for every learner.' }
    ]
  },
  {
    w: 6,
    title: 'Debugging Strategies: Syntax vs Logic Errors',
    subs: ['Reading Behaviour Clue by Clue', 'Printing Trace Values', 'Rubber-Duck Explaining & Step Testing'],
    sum: 'Practising systematic debugging workflows to track down wrong formulas and mistimed branches.',
    sec1: 'Bugs happen to every software engineer daily! Unlike **Syntax errors** (typos preventing code running), **Logic errors** run smoothly yet output wrong answers—like computing `(a + b) / 2` without brackets as `a + b / 2`! Isolate bugs by **testing one small block at a time** and printing live variable values.',
    tblHeaders: ['Bug Category', 'Symptom', 'Fast Fix Habit'],
    tblRows: [
      ['Syntax Error', 'Misspelled command / missing bracket fails to parse', 'Read line number in error banner carefully'],
      ['Logic Error', 'Runs without crash, wrong calculation or branch', 'Trace sample input step-by-step on paper'],
      ['Boundary Error', 'Fails specifically on 0, 50, or empty list', 'Test edge numbers intentionally']
    ],
    sec2: 'Explaining each block aloud slowly to a classmate (often called **Rubber-Duck Debugging**) makes hidden wrong assumptions jump straight off the screen!',
    takeaways: [
      'Logic errors produce incorrect output silently without crashing, requiring step-by-step tracing.',
      'Testing small isolated modules makes finding bugs dramatically faster.'
    ],
    qs: [
      { q: 'A student’s average-score block writes "mark1 + mark2 / 2" instead of "(mark1 + mark2) / 2", outputting 110 instead of 80. What kind of error is this?', opts: ['Hardware burn', 'Logic error (wrong operator precedence)', 'Power surge', 'Dead pixel'], ans: 1, exp: 'The code executes without crashing but computes the wrong formula due to missing parentheses.' },
      { q: 'Why does testing after writing every 5–10 blocks beat waiting until 200 blocks are finished?', opts: ['Fewer lines need inspection when something breaks', 'Screens stay cool', 'Keyboards last less', 'Memory clears faster'], ans: 0, exp: 'Incremental testing narrows bug locations immediately to newly added steps.' }
    ]
  },
  {
    w: 7,
    title: 'Number Systems: Decimal, Binary & Hexadecimal Intro',
    subs: ['Place Values in Base-10 vs Base-2 (1, 2, 4, 8, 16...)', 'Converting Decimal 0–31 to Binary', 'Why Hexadecimal (0–9, A–F) Shortens Long Binary'],
    sum: 'Converting fluently between Base-10 human numbers, Base-2 CPU binary, and Base-16 hex codes.',
    sec1: 'Humans count in **Base-10** ($1, 10, 100$); computers count in **Base-2** powers of two ($16, 8, 4, 2, 1$). For example, decimal **`13`** = $8 + 4 + 0 + 1$ = **`1101₂`**! Because 32-bit binary strings grow super long, designers pack 4 bits into **1 Hexadecimal digit (`0–9`, `A=10`..`F=15`)**—think web colour `#FF0000` (pure red)!',
    tblHeaders: ['Decimal', 'Binary (4-bit)', 'Hexadecimal'],
    tblRows: [
      ['5', '0101', '5'],
      ['10', '1010', 'A'],
      ['15', '1111', 'F']
    ],
    sec2: 'Practise converting your own age and birth month into 8-bit binary by checking which power-of-two columns (`128, 64, 32, 16, 8, 4, 2, 1`) sum to your number.',
    takeaways: [
      'Binary positional values double rightward-to-leftward: 1, 2, 4, 8, 16, 32, 64, 128.',
      'Each Hexadecimal character compactly encodes exactly 4 binary bits.'
    ],
    qs: [
      { q: 'What is the 4-bit Binary representation of the decimal number 13?', opts: ['1011', '1101', '1110', '1001'], ans: 1, exp: '8 + 4 + 0 + 1 = 13, written as 1101 in Base-2.' },
      { q: 'In Hexadecimal (Base-16), which letter represents the decimal value 15 (binary 1111)?', opts: ['A', 'C', 'E', 'F'], ans: 3, exp: 'A=10, B=11, C=12, D=13, E=14, and F=15.' }
    ]
  },
  {
    w: 8,
    title: 'Logic Gates: AND, OR & NOT Truth Tables',
    subs: ['How Silicon Transistors Build Logic Gates', 'Truth Tables for NOT, AND & OR', 'Simple Two-Sensor Alarm Circuit Logic'],
    sum: 'Connecting binary 0/1 voltage pulses to real AND, OR, NOT logic gates powering CPUs.',
    sec1: 'Millions of microscopic **AND, OR, and NOT logic gates** inside your smartphone CPU execute every calculation! Represent **`1 = High Voltage (True)`** and **`0 = Low Voltage (False)`**. Imagine a solar gate light: turn bulb ON if `(Darkness == 1) AND (Motion == 1)`.',
    tblHeaders: ['Input A | B', 'A AND B', 'A OR B'],
    tblRows: [
      ['0 | 0', '0', '0'],
      ['0 | 1', '0', '1'],
      ['1 | 1', '1', '1']
    ],
    sec2: 'Notice a **NOT gate** takes just ONE input and flips it: `NOT(1) = 0` and `NOT(0) = 1`.',
    takeaways: [
      'Truth tables map every possible 0/1 input combination systematically to gate outputs.',
      'CPUs execute complex arithmetic and decisions purely by wiring AND, OR, and NOT gates together.'
    ],
    qs: [
      { q: 'If Input A = 1 and Input B = 0 enter an OR logic gate, what is the output?', opts: ['0', '1', '2', 'Undefined'], ans: 1, exp: 'An OR gate outputs 1 whenever at least one input is 1.' },
      { q: 'If Input A = 1 and Input B = 0 enter an AND logic gate, what is the output?', opts: ['0', '1', '10', 'Minus 1'], ans: 0, exp: 'An AND gate outputs 1 ONLY when all inputs equal 1.' }
    ]
  },
  {
    w: 9,
    title: 'Audio, Video & Multimedia Compression Basics',
    subs: ['Sample Rates & Video Frame Rates (FPS)', 'Why Streaming Uses MP3/MP4 Compression', 'Creative Commons & Fair Academic Attribution'],
    sum: 'Understanding digital audio/video sizing, codecs, and crediting original Nigerian creators ethically.',
    sec1: 'Uncompressed HD video would fill a 64 GB phone in minutes! Codecs like **MP4 (H.264)** and **MP3** smartly compress redundant frame data so smooth educational videos stream cleanly even on 3G/4G rural Nigerian data plans.',
    tblHeaders: ['Media Term', 'Meaning', 'Practical Tip'],
    tblRows: [
      ['FPS (Frames/Sec)', 'Still images flashed per second (24–60)', '30 FPS keeps lessons smooth without huge data'],
      ['Lossy Compression', 'Drops subtle details human ears/eyes miss', 'MP3/JPG shrink sizes 5–10× for fast sharing'],
      ['Lossless Archive', 'Zero quality loss (WAV/PNG)', 'Use during editing before final compressed export']
    ],
    sec2: 'Always write clean credit lines (*Music: CC-BY Public Domain*, *Photo: Class Lab Team*) at the end of school documentary videos.',
    takeaways: [
      'Compression codecs shrink audio and video dramatically for affordable mobile data streaming.',
      'Proper media attribution respects creators’ intellectual rights in school projects.'
    ],
    qs: [
      { q: 'Why do mobile learning portals stream compressed MP4/MP3 files instead of raw uncompressed studio video?', opts: ['Raw files lack colour', 'Compression cuts file sizes drastically so lessons load smoothly on normal mobile data', 'MP4 bans headphones', 'Uncompressed files vanish'], ans: 1, exp: 'Smart codecs preserve clarity while saving 80–90% bandwidth.' },
      { q: 'What does 30 FPS signify on a recorded science experiment video?', opts: ['30 minutes runtime', '30 consecutive image frames displayed each second', '30 megabytes storage', '30 volume decibels'], ans: 1, exp: 'Higher frames per second render motion more fluidly.' }
    ]
  },
  {
    w: 10,
    title: 'How Networks Work: Wi-Fi, Routers, Bandwidth & Latency',
    subs: ['LAN vs WAN & Fibre Backbones', 'Routers & IP Address Packets', 'Bandwidth (Speed Capacity) vs Latency (Delay)'],
    sum: 'Visualizing how school Wi-Fi routers break homework messages into small numbered IP packets.',
    sec1: 'Every photo sent across WhatsApp splits into thousands of tiny **IP packets**, each tagged with source and destination addresses, guided across switches, fibre cables, and undersea links landing in Lagos! **Bandwidth** (Mbps) is pipe width; **Latency** (ms ping) is travel delay.',
    tblHeaders: ['Network Concept', 'Road Analogy', 'Impact on Student'],
    tblRows: [
      ['Bandwidth (Mbps)', 'Number of highway lanes', 'Lets 30 tablets download PDFs cleanly together'],
      ['Latency / Ping (ms)', 'Speed limit / distance to destination', 'Low ping prevents lag during live CBT timers'],
      ['Router', 'Roundabout traffic director', 'Connects local school Wi-Fi LAN to wider internet WAN']
    ],
    sec2: 'Keep router vents dust-free and elevated centrally in classrooms—thick concrete block walls block high-frequency Wi-Fi signals rapidly!',
    takeaways: [
      'Internet messages break into addressed IP packets routed across LANs and global WANs.',
      'Bandwidth measures data capacity while latency measures round-trip response delay.'
    ],
    qs: [
      { q: 'Which network metric measures how many megabits of data a connection can carry each second (pipe capacity)?', opts: ['Screen brightness', 'Bandwidth (Mbps)', 'Keyboard travel', 'Pixel pitch'], ans: 1, exp: 'Higher bandwidth supports simultaneous video streams and multi-device downloads.' },
      { q: 'What device directs packets between your local school Wi-Fi network (LAN) and external internet providers (WAN)?', opts: ['Barcode scanner', 'Network Router', 'Inkjet printer', 'Audio amplifier'], ans: 1, exp: 'Routers forward addressed packets across network boundaries.' }
    ]
  },
  {
    w: 11,
    title: 'User-Centered Design: Paper Prototyping Apps for Local Needs',
    subs: ['Listening to Local Users First', 'Sketching Wireframes on Paper Before Coding', 'Testing Clear Navigation With Peers'],
    sum: 'Designing intuitive mobile app wireframes targeting real school or neighbourhood needs.',
    sec1: 'Great software solves real human frustrations simply! Before opening code editors, draw **3-screen paper wireframes**: *Screen 1 Welcome*, *Screen 2 Core Action* (e.g., *Bus Stop Time Finder* or *Market Price Tracker*), and *Screen 3 Confirmation*—then watch 2 friends tap your paper drawings without hints!',
    tblHeaders: ['Design Stage', 'Action', 'Mistake Avoided'],
    tblRows: [
      ['Empathize', 'Ask actual students what wastes their time', 'Building fancy tools nobody asked for'],
      ['Paper Wireframe', 'Sketch clear large tap buttons in pencil', 'Wasting hours coding confusing menus'],
      ['Usability Test', 'Watch peers silently try completing 1 task', 'Fixing hidden buttons before launch']
    ],
    sec2: 'Place primary buttons comfortably near thumb reach with clear plain verbs (*"Start Quiz"*, never cryptic *"Execute"*).',
    takeaways: [
      'Paper wireframes test button clarity in 10 minutes before writing a single line of code.',
      'Watching real users test a prototype silently reveals confusing labels fast.'
    ],
    qs: [
      { q: 'Why do software teams sketch low-cost paper wireframes before writing complex application code?', opts: ['Paper works offline forever', 'Fast paper testing catches confusing layouts early at minimal cost', 'Clients dislike colours', 'Code editors ban sketches'], ans: 1, exp: 'Iterating layouts on paper saves days of wasted coding effort.' },
      { q: 'When running a quick usability test with a classmate, what should the designer mainly do?', opts: ['Tap every button for them', 'Observe quietly where they hesitate so confusing UI elements stand out', 'Argue with them', 'Hide the screen'], ans: 1, exp: 'Silent observation uncovers genuine usability friction.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 2 Term 2 Project Showcase & Synthesis',
    subs: ['Flowcharts, Scratch Logic & Boolean Operators', 'Binary/Hex & Logic Gate Truth Tables', 'Networking & Paper Prototypes'],
    sum: 'Reviewing JSS 2 Term 2 coding logic, binary/gates, networks, and prototype testing.',
    sec1: 'Well done completing JSS 2 Term 2! You now translate real problems from **paper wireframes -> flowcharts -> variables/loops/booleans -> binary & logic gates**, while understanding how **routers and compressed packets** carry solutions across Nigeria.',
    tblHeaders: ['Pillar', 'Key Mastery Marker', 'Quick Verification'],
    tblRows: [
      ['Coding Logic', 'Diamond = decision; Repeat N = 360/N turns', 'Initialize score = 0 at start'],
      ['Data & Gates', '13₁₀ = 1101₂; AND needs all 1s', 'Hex digit F = 15 (1111₂)'],
      ['Networks & UX', 'Router bridges LAN/WAN; wireframe first', 'Test boundary values (49, 50, 51)']
    ],
    sec2: 'In JSS 3, you will step up into real **Spreadsheets (`=IF`)**, **HTML5 web pages**, and structured **Databases**!',
    takeaways: [
      'Combining clear user-centered wireframes with tested flowcharts produces dependable code.',
      'Boolean gates and binary encoding form the foundation beneath every high-level app.'
    ],
    qs: [
      { q: 'Which binary/hex/gate combination is completely accurate?', opts: ['Decimal 10 = Binary 1111 = Hex G', 'Decimal 13 = Binary 1101; Hex F = 15; AND gate outputs 1 only when all inputs are 1', 'OR outputs 0 for (1,0)', 'Diamond means Stop'], ans: 1, exp: '1101₂ equals 13, F equals 15 in hexadecimal, and AND requires all inputs high.' },
      { q: 'What debugging and coding sequence avoids frozen bugs and messy code best?', opts: ['Write 500 blocks blindly first', 'Sketch wireframe -> Plan flowchart -> Initialize variables -> Test incrementally on boundaries', 'Skip variable naming', 'Copy random code'], ans: 1, exp: 'Structured planning and incremental boundary testing prevent compounded logic bugs.' }
    ]
  }
];

const JSS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Spreadsheets, Formulas (=SUM, =AVERAGE, =IF) & Web HTML Basics',
    subs: ['Spreadsheet Cell References & Formulas', 'Conditional Grading (=IF) & Charts', 'HTML5 Semantic Structure (<h1>, <p>, <a>)', 'Digital Footprint Ethics'],
    sum: 'Practical tabular data analysis using spreadsheet formulas alongside clean HTML5 web-page authoring.',
    sec1: 'Every spreadsheet formula starts cleanly with **`=`**: use `=SUM(B2:B10)` for totals, `=AVERAGE(B2:B10)` for class averages, and `=IF(C2>=50, "Pass", "Review")` for instant pass/fail classification! On the web, **HTML5** wraps content in clear tags like `<h1>`, `<p>`, and `<a href="...">`.',
    tblHeaders: ['Spreadsheet Formula', 'Purpose', 'Expected Result (if B2=60, B3=80)'],
    tblRows: [
      ['=SUM(B2:B3)', 'Adds selected range', '140'],
      ['=AVERAGE(B2:B3)', 'Arithmetic mean of range', '70'],
      ['=IF(B2>=50,"Pass","Revise")', 'Logical conditional label', 'Pass']
    ],
    sec2: 'Keep spreadsheet headers descriptive in Row 1 and never mix text words like `"85 marks"` inside numeric mark columns—pure numbers let charts and `=SUM` work accurately!',
    diagram: 'digital-tech-logic-flow',
    codeBlock: ['```html', '<h1>JSS 3 Exam Prep Hub</h1>', '<p>Master spreadsheets, HTML, and safe computing for BECE.</p>', '<a href="https://studentcompanion.com.ng">Launch CBT Practice</a>', '```'].join('\n'),
    takeaways: [
      'Every spreadsheet formula begins with = and operates dynamically on cell coordinates like B2:B10.',
      'Semantic HTML tags (<h1>, <p>, <a>) structure web documents cleanly for browsers and screen readers.'
    ],
    qs: [
      { q: 'Which character MUST begin every mathematical or logical formula typed inside an Excel or Google Sheets cell?', opts: ['#', '@', '= (Equal sign)', '$'], ans: 2, exp: 'The leading = tells the spreadsheet engine to evaluate the expression rather than store plain text.' },
      { q: 'In HTML, which tag creates a clickable hyperlink directing a student to another web page?', opts: ['<p>', '<a href="...">', '<h1>', '<br>'], ans: 1, exp: 'The anchor tag <a> with href attribute creates clickable links.' }
    ]
  },
  {
    w: 2,
    title: 'Absolute References ($A$1), Sorting & Clean Data Charts',
    subs: ['Relative (B2) vs Absolute ($E$1) Cell Copying', 'Sorting & Filtering Without Scrambling Rows', 'Choosing Bar vs Line vs Pie Charts'],
    sum: 'Avoiding broken copied formulas with $ dollar-sign anchors and selecting accurate charts for data.',
    sec1: 'When dragging a tax or bonus rate formula down 40 student rows, `E1` shifts accidentally to `E2, E3` unless locked as an **Absolute Reference (`$E$1`)**! Also pick charts honestly: **Line charts** show trends across months; **Bar charts** compare subject scores; **Pie charts** show parts summing to 100%.',
    tblHeaders: ['Reference / Chart', 'Rule', 'Best Example'],
    tblRows: [
      ['Relative (B2)', 'Shifts automatically when dragged down', 'Calculating each pupil’s own Total'],
      ['Absolute ($E$1)', 'Locks fixed row & column via $', 'Multiplying all rows by fixed 7.5% VAT cell'],
      ['Line vs Bar Chart', 'Time progression vs Category comparison', 'Term-by-Term Score vs Subject Averages']
    ],
    sec2: 'When sorting a marks sheet A–Z or Highest–Lowest, ALWAYS select the **entire connected table** first so Student Names stay matched to their own Scores!',
    takeaways: [
      'Lock constant rates or thresholds using $ absolute cell syntax ($E$1) before filling formulas down.',
      'Always sort all linked table columns together so names never decouple from scores.'
    ],
    qs: [
      { q: 'What happens if you type "=B2*E1" without dollar signs and drag it down 20 rows expecting every row to multiply by fixed cell E1?', opts: ['Works perfectly', 'E1 shifts downward to E2, E3, E4 (mostly empty zeroes) instead of staying locked on $E$1', 'Spreadsheet deletes B2', 'Rows turn blue'], ans: 1, exp: 'Relative references auto-increment row numbers unless anchored with $.' },
      { q: 'Which chart type is most appropriate for displaying rainfall changes across January through December in Ibadan?', opts: ['Pie chart of 12 slices', 'Line chart showing continuous change over time', 'Single dot', 'Word cloud'], ans: 1, exp: 'Line graphs highlight temporal trends cleanly across ordered months.' }
    ]
  },
  {
    w: 3,
    title: 'HTML5 Lists, Tables, Forms & Alt-Text Accessibility',
    subs: ['Ordered (<ol>) vs Unordered (<ul>) Lists', 'Structured HTML Tables (<tr>, <th>, <td>)', 'Accessible Image alt Attributes'],
    sum: 'Authoring accessible HTML lists, timetable tables, and image descriptions for clean web structure.',
    sec1: 'Good web developers never neglect **accessibility**: adding descriptive `alt="Solar panel tilt diagram"` inside `<img src="solar.png" alt="...">` lets screen-reader tools describe diagrams aloud to visually impaired classmates—and displays if slow Nigerian connections fail to load images!',
    tblHeaders: ['HTML Tag', 'Role', 'Inside Parent Tag'],
    tblRows: [
      ['<ul> / <ol>', 'Bulleted / Numbered list items', 'Contains <li> list elements'],
      ['<table>', 'Structured row-column data', 'Contains <tr>, <th> headers & <td> cells'],
      ['<img alt="...">', 'Embeds image + text fallback', 'Self-closing element with descriptive alt text']
    ],
    sec2: 'Build a clean 3-row *Class Timetable* table using `<th>` for weekday headings so browsers bold and semantically announce headers.',
    codeBlock: ['```html', '<table border="1">', '  <tr><th>Day</th><th>Subject</th></tr>', '  <tr><td>Monday</td><td>Digital Technologies</td></tr>', '</table>', '```'].join('\n'),
    takeaways: [
      'Descriptive image alt attributes support screen-reader users and slow-network fallbacks.',
      '<th> defines table column headers whereas <td> holds standard table cells.'
    ],
    qs: [
      { q: 'Why must web developers include a meaningful alt="..." attribute inside every informative <img> tag?', opts: ['Makes photos bigger', 'Supports visually impaired screen readers and shows helpful context if an image fails to load', 'Adds background music', 'Hides borders'], ans: 1, exp: 'Alternative text ensures equal access and resilient fallback.' },
      { q: 'Which HTML list tag automatically numbers sequential steps (1, 2, 3...) without typing numbers manually?', opts: ['<ul>', '<ol>', '<li>', '<table>'], ans: 1, exp: '<ol> creates an Ordered List with automatic numbering.' }
    ]
  },
  {
    w: 4,
    title: 'Styling the Web With CSS: Colours, Fonts & Box Model',
    subs: ['Linking CSS Selectors to HTML Elements', 'Margin vs Border vs Padding (Box Model)', 'Responsive Readable Font Sizing'],
    sum: 'Separating content (HTML) from presentation (CSS) using selectors, palettes, and spacing boxes.',
    sec1: 'While HTML supplies building bricks, **CSS (Cascading Style Sheets)** paints walls and spaces furniture! Every HTML element behaves like a rectangular box wrapped in **Padding** (inner breathing room around text), **Border** (frame line), and **Margin** (outer push keeping neighbouring boxes apart).',
    tblHeaders: ['CSS Box Layer', 'Position', 'Analogy'],
    tblRows: [
      ['Padding', 'Inside border around content', 'Foam cushion protecting a phone inside its box'],
      ['Border', 'Visible frame perimeter', 'Cardboard shipping box wall'],
      ['Margin', 'Outside space pushing other boxes away', 'Gap between parked buses on a lot']
    ],
    sec2: 'Prefer linking one external `styles.css` file so changing brand colour once updates 20 school pages simultaneously!',
    codeBlock: ['```css', '.lesson-card {', '  background: #f8fafc;', '  padding: 16px;', '  border: 1px solid #cbd5e1;', '  margin-bottom: 12px;', '}', '```'].join('\n'),
    takeaways: [
      'CSS separates visual design cleanly from HTML document structure.',
      'Padding creates inner breathing space inside a border, while Margin creates outer spacing between elements.'
    ],
    qs: [
      { q: 'Inside the CSS Box Model, which property adds clean inner space BETWEEN a button’s text label and its visible border?', opts: ['Margin', 'Padding', 'Font-family', 'Z-index'], ans: 1, exp: 'Padding pads space inside the element’s border; Margin spaces outside.' },
      { q: 'Why is an external stylesheet (styles.css) cleaner for a multi-page school website than inline styles on every paragraph?', opts: ['Deletes images', 'Allows updating colours and fonts consistently across every page from one file', 'Works without HTML', 'Shrinks screens'], ans: 1, exp: 'Centralized stylesheets simplify consistent styling and fast maintenance.' }
    ]
  },
  {
    w: 5,
    title: 'Introduction to Text-Based Programming (Python Basics)',
    subs: ['Transitioning From Blocks to Clean Text Syntax', 'print(), input() & Type Conversion (int)', 'Debugging Syntax Punctuation'],
    sum: 'Making the exciting leap from Scratch blocks into typed Python variables, input/output, and arithmetic.',
    sec1: 'In **Python**, we drop dragging puzzle blocks and type crisp English-like instructions! Remember **`input()` always returns text (`str`)**, so before doing Maths on a typed age or mark, wrap it in **`int()`** or **`float()`**—otherwise `"5" + "5"` glues text into `"55"` instead of `10`!',
    tblHeaders: ['Python Function', 'Action', 'Quick Example'],
    tblRows: [
      ['print(...)', 'Displays message or value', 'print("Hello JSS 3!")'],
      ['input("...")', 'Reads user keyboard string', 'name = input("Enter name: ")'],
      ['int(...) / float(...)', 'Converts text digits to numbers', 'score = int(input("Mark: "))']
    ],
    sec2: 'Case sensitivity matters in Python: `Print("Hi")` with a capital `P` triggers a `NameError`—always type lowercase `print`!',
    codeBlock: ['```python', 'student = input("Student name: ")', 'score = int(input("Enter JSS 3 score: "))', 'if score >= 50:', '    print(student, "passed with", score)', 'else:', '    print(student, "needs revision")', '```'].join('\n'),
    takeaways: [
      'input() reads strings, so numeric calculations require converting via int() or float().',
      'Consistent 4-space indentation defines blocks inside Python if/else statements.'
    ],
    qs: [
      { q: 'In Python, what outputs from print("5" + "5") when quotes keep both values as strings?', opts: ['10', '55', '25', '0'], ans: 1, exp: 'The + operator concatenates strings ("5" + "5" -> "55") unless converted with int().' },
      { q: 'Which error occurs if you forget to indent the line immediately following "if score >= 50:" in Python?', opts: ['Printer paper jam', 'IndentationError', 'Screen brightness drop', 'ZeroDivisionError'], ans: 1, exp: 'Python uses clean indentation rather than curly braces to group code blocks.' }
    ]
  },
  {
    w: 6,
    title: 'Introduction to Databases: Tables, Fields, Records & Primary Keys',
    subs: ['Why Big Schools Outgrow Scattered Notebooks', 'Tables, Columns (Fields) & Rows (Records)', 'Uniqueness of Primary Keys (Student_ID)'],
    sum: 'Organizing structured school data cleanly with fields, records, and unique Primary Keys.',
    sec1: 'Imagine finding one pupil’s immunization record among 1,500 files! A **Database Table** organizes entities cleanly: every **Row** is one **Record** (one student), every **Column** is a **Field** (e.g., `AdmissionNo`, `FullName`, `ClassLevel`), and a **Primary Key** (`AdmissionNo`) uniquely identifies each student even if two pupils share the exact name *"Chinedu Okafor"*!',
    tblHeaders: ['Database Term', 'Meaning', 'School Example'],
    tblRows: [
      ['Record (Row)', 'Complete details for one item/person', 'Row 14: STU-088 | Amina Bello | JSS 3'],
      ['Field (Column)', 'Single specific attribute category', 'DateOfBirth, House, ParentPhone'],
      ['Primary Key', 'Unique non-empty identifier per row', 'AdmissionNo (never duplicates or blank!)']
    ],
    sec2: 'Never pick `FirstName` or `Birthday` as a Primary Key—twins and classmates easily collide on both!',
    takeaways: [
      'A database table stores Rows (Records) organized across typed Columns (Fields).',
      'A Primary Key uniquely identifies every single record without duplicates or nulls.'
    ],
    qs: [
      { q: 'Why would "Student_Surname" make a terrible Primary Key in a Nigerian secondary school database?', opts: ['Surnames are long', 'Many unrelated students and siblings share identical surnames like Adeyemi or Musa', 'Databases hate letters', 'Surnames change weekly'], ans: 1, exp: 'Primary Keys must strictly guarantee uniqueness across every record.' },
      { q: 'In a Library Book database table, what does one complete horizontal Row represent?', opts: ['One Field', 'One Book Record containing Title, ISBN, Author & Shelf', 'One Font Size', 'One Query'], ans: 1, exp: 'Each row aggregates all field attributes belonging to a single entity.' }
    ]
  },
  {
    w: 7,
    title: 'Cloud Storage, Collaboration & Version History',
    subs: ['How Cloud Sync Works Across Home & School', 'Restoring Earlier Drafts via Version History', 'Offline Caching vs Real-Time Co-Editing'],
    sum: 'Using shared cloud folders, live commenting, and version history cleanly for group assignments.',
    sec1: 'Cloud platforms (Google Drive, OneDrive, GitHub) save documents safely onto remote redundant data centres so even a stolen laptop doesn’t wipe months of study! **Version History** lets team leaders inspect who changed which paragraph and restore yesterday’s clean draft in two clicks.',
    tblHeaders: ['Cloud Feature', 'Team Benefit', 'Risk When Ignored'],
    tblRows: [
      ['Version History', 'Roll back accidental deletions cleanly', 'Rewriting lost 8-page report from scratch'],
      ['Comment Suggestions', 'Review teammate text without overwriting', 'Angry deletion wars inside shared files'],
      ['Auto-Sync', 'Updates phone and lab PC automatically', 'Emailing 6 conflicting "Final_Final_v2.docx" files']
    ],
    sec2: 'Always check `"Available Offline"` on key revision PDFs before travelling to areas with patchy mobile data.',
    takeaways: [
      'Cloud Version History protects collaborative teams against accidental overwrites.',
      'Mark priority revision sheets Available Offline before leaving reliable Wi-Fi.'
    ],
    qs: [
      { q: 'If a teammate accidentally erases two pages in a shared cloud document yesterday, what feature recovers them without retyping?', opts: ['Print Preview', 'Version / Revision History', 'Screen Zoom', 'Incognito Tab'], ans: 1, exp: 'Cloud document logs track timestamped snapshots allowing instant restoration.' },
      { q: 'How can a student keep reading a cloud-hosted JSS 3 note smoothly inside a village lacking mobile signal?', opts: ['Delete the browser', 'Download or toggle "Make Available Offline" beforehand while connected', 'Turn brightness down', 'Rename PDF extension'], ans: 1, exp: 'Pre-caching copies the document into local encrypted app storage for offline access.' }
    ]
  },
  {
    w: 8,
    title: 'Sensors, Microcontrollers & Embedded Systems (IoT)',
    subs: ['Input Sensors (Temp, Ultrasonic, LDR Light)', 'Microcontrollers (Arduino / micro:bit)', 'Nigerian Smart Irrigation & Solar Telemetry'],
    sum: 'Exploring how real-world sensors feed microcontrollers powering automated farms, clinics, and smart classrooms.',
    sec1: 'The **Internet of Things (IoT)** links everyday sensors—like **soil-moisture probes** in tomato greenhouses or **LDR light sensors** turning security bulbs on at dusk—to tiny low-power **microcontrollers** (`micro:bit`, `Arduino`, `ESP32`). Sense -> Decide -> Actuate!',
    tblHeaders: ['Component', 'Role in Smart Farm / Home', 'Example Sensor / Actuator'],
    tblRows: [
      ['Input Sensor', 'Converts physical environment to voltage', 'DHT11 Humidity, Soil Moisture, LDR Light'],
      ['Microcontroller', 'Runs embedded loop reading & checking limits', 'IF moisture < 30% -> trigger pump relay'],
      ['Actuator', 'Executes physical real-world action', 'Water pump relay, Servo gate, Alarm buzzer']
    ],
    sec2: 'Automated drip-irrigation sensors water poultry cooling pads and garden beds right at dawn without human forgetfulness!',
    takeaways: [
      'IoT loops follow Sense -> Process -> Actuate cycles using sensors, microcontrollers, and actuators.',
      'Soil-moisture and light sensors bring low-cost automation to Nigerian horticulture and solar safety.'
    ],
    qs: [
      { q: 'In an automated greenhouse watering loop ("Sense -> Decide -> Actuate"), which component opens the physical water valve?', opts: ['LDR light sensor', 'Actuator (Solenoid valve / Pump relay)', 'Thermometer glass', 'Keyboard key'], ans: 1, exp: 'Sensors read conditions; actuators perform physical mechanical action.' },
      { q: 'Which microcontroller condition triggers a poultry cooling fan intelligently only during hot afternoons?', opts: ['IF temperature > 31°C THEN turn fan ON', 'Fan always OFF', 'IF year == 2020', 'Turn heater ON at 38°C'], ans: 0, exp: 'Threshold logic automates temperature response reliably.' }
    ]
  },
  {
    w: 9,
    title: 'E-Commerce, Digital Payments & FinTech Safety in Nigeria',
    subs: ['POS, USSD, Bank Transfer & Card Tokenization', 'Checking Merchant Verification Before Paying', 'Dispute Resolution & Protecting ATM PIN/CVV'],
    sum: 'Understanding how Nigeria’s digital payments clear cleanly and avoiding online shopping or USSD traps.',
    sec1: 'Nigeria leads Africa in mobile fintech (**NIP instant transfers, USSD `*...#`, POS terminals, virtual cards**)! Keep transactions safe: **NEVER share your 3-digit card CVV or OTP**, enable transaction limits, buy online strictly from verified HTTPS merchants with real return policies, and avoid suspicious "send 50% deposit upfront to personal account" strangers.',
    tblHeaders: ['Payment Safety Rule', 'Protects Against', 'Never Expose'],
    tblRows: [
      ['Guard 3-Digit CVV & PIN', 'Unauthorized card cloning online', 'Back-of-card CVV photo on WhatsApp!'],
      ['Dedicated Low-Limit Spend Card', 'Full savings loss on unfamiliar sites', 'Never link main family savings directly'],
      ['Verify Bank Balance Directly', 'Fake transfer alert screenshot scams', 'Confirm actual ledger before handing goods']
    ],
    sec2: 'If a debit card goes missing, immediately freeze it inside the mobile app or call your bank’s 24/7 hotline—don’t wait until Monday morning!',
    takeaways: [
      'Never share ATM PINs, 3-digit card CVV codes, or bank OTPs with anyone.',
      'Confirm settled bank balances in-app before accepting screenshot "alerts".'
    ],
    qs: [
      { q: 'Which three numbers printed on the back of a debit card authorize online purchases and must NEVER be photographed or sent in chats?', opts: ['Bank Sort Code', 'CVV (Card Verification Value)', 'Branch Street Number', 'Current Year'], ans: 1, exp: 'Exposing card number + expiry + CVV lets fraudsters charge accounts online.' },
      { q: 'What immediate step protects funds best if a parent notices an unauthorized debit alert or misplaced ATM card?', opts: ['Wait 7 days politely', 'Freeze/block the card immediately inside the bank app or official hotline', 'Post card photo online', 'Delete banking SMS'], ans: 1, exp: 'Instant card blocking stops further unauthorized withdrawals.' }
    ]
  },
  {
    w: 10,
    title: 'Intellectual Property, Software Licences & Ethics of AI Tools',
    subs: ['Copyright, Plagiarism & Citing Digital Sources', 'Open-Source Licences vs Proprietary Software', 'Using AI Responsibly for Study Without Cheating'],
    sum: 'Practising honest academic citation, understanding open-source sharing, and using AI ethically as a tutor—not a ghostwriter.',
    sec1: 'Copying a website essay word-for-word and slapping your name atop it is **plagiarism**—dishonest academically and harmful to your own skill growth! Meanwhile, **Open-Source software** (Linux, Python, Scratch) powers the modern world because builders share code openly under fair licences. When studying with AI, ask it to *quiz you or explain tough steps*—never submit AI text unedited as original homework!',
    tblHeaders: ['Ethics Contrast', 'Dishonest Shortcut', 'Responsible Mastery'],
    tblRows: [
      ['Web Research', 'Copy-paste entire article without credit', 'Summarize in your own words + cite URL'],
      ['AI Study Tools', 'Paste essay prompt -> print unverified answer', 'Ask AI for analogies, check facts against NERDC book, write yourself'],
      ['Software Apps', 'Download cracked malware-infected installers', 'Choose clean Open-Source (LibreOffice/VS Code) or licensed apps']
    ],
    sec2: 'Notice a hidden danger of "cracked free paid software": hackers frequently hide credential-stealing malware inside pirated installers!',
    takeaways: [
      'Open-source tools like Python and Linux provide free, transparent, malware-free alternatives to risky pirated downloads.',
      'AI study helpers accelerate understanding when verified carefully and never substituted for your own writing.'
    ],
    qs: [
      { q: 'Why do security engineers strongly warn against downloading pirated "cracked" paid software from random websites?', opts: ['Fonts change to serif', 'Pirated cracks frequently bundle hidden spyware or ransomware that steals saved passwords', 'Hard drives spin backwards', 'Windows becomes Linux'], ans: 1, exp: 'Free legal open-source apps eliminate malware risk cleanly.' },
      { q: 'Which use of AI study assistants demonstrates true academic integrity for a JSS 3 project?', opts: ['Copy-pasting an unverified AI essay word for word', 'Asking AI to explain a hard physics concept step-by-step, checking facts in textbooks, and writing your own report', 'Submitting fabricated citations', 'Generating fake experiment photos'], ans: 1, exp: 'Using AI as a patient tutor strengthens genuine comprehension.' }
    ]
  },
  {
    w: 11,
    title: 'BECE Digital Technologies Past-Question Clinic',
    subs: ['Spreadsheet Formulas & HTML Tag Drills', 'Hardware, Networking & Cyber Safety Scenarios', 'Timing BECE Objective Items Cleanly'],
    sum: 'Sharpening exam precision across spreadsheets, HTML, Python, database keys, and cyber hygiene for BECE.',
    sec1: 'BECE Digital Technologies questions test crisp practical precision: trace **`=SUM` / `=IF`**, remember **`Primary Keys` disallow duplicates**, check **HTML closing tags (`</h1>`)**, and distinguish **Logic vs Syntax errors**. Let’s drill classic BECE traps cleanly!',
    tblHeaders: ['High-Yield Topic', 'Frequent Exam Trap', 'Exact Truth'],
    tblRows: [
      ['Excel Cell Ref', 'Confusing Row (number) vs Column (letter)', 'B5 = Column B, Row 5 ($B$5 = Absolute)'],
      ['Database Terms', 'Mixing Record vs Field', 'Row = Record; Column = Field; Unique ID = Primary Key'],
      ['Python Types', 'Assuming input() gives a number', 'input() ALWAYS gives str -> wrap int() for math']
    ],
    sec2: 'Double-check every HTML and Python snippet mentally line by line—spotted punctuation saves instant marks!',
    takeaways: [
      'Distinguish clearly between Row (Record) vs Column (Field) and Relative (B5) vs Absolute ($B$5) references.',
      'Remember input() always returns string text in Python until explicitly cast to int() or float().'
    ],
    qs: [
      { q: 'In a spreadsheet formula, which expression correctly calculates the arithmetic mean of marks from cell C2 through C15?', opts: ['=ADD(C2-C15)', '=AVERAGE(C2:C15)', 'MEAN[C2,C15]', '=SUM(C2/C15)'], ans: 1, exp: 'AVERAGE(start:end) computes mean across continuous ranges starting with =.' },
      { q: 'In a school student table, what column design best satisfies Primary Key rules?', opts: ['House_Colour', 'Unique Admission_Number (never empty or duplicated)', 'Age_In_Years', 'Favorite_Meal'], ans: 1, exp: 'Admission_Number guarantees uniqueness across every student.' }
    ]
  },
  {
    w: 12,
    title: 'JSS 3 Capstone Portfolio & Transition to SS 1 Python',
    subs: ['Showcasing Spreadsheet + Styled HTML5 Page', 'Bridging JSS Logic to SS 1 Python Automation', 'BECE Confidence Checklist'],
    sum: 'Wrapping up JSS 3 Digital Technologies with an integrated HTML/CSS/Spreadsheet portfolio and SS 1 bridge.',
    sec1: 'Congratulations on completing Junior Secondary **Digital Technologies**! From Term 2’s spreadsheets, HTML/CSS styling, database primary keys, and first typed Python lines—plus Term 1/3 foundations—you enter **SS 1** ready to write full Python functions, build relational SQL tables, and explore AI systems.',
    tblHeaders: ['Skill Completed (JSS)', 'Mastered Tool', 'Next Horizon (SS 1–3)'],
    tblRows: [
      ['Tabular Analysis', 'Spreadsheets (=IF, $E$1, Charts)', 'SQL Databases & Data Visualization'],
      ['Web Authoring', 'HTML5 + CSS Box Model', 'Full Responsive Web Apps & APIs'],
      ['Programming & IoT', 'Flowcharts -> Scratch -> Python Basics', 'Python Lists, Functions & ML Literacy']
    ],
    sec2: 'Export your favourite HTML page and spreadsheet summary into a neat PDF portfolio for parents and SS 1 teachers!',
    takeaways: [
      'Spreadsheets, HTML/CSS, Databases, Python basics, and IoT sensors form a cohesive digital toolkit.',
      'Strong JSS foundations unlock effortless mastery of SS 1 Python functions and SQL databases.'
    ],
    qs: [
      { q: 'Which three technologies pair cleanly to structure a web page, style its spacing, and compute school grade summaries?', opts: ['HTML (structure), CSS (styling), Spreadsheets/Python (calculation logic)', 'Paintbrush, Notepad only, Hammer', 'RAM, Battery, Printer', 'ZIP, MP3, Joystick'], ans: 0, exp: 'HTML structures content, CSS controls layout/theme, and Python/Spreadsheets process numerical logic.' },
      { q: 'Which habit matters most as JSS 3 graduates move into Senior Secondary coding and cloud projects?', opts: ['Memorizing passwords as "1234"', 'Practising clean problem decomposition, daily incremental testing, and ethical digital citizenship', 'Copying uncredited essays', 'Avoiding backups'], ans: 1, exp: 'Methodical engineering discipline and integrity scale smoothly into advanced computing.' }
    ]
  }
];

export const DIGITAL_TECH_JSS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('digtech', 'Digital Technologies', 'JSS 1', '2nd Term', JSS1_T2),
  ...buildTermTopics('digtech', 'Digital Technologies', 'JSS 2', '2nd Term', JSS2_T2),
  ...buildTermTopics('digtech', 'Digital Technologies', 'JSS 3', '2nd Term', JSS3_T2)
];
