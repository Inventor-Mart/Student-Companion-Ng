import { CurriculumTopic } from '../types';
import { buildTermTopics, NerdcWeekSpec } from './nerdc2025LessonBuilder';

const SS1_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Python Programming Fundamentals, Data Types & Control Flow',
    subs: ['Variables, Strings, Ints, Floats & Booleans', 'Conditional Branching (if / elif / else)', 'For Loops, While Loops & Functions', 'WAEC Grade Classifier Script'],
    sum: 'Senior secondary Python coding foundations covering core data types, control flow, and modular functions.',
    sec1: '**Python** drives Nigerian fintech back-ends, data science, and AI research because of its crisp readable syntax. Distinguish **four core scalar types**: `str` (`"Lagos"`), `int` (`85`), `float` (`3.14`), and `bool` (`True`/`False`), and encapsulate repeated logic cleanly inside reusable **`def` functions**.',
    tblHeaders: ['Python Type', 'Example Value', 'Common Pitfall'],
    tblRows: [
      ['int vs float', '42 vs 42.0', 'Single slash / always produces float in Python 3'],
      ['str (String)', '"SS 1"', 'Forgetting quotes causes NameError'],
      ['bool (Boolean)', 'True / False', 'Must capitalize initial T and F in Python']
    ],
    sec2: 'Notice how `elif` evaluates mutually exclusive branches from top to bottom—put the highest threshold (`>= 75` for `A1`) first so `>= 50` doesn’t swallow `85` early!',
    diagram: 'digital-tech-logic-flow',
    codeBlock: ['```python', 'def classify_waec_grade(score):', '    if score >= 75:', '        return "A1"', '    elif score >= 60:', '        return "B3"', '    elif score >= 50:', '        return "C6"', '    return "Review"', '', 'print(classify_waec_grade(78))  # Output: A1', '```'].join('\n'),
    takeaways: [
      'Indentation defines block scope inside Python functions, conditionals, and loops.',
      'Order elif thresholds carefully from strict/highest down to avoid earlier conditions shadowing higher scores.'
    ],
    qs: [
      { q: 'What value does the Python expression 15 / 3 evaluate to in Python 3?', opts: ['5 (int)', '5.0 (float)', '"15/3" (str)', 'Error'], ans: 1, exp: 'Standard division (/) in Python 3 always returns a float; // performs integer floor division.' },
      { q: 'In classify_waec_grade(), why must "if score >= 75" appear BEFORE "elif score >= 50"?', opts: ['Alphabetical order', 'Otherwise score 85 matches >= 50 first and wrongly returns C6 instead of A1', 'Python forbids 75 second', 'Speeds up RAM'], ans: 1, exp: 'If/elif stops at the first matching True condition.' }
    ]
  },
  {
    w: 2,
    title: 'Lists, Tuples & Iteration in Python',
    subs: ['Zero-Indexed Lists & .append() Methods', 'For-In Loops Over Student Marks', 'Immutable Tuples vs Mutable Lists'],
    sum: 'Storing ordered collections of marks and items cleanly using Python lists, indexing, and loops.',
    sec1: 'Real programs process hundreds of values without creating `score1, score2... score99`! A **Python List (`[...]`)** holds an ordered mutable collection indexed starting from **`0`**: `scores[0]` reads the first item and `scores[-1]` reads the last item! Use **Tuples (`(...)`)** for fixed unchangeable coordinates.',
    tblHeaders: ['Structure', 'Syntax & Mutability', 'Best Example'],
    tblRows: [
      ['List', '["Math", "Physics"] (Mutable)', 'Dynamic shopping cart or attendance roll'],
      ['Tuple', '(6.5244, 3.3792) (Immutable)', 'Fixed Lagos GPS coordinates'],
      ['for item in list', 'Clean direct traversal', 'Summing all 40 class test marks']
    ],
    sec2: 'Remember `len(scores)` returns item count cleanly without hardcoding magic numbers like `40`!',
    codeBlock: ['```python', 'marks = [72, 85, 64, 91]', 'total = 0', 'for m in marks:', '    total += m', 'print("Mean:", total / len(marks))', '```'].join('\n'),
    takeaways: [
      'Python lists use 0-based indexing and support dynamic updates via .append() and .pop().',
      'Use immutable tuples for fixed constants that should never accidentally mutate mid-program.'
    ],
    qs: [
      { q: 'Given crops = ["Yam", "Cassava", "Cocoa", "Millet"], what does crops[2] return in Python?', opts: ['"Yam"', '"Cassava"', '"Cocoa"', '"Millet"'], ans: 2, exp: 'Zero-based indexing gives 0=Yam, 1=Cassava, 2=Cocoa.' },
      { q: 'Which Python collection prevents accidental modification after creation?', opts: ['List ([...])', 'Tuple ((...))', 'Dictionary ({...})', 'Dynamic array'], ans: 1, exp: 'Tuples are immutable sequences.' }
    ]
  },
  {
    w: 3,
    title: 'Dictionaries, Sets & String Manipulation',
    subs: ['Key-Value Lookups With Dictionaries', 'Unique Collections Using Sets', 'Useful String Methods (.strip(), .lower(), .split())'],
    sum: 'Mapping student IDs to profiles instantly via Python Dictionaries and cleaning messy user strings.',
    sec1: 'When searching a name or phone number across 5,000 students, scanning a list one by one slows down—a **Dictionary (`{"STU-01": 88}`)** maps unique **Keys** directly to **Values** in instant constant time! Clean user input cleanly with `.strip().lower()` so `" Lagos "` matches `"lagos"`.',
    tblHeaders: ['Type / Method', 'Behaviour', 'Practical Use'],
    tblRows: [
      ['dict {"k": v}', 'Key-to-value lookup map', 'Mapping subject code -> credit unit'],
      ['set {a, b}', 'Unordered unique elements', 'Deduplicating repeated student tags'],
      ['.strip().split(",")', 'Trims whitespace & splits CSV line', 'Parsing comma-separated records cleanly']
    ],
    sec2: 'Safely use `scores.get("Ade", 0)` instead of `scores["Ade"]` when a key might be missing—`.get()` avoids `KeyError` crashes cleanly!',
    codeBlock: ['```python', 'student_scores = {"Amina": 88, "Chidi": 79}', 'print(student_scores.get("Tunde", "Not graded yet"))', 'raw = "  Lagos,Abuja,Kano  "', 'cities = raw.strip().split(",")', '```'].join('\n'),
    takeaways: [
      'Dictionaries store fast Key -> Value pairs ideal for profiles, phonebooks, and frequency counts.',
      'Always clean user input with .strip() and .lower() before equality comparisons.'
    ],
    qs: [
      { q: 'Which Python data structure automatically removes duplicate entries such as repeated subject tags?', opts: ['List', 'Tuple', 'Set', 'String'], ans: 2, exp: 'Mathematical Sets store strictly unique elements.' },
      { q: 'Why is calling student_scores.get("Kofi", 0) safer than student_scores["Kofi"]?', opts: ['Runs 10x hotter', 'Returns fallback 0 gracefully instead of crashing with KeyError if "Kofi" is absent', 'Converts values to strings', 'Deletes dictionary keys'], ans: 1, exp: '.get() provides safe default fallback values on missing keys.' }
    ]
  },
  {
    w: 4,
    title: 'File Handling (CSV/TXT) & Exception Safety (try/except)',
    subs: ['Reading & Appending Files With Context Managers (with open)', 'Parsing CSV Student Ledgers', 'Catching Bad User Inputs With try/except'],
    sum: 'Persisting program data reliably to files and gracefully handling invalid user entries.',
    sec1: 'RAM vanishes when Python exits—saving results to disk keeps records alive! Always open files using **`with open("notes.txt", "a") as f:`** so Python closes the file safely even if an error interrupts. Wrap risky numeric parsing inside **`try / except ValueError:`** so typing `"abc"` prints a friendly prompt instead of crashing!',
    tblHeaders: ['File Mode', 'Action', 'Caution'],
    tblRows: [
      ['"r"', 'Read existing file', 'Raises FileNotFoundError if absent'],
      ['"w"', 'Write fresh (OVERWRITES old!)', 'Careful—wipes previous contents immediately'],
      ['"a"', 'Append safely to end', 'Best for daily attendance & log files']
    ],
    sec2: 'Prefer `"a"` (append) for ongoing logs, and sanitize inputs calmly inside `try / except` loops.',
    codeBlock: ['```python', 'try:', '    age = int(input("Enter age: "))', 'except ValueError:', '    print("Please enter digits only, e.g. 15.")', '```'].join('\n'),
    takeaways: [
      'Using "with open(...)" guarantees automatic file closing and buffer flushing.',
      'try/except blocks keep programs resilient against invalid user input or missing files.'
    ],
    qs: [
      { q: 'What dangerous mistake occurs if a daily sales logger opens its existing ledger file in "w" mode instead of "a" mode?', opts: ['File turns read-only', 'Mode "w" truncates and erases all previous days’ saved records immediately', 'Memory leaks forever', 'CPU stops'], ans: 1, exp: 'Write mode ("w") overwrites existing files; Append ("a") preserves prior rows.' },
      { q: 'Which block catches typing letters like "ten" when Python executes int(input(...))?', opts: ['for / in', 'try / except ValueError', 'def / return', 'import math'], ans: 1, exp: 'Exception handling prevents unhandled crashes on bad input.' }
    ]
  },
  {
    w: 5,
    title: 'Digital Logic, Boolean Algebra & Binary Arithmetic',
    subs: ['Binary Addition Rules (1 + 1 = 10₂)', 'Two’s Complement Representation of Negatives', 'De Morgan’s Laws Simplifying Code Conditions'],
    sum: 'Connecting low-level binary addition and two’s complement negatives with Boolean simplification laws.',
    sec1: 'Inside CPU adders, binary addition follows four crisp rules: `0+0=0`, `0+1=1`, `1+1=0 carry 1` (`10₂`), and `1+1+1=1 carry 1` (`11₂`). Meanwhile, **De Morgan’s Laws** let programmers simplify messy negated conditions: **`NOT(A AND B) == (NOT A) OR (NOT B)`**!',
    tblHeaders: ['Law / Rule', 'Formula', 'Practical Meaning'],
    tblRows: [
      ['Binary Carry', '1 + 1 = 10₂ (0, carry 1)', 'Carry propagates leftward column by column'],
      ['Overflow Error', 'Result exceeds fixed 8-bit max (255)', 'Needs larger 16/32-bit integer register'],
      ['De Morgan 1', '!(A && B) == !A || !B', 'Not (tall AND fast) = not tall OR not fast']
    ],
    sec2: 'Trace `0101₂ (5) + 0011₂ (3)` column by column right-to-left to verify it yields `1000₂ (8)` cleanly!',
    takeaways: [
      'Binary 1 + 1 equals 0 with a carry of 1 into the next higher place column.',
      'De Morgan’s Laws convert negated compound AND/OR expressions accurately.'
    ],
    qs: [
      { q: 'What is the binary sum of 0101₂ (5) + 0011₂ (3)?', opts: ['0110₂', '1000₂ (8)', '1010₂', '0111₂'], ans: 1, exp: 'Carrying rightward-to-leftward yields 1000₂ = 8 in Base-10.' },
      { q: 'According to De Morgan’s Law, which expression is logically identical to NOT(isRaining OR isFlooded)?', opts: ['(NOT isRaining) OR (NOT isFlooded)', '(NOT isRaining) AND (NOT isFlooded)', 'isRaining AND isFlooded', 'NOT isRaining'], ans: 1, exp: 'Negating an OR flips it to AND of individual negations.' }
    ]
  },
  {
    w: 6,
    title: 'CPU Fetch-Execute Cycle, Clock Speed & Registers',
    subs: ['Von Neumann Architecture (Memory Holds Code & Data)', 'Fetch–Decode–Execute Loop', 'Program Counter, MAR, MDR & Cache Speed'],
    sum: 'Opening the Von Neumann CPU architecture to see how instructions fetch, decode, and execute billions of times per second.',
    sec1: 'Every modern laptop follows the **Von Neumann Stored-Program Architecture**: instructions and data reside together in RAM. Billions of times every second, the CPU runs **Fetch** (PC -> MAR -> fetch from RAM into MDR/CIR), **Decode** (Control Unit interprets opcode), and **Execute** (ALU computes or writes back)!',
    tblHeaders: ['CPU Component / Register', 'Exact Duty', 'Speed Hierarchy'],
    tblRows: [
      ['Program Counter (PC)', 'Holds address of NEXT instruction', 'Instant nanosecond CPU register'],
      ['ALU', 'Performs +, -, *, comparisons (>, ==)', 'Core execution unit'],
      ['L1/L2 Cache', 'Ultra-fast SRAM beside CPU cores', 'Bridges blazing CPU and slower DRAM']
    ],
    sec2: 'Why does a 3.2 GHz quad-core CPU with 8 MB Cache beat a 3.6 GHz CPU with tiny cache on real apps? **L2/L3 Cache** keeps hot instructions nearby so cores don’t stall waiting for RAM!',
    takeaways: [
      'The Fetch–Decode–Execute cycle continuously pulls, interprets, and runs instructions from RAM.',
      'Larger CPU Cache and multiple cores often matter more for real workloads than raw clock GHz alone.'
    ],
    qs: [
      { q: 'Which CPU register specifically tracks the memory address of the NEXT instruction awaiting fetch?', opts: ['ALU', 'Program Counter (PC)', 'Sound Card', 'Hard Disk Sector'], ans: 1, exp: 'The Program Counter increments step-by-step (or jumps on branches/loops).' },
      { q: 'Why does fast CPU L1/L2 Cache dramatically boost application responsiveness?', opts: ['Cools laptops silently', 'Stores frequently accessed instructions right next to cores, slashing RAM wait stalls', 'Increases monitor inches', 'Replaces SSD permanent storage'], ans: 1, exp: 'SRAM cache runs vastly faster than distant main DRAM.' }
    ]
  },
  {
    w: 7,
    title: 'Web Engineering II: CSS Flexbox & Responsive Mobile Design',
    subs: ['Mobile-First Viewport Thinking for Nigerian Smartphones', 'CSS Flexbox (display: flex, justify-content, gap)', 'Media Queries Adapting Phones vs Laptops'],
    sum: 'Laying out clean, responsive interfaces that adapt gracefully from 360px phones to classroom desktops.',
    sec1: 'Over 80% of Nigerian learners browse on smartphones—never design cramped fixed `1200px` desktop tables that force horizontal scrolling! **CSS Flexbox** aligns cards seamlessly into rows on laptops and stacks cleanly on small screens using `@media (min-width: 768px)` and `flex-wrap: wrap`.',
    tblHeaders: ['Flexbox Property', 'Controls', 'Typical Value'],
    tblRows: [
      ['display: flex', 'Turns container into flexible row/col', 'Flex parent wrapper'],
      ['justify-content', 'Alignment along main axis', 'space-between / center'],
      ['gap', 'Clean breathing room between cards', '16px']
    ],
    sec2: 'Keep tap targets at least **`44px` tall** on mobile so thumbs tap quiz answers effortlessly without fat-finger misses!',
    codeBlock: ['```css', '.subject-grid {', '  display: flex;', '  flex-wrap: wrap;', '  gap: 16px;', '}', '```'].join('\n'),
    takeaways: [
      'Mobile-first CSS layouts with Flexbox wrap seamlessly without ugly horizontal scrollbars.',
      'Minimum 44px touch target heights ensure comfortable smartphone navigation.'
    ],
    qs: [
      { q: 'Which CSS declaration allows Flex child cards to drop neatly onto a second row instead of overflowing narrow phone screens?', opts: ['color: wrap', 'flex-wrap: wrap', 'border-radius: 999px', 'position: static'], ans: 1, exp: 'flex-wrap: wrap moves overflowing cards cleanly to new lines.' },
      { q: 'Why should mobile-friendly interactive quiz buttons maintain at least ~44px height?', opts: ['Saves server power', 'Ensures accurate comfortable finger tapping without accidental mis-taps', 'Disables keyboard focus', 'Hides typography'], ans: 1, exp: 'Adequate touch targets match ergonomic human fingertip size.' }
    ]
  },
  {
    w: 8,
    title: 'JavaScript Basics: Bringing Web Pages Alive',
    subs: ['DOM Selection (document.querySelector)', 'Event Listeners (click, input)', 'Dynamic Score & Quiz Feedback Updates'],
    sum: 'Connecting interactive JavaScript event listeners to HTML elements for live client-side feedback.',
    sec1: 'While HTML defines structure and CSS styles it, **JavaScript** supplies live behaviour inside the browser! Using **`document.querySelector`** and **`.addEventListener("click", ...)`**, a web page updates quiz feedback, checks form errors, and toggles dark mode instantaneously without refreshing the server.',
    tblHeaders: ['DOM Method', 'Role', 'Example'],
    tblRows: [
      ['querySelector("#id")', 'Finds matching HTML node', 'const btn = document.querySelector("#submit")'],
      ['addEventListener', 'Reacts to click/submit/input', 'btn.addEventListener("click", checkAns)'],
      ['textContent =', 'Safely updates visible text', 'msg.textContent = "Score: 10/10"']
    ],
    sec2: 'Security habit: prefer **`.textContent`** over `.innerHTML` when displaying user-typed text so malicious `<script>` tags cannot inject Cross-Site Scripting (XSS)!',
    codeBlock: ['```javascript', 'const btn = document.querySelector("#checkBtn");', 'btn.addEventListener("click", () => {', '  document.querySelector("#status").textContent = "Answer Checked!";', '});', '```'].join('\n'),
    takeaways: [
      'JavaScript manipulates the DOM dynamically via querySelector and event listeners.',
      'Using textContent rather than raw innerHTML protects against XSS script injection.'
    ],
    qs: [
      { q: 'Why is assigning user-entered names via element.textContent safer than element.innerHTML?', opts: ['textContent uses bigger fonts', 'textContent treats input strictly as harmless plain text, blocking injected <script> tags (XSS)', 'innerHTML deletes CSS', 'textContent uploads to servers'], ans: 1, exp: 'textContent escapes HTML syntax automatically preventing Cross-Site Scripting.' },
      { q: 'Which browser language executes client-side click handlers and live DOM updates?', opts: ['SQL', 'JavaScript', 'CSS', 'CSV'], ans: 1, exp: 'JavaScript runs natively inside web browsers for client interactivity.' }
    ]
  },
  {
    w: 9,
    title: 'Version Control With Git & Team Collaboration',
    subs: ['Why "Final_v2_REALLYFINAL" Fails Teams', 'Git Commit History, Branches & Pull Requests', 'Resolving Merge Conflicts Calmly'],
    sum: 'Tracking code changes safely with Git commits, feature branches, and collaborative pull requests.',
    sec1: 'When 4 classmates build a school portal together, emailing zip folders creates chaos! **Git** records exact snapshots (**commits**) with helpful messages (`"Fix WAEC grade threshold"`). Working on separate **branches** lets Alice build the quiz timer while Musa polishes CSS safely before merging cleanly.',
    tblHeaders: ['Git Command', 'Action', 'Best Habit'],
    tblRows: [
      ['git status', 'Inspects modified untracked files', 'Check before every commit'],
      ['git commit -m "..."', 'Saves milestone snapshot locally', 'Commit small working features frequently'],
      ['Branch + Pull Request', 'Isolated workspace + Peer review', 'Have 1 teammate review code before main merge']
    ],
    sec2: 'NEVER commit secret API passwords or `.env` keys into public GitHub repositories—automated bots scan public repos within seconds!',
    takeaways: [
      'Git commits preserve clean reversible history across collaborative software teams.',
      'Never commit private API keys, passwords, or .env secrets into version control.'
    ],
    qs: [
      { q: 'Why do developers create separate Git feature branches before editing a live working application?', opts: ['Branches double CPU RAM', 'New experiments stay isolated cleanly until tested and reviewed before merging to main', 'Git deletes old files', 'Main cannot hold CSS'], ans: 1, exp: 'Branch isolation keeps main stable while enabling parallel teamwork.' },
      { q: 'What critical security risk happens if a developer pushes an .env file containing database passwords to a public GitHub repository?', opts: ['Fonts turn serif', 'Anyone—including automated scanner bots—can harvest the secret credentials immediately', 'Git turns off commits', 'File shrinks to 0 KB'], ans: 1, exp: 'Keep secrets strictly outside version control using .gitignore and server env variables.' }
    ]
  },
  {
    w: 10,
    title: 'Software Testing, Edge Cases & Documentation',
    subs: ['Unit Tests vs Integration Tests', 'Normal, Boundary & Erroneous Test Data', 'Writing Clear README Setup Guides'],
    sum: 'Verifying code reliability systematically with Normal, Boundary, and Erroneous test plans.',
    sec1: 'Untested software breaks on presentation day! Build a 3-category test plan for every script: **Normal Data** (`score = 68`), **Boundary Data** (`0`, `50`, `100`), and **Erroneous Data** (`-5`, `105`, `"hello"`). Pair tests with a clean `README.md` explaining setup in 3 lines.',
    tblHeaders: ['Test Category', 'For Valid Score (0–100)', 'Expected Handling'],
    tblRows: [
      ['Normal', '74', 'Prints grade "B2" smoothly'],
      ['Boundary', '0, 50, 100', 'Exact edge transitions match rules'],
      ['Erroneous / Invalid', '-12, 130, "eighty"', 'Rejects politely without crashing']
    ],
    sec2: 'Writing automated `assert classify_waec_grade(75) == "A1"` checks re-verifies 20 scenarios in 10 milliseconds after every code edit!',
    takeaways: [
      'Always test Normal, Boundary (edges), and Erroneous (invalid) inputs systematically.',
      'Automated assertions catch accidental regressions immediately after edits.'
    ],
    qs: [
      { q: 'For a school age field accepting integers 10 to 19 inclusive, which input tests an "Erroneous" (invalid) case?', opts: ['14', '10', '19', '"fifteen" or 250'], ans: 3, exp: 'Erroneous data deliberately violates expected range or type rules to test error handling.' },
      { q: 'Why do engineering teams automate small unit assertions alongside manual clicking?', opts: ['Uses more electricity', 'Automatically catches silent bugs in old functions whenever new code edits land', 'Replaces keyboards', 'Hides errors'], ans: 1, exp: 'Automated regression checks verify old logic stays unbroken.' }
    ]
  },
  {
    w: 11,
    title: 'Nigerian Tech Ecosystem & Digital Careers',
    subs: ['Fintech, EdTech, AgriTech & HealthTech Hubs in Nigeria', 'Roles: Frontend, Backend, QA, Product Design & DevOps', 'Building a Real GitHub/School Portfolio Early'],
    sum: 'Exploring thriving Nigerian software sectors and concrete career pathways from SS 1 onward.',
    sec1: 'Nigeria’s digital sector—spanning fintech infrastructure, e-learning, drone soil-mapping, and health logistics—employs engineers working locally and remotely worldwide! Whether drawn to **UI/Product Design** (empathy + layout), **Backend/Database** (Python/SQL speed), **QA Testing**, or **Cybersecurity**, a real mini-project portfolio beats empty buzzwords.',
    tblHeaders: ['Tech Role', 'Primary Focus', 'Start Practising Today'],
    tblRows: [
      ['UI / Frontend Dev', 'Accessible HTML, CSS & JS interfaces', 'Redesign school timetable cleanly for mobile'],
      ['Backend / Data Eng', 'Python APIs, SQL integrity & speed', 'Build CSV grade analyzer in Python'],
      ['Security / QA Analyst', 'Finding edge-case flaws & hardening auth', 'Test forms with boundary & invalid cases']
    ],
    sec2: 'Three modest finished projects documented cleanly in a folder beat twenty half-started abandoned templates!',
    takeaways: [
      'Real shipped mini-projects prove coding capability far stronger than memorizing definitions alone.',
      'Tech teams thrive across diverse specialties from UI design and QA testing to Python backends.'
    ],
    qs: [
      { q: 'Which specialist primarily designs user-friendly mobile flows, accessible layouts, and intuitive wireframes before engineering starts?', opts: ['Database Administrator', 'Product / UI-UX Designer', 'Cable Crimper', 'Payroll Clerk'], ans: 1, exp: 'UI/UX designers craft usable, accessible interfaces grounded in user needs.' },
      { q: 'Why does building two small finished, tested school tools boost an SS student’s readiness more than merely watching 40 hours of videos?', opts: ['Videos erase screens', 'Hands-on building forces real debugging, edge-case handling, and durable mastery', 'Teachers forbid videos', 'Monitors stop working'], ans: 1, exp: 'Active building converts passive familiarity into applied problem-solving skill.' }
    ]
  },
  {
    w: 12,
    title: 'SS 1 Digital Technologies Capstone & Term 2 Mastery',
    subs: ['Python Functions, Dicts & File Safety Review', 'Von Neumann CPU & De Morgan Logic Check', 'CSS Flexbox, JS DOM & Git Workflow'],
    sum: 'Consolidating SS 1 Term 2 Python, CPU architecture, responsive web, and testing foundations.',
    sec1: 'Amazing progress through SS 1 Term 2! You built modular **Python scripts** with lists, dicts, `with open`, and `try/except`; unlocked CPU **Fetch–Decode–Execute**; styled **Flexbox + DOM JS** cleanly; and tested via **Git** & edge cases. Term 3 and SS 2 await with full **SQL Databases & Networking**!',
    tblHeaders: ['Domain', 'Core SS 1 Anchor', 'Common Trap Cleared'],
    tblRows: [
      ['Python', 'def, list[0], dict.get(), try/except', '"a" appends safely; int() converts input'],
      ['Architecture & Logic', 'PC -> MAR -> MDR; De Morgan laws', 'Cache bridges CPU and RAM speeds'],
      ['Web & Engineering', 'Flexbox wrap; textContent; Normal/Edge tests', 'Never commit secrets to Git']
    ],
    sec2: 'Review your Python function snippets and Boolean truth laws ahead of Term 2 terminal papers!',
    takeaways: [
      'Modular Python functions, safe file I/O, and exception handling produce dependable real-world utilities.',
      'Solid hardware, web DOM, and testing foundations prepare SS 1 learners cleanly for SQL and Networks in SS 2.'
    ],
    qs: [
      { q: 'Which Python combination safely reads a text score from keyboard input without crashing on letters, and appends results to "log.txt"?', opts: ['input() directly in "w" mode', 'try/except ValueError around int(input(...)) + with open("log.txt", "a")', 'float("abc") without try', 'dict["missing"]'], ans: 1, exp: 'Safe parsing plus append-mode context management protects user data and prevents crashes.' },
      { q: 'Which sequence accurately orders the CPU Fetch–Decode–Execute loop?', opts: ['Execute first -> Decode -> Fetch', 'Fetch instruction from RAM via PC/MAR -> Decode opcode -> Execute via ALU/registers', 'Print -> Save -> Delete', 'Cache -> Keyboard -> Monitor'], ans: 1, exp: 'Instructions must be fetched from memory and decoded before execution.' }
    ]
  }
];

