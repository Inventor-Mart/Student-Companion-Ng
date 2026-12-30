import type {
  FoundationLevel,
  FoundationMilestone,
  FoundationPilotDuration,
  FoundationSubject,
  FoundationTrackSelection
} from '../types';
import { calculateDynamicBookingSplit, type ZoneTier } from '../utils/zonePricing';

export type FoundationBand = 'primary' | 'upper_primary' | 'jss' | 'ss1';

export interface FoundationDiagnosticQuestion {
  id: string;
  track: FoundationSubject;
  band: FoundationBand;
  skillCardId: string;
  prompt: string;
  passage?: string;
  options: [string, string, string, string];
  correctAnswer: number;
  plainTip: string;
}

export interface FoundationPracticePrompt {
  id: string;
  question: string;
  options: [string, string, string];
  answerIndex: number;
  hint: string;
}

export interface FoundationSkillCard {
  id: string;
  track: FoundationSubject;
  level: FoundationLevel;
  title: string;
  shortGoal: string;
  simpleRule: string;
  classworkLink: string;
  listenScript: string;
  practicePrompts: FoundationPracticePrompt[];
  threeStepGuide: {
    stepACheck: string;
    stepBRebuild: string;
    stepCConnect: string;
  };
}

export const FOUNDATION_ELIGIBLE_CLASSES = [
  'Primary 1',
  'Primary 2',
  'Primary 3',
  'Primary 4',
  'Primary 5',
  'Primary 6',
  'JSS 1',
  'JSS 2',
  'JSS 3',
  'SS 1'
] as const;

export function isClassEligibleForFoundationReset(classLevel?: string): boolean {
  const c = String(classLevel || '').trim();
  return c.startsWith('Primary') || c.startsWith('JSS') || c === 'SS 1';
}

export function classLevelToFoundationBand(classLevel?: string): FoundationBand {
  const c = String(classLevel || '').trim();
  if (c === 'SS 1') return 'ss1';
  if (c.startsWith('JSS')) return 'jss';
  if (c === 'Primary 4' || c === 'Primary 5' || c === 'Primary 6') return 'upper_primary';
  return 'primary';
}

