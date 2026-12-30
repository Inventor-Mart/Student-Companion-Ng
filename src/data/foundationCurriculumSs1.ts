import type { FoundationCurriculumLesson } from './foundationCurriculum';

export const FOUNDATION_SS1_LESSONS: FoundationCurriculumLesson[] = [
  // =========================================================================
  // SS 1 READING & LITERACY (WEEKS 1–6)
  // =========================================================================
  {
    id: 'ss1_read_w1',
    band: 'ss1',
    track: 'reading',
    week: 1,
    level: 'Level 1',
    originClass: 'JSS 1',
    estimatedMinutes: 50,
    title: 'Academic Word Attack & Technical Terms',
    objective: 'Dissect senior-secondary vocabulary in Physics, Biology, Economics, and English using roots, prefixes, and suffixes.',
    classworkLink: 'Helps SS 1 students read dense subject textbooks without shutting down when technical terms appear.',
    prerequisite: 'Solid syllable awareness and basic English fluency',
    lessonNote: {
      summary:
        'SS 1 introduces hundreds of technical words overnight. Almost all academic terms are built from small Greek and Latin Lego blocks—learn 10 core roots and you suddenly unlock dozens of words across every subject.',
      coreRules: [
        'Bio- = life · Geo- = earth · Hydro- = water · Thermo- = heat · Photo- = light.',
        'Micro- = very small · Macro- = large · Auto- = self · Mono- = one · Poly- = many.',
        'Suffix tells word class: -tion/-ity/-ment (noun), -ise/-ate (verb), -ous/-al/-ic (adjective).',
        'Combine parts literally first, then check the exact subject definition in context.'
      ],
      workedExamples: [
        {
          title: 'Decoding a Biology Term',
          problem: 'Unlock "photosynthesis" using word parts.',
          steps: [
            '"photo-" = light.',
            '"syn-" = together.',
            '"thesis" = placing/making.',
            'Literal meaning: making food together using light.'
          ],
          answer: 'Photosynthesis = process of making food using light energy.'
        },
        {
          title: 'Decoding an Economics Term',
          problem: 'Contrast "microeconomics" vs. "macroeconomics".',
          steps: [
            '"micro-" = small scale (individuals, single households, one firm).',
            '"macro-" = large scale (entire country, inflation, GDP, national employment).'
          ],
          answer: 'Micro = individual units · Macro = whole economy.'
        }
      ],
      commonMistake: {
        wrong: 'Memorising long textbook definitions word-for-word without knowing what the root means.',
        right: 'Anchor the term to its root first so you can explain it accurately even under exam pressure.',
        why: 'Rote memorisation collapses the moment a WAEC question rephrases a sentence.'
      },
      listenScript:
        'Senior secondary textbooks use big technical words, but they are built from tiny building blocks. Photo means light, hydro means water, micro means small, and macro means large. Break every new word into its blocks first—understanding beats blind cramming every time.'
    },
    coachGuide: {
      materialsNeeded: ['One SS 1 Biology/Economics/Geography page', 'Root-word table in notebook'],
      timedSteps: [
        { phase: 'Subject Term Scan', minutes: 8, script: 'Open a real SS 1 textbook page and circle 5 intimidating terms together.' },
        { phase: 'Lego-Block Root Lesson', minutes: 12, script: 'Teach bio, hydro, thermo, geo, micro, macro, poly, auto with one word each.' },
        { phase: 'Decode the 5 Terms', minutes: 15, script: 'Learner breaks each circled word into prefix/root/suffix and drafts a plain-English meaning before checking the glossary.' },
        { phase: 'Suffix Word-Class Check', minutes: 8, script: 'Practice flipping "economy" (noun) → "economic" (adj) → "economise" (verb).' },
        { phase: 'Exit Quiz', minutes: 7, script: 'Complete the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Pair each root with one familiar everyday word (e.g., "hydro" → hydro-electric Kainji Dam; "photo" → photograph).',
      extensionChallenge: 'Explain the difference between "autotroph" and "heterotroph" purely from roots.'
    },
    practiceDrills: [
      {
        id: 'ss1_r1_p1',
        question: 'In "thermometer" and "geothermal", the root "therm-" relates to:',
        options: ['Water', 'Heat / temperature', 'Sound', 'Speed'],
        answerIndex: 1,
        hint: 'Think of a thermometer measuring fever.',
        explanation: '"Therm-" comes from the Greek word for heat.'
      },
      {
        id: 'ss1_r1_p2',
        question: 'Which term refers to the study of the ENTIRE national economy (inflation, unemployment, GDP)?',
        options: ['Microeconomics', 'Macroeconomics', 'Demography', 'Cartography'],
        answerIndex: 1,
        hint: '"Macro-" means large-scale.',
        explanation: 'Macroeconomics examines large, economy-wide patterns.'
      },
      {
        id: 'ss1_r1_p3',
        question: 'The prefix "poly-" in "polygon" and "polysaccharide" means:',
        options: ['One', 'Two', 'Many', 'Empty'],
        answerIndex: 2,
        hint: 'A polygon has many sides.',
        explanation: '"Poly-" means many or multiple.'
      },
      {
        id: 'ss1_r1_p4',
        question: 'Which suffix turns a word into a NOUN naming a process or concept?',
        options: ['-ous', '-tion', '-ly', '-ify'],
        answerIndex: 1,
        hint: 'Think of inflation, respiration, combustion.',
        explanation: '"-tion" signals a noun (usually a process or state).'
      }
    ],
    exitQuiz: [
      {
        id: 'ss1_r1_q1',
        question: '"Hydroelectric" power (like Kainji Dam) generates electricity using:',
        options: ['Wind', 'Sunlight', 'Moving water', 'Coal'],
        answerIndex: 2,
        explanation: '"Hydro-" means water.'
      },
      {
        id: 'ss1_r1_q2',
        question: 'An "autobiography" is a life story written by:',
        options: ['A journalist', 'The person themselves', 'A historian', 'An anonymous rival'],
        answerIndex: 1,
        explanation: '"Auto-" (self) + "bio-" (life) + "graph" (write).'
      },
      {
        id: 'ss1_r1_q3',
        question: 'What does "microscopic" imply about an organism?',
        options: ['It lives underwater', 'It is so tiny it needs a microscope to see', 'It moves rapidly', 'It creates light'],
        answerIndex: 1,
        explanation: '"Micro-" means very small.'
      },
      {
        id: 'ss1_r1_q4',
        question: 'Why is root-word decoding stronger than blind rote cramming in SS 1?',
        options: [
          'It lets you interpret unfamiliar exam words you have never memorised',
          'It removes the need for textbooks completely',
          'It replaces mathematical formulas',
          'It shortens exam essays to one word'
        ],
        answerIndex: 0,
        explanation: 'Understanding building blocks gives durable transfer across every science and arts subject.'
      }
    ],
    parentTip: {
      title: 'Explain It Without Textbook Jargon',
      activity: 'Ask your teenager to pick 2 heavy terms from today’s school note and explain each to you in plain everyday English as if teaching a JSS 1 student.',
      praisePrompt: 'When you can explain a big textbook word simply, it means you truly understand it!'
    }
  },
  {
    id: 'ss1_read_w2',
    band: 'ss1',
    track: 'reading',
    week: 2,
    level: 'Level 1',
    originClass: 'JSS 2',
    estimatedMinutes: 50,
    title: 'Complex Sentences & Clause Tracking',
    objective: 'Untangle long multi-clause sentences to track the true subject, verb, and logical connectors accurately.',
    classworkLink: 'Directly prevents misreading long WAEC comprehension passages and exam instructions.',
    prerequisite: 'Week 1: Academic Word Attack',
    lessonNote: {
      summary:
        'WAEC-level passages love long 30-word sentences packed with extra clauses. If you lose track of the main subject and verb, you answer the wrong thing. Strip off side clauses first to reveal the skeleton.',
      coreRules: [
        'Bracket out extra describing clauses set off by commas (e.g., ", who had travelled from Kano,").',
        'Follow logical linkers closely: although/despite (contrast), therefore/consequently (result), whereas (comparison), provided that (condition).',
        'Trace pronouns (it, they, this, which) backward to confirm exactly which noun they replace.'
      ],
      workedExamples: [
        {
          title: 'Finding the Skeleton of a Long Sentence',
          problem: '"Although the committee, which met three times in Abuja, proposed higher tariffs, the council rejected the plan." Who rejected the plan?',
          steps: [
            'Bracket side info: ", which met three times in Abuja,".',
            'Bracket contrast clause: "Although the committee proposed higher tariffs,".',
            'Read the core skeleton: "the council rejected the plan."'
          ],
          answer: 'Subject: the council · Action: rejected the plan.'
        },
        {
          title: 'Tracking Connector Logic',
          problem: 'What does "consequently" signal in: "Power supply stabilised; consequently, local workshops doubled output."?',
          steps: [
            'Cause: stable power supply.',
            'Connector "consequently" = as a direct result.',
            'Effect: doubled output.'
          ],
          answer: 'Cause → Effect relationship.'
        }
      ],
      commonMistake: {
        wrong: 'Attaching the main verb to the nearest noun inside a describing clause ("Abuja proposed...").',
        right: 'Cross out comma-wrapped side clauses mentally so the real subject sits right next to its verb.',
        why: 'Exam writers insert middle clauses deliberately to test grammar and reading precision.'
      },
      listenScript:
        'Long exam sentences look heavy, yet every one hides a simple skeleton inside. Mentally bracket out extra details between commas, watch logical linkers like although, whereas, and consequently, and track pronouns back to their real noun. The sentence immediately unlocks.'
    },
    coachGuide: {
      materialsNeeded: ['Printed or copied 1-paragraph editorial/textbook extract', 'Pencil for bracketing clauses'],
      timedSteps: [
        { phase: 'Skeleton Reveal Model', minutes: 10, script: 'Bracket out middle clauses in the Abuja committee sentence and read the short core aloud.' },
        { phase: 'Connector Flashcards', minutes: 10, script: 'Group linkers into 3 buckets: Contrast (although, yet, whereas), Result (therefore, thus, consequently), Condition (unless, provided).' },
        { phase: 'Pronoun Reference Trace', minutes: 13, script: 'Draw arrows connecting "it / they / which / those" back to their exact noun in 3 dense sentences.' },
        { phase: 'Unpack 2 Exam Sentences', minutes: 10, script: 'Learner splits two 25-word sentences into short plain bullet facts.' },
        { phase: 'Exit Quiz', minutes: 7, script: 'Run the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Ask: "Cut every word between those two commas—does the sentence still stand?" Yes! That proves it was just extra information.',
      extensionChallenge: 'Combine three short sentences into one crisp complex sentence using "although" and "therefore".'
    },
    practiceDrills: [
      {
        id: 'ss1_r2_p1',
        question: 'In "The textbook, along with several lab manuals, is on the desk.", why is "is" correct?',
        options: [
          'Because "manuals" is singular',
          'Because the true subject is "The textbook" (singular)',
          'Because "desk" comes last',
          'Because prepositional phrases always take "is"'
        ],
        answerIndex: 1,
        hint: 'Bracket out ", along with several lab manuals,".',
        explanation: 'The true core sentence is "The textbook is on the desk."'
      },
      {
        id: 'ss1_r2_p2',
        question: 'Which linker signals a direct CONTRAST?',
        options: ['Consequently', 'Furthermore', 'Whereas', 'Therefore'],
        answerIndex: 2,
        hint: 'Which word compares two opposing ideas?',
        explanation: '"Whereas" contrasts two different facts.'
      },
      {
        id: 'ss1_r2_p3',
        question: '"He failed to submit the practical on time; consequently, five marks were deducted." "Consequently" means:',
        options: ['In spite of that', 'As a result', 'Before that', 'For example'],
        answerIndex: 1,
        hint: 'Losing marks happened directly because of the late submission.',
        explanation: '"Consequently" signals an effect or result.'
      },
      {
        id: 'ss1_r2_p4',
        question: 'What does "unless" mean in "You will miss the ferry unless you leave at 6 AM"?',
        options: ['Because', 'If you do not', 'After', 'Whenever'],
        answerIndex: 1,
        hint: 'It sets a necessary condition.',
        explanation: '"Unless" means "if ... not".'
      }
    ],
    exitQuiz: [
      {
        id: 'ss1_r2_q1',
        question: '"The engineers, tired after working under the Port Harcourt sun, celebrated once the bridge passed inspection." Core action:',
        options: ['The sun set', 'The engineers celebrated', 'Port Harcourt inspected', 'The tired worked'],
        answerIndex: 1,
        explanation: 'Stripping the middle describing phrase leaves "The engineers celebrated."'
      },
      {
        id: 'ss1_r2_q2',
        question: 'Which pair of linkers BOTH express cause-and-effect results?',
        options: ['However / Whereas', 'Therefore / Thus', 'Although / Despite', 'Moreover / Besides'],
        answerIndex: 1,
        explanation: 'Both "therefore" and "thus" introduce logical results.'
      },
      {
        id: 'ss1_r2_q3',
        question: '"Governments subsidise local farmers because imported grain drains foreign reserves." The clause after "because" gives the:',
        options: ['Contrast', 'Reason', 'Example', 'Condition'],
        answerIndex: 1,
        explanation: '"Because" directly introduces the reason.'
      },
      {
        id: 'ss1_r2_q4',
        question: 'In "The committee reviewed the draft policies and revised them quickly.", what does "them" refer to?',
        options: ['The committee', 'The draft policies', 'Quickly', 'Reviewed'],
        answerIndex: 1,
        explanation: 'Plural pronoun "them" tracks back to "the draft policies".'
      }
    ],
    parentTip: {
      title: 'Unpack One News Lead Together',
      activity: 'Take one long opening sentence from a newspaper or BBC/Channels report and ask your teen to turn it into 2 short plain-English sentences.',
      praisePrompt: 'You sliced right past the extra clutter and spotted the exact main action!'
    }
  },
  {
    id: 'ss1_read_w3',
    band: 'ss1',
    track: 'reading',
    week: 3,
    level: 'Level 2',
    originClass: 'JSS 2',
    estimatedMinutes: 50,
    title: 'Author Purpose, Tone & Core Arguments',
    objective: 'Identify why a writer wrote a passage (inform, persuade, critique, warn) and judge their attitude from word choice.',
    classworkLink: 'Directly boosts accuracy on WAEC English tone/attitude questions and Literature analysis.',
    prerequisite: 'Week 2: Complex Sentences & Clause Tracking',
    lessonNote: {
      summary:
        'A skilled SS 1 reader reads both WHAT a writer says and HOW they feel about it. Loaded adjectives, strong verbs, and balanced vs. one-sided examples reveal the author’s exact tone and purpose.',
      coreRules: [
        '4 common purposes: Inform (neutral facts), Persuade (win agreement), Critique/Warn (point out risks or flaws), Entertain (storytelling).',
        'Spot Tone Clues in adjectives: "reckless, wasteful" → critical/alarmed · "balanced, measurable" → objective/analytical · "inspiring, resilient" → admiring.',
        'Separate verifiable Fact (can be checked with data) from Opinion/Claim (value judgement).'
      ],
      workedExamples: [
        {
          title: 'Judging Writer Tone',
          problem: '"Careless dumping of plastic bottles chokes urban drains and invites avoidable flooding every rainy season." Identify tone.',
          steps: [
            'Spot loaded words: "careless", "chokes", "avoidable".',
            'Purpose: push readers to stop careless waste (warning/critique).',
            'Tone: Critical / concerned (NOT neutral or joyful).'
          ],
          answer: 'Tone: Critical and concerned · Purpose: To warn/persuade.'
        },
        {
          title: 'Fact vs. Value Judgement',
          problem: 'Label: "Lagos recorded 250 mm of rainfall in June" vs. "That June rainfall was the most miserable month imaginable."',
          steps: [
            'Sentence 1 can be checked by meteorological records → Fact.',
            'Sentence 2 depends on personal feeling ("miserable") → Opinion.'
          ],
          answer: 'Sentence 1 = Fact · Sentence 2 = Opinion.'
        }
      ],
      commonMistake: {
        wrong: 'Describing every serious passage as "angry" when it is actually "objective" or "cautious".',
        right: 'Pick precise tone words that match the strength of the author’s vocabulary.',
        why: 'Over-reacting misses subtle marks between critical, cautious, ironic, and outraged.'
      },
      listenScript:
        'Every writer has a purpose and an attitude. Check the adjectives they choose. Neutral data means an informative tone. Words like reckless or avoidable show concern or criticism. Separating calm facts from strong opinions protects you from misleading arguments anywhere.'
    },
    coachGuide: {
      materialsNeeded: ['Two short contrasting extracts on the same topic (e.g., news report vs. opinion column)'],
      timedSteps: [
        { phase: 'Tone Thermometer', minutes: 8, script: 'Place tone words on a calm-to-strong scale: Objective → Concerned → Critical → Outraged.' },
        { phase: 'Loaded-Word Highlight', minutes: 12, script: 'Underline 4 adjectives/verbs in the plastic-drain example that betray the author’s feelings.' },
        { phase: 'Fact vs. Argument Sort', minutes: 14, script: 'Sort 6 sample statements into Fact, Supported Argument, or Emotional Opinion.' },
        { phase: 'Rewrite the Tone', minutes: 9, script: 'Rewrite one critical sentence in a purely calm, objective newspaper tone.' },
        { phase: 'Exit Quiz', minutes: 7, script: 'Run the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Ask: "If this writer walked into the room, would they sound like a calm newsreader, a cheering fan, or a disappointed coach?"',
      extensionChallenge: 'Identify whether a short editorial argues from logic (data), emotion, or personal authority.'
    },
    practiceDrills: [
      {
        id: 'ss1_r3_p1',
        question: '"Regular handwashing cuts diarrhoeal infections by roughly one-third." The author’s tone is best described as:',
        options: ['Sarcastic', 'Objective / informative', 'Furious', 'Playful'],
        answerIndex: 1,
        hint: 'Notice there are no emotional or loaded adjectives.',
        explanation: 'Presenting measurable data calmly signals an objective, informative tone.'
      },
      {
        id: 'ss1_r3_p2',
        question: 'Which word in "That policy was a short-sighted mistake" reveals opinion?',
        options: ['policy', 'was', 'short-sighted mistake', 'that'],
        answerIndex: 2,
        hint: 'Look for the value judgement.',
        explanation: '"Short-sighted mistake" reflects the author’s critical judgement.'
      },
      {
        id: 'ss1_r3_p3',
        question: 'A passage giving pros AND cons of boarding school before letting readers decide has which main purpose?',
        options: ['To mock parents', 'To present a balanced analysis', 'To sell uniforms', 'To intimidate students'],
        answerIndex: 1,
        hint: 'Offering both sides neutrally signals balance.',
        explanation: 'Weighing pros and cons calmly informs analysis rather than pushing one extreme.'
      },
      {
        id: 'ss1_r3_p4',
        question: 'Which statement is a verifiable FACT?',
        options: [
          'Physics is the most enjoyable subject.',
          'Nigeria gained independence on 1 October 1960.',
          'Morning assemblies feel far too long.',
          'Everyone prefers reading indoors.'
        ],
        answerIndex: 1,
        hint: 'Facts can be proven true or false using records.',
        explanation: 'Historical dates are objectively verifiable.'
      }
    ],
    exitQuiz: [
      {
        id: 'ss1_r3_q1',
        question: '"Despite repeated promises, commuters still endure crater-sized potholes on the expressway." Tone?',
        options: ['Admiring', 'Critical / frustrated', 'Cheerful', 'Indifferent'],
        answerIndex: 1,
        explanation: '"Repeated promises", "endure", and "crater-sized" express clear frustration.'
      },
      {
        id: 'ss1_r3_q2',
        question: 'If an article urges citizens to register early and avoid last-minute queues, its purpose is to:',
        options: ['Entertain', 'Persuade / advise', 'Confuse', 'Narrate history'],
        answerIndex: 1,
        explanation: 'Urging a specific action signals persuasive advisory writing.'
      },
      {
        id: 'ss1_r3_q3',
        question: 'What is the single best clue for detecting author tone quickly?',
        options: [
          'Counting total paragraphs',
          'Checking loaded adjectives and strong verbs',
          'Checking font size',
          'Looking at the page number'
        ],
        answerIndex: 1,
        explanation: 'Word choice directly communicates attitude.'
      },
      {
        id: 'ss1_r3_q4',
        question: 'Strong persuasive arguments are most convincing when they combine clear claims with:',
        options: ['Loud capital letters', 'Relevant evidence and examples', 'Insults', 'Unrelated stories'],
        answerIndex: 1,
        explanation: 'Evidence turns an opinion into a credible argument.'
      }
    ],
    parentTip: {
      title: 'Spot the Bias in Any Advert',
      activity: 'Look at a billboard, product ad, or social media post together and ask: "Is this informing us neutrally, or trying to persuade us—and which words give it away?"',
      praisePrompt: 'Sharp reading—you separated the facts from the persuasion immediately!'
    }
  },
  {
    id: 'ss1_read_w4',
    band: 'ss1',
    track: 'reading',
    week: 4,
    level: 'Level 2',
    originClass: 'JSS 3',
    estimatedMinutes: 50,
    title: 'Rapid Comprehension & Exam Passages',
    objective: 'Read unseen passages strategically using Preview → Active Annotate → Evidence-Hunt to beat exam time limits.',
    classworkLink: 'Trains real SS 1 / WAEC exam pacing so students finish comprehension and summary with time to check.',
    prerequisite: 'Week 3: Author Purpose, Tone & Core Arguments',
    lessonNote: {
      summary:
        'Slow re-reading wastes 15 precious minutes in exams. Top scorers read with a radar: scan the questions first, map each paragraph in 3–4 words, and hunt straight to the matching paragraph for answers.',
      coreRules: [
        'Step 1 (45 sec): Skim the questions first so your brain knows what names, reasons, and lines to flag.',
        'Step 2 (2–3 min): Read once steadily, jotting a 2–3 word margin label per paragraph (e.g., "causes", "effects", "solution").',
        'Step 3: Return directly to the labelled paragraph to verify exact evidence before answering.',
        'Skip a stuck question after 60 seconds, mark it *, and return after banking easy marks.'
      ],
      workedExamples: [
        {
          title: 'Paragraph Mapping',
          problem: '3-paragraph article on Urban Traffic: P1 = growth of cars · P2 = lost work hours & fuel waste · P3 = BRT buses & rail solution.',
          steps: [
            'Question asks: "Mention two economic costs of traffic."',
            'Your margin map shoots you straight to P2 without re-reading P1 or P3!'
          ],
          answer: 'Margin map cuts search time by more than half.'
        },
        {
          title: 'Time-Budgeting a Passage',
          problem: 'You have 25 minutes total for one WAEC-style passage + 6 questions.',
          steps: [
            '1 min: Skim questions.',
            '4 min: Active read + margin tags.',
            '16 min: Draft accurate answers.',
            '4 min: Proofread grammar, spelling, and skipped items.'
          ],
          answer: 'Structured pacing prevents end-of-exam panic.'
        }
      ],
      commonMistake: {
        wrong: 'Highlighting almost every sentence in the passage, or starting question 1 before reading the full context.',
        right: 'Use tiny 2–3 word margin tags and read the whole text once calmly.',
        why: 'Over-highlighting hides key facts; blind line-jumping misses contradictions later in the passage.'
      },
      listenScript:
        'Beat the exam clock with radar reading. Glance at the questions first so you know what to watch for. Read the passage once with tiny two-word margin labels beside each paragraph. When answering, jump straight back to the matching paragraph and quote evidence mentally.'
    },
    coachGuide: {
      materialsNeeded: ['Timer/phone stopwatch', '1 unseen 3-paragraph passage + 4 questions'],
      timedSteps: [
        { phase: 'Question-Radar Demo', minutes: 8, script: 'Show how reading prompts first immediately lights up key words inside the passage.' },
        { phase: 'Timed Margin-Tag Read', minutes: 10, script: 'Set a 3-minute timer. Learner reads once and writes one 2–3 word label beside each paragraph.' },
        { phase: 'Direct Evidence Hunt', minutes: 15, script: 'Answer 3 targeted questions while pointing physically to the exact line proving each answer.' },
        { phase: 'Word-Substitution Check', minutes: 10, script: 'Practice classic WAEC item: "Give another word/phrase to replace X as used in the passage" (same tense & part of speech!).' },
        { phase: 'Exit Quiz', minutes: 7, script: 'Complete the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Remind the learner: "The passage is open right in front of you—never rely on hazy memory when you can check the line in 5 seconds!"',
      extensionChallenge: 'Complete a 2-paragraph passage plus 3 questions strictly inside a 6-minute sprint.'
    },
    practiceDrills: [
      {
        id: 'ss1_r4_p1',
        question: 'In a WAEC synonym replacement question ("replace the word *reluctant* as used in the passage"), your replacement must match the original’s:',
        options: ['First letter', 'Part of speech and exact context meaning', 'Syllable count only', 'Opposite meaning'],
        answerIndex: 1,
        hint: 'If the original is a past-tense verb or adjective, your replacement must slot cleanly into the sentence.',
        explanation: 'Matching both meaning and grammar earns full marks.'
      },
      {
        id: 'ss1_r4_p2',
        question: 'What is the smartest FIRST move during a timed comprehension exam?',
        options: [
          'Read questions quickly before diving into the passage',
          'Copy the title 3 times',
          'Answer the last question without reading',
          'Underline every single word'
        ],
        answerIndex: 0,
        hint: 'Know what you are hunting for before you walk into the forest.',
        explanation: 'Skimming prompts focuses attention while reading.'
      },
      {
        id: 'ss1_r4_p3',
        question: 'A 2-word margin label beside Paragraph 2 helps mainly because:',
        options: [
          'It looks decorative',
          'It lets you locate answers instantly without re-reading the entire passage',
          'It earns bonus spelling points',
          'It replaces your final answer'
        ],
        answerIndex: 1,
        hint: 'Think of it as a quick table of contents.',
        explanation: 'Margin maps save critical minutes during question lookup.'
      },
      {
        id: 'ss1_r4_p4',
        question: 'If one vocabulary question stumps you for over a minute, you should:',
        options: [
          'Stare at it for 10 minutes',
          'Star it lightly, move on to bank easy marks, and return later',
          'Leave the entire page blank',
          'Erase previous right answers'
        ],
        answerIndex: 1,
        hint: 'Protect your total score first.',
        explanation: 'Smart time triage guarantees you answer every question you know.'
      }
    ],
    exitQuiz: [
      {
        id: 'ss1_r4_q1',
        question: 'When replacing the verb "deteriorated" in "The roof deteriorated after heavy storms", the best grammar match is:',
        options: ['Worse', 'Worsened', 'Badly', 'Worsening'],
        answerIndex: 1,
        explanation: '"Worsened" matches both meaning and past-tense verb form.'
      },
      {
        id: 'ss1_r4_q2',
        question: 'Why should you save 3–4 minutes at the end of a comprehension paper?',
        options: [
          'To rewrite every answer twice',
          'To check starred items, grammar, and tense slips',
          'To chat with neighbours',
          'To remove margin notes only'
        ],
        answerIndex: 1,
        explanation: 'Fast proofreading rescues easy lost marks.'
      },
      {
        id: 'ss1_r4_q3',
        question: 'Active reading means:',
        options: [
          'Reading aloud at top speed',
          'Tracking paragraph purpose and spotting key claims while reading',
          'Memorising exact line numbers blindly',
          'Skipping the middle paragraph'
        ],
        answerIndex: 1,
        explanation: 'Active engagement builds instant comprehension.'
      },
      {
        id: 'ss1_r4_q4',
        question: 'For a "Why..." comprehension answer, always verify it directly against:',
        options: [
          'Your personal guess',
          'The exact paragraph discussing the cause',
          'The passage title alone',
          'Question 6'
        ],
        answerIndex: 1,
        explanation: 'Ground every answer in textual evidence.'
      }
    ],
    parentTip: {
      title: 'Friendly 3-Minute Article Scan',
      activity: 'Share a short news article and ask your teen to give a 2-word label for each paragraph after one quick read—great practice for exam speed!',
      praisePrompt: 'You read like a strategist—fast, focused, and right on the evidence!'
    }
  },
  {
    id: 'ss1_read_w5',
    band: 'ss1',
    track: 'reading',
    week: 5,
    level: 'Level 3',
    originClass: 'JSS 3',
    estimatedMinutes: 55,
    title: 'Paraphrasing & Concise Summary Writing',
    objective: 'Re-express complex ideas accurately in your own words, stripping out examples, statistics, and lifting.',
    classworkLink: 'Directly targets WAEC English Section C (Summary Writing), worth up to 30% of Paper 2.',
    prerequisite: 'Week 4: Rapid Comprehension & Exam Passages',
    lessonNote: {
      summary:
        'Summary writing in SS 1 and WAEC follows strict rules: answer in complete sentences, avoid mindless copying, strip out examples and decorations, and write ONE clear point per requested sentence.',
      coreRules: [
        'Use the R.S.R. method: Read the idea → Shut/cover the text → Restate in plain own words.',
        'Delete illustrations ("such as", "like", "for instance"), numbers, and adjectives unless essential.',
        'Keep the exact number of requested sentences (if asked for "three sentences", NEVER combine them into one huge sentence with semicolons!).',
        'Never lose core meaning or twist facts when swapping words.'
      ],
      workedExamples: [
        {
          title: 'Paraphrasing Without Lifting',
          problem: 'Original: "The rapid proliferation of unlicensed commercial motorcycles has triggered a marked surge in preventable road fatalities."',
          steps: [
            'Core idea: more unregulated okadas → more avoidable accidents/deaths.',
            'Write simply in own words.'
          ],
          answer: 'Summary: "Unregulated commercial motorcycles have sharply increased avoidable road deaths."'
        },
        {
          title: 'Respecting Sentence Limits',
          problem: 'Prompt: "In two sentences, state two causes of youth unemployment."',
          steps: [
            'Sentence 1: State cause 1 cleanly (with subject + verb + full stop).',
            'Sentence 2: State cause 2 cleanly (with subject + verb + full stop).'
          ],
          answer: 'One clear cause per sentence earns maximum structure marks.'
        }
      ],
      commonMistake: {
        wrong: 'Writing a comma-spliced 40-word list of examples copied straight out of the passage.',
        right: 'Write one crisp, grammatical, own-words sentence per point asked.',
        why: 'Examiners penalise verbatim lifting heavily and deduct marks for extra unrequested details.'
      },
      listenScript:
        'Summary writing earns huge marks once you learn its golden rule: read the idea, look away, and restate it simply in your own words. Delete examples and extra adjectives, keep each point inside one crisp complete sentence, and obey the exact sentence count requested.'
    },
    coachGuide: {
      materialsNeeded: ['Sample 2-paragraph WAEC-style summary extract', 'Notebook'],
      timedSteps: [
        { phase: 'Read-Cover-Restate Warm-Up', minutes: 10, script: 'Model reading the motorcycle sentence, covering it, and stating the core idea casually in 9 words.' },
        { phase: 'Trim-the-Examples Drill', minutes: 12, script: 'Cross out "for instance", percentages, and adjectives from 2 dense sentences.' },
        { phase: 'Guided 2-Sentence Summary', minutes: 16, script: 'Learner reads a 2-paragraph extract and writes exactly 2 complete, own-words sentences.' },
        { phase: 'WAEC Penalty Audit', minutes: 10, script: 'Check together: (a) Complete sentences? (b) No lifted phrases >4 words? (c) No extra examples?' },
        { phase: 'Exit Quiz', minutes: 7, script: 'Complete the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'If the learner keeps lifting words from the page, turn the page face-down for 10 seconds while they draft the sentence from understanding.',
      extensionChallenge: 'Summarise a 150-word paragraph into one exact 18-word sentence without losing meaning.'
    },
    practiceDrills: [
      {
        id: 'ss1_r5_p1',
        question: 'Which paraphrase best captures: "Escalating utility bills have compelled numerous small bakeries to curtail operating hours"?',
        options: [
          'Bakeries love waking up late.',
          'High energy costs have forced many small bakeries to shorten their working hours.',
          'Small bakeries bake bread using water.',
          'Utility bills never change.'
        ],
        answerIndex: 1,
        hint: 'Match meaning cleanly in plain everyday words.',
        explanation: 'Every key meaning is preserved cleanly without lifting jargon.'
      },
      {
        id: 'ss1_r5_p2',
        question: 'If a summary question says "In THREE sentences, one for each, state three causes...", you must write:',
        options: [
          'One giant paragraph with commas',
          'Three separate complete sentences, each giving one cause',
          'Six bullet fragments without verbs',
          'One sentence containing all three'
        ],
        answerIndex: 1,
        hint: 'Obey the exact rubric count.',
        explanation: 'Three distinct full sentences directly match the marking scheme.'
      },
      {
        id: 'ss1_r5_p3',
        question: 'Which detail should normally be EXCLUDED from a summary answer?',
        options: [
          'The core cause',
          'The main result',
          'Illustrative lists like "such as shirts, trousers, caps, and belts"',
          'The clear subject'
        ],
        answerIndex: 2,
        hint: 'Replace illustrative lists with one category word or omit them.',
        explanation: 'Specific illustrative lists violate conciseness rules.'
      },
      {
        id: 'ss1_r5_p4',
        question: 'What is the safest technique to avoid accidental lifting?',
        options: [
          'Copy every odd line',
          'Read for meaning, cover the passage, and explain it in plain words',
          'Leave out all verbs',
          'Write in reverse order'
        ],
        answerIndex: 1,
        hint: 'Your brain naturally paraphrases when it is not staring at exact phrasing.',
        explanation: 'Read-Cover-Restate guarantees authentic own-words summaries.'
      }
    ],
    exitQuiz: [
      {
        id: 'ss1_r5_q1',
        question: 'A "fragment" like "Lack of proper drainage." loses marks in WAEC summary because:',
        options: [
          'It is too truthful',
          'It lacks a complete verb and subject structure (not a sentence)',
          'It uses simple words',
          'It ends with a full stop'
        ],
        answerIndex: 1,
        explanation: 'Summary rubrics explicitly require complete sentences.'
      },
      {
        id: 'ss1_r5_q2',
        question: 'Best single-word replacement for "buses, tricycles, taxis, and trains":',
        options: ['Buildings', 'Transport / vehicles', 'Gadgets', 'Furniture'],
        answerIndex: 1,
        explanation: '"Transport" or "vehicles" compresses the list cleanly.'
      },
      {
        id: 'ss1_r5_q3',
        question: 'Original: "Frequent power interruptions compel clinics to spend huge sums on diesel." Concise own-words version:',
        options: [
          'Unreliable electricity forces clinics to incur heavy fuel expenses.',
          'Diesel smells strong.',
          'Clinics do not treat patients.',
          'Power is free.'
        ],
        answerIndex: 0,
        explanation: 'Accurate, short, and completely paraphrased.'
      },
      {
        id: 'ss1_r5_q4',
        question: 'Why must you verify a paraphrase did not change the ORIGINAL meaning?',
        options: [
          'Changing facts costs content marks even if the grammar is lovely',
          'Longer sentences always win',
          'Examiners never read answers',
          'Synonyms are forbidden'
        ],
        answerIndex: 0,
        explanation: 'Accuracy of meaning always comes first alongside own words.'
      }
    ],
    parentTip: {
      title: '10-Word WhatsApp Summary Challenge',
      activity: 'Ask your teen to summarise any long voice note or news article you share in 10–15 clean words—no copying lines word-for-word!',
      praisePrompt: 'Crisp, accurate, and completely in your own words—WAEC-ready writing!'
    }
  },
  {
    id: 'ss1_read_w6',
    band: 'ss1',
    track: 'reading',
    week: 6,
    level: 'Level 3',
    originClass: 'JSS 3',
    estimatedMinutes: 55,
    title: 'Structuring Full WAEC-Style Theory Responses',
    objective: 'Plan and write high-scoring structured theory paragraphs using Point → Explain → Example/Link.',
    classworkLink: 'Transfers directly to SS 1 exams in English Essay, Government, Economics, Biology, and Civic Education.',
    prerequisite: 'Week 5: Paraphrasing & Concise Summary Writing',
    lessonNote: {
      summary:
        'A student who writes one big wall of text loses structure marks even when they know the answer. Use command-word decoding + P.E.E.L. paragraphs so markers instantly spot every point and reward full marks.',
      coreRules: [
        'Decode the command word first: "State" (brief clear point) · "Explain" (point + WHY/HOW) · "Discuss/Evaluate" (multiple angles + balanced judgement).',
        'Structure body paragraphs with P.E.E.L.: Point · Explain · Example (ideally local/relevant) · Link back to the question.',
        'Start a fresh paragraph for each new main point and spend 2 minutes drafting a mini bullet plan first.'
      ],
      workedExamples: [
        {
          title: 'P.E.E.L. Paragraph Model',
          problem: 'Explain one benefit of vocational education for Nigerian youths.',
          steps: [
            'Point: Vocational education directly reduces youth unemployment by building practical skills.',
            'Explain: Graduates can launch small workshops or freelance services immediately rather than waiting years for white-collar roles.',
            'Example: For instance, trained solar technicians earn steady income installing panels for homes and shops.',
            'Link: Therefore, practical training turns school-leavers into job creators.'
          ],
          answer: 'One tight, logical 4-sentence paragraph earns full theory credit.'
        },
        {
          title: 'Matching Command Words',
          problem: '"State two features" vs. "Explain two features".',
          steps: [
            '"State" = 1 crisp sentence per feature (do not waste 10 minutes writing essays!).',
            '"Explain" = state the feature PLUS how or why it works.'
          ],
          answer: 'Match answer depth to the command word every time.'
        }
      ],
      commonMistake: {
        wrong: 'Writing a single sprawling paragraph with 3 ideas jammed together and zero examples.',
        right: 'Separate each point into its own clean P.E.E.L. paragraph.',
        why: 'Markers scan under time pressure—clear paragraphs earn higher marks every time.'
      },
      listenScript:
        'Congratulations on reaching Week 6! To win top marks on theory exams, match your answer to the command word: state briefly when asked to state, explain clearly with why and how when asked to explain. Build each point with PEEL: Point, Explain, Example, and Link. Clear structure turns good knowledge into great grades.'
    },
    coachGuide: {
      materialsNeeded: ['Lined foolscap/notebook sheet', 'Sample SS 1 theory prompt'],
      timedSteps: [
        { phase: 'Command-Word Match', minutes: 8, script: 'Contrast "List", "State", "Explain", and "Compare" on a quick 4-row table.' },
        { phase: '2-Minute Bullet Plan', minutes: 10, script: 'Model planning 3 points for "Benefits of Reading Habits" in under 2 minutes before writing prose.' },
        { phase: 'Write One P.E.E.L. Paragraph', minutes: 18, script: 'Learner writes one full P.E.E.L. paragraph on a familiar Civic/Economics topic.' },
        { phase: 'Highlighter Colour Audit', minutes: 10, script: 'Mark Point (P), Explain (E), Example (E), and Link (L) directly in the margin.' },
        { phase: 'Final Week 6 Exit Quiz', minutes: 9, script: 'Run the 4 exit quiz items and celebrate completing the full SS 1 Reading Reset!' }
      ],
      stuckRescueTip: 'Give 4 fill-in starters: "First, ...", "This matters because...", "For example, ...", "As a result, ...".',
      extensionChallenge: 'Draft a mini 3-paragraph response ("Discuss two ways technology helps students learn") with a 1-sentence conclusion.'
    },
    practiceDrills: [
      {
        id: 'ss1_r6_p1',
        question: 'In P.E.E.L. theory paragraphs, what does the second "E" stand for?',
        options: ['Emotion', 'Example / Evidence', 'Ending', 'Exclamation'],
        answerIndex: 1,
        hint: 'It proves your point with a concrete real-life case.',
        explanation: 'Point · Explain · Example · Link.'
      },
      {
        id: 'ss1_r6_p2',
        question: 'Which command word requires showing BOTH similarities AND differences?',
        options: ['State', 'Compare', 'Define', 'Label'],
        answerIndex: 1,
        hint: 'You put two items side by side.',
        explanation: '"Compare" examines how two things align and differ.'
      },
      {
        id: 'ss1_r6_p3',
        question: 'Why does spending 2 minutes jotting a bullet plan BEFORE writing a theory essay raise marks?',
        options: [
          'It keeps points distinct, balanced, and focused on the prompt',
          'It replaces the essay completely',
          'It wastes exam time',
          'It lowers neatness'
        ],
        answerIndex: 0,
        hint: 'Think of a builder using a blueprint before laying blocks.',
        explanation: 'Planning prevents repetition and keeps you answering the exact question.'
      },
      {
        id: 'ss1_r6_p4',
        question: 'What is the purpose of the "Link" sentence at the end of a body paragraph?',
        options: [
          'Introduce a totally unrelated topic',
          'Tie the paragraph smoothly back to the main exam question',
          'Repeat the title word-for-word',
          'End the whole exam early'
        ],
        answerIndex: 1,
        hint: 'Keep the marker locked onto how your point answers the prompt.',
        explanation: 'Linking creates tight logical flow and strong essay cohesion.'
      }
    ],
    exitQuiz: [
      {
        id: 'ss1_r6_q1',
        question: 'If a Biology or Economics question asks you to "Explain two factors...", writing only two 3-word bullet points will:',
        options: [
          'Earn full marks automatically',
          'Lose most marks because you only stated them without explaining why/how',
          'Earn bonus points for brevity',
          'Count as a summary'
        ],
        answerIndex: 1,
        explanation: '"Explain" always requires elaboration on cause/mechanism.'
      },
      {
        id: 'ss1_r6_q2',
        question: 'When should you start a brand-new paragraph in a theory answer?',
        options: [
          'Every single line',
          'Each time you introduce a new main point',
          'Only at the bottom of the page',
          'Never'
        ],
        answerIndex: 1,
        explanation: 'One clean idea per paragraph improves readability dramatically.'
      },
      {
        id: 'ss1_r6_q3',
        question: 'Which sentence acts as a strong "Example" inside a paragraph on renewable energy?',
        options: [
          'Energy is very important.',
          'For example, rooftop solar panels now power many small clinics and shops during grid outages.',
          'I like sunlight.',
          'Renewable means renewable.'
        ],
        answerIndex: 1,
        explanation: 'A concrete Nigerian real-world case immediately strengthens the argument.'
      },
      {
        id: 'ss1_r6_q4',
        question: 'What is the smartest sequence for writing a strong 10-mark theory response?',
        options: [
          'Write instantly → stop halfway → skip checking',
          'Decode command word → 2-min plan → P.E.E.L. paragraphs → quick proofread',
          'Copy the question 5 times → finish',
          'Skip examples entirely'
        ],
        answerIndex: 1,
        explanation: 'Planning + structured paragraphs + brief checking consistently wins high marks.'
      }
    ],
    parentTip: {
      title: 'Two-Point Mini-Debate at Home',
      activity: 'Pick any fun everyday topic ("School uniforms: keep or change?"). Have your teen defend one side using a crisp Point, Reason, and Example.',
      praisePrompt: 'You finished all 6 weeks of SS 1 Reading! Your writing now reads like a top-scoring exam script!'
    }
  },

  // =========================================================================
  // SS 1 BASIC MATHS & ALGEBRA (WEEKS 1–6)
  // =========================================================================
  {
    id: 'ss1_math_w1',
    band: 'ss1',
    track: 'maths',
    week: 1,
    level: 'Level 1',
    originClass: 'JSS 1',
    estimatedMinutes: 55,
    title: 'Number Bases, Fractions & Percentage Change',
    objective: 'Convert between Base 2 and Base 10 confidently and calculate percentage increase, decrease, and profit/loss.',
    classworkLink: 'Directly covers core SS 1 First Term Maths and Economics/Accounting exam problems.',
    prerequisite: 'Solid JSS fraction and percentage skills',
    lessonNote: {
      summary:
        'SS 1 Maths opens right away with Number Bases (especially Binary Base 2 used in computing!) and real-world Percentage Change (profit, loss, inflation, and discounts).',
      coreRules: [
        'Base 2 to Base 10: multiply each digit by powers of 2 from the right (1, 2, 4, 8, 16...).',
        'Base 10 to Base 2: repeatedly divide by 2 and read the REMAINDERS from bottom to top.',
        'Percentage Change = (Change ÷ ORIGINAL Value) × 100 — always divide by the starting/cost price!'
      ],
      workedExamples: [
        {
          title: 'Binary (Base 2) ↔ Base 10',
          problem: 'Convert 1011₂ to Base 10.',
          steps: [
            'Assign place weights from right: 8, 4, 2, 1.',
            '1×8 + 0×4 + 1×2 + 1×1 = 8 + 0 + 2 + 1 = 11.'
          ],
          answer: '11₁₀'
        },
        {
          title: 'Calculating Percentage Profit',
          problem: 'A trader buys a phone for ₦80,000 and sells it for ₦96,000. Find the % profit.',
          steps: [
            'Profit = ₦96,000 − ₦80,000 = ₦16,000.',
            '% Profit = (16,000 ÷ 80,000) × 100 = 0.2 × 100 = 20%.'
          ],
          answer: '20% profit'
        }
      ],
      commonMistake: {
        wrong: 'Dividing profit by the SELLING price instead of the ORIGINAL cost price.',
        right: 'Always divide by the starting/original value (Cost Price).',
        why: 'Percentage change measures how much a starting value grew or shrank.'
      },
      listenScript:
        'Welcome to SS 1 Maths Week 1! For binary base two, remember the place weights double from the right: one, two, four, eight, sixteen. To go from base ten to base two, divide repeatedly by two and read remainders bottom to top. And for percentage profit or loss, always divide by the original cost price.'
    },
    coachGuide: {
      materialsNeeded: ['Notebook and ruler', 'Quick place-weight strip: 32 | 16 | 8 | 4 | 2 | 1'],
      timedSteps: [
        { phase: 'Base 2 Place-Weight Drill', minutes: 10, script: 'Convert 110₂ and 10101₂ rapidly using the doubling strip.' },
        { phase: 'Division Ladder (10 → 2)', minutes: 12, script: 'Convert 13₁₀ and 25₁₀ by dividing by 2 and drawing an upward arrow along remainders.' },
        { phase: 'Percentage Change Anchor', minutes: 15, script: 'Solve one profit, one discount, and one price-increase problem stressing "divide by ORIGINAL".' },
        { phase: 'Quick Fraction Check', minutes: 10, script: 'Verify comfortable handling of 3/4 + 2/5 = 23/20 inside mixed word questions.' },
        { phase: 'Exit Quiz', minutes: 8, script: 'Run the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Check Base 2 ↔ Base 10 conversions immediately by reversing the answer—if both ways match, accuracy is 100%!',
      extensionChallenge: 'Convert 1110₂ + 101₂ directly in Base 2, then verify in Base 10.'
    },
    practiceDrills: [
      {
        id: 'ss1_m1_p1',
        question: 'Convert 1101₂ to Base 10.',
        options: ['11', '13', '15', '9'],
        answerIndex: 1,
        hint: 'Weights from right: 8 + 4 + 0 + 1.',
        explanation: '8 + 4 + 0 + 1 = 13₁₀.'
      },
      {
        id: 'ss1_m1_p2',
        question: 'Convert 10₁₀ to Base 2.',
        options: ['1001₂', '1010₂', '1100₂', '0110₂'],
        answerIndex: 1,
        hint: '10 = 8 + 2.',
        explanation: '8 + 2 gives 1010₂.'
      },
      {
        id: 'ss1_m1_p3',
        question: 'An item bought for ₦5,000 is sold for ₦6,000. What is the percentage profit?',
        options: ['16.7%', '20%', '25%', '10%'],
        answerIndex: 1,
        hint: 'Profit = ₦1,000; divide by original ₦5,000.',
        explanation: '(1,000 / 5,000) × 100 = 20%.'
      },
      {
        id: 'ss1_m1_p4',
        question: 'In a percentage decrease problem, the denominator must always be:',
        options: ['The new lower value', 'The original starting value', '100', 'The sum of old and new'],
        answerIndex: 1,
        hint: 'Measure change relative to where you started.',
        explanation: 'Always divide by the original value.'
      }
    ],
    exitQuiz: [
      {
        id: 'ss1_m1_q1',
        question: 'Convert 10010₂ to Base 10.',
        options: ['18', '16', '20', '14'],
        answerIndex: 0,
        explanation: '16 + 0 + 0 + 2 + 0 = 18₁₀.'
      },
      {
        id: 'ss1_m1_q2',
        question: 'Convert 19₁₀ to Base 2.',
        options: ['10011₂', '10101₂', '11001₂', '10001₂'],
        answerIndex: 0,
        explanation: '19 = 16 + 2 + 1 → 10011₂.'
      },
      {
        id: 'ss1_m1_q3',
        question: 'A bag’s price rises from ₦4,000 to ₦5,000. Percentage increase is:',
        options: ['20%', '25%', '15%', '30%'],
        answerIndex: 1,
        explanation: '(1,000 / 4,000) × 100 = 25%.'
      },
      {
        id: 'ss1_m1_q4',
        question: 'A shoe bought for ₦10,000 sells at a 15% loss. Selling price is:',
        options: ['₦8,500', '₦9,000', '₦11,500', '₦7,500'],
        answerIndex: 0,
        explanation: 'Loss = ₦1,500; ₦10,000 − ₦1,500 = ₦8,500.'
      }
    ],
    parentTip: {
      title: 'Quick Market Margin Check',
      activity: 'Ask your teen: "If a trader buys goods for ₦20,000 and sells them for ₦25,000, what percent profit did they make?"',
      praisePrompt: 'Clean work—you remembered to divide by the cost price every single time!'
    }
  },
  {
    id: 'ss1_math_w2',
    band: 'ss1',
    track: 'maths',
    week: 2,
    level: 'Level 1',
    originClass: 'JSS 2',
    estimatedMinutes: 55,
    title: 'Indices, Roots & Standard Form',
    objective: 'Apply the core laws of indices cleanly and express very large or tiny numbers in standard form (A × 10ⁿ).',
    classworkLink: 'Essential for SS 1 Physics, Chemistry, and WAEC Paper 1 calculations.',
    prerequisite: 'Week 1: Number Bases & Arithmetic',
    lessonNote: {
      summary:
        'Indices (powers) are shorthand for repeated multiplication, and Standard Form lets scientists write the distance to the Sun or the width of an atom without drowning in zeros.',
      coreRules: [
        'Multiply same base: ADD powers (aᵐ × aⁿ = aᵐ⁺ⁿ).',
        'Divide same base: SUBTRACT powers (aᵐ ÷ aⁿ = aᵐ⁻ⁿ).',
        'Power of a power: MULTIPLY powers ((aᵐ)ⁿ = aᵐⁿ).',
        'Zero & negative powers: a⁰ = 1 (a ≠ 0) and a⁻ⁿ = 1 / aⁿ.',
        'Standard form: A × 10ⁿ where 1 ≤ A < 10 (big numbers → positive n; decimals < 1 → negative n).'
      ],
      workedExamples: [
        {
          title: 'Simplifying Indices',
          problem: 'Simplify: (2³ × 2⁵) ÷ 2⁴',
          steps: [
            'Top first (same base, multiply → add): 2³⁺⁵ = 2⁸.',
            'Divide → subtract powers: 2⁸⁻⁴ = 2⁴ = 16.'
          ],
          answer: '2⁴ (or 16)'
        },
        {
          title: 'Standard Form Conversions',
          problem: 'Write 45,000 and 0.0032 in standard form.',
          steps: [
            '45,000 → shift decimal 4 steps left → 4.5 × 10⁴.',
            '0.0032 → shift decimal 3 steps right → 3.2 × 10⁻³.'
          ],
          answer: '4.5 × 10⁴ and 3.2 × 10⁻³'
        }
      ],
      commonMistake: {
        wrong: 'Writing 45 × 10³ as standard form, or writing 5⁰ = 0.',
        right: 'Standard form keeps exactly ONE non-zero digit before the decimal (4.5 × 10⁴), and ANY non-zero base to power 0 equals 1 (5⁰ = 1).',
        why: 'Standard form requires 1 ≤ A < 10 strictly.'
      },
      listenScript:
        'Laws of indices make giant powers easy. Same base multiplying: add powers. Dividing: subtract powers. Power of a power: multiply them. Anything non-zero to the zero power equals one. And in standard form, always keep one non-zero digit to the left of the decimal point.'
    },
    coachGuide: {
      materialsNeeded: ['Notebook', 'Indices 5-law pocket card'],
      timedSteps: [
        { phase: 'Expand to Prove', minutes: 10, script: 'Expand a² × a³ = (a·a)(a·a·a) = a⁵ so the learner SEES why powers add instead of multiply.' },
        { phase: 'Zero & Negative Powers', minutes: 10, script: 'Show the divide-by-2 countdown: 2³=8, 2²=4, 2¹=2, 2⁰=1, 2⁻¹=1/2.' },
        { phase: 'Indices Rapid Fire', minutes: 12, script: 'Practice 4 problems combining ×, ÷, and brackets.' },
        { phase: 'Standard Form Shift Game', minutes: 15, script: 'Count decimal hops for 3 big population figures and 3 tiny biology measurements.' },
        { phase: 'Exit Quiz', minutes: 8, script: 'Complete the 4 exit questions.' }
      ],
      stuckRescueTip: 'For negative exponents in standard form, remind them: "Tiny decimal number < 1 always gets a negative power!"',
      extensionChallenge: 'Evaluate 9¹/² + 8²/³ without a calculator.'
    },
    practiceDrills: [
      {
        id: 'ss1_m2_p1',
        question: 'Simplify: x⁴ × x³',
        options: ['x¹²', 'x⁷', '2x⁷', 'x¹'],
        answerIndex: 1,
        hint: 'Same base multiplying → add powers.',
        explanation: '4 + 3 = 7 → x⁷.'
      },
      {
        id: 'ss1_m2_p2',
        question: 'Evaluate: 7⁰ + 2⁻²',
        options: ['1/4', '1 1/4', '7 1/4', '0'],
        answerIndex: 1,
        hint: '7⁰ = 1 and 2⁻² = 1/2² = 1/4.',
        explanation: '1 + 1/4 = 1 1/4 (or 1.25).'
      },
      {
        id: 'ss1_m2_p3',
        question: 'Write 6,800,000 in standard form.',
        options: ['68 × 10⁵', '6.8 × 10⁶', '0.68 × 10⁷', '6.8 × 10⁵'],
        answerIndex: 1,
        hint: 'Place the decimal right after 6 and count steps right.',
        explanation: 'Six steps give 6.8 × 10⁶.'
      },
      {
        id: 'ss1_m2_p4',
        question: 'Write 0.00054 in standard form.',
        options: ['5.4 × 10⁴', '5.4 × 10⁻⁴', '54 × 10⁻⁵', '0.54 × 10⁻³'],
        answerIndex: 1,
        hint: 'Tiny decimal → negative exponent.',
        explanation: 'Move decimal 4 steps right → 5.4 × 10⁻⁴.'
      }
    ],
    exitQuiz: [
      {
        id: 'ss1_m2_q1',
        question: 'Simplify: (a³)² ÷ a⁴',
        options: ['a²', 'a¹', 'a⁹', 'a⁵'],
        answerIndex: 0,
        explanation: '(a³)² = a⁶; a⁶ ÷ a⁴ = a².'
      },
      {
        id: 'ss1_m2_q2',
        question: 'Which number is properly written in standard form?',
        options: ['12.5 × 10³', '0.42 × 10⁻²', '3.05 × 10⁴', '45 × 10²'],
        answerIndex: 2,
        explanation: 'Only 3.05 satisfies 1 ≤ A < 10.'
      },
      {
        id: 'ss1_m2_q3',
        question: 'Evaluate: 3⁻²',
        options: ['−9', '−6', '1/9', '1/6'],
        answerIndex: 2,
        explanation: '3⁻² = 1 / 3² = 1/9.'
      },
      {
        id: 'ss1_m2_q4',
        question: 'Multiply: (2 × 10³) × (3 × 10⁴)',
        options: ['6 × 10¹²', '5 × 10⁷', '6 × 10⁷', '6 × 10¹'],
        answerIndex: 2,
        explanation: '2 × 3 = 6 and 10³ × 10⁴ = 10⁷ → 6 × 10⁷.'
      }
    ],
    parentTip: {
      title: 'Science Scale Wonder',
      activity: 'Look up Nigeria’s population (~220,000,000) and convert it together into standard form (2.2 × 10⁸)—shows why scientists love powers of 10!',
      praisePrompt: 'You handled indices and standard form without a single power mix-up!'
    }
  },
  {
    id: 'ss1_math_w3',
    band: 'ss1',
    track: 'maths',
    week: 3,
    level: 'Level 2',
    originClass: 'Primary 6',
    estimatedMinutes: 50,
    title: 'Ratios, Proportions & Rates',
    objective: 'Distinguish direct from inverse proportion, calculate unit rates (speed/price), and scale recipes or maps accurately.',
    classworkLink: 'Directly powers SS 1 Physics speed/distance, Geography map scales, and Chemistry mole ratios.',
    prerequisite: 'Week 2: Indices & Standard Form',
    lessonNote: {
      summary:
        'Before setting up a proportion, ask ONE sanity question: "If one quantity goes UP, does the other go UP too (Direct) or DOWN (Inverse)?" That single check eliminates backwards answers.',
      coreRules: [
        'Direct proportion (more workers → more bricks made): find the unit value for 1, then multiply.',
        'Inverse proportion (more workers → FEWER days to finish): total work = Workers × Days stays constant!',
        'Rate formula trio: Speed = Distance ÷ Time · Distance = Speed × Time · Time = Distance ÷ Speed.'
      ],
      workedExamples: [
        {
          title: 'Direct Proportion (Unit Method)',
          problem: '5 exercise books cost ₦1,750. Find the cost of 8 books.',
          steps: [
            '1 book = ₦1,750 ÷ 5 = ₦350.',
            '8 books = 8 × ₦350 = ₦2,800.'
          ],
          answer: '₦2,800'
        },
        {
          title: 'Inverse Proportion (Constant Work)',
          problem: '4 painters finish a hall in 6 days. How long will 8 painters take at the same rate?',
          steps: [
            'More painters means FEWER days (inverse!).',
            'Total painter-days = 4 × 6 = 24.',
            'For 8 painters: 24 ÷ 8 = 3 days.'
          ],
          answer: '3 days'
        }
      ],
      commonMistake: {
        wrong: 'Solving painter/days problems directly and claiming 8 painters take 12 days (twice as long!).',
        right: 'Check direction first: twice the painters halves the time → 3 days.',
        why: 'Rushing without checking real-world sense flips inverse proportion backwards.'
      },
      listenScript:
        'Always pause for two seconds on proportion questions. If one number goes up and the other goes up, it is direct—find the value of one unit first. If more helpers means less time, it is inverse—multiply to get the constant total job, then divide.'
    },
    coachGuide: {
      materialsNeeded: ['Notebook', 'Speed-Distance-Time triangle sketch'],
      timedSteps: [
        { phase: 'Direct vs. Inverse Rapid Fire', minutes: 8, script: 'Read 5 everyday pairs aloud (e.g., speed vs. travel time; petrol vs. distance). Learner calls "DIRECT" or "INVERSE".' },
        { phase: 'Unit-Rate Direct Practice', minutes: 12, script: 'Solve the 5 books sum and a 1:50,000 map scale problem.' },
        { phase: 'Constant-Work Inverse Box', minutes: 13, script: 'Solve 4 painters/6 days and 3 pipes/10 hours using Total Work = A × B.' },
        { phase: 'Speed-Distance-Time Check', minutes: 10, script: 'Use the DST triangle to compute average speed on a 180 km trip in 3 hours (60 km/h).' },
        { phase: 'Exit Quiz', minutes: 7, script: 'Complete the 4 exit questions.' }
      ],
      stuckRescueTip: 'Always ask: "Should the final answer be BIGGER or SMALLER than the number given?" That one cue prevents 90% of errors.',
      extensionChallenge: 'Convert a speed of 72 km/h cleanly into metres per second (m/s).'
    },
    practiceDrills: [
      {
        id: 'ss1_m3_p1',
        question: 'Which pair shows INVERSE proportion?',
        options: [
          'Number of shirts bought and total cost',
          'Number of workers and days to finish one job',
          'Hours worked and wages earned',
          'Fuel purchased and distance driven'
        ],
        answerIndex: 1,
        hint: 'When one goes UP, which one goes DOWN?',
        explanation: 'More workers reduce the days required to finish a fixed job.'
      },
      {
        id: 'ss1_m3_p2',
        question: 'If 6 bags of rice cost ₦420,000, what do 4 bags cost?',
        options: ['₦280,000', '₦210,000', '₦320,000', '₦240,000'],
        answerIndex: 0,
        hint: '1 bag = ₦70,000.',
        explanation: '4 × ₦70,000 = ₦280,000.'
      },
      {
        id: 'ss1_m3_p3',
        question: '3 taps fill a tank in 8 hours. How long will 6 identical taps take?',
        options: ['16 hours', '4 hours', '6 hours', '12 hours'],
        answerIndex: 1,
        hint: 'Doubling the taps halves the time.',
        explanation: 'Total tap-hours = 3 × 8 = 24; 24 ÷ 6 = 4 hours.'
      },
      {
        id: 'ss1_m3_p4',
        question: 'A car travels 240 km in 4 hours. What is its average speed?',
        options: ['60 km/h', '55 km/h', '960 km/h', '40 km/h'],
        answerIndex: 0,
        hint: 'Speed = Distance ÷ Time.',
        explanation: '240 ÷ 4 = 60 km/h.'
      }
    ],
    exitQuiz: [
      {
        id: 'ss1_m3_q1',
        question: '5 builders complete a wall in 12 days. How many days would 10 builders take?',
        options: ['24', '6', '10', '8'],
        answerIndex: 1,
        explanation: 'Total work = 60 builder-days; 60 ÷ 10 = 6 days.'
      },
      {
        id: 'ss1_m3_q2',
        question: 'At a constant speed of 80 km/h, how far does a bus travel in 2.5 hours?',
        options: ['160 km', '200 km', '180 km', '240 km'],
        answerIndex: 1,
        explanation: 'Distance = 80 × 2.5 = 200 km.'
      },
      {
        id: 'ss1_m3_q3',
        question: '8 pens cost ₦1,200. Find the unit cost of 1 pen.',
        options: ['₦120', '₦150', '₦200', '₦180'],
        answerIndex: 1,
        explanation: '₦1,200 ÷ 8 = ₦150.'
      },
      {
        id: 'ss1_m3_q4',
        question: 'Simplify the ratio 24 : 36 to lowest terms.',
        options: ['6 : 9', '4 : 6', '2 : 3', '3 : 4'],
        answerIndex: 2,
        explanation: 'Divide both sides by HCF 12 → 2 : 3.'
      }
    ],
    parentTip: {
      title: 'Road Trip ETA Mental Game',
      activity: 'On any car/bus ride, tell your teen the remaining distance and speed and ask: "Roughly how long until we arrive?"',
      praisePrompt: 'You checked whether the answer should go up or down first—true maths maturity!'
    }
  },
  {
    id: 'ss1_math_w4',
    band: 'ss1',
    track: 'maths',
    week: 4,
    level: 'Level 2',
    originClass: 'JSS 2',
    estimatedMinutes: 55,
    title: 'Algebraic Expansion, Factorisation & Substitution',
    objective: 'Expand single/double brackets cleanly, factorise common terms, and substitute negative values without sign errors.',
    classworkLink: 'Foundation for SS 1 quadratic equations, algebraic fractions, and Physics formula work.',
    prerequisite: 'Week 3: Ratios & Arithmetic Accuracy',
    lessonNote: {
      summary:
        'Expanding removes brackets by multiplying out; Factorising is the exact reverse—putting brackets back in by pulling out the Highest Common Factor (HCF).',
      coreRules: [
        'Single bracket: multiply the outside term by EVERY term inside: a(b + c) = ab + ac (watch minus signs carefully!).',
        'Double brackets (FOIL): First · Outer · Inner · Last, then combine like middle terms.',
        'Factorise: pull out the HCF of numbers AND lowest shared variable powers, then verify by expanding back mentally.',
        'Substitution rule: always wrap substituted negative numbers in brackets first!'
      ],
      workedExamples: [
        {
          title: 'Expanding Double Brackets',
          problem: 'Expand and simplify: (x + 3)(x − 5)',
          steps: [
            'First: x × x = x² · Outer: x × (−5) = −5x.',
            'Inner: 3 × x = +3x · Last: 3 × (−5) = −15.',
            'Combine middle terms: −5x + 3x = −2x.'
          ],
          answer: 'x² − 2x − 15'
        },
        {
          title: 'Factorising with HCF',
          problem: 'Factorise completely: 6x² + 9x',
          steps: [
            'HCF of 6 and 9 is 3.',
            'Shared variable is x.',
            'Divide each term by 3x: (2x + 3).',
            'Check by expanding: 3x(2x + 3) = 6x² + 9x ✓'
          ],
          answer: '3x(2x + 3)'
        }
      ],
      commonMistake: {
        wrong: 'Dropping the minus sign when expanding −2(x − 4) as −2x − 8.',
        right: 'Multiply (−2) × (−4) = +8 → −2x + 8.',
        why: 'Every sign belongs to the number directly behind it.'
      },
      listenScript:
        'Expansion and factorisation are exact opposites. Multiply every term inside when removing brackets, and watch negative signs like a hawk. When substituting a negative number, wrap it in brackets first so squared negatives stay positive!'
    },
    coachGuide: {
      materialsNeeded: ['Notebook', 'Coloured pen for curved multiplication arcs'],
      timedSteps: [
        { phase: 'Sign-Trap Single Bracket', minutes: 10, script: 'Draw arrows for −3(2x − 5) = −6x + 15. Verify both signs.' },
        { phase: 'FOIL Double Brackets', minutes: 14, script: 'Expand (x + 3)(x − 5) and (x + 4)² — explicitly prove why (x+4)² ≠ x² + 16!' },
        { phase: 'Factorise & Reverse-Check', minutes: 14, script: 'Factorise 4y + 12, 6x² + 9x, and 5a²b − 10ab². Expand mentally to check.' },
        { phase: 'Bracketed Substitution', minutes: 10, script: 'Evaluate 2x² − 3x when x = −2 using 2(−2)² − 3(−2) = 8 + 6 = 14.' },
        { phase: 'Exit Quiz', minutes: 7, script: 'Complete the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Always tell the learner: "Factorising is the easiest question to check—just expand your answer back!"',
      extensionChallenge: 'Factorise the difference of two squares: x² − 25 and 4y² − 9.'
    },
    practiceDrills: [
      {
        id: 'ss1_m4_p1',
        question: 'Expand: −3(x − 4)',
        options: ['−3x − 12', '−3x + 12', '3x − 12', '−3x − 4'],
        answerIndex: 1,
        hint: '(−3) × (−4) = +12.',
        explanation: '−3x + 12.'
      },
      {
        id: 'ss1_m4_p2',
        question: 'Factorise completely: 8x² + 12x',
        options: ['4(2x² + 3x)', '4x(2x + 3)', '2x(4x + 6)', '8x(x + 4)'],
        answerIndex: 1,
        hint: 'Pull out BOTH the HCF of numbers (4) AND shared variable (x).',
        explanation: '4x(2x + 3) leaves no further common factor inside.'
      },
      {
        id: 'ss1_m4_p3',
        question: 'Expand and simplify: (x + 2)(x + 5)',
        options: ['x² + 10', 'x² + 7x + 10', 'x² + 3x + 10', '2x + 7'],
        answerIndex: 1,
        hint: 'Middle term is 5x + 2x.',
        explanation: 'x² + 5x + 2x + 10 = x² + 7x + 10.'
      },
      {
        id: 'ss1_m4_p4',
        question: 'Find the value of 3x² − 2x when x = −1.',
        options: ['−5', '1', '5', '−1'],
        answerIndex: 2,
        hint: '(−1)² = +1 and −2(−1) = +2.',
        explanation: '3(1) + 2 = 5.'
      }
    ],
    exitQuiz: [
      {
        id: 'ss1_m4_q1',
        question: 'Expand: (x − 4)(x + 4)',
        options: ['x² − 16', 'x² + 16', 'x² − 8x − 16', 'x² + 8x − 16'],
        answerIndex: 0,
        explanation: 'Middle terms +4x and −4x cancel out cleanly → x² − 16.'
      },
      {
        id: 'ss1_m4_q2',
        question: 'Factorise completely: 15ab − 10a',
        options: ['5(3ab − 2a)', '5a(3b − 2)', 'a(15b − 10)', '5b(3a − 2)'],
        answerIndex: 1,
        explanation: 'HCF is 5a → 5a(3b − 2).'
      },
      {
        id: 'ss1_m4_q3',
        question: 'Correct expansion of (x + 3)² is:',
        options: ['x² + 9', 'x² + 3x + 9', 'x² + 6x + 9', '2x + 6'],
        answerIndex: 2,
        explanation: '(x + 3)(x + 3) = x² + 3x + 3x + 9 = x² + 6x + 9.'
      },
      {
        id: 'ss1_m4_q4',
        question: 'Why must you wrap negative values in brackets before substituting into x²?',
        options: [
          'Because (−3)² = +9 whereas −3² reads as −9',
          'To make homework longer',
          'Brackets change addition to division',
          'Only positive numbers can be squared'
        ],
        answerIndex: 0,
        explanation: 'Brackets protect the minus sign when squaring.'
      }
    ],
    parentTip: {
      title: 'Reverse-Check Habit',
      activity: 'When your teen does algebra homework, ask: "Can you prove your factorisation works by expanding it back?" — builds independent error-catching.',
      praisePrompt: 'Your negative-sign discipline is top-tier—you didn’t drop a single sign!'
    }
  },
  {
    id: 'ss1_math_w5',
    band: 'ss1',
    track: 'maths',
    week: 5,
    level: 'Level 3',
    originClass: 'JSS 3',
    estimatedMinutes: 55,
    title: 'Linear Equations & Simultaneous Logic',
    objective: 'Solve equations with brackets/fractions and find (x, y) pairs solving two simultaneous linear equations by elimination or substitution.',
    classworkLink: 'High-frequency SS 1 & WAEC Core Maths skill worth reliable section-A and theory marks.',
    prerequisite: 'Week 4: Expansion, Factorisation & Substitution',
    lessonNote: {
      summary:
        'A single linear equation finds one unknown; simultaneous equations lock TWO unknowns (x and y) together using two clues at once—just eliminate one variable so you are back to a familiar 1-variable equation.',
      coreRules: [
        'Equations with fractions: multiply EVERY term by the LCM of denominators first to clear fractions instantly.',
        'Elimination trick: S.S.S. — Same Signs Subtract, Different Signs Add (make one variable’s coefficient match first!).',
        'Once you find x, substitute into either original equation to get y, then verify in the OTHER equation!'
      ],
      workedExamples: [
        {
          title: 'Simultaneous Equations (Elimination)',
          problem: 'Solve: x + y = 10 and x − y = 4',
          steps: [
            'Look at +y and −y (different signs → ADD both equations).',
            '(x + x) + (y − y) = 10 + 4 → 2x = 14 → x = 7.',
            'Plug x = 7 into eq 1: 7 + y = 10 → y = 3.',
            'Check eq 2: 7 − 3 = 4 ✓'
          ],
          answer: 'x = 7, y = 3'
        },
        {
          title: 'Matching Coefficients First',
          problem: 'Solve: 2x + y = 11 and x + y = 7',
          steps: [
            '+y and +y have SAME signs → SUBTRACT eq 2 from eq 1.',
            '(2x − x) + (y − y) = 11 − 7 → x = 4.',
            'Substitute: 4 + y = 7 → y = 3. Check eq 1: 2(4)+3=11 ✓'
          ],
          answer: 'x = 4, y = 3'
        }
      ],
      commonMistake: {
        wrong: 'Stopping immediately after finding x and forgetting to solve for y.',
        right: 'Always write BOTH values cleanly as your final line AND test them in the second equation.',
        why: 'Simultaneous equations always have a pair solution (x, y).'
      },
      listenScript:
        'Simultaneous equations just mean two clues for two unknowns. Make one letter match, then obey the golden rhyme: Same Signs Subtract, Different Signs Add. That cancels one letter instantly. Solve the first, plug back to find the second, and check inside the other equation.'
    },
    coachGuide: {
      materialsNeeded: ['Notebook', 'Equations labelled neatly (1) and (2)'],
      timedSteps: [
        { phase: 'Clear-the-Fraction Warm-Up', minutes: 10, script: 'Solve (x + 2)/3 = 4 and x/2 + x/3 = 5 by multiplying through by the LCM.' },
        { phase: 'Same Signs Subtract Rule', minutes: 12, script: 'Teach "Same Signs Subtract · Different Signs Add" using the two worked examples.' },
        { phase: 'Guided Elimination Pair', minutes: 16, script: 'Solve 3x + 2y = 16 and x + y = 6 (multiply eq 2 by 2 first!).' },
        { phase: 'Double-Equation Verification', minutes: 9, script: 'Plug (x, y) into the unused equation to prove 100% accuracy.' },
        { phase: 'Exit Quiz', minutes: 8, script: 'Run the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Label equations (1) and (2) cleanly every time—sloppy alignment causes 80% of simultaneous mistakes.',
      extensionChallenge: 'Solve by substitution: y = 2x − 1 and 3x + y = 14.'
    },
    practiceDrills: [
      {
        id: 'ss1_m5_p1',
        question: 'Solve: 2(x − 3) = 10',
        options: ['x = 5', 'x = 8', 'x = 2', 'x = 6.5'],
        answerIndex: 1,
        hint: 'Divide both sides by 2 → x − 3 = 5.',
        explanation: 'x = 5 + 3 = 8.'
      },
      {
        id: 'ss1_m5_p2',
        question: 'To eliminate y from (2x + y = 9) and (x − y = 3), you should:',
        options: ['Multiply by 2', 'ADD the two equations', 'Divide equation 1 by 2', 'Ignore y'],
        answerIndex: 1,
        hint: 'Different signs (+y and −y) cancel when added.',
        explanation: 'Adding gives 3x = 12 → x = 4, y = 1.'
      },
      {
        id: 'ss1_m5_p3',
        question: 'Solve: x + y = 12 and x − y = 2',
        options: ['x = 7, y = 5', 'x = 6, y = 6', 'x = 8, y = 4', 'x = 5, y = 7'],
        answerIndex: 0,
        hint: 'Add: 2x = 14.',
        explanation: 'x = 7, and 7 + y = 12 → y = 5.'
      },
      {
        id: 'ss1_m5_p4',
        question: 'First step to clear fractions in x/3 + x/2 = 10 is to multiply every term by:',
        options: ['3', '5', '6', '2'],
        answerIndex: 2,
        hint: 'LCM of 3 and 2.',
        explanation: 'Multiplying by 6 gives 2x + 3x = 60 → x = 12.'
      }
    ],
    exitQuiz: [
      {
        id: 'ss1_m5_q1',
        question: 'Solve: 3x + y = 13 and x + y = 7',
        options: ['x = 3, y = 4', 'x = 4, y = 3', 'x = 5, y = 2', 'x = 2, y = 5'],
        answerIndex: 0,
        explanation: 'Subtract eq 2 from eq 1: 2x = 6 → x = 3; y = 4.'
      },
      {
        id: 'ss1_m5_q2',
        question: 'Solve: (x + 1)/2 = 5',
        options: ['x = 4', 'x = 9', 'x = 11', 'x = 6'],
        answerIndex: 1,
        explanation: 'x + 1 = 10 → x = 9.'
      },
      {
        id: 'ss1_m5_q3',
        question: 'Two numbers add to 20 and differ by 6. The two numbers are:',
        options: ['12 and 8', '13 and 7', '14 and 6', '15 and 5'],
        answerIndex: 1,
        explanation: 'x + y = 20, x − y = 6 → 2x = 26 → x = 13, y = 7.'
      },
      {
        id: 'ss1_m5_q4',
        question: 'Once you find x and y, checking them inside the OTHER original equation:',
        options: [
          'Guarantees you didn’t make an arithmetic slip',
          'Changes the answer',
          'Is only needed for graphs',
          'Cancels both values'
        ],
        answerIndex: 0,
        explanation: 'Testing in the second equation confirms the pair satisfies BOTH equations.'
      }
    ],
    parentTip: {
      title: 'Two-Price Café Puzzle',
      activity: 'Challenge your teen: "2 meat pies and 1 drink cost ₦1,500; 1 meat pie and 1 drink cost ₦900. How much is 1 meat pie?"',
      praisePrompt: 'You solved two unknowns at once cleanly—and even verified both clues!'
    }
  },
  {
    id: 'ss1_math_w6',
    band: 'ss1',
    track: 'maths',
    week: 6,
    level: 'Level 3',
    originClass: 'JSS 3',
    estimatedMinutes: 60,
    title: 'Multi-Step Real-Life & Exam Word Problems',
    objective: 'Combine ratios, percentages, algebra, and simultaneous equations to model and solve full WAEC-style story problems.',
    classworkLink: 'Integrates all 6 weeks of Maths into confident SS 1 / WAEC Paper 2 problem-solving.',
    prerequisite: 'Week 5: Linear Equations & Simultaneous Logic',
    lessonNote: {
      summary:
        'Big exam word problems rarely test a single skill—they blend English reading, defining variables cleanly ("Let x = ..."), solving equations, and verifying units back inside the story.',
      coreRules: [
        'Line 1 always defines unknowns clearly ("Let the width be x cm...").',
        'Translate each sentence separately into its own equation before solving anything.',
        'Watch perimeter vs. area traps: Perimeter = 2(L + W), Area = L × W.',
        'End with a clean sentence answering the EXACT question asked, including units (₦, cm, km, yrs).'
      ],
      workedExamples: [
        {
          title: 'Algebraic Perimeter Problem',
          problem: 'A rectangular garden is 4 m longer than it is wide. Its perimeter is 40 m. Find its length and width.',
          steps: [
            'Let width = x m; then length = (x + 4) m.',
            'Perimeter: 2(x + x + 4) = 40 → 2(2x + 4) = 40 → 2x + 4 = 20.',
            '2x = 16 → x = 8 m (width) · Length = 8 + 4 = 12 m.',
            'Check: 2(12 + 8) = 40 m ✓'
          ],
          answer: 'Width = 8 m · Length = 12 m'
        },
        {
          title: 'Two-Item Market Cost Problem',
          problem: '3 notebooks and 2 pens cost ₦1,700. 1 notebook and 2 pens cost ₦700. Find the cost of 1 notebook.',
          steps: [
            '3n + 2p = 1700 · n + 2p = 700.',
            'Subtract eq 2 from eq 1: 2n = 1000 → n = ₦500.',
            'Check: 2p = 700 − 500 = 200 → p = ₦100.'
          ],
          answer: '1 notebook = ₦500 (1 pen = ₦100)'
        }
      ],
      commonMistake: {
        wrong: 'Solving x = 8 correctly for width and forgetting the question asked for the AREA or the LENGTH.',
        right: 'Re-read the final question line before boxing your final answer.',
        why: 'Multi-step exam questions almost always ask for one extra step past finding x.'
      },
      listenScript:
        'Welcome to Week 6—bringing every skill together! On multi-step exam word problems, always write Let x equal what you need to find. Translate one sentence at a time, solve neatly, and always re-read the final question so you deliver the exact value and units requested.'
    },
    coachGuide: {
      materialsNeeded: ['Foolscap sheet', 'Ruler for quick geometry sketches'],
      timedSteps: [
        { phase: 'Define-and-Sketch Demo', minutes: 10, script: 'Draw the rectangular garden (x and x + 4) and demonstrate how a 5-second sketch stops perimeter errors.' },
        { phase: '2-Sentence Market System', minutes: 14, script: 'Guide the learner through setting up and solving the 3n + 2p problem cleanly.' },
        { phase: 'Blended Discount + Tax Task', minutes: 15, script: 'Apply a 10% discount on ₦20,000, then add 7.5% VAT step-by-step (show why you do NOT subtract percentages!).' },
        { phase: 'Final Question-Line Audit', minutes: 11, script: 'Verify units, exact quantity requested, and reality check on every answer.' },
        { phase: 'Final Week 6 Exit Quiz', minutes: 10, script: 'Run the 4 exit quiz items and celebrate graduating all 6 weeks of SS 1 Maths!' }
      ],
      stuckRescueTip: 'Never rush past writing "Let x = ...". Clear labelling removes 50% of the mental load in multi-step problems.',
      extensionChallenge: 'Find the area of the rectangular garden from the worked example if its width is increased by 25%.'
    },
    practiceDrills: [
      {
        id: 'ss1_m6_p1',
        question: 'A rectangle has width w and length w + 5. Its perimeter is 30 cm. Find w.',
        options: ['5 cm', '7.5 cm', '10 cm', '12.5 cm'],
        answerIndex: 0,
        hint: '2(w + w + 5) = 30 → 2w + 5 = 15.',
        explanation: '2w = 10 → w = 5 cm (and length = 10 cm).'
      },
      {
        id: 'ss1_m6_p2',
        question: 'Ade is 3 times as old as his sister. Together their ages sum to 32. How old is Ade?',
        options: ['8 years', '24 years', '16 years', '18 years'],
        answerIndex: 1,
        hint: 'Let sister = x, Ade = 3x → 4x = 32.',
        explanation: 'Sister = 8; Ade = 3 × 8 = 24 years.'
      },
      {
        id: 'ss1_m6_p3',
        question: 'A jacket costs ₦20,000. It is discounted by 10%, then a 5% delivery fee is added to the discounted price. Final total?',
        options: ['₦19,000', '₦18,900', '₦19,500', '₦18,000'],
        answerIndex: 1,
        hint: '10% off ₦20,000 = ₦18,000. Then add 5% of ₦18,000 (₦900).',
        explanation: '₦18,000 + ₦900 = ₦18,900.'
      },
      {
        id: 'ss1_m6_p4',
        question: '2 loaves and 1 tin of milk cost ₦3,200; 1 loaf and 1 tin cost ₦2,000. What is 1 loaf?',
        options: ['₦800', '₦1,000', '₦1,200', '₦1,500'],
        answerIndex: 2,
        hint: 'Subtract the second equation from the first.',
        explanation: '1 loaf = ₦3,200 − ₦2,000 = ₦1,200.'
      }
    ],
    exitQuiz: [
      {
        id: 'ss1_m6_q1',
        question: 'A rectangular hall is twice as long as it is wide. Perimeter = 72 m. What is the hall’s AREA?',
        options: ['144 m²', '288 m²', '216 m²', '192 m²'],
        answerIndex: 1,
        explanation: '2(2w + w) = 72 → 6w = 72 → w = 12 m, L = 24 m. Area = 12 × 24 = 288 m².'
      },
      {
        id: 'ss1_m6_q2',
        question: 'The sum of three consecutive whole numbers is 48. The LARGEST number is:',
        options: ['15', '16', '17', '18'],
        answerIndex: 2,
        explanation: 'x + (x+1) + (x+2) = 48 → 3x = 45 → x = 15 → largest = 17.'
      },
      {
        id: 'ss1_m6_q3',
        question: 'Why must a 10% discount followed by a 10% increase NOT return you to the original price?',
        options: [
          'Percentages cannot be multiplied',
          'The 10% increase applies to the SMALLER discounted price (e.g., ₦100 → ₦90 → ₦99)',
          'Because tax is illegal',
          'Discounts double automatically'
        ],
        answerIndex: 1,
        explanation: 'Always recalculate each percentage step on the current new base!'
      },
      {
        id: 'ss1_m6_q4',
        question: 'Before boxing your final solution on a 10-mark word problem, always:',
        options: [
          'Verify units and check you answered the exact quantity requested (e.g. Area vs. Width)',
          'Erase your working steps',
          'Double x automatically',
          'Ignore the story'
        ],
        answerIndex: 0,
        explanation: 'Re-reading the final prompt protects the easiest closing marks.'
      }
    ],
    parentTip: {
      title: 'Budgeting & Discount Reality Check',
      activity: 'Plan a small outing or grocery list together with a ₦10,000 budget, asking your teen to apply one percentage discount and estimate the final balance.',
      praisePrompt: 'You mastered the entire 6-week SS 1 Maths Foundation Reset! Every key building block for WAEC is now locked in!'
    }
  }
];
