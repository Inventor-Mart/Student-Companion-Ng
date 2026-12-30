import type { FoundationCurriculumLesson } from './foundationCurriculum';

export const FOUNDATION_JSS_LESSONS: FoundationCurriculumLesson[] = [
  // =========================================================================
  // JSS 1–3 READING & LITERACY (WEEKS 1–6)
  // =========================================================================
  {
    id: 'jss_read_w1',
    band: 'jss',
    track: 'reading',
    week: 1,
    level: 'Level 1',
    originClass: 'Primary 4',
    estimatedMinutes: 45,
    title: 'Multi-Syllable Decoding & Reading Fluency',
    objective: 'Break long JSS textbook words into manageable syllables and read aloud smoothly without guessing.',
    classworkLink: 'Helps learners read Basic Science, Civic Education, and Social Studies notes aloud accurately.',
    prerequisite: 'Basic single-syllable word recognition',
    lessonNote: {
      summary:
        'Many JSS students skip long words or guess them from the first two letters. When you slice a long word into small beats (syllables), you can pronounce almost any new textbook word accurately and remember its spelling too.',
      coreRules: [
        'Every syllable holds one vowel sound (a, e, i, o, u, or vowel team like ea, oa, ai).',
        'Spot familiar prefixes at the start (un-, re-, pre-, dis-) and suffixes at the end (-tion, -ment, -able, -ing).',
        'Split between two consonants in the middle of a word (e.g., com-pass, pic-ture, sub-ject).',
        'Blend each beat slowly first, then slide them together at normal speaking speed.'
      ],
      workedExamples: [
        {
          title: 'Breaking a Social Studies Word',
          problem: 'Decode the word: "transportation".',
          steps: [
            'Box the prefix: "trans-" (meaning across).',
            'Box the suffix: "-tion" (always sounds like "shun").',
            'Break the middle: "port-a".',
            'Join all beats smoothly: trans · por · ta · tion.'
          ],
          answer: 'trans-por-ta-tion (4 syllables)'
        },
        {
          title: 'Reading a Basic Science Word',
          problem: 'Decode the word: "evaporation".',
          steps: [
            'Mark the vowel sounds: e · va · po · ra · tion.',
            'Spot the familiar ending "-tion" ("shun").',
            'Say each beat evenly: e · va · po · ra · tion.',
            'Check meaning context: liquid turning to vapour.'
          ],
          answer: 'e-va-po-ra-tion (5 syllables)'
        }
      ],
      commonMistake: {
        wrong: 'Guessing "independent" as "important" just because both start with "i" and end with "t".',
        right: 'Slice it: in-de-pen-dent — read all four beats before saying the word.',
        why: 'Fast guessing drops accuracy in exams where two options look almost alike (e.g., evaporation vs. condensation).'
      },
      listenScript:
        'Welcome to Week 1: Breaking long words into syllables. Every syllable has one vowel sound. First, spot prefixes like un, re, or trans at the beginning, and suffixes like tion or ment at the end. Then read each beat clearly before joining them smoothly. Try tapping the beats of trans-por-ta-tion: four clean beats!'
    },
    coachGuide: {
      materialsNeeded: ['Notebook and pencil', 'Any JSS Basic Science or Civic textbook page', 'Highlighter or coloured pen'],
      timedSteps: [
        {
          phase: 'Warm-Up Beat Clap',
          minutes: 6,
          script: 'Say 5 Nigerian cities aloud (Lagos, Abuja, Kaduna, Ibadan, Port Harcourt). Have the learner clap once per vowel beat.'
        },
        {
          phase: 'Rule Mini-Lesson',
          minutes: 10,
          script: 'Teach the 3-step slicing rule: underline prefix, circle suffix, slash between middle consonants. Model with "government" and "information".'
        },
        {
          phase: 'Guided Word Surgery',
          minutes: 12,
          script: 'Pick 6 long words from the learner’s actual school note. Let the learner mark syllable breaks first, then read each aloud twice.'
        },
        {
          phase: 'Two-Pass Fluency Read',
          minutes: 10,
          script: 'Read a 5-sentence paragraph aloud once for accuracy, and a second time aiming for natural speaking rhythm without rushing.'
        },
        {
          phase: 'Exit Quiz & Confidence Close',
          minutes: 7,
          script: 'Run the 4-question Exit Quiz. Praise accurate slicing even before speed improves.'
        }
      ],
      stuckRescueTip: 'If the learner still guesses, cover the right half of the word with a thumb so they read beat by beat from left to right.',
      extensionChallenge: 'Ask the learner to write 3 five-syllable words from their favourite subject and quiz the coach on syllable counts.'
    },
    practiceDrills: [
      {
        id: 'jss_r1_p1',
        question: 'How many syllables are in the word "government"?',
        options: ['2 syllables', '3 syllables', '4 syllables', '5 syllables'],
        answerIndex: 1,
        hint: 'Clap as you say: gov · ern · ment.',
        explanation: '"Government" breaks into three clear vowel beats: gov-ern-ment.'
      },
      {
        id: 'jss_r1_p2',
        question: 'Which split correctly separates the prefix, root, and suffix in "unhappiness"?',
        options: ['un-hap-pi-ness', 'unha-ppi-ness', 'u-nhap-piness', 'un-happ-iness'],
        answerIndex: 0,
        hint: 'The prefix is "un-" and the suffix is "-ness".',
        explanation: 'Splitting off "un-" and "-ness" reveals the root word "happy" (hap-pi).'
      },
      {
        id: 'jss_r1_p3',
        question: 'Which ending always makes the sound "shun"?',
        options: ['-ment', '-tion', '-able', '-ness'],
        answerIndex: 1,
        hint: 'Think of na-tion, ac-tion, sta-tion.',
        explanation: 'The suffix "-tion" consistently sounds like "shun", making long words easy to finish.'
      },
      {
        id: 'jss_r1_p4',
        question: 'Where should you split the word "compass"?',
        options: ['co-mpass', 'com-pass', 'comp-ass', 'compa-ss'],
        answerIndex: 1,
        hint: 'Split right between the two middle consonants (m and p).',
        explanation: 'Splitting between "m" and "p" creates two clean beats: com-pass.'
      }
    ],
    exitQuiz: [
      {
        id: 'jss_r1_q1',
        question: 'How many syllables are in "population"?',
        options: ['3', '4', '5', '2'],
        answerIndex: 1,
        explanation: 'Po-pu-la-tion has 4 vowel beats.'
      },
      {
        id: 'jss_r1_q2',
        question: 'In "disagreement", what is the prefix?',
        options: ['agree', 'ment', 'dis-', 'ea'],
        answerIndex: 2,
        explanation: '"Dis-" sits at the front and changes the meaning to the opposite of agreement.'
      },
      {
        id: 'jss_r1_q3',
        question: 'Which word has the exact same syllable count as "electricity"? (e-lec-tri-ci-ty)',
        options: ['computer', 'agriculture', 'organisation', 'classroom'],
        answerIndex: 2,
        explanation: 'Both "e-lec-tri-ci-ty" and "or-ga-ni-sa-tion" have 5 syllables.'
      },
      {
        id: 'jss_r1_q4',
        question: 'What is the smartest step when you meet a long unknown word in an exam?',
        options: [
          'Skip it and guess randomly',
          'Say the first letter loudly',
          'Slice it into prefix, root, and suffix beats',
          'Read the word backwards'
        ],
        answerIndex: 2,
        explanation: 'Breaking a word into prefix, root, and suffix reveals both sound and meaning.'
      }
    ],
    parentTip: {
      title: '5-Minute Signboard Syllable Challenge',
      activity: 'While walking or riding through town, spot 4 long words on signboards, posters, or product packs (like "pharmacy", "supermarket", "information"). Take turns clapping out each syllable beat.',
      praisePrompt: 'You didn’t guess that long word—you broke it down cleanly and read every beat!'
    }
  },
  {
    id: 'jss_read_w2',
    band: 'jss',
    track: 'reading',
    week: 2,
    level: 'Level 1',
    originClass: 'Primary 4',
    estimatedMinutes: 45,
    title: 'Sentence Structure & Punctuation Pause',
    objective: 'Read sentences in natural meaning phrases and obey commas, full stops, question marks, and quotation marks.',
    classworkLink: 'Directly improves comprehension accuracy in English Language passages and exam instructions.',
    prerequisite: 'Week 1: Multi-Syllable Decoding',
    lessonNote: {
      summary:
        'Reading every word like a robot makes paragraphs lose their meaning. Punctuation marks are road signs: they tell your voice exactly when to pause, drop, rise, or change tone.',
      coreRules: [
        'Full stop (.) — stop completely for 1 full second and let your voice settle down.',
        'Comma (,) — take a short half-second breath to group ideas cleanly.',
        'Question mark (?) — lift your voice slightly at the end to signal a question.',
        'Every complete sentence needs a Subject (who/what) and a Predicate (the action or state).'
      ],
      workedExamples: [
        {
          title: 'How a Comma Changes Meaning',
          problem: 'Compare: "Let’s eat, Grandma." vs. "Let’s eat Grandma."',
          steps: [
            'Spot the comma before "Grandma" in the first sentence.',
            'Pause briefly after "eat": you are inviting Grandma to share a meal.',
            'Without the comma, it reads like Grandma is the food!'
          ],
          answer: 'The comma creates a vital pause that protects the real meaning.'
        },
        {
          title: 'Finding Subject and Action',
          problem: 'Identify the main subject and verb in: "After the heavy rain in Enugu, the traders reopened their stalls."',
          steps: [
            'Read the opening phrase before the comma ("After the heavy rain in Enugu") as time/place setup.',
            'Ask: Who performed the action? "the traders".',
            'Ask: What did they do? "reopened their stalls".'
          ],
          answer: 'Subject: the traders · Main action: reopened'
        }
      ],
      commonMistake: {
        wrong: 'Running straight across full stops in one breath until running out of air.',
        right: 'Drop your voice and pause at every full stop before starting the next sentence.',
        why: 'When two sentences blend together, students mix up which character did which action in comprehension questions.'
      },
      listenScript:
        'Punctuation marks are reading road signs. A comma is a quick breath. A full stop is a calm pause where your voice settles. A question mark lifts your voice at the end. When you obey punctuation, long sentences immediately make sense.'
    },
    coachGuide: {
      materialsNeeded: ['Short 1-paragraph newspaper or textbook story', 'Two coloured pencils (blue for subjects, green for verbs)'],
      timedSteps: [
        { phase: 'Traffic Light Read', minutes: 7, script: 'Label commas "yellow slow-down" and full stops "red stop". Read one funny sentence both ways (robot vs. road-sign).' },
        { phase: 'Subject + Action Hunt', minutes: 10, script: 'Underline who/what in blue and the main action in green across 4 sentences.' },
        { phase: 'Phrase Scooping', minutes: 12, script: 'Draw gentle pencil arcs under 3–4 word phrases so the learner reads in smooth chunks, not word-by-word.' },
        { phase: 'Fix the Run-On Paragraph', minutes: 9, script: 'Give a 3-sentence text missing full stops and capital letters. Let the learner insert them and read aloud.' },
        { phase: 'Exit Quiz & Feedback', minutes: 7, script: 'Complete the 4 exit quiz items and review one tricky comma item.' }
      ],
      stuckRescueTip: 'Have the learner tap the desk once for every comma and twice for every full stop while reading aloud.',
      extensionChallenge: 'Challenge the learner to write a 3-sentence mini-story using a comma, exclamation mark, and question mark correctly.'
    },
    practiceDrills: [
      {
        id: 'jss_r2_p1',
        question: 'Which sentence uses a comma to list items properly?',
        options: [
          'Kemi bought yam tomatoes, and pepper.',
          'Kemi bought yam, tomatoes, and pepper.',
          'Kemi, bought yam tomatoes and pepper.',
          'Kemi bought, yam tomatoes and pepper.'
        ],
        answerIndex: 1,
        hint: 'Separate each item in the list.',
        explanation: 'Commas cleanly separate yam, tomatoes, and pepper.'
      },
      {
        id: 'jss_r2_p2',
        question: 'What is the main subject in: "Before the bell rang, Sola finished her geometry drawing."?',
        options: ['the bell', 'geometry', 'Sola', 'drawing'],
        answerIndex: 2,
        hint: 'Look after the comma for the main doer of the sentence.',
        explanation: 'Sola is the person who finished the drawing.'
      },
      {
        id: 'jss_r2_p3',
        question: 'Which mark ends an indirect question like "She asked where the library was"?',
        options: ['Question mark (?)', 'Exclamation mark (!)', 'Full stop (.)', 'Comma (,)'],
        answerIndex: 2,
        hint: 'It is a statement reporting a question, not asking it directly.',
        explanation: 'Indirect questions are statements, so they end with a full stop.'
      },
      {
        id: 'jss_r2_p4',
        question: 'How should you read a word directly after a full stop?',
        options: ['Whisper it quickly', 'Begin a fresh breath and tone', 'Skip it', 'Join it with the previous sentence'],
        answerIndex: 1,
        hint: 'A full stop closes one complete thought.',
        explanation: 'A fresh breath resets your voice so each new idea stands clearly.'
      }
    ],
    exitQuiz: [
      {
        id: 'jss_r2_q1',
        question: 'Which option shows a complete sentence?',
        options: [
          'Because the bus arrived late in Oshodi.',
          'Running quickly across the wet field.',
          'The bus arrived ten minutes late.',
          'When our school team won.'
        ],
        answerIndex: 2,
        explanation: '"The bus arrived ten minutes late" has both a subject and a complete verb idea.'
      },
      {
        id: 'jss_r2_q2',
        question: 'Why are quotation marks (" ") used in a passage?',
        options: [
          'To show a word is misspelled',
          'To signal exact spoken words or a quoted phrase',
          'To replace every comma',
          'To end the whole story'
        ],
        answerIndex: 1,
        explanation: 'Quotation marks wrap exact speech so you know who is talking.'
      },
      {
        id: 'jss_r2_q3',
        question: 'In "Despite the noisy generator, David solved all ten equations.", the main action is:',
        options: ['noisy', 'generator', 'solved', 'despite'],
        answerIndex: 2,
        explanation: '"Solved" tells us what David actually did.'
      },
      {
        id: 'jss_r2_q4',
        question: 'Which punctuation mark invites a short half-second pause inside a sentence?',
        options: ['Full stop (.)', 'Comma (,)', 'Question mark (?)', 'Hyphen (-)'],
        answerIndex: 1,
        explanation: 'A comma signals a brief pause that separates phrases clearly.'
      }
    ],
    parentTip: {
      title: 'Evening News Headline Read-Aloud',
      activity: 'Pick 2 short paragraphs from a newspaper or WhatsApp school notice. Ask your child to read aloud and tap the table briefly at commas and stop calmly at full stops.',
      praisePrompt: 'Your reading sounded just like a clear news anchor—every sentence was easy to follow!'
    }
  },
  {
    id: 'jss_read_w3',
    band: 'jss',
    track: 'reading',
    week: 3,
    level: 'Level 2',
    originClass: 'Primary 5',
    estimatedMinutes: 50,
    title: 'Main Ideas & Supporting Details',
    objective: 'Separate the single big point of a paragraph from the examples, dates, and facts that prove it.',
    classworkLink: 'Makes note-taking, test revision, and BECE comprehension summaries twice as fast.',
    prerequisite: 'Week 2: Sentence Structure & Punctuation Pause',
    lessonNote: {
      summary:
        'A good paragraph works like an umbrella. The Main Idea is the umbrella covering the whole paragraph; Supporting Details are the smaller points underneath that explain, prove, or give examples of it.',
      coreRules: [
        'Ask: "If I could keep only ONE sentence to explain what this paragraph is mostly about, which would it be?"',
        'Check the first and last sentences first—authors place topic sentences there about 80% of the time.',
        'Repeated key nouns or ideas are giant signposts pointing to the main idea.',
        'Numbers, names, lists, and "for example" sentences are Supporting Details, not the main idea.'
      ],
      workedExamples: [
        {
          title: 'Umbrella vs. Raindrops',
          problem:
            'Passage: "Solar lamps are changing evening study across rural Nigeria. Students no longer breathe kerosene smoke while reading. Families also save money every week on fuel, and children can study safely for an extra two hours."',
          steps: [
            'Spot the umbrella statement: sentence 1 says solar lamps are changing evening study.',
            'Check sentences 2–4: no smoke, saves money, extra study hours — all explain HOW.',
            'Test: does sentence 1 cover all the other sentences? Yes.'
          ],
          answer: 'Main idea: Solar lamps are improving evening study for students across rural Nigeria.'
        },
        {
          title: 'Eliminating Too-Small Choices',
          problem: 'Which is a supporting detail from the passage above?',
          steps: [
            'Look for a specific benefit or fact rather than the whole message.',
            '"Families save money on fuel" covers only one benefit.'
          ],
          answer: 'Supporting detail: Families save money every week on fuel.'
        }
      ],
      commonMistake: {
        wrong: 'Picking a memorable fact or number as the main idea because it stands out.',
        right: 'Check whether the sentence covers ALL the other lines in the paragraph, not just one detail.',
        why: 'Multiple-choice exam distractors almost always put a true supporting detail as a trap option for "main idea".'
      },
      listenScript:
        'Think of a paragraph like an umbrella. The main idea is the wide umbrella that covers every sentence. Supporting details are examples, dates, and reasons standing underneath. Always check the first sentence, notice repeated words, and ask what the whole paragraph is mostly about.'
    },
    coachGuide: {
      materialsNeeded: ['Short 2-paragraph passage from Basic Science or Civic Ed', 'Notebook page drawn with an umbrella diagram'],
      timedSteps: [
        { phase: 'Topic vs. Main Idea Warm-Up', minutes: 7, script: 'Explain that "Rice" is just a topic (1 word), while "Jollof rice requires patience and balanced seasoning" is a main idea (a full point).' },
        { phase: 'Umbrella Visual Model', minutes: 12, script: 'Read the solar lamp example. Write the main idea on the umbrella top and 3 details on the handles/drops.' },
        { phase: 'Learner Passage Sort', minutes: 14, script: 'Give a short paragraph on recycling or road safety. Learner underlines main idea once and details twice.' },
        { phase: 'Distractor Elimination Game', minutes: 10, script: 'Show 4 options (too narrow, too broad, false, just right) and practice ruling out traps.' },
        { phase: 'Exit Quiz', minutes: 7, script: 'Complete the 4 exit questions and review the learner’s best explanation.' }
      ],
      stuckRescueTip: 'If the learner chooses a detail, ask: "Does the whole paragraph talk ONLY about that one fact?" Usually they smile and spot the bigger sentence.',
      extensionChallenge: 'Have the learner write a 4-sentence paragraph about their favourite sport, then let the coach find the umbrella sentence.'
    },
    practiceDrills: [
      {
        id: 'jss_r3_p1',
        question: 'Which statement is a TOPIC (not a full main idea)?',
        options: [
          'Regular sleep sharpens memory before exams.',
          'Drinking clean water prevents common illnesses.',
          'School sports',
          'Reading 20 minutes daily builds stronger vocabulary.'
        ],
        answerIndex: 2,
        hint: 'A main idea makes a complete point; a topic is just a label.',
        explanation: '"School sports" only names a subject without stating a main point about it.'
      },
      {
        id: 'jss_r3_p2',
        question:
          'Paragraph: "Tree planting protects Nigerian cities from harsh heat. Trees shade busy walkways and cool nearby houses. Their roots also hold soil firmly during heavy rainy-season floods." What is the main idea?',
        options: [
          'Tree roots hold soil firmly.',
          'Walkways get very hot in dry season.',
          'Tree planting helps protect Nigerian cities in several ways.',
          'Rainy-season floods happen every year.'
        ],
        answerIndex: 2,
        hint: 'Choose the umbrella sentence that includes both shade and flood control.',
        explanation: 'Both shade and root support fall under how tree planting protects cities.'
      },
      {
        id: 'jss_r3_p3',
        question: 'Where do authors MOST commonly place a paragraph’s main idea?',
        options: [
          'Hidden inside a footnote',
          'In the first or last sentence',
          'Only inside parentheses',
          'In the middle of a date'
        ],
        answerIndex: 1,
        hint: 'Think of where writers announce or wrap up their big point.',
        explanation: 'Opening and closing sentences most often state the core idea clearly.'
      },
      {
        id: 'jss_r3_p4',
        question: 'Which clue almost always signals a SUPPORTING DETAIL?',
        options: [
          'The title of the whole chapter',
          'Words like "For example", specific numbers, or names',
          'The broadest sentence covering everything',
          'A question with no answer'
        ],
        answerIndex: 1,
        hint: 'Details give proof and concrete examples.',
        explanation: 'Specific numbers, names, and "for example" statements support a bigger point.'
      }
    ],
    exitQuiz: [
      {
        id: 'jss_r3_q1',
        question:
          '"Keeping a neat timetable reduces homework stress. You know which subject comes next, avoid rushing late at night, and finish chores calmly." The sentence about avoiding rushing is a:',
        options: ['Title', 'Supporting detail', 'Main idea', 'Unrelated opinion'],
        answerIndex: 1,
        explanation: 'Avoiding rushing is one specific benefit supporting the main idea about timetables.'
      },
      {
        id: 'jss_r3_q2',
        question: 'Why do exam questions often include a TRUE detail among wrong main-idea options?',
        options: [
          'Because details are better than main ideas',
          'To check if you can separate one small fact from the big message',
          'Because every sentence is the main idea',
          'To make the passage longer'
        ],
        answerIndex: 1,
        explanation: 'Examiners test whether you can see the whole paragraph rather than just one fact.'
      },
      {
        id: 'jss_r3_q3',
        question:
          '"Nigeria has hundreds of vibrant languages. Hausa, Yoruba, and Igbo are widely spoken, while Edo, Tiv, Efik, and many others enrich local communities." Best main idea?',
        options: [
          'Igbo is spoken in the east.',
          'Nigeria is home to rich linguistic diversity.',
          'Efik is only used at markets.',
          'Languages are difficult to learn.'
        ],
        answerIndex: 1,
        explanation: 'This option covers all the languages listed without being too narrow.'
      },
      {
        id: 'jss_r3_q4',
        question: 'When revising a textbook page, underlining only the main ideas helps because:',
        options: [
          'You never have to attend class',
          'Your brain recalls the structure faster without memorising every word',
          'Supporting examples are always false',
          'It erases punctuation'
        ],
        answerIndex: 1,
        explanation: 'Spotting the main point anchors all supporting facts neatly in memory.'
      }
    ],
    parentTip: {
      title: 'One-Sentence Movie/Match Recap',
      activity: 'After your child watches a football match, cartoon, or documentary, ask: "Give me the umbrella main idea in ONE sentence, then 2 details that prove it."',
      praisePrompt: 'You nailed the main point without getting lost in tiny details!'
    }
  },
  {
    id: 'jss_read_w4',
    band: 'jss',
    track: 'reading',
    week: 4,
    level: 'Level 2',
    originClass: 'Primary 6',
    estimatedMinutes: 50,
    title: 'Inference & Reading Between the Lines',
    objective: 'Combine text clues with real-world sense to figure out feelings, causes, and unstated meanings.',
    classworkLink: 'Unlocks higher marks on "Why did the character..." and "What does the writer suggest?" exam questions.',
    prerequisite: 'Week 3: Main Ideas & Supporting Details',
    lessonNote: {
      summary:
        'Authors do not spell out every single feeling or reason directly. Inference is being a careful detective: Text Clue + What I Already Know = Smart Conclusion.',
      coreRules: [
        'Use the formula: Inference = Exact Clue in the text + Background Knowledge.',
        'Always point back to specific action or word clues—never invent facts with zero evidence.',
        'Watch body language verbs (slumped, grinned, slammed, whispered) to infer emotions.',
        'Eliminate conclusions that go too far or contradict even one sentence in the passage.'
      ],
      workedExamples: [
        {
          title: 'Detective Emotion Clue',
          problem: 'Text: "Amaka stared at her graded paper, tucked it swiftly into the bottom of her bag, and avoided eye contact with her friends." What can we infer?',
          steps: [
            'Spot the clues: stared, hid the paper swiftly, avoided eye contact.',
            'Connect with experience: students hide papers when disappointed or embarrassed.',
            'Form inference: Amaka is likely disappointed or upset about her score.'
          ],
          answer: 'Inference: Amaka probably did not perform as well as she hoped.'
        },
        {
          title: 'Inferring Weather/Time',
          problem: 'Text: "Shopkeepers hurried to roll down metal shutters and pull plastic basins inside as a cool wind swept red dust across the street."',
          steps: [
            'Clues: hurried to shut shops, cool wind, sweeping dust.',
            'Real-life link: that exact sudden wind precedes heavy rain or a storm.'
          ],
          answer: 'Inference: A rainstorm is about to start.'
        }
      ],
      commonMistake: {
        wrong: 'Writing a wild guess like "Amaka lost her school bag" when the text says she put the paper INSIDE her bag.',
        right: 'Anchor every inference to at least one quoted word or action clue from the passage.',
        why: 'Wild guesses fail because they ignore the actual words on the page.'
      },
      listenScript:
        'Reading between the lines turns you into a detective. Writers show clues instead of telling everything straight out. Just remember the magic formula: Text Clue plus What You Know equals a Smart Inference. Always point to the exact clue that proves your answer.'
    },
    coachGuide: {
      materialsNeeded: ['Short narrative paragraph', 'Two-column chart: "Clue from Text" | "My Conclusion"'],
      timedSteps: [
        { phase: 'Live Acting Clue', minutes: 6, script: 'Cross your arms, frown, and sigh loudly. Ask: "I didn’t say a word—how do you know I’m annoyed?" Connect that to reading.' },
        { phase: 'Formula Mini-Lesson', minutes: 10, script: 'Draw Text Clue + Brain Sense = Inference. Walk through the Amaka and storm examples.' },
        { phase: 'Two-Column Detective Work', minutes: 15, script: 'Read 3 short scenarios aloud. Learner writes the quoted clue on the left and the inference on the right.' },
        { phase: 'Spot the Unsupported Guess', minutes: 12, script: 'Compare one solid inference vs. one wild exaggeration and ask which phrase in the text defends the solid one.' },
        { phase: 'Exit Quiz', minutes: 7, script: 'Run the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Ask the learner: "Which single verb or adjective gave you that feeling?" Pointing to one word immediately grounds their answer.',
      extensionChallenge: 'Ask the learner to write 2 sentences showing someone is nervously waiting for an exam result WITHOUT using the words "nervous", "worried", or "scared".'
    },
    practiceDrills: [
      {
        id: 'jss_r4_p1',
        question: 'Text: "Tunde checked his wristwatch for the fifth time and paced toward the gate." What can you infer?',
        options: ['He forgot how to tell time.', 'He is impatiently waiting for someone.', 'He hates the school gate.', 'He wants to sell his watch.'],
        answerIndex: 1,
        hint: 'Why do people keep checking the time and pacing?',
        explanation: 'Repeated watch-checking and pacing clearly indicate impatient waiting.'
      },
      {
        id: 'jss_r4_p2',
        question: 'What is the safest formula for making an inference?',
        options: [
          'First thought + Random guess',
          'Exact text clue + Background knowledge',
          'Skipping the middle paragraph',
          'Always picking the longest answer'
        ],
        answerIndex: 1,
        hint: 'Good detectives combine evidence with common sense.',
        explanation: 'Combining real evidence from the text with everyday logic keeps inferences accurate.'
      },
      {
        id: 'jss_r4_p3',
        question: 'Text: "Despite the power outage, Musa’s notebook was full of neat diagrams the next morning." What does this suggest about Musa?',
        options: ['He copied from a friend.', 'He is resourceful and determined.', 'He owns the school generator.', 'He dislikes drawing.'],
        answerIndex: 1,
        hint: 'He found a way to finish quality work despite a setback.',
        explanation: 'Completing neat work during an outage shows determination and resourcefulness.'
      },
      {
        id: 'jss_r4_p4',
        question: 'Which statement is a DIRECT FACT rather than an inference?',
        options: [
          'Bola probably loves science.',
          'Bola scored 92% in the Biology test.',
          'Bola must have studied all night.',
          'Bola aims to become a surgeon.'
        ],
        answerIndex: 1,
        hint: 'Which sentence is explicitly measurable without guessing?',
        explanation: 'A stated score is a direct fact; motives or feelings would be inferences.'
      }
    ],
    exitQuiz: [
      {
        id: 'jss_r4_q1',
        question: '"The principal smiled widely, folded the letter neatly, and called the head boy into her office." You can infer the letter contained:',
        options: ['Bad news or punishment', 'Positive news or praise', 'An unpaid electricity bill', 'A blank sheet'],
        answerIndex: 1,
        explanation: 'Her wide smile and careful handling of the letter point strongly to good news.'
      },
      {
        id: 'jss_r4_q2',
        question: '"By 7:15 AM, the assembly ground was empty and every classroom door was shut." Most likely:',
        options: ['School was on holiday or classes had started.', 'Everyone was at the market.', 'It was midnight.', 'The buses had broken down globally.'],
        answerIndex: 0,
        explanation: 'Shut doors and an empty assembly ground at 7:15 AM fit normal lessons starting or a break.'
      },
      {
        id: 'jss_r4_q3',
        question: 'Which answer is TOO FAR (unsupported) after reading "Ngozi shivered and pulled her cardigan tighter"?',
        options: [
          'She feels cold.',
          'The room or weather might be chilly.',
          'She is wearing a cardigan.',
          'She is moving to Canada tomorrow.'
        ],
        answerIndex: 3,
        explanation: 'Moving countries has zero clue in the sentence.'
      },
      {
        id: 'jss_r4_q4',
        question: 'Why must you quote or mentally check text clues when answering inference questions?',
        options: [
          'To prove your conclusion is actually backed by the passage',
          'To increase the word count only',
          'Because authors never write facts',
          'To skip grammar checks'
        ],
        answerIndex: 0,
        explanation: 'Evidence keeps your reading accurate and earns full theory marks.'
      }
    ],
    parentTip: {
      title: 'Pause-and-Predict Story Time',
      activity: 'While reading a short news story or watching a family drama, pause for 10 seconds and ask: "How do you think that character feels right now—and what clue showed you?"',
      praisePrompt: 'Great detective work! You didn’t just guess—you pointed straight to the clue.'
    }
  },
  {
    id: 'jss_read_w5',
    band: 'jss',
    track: 'reading',
    week: 5,
    level: 'Level 3',
    originClass: 'JSS 1',
    estimatedMinutes: 50,
    title: 'Vocabulary from Context, Prefixes & Roots',
    objective: 'Unlock unfamiliar English and subject words using surrounding sentence clues plus word parts.',
    classworkLink: 'Builds independence during unseen BECE/termly exam passages when no dictionary is allowed.',
    prerequisite: 'Week 4: Inference & Reading Between the Lines',
    lessonNote: {
      summary:
        'You will meet new words in almost every exam. Instead of freezing, use two powerful tools: Context Clues (hints hiding in nearby words) and Word Parts (prefix + root + suffix).',
      coreRules: [
        'Look for Definition Clues: words like "means", "is called", or commas explaining the term.',
        'Look for Contrast Clues: words like "however", "unlike", or "but" tell you the opposite meaning.',
        'Know high-value prefixes: pre- (before), sub- (under), multi- (many), re- (again), anti- (against), un-/in-/dis- (not).',
        'Plug your guessed meaning back into the sentence to test whether it sounds completely natural.'
      ],
      workedExamples: [
        {
          title: 'Using a Contrast Clue',
          problem: '"Unlike his timid younger brother who stayed silent, Femi spoke boldly to the whole class." What does "timid" mean?',
          steps: [
            'Spot the contrast word "Unlike".',
            'Opposite of "spoke boldly" = shy, quiet, lacking confidence.',
            'Plug back in: "Unlike his shy younger brother..." — perfect fit!'
          ],
          answer: '"Timid" means shy or lacking confidence.'
        },
        {
          title: 'Word-Part Attack',
          problem: 'Unlock the meaning of "submarine".',
          steps: [
            'Prefix "sub-" = under/below.',
            'Root "marine" = sea/water.',
            'Combine: a vessel that operates under the sea.'
          ],
          answer: 'Submarine = undersea vessel.'
        }
      ],
      commonMistake: {
        wrong: 'Looking ONLY at the unfamiliar word in isolation and giving up.',
        right: 'Read the full sentence before AND after the mystery word to collect hints.',
        why: 'Surrounding sentences frequently reveal the exact meaning or its opposite.'
      },
      listenScript:
        'Never freeze when you see a big new word in an exam. First, check the sentence around it for contrast words like but or unlike. Second, break the word apart: sub means under, pre means before, multi means many. Finally, substitute your guess back into the sentence to see if it fits.'
    },
    coachGuide: {
      materialsNeeded: ['Index cards or torn notebook slips with prefixes', 'Highlighter'],
      timedSteps: [
        { phase: 'Prefix Power Sprint', minutes: 8, script: 'Quiz 6 fast prefixes: pre-, re-, un-, sub-, multi-, anti-. Brainstorm one familiar word for each.' },
        { phase: 'Context Clue Detective', minutes: 12, script: 'Walk through the "timid" contrast clue and a definition clue sentence.' },
        { phase: 'Blank-Replacement Practice', minutes: 14, script: 'Replace 4 hard words in a paragraph with a simple synonym that fits smoothly.' },
        { phase: 'Build-a-Word Game', minutes: 9, script: 'Combine prefixes + roots (e.g., pre + view, multi + purpose, sub + title) and define each aloud.' },
        { phase: 'Exit Quiz', minutes: 7, script: 'Complete the 4 exit questions.' }
      ],
      stuckRescueTip: 'Cover the hard word completely and ask: "What simple everyday word would fit in that blank?" Nine times out of ten they guess the exact meaning.',
      extensionChallenge: 'Pick 3 new terms from a JSS Basic Tech or Social Studies note and create clue-rich sentences for each.'
    },
    practiceDrills: [
      {
        id: 'jss_r5_p1',
        question: 'In "The river water was so murky that we could not see the stones below", "murky" means:',
        options: ['Crystal clear', 'Dark and cloudy', 'Warm and salty', 'Moving very fast'],
        answerIndex: 1,
        hint: 'If you cannot see stones below, how does the water look?',
        explanation: 'Not seeing beneath the surface signals cloudy or muddy water.'
      },
      {
        id: 'jss_r5_p2',
        question: 'What does the prefix "pre-" mean in words like "preview", "preheat", and "pre-test"?',
        options: ['After', 'Before', 'Without', 'Against'],
        answerIndex: 1,
        hint: 'When do you take a pre-test?',
        explanation: '"Pre-" means before or earlier than.'
      },
      {
        id: 'jss_r5_p3',
        question: '"Although the path looked perilous, the experienced guide led everyone safely." "Perilous" most nearly means:',
        options: ['Dangerous', 'Short', 'Flat', 'Bright'],
        answerIndex: 0,
        hint: 'Notice "Although ... safely" — it signals a contrast.',
        explanation: 'The contrast with "safely" shows "perilous" means dangerous.'
      },
      {
        id: 'jss_r5_p4',
        question: 'What does "multipurpose" mean?',
        options: ['Only one use', 'Zero uses', 'Having many uses', 'Hard to use'],
        answerIndex: 2,
        hint: 'Think of "multi-" as in multiply.',
        explanation: '"Multi-" means many, so multipurpose means useful for many jobs.'
      }
    ],
    exitQuiz: [
      {
        id: 'jss_r5_q1',
        question: '"We must conserve water during the harmattan dry season rather than waste it." "Conserve" means:',
        options: ['Pour away', 'Save and use carefully', 'Boil quickly', 'Sell loudly'],
        answerIndex: 1,
        explanation: 'The contrast "rather than waste it" proves conserve means save carefully.'
      },
      {
        id: 'jss_r5_q2',
        question: 'Which word contains a prefix meaning "under"?',
        options: ['Replay', 'Subway', 'Triangle', 'Unfair'],
        answerIndex: 1,
        explanation: '"Sub-" means under or beneath (a way running under ground).'
      },
      {
        id: 'jss_r5_q3',
        question: 'What is the smartest test after guessing a hard word’s meaning from context?',
        options: [
          'Substitute your guess into the sentence and read it again',
          'Ignore the sentence completely',
          'Spell the word twice',
          'Count its letters'
        ],
        answerIndex: 0,
        explanation: 'Plug-in checking confirms grammar and meaning match the sentence.'
      },
      {
        id: 'jss_r5_q4',
        question: '"The fragile glass vase cracked when it merely touched the wooden shelf." "Fragile" means:',
        options: ['Heavy', 'Easily broken', 'Expensive', 'Ancient'],
        answerIndex: 1,
        explanation: 'Cracking from a gentle touch proves it breaks easily.'
      }
    ],
    parentTip: {
      title: 'Word Detective of the Day',
      activity: 'Pick one big word from a label, advert, or TV news crawl each evening. Guess its meaning together from the sentence around it before checking a dictionary.',
      praisePrompt: 'Awesome clue-hunting—you figured out that big word without even opening a dictionary!'
    }
  },
  {
    id: 'jss_read_w6',
    band: 'jss',
    track: 'reading',
    week: 6,
    level: 'Level 3',
    originClass: 'JSS 2',
    estimatedMinutes: 55,
    title: 'Clear Short Theory Answers & Summaries',
    objective: 'Write crisp, complete, own-words answers to comprehension and theory questions in full sentences.',
    classworkLink: 'Directly raises marks in English summary sections, Civic Ed, and Basic Science theory papers.',
    prerequisite: 'Week 5: Vocabulary from Context, Prefixes & Roots',
    lessonNote: {
      summary:
        'Many JSS students understand a passage yet lose half their marks because they copy huge chunks blindly or answer in broken fragments. Clear short answers earn full credit fast.',
      coreRules: [
        'Use the P.E.E. check (mini style): Make your Point clearly + give brief Evidence from the text when asked.',
        'Echo key question words to form a complete sentence (e.g., "Why did...? She left early because...").',
        'For summaries, strip out examples, adjectives, and repetitions—keep ONLY the core idea in your own words.',
        'Re-read your written answer once to verify spelling, capital letter, and full stop.'
      ],
      workedExamples: [
        {
          title: 'Fixing a Fragment Answer',
          problem: 'Question: "Why did Ada arrive late to school?" Weak answer: "Because traffic."',
          steps: [
            'Turn the question phrase into a starter: "Ada arrived late to school because..."',
            'Add the exact reason clearly in full words.'
          ],
          answer: 'Strong answer: "Ada arrived late to school because heavy traffic delayed her bus."'
        },
        {
          title: 'Shrinking a Long Sentence to a Summary',
          problem: 'Original (22 words): "The diligent farmers in Benue woke up before sunrise every single day to harvest bright red tomatoes, sweet yams, and fresh peppers."',
          steps: [
            'Drop extra adjectives ("diligent", "bright red", "sweet", "fresh").',
            'Group specific items ("tomatoes, yams, peppers" → "crops").'
          ],
          answer: 'Summary (8 words): "Benue farmers woke early daily to harvest crops."'
        }
      ],
      commonMistake: {
        wrong: 'Copying three whole sentences word-for-word from the passage for a 1-sentence summary question.',
        right: 'Keep only the core fact, swap lists for one group word, and write one clean sentence.',
        why: 'Summary markers deduct marks for lifting chunks word-for-word and including extra examples.'
      },
      listenScript:
        'You have reached Week 6—putting everything together to write crisp theory answers. Echo the question to write a full sentence, leave out unnecessary examples in summaries, and always check capital letters and full stops. Short, clear, and accurate answers win the highest marks.'
    },
    coachGuide: {
      materialsNeeded: ['Lined exercise book', 'Short 2-paragraph passage with 2 theory prompts'],
      timedSteps: [
        { phase: 'Question-Echo Drill', minutes: 8, script: 'Say 3 questions aloud; learner instantly says the opening 4 words of a complete sentence answer.' },
        { phase: 'Trim-the-Fat Summary', minutes: 12, script: 'Show a 22-word sentence and cross out extra adjectives/lists together until only 8–10 punchy words remain.' },
        { phase: 'Guided Written Response', minutes: 15, script: 'Learner writes one full-sentence explanation and one 1-sentence summary from a fresh paragraph.' },
        { phase: 'Self-Edit Checklist', minutes: 10, script: 'Check 3 boxes: (1) Answered what was asked? (2) Own words? (3) Capital letter + full stop?' },
        { phase: 'Final Week 6 Exit Quiz', minutes: 10, script: 'Complete the 4 exit quiz questions and celebrate finishing all 6 weeks of Reading!' }
      ],
      stuckRescueTip: 'Have the learner say the short answer out loud first before touching the pen—spoken answers are naturally cleaner and in their own words.',
      extensionChallenge: 'Give a 3-line summary cap for an entire news article paragraph (maximum 15 words total).'
    },
    practiceDrills: [
      {
        id: 'jss_r6_p1',
        question: 'Which answer is best for: "State one benefit of planting school gardens"?',
        options: [
          'Vegetables and fun.',
          'School gardens provide fresh food for students and teach practical farming.',
          'Because teachers like green leaves and water every afternoon.',
          'Yes, gardens.'
        ],
        answerIndex: 1,
        hint: 'Pick the complete, focused sentence with no fluff.',
        explanation: 'It states clear benefits cleanly in a complete sentence.'
      },
      {
        id: 'jss_r6_p2',
        question: 'Which word best groups "mangoes, oranges, pawpaw, and bananas" for a summary?',
        options: ['Snacks', 'Fruits', 'Vegetables', 'Seeds'],
        answerIndex: 1,
        hint: 'Replacing lists with one category word keeps summaries short.',
        explanation: '"Fruits" replaces four words with one accurate summary term.'
      },
      {
        id: 'jss_r6_p3',
        question: 'What should you generally LEAVE OUT of a summary sentence?',
        options: [
          'The main action',
          'The key subject',
          'Long examples and repeated descriptions',
          'Correct punctuation'
        ],
        answerIndex: 2,
        hint: 'Summaries stay short by stripping out extra decoration.',
        explanation: 'Examples and repeated adjectives bloat summaries without adding the core point.'
      },
      {
        id: 'jss_r6_p4',
        question: 'Which is the best way to turn "Who invented the telephone?" into a full-sentence starter?',
        options: ['Because...', 'The telephone was invented by...', 'Yes it was...', 'Very smart...'],
        answerIndex: 1,
        hint: 'Echo the key words from the question.',
        explanation: 'Echoing the question guarantees a clear, direct, full sentence.'
      }
    ],
    exitQuiz: [
      {
        id: 'jss_r6_q1',
        question: 'Why do markers penalise "mindless lifting" (copying entire sentences verbatim) in summary questions?',
        options: [
          'Because neat handwriting is illegal',
          'Because copying does not prove you understood the core point',
          'Because passages are too short',
          'Because summaries must be in capital letters'
        ],
        answerIndex: 1,
        explanation: 'Writing in your own words proves genuine comprehension.'
      },
      {
        id: 'jss_r6_q2',
        question: 'Best 1-sentence summary of: "Heavy rain flooded three major roads in Lagos, causing buses to stall and workers to reach their offices two hours late."',
        options: [
          'Buses are yellow.',
          'Flooding from heavy rain delayed Lagos commuters severely.',
          'Workers should buy umbrellas.',
          'Three roads exist in Lagos.'
        ],
        answerIndex: 1,
        explanation: 'It captures cause and effect concisely in 8 clean words.'
      },
      {
        id: 'jss_r6_q3',
        question: 'Before moving to the next question in a theory exam, what quick check protects easy marks?',
        options: [
          'Close the booklet immediately',
          'Check it answers the prompt, uses complete phrasing, and has punctuation',
          'Erase half your sentence',
          'Rewrite the entire passage'
        ],
        answerIndex: 1,
        explanation: 'A 10-second check catches missing words, fragments, and punctuation slips.'
      },
      {
        id: 'jss_r6_q4',
        question: 'To keep a list short in a summary, "pens, pencils, erasers, and rulers" becomes:',
        options: ['Stationery', 'Furniture', 'Utensils', 'Garments'],
        answerIndex: 0,
        explanation: '"Stationery" accurately condenses all four writing supplies.'
      }
    ],
    parentTip: {
      title: 'Two-Minute Voice-Note Summary',
      activity: 'Ask your child to explain what they learned at school today in ONE crisp sentence first, before adding extra stories. Celebrate clear, punchy summaries.',
      praisePrompt: 'You finished all 6 weeks of Reading! Your answers are clear, confident, and straight to the point!'
    }
  },

  // =========================================================================
  // JSS 1–3 BASIC MATHS & ALGEBRA (WEEKS 1–6)
  // =========================================================================
  {
    id: 'jss_math_w1',
    band: 'jss',
    track: 'maths',
    week: 1,
    level: 'Level 1',
    originClass: 'Primary 4',
    estimatedMinutes: 50,
    title: 'Place Value, Factors, Multiples & Order of Operations',
    objective: 'Read large numbers accurately, find HCF/LCM quickly, and follow BODMAS without sign errors.',
    classworkLink: 'Builds rock-solid accuracy for every JSS 1–3 arithmetic, fraction, and algebra topic.',
    prerequisite: 'Confident times tables up to 12 × 12',
    lessonNote: {
      summary:
        'Big maths errors usually happen on small building blocks: reading digit values wrongly, confusing factors with multiples, or doing addition before multiplication.',
      coreRules: [
        'Place value grows ×10 each step left: Ones → Tens → Hundreds → Thousands → Ten Thousands → Millions.',
        'Factors divide INTO a number evenly (Factors of 12: 1, 2, 3, 4, 6, 12). Multiples grow BY skip-counting (Multiples of 12: 12, 24, 36...).',
        'Follow BODMAS strictly: Brackets → Orders (powers/roots) → Division & Multiplication (left to right) → Addition & Subtraction (left to right).'
      ],
      workedExamples: [
        {
          title: 'Applying BODMAS Correctly',
          problem: 'Evaluate: 8 + 4 × (6 − 3)',
          steps: [
            'Brackets first: 6 − 3 = 3 → expression becomes 8 + 4 × 3.',
            'Multiplication next (before addition!): 4 × 3 = 12.',
            'Addition last: 8 + 12 = 20.'
          ],
          answer: '20'
        },
        {
          title: 'Finding LCM of Two Numbers',
          problem: 'Find the LCM of 6 and 8.',
          steps: [
            'List multiples of 6: 6, 12, 18, 24, 30...',
            'List multiples of 8: 8, 16, 24, 32...',
            'Pick the smallest shared number: 24.'
          ],
          answer: 'LCM = 24'
        }
      ],
      commonMistake: {
        wrong: 'Solving 8 + 4 × 3 from left to right as 12 × 3 = 36.',
        right: 'Multiply first (4 × 3 = 12), then add 8 to get 20.',
        why: 'BODMAS prevents everyone from getting different answers to the same expression.'
      },
      listenScript:
        'Welcome to Week 1 Maths! Remember the easy trick for Factors versus Multiples: Factors are Few and fit inside; Multiples Multiply up and go on forever. And for mixed sums, obey BODMAS every time: Brackets, Orders, Division and Multiplication, then Addition and Subtraction.'
    },
    coachGuide: {
      materialsNeeded: ['Squared maths notebook', 'Pencil and ruler'],
      timedSteps: [
        { phase: 'Place Value Rapid Read', minutes: 7, script: 'Write 4,052,318. Ask for the value of the digit 5 (50,000) and digit 3 (300).' },
        { phase: 'Factors vs. Multiples Sort', minutes: 12, script: 'Contrast "Factors of 18" vs "First 5 multiples of 6". Coach the memory hook: "Factors fit in; Multiples grow big."' },
        { phase: 'BODMAS Ladder', minutes: 14, script: 'Solve 3 stepped problems together, crossing out one solved operation per line neatly downward.' },
        { phase: 'Beat-the-Trap Challenge', minutes: 10, script: 'Write 15 − 3 × 2 and 24 ÷ 4 × 2. Check the left-to-right rule for ÷ and ×.' },
        { phase: 'Exit Quiz', minutes: 7, script: 'Complete the 4 exit quiz questions.' }
      ],
      stuckRescueTip: 'Ask the learner to underline ONLY the very next step they are allowed to do under BODMAS before writing anything.',
      extensionChallenge: 'Try inserting one pair of brackets to make 2 + 3 × 4 − 1 equal 19.'
    },
    practiceDrills: [
      {
        id: 'jss_m1_p1',
        question: 'What is the place value of the digit 7 in 374,205?',
        options: ['7,000', '70,000', '700', '700,000'],
        answerIndex: 1,
        hint: 'Count places from the right: ones, tens, hundreds, thousands, ten-thousands.',
        explanation: 'The 7 sits in the ten-thousands column, so its value is 70,000.'
      },
      {
        id: 'jss_m1_p2',
        question: 'Evaluate: 10 + 2 × 5',
        options: ['60', '20', '17', '25'],
        answerIndex: 1,
        hint: 'Multiply BEFORE you add.',
        explanation: '2 × 5 = 10; then 10 + 10 = 20.'
      },
      {
        id: 'jss_m1_p3',
        question: 'Which number is a FACTOR of 24?',
        options: ['16', '9', '8', '48'],
        answerIndex: 2,
        hint: 'A factor divides evenly with zero remainder.',
        explanation: '24 ÷ 8 = 3 with no remainder, so 8 is a factor.'
      },
      {
        id: 'jss_m1_p4',
        question: 'What is the LCM (Lowest Common Multiple) of 4 and 6?',
        options: ['2', '12', '24', '10'],
        answerIndex: 1,
        hint: 'Multiples of 4: 4, 8, 12... Multiples of 6: 6, 12...',
        explanation: '12 is the smallest positive multiple both 4 and 6 share.'
      }
    ],
    exitQuiz: [
      {
        id: 'jss_m1_q1',
        question: 'Evaluate: (12 − 4) ÷ 2 + 5',
        options: ['9', '6', '15', '7'],
        answerIndex: 0,
        explanation: 'Brackets: 8 ÷ 2 + 5 → Division: 4 + 5 → Addition: 9.'
      },
      {
        id: 'jss_m1_q2',
        question: 'Find the HCF (Highest Common Factor) of 12 and 18.',
        options: ['3', '6', '36', '2'],
        answerIndex: 1,
        explanation: 'Common factors are 1, 2, 3, and 6; the highest is 6.'
      },
      {
        id: 'jss_m1_q3',
        question: 'Evaluate: 24 ÷ 4 × 2 (remember ÷ and × go left to right!)',
        options: ['3', '12', '8', '16'],
        answerIndex: 1,
        explanation: 'Do left to right: 24 ÷ 4 = 6, then 6 × 2 = 12.'
      },
      {
        id: 'jss_m1_q4',
        question: 'How many factors does the number 15 have in total?',
        options: ['2', '3', '4', '5'],
        answerIndex: 2,
        explanation: 'Factors of 15 are 1, 3, 5, and 15 (four factors).'
      }
    ],
    parentTip: {
      title: 'Grocery Price Mental Check',
      activity: 'Ask a quick mixed sum from shopping: "If 3 loaves of bread cost ₦1,200 each and you add ₦500 butter, do we multiply or add first?"',
      praisePrompt: 'Spot-on order of steps—you didn’t fall for the left-to-right trap!'
    }
  },
  {
    id: 'jss_math_w2',
    band: 'jss',
    track: 'maths',
    week: 2,
    level: 'Level 2',
    originClass: 'Primary 4',
    estimatedMinutes: 55,
    title: 'Fractions Operations (+, −, ×, ÷)',
    objective: 'Add, subtract, multiply, and divide fractions cleanly using LCM and Keep-Change-Flip.',
    classworkLink: 'Eliminates the #1 hurdle students face in JSS word problems, ratios, and algebraic fractions.',
    prerequisite: 'Week 1: HCF and LCM',
    lessonNote: {
      summary:
        'Fractions stop feeling scary once you remember ONE golden split: Adding & Subtracting need matching bottoms (LCM), while Multiplying & Dividing do NOT.',
      coreRules: [
        'Add / Subtract: Find the LCM of denominators, convert both fractions, then add/subtract ONLY the numerators.',
        'Multiply: Multiply tops together, multiply bottoms together, and simplify (cancel common factors first if you spot them).',
        'Divide: Use Keep · Change · Flip (KCF) — keep the first fraction, change ÷ to ×, flip the second fraction.',
        'Always leave final answers in simplest form (or mixed number when appropriate).'
      ],
      workedExamples: [
        {
          title: 'Adding Unlike Fractions',
          problem: 'Calculate: 1/3 + 1/4',
          steps: [
            'LCM of 3 and 4 is 12.',
            'Convert: 1/3 = 4/12 and 1/4 = 3/12.',
            'Add tops only: (4 + 3)/12 = 7/12.'
          ],
          answer: '7/12'
        },
        {
          title: 'Dividing Fractions (KCF)',
          problem: 'Calculate: 2/3 ÷ 4/5',
          steps: [
            'Keep 2/3 · Change ÷ to × · Flip 4/5 to 5/4.',
            'Multiply: (2 × 5) / (3 × 4) = 10/12.',
            'Simplify by dividing top & bottom by 2: 5/6.'
          ],
          answer: '5/6'
        }
      ],
      commonMistake: {
        wrong: 'Adding tops and bottoms straight across: 1/2 + 1/3 = 2/5.',
        right: 'Use LCM 6: 3/6 + 2/6 = 5/6 (notice 5/6 is bigger than 1/2, while 2/5 is smaller than 1/2!).',
        why: 'You can only add equal-sized pieces of the same whole.'
      },
      listenScript:
        'Here is the golden fraction split. For adding and subtracting, you must match the bottom numbers using LCM first, then only add or subtract the tops. For multiplying, go straight across. For dividing, use Keep, Change, Flip! Always simplify at the end.'
    },
    coachGuide: {
      materialsNeeded: ['Fraction strip drawings in notebook', 'Grid paper'],
      timedSteps: [
        { phase: 'Sanity Check Visual', minutes: 7, script: 'Draw two equal rectangles showing 1/2 + 1/3 to prove instantly that the sum must be MORE than 1/2.' },
        { phase: 'LCM Matching Practice', minutes: 15, script: 'Solve 1/2 + 1/4, 2/3 − 1/6, and 3/4 − 1/3 side by side neatly.' },
        { phase: 'Multiply & Cancel Shortcut', minutes: 12, script: 'Show cross-cancelling in 2/5 × 5/8 = 2/8 = 1/4 so numbers stay small.' },
        { phase: 'Keep-Change-Flip Drill', minutes: 12, script: 'Practice 3 fraction divisions aloud chanting "Keep · Change · Flip".' },
        { phase: 'Exit Quiz', minutes: 9, script: 'Run the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Put a bold box around the rule: "+/− needs same bottom. ×/÷ doesn’t." Have the learner touch the right rule before starting each question.',
      extensionChallenge: 'Solve a mixed-number problem: 1 1/2 + 2 1/3.'
    },
    practiceDrills: [
      {
        id: 'jss_m2_p1',
        question: 'Calculate: 1/2 + 1/4',
        options: ['2/6', '3/4', '1/6', '2/4'],
        answerIndex: 1,
        hint: 'Convert 1/2 to 2/4 first.',
        explanation: '2/4 + 1/4 = 3/4.'
      },
      {
        id: 'jss_m2_p2',
        question: 'Calculate: 2/3 × 3/5 (simplified)',
        options: ['6/8', '5/8', '2/5', '6/5'],
        answerIndex: 2,
        hint: 'Cancel the 3 on top and bottom, or simplify 6/15.',
        explanation: '(2 × 3)/(3 × 5) = 6/15 = 2/5.'
      },
      {
        id: 'jss_m2_p3',
        question: 'In Keep-Change-Flip, 3/4 ÷ 1/2 becomes:',
        options: ['4/3 × 1/2', '3/4 × 2/1', '3/4 × 1/2', '4/3 × 2/1'],
        answerIndex: 1,
        hint: 'Flip ONLY the second fraction.',
        explanation: 'Keep 3/4, change ÷ to ×, flip 1/2 to 2/1 → 6/4 = 1 1/2.'
      },
      {
        id: 'jss_m2_p4',
        question: 'Simplify 12/18 to lowest terms.',
        options: ['6/9', '4/6', '2/3', '3/4'],
        answerIndex: 2,
        hint: 'Divide both top and bottom by their HCF (6).',
        explanation: '12 ÷ 6 = 2 and 18 ÷ 6 = 3 → 2/3.'
      }
    ],
    exitQuiz: [
      {
        id: 'jss_m2_q1',
        question: 'Calculate: 5/6 − 1/3',
        options: ['4/3', '1/2', '4/6', '2/3'],
        answerIndex: 1,
        explanation: '1/3 = 2/6, so 5/6 − 2/6 = 3/6 = 1/2.'
      },
      {
        id: 'jss_m2_q2',
        question: 'Calculate: 3/5 ÷ 6/5',
        options: ['1/2', '18/25', '2', '3/6'],
        answerIndex: 0,
        explanation: 'Keep-Change-Flip: 3/5 × 5/6 = 15/30 = 1/2.'
      },
      {
        id: 'jss_m2_q3',
        question: 'Which statement about adding 1/4 + 1/5 is TRUE?',
        options: [
          'The denominator is 9',
          'The LCM denominator is 20',
          'You multiply straight across',
          'You flip the second fraction'
        ],
        answerIndex: 1,
        explanation: 'LCM of 4 and 5 is 20, giving 5/20 + 4/20 = 9/20.'
      },
      {
        id: 'jss_m2_q4',
        question: 'A tailor cuts 2/3 metre from a 1-metre cloth. How much cloth remains?',
        options: ['1/3 m', '2/3 m', '1/2 m', '3/2 m'],
        answerIndex: 0,
        explanation: '1 = 3/3, so 3/3 − 2/3 = 1/3 metre.'
      }
    ],
    parentTip: {
      title: 'Kitchen Fraction Halves & Quarters',
      activity: 'When slicing bread, fruit, or cake, ask: "If we eat 1/2 first and 1/4 later, how much of the whole is left?"',
      praisePrompt: 'You matched the pieces cleanly before adding—no straight-across mistake!'
    }
  },
  {
    id: 'jss_math_w3',
    band: 'jss',
    track: 'maths',
    week: 3,
    level: 'Level 2',
    originClass: 'Primary 5',
    estimatedMinutes: 50,
    title: 'Decimals, Percentages & Ratio Basics',
    objective: 'Convert smoothly between fractions, decimals, and percentages, and share quantities by ratio.',
    classworkLink: 'Directly powers discount shopping sums, test score percentages, and Business Studies calculations.',
    prerequisite: 'Week 2: Fractions Operations',
    lessonNote: {
      summary:
        'Fractions, decimals, and percentages are three costumes for the exact same value (1/2 = 0.5 = 50%). Once you master quick conversions and "percent = out of 100", everyday maths becomes effortless.',
      coreRules: [
        'Percent literally means "per 100" — so 25% = 25/100 = 0.25 = 1/4.',
        'To find X% of a number: (X / 100) × Number (or use easy chunks like 10% = move decimal 1 step left!).',
        'To share in a ratio (e.g., 2 : 3): add total parts (2 + 3 = 5), find 1 part (Total ÷ 5), then multiply each share.'
      ],
      workedExamples: [
        {
          title: 'Finding a Discount',
          problem: 'Find 20% of ₦5,000.',
          steps: [
            'Shortcut: 10% of ₦5,000 = ₦500.',
            'Double it for 20%: 2 × ₦500 = ₦1,000.'
          ],
          answer: '₦1,000'
        },
        {
          title: 'Sharing Money by Ratio',
          problem: 'Share ₦6,000 between Ayo and Chidi in the ratio 2 : 3.',
          steps: [
            'Total parts = 2 + 3 = 5 parts.',
            'Value of 1 part = ₦6,000 ÷ 5 = ₦1,200.',
            'Ayo gets 2 × ₦1,200 = ₦2,400 · Chidi gets 3 × ₦1,200 = ₦3,600.',
            'Check sum: 2,400 + 3,600 = 6,000.'
          ],
          answer: 'Ayo: ₦2,400 · Chidi: ₦3,600'
        }
      ],
      commonMistake: {
        wrong: 'Writing 3/4 as 0.34 or 34%.',
        right: 'Divide 3 ÷ 4 = 0.75 = 75% (since 100 ÷ 4 = 25, and 3 × 25 = 75).',
        why: 'Fraction digits do not simply slide behind a decimal point.'
      },
      listenScript:
        'Percent always means out of one hundred. To find ten percent quickly, simply slide the decimal point one step left. And when sharing in a ratio like two to three, always add the parts first to find five total parts, divide to get one share, then multiply each person’s share.'
    },
    coachGuide: {
      materialsNeeded: ['Conversion anchor chart (1/2, 1/4, 3/4, 1/5, 1/10)', 'Calculator only for final check'],
      timedSteps: [
        { phase: 'Anchor Match Sprint', minutes: 8, script: 'Drill instant recall of 1/2 = 0.5 = 50%, 1/4 = 0.25 = 25%, 3/4 = 0.75 = 75%, 1/5 = 0.2 = 20%.' },
        { phase: '10% Building Block Trick', minutes: 12, script: 'Find 10%, 20%, 5%, and 15% of ₦4,000 mentally using half/double steps.' },
        { phase: 'Ratio Sharing Box', minutes: 15, script: 'Draw 5 equal boxes for 2:3 sharing. Put ₦1,200 in each box so the visual clicks permanently.' },
        { phase: 'Test Score Percentage', minutes: 8, script: 'Convert a realistic score like 18/25 to a percentage (multiply top & bottom by 4 → 72%).' },
        { phase: 'Exit Quiz', minutes: 7, script: 'Run the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Always use the Naira example for ratios—students instinctively double-check money shares accurately!',
      extensionChallenge: 'Calculate the NEW price of a ₦12,000 school bag after a 25% discount.'
    },
    practiceDrills: [
      {
        id: 'jss_m3_p1',
        question: 'Convert 3/5 to a percentage.',
        options: ['35%', '60%', '53%', '30%'],
        answerIndex: 1,
        hint: '3/5 × 100 = 300 ÷ 5.',
        explanation: '3/5 = 60/100 = 60%.'
      },
      {
        id: 'jss_m3_p2',
        question: 'Find 15% of 200.',
        options: ['15', '20', '30', '35'],
        answerIndex: 2,
        hint: '10% = 20, 5% = 10.',
        explanation: '20 + 10 = 30.'
      },
      {
        id: 'jss_m3_p3',
        question: 'Share ₦1,000 in the ratio 1 : 4. What is the LARGER share?',
        options: ['₦200', '₦250', '₦800', '₦400'],
        answerIndex: 2,
        hint: 'Total parts = 1 + 4 = 5.',
        explanation: '1 part = ₦200; larger share = 4 × ₦200 = ₦800.'
      },
      {
        id: 'jss_m3_p4',
        question: 'Which value is LARGEST?',
        options: ['0.4', '35%', '1/2', '2/5'],
        answerIndex: 2,
        hint: 'Turn all four into percentages: 40%, 35%, 50%, 40%.',
        explanation: '1/2 = 50%, which is larger than 40% and 35%.'
      }
    ],
    exitQuiz: [
      {
        id: 'jss_m3_q1',
        question: 'A student scored 14 out of 20 in a quiz. What percentage is that?',
        options: ['14%', '60%', '70%', '75%'],
        answerIndex: 2,
        explanation: '14/20 = 70/100 = 70%.'
      },
      {
        id: 'jss_m3_q2',
        question: 'Write 0.08 as a percentage.',
        options: ['80%', '8%', '0.8%', '18%'],
        answerIndex: 1,
        explanation: '0.08 × 100 = 8%.'
      },
      {
        id: 'jss_m3_q3',
        question: '24 sweets are shared between two siblings in ratio 3 : 5. How many does the younger get (3 parts)?',
        options: ['9', '15', '8', '12'],
        answerIndex: 0,
        explanation: 'Total parts = 8; 1 part = 24 ÷ 8 = 3; 3 parts = 9 sweets.'
      },
      {
        id: 'jss_m3_q4',
        question: 'What is 25% of ₦8,000?',
        options: ['₦1,600', '₦2,000', '₦2,500', '₦4,000'],
        answerIndex: 1,
        explanation: '25% is 1/4, and ₦8,000 ÷ 4 = ₦2,000.'
      }
    ],
    parentTip: {
      title: 'Shop Discount Mental Race',
      activity: 'Next time you see a price tag or receipt total, ask your child: "What is 10% of that amount? What would 20% off save us?"',
      praisePrompt: 'Fast percentage thinking—you turned that into a real-life discount cleanly!'
    }
  },
  {
    id: 'jss_math_w4',
    band: 'jss',
    track: 'maths',
    week: 4,
    level: 'Level 2',
    originClass: 'Primary 6',
    estimatedMinutes: 50,
    title: 'Translating Word Problems into Equations',
    objective: 'Decode English story clues into clean maths operations and check if the answer makes real-world sense.',
    classworkLink: 'Converts reading confidence into high marks on multi-step JSS exam story questions.',
    prerequisite: 'Week 3: Decimals, Percentages & Ratios',
    lessonNote: {
      summary:
        'Word problems are simply English stories wearing maths clothes. Use the 4-step R.D.S.C. routine (Read · Draw/Write · Solve · Check) so you never guess an operation.',
      coreRules: [
        'Addition clues: total, sum, altogether, increased by, more than.',
        'Subtraction clues: difference, left, remained, decreased by, how many more/less.',
        'Multiplication clues: each, times, product, per (when scaling up).',
        'Division clues: shared equally, split into, average, how many groups.'
      ],
      workedExamples: [
        {
          title: 'Two-Step Market Story',
          problem: 'Kola bought 3 notebooks at ₦450 each and paid with a ₦2,000 note. What is his change?',
          steps: [
            'Step 1 (total cost): 3 × ₦450 = ₦1,350.',
            'Step 2 (change left): ₦2,000 − ₦1,350 = ₦650.',
            'Reality check: ₦1,350 + ₦650 = ₦2,000. Exact match!'
          ],
          answer: '₦650 change'
        },
        {
          title: 'Turning Words to Letters',
          problem: '"When 7 is added to twice a number x, the result is 19." Write the equation.',
          steps: [
            '"twice a number x" → 2x.',
            '"7 is added" → 2x + 7.',
            '"the result is 19" → = 19.'
          ],
          answer: '2x + 7 = 19'
        }
      ],
      commonMistake: {
        wrong: 'Grabbing all numbers in the story and randomly adding them together.',
        right: 'Read twice, identify what the final question actually asks for, and solve step by step.',
        why: 'One extra word like "change" or "each" completely flips which operation you need.'
      },
      listenScript:
        'Word problems are just stories waiting to be translated. Read the story slowly twice. Circle the numbers and underline the action words like altogether, left, each, or shared equally. Solve neatly one step at a time, and always check if your answer makes sense.'
    },
    coachGuide: {
      materialsNeeded: ['Notebook', '4-column clue-word reference sheet (+, −, ×, ÷)'],
      timedSteps: [
        { phase: 'Clue-Word Rapid Sort', minutes: 8, script: 'Call out 8 words ("altogether", "quotient", "change", "product", "shared equally"). Learner points to +, −, ×, or ÷.' },
        { phase: 'Model R.D.S.C.', minutes: 12, script: 'Walk through the Kola market story showing both steps and the sanity check.' },
        { phase: 'No-Solving Translation Drill', minutes: 13, script: 'Give 4 stories where the learner ONLY writes the equation (no computing yet)—takes away calculation panic!' },
        { phase: 'Full 2-Step Solve', minutes: 10, script: 'Learner solves two full Nigerian real-life stories with units (₦, km, hours).' },
        { phase: 'Exit Quiz', minutes: 7, script: 'Complete the 4 exit questions.' }
      ],
      stuckRescueTip: 'Ask the learner to act out the story using tiny numbers (like 2 books at ₦10 with ₦50). The right operation immediately jumps out!',
      extensionChallenge: 'Have the learner invent a 2-step market word problem for the coach to solve.'
    },
    practiceDrills: [
      {
        id: 'jss_m4_p1',
        question: 'Which expression represents "5 less than a number y"?',
        options: ['5 − y', 'y − 5', '5y', 'y + 5'],
        answerIndex: 1,
        hint: 'Start with y, then take away 5.',
        explanation: '"5 less than y" means subtract 5 from y → y − 5.'
      },
      {
        id: 'jss_m4_p2',
        question: '4 identical pens cost ₦600. How much does 1 pen cost?',
        options: ['₦2,400', '₦150', '₦200', '₦120'],
        answerIndex: 1,
        hint: 'Share ₦600 equally among 4 pens.',
        explanation: '₦600 ÷ 4 = ₦150 per pen.'
      },
      {
        id: 'jss_m4_p3',
        question: 'A bus leaves Ibadan with 38 passengers. 12 get off and 9 board. How many are on board now?',
        options: ['35', '41', '59', '17'],
        answerIndex: 0,
        hint: 'Subtract the 12 leaving, then add the 9 boarding.',
        explanation: '38 − 12 = 26; 26 + 9 = 35 passengers.'
      },
      {
        id: 'jss_m4_p4',
        question: 'Translate: "Three times a number n gives 27."',
        options: ['n + 3 = 27', '3n = 27', 'n − 3 = 27', 'n ÷ 3 = 27'],
        answerIndex: 1,
        hint: '"Times" means multiplication.',
        explanation: 'Three times n is written cleanly as 3n = 27.'
      }
    ],
    exitQuiz: [
      {
        id: 'jss_m4_q1',
        question: 'Halima buys 2 skirts at ₦2,500 each and pays with ₦10,000. Her change is:',
        options: ['₦7,500', '₦5,000', '₦2,500', '₦4,500'],
        answerIndex: 1,
        explanation: '2 × ₦2,500 = ₦5,000; ₦10,000 − ₦5,000 = ₦5,000.'
      },
      {
        id: 'jss_m4_q2',
        question: 'Which phrase strongly signals DIVISION?',
        options: ['Increased by', 'Altogether', 'Shared equally among', 'How much taller'],
        answerIndex: 2,
        explanation: 'Equal sharing directly translates to division.'
      },
      {
        id: 'jss_m4_q3',
        question: 'Translate: "The difference between a number p and 4 is 11" (assuming p is larger).',
        options: ['p + 4 = 11', 'p − 4 = 11', '4p = 11', 'p ÷ 4 = 11'],
        answerIndex: 1,
        explanation: '"Difference" signals subtraction: p − 4 = 11.'
      },
      {
        id: 'jss_m4_q4',
        question: 'Why should you test your final answer with units back inside the story?',
        options: [
          'To waste exam time',
          'To catch impossible answers instantly',
          'To avoid writing equations',
          'To change the question'
        ],
        answerIndex: 1,
        explanation: 'Sanity checking catches flipped signs and unit slips immediately.'
      }
    ],
    parentTip: {
      title: 'Real-Life Change Check',
      activity: 'Before paying at a kiosk or bakery, ask your child: "Two snacks at that price—how much change should we expect from this note?"',
      praisePrompt: 'You translated the story into maths effortlessly and even checked the change!'
    }
  },
  {
    id: 'jss_math_w5',
    band: 'jss',
    track: 'maths',
    week: 5,
    level: 'Level 3',
    originClass: 'JSS 1',
    estimatedMinutes: 50,
    title: 'Directed (Negative) Numbers & Number Line',
    objective: 'Add, subtract, multiply, and divide positive and negative numbers with total sign accuracy.',
    classworkLink: 'Essential for algebra, coordinates, temperature, and profit/loss maths in JSS and SS.',
    prerequisite: 'Week 4: Translating Word Problems into Equations',
    lessonNote: {
      summary:
        'Negative numbers feel completely natural when you picture either a Number Line (left = smaller, right = bigger) or Money (positive = cash you have, negative = debt you owe).',
      coreRules: [
        'On the number line, −2 is GREATER than −9 because it sits further to the right.',
        'Subtracting a negative becomes adding: a − (−b) = a + b (two touching minuses become a plus!).',
        'For × and ÷ ONLY: Same signs → POSITIVE (+ × + = +, − × − = +). Different signs → NEGATIVE (+ × − = −).'
      ],
      workedExamples: [
        {
          title: 'Adding & Subtracting Signed Numbers',
          problem: 'Evaluate: −5 + 8 and −3 − (−7)',
          steps: [
            '−5 + 8: Owe ₦5, earn ₦8 → pay off debt and keep +3.',
            '−3 − (−7): two touching minuses become + → −3 + 7 = +4.'
          ],
          answer: '+3 and +4'
        },
        {
          title: 'Multiplying Negatives',
          problem: 'Evaluate: (−4) × (−6) and (−3) × 5',
          steps: [
            '(−4) × (−6): same signs → positive → +24.',
            '(−3) × 5: different signs → negative → −15.'
          ],
          answer: '+24 and −15'
        }
      ],
      commonMistake: {
        wrong: 'Applying "two negatives make a positive" to addition like −4 + (−5) = +9.',
        right: 'Owe ₦4 AND owe ₦5 more = owe ₦9 (−9)! The rule applies to ×, ÷, and touching −(−).',
        why: 'Mixing up addition sign rules with multiplication sign rules causes the majority of algebra mistakes.'
      },
      listenScript:
        'Think of negative numbers like owing money and positive numbers like cash in hand. Minus four plus minus five means you owe four and owe five more—that is minus nine! Only when multiplying, dividing, or seeing two minuses touching side by side do two negatives turn positive.'
    },
    coachGuide: {
      materialsNeeded: ['Horizontal number line drawn from −10 to +10'],
      timedSteps: [
        { phase: 'Number Line Jump Warm-Up', minutes: 8, script: 'Put a pencil tip on −3. Jump right 5 steps (+2), then jump left 6 steps (−4).' },
        { phase: 'Cash vs. Debt Rule', minutes: 12, script: 'Frame −4 + 9, −7 + 2, and −3 − 5 as money owed vs. earned.' },
        { phase: 'Touching-Minuses Trick', minutes: 10, script: 'Circle −(−) in bright colour and replace it with a single big + sign.' },
        { phase: 'Multiply/Divide Sign Table', minutes: 12, script: 'Practice 6 quick sign drills: same signs (+), different signs (−).' },
        { phase: 'Exit Quiz', minutes: 8, script: 'Run the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Never let the learner confuse −5 − 3 with (−5) × (−3). Write a huge "AND" between them: "owe 5 AND owe 3".',
      extensionChallenge: 'Try evaluating (−2) × (3 − 8) + (−4).'
    },
    practiceDrills: [
      {
        id: 'jss_m5_p1',
        question: 'Which number is GREATER?',
        options: ['−10', '−3', '−15', '−7'],
        answerIndex: 1,
        hint: 'Closer to zero from the left means larger.',
        explanation: '−3 sits furthest right on the number line.'
      },
      {
        id: 'jss_m5_p2',
        question: 'Evaluate: −6 + 10',
        options: ['−16', '−4', '4', '16'],
        answerIndex: 2,
        hint: 'Owe 6, receive 10.',
        explanation: 'Paying off 6 leaves +4.'
      },
      {
        id: 'jss_m5_p3',
        question: 'Evaluate: 5 − (−3)',
        options: ['2', '8', '−8', '−2'],
        answerIndex: 1,
        hint: 'Two touching minuses turn into a plus.',
        explanation: '5 + 3 = 8.'
      },
      {
        id: 'jss_m5_p4',
        question: 'Evaluate: (−4) × 6',
        options: ['24', '−24', '−10', '10'],
        answerIndex: 1,
        hint: 'Different signs in multiplication give a negative.',
        explanation: 'Negative × Positive = Negative → −24.'
      }
    ],
    exitQuiz: [
      {
        id: 'jss_m5_q1',
        question: 'Evaluate: −7 − 4',
        options: ['−3', '3', '−11', '11'],
        answerIndex: 2,
        explanation: 'Start at −7 and move 4 steps further left → −11.'
      },
      {
        id: 'jss_m5_q2',
        question: 'Evaluate: (−5) × (−3)',
        options: ['−15', '15', '−8', '8'],
        answerIndex: 1,
        explanation: 'Same signs multiply to give a positive: +15.'
      },
      {
        id: 'jss_m5_q3',
        question: 'Evaluate: (−20) ÷ 4',
        options: ['5', '−5', '−16', '16'],
        answerIndex: 1,
        explanation: 'Different signs in division yield a negative: −5.'
      },
      {
        id: 'jss_m5_q4',
        question: 'Freezer temperature drops from 2°C by 7°C. What is the new temperature?',
        options: ['9°C', '−5°C', '5°C', '−9°C'],
        answerIndex: 1,
        explanation: '2 − 7 = −5°C.'
      }
    ],
    parentTip: {
      title: 'Lift Floor or Savings Balance Game',
      activity: 'Use underground car park floors (−1, −2) or wallet borrowing to ask quick mental questions like: "If you owe ₦200 and pay back ₦500, where are you?"',
      praisePrompt: 'Your negative number signs are super sharp—no more sign mix-ups!'
    }
  },
  {
    id: 'jss_math_w6',
    band: 'jss',
    track: 'maths',
    week: 6,
    level: 'Level 3',
    originClass: 'JSS 1',
    estimatedMinutes: 55,
    title: 'Simple Linear Equations & Algebraic Thinking',
    objective: 'Solve one-step and two-step equations for x cleanly using the balance-scale method.',
    classworkLink: 'Prepares learners directly for JSS 3 BECE algebra and smooth SS 1 Maths entry.',
    prerequisite: 'Week 5: Directed Numbers & Number Line',
    lessonNote: {
      summary:
        'An equation is a balanced weighing scale. Whatever operation you apply to the left side, you MUST apply to the right side so the scale stays perfectly level while you uncover x.',
      coreRules: [
        'Use opposite (inverse) operations: + undoes −, and × undoes ÷.',
        'For 2-step equations (ax + b = c): undo the + or − FIRST, then undo the × or ÷ last.',
        'Collect like terms on each side cleanly (e.g., 3x + 2x = 5x, never add 3x + 2 into 5x!).',
        'Always verify by plugging your final x back into the ORIGINAL equation.'
      ],
      workedExamples: [
        {
          title: 'Two-Step Balance Method',
          problem: 'Solve: 3x + 5 = 20',
          steps: [
            'Subtract 5 from both sides: 3x = 15.',
            'Divide both sides by 3: x = 5.',
            'Check: 3(5) + 5 = 15 + 5 = 20 ✓'
          ],
          answer: 'x = 5'
        },
        {
          title: 'Variables on Both Sides',
          problem: 'Solve: 5x − 2 = 2x + 10',
          steps: [
            'Subtract 2x from both sides: 3x − 2 = 10.',
            'Add 2 to both sides: 3x = 12.',
            'Divide by 3: x = 4.',
            'Check: LHS = 20−2 = 18; RHS = 8+10 = 18 ✓'
          ],
          answer: 'x = 4'
        }
      ],
      commonMistake: {
        wrong: 'Combining unlike terms like 4x + 3 = 7x.',
        right: 'Keep x-terms and plain numbers separate—you can only combine terms with the same variable.',
        why: '4 bags of rice plus 3 loose naira is NOT 7 bags of rice.'
      },
      listenScript:
        'Think of every equation like a perfectly balanced scale. Do the same move to both sides to unwrap x. Undo addition or subtraction first, then undo multiplication or division. And always plug your answer back in to prove you got it right.'
    },
    coachGuide: {
      materialsNeeded: ['Lined notebook', 'Simple sketch of a balance scale'],
      timedSteps: [
        { phase: 'Mystery Box Warm-Up', minutes: 7, script: 'Play "I thought of a number, doubled it, added 3, and got 11." Learner works backwards: 11 − 3 = 8, 8 ÷ 2 = 4.' },
        { phase: 'Balance Scale Formal Steps', minutes: 15, script: 'Connect the backwards game to written steps for 2x + 3 = 11 and 4y − 7 = 17.' },
        { phase: 'Collect Like Terms', minutes: 12, script: 'Practice simplifying 5x + 3 + 2x − 1 = 7x + 2, then solve 5x − 2 = 2x + 10.' },
        { phase: 'Plug-Back Check Habit', minutes: 11, script: 'Have the learner verify every single answer by substitution—no teacher needed to tell if they are right!' },
        { phase: 'Final Week 6 Exit Quiz', minutes: 10, script: 'Run the 4 exit quiz items and celebrate finishing the 6-week Maths Reset!' }
      ],
      stuckRescueTip: 'Draw a vertical dashed line straight down through the "=" sign so left-side moves and right-side moves never get mixed up.',
      extensionChallenge: 'Solve 2(x + 3) = 18 using expansion or dividing both sides by 2 first.'
    },
    practiceDrills: [
      {
        id: 'jss_m6_p1',
        question: 'Solve for x: x + 9 = 16',
        options: ['25', '7', '−7', '6'],
        answerIndex: 1,
        hint: 'Subtract 9 from both sides.',
        explanation: 'x = 16 − 9 = 7.'
      },
      {
        id: 'jss_m6_p2',
        question: 'Solve for y: 4y − 3 = 17',
        options: ['5', '3.5', '20', '4'],
        answerIndex: 0,
        hint: 'Add 3 first (4y = 20), then divide by 4.',
        explanation: '4y = 20 → y = 5. Check: 4(5) − 3 = 17.'
      },
      {
        id: 'jss_m6_p3',
        question: 'Simplify: 6a + 4 − 2a + 5',
        options: ['8a + 9', '4a + 9', '13a', '4a − 1'],
        answerIndex: 1,
        hint: 'Group a-terms with a-terms, and plain numbers with plain numbers.',
        explanation: '(6a − 2a) + (4 + 5) = 4a + 9.'
      },
      {
        id: 'jss_m6_p4',
        question: 'Solve: 5x = 2x + 12',
        options: ['x = 3', 'x = 4', 'x = 6', 'x = 2'],
        answerIndex: 1,
        hint: 'Subtract 2x from both sides first.',
        explanation: '3x = 12 → x = 4.'
      }
    ],
    exitQuiz: [
      {
        id: 'jss_m6_q1',
        question: 'Solve: 3x − 5 = 16',
        options: ['x = 7', 'x = 11/3', 'x = 21', 'x = 5'],
        answerIndex: 0,
        explanation: '3x = 21 → x = 7.'
      },
      {
        id: 'jss_m6_q2',
        question: 'Solve: x/4 = 6',
        options: ['1.5', '10', '24', '2'],
        answerIndex: 2,
        explanation: 'Multiply both sides by 4: x = 24.'
      },
      {
        id: 'jss_m6_q3',
        question: 'Solve: 7m + 2 = 3m + 18',
        options: ['m = 4', 'm = 5', 'm = 2', 'm = 3'],
        answerIndex: 0,
        explanation: '4m = 16 → m = 4.'
      },
      {
        id: 'jss_m6_q4',
        question: 'A quick way to prove your solved value for x is 100% correct is to:',
        options: [
          'Double it',
          'Substitute it back into the original equation and check both sides match',
          'Add 1 to both sides',
          'Guess a smaller number'
        ],
        answerIndex: 1,
        explanation: 'Substitution confirms left side equals right side instantly.'
      }
    ],
    parentTip: {
      title: 'Think-of-a-Number Reverse Riddle',
      activity: 'Take turns creating number riddles at dinner: "I picked a number, tripled it, added 2, and got 17. What was my number?"',
      praisePrompt: 'You completed all 6 weeks of Basic Maths & Algebra! You can now check your own answers like a pro!'
    }
  }
];