export const FOUNDATION_SKILL_CARDS: FoundationSkillCard[] = [
  // =========================================================================
  // READING & LITERACY SKILL CARDS
  // =========================================================================
  {
    id: 'read_l1_sounds',
    track: 'reading',
    level: 'Level 1',
    title: 'Word Sounds & Syllable Blending',
    shortGoal: 'Break longer words into small, easy-to-read parts without guessing.',
    simpleRule:
      'Every big word is just small sound chunks joined together. Clap each vowel sound to split a word into syllables before you read it aloud.',
    classworkLink: 'Helps learners read Social Studies, Basic Science, and English passages smoothly.',
    listenScript:
      'Every big word is just small sound chunks joined together. Split the word at each vowel beat: im-por-tant, to-ge-ther, be-cause.',
    practicePrompts: [
      {
        id: 'rl1_p1',
        question: 'How many small sound parts (syllables) are in "to-ge-ther"?',
        options: ['2 parts', '3 parts', '4 parts'],
        answerIndex: 1,
        hint: 'Clap each beat: to · ge · ther.'
      },
      {
        id: 'rl1_p2',
        question: 'Which pair joins cleanly to make the word "teacher"?',
        options: ['tea + cher', 'te + achar', 't + cher'],
        answerIndex: 0,
        hint: 'Read the first open sound "tea", then add "cher".'
      },
      {
        id: 'rl1_p3',
        question: 'In "make", what job does the silent "e" at the end do?',
        options: ['It makes the "a" say its long name', 'It turns "m" into "n"', 'It adds an extra syllable'],
        answerIndex: 0,
        hint: 'Silent-e makes the vowel say its name: mat -> mate, mak -> make.'
      }
    ],
    threeStepGuide: {
      stepACheck: 'Ask the learner to read 5 mixed 2-syllable and 3-syllable words from today’s page aloud—note where they guess from the first letter.',
      stepBRebuild: 'Write the word with spaces between syllables (e.g., "care-ful-ly") and blend one chunk at a time without rushing.',
      stepCConnect: 'Pick 3 key words from their current school lesson note and break them into chunks together.'
    }
  },
  {
    id: 'read_l1_sentences',
    track: 'reading',
    level: 'Level 1',
    title: 'Smooth Reading & Sentence Stops',
    shortGoal: 'Read sentences at a steady pace and pause properly at commas and full stops.',
    simpleRule:
      'Do not rush from line to line like a race. Take a short breath at a comma (,) and a full stop pause at a period (.) so your brain hears the meaning.',
    classworkLink: 'Stops learners from losing track in class test questions and story exercises.',
    listenScript:
      'Read smoothly in small phrases. Pause for one beat at a comma, and two beats at a full stop so every sentence makes clear sense.',
    practicePrompts: [
      {
        id: 'rl1_s1',
        question: 'Where should you make a full stop pause when reading?',
        options: ['After every single word', 'At a period (.) at the end of a sentence', 'Only at the bottom of the page'],
        answerIndex: 1,
        hint: 'A full stop marks the end of one complete thought.'
      },
      {
        id: 'rl1_s2',
        question: 'Which sentence is punctuated clearly?',
        options: ['Amina bought books pens and rulers', 'Amina bought books, pens, and rulers.', 'Amina, bought books pens and.'],
        answerIndex: 1,
        hint: 'Use commas between list items and a full stop at the end.'
      },
      {
        id: 'rl1_s3',
        question: 'If you read a word that does not fit the sentence, what should you do?',
        options: ['Skip the whole paragraph', 'Stop and re-read that line carefully', 'Keep guessing faster'],
        answerIndex: 1,
        hint: 'Good readers check that every line makes real sense.'
      }
    ],
    threeStepGuide: {
      stepACheck: 'Have the learner read a 4-line paragraph aloud; notice if they ignore full stops or lose their line.',
      stepBRebuild: 'Model 2 sentences at calm speaking speed, tapping lightly at commas and pausing cleanly at full stops, then echo-read together.',
      stepCConnect: 'Read one real homework instruction or class passage aloud and verify they can explain what it asks.'
    }
  },
  {
    id: 'read_l2_mainidea',
    track: 'reading',
    level: 'Level 2',
    title: 'Finding Facts & Main Ideas',
    shortGoal: 'Spot who, what, where, and why in a short passage without re-reading ten times.',
    simpleRule:
      'Every short paragraph has one big point (the main idea) plus small helper facts. Ask yourself: "Who is this about, and what is the main thing happening?"',
    classworkLink: 'Builds speed and confidence in comprehension exercises across Primary, JSS, and SS 1.',
    listenScript:
      'After reading a paragraph, ask two quick questions: Who is it about, and what is the big message?',
    practicePrompts: [
      {
        id: 'rl2_m1',
        question: 'Passage: "Solar panels trap sunlight to power home fans when the grid is off." What is the main point?',
        options: ['Fans are noisy', 'Solar panels turn sunlight into home power', 'Sunlight is hot in the afternoon'],
        answerIndex: 1,
        hint: 'Look at the whole action connecting sunlight and power.'
      },
      {
        id: 'rl2_m2',
        question: 'Where do you usually find the exact clue to a "Who" or "When" question?',
        options: ['By guessing from memory', 'Right inside a detail sentence in the passage', 'In the title only'],
        answerIndex: 1,
        hint: 'Point directly to the matching line in the passage before answering.'
      },
      {
        id: 'rl2_m3',
        question: 'Which habit saves the most time in comprehension?',
        options: ['Underline key names and reasons as you read', 'Read without thinking about meaning', 'Read the last line only'],
        answerIndex: 0,
        hint: 'Marking key words helps your eye jump straight back to the answer.'
      }
    ],
    threeStepGuide: {
      stepACheck: 'Give a 4-sentence paragraph and ask "What was this mainly about?"—see if the learner repeats random details instead of the main point.',
      stepBRebuild: 'Use the 2-finger rule: point to WHO/WHAT in line 1, then find ONE reason or outcome in the next lines.',
      stepCConnect: 'Apply the 2-finger rule to a short comprehension question from their current English or Science book.'
    }
  },
  {
    id: 'read_l2_vocab',
    track: 'reading',
    level: 'Level 2',
    title: 'Word Meaning from Context Clues',
    shortGoal: 'Figure out unfamiliar words using the friendly clues right next to them.',
    simpleRule:
      'You do not need to freeze at a new word. Read the words before and after it—sentences almost always drop a clue about whether the word means good, bad, fast, or careful.',
    classworkLink: 'Unlocks tough textbook words in Civic Education, Basic Science, and Literature.',
    listenScript:
      'Use the words around a hard word like stepping stones. Read the full sentence again and swap in a simple word that fits.',
    practicePrompts: [
      {
        id: 'rl2_v1',
        question: '"The river became *tranquil* after the loud storm stopped." What does *tranquil* mean here?',
        options: ['Calm and quiet', 'Very muddy', 'Extremely fast'],
        answerIndex: 0,
        hint: 'Notice the contrast: "after the loud storm stopped".'
      },
      {
        id: 'rl2_v2',
        question: '"Bola *inspected* his bag to be sure his ruler was inside." What does *inspected* mean?',
        options: ['Threw away', 'Checked carefully', 'Hid under the desk'],
        answerIndex: 1,
        hint: 'Why did Bola look inside his bag? To be sure his ruler was there.'
      },
      {
        id: 'rl2_v3',
        question: 'What is the best first step when you meet a tough word in an exam passage?',
        options: ['Read the whole sentence around it for clues', 'Stop the test', 'Pick any word with the same first letter'],
        answerIndex: 0,
        hint: 'The surrounding words reveal the meaning.'
      }
    ],
    threeStepGuide: {
      stepACheck: 'Pick one unfamiliar word inside a short sentence and ask what they think it means before looking it up.',
      stepBRebuild: 'Cover the hard word with a finger and ask: "What simple everyday word would make sense in this blank?"',
      stepCConnect: 'Spot 2 new vocabulary words from this week’s school class notes and decode both using context clues.'
    }
  },
  {
    id: 'read_l3_writing',
    track: 'reading',
    level: 'Level 3',
    title: 'Clear Answers & Paragraph Building',
    shortGoal: 'Write neat, complete answers in class tests without leaving out key reasons.',
    simpleRule:
      'A strong short answer has two parts: first give the clear answer directly, then add one "because..." or example sentence to prove it.',
    classworkLink: 'Directly raises theory scores in JSS and SS 1 English, Literature, and Humanities.',
    listenScript:
      'Answer first, then explain why. Use full sentences with a capital letter at the start and a clear full stop at the end.',
    practicePrompts: [
      {
        id: 'rl3_w1',
        question: 'Which written answer is clearest for "Why should we filter drinking water?"',
        options: [
          'Because dirt.',
          'We should filter drinking water because it removes dirt and germs that can make us sick.',
          'Water is wet and nice.'
        ],
        answerIndex: 1,
        hint: 'Repeat part of the question, then add a clear "because" reason.'
      },
      {
        id: 'rl3_w2',
        question: 'Which verb fits: "Neither Chinedu nor his sister ___ late today."?',
        options: ['are', 'was', 'were'],
        answerIndex: 1,
        hint: 'Match the verb to the closer subject ("his sister" is singular).'
      },
      {
        id: 'rl3_w3',
        question: 'What should every complete sentence always check before handing in?',
        options: ['Subject + action verb + clear punctuation', 'At least 40 words', 'Commas after every noun'],
        answerIndex: 0,
        hint: 'Make sure someone or something is doing a clear action.'
      }
    ],
    threeStepGuide: {
      stepACheck: 'Ask the learner to write a 2-sentence answer to a simple "Why" question; spot missing verbs or fragment answers.',
      stepBRebuild: 'Practice the "Answer + Because" frame aloud first, then write it down neatly.',
      stepCConnect: 'Upgrade one real theory answer from their school notebook using the Answer + Because structure.'
    }
  },

  // =========================================================================
  // BASIC MATHEMATICS & FOUNDATIONAL ALGEBRA SKILL CARDS
  // =========================================================================
  {
    id: 'math_l1_placevalue',
    track: 'maths',
    level: 'Level 1',
    title: 'Place Value, Carrying & Borrowing',
    shortGoal: 'Line up Hundreds, Tens, and Units accurately without making silly column errors.',
    simpleRule:
      'Digits only add or subtract cleanly when Units sit under Units, Tens under Tens, and Hundreds under Hundreds. Always work from the right column (Units) first.',
    classworkLink: 'Fixes hidden calculation mistakes in Basic Maths, Profit & Loss, and Perimeter.',
    listenScript:
      'Line up every number from the right side: Units under Units, Tens under Tens. Start adding or subtracting from the Units column first.',
    practicePrompts: [
      {
        id: 'ml1_p1',
        question: 'In the number 4,728, what is the value of the digit 7?',
        options: ['70', '700', '7'],
        answerIndex: 1,
        hint: 'Count from the right: 8 is Units, 2 is Tens, 7 is Hundreds.'
      },
      {
        id: 'ml1_p2',
        question: 'What is 304 - 128?',
        options: ['176', '224', '186'],
        answerIndex: 0,
        hint: 'Borrow 1 Hundred -> 10 Tens, then borrow 1 Ten to make 14 - 8 = 6.'
      },
      {
        id: 'ml1_p3',
        question: 'When adding 48 + 37, what do you write in the Units place first?',
        options: ['5 (and carry 1 Ten)', '15', '7'],
        answerIndex: 0,
        hint: '8 + 7 = 15: keep 5 in Units and carry 1 to Tens.'
      }
    ],
    threeStepGuide: {
      stepACheck: 'Give 304 - 128 vertically and watch whether the learner tries 8 - 4 backwards instead of borrowing.',
      stepBRebuild: 'Draw H | T | U boxes so every digit has a home, then show how 1 Ten trades fairly for 10 Units.',
      stepCConnect: 'Solve one money or measurement problem from current classwork using neat H | T | U columns.'
    }
  },
  {
    id: 'math_l1_multdiv',
    track: 'maths',
    level: 'Level 1',
    title: 'Times Tables & Fair Sharing (Division)',
    shortGoal: 'Connect multiplication and division as opposite partners instead of memorizing blindly.',
    simpleRule:
      'Multiplication builds equal groups (4 x 6 = 24); division shares a total back into equal groups (24 / 6 = 4). Know one pair and you automatically know the other!',
    classworkLink: 'Essential speed booster for Fractions, Factors, Ratios, and Algebraic simplifying.',
    listenScript:
      'Multiplication and division are mirror twins. If 6 times 4 equals 24, then 24 divided by 4 equals 6.',
    practicePrompts: [
      {
        id: 'ml1_m1',
        question: 'If 7 x 8 = 56, what is 56 ÷ 7?',
        options: ['6', '8', '9'],
        answerIndex: 1,
        hint: 'Use the twin fact: 7 times what gives 56?'
      },
      {
        id: 'ml1_m2',
        question: 'A teacher shares 45 pencils equally among 5 pupils. How many pencils does each get?',
        options: ['9', '8', '10'],
        answerIndex: 0,
        hint: '5 x 9 = 45.'
      },
      {
        id: 'ml1_m3',
        question: 'What is 12 x 6?',
        options: ['62', '72', '84'],
        answerIndex: 1,
        hint: 'Split 12 into 10 + 2: (10 x 6) + (2 x 6) = 60 + 12.'
      }
    ],
    threeStepGuide: {
      stepACheck: 'Ask 4 quick division questions like 56 / 7 and notice whether they freeze or count on fingers.',
      stepBRebuild: 'Teach the "split by 10 + remainder" trick (e.g., 12 x 6 = 60 + 12) and fact triangles linking x and ÷.',
      stepCConnect: 'Use times-table mirror facts to simplify a fraction or ratio from current schoolwork.'
    }
  },
  {
    id: 'math_l2_fractions',
    track: 'maths',
    level: 'Level 2',
    title: 'Fractions, Decimals & Percentages',
    shortGoal: 'Add fractions cleanly and convert between 1/2, 0.5, and 50% without confusion.',
    simpleRule:
      'The bottom number (denominator) names the size of the slice; the top number counts how many slices you have. Never add bottom numbers—match slice sizes first!',
    classworkLink: 'Unlocks JSS & SS 1 Percentages, Discounts, Ratio, and Algebraic Fractions.',
    listenScript:
      'Before adding fractions, make sure the bottom numbers match. One-half, 0.5, and 50 percent are all names for the exact same amount.',
    practicePrompts: [
      {
        id: 'ml2_f1',
        question: 'What is 1/4 + 2/4?',
        options: ['3/8', '3/4', '2/4'],
        answerIndex: 1,
        hint: 'Same slice size (fourths): 1 slice + 2 slices = 3 slices out of 4.'
      },
      {
        id: 'ml2_f2',
        question: 'Which percentage equals 3/4?',
        options: ['25%', '50%', '75%'],
        answerIndex: 2,
        hint: 'Each 1/4 is 25%, so 3 of them is 25 + 25 + 25 = 75%.'
      },
      {
        id: 'ml2_f3',
        question: 'What is 1/2 + 1/4?',
        options: ['2/6', '3/4', '1/6'],
        answerIndex: 1,
        hint: 'Turn 1/2 into 2/4 so both pieces match: 2/4 + 1/4 = 3/4.'
      }
    ],
    threeStepGuide: {
      stepACheck: 'Ask the learner to solve 1/2 + 1/4; notice if they mistakenly add tops and bottoms to get 2/6.',
      stepBRebuild: 'Draw two equal bars cut into 2 and 4 parts so they visually see 1/2 equals 2/4 before adding.',
      stepCConnect: 'Solve one percentage discount or fraction word problem from their class Maths textbook.'
    }
  },
  {
    id: 'math_l2_wordproblems',
    track: 'maths',
    level: 'Level 2',
    title: 'Turning Word Problems into Maths',
    shortGoal: 'Translate everyday stories into simple +, -, x, or ÷ number sentences.',
    simpleRule:
      'Underline the numbers and listen to the action in the story: "altogether/more" points to +, "left/change" points to -, "each/equal packs" points to x or ÷.',
    classworkLink: 'Builds problem-solving clarity for BECE, JSS tests, and SS 1 Physics/Maths.',
    listenScript:
      'Read the story once without numbers first to see what is happening. Then turn each clue into a clean number sentence.',
    practicePrompts: [
      {
        id: 'ml2_w1',
        question: 'Tunde had ₦1,500 and spent ₦650 on a book. Which operation finds his change?',
        options: ['1,500 + 650', '1,500 - 650', '1,500 x 650'],
        answerIndex: 1,
        hint: 'Spending money leaves less -> subtract to find change.'
      },
      {
        id: 'ml2_w2',
        question: '4 packs of notebooks each contain 6 books. How many books altogether?',
        options: ['10', '24', '2'],
        answerIndex: 1,
        hint: 'Equal groups ("4 packs of 6") means multiply 4 x 6.'
      },
      {
        id: 'ml2_w3',
        question: 'What is the best first move on a 3-line word problem?',
        options: ['Underline what the final question is asking', 'Add every number immediately', 'Guess from the biggest number'],
        answerIndex: 0,
        hint: 'Knowing the final target prevents solving the wrong step.'
      }
    ],
    threeStepGuide: {
      stepACheck: 'Read a 2-step word problem and ask "Should our final answer be bigger or smaller than the starting number?"',
      stepBRebuild: 'Walk through the 3-box template: Known | Action (+,-,x,÷) | Answer check.',
      stepCConnect: 'Translate one real assignment word problem into an equation together before calculating.'
    }
  },
  {
    id: 'math_l3_algebra',
    track: 'maths',
    level: 'Level 3',
    title: 'Signed Numbers & Simple Equations (x)',
    shortGoal: 'Stop fearing letters like x and master negative numbers and balancing equations.',
    simpleRule:
      'Think of a letter like x as a mystery box, and an equals sign (=) as a fair balance scale. Whatever you add, subtract, or divide on the left side, do the exact same on the right side.',
    classworkLink: 'Directly unlocks JSS 2–3 Algebra, Simultaneous Equations, and SS 1 Indices & Variation.',
    listenScript:
      'An equation is a balance scale. To find what is inside the mystery box x, undo the extra number by doing the opposite on both sides.',
    practicePrompts: [
      {
        id: 'ml3_a1',
        question: 'If you are at -3 on a number line and move +5 steps up, where do you land?',
        options: ['-8', '+2', '+8'],
        answerIndex: 1,
        hint: '3 steps up reaches 0, and 2 more steps reaches +2.'
      },
      {
        id: 'ml3_a2',
        question: 'Solve for x: x + 9 = 17',
        options: ['x = 26', 'x = 8', 'x = 9'],
        answerIndex: 1,
        hint: 'Undo +9 by subtracting 9 from both sides: 17 - 9 = 8.'
      },
      {
        id: 'ml3_a3',
        question: 'Solve for x: 3x = 21',
        options: ['x = 18', 'x = 7', 'x = 63'],
        answerIndex: 1,
        hint: '3x means 3 times x. Divide both sides by 3: 21 ÷ 3 = 7.'
      }
    ],
    threeStepGuide: {
      stepACheck: 'Give 2x + 3 = 11 and see if the learner freezes at "x" or moves +3 without changing its sign.',
      stepBRebuild: 'Show the Balance Scale rule: subtract 3 from BOTH sides first (2x = 8), then divide BOTH sides by 2 (x = 4). Plug 4 back in to prove it!',
      stepCConnect: 'Solve one linear equation or formula rearrangement from their JSS/SS 1 Maths work using the exact two-step check.'
    }
  }
];