const SS2_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Computer Networks, Relational Databases & Cybersecurity Principles',
    subs: ['IP Addresses, DNS, Routers & Client-Server Model', 'Relational Tables, Primary Keys, Foreign Keys & SQL', 'Phishing, Ransomware, TLS & Two-Factor Auth', 'Nigeria Data Protection Act (NDPA) Privacy'],
    sum: 'Integrating internet routing (DNS/IP/TLS), structured SQL databases, and Nigerian data protection compliance.',
    sec1: 'Every click inside a school portal triggers three coordinated pillars: **(1) Networking** resolves domain names via **DNS** to IP addresses over **HTTPS/TLS** encrypted channels; **(2) Relational Databases** link normalized tables via **Primary & Foreign Keys** queried by **SQL**; and **(3) NDPA Security** protects user records against phishing and ransomware.',
    tblHeaders: ['Pillar', 'Key Mechanism', 'Real Security / Integrity Purpose'],
    tblRows: [
      ['DNS & TLS (HTTPS)', 'Domain -> IP lookup + encrypted tunnel', 'Stops public Wi-Fi eavesdropping & spoofing'],
      ['Primary & Foreign Keys', 'Unique row ID + linked parent table ID', 'Prevents orphaned marks or duplicate records'],
      ['NDPA Compliance', 'Minimal collection + informed consent', 'Guards student NIN, grades & phone numbers']
    ],
    sec2: 'Notice in SQL how `WHERE` filters rows BEFORE `ORDER BY` sorts top performers cleanly!',
    diagram: 'digital-tech-logic-flow',
    codeBlock: ['```sql', 'SELECT student_name, score', 'FROM exam_results', "WHERE subject = 'Digital Technologies' AND score >= 70", 'ORDER BY score DESC;', '```'].join('\n'),
    takeaways: [
      'DNS maps readable domains to IP addresses while TLS/HTTPS encrypts payloads in transit.',
      'Foreign Keys enforce valid cross-table links between Students and ExamResults.'
    ],
    qs: [
      { q: 'Which internet service automatically translates human domain names like "studentcompanion.com.ng" into numeric IP addresses?', opts: ['SQL', 'DNS (Domain Name System)', 'SMTP', 'USB'], ans: 1, exp: 'DNS acts as the internet’s distributed domain-to-IP directory.' },
      { q: 'In a normalized school database, how does the ExamResults table link safely back to a specific student row in Students?', opts: ['Repeat home addresses everywhere', 'Store student_id as a Foreign Key referencing Students.id Primary Key', 'Save screenshots in blobs', 'Sort alphabetically only'], ans: 1, exp: 'Foreign keys preserve referential integrity cleanly without duplicating personal details.' }
    ]
  },
  {
    w: 2,
    title: 'Database Normalization (1NF, 2NF, 3NF) & Schema Design',
    subs: ['Why Unnormalized Tables Cause Update Anomalies', '1NF Atomic Cells, 2NF Partial & 3NF Transitive Removal', 'Designing Clean 3-Table School Schemas'],
    sum: 'Eliminating duplicated data and update bugs by normalizing tables cleanly up to Third Normal Form (3NF).',
    sec1: 'Storing `"Maths, Physics, Biology"` inside ONE messy spreadsheet cell violates **1NF (First Normal Form)**! **Normalization** prevents update/deletion anomalies: **1NF** requires atomic single values per cell; **2NF** removes partial dependencies on composite keys; **3NF** ensures non-key fields depend ONLY on the key—never on another non-key column!',
    tblHeaders: ['Normal Form', 'Simple Check Rule', 'Violation Example'],
    tblRows: [
      ['1NF', 'Atomic single values + no repeating groups', 'Putting 3 phone numbers in one cell'],
      ['2NF', '1NF + every non-key column needs FULL composite key', 'Storing StudentName inside (StudentID, SubjectID) Grades table'],
      ['3NF', '2NF + zero non-key -> non-key transitive chains', 'Storing StateGovernor inside Student table via StateID']
    ],
    sec2: 'Remember the classic database oath: *"Every non-key column must depend on the key, the whole key (2NF), and nothing but the key (3NF)!"*',
    takeaways: [
      '1NF guarantees atomic single values per cell without repeating multi-item lists.',
      '3NF eliminates transitive duplication so changing a teacher’s office updates just one clean row.'
    ],
    qs: [
      { q: 'A Students table stores "Math, English, Bio" inside a single SubjectsEnrolled cell. Which normalization rule does this immediately violate?', opts: ['3NF only', 'First Normal Form (1NF) atomic-value requirement', 'HTTPS standard', 'ASCII rule'], ans: 1, exp: '1NF mandates one indivisible atomic value per column cell.' },
      { q: 'What problem does storing a State’s capital inside every single Student row cause before normalizing to 3NF?', opts: ['Faster drives', 'Redundant duplication and risk of inconsistent spellings during updates', 'Smaller tables', 'Automatic backups'], ans: 1, exp: 'Extracting States into their own table ensures one authoritative source of truth.' }
    ]
  },
  {
    w: 3,
    title: 'SQL Joins, Aggregations (COUNT, AVG, GROUP BY) & Mutations',
    subs: ['INNER JOIN Linking Students & Scores', 'GROUP BY Subject Averages & HAVING', 'Safe Parameterized INSERT / UPDATE Statements'],
    sum: 'Writing relational SQL JOIN queries, group summaries, and SQL-injection-safe updates.',
    sec1: 'Once tables are cleanly normalized in 3NF, **SQL `INNER JOIN`** recombines them cleanly on demand! Use **`GROUP BY`** with **`COUNT(*)`** and **`AVG(score)`** to produce instant school principal reports—and ALWAYS use **parameterized queries (`?` placeholders)** in backend code to block **SQL Injection** attacks!',
    tblHeaders: ['SQL Keyword', 'Action', 'Must-Know Safety'],
    tblRows: [
      ['INNER JOIN ... ON', 'Combines matching PK = FK rows across tables', 'Verify join condition to avoid huge Cartesian rows'],
      ['GROUP BY + AVG()', 'Summarizes metrics per category (e.g. per class)', 'Filter grouped results via HAVING, rows via WHERE'],
      ['Parameterized Query', 'Separates SQL code from user input string', 'Completely neutralizes SQL Injection (\' OR 1=1--)']
    ],
    sec2: 'ALWAYS check your **`WHERE`** clause before executing **`UPDATE`** or **`DELETE`**—forgetting `WHERE id = 42` wipes the entire table!',
    codeBlock: ['```sql', 'SELECT s.class_level, ROUND(AVG(r.score), 1) AS mean_score', 'FROM students s', 'INNER JOIN exam_results r ON s.id = r.student_id', 'GROUP BY s.class_level', 'HAVING AVG(r.score) >= 60;', '```'].join('\n'),
    takeaways: [
      'INNER JOIN connects normalized tables smoothly across matching Foreign-to-Primary keys.',
      'Parameterized SQL queries completely defeat SQL Injection vulnerabilities.'
    ],
    qs: [
      { q: 'Which SQL clause groups rows together so aggregate functions like AVG(score) compute per-subject averages?', opts: ['ORDER BY', 'GROUP BY', 'INSERT INTO', 'PRIMARY KEY'], ans: 1, exp: 'GROUP BY buckets rows sharing identical grouping keys before aggregation.' },
      { q: 'What dangerous vulnerability arises if a web form glues raw user input directly into SQL strings instead of using parameterized queries?', opts: ['CSS margin collapse', 'SQL Injection letting attackers bypass logins or dump database tables', 'Slow JPG loading', 'DNS timeout'], ans: 1, exp: 'Parameter binding treats user strings strictly as data, never executable SQL commands.' }
    ]
  },
  {
    w: 4,
    title: 'OSI / TCP-IP Layers, Ports & Network Troubleshooting',
    subs: ['TCP vs UDP Trade-offs (Reliability vs Live Speed)', 'Common Ports (HTTPS 443, SSH 22, DNS 53)', 'Using ping, traceroute & nslookup'],
    sum: 'Comparing reliable TCP delivery against real-time UDP streams and diagnosing broken links.',
    sec1: 'Internet protocols layer cleanly: **TCP** guarantees ordered error-free delivery (great for HTTPS web apps, bank transfers, PDFs), whereas **UDP** trades re-transmission checks for split-second speed (live voice calls, multiplayer games). Memorize key ports: **HTTPS (`443`)**, **HTTP (`80`)**, **DNS (`53`)**, **SSH (`22`)**!',
    tblHeaders: ['Protocol / Tool', 'Key Property / Port', 'When Used'],
    tblRows: [
      ['TCP (HTTPS 443)', '3-way handshake + packet retransmission', 'Banking, CBT submissions, file downloads'],
      ['UDP (DNS 53 / Voice)', 'Fast low-overhead datagrams', 'Live audio/video calls & quick DNS lookups'],
      ['ping / ipconfig', 'Tests reachability & local IP gateway', 'Diagnosing "No Internet" in school computer lab']
    ],
    sec2: 'When a lab PC says *"Connected, no internet"*, check `ping 192.168.1.1` (local router) first, then `ping 8.8.8.8` (raw IP), then domain DNS—pinpointing the exact break in 15 seconds!',
    takeaways: [
      'TCP guarantees reliable ordered delivery, while UDP favours low-latency streaming.',
      'Systematic ping testing (Router -> Public IP -> Domain Name) isolates local Wi-Fi vs DNS faults quickly.'
    ],
    qs: [
      { q: 'Why do real-time video lessons and voice calls frequently rely on UDP rather than TCP?', opts: ['UDP forbids sound', 'UDP avoids waiting to retransmit slightly late packets, preventing robotic freeze delays', 'TCP blocks HTTPS', 'UDP encrypts images automatically'], ans: 1, exp: 'Low-latency real-time audio prefers moving onward over stalling for late frames.' },
      { q: 'If "ping 8.8.8.8" succeeds from a lab PC but typing "example.com" fails, which service is likely broken?', opts: ['Monitor cable', 'DNS name resolution', 'Keyboard USB', 'CPU cooler'], ans: 1, exp: 'IP routing works (8.8.8.8 answers), proving DNS translation failed.' }
    ]
  },
  {
    w: 5,
    title: 'Cryptography: Symmetric, Asymmetric Keys & Password Hashing',
    subs: ['Symmetric AES vs Asymmetric Public/Private Keys', 'Why Websites Must Hash Passwords (bcrypt/Argon2)', 'Digital Signatures & TLS Certificates'],
    sum: 'Demystifying encryption, public/private key handshakes, and why servers never store plain passwords.',
    sec1: '**Encryption** scrambles data reversibly using keys (**Symmetric AES** uses one fast shared key; **Asymmetric RSA/ECC** uses a public lock key + private unlock key to establish HTTPS safely across strangers). By contrast, **Password Hashing** (`bcrypt`) is strictly **ONE-WAY**—even database admins cannot read your password!',
    tblHeaders: ['Technique', 'Reversible?', 'Core Usage'],
    tblRows: [
      ['Symmetric AES', 'Yes (same secret key)', 'Fast bulk disk encryption & HTTPS session traffic'],
      ['Asymmetric (Public/Private)', 'Yes (paired keys)', 'Safe TLS key exchange & verified digital signatures'],
      ['Salted Password Hash', 'NO (one-way digest)', 'Validating logins safely without storing plaintext passwords']
    ],
    sec2: 'Adding a unique random **Salt** before hashing ensures two students picking the same password produce completely different hash strings!',
    takeaways: [
      'HTTPS combines Asymmetric certificates to exchange keys safely with fast Symmetric AES for traffic.',
      'Passwords must always be stored as salted cryptographic hashes—never encrypted or plaintext.'
    ],
    qs: [
      { q: 'Why must secure login servers store salted one-way HASHES of user passwords rather than plaintext or simple encryption?', opts: ['Hashes load faster on printers', 'If a database leaks, one-way salted hashes cannot be easily reversed to reveal users’ original passwords', 'Plaintext files corrupt screens', 'Hashes work offline only'], ans: 1, exp: 'Salted hashing defends user passwords even during worst-case database breaches.' },
      { q: 'In Asymmetric cryptography, which key does a website share openly inside its TLS certificate so browsers verify authenticity?', opts: ['Private Key', 'Public Key', 'ATM PIN', 'Admin Salt'], ans: 1, exp: 'Public keys are freely distributed; Private keys stay strictly guarded on the server.' }
    ]
  },
  {
    w: 6,
    title: 'Searching & Sorting Algorithms With Big-O Efficiency',
    subs: ['Linear Search O(n) vs Binary Search O(log n)', 'Bubble Sort vs Merge Sort Scaling', 'Estimating Step Growth on Large Inputs'],
    sum: 'Comparing algorithm speed using Big-O notation—why Binary Search crushes Linear Search on sorted data.',
    sec1: 'How fast does your code scale from 100 students to 1,000,000 JAMB candidates? **Linear Search (`O(n)`)** checks item by item (up to 1,000,000 steps!), whereas **Binary Search (`O(log₂ n)`)** on a **SORTED** list halves the search space each guess—finding anyone out of 1,000,000 in at most **20 steps**!',
    tblHeaders: ['Algorithm', 'Time Complexity', 'Prerequisite / Speed on 1,000 items'],
    tblRows: [
      ['Linear Search', 'O(n)', 'Works unsorted; up to 1,000 checks'],
      ['Binary Search', 'O(log n)', 'MUST be sorted first; max ~10 checks!'],
      ['Merge Sort vs Bubble Sort', 'O(n log n) vs O(n²)', '~10,000 vs ~1,000,000 ops (100× faster!)']
    ],
    sec2: 'Wait—never run Binary Search on an UNSORTED list! Without sorted order, halving throws away the right answer blindly.',
    codeBlock: ['```python', 'def binary_search(arr, target):', '    lo, hi = 0, len(arr) - 1', '    while lo <= hi:', '        mid = (lo + hi) // 2', '        if arr[mid] == target: return mid', '        elif arr[mid] < target: lo = mid + 1', '        else: hi = mid - 1', '    return -1', '```'].join('\n'),
    takeaways: [
      'Binary Search runs in O(log n) logarithmic time by halving a pre-sorted array each step.',
      'O(n log n) sorting algorithms like Merge Sort scale vastly faster than O(n²) quadratic loops.'
    ],
    qs: [
      { q: 'What essential precondition MUST hold true before executing Binary Search on an array of admission numbers?', opts: ['All numbers must be odd', 'The array must already be sorted in ascending (or descending) order', 'Length must be 10', 'Values must be strings'], ans: 1, exp: 'Ordered monotonicity lets Binary Search discard half the remaining elements reliably.' },
      { q: 'Approximately how many comparisons at most does Binary Search need to locate a target inside a sorted list of 1,024 items?', opts: ['512', '100', '10–11 comparisons', '1,024'], ans: 2, exp: '2¹⁰ = 1,024, so halving 10–11 times resolves every sorted search.' }
    ]
  },
  {
    w: 7,
    title: 'Data Visualization, Dashboards & Ethical Statistics',
    subs: ['Summarizing Metrics Without Truncated Axis Lies', 'Mean vs Median on Skewed Household Incomes', 'Reading CSV Data in Python'],
    sum: 'Detecting misleading visual charts and summarizing skewed datasets cleanly using Median vs Mean.',
    sec1: 'Charts can mislead subtly! Cutting a Y-axis start at `98%` instead of `0%` makes a tiny `0.5%` gap look gigantic. Also check **Skewed Data**: if 4 students earn `₦1,000` and 1 celebrity earns `₦1,000,000`, the **Mean (`₦200,800`)** exaggerates typical earnings—report the **Median (`₦1,000`)** alongside!',
    tblHeaders: ['Metric / Chart Choice', 'Strength', 'When Misleading'],
    tblRows: [
      ['Mean (Average)', 'Uses every single observation', 'Pulled high/low by extreme outliers'],
      ['Median (Middle)', 'Robust against extreme outliers', 'Ignores tail sizes in pure totals'],
      ['Zero-Baseline Bars', 'Shows honest proportional height', 'Truncated Y-axis fakes huge visual gaps']
    ],
    sec2: 'Label units (`₦`, `%`, `kg`) explicitly on every chart axis so busy principals read insights in 3 seconds.',
    takeaways: [
      'Report Median alongside Mean whenever outliers skew income, house price, or test distributions.',
      'Truncated bar-chart baselines visually exaggerate tiny numerical differences.'
    ],
    qs: [
      { q: 'Why is the Median often more representative than the Mean when reporting typical salaries across a company with one billionaire CEO?', opts: ['Medians ignore numbers', 'One extreme outlier inflates the arithmetic Mean wildly above most workers’ real pay', 'Means forbid currency', 'Medians round to zero'], ans: 1, exp: 'The middle-ranked Median remains unaffected by extreme outlier magnitudes.' },
      { q: 'How can a bar chart visually exaggerate a 1% score difference between two schools into looking triple-sized?', opts: ['Using serif fonts', 'Starting the vertical bar Y-axis at 75% instead of 0%', 'Adding legends', 'Using monochrome ink'], ans: 1, exp: 'Truncated bar baselines distort visual length ratios unfairly.' }
    ]
  },
  {
    w: 8,
    title: 'Web APIs, JSON Data Exchange & Client–Server Architecture',
    subs: ['How Mobile Apps Talk to Cloud Servers via REST APIs', 'Reading JSON Objects & Arrays', 'HTTP Status Codes (200 OK, 401, 404, 500)'],
    sum: 'Understanding REST JSON payloads, HTTP verbs (GET/POST), and standard response status codes.',
    sec1: 'Modern Android apps and React websites exchange structured data via **REST APIs** formatted in lightweight **JSON** (`{"student": "Zainab", "score": 92}`). **`GET`** fetches data cleanly, **`POST`** submits new records, and HTTP codes tell apps fast what happened: **`200 OK`**, **`401 Unauthorized`**, **`404 Not Found`**, or **`500 Server Error`**!',
    tblHeaders: ['HTTP Status Range', 'Meaning', 'Common App Example'],
    tblRows: [
      ['200 / 201', 'Success / Resource Created', 'Quiz score saved cleanly'],
      ['401 / 403', 'Not Logged In / Forbidden Role', 'Student trying to open Admin console'],
      ['404 / 500', 'Missing URL / Server Bug', 'Broken link vs unhandled server exception']
    ],
    sec2: 'NEVER trust client-side price or role checks alone—always re-verify user permissions and totals inside the backend API!',
    codeBlock: ['```json', '{', '  "examId": "digital-tech-ss2-drill",', '  "score": 18,', '  "maxScore": 20,', '  "passed": true', '}', '```'].join('\n'),
    takeaways: [
      'JSON serializes structured objects cleanly across web browsers, mobile apps, and backend servers.',
      'HTTP status families (2xx success, 4xx client/auth error, 5xx server failure) standardize API diagnostics.'
    ],
    qs: [
      { q: 'What does an HTTP 403 Forbidden response indicate when an app calls a backend API?', opts: ['Wi-Fi cable disconnected', 'Authenticated user lacks permission role to perform that restricted action', 'JSON file is empty', 'Server succeeded'], ans: 1, exp: '401 means unauthenticated; 403 means authenticated but lacking authorization.' },
      { q: 'Why do servers still validate totals and roles server-side even when frontend React checks them already?', opts: ['React lacks RAM', 'Attackers can modify browser JavaScript or send forged raw API calls directly to endpoints', 'JSON bans numbers', 'Servers run slower'], ans: 1, exp: 'Never trust client-controlled inputs without authoritative server validation.' }
    ]
  },
  {
    w: 9,
    title: 'Software Development Lifecycle (SDLC): Waterfall vs Agile',
    subs: ['Planning, Design, Build, Test, Deploy & Maintain', 'Fixed Waterfall vs Iterative Agile Sprints', 'Listening to User Feedback Early'],
    sum: 'Comparing traditional Waterfall delivery against iterative Agile sprints for real Nigerian projects.',
    sec1: 'Building reliable software follows the **SDLC**: *Requirements -> Design -> Implementation -> Testing -> Deployment -> Maintenance*. **Waterfall** finishes each phase completely once—suited to rigid rockets—while **Agile** ships working mini-versions every 2 weeks so school teachers catch missing features early!',
    tblHeaders: ['Methodology', 'Strength', 'Best Project Fit'],
    tblRows: [
      ['Waterfall', 'Crystal-clear upfront milestones & docs', 'Stable hardware specs & regulatory medical devices'],
      ['Agile (2-wk Sprints)', 'Fast feedback, pivots smoothly with users', 'E-learning portals, fintech & evolving school apps'],
      ['Maintenance', '80% of lifetime software engineering work!', 'Security patches, OS updates & new NERDC topics']
    ],
    sec2: 'Maintenance isn’t an afterthought—software stays valuable through steady security updates and user listening.',
    takeaways: [
      'Agile sprints reduce risk on changing user software by shipping small testable increments early.',
      'Ongoing maintenance and security patching represent the longest phase of real software lifecycles.'
    ],
    qs: [
      { q: 'Why do most modern edtech and mobile teams favour iterative Agile sprints over rigid 2-year Waterfall plans?', opts: ['Agile eliminates coding', 'Real learners test small releases early so teams catch wrong assumptions before wasting months', 'Waterfall forbids testing', 'Agile skips design'], ans: 1, exp: 'Short feedback loops prevent building expensive unused features.' },
      { q: 'Which SDLC phase handles rolling out security patches, bug fixes, and new curriculum additions after initial launch?', opts: ['Feasibility', 'Maintenance', 'Wireframing', 'Decommissioning'], ans: 1, exp: 'Maintenance sustains deployed software safely over years.' }
    ]
  },
  {
    w: 10,
    title: 'Nigeria Data Protection Act (NDPA) & Responsible Security Audits',
    subs: ['7 Core NDPA Principles (Lawfulness, Minimization, Security)', 'Responding to Data Breaches Calmly', 'Zero-Trust Least-Privilege Access'],
    sum: 'Applying Nigeria’s NDPA 2023 privacy safeguards and least-privilege access control inside student apps.',
    sec1: 'Under the **Nigeria Data Protection Act (2023)**, apps collecting Nigerian students’ data must obey **Data Minimization** (never demand home NIN or medical notes just to play a spelling game!) and **Least Privilege** (give class teachers access ONLY to their assigned class—not every school nationwide).',
    tblHeaders: ['Privacy Rule', 'What It Prevents', 'Clean Implementation'],
    tblRows: [
      ['Data Minimization', 'Hoarding unnecessary sensitive IDs', 'Ask only Name + ClassLevel for local drills'],
      ['Least Privilege', 'One leaked account reading entire DB', 'Role checks scoping teachers to own students'],
      ['Purpose Limitation', 'Reselling student numbers to spammers', 'Use school emails strictly for academic notices']
    ],
    sec2: 'Strong privacy engineering wins lasting parent and school trust across Africa!',
    takeaways: [
      'Data minimization collects only fields strictly required for the explicit educational feature.',
      'Least privilege limits every user or service strictly to the minimum permissions needed.'
    ],
    qs: [
      { q: 'A simple offline JSS timetable app demands users upload photos of their passport, NIN slip, and parents’ bank statements. Which NDPA principle does this violate blatantly?', opts: ['Data Minimization & Purpose Limitation', 'CSS Specificity', 'Binary Conversion', 'TCP Handshake'], ans: 0, exp: 'Collecting intrusive unrelated data violates minimization and lawful proportionality.' },
      { q: 'Under the security principle of Least Privilege, what access should a newly hired Biology teacher’s portal account hold?', opts: ['Full super-admin delete access over payroll', 'Access scoped cleanly to Biology classes and lesson materials only', 'Root server password', 'Everyone’s private DMs'], ans: 1, exp: 'Scoping permissions minimizes blast radius if credentials are ever compromised.' }
    ]
  },
  {
    w: 11,
    title: 'Designing & Querying a Normalized School CBT Backend',
    subs: ['Mapping Students, Subjects & ExamAttempts Tables', 'Writing Integrity Constraints (NOT NULL, CHECK, UNIQUE)', 'Connecting Python/API Mock to DB'],
    sum: 'Synthesizing SS 2 networking, normalization, SQL JOINs, and NDPA security into a coherent architecture.',
    sec1: 'Put everything together on a real Nigerian blueprint: design **Students** (`id PK, email UNIQUE`), **Subjects** (`id PK, code`), and **Results** (`id PK, student_id FK, subject_id FK, score CHECK (score BETWEEN 0 AND 100)`). Built-in **`CHECK` constraints** reject impossible `145%` typo grades right inside the database!',
    tblHeaders: ['SQL Constraint', 'Guarantees', 'Example'],
    tblRows: [
      ['UNIQUE', 'Blocks duplicate registrations', 'email VARCHAR(120) UNIQUE'],
      ['NOT NULL', 'Forbids blank mandatory fields', 'full_name VARCHAR(80) NOT NULL'],
      ['CHECK (...)', 'Enforces valid value ranges in DB', 'CHECK (score >= 0 AND score <= 100)']
    ],
    sec2: 'Notice how layered defence works: React checks input for instant UX, AND the backend + SQL constraints guard permanent integrity!',
    codeBlock: ['```sql', 'CREATE TABLE results (', '  id INT PRIMARY KEY,', '  student_id INT REFERENCES students(id),', '  score INT NOT NULL CHECK (score BETWEEN 0 AND 100)', ');', '```'].join('\n'),
    takeaways: [
      'SQL constraints (UNIQUE, NOT NULL, CHECK, REFERENCES) enforce data quality right at the storage layer.',
      'Combining clean schemas, HTTPS/TLS, and salted hashes produces production-worthy software.'
    ],
    qs: [
      { q: 'Which SQL column constraint prevents an accidental form bug from ever storing a mark of 150 or -10 inside a 0–100 exam table?', opts: ['ORDER BY', 'CHECK (score BETWEEN 0 AND 100)', 'GROUP BY', 'LEFT JOIN'], ans: 1, exp: 'CHECK constraints enforce domain invariants directly in the database engine.' },
      { q: 'What guarantees no two accounts can register with the exact same login email address even under simultaneous requests?', opts: ['JavaScript alert', 'A database UNIQUE constraint on the email column', 'CSS border', 'Font size'], ans: 1, exp: 'Database UNIQUE indexes enforce atomic uniqueness cleanly under race conditions.' }
    ]
  },
  {
    w: 12,
    title: 'SS 2 Digital Technologies Synthesis & SS 3 Bridge',
    subs: ['DNS/TCP/TLS, 1NF–3NF & SQL JOIN Recap', 'Binary Search O(log n) & Hashing vs Encryption', 'NDPA & API Security Readiness'],
    sum: 'Consolidating SS 2 Term 2 systems architecture, SQL normalization, algorithms, and security cleanly.',
    sec1: 'SS 2 Term 2 elevated you from basic coder to **Systems Thinker**: you normalize databases to **3NF**, join tables with **SQL**, analyze **O(log n)** scaling, separate **salted password hashes** from **AES/RSA encryption**, and design REST/JSON apps obeying **NDPA privacy**.',
    tblHeaders: ['System Layer', 'Core Principle', 'Exam Anchor'],
    tblRows: [
      ['Database', '1NF atomic -> 3NF no transitive dupes', 'JOIN on PK=FK; parameterize SQL'],
      ['Network & Crypto', 'DNS -> IP; TCP reliable; HTTPS/TLS', 'Salted hash passwords; Public/Private handshake'],
      ['Algorithms & Data', 'Binary Search O(log n) on sorted list', 'Median for skewed data; Agile sprints']
    ],
    sec2: 'In SS 3, you will explore **Machine Learning literacy, Cloud SaaS/PaaS/IaaS architectures, and launching your WAEC/NECO capstone!**',
    takeaways: [
      'Clean 3NF databases, Big-O-aware algorithms, and defense-in-depth security define modern software engineering.',
      'SS 2 systems foundations prepare you seamlessly for SS 3 AI, cloud deployment, and national CBT mastery.'
    ],
    qs: [
      { q: 'Which pair accurately contrasts two core SS 2 security mechanisms?', opts: ['Hashing is reversible; AES is one-way', 'Password hashing (bcrypt) is irreversible one-way; AES encryption reversibly unlocks data using its key', 'SQL Injection prevents hacking', 'UDP replaces HTTPS'], ans: 1, exp: 'Hashing protects passwords permanently; encryption reversibly secures stored or transmitted payloads.' },
      { q: 'Why does Binary Search outperform Linear Search dramatically when searching 1,000,000 sorted JAMB registration numbers?', opts: ['Skips sorting', 'O(log n) halves the search space each check (~20 steps max) versus up to 1,000,000 checks in O(n)', 'Uses more RAM', 'Deletes missing rows'], ans: 1, exp: 'Logarithmic scaling makes million-record lookups nearly instantaneous.' }
    ]
  }
];