export const FOUNDATION_DIAGNOSTIC_QUESTIONS: FoundationDiagnosticQuestion[] = [
  // READING - PRIMARY
  {
    id: 'diag_r_pri_1',
    track: 'reading',
    band: 'primary',
    skillCardId: 'read_l1_sounds',
    prompt: 'Which word breaks into 3 clean sound parts (syllables)?',
    options: ['cat', 'to-ge-ther', 'jump', 'book'],
    correctAnswer: 1,
    plainTip: 'Clap along: to · ge · ther has 3 beats.'
  },
  {
    id: 'diag_r_pri_2',
    track: 'reading',
    band: 'primary',
    skillCardId: 'read_l1_sentences',
    prompt: 'Which sentence uses a capital letter and full stop properly?',
    options: [
      'efe walked to school early',
      'Efe walked to school early.',
      'efe walked to school, early',
      'Efe, walked to school early'
    ],
    correctAnswer: 1,
    plainTip: 'Start every sentence with a capital letter and end a telling sentence with a full stop (.).'
  },
  {
    id: 'diag_r_pri_3',
    track: 'reading',
    band: 'primary',
    skillCardId: 'read_l2_mainidea',
    passage: 'Every Saturday morning, Ada helps her mother water the tomato plants behind their house before going to the market.',
    prompt: 'When does Ada water the tomato plants?',
    options: ['Every Friday night', 'Every Saturday morning', 'After returning from market', 'On Sunday afternoon'],
    correctAnswer: 1,
    plainTip: 'Check the first three words of the passage for the exact time.'
  },
  {
    id: 'diag_r_pri_4',
    track: 'reading',
    band: 'primary',
    skillCardId: 'read_l2_vocab',
    prompt: '"Because the bucket had a tiny crack, the water began to *drip* slowly." What does *drip* mean?',
    options: ['Freeze solid', 'Fall in small drops', 'Boil quickly', 'Turn green'],
    correctAnswer: 1,
    plainTip: 'A tiny crack lets water fall out drop by drop.'
  },
  {
    id: 'diag_r_pri_5',
    track: 'reading',
    band: 'primary',
    skillCardId: 'read_l3_writing',
    prompt: 'Which reply gives a complete, clear answer to "Why do plants need sunlight?"',
    options: [
      'Sunlight.',
      'Plants need sunlight because it helps them make their own food.',
      'Green leaves.',
      'Because morning.'
    ],
    correctAnswer: 1,
    plainTip: 'Use a full sentence with a clear "because" reason.'
  },

  // READING - JSS
  {
    id: 'diag_r_jss_1',
    track: 'reading',
    band: 'jss',
    skillCardId: 'read_l1_sounds',
    prompt: 'Split the word "education" cleanly into sound parts to read it without skipping:',
    options: ['ed-u-ca-tion', 'ed-ca-tion', 'e-duc-on', 'ed-u-cat'],
    correctAnswer: 0,
    plainTip: 'Break long words at each vowel chunk: ed · u · ca · tion.'
  },
  {
    id: 'diag_r_jss_2',
    track: 'reading',
    band: 'jss',
    skillCardId: 'read_l1_sentences',
    prompt: 'Choose the sentence that reads most clearly with correct punctuation:',
    options: [
      'Even though it rained, the football match still continued.',
      'Even though it rained the football match, still continued',
      'Even though. It rained the football match still continued.',
      'even though it rained the football match still continued'
    ],
    correctAnswer: 0,
    plainTip: 'Place a comma after the opening clause ("Even though it rained,") and finish with a period.'
  },
  {
    id: 'diag_r_jss_3',
    track: 'reading',
    band: 'jss',
    skillCardId: 'read_l2_mainidea',
    passage: 'Checking your rough work for ten minutes after a Maths quiz catches small sign errors and often raises a score by 15 percent.',
    prompt: 'What is the main point of this sentence?',
    options: [
      'Maths quizzes last ten minutes',
      'Reviewing rough work helps catch errors and improve scores',
      '15 percent of pupils dislike Maths',
      'Calculators are faster than pens'
    ],
    correctAnswer: 1,
    plainTip: 'Look for the cause and outcome: checking rough work catches errors and boosts scores.'
  },
  {
    id: 'diag_r_jss_4',
    track: 'reading',
    band: 'jss',
    skillCardId: 'read_l2_vocab',
    prompt: '"Rather than rushing, the carpenter took a *meticulous* look at every joint." *Meticulous* means:',
    options: ['Careless and quick', 'Very careful and detailed', 'Angry', 'Forgetful'],
    correctAnswer: 1,
    plainTip: '"Rather than rushing" signals the opposite: slow and very careful.'
  },
  {
    id: 'diag_r_jss_5',
    track: 'reading',
    band: 'jss',
    skillCardId: 'read_l3_writing',
    prompt: 'Pick the sentence with correct verb agreement:',
    options: [
      'Neither Musa nor his friends is ready.',
      'Neither Musa nor his friends are ready.',
      'Neither Musa nor his friends was ready.',
      'Neither Musa nor his friends has ready.'
    ],
    correctAnswer: 1,
    plainTip: 'With "neither...nor", match the verb to the closer subject ("his friends" -> plural "are").'
  },

  // READING - SS 1
  {
    id: 'diag_r_ss1_1',
    track: 'reading',
    band: 'ss1',
    skillCardId: 'read_l1_sentences',
    prompt: 'Which option corrects this run-on sentence? "Sade revised her notes she felt confident in class."',
    options: [
      'Sade revised her notes, so she felt confident in class.',
      'Sade revised her notes, she felt confident in class.',
      'Sade, revised her notes she felt confident in class.',
      'Sade revised her notes; confident in class.'
    ],
    correctAnswer: 0,
    plainTip: 'Two full thoughts need a joining word with a comma (", so"), a semicolon, or a full stop.'
  },
  {
    id: 'diag_r_ss1_2',
    track: 'reading',
    band: 'ss1',
    skillCardId: 'read_l2_mainidea',
    passage: 'Clean water drains reduce mosquito breeding in neighbourhoods, yet many residents still block gutters with plastic sachets that trap stagnant puddles.',
    prompt: 'What problem does the writer highlight?',
    options: [
      'Plastic sachets cost too much',
      'Blocked gutters trap standing water and let mosquitoes breed',
      'Mosquitoes prefer flowing rivers',
      'Residents enjoy cleaning gutters daily'
    ],
    correctAnswer: 1,
    plainTip: 'Follow the link after "yet": blocked gutters create stagnant puddles where mosquitoes breed.'
  },
  {
    id: 'diag_r_ss1_3',
    track: 'reading',
    band: 'ss1',
    skillCardId: 'read_l2_vocab',
    prompt: '"Because the explanation was *concise*, even new students grasped the rule in one minute." *Concise* means:',
    options: ['Long and confusing', 'Brief and straight to the point', 'Hidden', 'Impossible'],
    correctAnswer: 1,
    plainTip: 'Grasping a rule in one minute shows the explanation was short and clear.'
  },
  {
    id: 'diag_r_ss1_4',
    track: 'reading',
    band: 'ss1',
    skillCardId: 'read_l3_writing',
    prompt: 'Which summary sentence avoids copying full examples unnecessarily?',
    options: [
      'The passage lists rice, beans, yam, garri, and plantain sold in markets.',
      'The passage shows how local markets supply everyday staple foods.',
      'Rice and beans are sold every morning in crates.',
      'Yam is bigger than rice in most markets.'
    ],
    correctAnswer: 1,
    plainTip: 'Good summaries group specific examples under one clear category phrase ("staple foods").'
  },
  {
    id: 'diag_r_ss1_5',
    track: 'reading',
    band: 'ss1',
    skillCardId: 'read_l3_writing',
    prompt: 'Pick the sentence with zero grammar error:',
    options: [
      'Each of the students have submitted their assignment.',
      'Each of the students has submitted an assignment.',
      'Each of the students were submitting their work.',
      'Each of the student has submit their assignment.'
    ],
    correctAnswer: 1,
    plainTip: '"Each" is singular, so it takes the singular verb "has".'
  },

  // MATHS - PRIMARY
  {
    id: 'diag_m_pri_1',
    track: 'maths',
    band: 'primary',
    skillCardId: 'math_l1_placevalue',
    prompt: 'What is the place value of 6 in 3,642?',
    options: ['60', '600', '6', '6,000'],
    correctAnswer: 1,
    plainTip: 'Counting from right: 2 (Units), 4 (Tens), 6 (Hundreds) -> 600.'
  },
  {
    id: 'diag_m_pri_2',
    track: 'maths',
    band: 'primary',
    skillCardId: 'math_l1_placevalue',
    prompt: 'Solve: 405 - 168',
    options: ['237', '363', '247', '263'],
    correctAnswer: 0,
    plainTip: 'Borrow cleanly from Hundreds to Tens and Tens to Units: 405 - 168 = 237.'
  },
  {
    id: 'diag_m_pri_3',
    track: 'maths',
    band: 'primary',
    skillCardId: 'math_l1_multdiv',
    prompt: 'Share 48 oranges equally into 6 baskets. How many oranges go into each basket?',
    options: ['7', '8', '9', '6'],
    correctAnswer: 1,
    plainTip: 'Think: 6 x ? = 48. Since 6 x 8 = 48, each basket gets 8.'
  },
  {
    id: 'diag_m_pri_4',
    track: 'maths',
    band: 'primary',
    skillCardId: 'math_l2_fractions',
    prompt: 'What is 1/4 + 2/4?',
    options: ['3/8', '3/4', '2/4', '1/2'],
    correctAnswer: 1,
    plainTip: 'When bottom numbers match, add only the top numbers: 1 + 2 = 3 -> 3/4.'
  },
  {
    id: 'diag_m_pri_5',
    track: 'maths',
    band: 'primary',
    skillCardId: 'math_l2_wordproblems',
    prompt: 'Ngozi buys 3 pens at ₦150 each and pays with ₦1,000. How much change should she get?',
    options: ['₦450', '₦550', '₦850', '₦650'],
    correctAnswer: 1,
    plainTip: '3 pens cost 3 x 150 = ₦450. Change = 1,000 - 450 = ₦550.'
  },

  // MATHS - JSS
  {
    id: 'diag_m_jss_1',
    track: 'maths',
    band: 'jss',
    skillCardId: 'math_l1_placevalue',
    prompt: 'Calculate: 2,010 - 675',
    options: ['1,335', '1,435', '1,665', '1,235'],
    correctAnswer: 0,
    plainTip: 'Check back by adding: 1,335 + 675 = 2,010.'
  },
  {
    id: 'diag_m_jss_2',
    track: 'maths',
    band: 'jss',
    skillCardId: 'math_l2_fractions',
    prompt: 'Solve: 1/2 + 1/4',
    options: ['2/6', '3/4', '1/6', '2/4'],
    correctAnswer: 1,
    plainTip: 'Change 1/2 into 2/4 first so both fractions share the same denominator: 2/4 + 1/4 = 3/4.'
  },
  {
    id: 'diag_m_jss_3',
    track: 'maths',
    band: 'jss',
    skillCardId: 'math_l2_fractions',
    prompt: 'A shirt marked at ₦4,000 gets a 25% discount. How much is taken off?',
    options: ['₦500', '₦1,000', '₦2,000', '₦250'],
    correctAnswer: 1,
    plainTip: '25% equals one-quarter (1/4). 4,000 ÷ 4 = ₦1,000.'
  },
  {
    id: 'diag_m_jss_4',
    track: 'maths',
    band: 'jss',
    skillCardId: 'math_l3_algebra',
    prompt: 'What is (-4) + 9?',
    options: ['-13', '+5', '-5', '+13'],
    correctAnswer: 1,
    plainTip: 'Start at -4 and step 9 units right: 4 steps reaches 0, and 5 steps reaches +5.'
  },
  {
    id: 'diag_m_jss_5',
    track: 'maths',
    band: 'jss',
    skillCardId: 'math_l3_algebra',
    prompt: 'Solve for x: 2x + 5 = 17',
    options: ['x = 11', 'x = 6', 'x = 12', 'x = 22'],
    correctAnswer: 1,
    plainTip: 'Subtract 5 from both sides -> 2x = 12, then divide both sides by 2 -> x = 6.'
  },

  // MATHS - SS 1
  {
    id: 'diag_m_ss1_1',
    track: 'maths',
    band: 'ss1',
    skillCardId: 'math_l2_fractions',
    prompt: 'Simplify: 2/3 - 1/6',
    options: ['1/3', '1/2', '1/6', '3/6'],
    correctAnswer: 1,
    plainTip: 'Convert 2/3 to 4/6 first: 4/6 - 1/6 = 3/6, which simplifies to 1/2.'
  },
  {
    id: 'diag_m_ss1_2',
    track: 'maths',
    band: 'ss1',
    skillCardId: 'math_l2_wordproblems',
    prompt: 'If 3 notebooks cost ₦1,350, how much will 5 notebooks cost at the same rate?',
    options: ['₦2,000', '₦2,250', '₦2,450', '₦1,800'],
    correctAnswer: 1,
    plainTip: 'Find 1 notebook first: 1,350 ÷ 3 = ₦450. Then 5 x 450 = ₦2,250.'
  },
  {
    id: 'diag_m_ss1_3',
    track: 'maths',
    band: 'ss1',
    skillCardId: 'math_l3_algebra',
    prompt: 'Expand and simplify: 3(x - 2) + 4',
    options: ['3x - 2', '3x + 2', '3x - 6', '3x + 6'],
    correctAnswer: 0,
    plainTip: '3(x - 2) = 3x - 6. Then -6 + 4 = -2 -> 3x - 2.'
  },
  {
    id: 'diag_m_ss1_4',
    track: 'maths',
    band: 'ss1',
    skillCardId: 'math_l3_algebra',
    prompt: 'Solve for x: 4x - 7 = 2x + 9',
    options: ['x = 1', 'x = 8', 'x = 4', 'x = 16'],
    correctAnswer: 1,
    plainTip: 'Subtract 2x from both sides -> 2x - 7 = 9. Add 7 -> 2x = 16 -> x = 8.'
  },
  {
    id: 'diag_m_ss1_5',
    track: 'maths',
    band: 'ss1',
    skillCardId: 'math_l3_algebra',
    prompt: 'Make r the subject of A = 2r + k:',
    options: ['r = (A - k) / 2', 'r = A - k - 2', 'r = (A + k) / 2', 'r = 2(A - k)'],
    correctAnswer: 0,
    plainTip: 'Subtract k from both sides (A - k = 2r), then divide both sides by 2.'
  }
];

export function getDiagnosticQuestionsForSelection(
  band: FoundationBand,
  selectedTrack: FoundationTrackSelection
): FoundationDiagnosticQuestion[] {
  const direct = FOUNDATION_DIAGNOSTIC_QUESTIONS.filter((q) => q.band === band);
  const byBand =
    direct.length > 0
      ? direct
      : FOUNDATION_DIAGNOSTIC_QUESTIONS.filter((q) => q.band === (band === 'upper_primary' ? 'primary' : 'jss'));
  if (selectedTrack === 'both') {
    const readQs = byBand.filter((q) => q.track === 'reading').slice(0, 3);
    const mathQs = byBand.filter((q) => q.track === 'maths').slice(0, 3);
    return [...readQs, ...mathQs];
  }
  return byBand.filter((q) => q.track === selectedTrack);
}

export function computeFoundationLevelFromScore(score: number, total: number): FoundationLevel {
  if (total <= 0) return 'Level 1';
  const pct = (score / total) * 100;
  if (pct >= 80) return 'Level 3';
  if (pct >= 45) return 'Level 2';
  return 'Level 1';
}

export function generateFoundationMilestones(params: {
  selectedTrack: FoundationTrackSelection;
  readingLevel?: FoundationLevel;
  mathsLevel?: FoundationLevel;
  schoolClass?: string;
}): FoundationMilestone[] {
  const band = classLevelToFoundationBand(params.schoolClass);
  const readingFirst = params.selectedTrack === 'reading' || params.selectedTrack === 'both';
  const mathsFirst = params.selectedTrack === 'maths' || params.selectedTrack === 'both';
  const milestones: FoundationMilestone[] = [];

  if (readingFirst) {
    const rLevel = params.readingLevel || 'Level 1';
    if (rLevel === 'Level 1') {
      milestones.push(
        {
          id: 'ms_read_1',
          track: 'reading',
          title: 'Sound Out & Blend 2–3 Syllable Words',
          goal: 'Read everyday class words cleanly without skipping endings.',
          weekRange: 'Weeks 1–2',
          status: 'current_focus',
          skillCardId: 'read_l1_sounds'
        },
        {
          id: 'ms_read_2',
          track: 'reading',
          title: 'Pause at Full Stops & Read Smoothly',
          goal: 'Read a 5-line paragraph aloud at steady speed and explain its main point.',
          weekRange: 'Weeks 2–3',
          status: 'next_up',
          skillCardId: 'read_l1_sentences'
        },
        {
          id: 'ms_read_3',
          track: 'reading',
          title: 'Find Facts in Short Passages',
          goal: 'Point directly to "Who, What, and Why" answers in classwork passages.',
          weekRange: 'Weeks 3–4',
          status: 'next_up',
          skillCardId: 'read_l2_mainidea'
        }
      );
    } else if (rLevel === 'Level 2') {
      milestones.push(
        {
          id: 'ms_read_1',
          track: 'reading',
          title: 'Spot Main Ideas & Key Clues Fast',
          goal: 'Summarise what a short paragraph says in one clear sentence.',
          weekRange: 'Weeks 1–2',
          status: 'current_focus',
          skillCardId: 'read_l2_mainidea'
        },
        {
          id: 'ms_read_2',
          track: 'reading',
          title: 'Unlock New Words via Context Clues',
          goal: 'Use nearby sentence hints to understand tough textbook words.',
          weekRange: 'Weeks 2–3',
          status: 'next_up',
          skillCardId: 'read_l2_vocab'
        },
        {
          id: 'ms_read_3',
          track: 'reading',
          title: 'Write Full Answer + Reason Sentences',
          goal: 'Write clear 2-sentence answers that earn full marks in class tests.',
          weekRange: 'Weeks 3–4',
          status: 'next_up',
          skillCardId: 'read_l3_writing'
        }
      );
    } else {
      milestones.push(
        {
          id: 'ms_read_1',
          track: 'reading',
          title: 'Build Full Theory Answers & Summaries',
          goal: 'Connect clear paragraph structure directly to current school essays.',
          weekRange: 'Weeks 1–2',
          status: 'current_focus',
          skillCardId: 'read_l3_writing'
        },
        {
          id: 'ms_read_2',
          track: 'reading',
          title: 'Decode Advanced Subject Vocabulary',
          goal: 'Read complex science and humanities terms confidently in class.',
          weekRange: 'Weeks 3–4',
          status: 'next_up',
          skillCardId: 'read_l2_vocab'
        }
      );
    }
  }

  if (mathsFirst) {
    const mLevel = params.mathsLevel || 'Level 1';
    const hasCurrentFocusAlready = milestones.some((m) => m.status === 'current_focus');
    if (mLevel === 'Level 1') {
      milestones.push(
        {
          id: 'ms_math_1',
          track: 'maths',
          title: 'Place Value, Carrying & Borrowing Cleanly',
          goal: 'Line up H | T | U digits neatly and subtract with borrowing reliably.',
          weekRange: 'Weeks 1–2',
          status: hasCurrentFocusAlready ? 'next_up' : 'current_focus',
          skillCardId: 'math_l1_placevalue'
        },
        {
          id: 'ms_math_2',
          track: 'maths',
          title: 'Multiplication & Fair-Sharing Facts',
          goal: 'Solve everyday × and ÷ questions quickly using mirror fact pairs.',
          weekRange: 'Weeks 2–3',
          status: 'next_up',
          skillCardId: 'math_l1_multdiv'
        },
        {
          id: 'ms_math_3',
          track: 'maths',
          title: 'Turn Word Stories into Number Sentences',
          goal: 'Pick the right +, −, ×, or ÷ step on 2-line word problems.',
          weekRange: 'Weeks 3–4',
          status: 'next_up',
          skillCardId: 'math_l2_wordproblems'
        }
      );
    } else if (mLevel === 'Level 2') {
      milestones.push(
        {
          id: 'ms_math_1',
          track: 'maths',
          title: 'Add Fractions & Match % Equivalents',
          goal: 'Match denominators before adding and convert 1/4, 1/2, 3/4 cleanly.',
          weekRange: 'Weeks 1–2',
          status: hasCurrentFocusAlready ? 'next_up' : 'current_focus',
          skillCardId: 'math_l2_fractions'
        },
        {
          id: 'ms_math_2',
          track: 'maths',
          title: 'Solve Multi-Step Word Problems',
          goal: 'Break 3-line money and ratio questions into simple ordered steps.',
          weekRange: 'Weeks 2–3',
          status: 'next_up',
          skillCardId: 'math_l2_wordproblems'
        },
        {
          id: 'ms_math_3',
          track: 'maths',
          title: band === 'primary' ? 'Step Up to Simple Letter Equations' : 'Balance Simple Equations (x)',
          goal: 'Solve one-step and two-step equations like 2x + 5 = 17 confidently.',
          weekRange: 'Weeks 3–4',
          status: 'next_up',
          skillCardId: 'math_l3_algebra'
        }
      );
    } else {
      milestones.push(
        {
          id: 'ms_math_1',
          track: 'maths',
          title: 'Signed Numbers & Foundational Algebra',
          goal: 'Master negative numbers, brackets, and solving equations on both sides.',
          weekRange: 'Weeks 1–2',
          status: hasCurrentFocusAlready ? 'next_up' : 'current_focus',
          skillCardId: 'math_l3_algebra'
        },
        {
          id: 'ms_math_2',
          track: 'maths',
          title: 'Connect Basics to Current Class Topics',
          goal: 'Apply clean algebra and fraction fluency straight to weekly school tests.',
          weekRange: 'Weeks 3–4',
          status: 'next_up',
          skillCardId: 'math_l2_fractions'
        }
      );
    }
  }

  return milestones;
}