const SS3_T2: NerdcWeekSpec[] = [
  {
    w: 1,
    title: 'Artificial Intelligence Literacy, Cloud Systems & Digital Entrepreneurship',
    subs: ['How Machine Learning & Generative AI Learn Patterns', 'Prompt Engineering, Fact-Checking & Hallucinations', 'Cloud SaaS, PaaS & IaaS Models', 'Community Tech Capstone Design'],
    sum: 'SS 3 Digital Technologies mastery covering AI ethics, fact verification, cloud computing models, and tech entrepreneurship.',
    sec1: '**Machine Learning** discovers statistical patterns from training examples rather than following hardcoded `if/else` rules! Modern **Large Language Models (LLMs)** accelerate tutoring and coding tremendously—yet can **hallucinate** confident false citations. Always verify formulas and legal sections against primary NERDC sources.',
    tblHeaders: ['Cloud Model', 'Provider Manages', 'Nigerian Example'],
    tblRows: [
      ['IaaS (Infrastructure)', 'Servers, storage & networking hardware', 'Renting virtual Linux VMs for custom startups'],
      ['PaaS (Platform)', 'OS, runtime & scaling pipelines', 'Deploying Python/Node apps effortlessly to cloud'],
      ['SaaS (Software)', 'Complete end-user web/mobile app', 'Student Companion, Google Workspace, payroll apps']
    ],
    sec2: 'Notice the trade-off: **SaaS** launches immediately with zero ops setup, while **IaaS/PaaS** power custom Nigerian fintech and edtech products.',
    diagram: 'digital-tech-logic-flow',
    codeBlock: ['```python', '# Clean rule-based vs AI-assisted score check:', 'def verify_citation(claim, syllabus_facts):', '    return claim in syllabus_facts  # Always ground AI claims!', '```'].join('\n'),
    takeaways: [
      'AI models generate fluent statistical predictions that require human verification against trusted textbooks.',
      'SaaS, PaaS, and IaaS let startups launch globally without building expensive physical server rooms.'
    ],
    qs: [
      { q: 'What is an AI "hallucination" that students must stay alert for when revising with Generative AI?', opts: ['Monitor flickering green', 'Confident, fluent-sounding output fabricating wrong dates, formulas, or non-existent citations', 'Computer overheating', 'Battery swelling'], ans: 1, exp: 'Next-token prediction optimizes plausibility, not guaranteed factual truth.' },
      { q: 'A Nigerian secondary school subscribes directly to a ready-to-use online timetable and report-card web app without installing servers. Which cloud model is this?', opts: ['Bare metal assembly', 'SaaS (Software as a Service)', 'Firmware flashing', 'IaaS cables'], ans: 1, exp: 'SaaS delivers finished software directly via browsers/apps.' }
    ]
  },
  {
    w: 2,
    title: 'Supervised vs Unsupervised Machine Learning & Bias Audits',
    subs: ['Classification & Regression (Supervised Labels)', 'Clustering Customer Patterns (Unsupervised)', 'Training Data Bias & Fairness Checks'],
    sum: 'Distinguishing labelled supervised ML from clustering and catching hidden bias inside training datasets.',
    sec1: 'In **Supervised Learning**, engineers feed labelled examples (`leaf photo -> "Healthy" or "Cassava Mosaic"`) to train classifiers or price predictors (**Regression**). **Unsupervised Learning** groups unlabelled data into natural clusters! Watch carefully for **Dataset Bias**: an eye-disease or facial detector trained solely abroad struggles in dark-skinned clinics unless diverse Nigerian data is included!',
    tblHeaders: ['ML Type', 'Training Labels?', 'Concrete Application'],
    tblRows: [
      ['Supervised Classification', 'Yes (Discrete classes)', 'Detecting cassava leaf blight or email spam'],
      ['Supervised Regression', 'Yes (Continuous number)', 'Predicting maize yield (kg/ha) from rainfall'],
      ['Unsupervised Clustering', 'No labels needed', 'Grouping library readers by topic interest']
    ],
    sec2: 'Garbage-in equals garbage-out: clean balanced representative training datasets build accurate, fair AI across Africa.',
    takeaways: [
      'Supervised ML learns from labelled pairs (Classification for categories, Regression for numbers).',
      'Auditing dataset diversity prevents unfair accuracy gaps across underrepresented Nigerian demographics.'
    ],
    qs: [
      { q: 'Training an AI model using 10,000 cocoa pod photos clearly labelled "Healthy" or "Black Pod" to classify new farm photos is an example of:', opts: ['Unsupervised clustering', 'Supervised Classification', 'Spreadsheet formatting', 'DNS routing'], ans: 1, exp: 'Discrete pre-labelled target categories define Supervised Classification.' },
      { q: 'Why did early global speech-recognition AI struggle with Nigerian accents until locally recorded datasets were added?', opts: ['Microphones broke', 'Training data bias under-represented Nigerian English pronunciation patterns', 'Sound travels slower', 'Batteries lacked volts'], ans: 1, exp: 'Representative local data is essential for equitable ML accuracy.' }
    ]
  },
  {
    w: 3,
    title: 'Effective Prompt Engineering & Human-in-the-Loop Workflows',
    subs: ['Context, Constraints, Format & Examples in Prompts', 'Iterative Verification With Trusted Sources', 'Protecting Sensitive Personal Data Out of Public AI'],
    sum: 'Writing structured prompts that elicit rigorous study drills while guarding student privacy.',
    sec1: 'Vague prompts yield vague fluff! Compare `"Help me with Physics"` against: **`"Act as a WAEC Physics tutor. Explain Lenz’s Law in 3 simple Nigerian generator steps, include 1 numerical question, and mark my attempt."`** Also follow one strict privacy rule: **NEVER paste private school records, NINs, or family bank logs into public AI chats!**',
    tblHeaders: ['Prompt Ingredient', 'Purpose', 'Weak vs Strong'],
    tblRows: [
      ['Role & Audience', 'Sets right academic level', '"Explain" -> "Explain for SS 3 WAEC revision"'],
      ['Constraints', 'Prevents 800-word rambling', '"Max 120 words in a 3-row table"'],
      ['Privacy Boundary', 'Protects confidential data', 'Anonymize names/IDs before pasting errors']
    ],
    sec2: 'Always ask AI to show step-by-step intermediate working on calculations so you catch arithmetic slips immediately.',
    takeaways: [
      'Clear level, format constraints, and step-by-step verification requests transform AI study quality.',
      'Never paste confidential personal, medical, or school database PII into public third-party chatbots.'
    ],
    qs: [
      { q: 'What crucial data-hygiene rule must developers and students follow before pasting messy bug logs into public AI chats?', opts: ['Add extra emojis', 'Strip out real API keys, student names, emails, and passwords completely first', 'Convert text to BMP image', 'Paste twice'], ans: 1, exp: 'Redacting secrets and PII prevents accidental third-party credential exposure.' },
      { q: 'Why does instructing an AI tutor to "show intermediate calculation steps" help SS 3 exam prep?', opts: ['Uses taller screens', 'Lets you verify method correctness cleanly instead of trusting a black-box number blindly', 'Disables spellcheck', 'Saves battery'], ans: 1, exp: 'Transparent reasoning exposes hidden mistakes fast.' }
    ]
  },
  {
    w: 4,
    title: 'Data Structures: Stacks, Queues & Trees in Real Apps',
    subs: ['LIFO Stacks (Ctrl+Z Undo & Browser Back)', 'FIFO Queues (Print Jobs & Support Tickets)', 'Hierarchical Trees (File Folders & DOM)'],
    sum: 'Applying Stacks, Queues, and Trees cleanly to classic computing problems tested in SS 3 exams.',
    sec1: 'Data structures shape how efficiently software operates: a **Stack (LIFO — Last-In, First-Out)** piles plates so the last edit pops off first when pressing **`Ctrl + Z` Undo**! A **Queue (FIFO — First-In, First-Out)** lines up print jobs or bank customers fairly in arrival order! **Trees** organize nested folders and HTML DOM tags.',
    tblHeaders: ['Structure', 'Order Rule', 'Everyday Software Twin'],
    tblRows: [
      ['Stack (push / pop)', 'LIFO (Last In, First Out)', 'Browser Back button & Undo history'],
      ['Queue (enqueue / dequeue)', 'FIFO (First In, First Out)', 'Shared lab printer spool & support queue'],
      ['Tree (Root -> Leaves)', 'Parent–Child hierarchy', 'C:/Users/Docs folders & HTML DOM tree']
    ],
    sec2: 'Wait—check what happens calling `.pop()` on an empty Stack: **Stack Underflow**! Always verify `len(stack) > 0` first.',
    codeBlock: ['```python', 'undo_stack = []', 'undo_stack.append("Typed title")', 'undo_stack.append("Added diagram")', 'print("Undo action:", undo_stack.pop())  # Added diagram (LIFO)', '```'].join('\n'),
    takeaways: [
      'Stacks follow LIFO (ideal for Undo and function calls), whereas Queues follow FIFO (fair task scheduling).',
      'Hierarchical Trees power file systems, HTML DOM structures, and fast database indexes.'
    ],
    qs: [
      { q: 'Which data structure naturally powers a word processor’s "Undo (Ctrl+Z)" history so the most recent edit reverses first?', opts: ['FIFO Queue', 'LIFO Stack', 'Hash Set', 'Unordered Bag'], ans: 1, exp: 'Last-In, First-Out stack pops the latest edit cleanly.' },
      { q: 'Why does a school computer-lab printer spool use a FIFO Queue rather than a Stack?', opts: ['Stacks jam paper trays', 'FIFO prints the first submitted student document first—fairly preventing early jobs starving', 'Queues cost less ink', 'FIFO reverses pages'], ans: 1, exp: 'First-In, First-Out guarantees fair first-come service order.' }
    ]
  },
  {
    w: 5,
    title: 'Cloud Architecture: Containers, Serverless & Reliability',
    subs: ['Why "Works on My Laptop" Fails Without Containers', 'Docker Containers vs Full Virtual Machines', 'Backups, Redundancy & Uptime (99.9%)'],
    sum: 'Understanding how containers, cloud load balancers, and automated backups keep national portals running on exam day.',
    sec1: 'Ever heard *"Wait—it ran cleanly on my laptop!"*? **Containers (Docker)** package code alongside exact Python/Node versions so apps behave identically on laptops and Lagos/London cloud servers! **Load Balancers** split 50,000 simultaneous JAMB-prep users cleanly across multiple servers so one machine never melts down.',
    tblHeaders: ['Cloud Concept', 'Problem Solved', 'Key Contrast'],
    tblRows: [
      ['Container', 'Eliminates "works only on my PC" mismatch', 'Lightweight shared host OS vs heavy full VM'],
      ['Load Balancer', 'Prevents traffic spike crashes', 'Distributes requests evenly across healthy instances'],
      ['Automated Backup', 'Recovers after accidental wipe or ransomware', 'Test restoring backups—untested backups fail!']
    ],
    sec2: 'Remember the golden DevOps proverb: **An untested backup is just a hope—test restoring to a staging DB monthly!**',
    takeaways: [
      'Containers bundle code with exact runtime dependencies for predictable deployment anywhere.',
      'Load balancing plus tested off-site backups sustain high availability during exam spikes.'
    ],
    qs: [
      { q: 'What classic deployment headache do software containers (like Docker) primarily solve?', opts: ['Slow Wi-Fi routers', 'Inconsistent libraries/versions between a developer’s laptop and production cloud servers', 'Broken keyboards', 'HTML font colours'], ans: 1, exp: 'Containers freeze consistent dependencies across every environment.' },
      { q: 'Why does keeping backups on the exact same disk inside a single server fail as true disaster recovery?', opts: ['Backups turn yellow', 'If that drive fails or ransomware encrypts the machine, both live data and backups vanish together', 'RAM empties', 'DNS stops'], ans: 1, exp: 'Isolated off-site immutable backups survive local hardware or security disasters.' }
    ]
  },
  {
    w: 6,
    title: 'Cybersecurity Operations: Threat Modelling & Incident Response',
    subs: ['Threat Modelling Login & Payment Flows', 'Rate Limiting Brute-Force Attacks', 'Logging Without Leaking Secrets'],
    sum: 'Thinking proactively like a defender: rate-limiting logins, threat modelling, and logging safely.',
    sec1: 'Proactive **Threat Modelling** asks *"How could someone abuse this screen?"* on Day 1! On any login API, add **Rate Limiting** (e.g., throttle after 5 failed passwords/minute) to stop automated brute-force guessing, lock admin panels behind **Role-Based Access Control (RBAC)**, and scrub passwords out of error logs!',
    tblHeaders: ['Threat', 'Practical Defence', 'Layer'],
    tblRows: [
      ['Password Brute-Forcing', 'Rate limit + account lockout + 2FA', 'Auth API Middleware'],
      ['Broken Access Control (IDOR)', 'Verify `req.user.id === record.ownerId` on server', 'Backend Route Guard'],
      ['XSS Script Injection', 'Use React/safe escaping; reject `javascript:` URLs', 'Frontend + Validation']
    ],
    sec2: 'Watch out for **IDOR (Insecure Direct Object Reference)**: changing `/api/result/101` to `/api/result/102` in the URL MUST return `403 Forbidden` unless the server proves you own record `102`!',
    takeaways: [
      'Rate limiting and 2FA stop automated password guessing cleanly.',
      'Always verify object ownership server-side on every fetch/update endpoint to prevent IDOR leaks.'
    ],
    qs: [
      { q: 'A student notices changing "?studentId=14" to "?studentId=15" in a portal URL displays another classmate’s private report card! What vulnerability is this?', opts: ['CSS margin collapse', 'Broken Object-Level Authorization (IDOR)', 'Font fallback', 'Cache hit'], ans: 1, exp: 'Servers must verify the logged-in user holds lawful permission for the requested ID.' },
      { q: 'How does backend Rate Limiting defend a school login endpoint?', opts: ['Makes buttons red', 'Throttles or blocks IPs firing hundreds of rapid password-guessing attempts per minute', 'Deletes student accounts', 'Disables HTTPS'], ans: 1, exp: 'Throttling renders automated brute-force guessing impractical.' }
    ]
  },
  {
    w: 7,
    title: 'Low-Bandwidth Engineering & Accessibility for Nigerian Realities',
    subs: ['Progressive Web Apps (PWAs) & Offline Caching', 'Optimizing Image Payloads & Lazy Loading', 'Screen-Reader Landmarks & Contrast Audits'],
    sum: 'Engineering lightweight, offline-resilient, accessible apps tailored to Nigerian mobile data realities.',
    sec1: 'World-class software shines on affordable Android phones in patchy 3G villages—not just MacBooks on office fibre! Compressing images (`WebP`), lazy-loading off-screen assets, and caching lesson notes inside **Service Workers (PWAs)** make **Student Companion** open smoothly even when mobile signal drops!',
    tblHeaders: ['Engineering Choice', 'User Win in Nigeria', 'Impact'],
    tblRows: [
      ['PWA / Service Worker Cache', 'Offline revision after single sync', 'Saves scarce student data bundles'],
      ['Compressed SVG / WebP', 'Up to 70% lighter pages', 'Instant load on modest 3G phones'],
      ['Keyboard + ARIA Labels', 'Screen readers & switch navigation', 'Full dignity for visually impaired scholars']
    ],
    sec2: 'Test your own web projects using Chrome DevTools throttled to **"Slow 3G"**—real empathy reveals bloat instantly!',
    takeaways: [
      'Offline caching (PWAs) and compressed lightweight payloads democratize access across rural mobile networks.',
      'Testing on throttled 3G connections catches heavy slow assets before real learners suffer.'
    ],
    qs: [
      { q: 'Why is bundling crisp inline SVGs and compressed WebP images superior to 4 MB uncompressed PNG banners on educational apps?', opts: ['SVGs print louder', 'Tiny payloads load swiftly and conserve students’ expensive mobile data bundles', 'PNG lacks blue', 'Browsers ban PNG'], ans: 1, exp: 'Lean assets dramatically improve mobile load speed and data affordability.' },
      { q: 'What practical capability do Progressive Web App (PWA) Service Workers unlock for rural learners?', opts: ['Free solar panels', 'Reliable offline access to previously cached lesson notes even during network drops', 'Infinite battery', 'Faster typing'], ans: 1, exp: 'Service Workers serve cached assets cleanly offline.' }
    ]
  },
  {
    w: 8,
    title: 'System Design Case Study: Building an Agro or School Solution',
    subs: ['Requirements Scoping (MVP vs Nice-to-Have)', 'Choosing Stack, Database & Auth Cleanly', 'Costing Cloud & SMS/Data Unit Economics'],
    sum: 'Architecting an end-to-end digital venture from problem interview to MVP stack and unit economics.',
    sec1: 'Suppose a cooperative needs a **Solar Cold-Room Booking & Cassava Price Tracker**! Start with a laser-focused **MVP (Minimum Viable Product)** solving the single biggest bottleneck cleanly rather than stuffing 25 unused chat widgets. Calculate **unit economics**: will server + SMS costs stay well below modest subscription revenue?',
    tblHeaders: ['MVP Layer', 'Pragmatic Choice', 'Why Not Over-Engineer?'],
    tblRows: [
      ['Core Feature Only', 'Book cold crate + SMS slot code', 'Delivers immediate harvest spoilage savings'],
      ['Managed DB & Auth', 'PostgreSQL/Firestore + phone OTP', 'Saves months reinventing security plumbing'],
      ['Monitoring', 'Track bookings & error rate weekly', 'Proof of real farmer value before scaling']
    ],
    sec2: 'Great entrepreneurs talk to 10 real market women or farmers first—often discovering USSD/voice or clean WhatsApp slips beat complex dashboards!',
    takeaways: [
      'Start with a lean MVP solving one acute real-world bottleneck cleanly before adding extra features.',
      'Validate sustainable unit economics and real user constraints (connectivity, device tier) early.'
    ],
    qs: [
      { q: 'When launching a Nigerian agri-tech app for smallholder farmers, what defines a smart MVP (Minimum Viable Product)?', opts: ['50 animated 3D games first', 'The simplest reliable tool delivering core harvest value cleanly while testing real farmer adoption', 'Building custom satellites', 'Ignoring cost per user'], ans: 1, exp: 'Focused MVPs validate real market value rapidly at low cost.' },
      { q: 'Why do founders interview rural traders before finalizing a complex smartphone-only dashboard?', opts: ['Traders fix routers', 'Field discovery may reveal low-end phones, offline zones, or language preferences shaping crucial design decisions', 'To sell phones', 'Interviews replace code'], ans: 1, exp: 'User discovery prevents misaligned assumptions.' }
    ]
  },
  {
    w: 9,
    title: 'Pitching, Documentation & Intellectual Property Protection',
    subs: ['Structuring a Crisp 3-Minute Solution Pitch', 'Copyright, Trademarks (CAC) & NDAs Explained Simply', 'Open Source Licensing (MIT vs GPL)'],
    sum: 'Communicating technical projects persuasively while protecting brand trademarks and clean software licences.',
    sec1: 'Great engineers must also communicate value clearly! Structure a winning pitch in 4 beats: **(1) Urgent Problem**, **(2) Live Working Demo**, **(3) Who Pays / Impact**, **(4) Next Milestone**. Protect brand names via **Trademark/CAC registration**, and pick explicit licences (`MIT` for permissive reuse, `GPL` to keep derivatives open).',
    tblHeaders: ['IP / Licence Tool', 'Protects', 'Example'],
    tblRows: [
      ['Trademark', 'Distinct brand name & logo identity', 'Protecting your startup name from copycats'],
      ['MIT Licence', 'Permissive open-source sharing', 'Lets others reuse code freely with attribution'],
      ['Copyright', 'Original authored code, text & art', 'Automatic upon original fixed creation']
    ],
    sec2: 'Show—don’t just tell—during tech competitions: lead with a 60-second working prototype demo!',
    takeaways: [
      'Clear 4-part problem–demo–impact–next-step pitches win hackathon judges and investors quickly.',
      'Explicit open-source licences (MIT, GPL) clarify exactly how others may legally reuse shared code.'
    ],
    qs: [
      { q: 'Which intellectual property protection safeguards a Nigerian tech startup’s distinctive brand name and logo against market confusion?', opts: ['GPL Hash', 'Trademark Registration', 'DNS Port', 'SQL Foreign Key'], ans: 1, exp: 'Trademarks legally guard distinctive commercial brand names and marks.' },
      { q: 'In a 3-minute student hackathon pitch, what convinces judges fastest alongside clear problem framing?', opts: ['Reading 40 slides of tiny text', 'A smooth, honest live working demo solving a real visible case', 'Loud background sirens', 'Buzzword jargon only'], ans: 1, exp: 'Demonstrating working functionality proves practical engineering capability.' }
    ]
  },
  {
    w: 10,
    title: 'WAEC / NECO Digital Technologies Practical & Coding Drill',
    subs: ['Tracing Python Loops, Lists & Dicts on Paper', 'Writing Clean SQL SELECT / JOIN Queries', 'Debugging HTML/CSS & Binary/Hex Rapidly'],
    sum: 'Targeted exam drill sharpening paper-based code tracing, SQL syntax, and network/security recall.',
    sec1: 'In theory and practical papers, trace Python loops step by step in a tiny **Trace Table** (`i`, `total`, `output`) rather than guessing outcomes in your head! Check SQL column spellings, verify **Base-2 <-> Base-16** conversions, and double-check **Stack LIFO vs Queue FIFO** rules.',
    tblHeaders: ['Exam Section', 'Trace Technique', 'Zero-Mistake Check'],
    tblRows: [
      ['Python Code Trace', 'Draw variable columns row-by-row', 'Remember range(1, 5) stops at 4!'],
      ['SQL Queries', 'SELECT cols FROM tbl WHERE cond', 'Strings wrapped in single quotes \'...\''],
      ['Boolean & Binary', 'Write 128-64-32-16-8-4-2-1 row atop', 'Check De Morgan operator flips']
    ],
    sec2: 'Spot `range(1, 5)` traps instantly—Python stops BEFORE the upper bound (`1, 2, 3, 4`)!',
    codeBlock: ['```python', 'total = 0', 'for k in range(1, 5):  # k = 1, 2, 3, 4', '    total += k', 'print(total)  # Prints 10', '```'].join('\n'),
    takeaways: [
      'Trace tables eliminate careless off-by-one errors when evaluating loops on exam paper.',
      'Remember Python range(a, b) includes a and stops right before b.'
    ],
    qs: [
      { q: 'What exact integer total does the Python loop "total = 0; for k in range(1, 5): total += k; print(total)" output?', opts: ['15', '10 (1+2+3+4)', '5', '4'], ans: 1, exp: 'range(1, 5) generates 1, 2, 3, 4 (excluding upper bound 5), summing to 10.' },
      { q: 'Why do WAEC examiners encourage drawing a step-by-step Trace Table for nested loops?', opts: ['Makes handwriting bigger', 'Tracks exact variable mutations per iteration so hidden off-by-one values are never misread', 'Replaces calculators', 'Shortens test time to 1 min'], ans: 1, exp: 'Explicit state tables prevent mental tracking slips.' }
    ]
  },
  {
    w: 11,
    title: 'SS 3 Capstone Defence: Final Digital Project Polish',
    subs: ['Accessibility, Mobile Polish & Test Report Review', 'Preparing 2-Minute Demo Walkthroughs', 'Cleaning Code & README Documentation'],
    sum: 'Polishing final SS 3 digital projects with clean test suites, accessibility audits, and crisp demos.',
    sec1: 'Final week before your showcase! Run a **5-Point Launch Checklist**: **(1)** Works cleanly on 360px phone screen; **(2)** Handles blank/bad inputs gracefully without crashing; **(3)**Zero leaked keys or PII; **(4)** High-contrast accessible buttons (`>= 44px`); and **(5)** Clear 5-line `README.md` documenting how to run!',
    tblHeaders: ['Audit Check', 'Pass Criterion', 'Quick Fix If Failing'],
    tblRows: [
      ['Mobile Layout', 'Zero horizontal scroll at 360px', 'Add flex-wrap / responsive max-width'],
      ['Input Resilience', 'Blank or invalid text shows friendly error', 'Add trim() & try/except guards'],
      ['Security & Docs', 'Zero secrets in Git; clear README', 'Move keys to .env & update .gitignore']
    ],
    sec2: 'Practise presenting your project smoothly even if internet fails—keep local demo slides or offline cache ready!',
    takeaways: [
      'A 5-point launch audit catches mobile overflow, crashy blank inputs, and accidental secret leaks.',
      'Rehearsed offline-resilient demos keep presentations confident despite venue Wi-Fi hiccups.'
    ],
    qs: [
      { q: 'Before shipping a student web app to live users, which final check guards best against empty form crashes?', opts: ['Changing font to italic', 'Testing blank, boundary, and malformed text inputs to confirm clean friendly validation messages', 'Hiding submit buttons', 'Removing CSS margins'], ans: 1, exp: 'Defensive validation ensures broken inputs never trigger unhandled crashes.' },
      { q: 'Why is maintaining a clear README.md file valuable inside every school coding repository?', opts: ['Runs Python faster', 'Explains project purpose, setup commands, and usage clearly to assessors and future teammates', 'Replaces databases', 'Deletes bugs'], ans: 1, exp: 'Documentation makes projects understandable and reproducible.' }
    ]
  },
  {
    w: 12,
    title: 'SS 3 Graduation Synthesis: Architects of Nigeria’s Digital Future',
    subs: ['Full 3-Year Digital Tech Arc Review', 'Ethical Engineering & Lifelong Learning', 'WAEC, NECO & University CS/Tech Readiness'],
    sum: 'Closing Senior Secondary Digital Technologies ready to innovate ethically across Nigeria’s digital economy.',
    sec1: 'Across JSS 1 to SS 3, you progressed from counting **8-bit Bytes** -> **Scratch Flowcharts** -> **HTML/CSS/JS** -> **Python & SQL Databases** -> **Networking & Cryptography** -> **Machine Learning, Cloud & Responsible Systems**. Carry technical rigour paired with unwavering **NDPA ethics** into universities and tech hubs nationwide!',
    tblHeaders: ['Stage Mastered', 'Core Capability', 'Lifelong Compass'],
    tblRows: [
      ['Algorithms & Code', 'Python, Data Structures, Big-O, Testing', 'Write readable, tested, bug-resilient code'],
      ['Systems & Data', 'CPU, TCP/IP, 3NF SQL, Encryption, Cloud', 'Protect user privacy & least-privilege security'],
      ['AI & Design', 'Supervised ML audits, SaaS/PaaS, PWAs', 'Verify facts & build inclusively for Nigerians']
    ],
    sec2: 'Technologies evolve every decade, yet **clear decomposition, continuous curiosity, clean data ethics, and empathy for real humans** never expire!',
    takeaways: [
      'Fundamental mastery of algorithms, 3NF data, security, and accessibility transcends passing tool trends.',
      'Ethical digital engineers verify AI claims, protect citizen data, and design inclusively.'
    ],
    qs: [
      { q: 'As programming frameworks evolve over your career, which core foundation remains permanently valuable?', opts: ['Memorizing yesterday’s exact button colours', 'Algorithmic decomposition, clean data modelling, security hygiene, and empathy for real users', 'Skipping testing forever', 'Using weak passwords'], ans: 1, exp: 'First-principles systems thinking transfers cleanly across every new language or platform.' },
      { q: 'Which principle unifies responsible AI usage, NDPA data compliance, and offline-resilient PWA engineering?', opts: ['Maximizing data collection greedily', 'Respecting human dignity, privacy, factual truth, and inclusive access for every citizen', 'Charging hidden fees', 'Hiding bugs silently'], ans: 1, exp: 'Human-centered ethical engineering builds trustworthy, inclusive technology.' }
    ]
  }
];

export const DIGITAL_TECH_SS_TOPICS: CurriculumTopic[] = [
  ...buildTermTopics('digtech', 'Digital Technologies', 'SS 1', '2nd Term', SS1_T2),
  ...buildTermTopics('digtech', 'Digital Technologies', 'SS 2', '2nd Term', SS2_T2),
  ...buildTermTopics('digtech', 'Digital Technologies', 'SS 3', '2nd Term', SS3_T2)
];