export interface FoundationPilotQuote {
  duration: FoundationPilotDuration;
  label: string;
  subtitle: string;
  sessionsCount: number;
  durationMinPerSession: number;
  tuitionNaira: number;
  transportNaira: number;
  totalNaira: number;
  accessFeeNaira: 0; // Explicitly zero — never ₦7,000 termly access fee
}

export function calculateFoundationPilotQuote(params: {
  duration: FoundationPilotDuration;
  mode: 'online' | 'offline';
  zoneTier: ZoneTier;
  schoolClass: string;
}): FoundationPilotQuote {
  const isOnline = params.mode === 'online';
  const rateMode = isOnline ? 'ONLINE_1ON1' : 'OFFLINE_1ON1';

  if (params.duration === '30_min') {
    const split = calculateDynamicBookingSplit({
      zoneTier: params.zoneTier,
      gradeCategory: params.schoolClass,
      mode: rateMode,
      durationMin: 30,
      distanceKm: isOnline ? 0 : 1.0,
      isOnline
    });
    // Fallback proportional scaling when Standard Urban only defines 60-min card
    const hourlySplit = calculateDynamicBookingSplit({
      zoneTier: params.zoneTier,
      gradeCategory: params.schoolClass,
      mode: rateMode,
      durationMin: 60,
      distanceKm: isOnline ? 0 : 1.0,
      isOnline
    });
    const tuition =
      split.rateCardId !== 'custom_rate'
        ? split.tuitionGrossNaira
        : Math.round(hourlySplit.tuitionGrossNaira * 0.55);

    return {
      duration: '30_min',
      label: '30-min Quick Boost',
      subtitle: '1 focused session on one stuck rule',
      sessionsCount: 1,
      durationMinPerSession: 30,
      tuitionNaira: tuition,
      transportNaira: split.transportFeeNaira,
      totalNaira: tuition + split.transportFeeNaira,
      accessFeeNaira: 0
    };
  }

  const hourly = calculateDynamicBookingSplit({
    zoneTier: params.zoneTier,
    gradeCategory: params.schoolClass,
    mode: rateMode,
    durationMin: 60,
    distanceKm: isOnline ? 0 : 1.0,
    isOnline
  });

  if (params.duration === '1_wk') {
    // 1-week catch-up pack = 3 guided 1-hr sessions
    const sessionsCount = 3;
    const tuition = hourly.tuitionGrossNaira * sessionsCount;
    const transport = hourly.transportFeeNaira * sessionsCount;
    return {
      duration: '1_wk',
      label: '1-wk Catch-Up Pack',
      subtitle: '3 guided 1-hr sessions this week',
      sessionsCount,
      durationMinPerSession: 60,
      tuitionNaira: tuition,
      transportNaira: transport,
      totalNaira: tuition + transport,
      accessFeeNaira: 0
    };
  }

  return {
    duration: '1_hr',
    label: '1-hr Guided Reset',
    subtitle: 'Full 3-step session + classwork link',
    sessionsCount: 1,
    durationMinPerSession: 60,
    tuitionNaira: hourly.tuitionGrossNaira,
    transportNaira: hourly.transportFeeNaira,
    totalNaira: hourly.tuitionGrossNaira + hourly.transportFeeNaira,
    accessFeeNaira: 0
  };
}
