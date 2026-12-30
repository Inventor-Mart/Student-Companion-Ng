import type { FoundationCurriculumLesson } from './foundationCurriculum';

export const FOUNDATION_UPPER_PRIMARY_LESSONS: FoundationCurriculumLesson[] = [
  // =========================================================================
  // UPPER PRIMARY (P4–6) READING & LITERACY (WEEKS 1–6)
  // =========================================================================
  {
    id: 'upri_read_w1',
    band: 'upper_primary',
    track: 'reading',
    week: 1,
    level: 'Level 1',
    originClass: 'Primary 4',
    estimatedMinutes: 40,
    title: 'Multi-Syllable Words & Smooth Reading Aloud',
    objective: 'Break 3–4 syllable school words into clear beats and read short paragraphs smoothly without skipping endings.',
    classworkLink: 'Helps Primary 4–6 pupils read Basic Science, Social Studies, and Quantitative/Verbal instructions confidently.',
    prerequisite: 'Blending simple blends and sight words (Primary 3)',
    lessonNote: {
      summary:
        'In Primary 4–6, sentences get longer and textbook words grow to three or four beats. Slicing long words by vowel beats stops pupils from guessing or skipping word endings.',
      coreRules: [
        'Count every vowel sound (not just vowel letters) to hear how many beats a word has.',
        'Spot common prefixes at the front (un-, re-, dis-) and endings at the back (-ing, -ful, -ly, -tion).',
        'Split between two middle consonants (e.g., bas-ket, mar-ket, pic-ture).',
        'Read each beat clearly once, then join them smoothly at speaking speed.'
      ],
      workedExamples: [
        {
          title: 'Slicing a Classroom Word',
          problem: 'Read the word: "celebration".',
          steps: [
            'Spot the familiar ending "-tion" (sounds like "shun").',
            'Break the front beats: cel · e · bra.',
            'Join smoothly: cel-e-bra-tion (4 beats).'
          ],
          answer: 'cel-e-bra-tion (4 syllables)'
        },
        {
          title: 'Keeping Word Endings Clear',
          problem: 'Read aloud carefully: "carefully" and "playground".',
          steps: [
            'Spot root + ending in "care-ful-ly" (3 beats).',
            'Spot two joined words in "play-ground" (2 beats).'
          ],
          answer: 'care-ful-ly · play-ground'
        }
      ],
      commonMistake: {
        wrong: 'Dropping the last syllable or reading "comfortable" as "comfort".',
        right: 'Sweep your finger all the way to the final letter before moving to the next word.',
        why: 'Missing endings like -ed, -s, or -tion changes tense and meaning in Primary 4–6 exams.'
      },
      listenScript:
        'Big words are just small beats joined together! Look for easy beginnings like un or re, and easy endings like ing, ful, or tion. Tap each beat once, then slide them smoothly together from start to finish.'
    },
    coachGuide: {
      materialsNeeded: ['Upper Primary reading passage', 'Pencil for syllable slash marks'],
      timedSteps: [
        { phase: 'Beat-Clap Warm-Up', minutes: 5, script: 'Clap out familiar words: banana (3), classroom (2), Lagos (2), teacher (2), Nigeria (4).' },
        { phase: 'Slice & Blend Model', minutes: 10, script: 'Demonstrate splitting "celebration" and "market" with vertical slashes.' },
        { phase: 'Guided Reading', minutes: 12, script: 'Pupil marks slashes on 6 textbook words, then reads a 4-sentence paragraph aloud keeping endings clear.' },
        { phase: 'Second Fluency Read', minutes: 7, script: 'Re-read the same paragraph smoother and faster with steady breathing.' },
        { phase: 'Exit Check', minutes: 6, script: 'Complete the 4-question Exit Quiz and celebrate clean reading!' }
      ],
      stuckRescueTip: 'Cover the ending with a thumb so the pupil reads the first chunk calmly, then uncover the ending and join.',
      extensionChallenge: 'Have the pupil hunt for 3 four-syllable words inside a Science or Civic Education textbook.'
    },
    practiceDrills: [
      {
        id: 'upri_r1_p1',
        question: 'How many syllables are in "celebration"?',
        options: ['2', '3', '4', '5'],
        answerIndex: 2,
        hint: 'Clap: cel · e · bra · tion.',
        explanation: '"Celebration" has 4 clear vowel beats.'
      },
      {
        id: 'upri_r1_p2',
        question: 'Which ending sounds like "shun"?',
        options: ['-ful', '-tion', '-ing', '-ly'],
        answerIndex: 1,
        hint: 'Think of na-tion and sta-tion.',
        explanation: '"-tion" always sounds like "shun".'
      },
      {
        id: 'upri_r1_p3',
        question: 'Where do you split the word "market"?',
        options: ['m-arket', 'mar-ket', 'mark-et', 'marke-t'],
        answerIndex: 1,
        hint: 'Split between the two middle consonants (r and k).',
        explanation: 'Splitting between "r" and "k" gives mar-ket.'
      },
      {
        id: 'upri_r1_p4',
        question: 'Which word is made from two smaller words joined together?',
        options: ['happy', 'playground', 'yellow', 'pencil'],
        answerIndex: 1,
        hint: 'Look for two real words side by side.',
        explanation: '"Play" + "ground" = playground.'
      }
    ],
    exitQuiz: [
      {
        id: 'upri_r1_q1',
        question: 'How many beats are in "wonderful"?',
        options: ['2', '3', '4', '1'],
        answerIndex: 1,
        explanation: 'Won-der-ful has 3 syllables.'
      },
      {
        id: 'upri_r1_q2',
        question: 'In "rebuild", what does the prefix "re-" mean?',
        options: ['Stop', 'Again', 'Never', 'Small'],
        answerIndex: 1,
        explanation: '"Re-" means to do again (build again).'
      },
      {
        id: 'upri_r1_q3',
        question: 'Why should you keep reading all the way to the ending of every word?',
        options: [
          'Endings change meaning and tense',
          'Only first letters matter',
          'To skip full stops',
          'To whisper softly'
        ],
        answerIndex: 0,
        explanation: 'Endings like -ed, -s, or -ful carry vital meaning.'
      },
      {
        id: 'upri_r1_q4',
        question: 'Which split matches "picture"?',
        options: ['pi-cture', 'pic-ture', 'pictu-re', 'p-icture'],
        answerIndex: 1,
        explanation: 'Split between "c" and "t": pic-ture.'
      }
    ],
    parentTip: {
      title: 'Kitchen Pack Beat Game',
      activity: 'Pick 3 food packets or tins at home (e.g., biscuit, vegetable, tomato). Take turns clapping the syllable beats in each big word!',
      praisePrompt: 'You read every single beat smoothly—even the endings were crystal clear!'
    }
  },
  {
    id: 'upri_read_w2',
    band: 'upper_primary',
    track: 'reading',
    week: 2,
    level: 'Level 1',
    originClass: 'Primary 4',
    estimatedMinutes: 40,
    title: 'Sentences, Paragraphs & Punctuation Meaning',
    objective: 'Obey full stops, commas, question marks, and speech marks so multi-sentence stories make instant sense.',
    classworkLink: 'Builds strong reading voice and prepares pupils for Primary 4–6 comprehension exercises.',
    prerequisite: 'Week 1: Multi-Syllable Words',
    lessonNote: {
      summary:
        'Punctuation marks tell your voice how to read! A comma asks for a tiny breath, a full stop ends a complete thought, a question mark lifts your voice, and speech marks show someone talking.',
      coreRules: [
        'Start every sentence with a capital letter and end with . , ? or !.',
        'Pause briefly at every comma (,)—especially in lists.',
        'Pause fully and drop your voice at every full stop (.).',
        'Words inside quotation marks (" ") are the exact words spoken by a character.'
      ],
      workedExamples: [
        {
          title: 'Reading a List Clearly',
          problem: 'Read: "Zainab packed rice, beans, plantain, and water."',
          steps: [
            'Take a tiny pause at each comma.',
            'Drop your voice calmly at the full stop after "water".'
          ],
          answer: 'Each item in the list sounds clear and separate.'
        },
        {
          title: 'Spotting Who Spoke',
          problem: 'Sentence: "Please pass the ruler," asked Chike.',
          steps: [
            'Exact spoken words are inside " ": Please pass the ruler.',
            'Speaker outside the marks: asked Chike.'
          ],
          answer: 'Speaker: Chike · Spoken words: "Please pass the ruler,"'
        }
      ],
      commonMistake: {
        wrong: 'Racing past full stops without stopping to breathe.',
        right: 'Count "one calm beat" silently at each full stop before starting the next sentence.',
        why: 'When two sentences crash together, comprehension answers get mixed up.'
      },
      listenScript:
        'Punctuation marks are your reading traffic lights. Comma means take a small breath. Full stop means pause calmly. Question mark means lift your voice. Speech marks show the exact words someone said out loud.'
    },
    coachGuide: {
      materialsNeeded: ['Short dialogue paragraph', 'Highlighter'],
      timedSteps: [
        { phase: 'Traffic Light Review', minutes: 5, script: 'Assign green = read smoothly, yellow = comma pause, red = full stop rest.' },
        { phase: 'Speech Mark Hunt', minutes: 10, script: 'Highlight exact spoken words inside " " and read them in the character’s voice.' },
        { phase: 'Fix Missing Marks', minutes: 12, script: 'Give 3 unpunctuated sentences; pupil adds capitals, commas, and full stops or question marks.' },
        { phase: 'Expressive Read-Aloud', minutes: 7, script: 'Read a 5-line story aloud twice with clear pauses.' },
        { phase: 'Exit Check', minutes: 6, script: 'Run the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Ask the pupil to tap the table softly once for a comma and twice for a full stop.',
      extensionChallenge: 'Write 2 original lines of dialogue using speech marks correctly.'
    },
    practiceDrills: [
      {
        id: 'upri_r2_p1',
        question: 'Which punctuation mark ends the question "Where is your science notebook"?',
        options: ['Full stop (.)', 'Comma (,)', 'Question mark (?)', 'Exclamation mark (!)'],
        answerIndex: 2,
        hint: 'It is asking for an answer.',
        explanation: 'Direct questions end with a question mark (?).'
      },
      {
        id: 'upri_r2_p2',
        question: 'Which sentence uses commas correctly in a list?',
        options: [
          'Tolu bought pens pencils, and erasers.',
          'Tolu bought pens, pencils, and erasers.',
          'Tolu, bought pens pencils and erasers.',
          'Tolu bought, pens pencils and erasers.'
        ],
        answerIndex: 1,
        hint: 'Put commas between listed items.',
        explanation: 'Pens, pencils, and erasers are cleanly separated.'
      },
      {
        id: 'upri_r2_p3',
        question: 'What do quotation marks (" ") tell a reader?',
        options: [
          'A word is spelt wrong',
          'Exact words spoken by someone',
          'Time to whisper',
          'A number is coming'
        ],
        answerIndex: 1,
        hint: 'Look at dialogue in stories.',
        explanation: 'Speech marks wrap exact spoken words.'
      },
      {
        id: 'upri_r2_p4',
        question: 'How long should you pause at a comma compared to a full stop?',
        options: ['Much longer', 'Shorter (a tiny breath)', 'Skip commas', 'Stop for 10 seconds'],
        answerIndex: 1,
        hint: 'Comma is a quick pause inside the same sentence.',
        explanation: 'A comma is shorter than a full stop pause.'
      }
    ],
    exitQuiz: [
      {
        id: 'upri_r2_q1',
        question: 'Which mark shows strong excitement like "We won the match"?',
        options: ['Full stop (.)', 'Exclamation mark (!)', 'Comma (,)', 'Question mark (?)'],
        answerIndex: 1,
        explanation: 'Exclamation marks show excitement or surprise.'
      },
      {
        id: 'upri_r2_q2',
        question: 'Every new sentence right after a full stop starts with a:',
        options: ['Comma', 'Capital letter', 'Number', 'Speech mark'],
        answerIndex: 1,
        explanation: 'Always begin a fresh sentence with a capital letter.'
      },
      {
        id: 'upri_r2_q3',
        question: 'In "Hurry up, the bus is here!" shouted Ada, who spoke?',
        options: ['The bus', 'Ada', 'Nobody', 'A driver'],
        answerIndex: 1,
        explanation: 'The tag "shouted Ada" names the speaker.'
      },
      {
        id: 'upri_r2_q4',
        question: 'Which sentence is complete and punctuated cleanly?',
        options: [
          'my dog ran fast',
          'My dog ran fast.',
          'Ran fast.',
          'My dog.'
        ],
        answerIndex: 1,
        explanation: 'It has a capital letter, subject, action, and full stop.'
      }
    ],
    parentTip: {
      title: 'Fun Story-Voice Read',
      activity: 'Read a short bedtime or evening story together and take turns reading dialogue lines in expressive voices whenever you see speech marks (" ").',
      praisePrompt: 'Your pauses and expression made the whole story come alive!'
    }
  },
  {
    id: 'upri_read_w3',
    band: 'upper_primary',
    track: 'reading',
    week: 3,
    level: 'Level 2',
    originClass: 'Primary 5',
    estimatedMinutes: 45,
    title: 'Main Ideas & Key Details in Short Passages',
    objective: 'Pick out the single main point of a paragraph and list 2–3 supporting facts that explain it.',
    classworkLink: 'Prepares pupils directly for Common Entrance and Primary 5–6 comprehension tests.',
    prerequisite: 'Week 2: Sentences & Punctuation Meaning',
    lessonNote: {
      summary:
        'A paragraph has one BIG idea (the umbrella) and smaller facts underneath it (details). Spotting the big idea helps pupils remember textbook lessons without cramming every single word.',
      coreRules: [
        'Check the FIRST and LAST sentence of a paragraph—the main idea often sits right there.',
        'Notice words that repeat across the paragraph; they point straight to the main point.',
        'Ask: "Does this sentence tell what the WHOLE paragraph is mostly about, or just one small example?"'
      ],
      workedExamples: [
        {
          title: 'Finding the Umbrella Idea',
          problem: 'Paragraph: "Washing hands keeps children healthy. Soap washes away germs before meals. Clean hands also stop tummy aches and colds from spreading in class."',
          steps: [
            'Sentence 1 states the big point: washing hands keeps children healthy.',
            'Sentences 2 and 3 give examples of HOW soap helps.'
          ],
          answer: 'Main idea: Washing hands helps keep children healthy.'
        },
        {
          title: 'Picking a Supporting Detail',
          problem: 'From the paragraph above, name ONE supporting detail.',
          steps: [
            'Look for a specific job soap does.'
          ],
          answer: 'Detail: Soap washes away germs before meals.'
        }
      ],
      commonMistake: {
        wrong: 'Choosing just one tiny example as the whole paragraph’s main idea.',
        right: 'Check whether your chosen sentence covers ALL the other sentences underneath it.',
        why: 'Comprehension exams love hiding a true small fact as a trick option.'
      },
      listenScript:
        'Think of an umbrella! The main idea is the big umbrella on top covering the whole paragraph. Supporting details are small facts and examples standing under it. Check the first sentence and watch for repeated words.'
    },
    coachGuide: {
      materialsNeeded: ['Short 4-sentence science paragraph', 'Umbrella sketch in notebook'],
      timedSteps: [
        { phase: 'Topic vs. Main Idea', minutes: 6, script: 'Compare "Clean Water" (topic) vs. "Drinking clean water protects our health" (main idea).' },
        { phase: 'Umbrella Drawing', minutes: 10, script: 'Fill in the handwashing example on an umbrella sketch together.' },
        { phase: 'Passage Practice', minutes: 13, script: 'Read a short paragraph on farming or recycling; pupil underlines main idea once and details twice.' },
        { phase: 'Oral One-Sentence Recap', minutes: 9, script: 'Cover the paragraph and ask pupil to state the main idea in 1 simple sentence.' },
        { phase: 'Exit Check', minutes: 7, script: 'Run the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Ask: "If you had to give this paragraph a short title, what would it be?" Titles point straight to main ideas.',
      extensionChallenge: 'Give a 4-sentence paragraph where the main idea is placed in the LAST sentence instead of the first.'
    },
    practiceDrills: [
      {
        id: 'upri_r3_p1',
        question: 'Which is a MAIN IDEA (not just a one-word topic)?',
        options: ['School bags', 'Mangoes', 'Reading every day helps children learn faster.', 'Blue pens'],
        answerIndex: 2,
        hint: 'Pick the complete point, not just a label.',
        explanation: 'A main idea states a full thought about the topic.'
      },
      {
        id: 'upri_r3_p2',
        question: '"Solar lamps help families read safely at night. They produce zero smoke and save money on batteries." Main idea?',
        options: [
          'Batteries cost money.',
          'Solar lamps offer clean, helpful lighting for night reading.',
          'Smoke smells bad.',
          'Night is dark.'
        ],
        answerIndex: 1,
        hint: 'Choose the sentence that covers safe reading, no smoke, and saving money.',
        explanation: 'This umbrella covers every detail listed.'
      },
      {
        id: 'upri_r3_p3',
        question: 'Which sentence is a supporting detail?',
        options: [
          'The whole story is about teamwork.',
          'They saved ₦500 each week to buy a football.',
          'Teamwork matters everywhere.',
          'Title: Working Together'
        ],
        answerIndex: 1,
        hint: 'Look for the specific number or example.',
        explanation: 'Saving ₦500 each week is a concrete supporting fact.'
      },
      {
        id: 'upri_r3_p4',
        question: 'Where should you look FIRST for a paragraph’s main idea?',
        options: ['Page number', 'First or last sentence', 'Inside brackets only', 'The middle comma'],
        answerIndex: 1,
        hint: 'Writers usually state their big point at the start or end.',
        explanation: 'Opening and closing lines most often carry the topic sentence.'
      }
    ],
    exitQuiz: [
      {
        id: 'upri_r3_q1',
        question: '"Trees keep our compound cool. Their branches give shade and birds build nests inside them." Main idea?',
        options: [
          'Birds like twigs.',
          'Trees make compounds cooler and shelter wildlife.',
          'Compounds have gates.',
          'Shade happens only at noon.'
        ],
        answerIndex: 1,
        explanation: 'It covers both cooling shade and bird shelter.'
      },
      {
        id: 'upri_r3_q2',
        question: 'Why do exams put a true small detail inside main-idea choices?',
        options: [
          'To test if you see the big picture instead of one tiny fact',
          'Because details have no meaning',
          'To shorten the test',
          'Because main ideas are fake'
        ],
        answerIndex: 0,
        explanation: 'Careful readers check that the option covers the whole paragraph.'
      },
      {
        id: 'upri_r3_q3',
        question: 'Repeated words inside a paragraph usually point to:',
        options: ['Spelling errors', 'The main topic', 'Missing punctuation', 'Dialogue'],
        answerIndex: 1,
        explanation: 'Authors repeat key nouns around the main idea.'
      },
      {
        id: 'upri_r3_q4',
        question: 'Good supporting details help by:',
        options: ['Proving and explaining the main idea', 'Hiding the topic', 'Making guesses', 'Replacing titles'],
        answerIndex: 0,
        explanation: 'Details give evidence and examples for the big point.'
      }
    ],
    parentTip: {
      title: 'One-Line School Day Recap',
      activity: 'After school, ask: "Give me the umbrella main idea of what you learned in Science today in one sentence, then two small details!"',
      praisePrompt: 'You found the big point cleanly without getting lost in tiny facts!'
    }
  },
  {
    id: 'upri_read_w4',
    band: 'upper_primary',
    track: 'reading',
    week: 4,
    level: 'Level 2',
    originClass: 'Primary 5',
    estimatedMinutes: 45,
    title: 'Story Clues, Character Feelings & Simple Inference',
    objective: 'Read action clues in a story to infer how a character feels or what is about to happen next.',
    classworkLink: 'Unlocks tricky "Why do you think..." questions in Primary 5–6 and Common Entrance exams.',
    prerequisite: 'Week 3: Main Ideas & Key Details',
    lessonNote: {
      summary:
        'Good writers show feelings with actions instead of naming them directly. Putting together a Story Clue + What You Know = a smart Inference.',
      coreRules: [
        'Use the formula: Story Clue + Everyday Sense = Smart Inference.',
        'Watch action verbs and faces (grinned, trembled, sighed, stomped, hid).',
        'Always point to the exact clue word inside the story—never invent wild guesses.'
      ],
      workedExamples: [
        {
          title: 'Guessing a Character’s Feeling',
          problem: 'Sentence: "Emeka jumped up clapping and ran straight to show his mum his maths test." How does Emeka feel?',
          steps: [
            'Clues: jumped up, clapping, ran to show mum.',
            'Real life: kids do this when proud and excited about a great score.'
          ],
          answer: 'He feels happy and proud (likely scored high!).'
        },
        {
          title: 'Guessing the Weather Clue',
          problem: 'Sentence: "Dark clouds gathered quickly and everyone hurried to pack clothes off the washing line."',
          steps: [
            'Clues: dark clouds, hurrying to remove dry clothes.',
            'Real life: people do this right before rain.'
          ],
          answer: 'Rain is about to fall.'
        }
      ],
      commonMistake: {
        wrong: 'Making up events that have zero clue in the story.',
        right: 'Touch the exact clue phrase that backs up your answer.',
        why: 'Every fair inference has proof hiding inside the text.'
      },
      listenScript:
        'Be a story detective! When a character grins and jumps, the author shows happiness without saying the word happy. Remember: Story Clue plus What You Already Know equals a Smart Inference.'
    },
    coachGuide: {
      materialsNeeded: ['Short narrative extract', '2-column sheet: Clue | Smart Guess'],
      timedSteps: [
        { phase: 'Act-It-Out Warm-Up', minutes: 6, script: 'Pretend to yawn and stretch; ask pupil how they know you are tired without you speaking.' },
        { phase: 'Formula Lesson', minutes: 9, script: 'Walk through Emeka’s maths test and dark clouds examples.' },
        { phase: 'Clue Detective Table', minutes: 14, script: 'Complete 3 two-column rows from short Nigerian story sentences.' },
        { phase: 'True Clue vs. Wild Guess', minutes: 9, script: 'Compare one solid guess with one wild guess and reject the unsupported one.' },
        { phase: 'Exit Check', minutes: 7, script: 'Complete the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Ask: "Which two action words made you think that?" Pointing grounds answers immediately.',
      extensionChallenge: 'Write 2 sentences showing someone is hungry WITHOUT using the word "hungry".'
    },
    practiceDrills: [
      {
        id: 'upri_r4_p1',
        question: '"Kemi yawned three times and rested her head on her arm." What can you infer?',
        options: ['She is very sleepy.', 'She wants to run.', 'She is angry.', 'She lost her shoes.'],
        answerIndex: 0,
        hint: 'Yawning and resting your head show low energy.',
        explanation: 'Both clues clearly point to feeling sleepy.'
      },
      {
        id: 'upri_r4_p2',
        question: 'Which formula helps you make smart inferences?',
        options: [
          'Story clue + Everyday sense',
          'Skipping words + Guessing',
          'Picking the longest option',
          'Reading backwards'
        ],
        answerIndex: 0,
        hint: 'Good detectives use proof plus logic.',
        explanation: 'Clues from text combined with common sense yield accurate guesses.'
      },
      {
        id: 'upri_r4_p3',
        question: '"The kitchen smelled of sweet plantain and everyone hurried to the table." Most likely:',
        options: ['Supper is ready.', 'It is time for bed.', 'Everyone is leaving school.', 'The stove is broken.'],
        answerIndex: 0,
        hint: 'Smelling cooked food and running to the table signals mealtime.',
        explanation: 'The food smell and gathering clearly indicate dinner is ready.'
      },
      {
        id: 'upri_r4_p4',
        question: 'Which sentence is a DIRECT fact (no guessing needed)?',
        options: [
          'Ife probably likes green.',
          'Ife owns three storybooks.',
          'Ife must be very shy.',
          'Ife might become a pilot.'
        ],
        answerIndex: 1,
        hint: 'Look for what can be counted directly.',
        explanation: 'Three storybooks is directly stated.'
      }
    ],
    exitQuiz: [
      {
        id: 'upri_r4_q1',
        question: '"Tari held her umbrella tightly as wind blew dry leaves across the yard." You can infer:',
        options: ['The day is windy and rain may come.', 'It is completely calm.', 'She is inside a library.', 'She forgot her umbrella.'],
        answerIndex: 0,
        explanation: 'Blowing leaves and holding an umbrella point to wind/upcoming rain.'
      },
      {
        id: 'upri_r4_q2',
        question: 'Why must you point to a clue word when inferring?',
        options: [
          'To prove your answer comes from the story',
          'To change the author’s name',
          'To skip punctuation',
          'Just to copy more words'
        ],
        answerIndex: 0,
        explanation: 'Clues separate smart answers from wild guesses.'
      },
      {
        id: 'upri_r4_q3',
        question: '"After losing his new pencil, Sani looked down quietly and shuffled slowly back." Sani feels:',
        options: ['Excited', 'Sad / upset', 'Proud', 'Sleepy'],
        answerIndex: 1,
        explanation: 'Looking down and shuffling slowly signal sadness.'
      },
      {
        id: 'upri_r4_q4',
        question: 'Which guess goes TOO FAR after reading "Ada wore a thick sweater"?',
        options: [
          'It might be cool or chilly.',
          'She owns a sweater.',
          'She is travelling to Mars tomorrow.',
          'She wanted extra warmth.'
        ],
        answerIndex: 2,
        explanation: 'Travelling to Mars has zero clue in the sentence.'
      }
    ],
    parentTip: {
      title: 'Pause & Guess Together',
      activity: 'Pause a cartoon or short story halfway and ask: "How does that character feel right now—and what clue showed you?"',
      praisePrompt: 'Smart detective thinking—you pointed right at the clue!'
    }
  },
  {
    id: 'upri_read_w5',
    band: 'upper_primary',
    track: 'reading',
    week: 5,
    level: 'Level 3',
    originClass: 'Primary 5',
    estimatedMinutes: 45,
    title: 'Context Clues, Prefixes & Everyday Vocabulary',
    objective: 'Figure out unfamiliar words using nearby sentence hints plus simple prefixes like un-, re-, dis-, and pre-.',
    classworkLink: 'Builds independent reading confidence during Primary 5–6 and Common Entrance tests.',
    prerequisite: 'Week 4: Story Clues & Simple Inference',
    lessonNote: {
      summary:
        'When a new word appears without a dictionary nearby, read the sentence around it like a clue box. Little front parts like un- (not) and re- (again) also unlock meanings quickly.',
      coreRules: [
        'Check words BEFORE and AFTER the new word for meaning clues.',
        'Watch contrast words ("but", "unlike", "instead") that point to the opposite meaning.',
        'Remember 4 handy prefixes: un- (not), re- (again), dis- (opposite/not), pre- (before).',
        'Plug your guessed word back into the sentence to test if it sounds right!'
      ],
      workedExamples: [
        {
          title: 'Using a Sentence Clue',
          problem: '"The bucket was *parched*—totally dry inside with zero water left." What does "parched" mean?',
          steps: [
            'Nearby hint: "totally dry inside with zero water".',
            'Swap in "dry": "The bucket was totally dry" — fits cleanly!'
          ],
          answer: 'Parched = very dry.'
        },
        {
          title: 'Using a Prefix',
          problem: 'Unlock "unsafe" and "dislike".',
          steps: [
            'un- + safe = NOT safe.',
            'dis- + like = NOT like.'
          ],
          answer: 'Prefix flips the meaning to its opposite.'
        }
      ],
      commonMistake: {
        wrong: 'Staring only at the unknown word and giving up.',
        right: 'Read the whole sentence twice and hunt for friendly clue words nearby.',
        why: 'Sentence clues often give the meaning directly in plain words.'
      },
      listenScript:
        'Never freeze on a new word! Read the sentence around it for hints, check the front part like un meaning not or re meaning again, and test your guess right back inside the sentence.'
    },
    coachGuide: {
      materialsNeeded: ['4 prefix cards (un-, re-, dis-, pre-)', 'Highlighter'],
      timedSteps: [
        { phase: 'Prefix Flip Warm-Up', minutes: 7, script: 'Say happy, pack, do, heat—have pupil snap on un-, re-, or pre- and state the new meaning.' },
        { phase: 'Clue Box Lesson', minutes: 10, script: 'Highlight the hint words beside "parched" and one contrast example.' },
        { phase: 'Fill-the-Blank Swap', minutes: 13, script: 'Read 4 sentences with one tricky word and pick the everyday synonym that fits smoothly.' },
        { phase: 'Build-a-Sentence', minutes: 8, script: 'Pupil writes one sentence using a new word plus a helpful clue inside it.' },
        { phase: 'Exit Check', minutes: 7, script: 'Run the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Cover the tricky word with one finger and ask: "What simple word would make sense in that blank?"',
      extensionChallenge: 'Create 3 clue-rich sentences for a sibling to guess the meaning of a bold word.'
    },
    practiceDrills: [
      {
        id: 'upri_r5_p1',
        question: '"The hungry puppy gobbled down the food in ten seconds." "Gobbled" means:',
        options: ['Threw away', 'Ate very quickly', 'Slept on', 'Ignored'],
        answerIndex: 1,
        hint: 'Eating in only ten seconds means fast!',
        explanation: 'The speed clue proves "gobbled" means ate quickly.'
      },
      {
        id: 'upri_r5_p2',
        question: 'What does "unhappy" mean?',
        options: ['Very happy', 'Not happy', 'Happy again', 'Before happy'],
        answerIndex: 1,
        hint: 'Prefix "un-" means not.',
        explanation: 'un- + happy = not happy.'
      },
      {
        id: 'upri_r5_p3',
        question: 'Which word means "to watch before others see it"?',
        options: ['Review', 'Preview', 'Unlike', 'Dislike'],
        answerIndex: 1,
        hint: '"Pre-" means before.',
        explanation: 'pre- + view = preview.'
      },
      {
        id: 'upri_r5_p4',
        question: '"Unlike his noisy cousin, Bola was very *tranquil* during reading hour." "Tranquil" means:',
        options: ['Loud', 'Calm and quiet', 'Angry', 'Fast'],
        answerIndex: 1,
        hint: '"Unlike noisy" signals the opposite.',
        explanation: 'Opposite of noisy is calm and quiet.'
      }
    ],
    exitQuiz: [
      {
        id: 'upri_r5_q1',
        question: 'To "repaint" a classroom wall means to:',
        options: ['Wash off paint', 'Paint it again', 'Break the wall', 'Leave it bare'],
        answerIndex: 1,
        explanation: '"Re-" means again.'
      },
      {
        id: 'upri_r5_q2',
        question: '"We must *protect* young seedlings from stray goats." "Protect" means:',
        options: ['Keep safe', 'Step on', 'Forget', 'Throw away'],
        answerIndex: 0,
        explanation: 'Keeping young plants from harm means keeping them safe.'
      },
      {
        id: 'upri_r5_q3',
        question: 'After guessing a new word’s meaning, the best final check is to:',
        options: [
          'Put your guess into the sentence and see if it makes sense',
          'Spell it backwards',
          'Erase the sentence',
          'Skip the passage'
        ],
        answerIndex: 0,
        explanation: 'Plug-in checking confirms meaning matches grammar.'
      },
      {
        id: 'upri_r5_q4',
        question: 'Which word contains a prefix meaning "not / opposite"?',
        options: ['Rewrite', 'Disagree', 'Preview', 'Restart'],
        answerIndex: 1,
        explanation: '"Dis-" reverses the meaning of agree.'
      }
    ],
    parentTip: {
      title: 'Guess-the-Word at Dinner',
      activity: 'Pick one fun new word from TV, a book, or a sign. Let your child guess its meaning from the sentence before looking it up together!',
      praisePrompt: 'You unlocked that word all by yourself using sentence clues!'
    }
  },
  {
    id: 'upri_read_w6',
    band: 'upper_primary',
    track: 'reading',
    week: 6,
    level: 'Level 3',
    originClass: 'Primary 6',
    estimatedMinutes: 45,
    title: 'Clear Written Answers & Short Summaries',
    objective: 'Answer comprehension questions in neat, full sentences and retell a short paragraph in 1–2 own-words sentences.',
    classworkLink: 'Directly gets Primary 6 pupils ready for Common Entrance and JSS 1 written exams.',
    prerequisite: 'Week 5: Context Clues & Vocabulary',
    lessonNote: {
      summary:
        'Writing a short clear answer beats writing messy walls of text. Echo words from the question to form a full sentence, and drop extra examples when summarising.',
      coreRules: [
        'Turn the question into your starter (e.g., "Why did...? He ran because...").',
        'Check every sentence for a Capital letter at the start and a Full stop at the end.',
        'For a summary, keep ONLY the main point and group lists into one simple word (e.g., "mangoes, oranges" → "fruits").'
      ],
      workedExamples: [
        {
          title: 'Complete Answer vs. Tiny Fragment',
          problem: 'Question: "Where did the class plant their tree?" Fragment: "By the gate."',
          steps: [
            'Echo the question: "The class planted their tree..."',
            'Add the exact answer clearly.'
          ],
          answer: 'Strong answer: "The class planted their tree by the gate."'
        },
        {
          title: 'One-Line Summary',
          problem: '"Fatima bought sweet ripe mangoes, juicy oranges, and yellow bananas at the busy Saturday market."',
          steps: [
            'Drop extra adjectives ("sweet ripe", "juicy", "yellow", "busy").',
            'Group mangoes, oranges, bananas → "fruits".'
          ],
          answer: 'Summary: "Fatima bought fruits at the Saturday market."'
        }
      ],
      commonMistake: {
        wrong: 'Writing a 2-word fragment like "Because rain."',
        right: 'Write a neat full sentence answering clearly.',
        why: 'Common Entrance and JSS 1 teachers deduct marks for incomplete fragments.'
      },
      listenScript:
        'Great job reaching Week 6! Borrow words from the question to write a neat full sentence. Remember capital letters and full stops. For summaries, leave out extra describing words and keep only the main message.'
    },
    coachGuide: {
      materialsNeeded: ['Lined exercise book', 'Pencil and eraser'],
      timedSteps: [
        { phase: 'Starter Echo Drill', minutes: 7, script: 'Ask 3 short questions; pupil replies aloud with a full sentence starting cleanly.' },
        { phase: 'Shrink-the-Sentence', minutes: 10, script: 'Turn Fatima’s 15-word fruit sentence into 7 crisp words.' },
        { phase: 'Guided 2-Answer Write', minutes: 13, script: 'Pupil writes one full-sentence comprehension answer and one 1-sentence summary.' },
        { phase: 'Capital & Full Stop Check', minutes: 8, script: 'Pupil checks capitals, finger spaces, and full stops on their own work.' },
        { phase: 'Week 6 Graduation Quiz', minutes: 7, script: 'Complete Exit Quiz and celebrate completing all 6 weeks of Upper Primary Reading!' }
      ],
      stuckRescueTip: 'Let the pupil say the clean answer out loud first—their spoken sentence is usually clearer than copying from the text!',
      extensionChallenge: 'Summarise a 4-sentence story paragraph in under 12 words.'
    },
    practiceDrills: [
      {
        id: 'upri_r6_p1',
        question: 'Best full-sentence answer to "Why did the lights go out?"',
        options: [
          'Rain.',
          'The lights went out because heavy wind knocked down a pole.',
          'Because storm very loud.',
          'Yes, dark.'
        ],
        answerIndex: 1,
        hint: 'Echo "The lights went out because...".',
        explanation: 'Complete sentence with capital letter, clear reason, and full stop.'
      },
      {
        id: 'upri_r6_p2',
        question: 'Which single word groups "yam, rice, beans, and garri"?',
        options: ['Tools', 'Food / crops', 'Clothes', 'Toys'],
        answerIndex: 1,
        hint: 'Category words keep summaries short.',
        explanation: '"Food" replaces four words neatly.'
      },
      {
        id: 'upri_r6_p3',
        question: 'Which quick check should come right after writing a sentence?',
        options: [
          'Check capital letter, clear meaning, and full stop',
          'Erase half the words',
          'Add random commas',
          'Close the book without reading'
        ],
        answerIndex: 0,
        hint: 'Every complete sentence needs a start and end mark.',
        explanation: 'Self-checking prevents easy lost marks.'
      },
      {
        id: 'upri_r6_p4',
        question: 'In a short summary, you should LEAVE OUT:',
        options: ['The main person', 'The main action', 'Extra describing words and long lists', 'Full stops'],
        answerIndex: 2,
        hint: 'Keep only what matters most.',
        explanation: 'Leaving out extras keeps summaries punchy.'
      }
    ],
    exitQuiz: [
      {
        id: 'upri_r6_q1',
        question: 'Best starter for "How did Kemi fix her kite?"',
        options: ['Because...', 'Kemi fixed her kite by...', 'Very good...', 'Yes she...'],
        answerIndex: 1,
        explanation: 'Echoing the question guarantees a full sentence.'
      },
      {
        id: 'upri_r6_q2',
        question: 'Short summary of "Our school cleaned the field, painted the gates, and planted neat green flowers before visitors arrived."',
        options: [
          'Flowers are green.',
          'Our school tidied up the compound before visitors arrived.',
          'Gates were painted.',
          'Visitors like running.'
        ],
        answerIndex: 1,
        explanation: 'Covers all three chores in one clean sentence.'
      },
      {
        id: 'upri_r6_q3',
        question: 'What replaces "dogs, goats, cats, and cows" cleanly in a summary?',
        options: ['Animals', 'Books', 'Fruits', 'Cars'],
        answerIndex: 0,
        explanation: '"Animals" accurately covers the group.'
      },
      {
        id: 'upri_r6_q4',
        question: 'Writing answers in your own simple words shows:',
        options: ['You truly understood what you read', 'You forgot the story', 'You skipped reading', 'You guessed randomly'],
        answerIndex: 0,
        explanation: 'Own words prove real comprehension.'
      }
    ],
    parentTip: {
      title: 'Two-Sentence Book Summary',
      activity: 'After your child reads any short story, ask them to tell you the whole plot in just two clear sentences!',
      praisePrompt: 'You finished all 6 weeks of Upper Primary Reading—ready for Common Entrance and JSS 1!'
    }
  },

  // =========================================================================
  // UPPER PRIMARY (P4–6) BASIC MATHS (WEEKS 1–6)
  // =========================================================================
  {
    id: 'upri_math_w1',
    band: 'upper_primary',
    track: 'maths',
    week: 1,
    level: 'Level 1',
    originClass: 'Primary 4',
    estimatedMinutes: 45,
    title: 'Multiples, Factors, HCF & LCM',
    objective: 'Find multiples and factors confidently, then compute HCF and LCM to prepare for fractions.',
    classworkLink: 'Essential Primary 4–5 topic required directly for adding and subtracting fractions.',
    prerequisite: 'Multiplication tables 2 to 10 (Primary 3)',
    lessonNote: {
      summary:
        'Knowing the difference between Factors and Multiples unlocks fractions, simplifying, and Common Entrance number sums! Factors fit INSIDE a number evenly; Multiples GROW bigger by skip-counting.',
      coreRules: [
        'Factors of a number divide into it with zero remainder (Factors of 12: 1, 2, 3, 4, 6, 12).',
        'Multiples skip-count up (Multiples of 4: 4, 8, 12, 16, 20...).',
        'HCF = Highest Common Factor (biggest factor shared by two numbers).',
        'LCM = Lowest Common Multiple (smallest multiple shared by two numbers).'
      ],
      workedExamples: [
        {
          title: 'Finding LCM of 4 and 6',
          problem: 'Find the LCM (Lowest Common Multiple) of 4 and 6.',
          steps: [
            'Multiples of 4: 4, 8, 12, 16, 20, 24...',
            'Multiples of 6: 6, 12, 18, 24...',
            'Smallest number in BOTH lists: 12.'
          ],
          answer: 'LCM = 12'
        },
        {
          title: 'Finding HCF of 12 and 18',
          problem: 'Find the HCF (Highest Common Factor) of 12 and 18.',
          steps: [
            'Factors of 12: 1, 2, 3, 4, 6, 12.',
            'Factors of 18: 1, 2, 3, 6, 9, 18.',
            'Biggest number in BOTH lists: 6.'
          ],
          answer: 'HCF = 6'
        }
      ],
      commonMistake: {
        wrong: 'Mixing up HCF and LCM—saying the LCM of 4 and 6 is 2 (that’s the HCF!).',
        right: 'HCF is always ≤ the smaller number; LCM is always ≥ the bigger number.',
        why: 'One quick size check stops HCF/LCM mix-ups forever.'
      },
      listenScript:
        'Remember this easy trick! Factors are Few and fit inside a number evenly. Multiples Multiply up and grow bigger. HCF is the biggest shared factor. LCM is the smallest shared multiple—you will use LCM to add fractions next week!'
    },
    coachGuide: {
      materialsNeeded: ['Times table grid (1–12)', 'Squared notebook'],
      timedSteps: [
        { phase: 'Skip-Count Warm-Up', minutes: 6, script: 'Skip-count by 3s to 30 and 4s to 40, circling the first shared match (12).' },
        { phase: 'Factor Rainbows', minutes: 10, script: 'Pair factors of 12 as arcs: (1×12), (2×6), (3×4) so pupils never miss one.' },
        { phase: 'LCM Ladder Practice', minutes: 12, script: 'Find LCM of (3, 5), (4, 6), and (6, 8) listing multiples side by side.' },
        { phase: 'HCF Check', minutes: 10, script: 'Find HCF of (8, 12) and (10, 15) using the size-check rule.' },
        { phase: 'Exit Check', minutes: 7, script: 'Complete the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Write "HCF ≤ smaller | LCM ≥ bigger" boldly at the top of the page so the pupil checks size before answering.',
      extensionChallenge: 'Find the LCM of three numbers: 2, 3, and 4.'
    },
    practiceDrills: [
      {
        id: 'upri_m1_p1',
        question: 'Which number is a MULTIPLE of 5?',
        options: ['12', '25', '18', '7'],
        answerIndex: 1,
        hint: 'Skip-count by 5s: 5, 10, 15, 20, 25...',
        explanation: '25 = 5 × 5, so 25 is a multiple of 5.'
      },
      {
        id: 'upri_m1_p2',
        question: 'Which number is a FACTOR of 16?',
        options: ['12', '8', '24', '6'],
        answerIndex: 1,
        hint: 'A factor divides evenly with zero remainder.',
        explanation: '16 ÷ 8 = 2 cleanly.'
      },
      {
        id: 'upri_m1_p3',
        question: 'What is the LCM of 3 and 5?',
        options: ['1', '8', '15', '30'],
        answerIndex: 2,
        hint: '3, 6, 9, 12, 15 vs. 5, 10, 15.',
        explanation: '15 is the lowest shared multiple.'
      },
      {
        id: 'upri_m1_p4',
        question: 'What is the HCF of 8 and 12?',
        options: ['2', '4', '24', '8'],
        answerIndex: 1,
        hint: 'Shared factors of 8 and 12 are 1, 2, 4.',
        explanation: '4 is the highest common factor.'
      }
    ],
    exitQuiz: [
      {
        id: 'upri_m1_q1',
        question: 'Find the LCM of 4 and 8.',
        options: ['4', '8', '12', '32'],
        answerIndex: 1,
        explanation: 'Multiples of 4 include 8 itself—so LCM is 8!'
      },
      {
        id: 'upri_m1_q2',
        question: 'Find the HCF of 10 and 15.',
        options: ['30', '5', '2', '10'],
        answerIndex: 1,
        explanation: '5 divides both 10 and 15 cleanly.'
      },
      {
        id: 'upri_m1_q3',
        question: 'List all factors of 9.',
        options: ['1, 3, 9', '3, 6, 9', '1, 2, 3, 9', '9, 18, 27'],
        answerIndex: 0,
        explanation: 'Only 1, 3, and 9 divide evenly into 9.'
      },
      {
        id: 'upri_m1_q4',
        question: 'True or False: The LCM of two numbers is always at least as big as the larger number.',
        options: ['True', 'False', 'Only for odd numbers', 'Only for 1'],
        answerIndex: 0,
        explanation: 'Multiples grow upward from each number.'
      }
    ],
    parentTip: {
      title: 'Clap-Together Rhythm Game',
      activity: 'Count 1 to 12 aloud: you clap on every 2, your child claps on every 3. Notice you clap together on 6 and 12—that’s LCM in real life!',
      praisePrompt: 'You never mixed up factors and multiples once—ready for fractions next!'
    }
  },
  {
    id: 'upri_math_w2',
    band: 'upper_primary',
    track: 'maths',
    week: 2,
    level: 'Level 1',
    originClass: 'Primary 4',
    estimatedMinutes: 50,
    title: 'Fractions: Equivalent, Comparing, Adding & Subtracting',
    objective: 'Build equivalent fractions, simplify to lowest terms, and add or subtract like and unlike fractions using LCM.',
    classworkLink: 'Fixes the #1 Primary 4–6 maths gap before decimals, percentages, and JSS algebra.',
    prerequisite: 'Week 1: LCM and HCF',
    lessonNote: {
      summary:
        'A fraction shows equal parts of a whole. Top number = parts we have (numerator); bottom number = total equal parts (denominator). You can only add or subtract fractions when the bottoms match!',
      coreRules: [
        'Equivalent fractions: multiply or divide BOTH top and bottom by the same number (1/2 = 2/4 = 3/6).',
        'Simplify using HCF: divide top and bottom by their highest shared factor.',
        'Same bottom: add/subtract tops ONLY, keep the bottom the same (1/5 + 2/5 = 3/5).',
        'Different bottoms: use LCM from Week 1 to make matching bottoms first!'
      ],
      workedExamples: [
        {
          title: 'Adding Unlike Fractions',
          problem: 'Calculate: 1/2 + 1/4',
          steps: [
            'LCM of 2 and 4 is 4.',
            'Change 1/2 to equivalent quarters: (1×2)/(2×2) = 2/4.',
            'Add tops only: 2/4 + 1/4 = 3/4.'
          ],
          answer: '3/4'
        },
        {
          title: 'Simplifying a Fraction',
          problem: 'Reduce 6/8 to its simplest form.',
          steps: [
            'HCF of 6 and 8 is 2.',
            'Divide top and bottom by 2: 6÷2 = 3, 8÷2 = 4.'
          ],
          answer: '3/4'
        }
      ],
      commonMistake: {
        wrong: 'Adding bottoms together: 1/2 + 1/4 = 2/6.',
        right: 'Match bottoms using LCM 4 first: 2/4 + 1/4 = 3/4.',
        why: 'Adding two quarters and a half must be BIGGER than a half—2/6 is smaller!'
      },
      listenScript:
        'To add or subtract fractions, the bottom numbers must match. Never add bottom numbers straight across! If bottoms differ, use LCM to turn them into matching pieces, then add or subtract the tops only.'
    },
    coachGuide: {
      materialsNeeded: ['Paper strips folded into halves, quarters, and eighths'],
      timedSteps: [
        { phase: 'Paper Fold Visual', minutes: 8, script: 'Fold one strip in half (1/2) and another into quarters (2/4). Lay them together to prove equality.' },
        { phase: 'Simplify with HCF', minutes: 10, script: 'Reduce 4/8, 6/9, and 10/15 together using Week 1 HCF.' },
        { phase: 'Same-Bottom Practice', minutes: 8, script: 'Rapid 3 sums: 2/7 + 3/7, 5/8 − 2/8, 1/6 + 4/6.' },
        { phase: 'LCM Matching Sums', minutes: 16, script: 'Work through 1/2 + 1/4, 1/3 + 1/6, and 3/4 − 1/2 neatly step by step.' },
        { phase: 'Exit Check', minutes: 8, script: 'Complete the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Always draw two same-sized rectangles divided into slices so the pupil SEES equal pieces before writing numbers.',
      extensionChallenge: 'Try multiplying two simple fractions: 1/2 × 1/3.'
    },
    practiceDrills: [
      {
        id: 'upri_m2_p1',
        question: 'Which fraction is equivalent to 1/2?',
        options: ['1/4', '3/6', '2/5', '3/4'],
        answerIndex: 1,
        hint: 'Multiply top and bottom of 1/2 by 3.',
        explanation: '3 is exactly half of 6, so 3/6 = 1/2.'
      },
      {
        id: 'upri_m2_p2',
        question: 'Simplify 4/10 to lowest terms.',
        options: ['2/5', '1/5', '4/5', '2/10'],
        answerIndex: 0,
        hint: 'Divide top and bottom by 2.',
        explanation: '4÷2 = 2 and 10÷2 = 5 → 2/5.'
      },
      {
        id: 'upri_m2_p3',
        question: 'Calculate: 2/5 + 1/5',
        options: ['3/10', '3/5', '2/10', '1/5'],
        answerIndex: 1,
        hint: 'Bottoms match—add tops only!',
        explanation: '(2 + 1)/5 = 3/5.'
      },
      {
        id: 'upri_m2_p4',
        question: 'Calculate: 1/3 + 1/6',
        options: ['2/9', '1/2', '2/6', '3/9'],
        answerIndex: 1,
        hint: 'Turn 1/3 into 2/6 first.',
        explanation: '2/6 + 1/6 = 3/6 = 1/2.'
      }
    ],
    exitQuiz: [
      {
        id: 'upri_m2_q1',
        question: 'Calculate: 3/4 − 1/4',
        options: ['2/0', '1/2', '3/8', '4/4'],
        answerIndex: 1,
        explanation: '2/4 simplifies cleanly to 1/2.'
      },
      {
        id: 'upri_m2_q2',
        question: 'Calculate: 1/2 + 1/3',
        options: ['2/5', '5/6', '3/5', '1/6'],
        answerIndex: 1,
        explanation: 'LCM = 6 → 3/6 + 2/6 = 5/6.'
      },
      {
        id: 'upri_m2_q3',
        question: 'Simplify 8/12 completely.',
        options: ['4/6', '2/3', '3/4', '1/2'],
        answerIndex: 1,
        explanation: 'Divide top and bottom by HCF 4 → 2/3.'
      },
      {
        id: 'upri_m2_q4',
        question: 'Which fraction is larger: 3/4 or 1/2?',
        options: ['1/2', '3/4', 'They are equal', 'Cannot tell'],
        answerIndex: 1,
        explanation: '1/2 = 2/4, and 3/4 is greater than 2/4.'
      }
    ],
    parentTip: {
      title: 'Orange or Bread Slice Check',
      activity: 'Cut a fruit or slice of bread into 4 equal quarters. Eat 1/4 together, then ask how many quarters remain (3/4)!',
      praisePrompt: 'You matched the bottoms first using LCM—no straight-across mistake!'
    }
  },
  {
    id: 'upri_math_w3',
    band: 'upper_primary',
    track: 'maths',
    week: 3,
    level: 'Level 2',
    originClass: 'Primary 5',
    estimatedMinutes: 45,
    title: 'Decimals & Percentages',
    objective: 'Read tenths and hundredths as decimals and convert cleanly between fractions, decimals, and percentages.',
    classworkLink: 'Used directly in Primary 5–6 exam scores, shopping discounts, and Naira/kobo money.',
    prerequisite: 'Week 2: Fractions',
    lessonNote: {
      summary:
        'Decimals and percentages are just friendlier ways to write fractions out of 10 or 100! Think of 100 kobo in ₦1: 50% = 0.50 = 1/2.',
      coreRules: [
        'Percent means "out of 100" → 25% = 25/100 = 0.25 = 1/4.',
        'Anchor set to know fast: 1/2 = 0.5 = 50% · 1/4 = 0.25 = 25% · 3/4 = 0.75 = 75% · 1/10 = 0.1 = 10%.',
        'To find 10% of any number, simply divide by 10 (move the dot one step left).'
      ],
      workedExamples: [
        {
          title: 'Fraction → Decimal → Percent',
          problem: 'Write 1/4 as a decimal and percentage.',
          steps: [
            '100 ÷ 4 = 25 → so 1/4 = 25/100.',
            'Decimal: 0.25 · Percent: 25%.'
          ],
          answer: '0.25 and 25%'
        },
        {
          title: 'Easy 10% & 20% Trick',
          problem: 'Find 20% of ₦1,000.',
          steps: [
            '10% of ₦1,000 = ₦1,000 ÷ 10 = ₦100.',
            '20% is double 10%: 2 × ₦100 = ₦200.'
          ],
          answer: '₦200'
        }
      ],
      commonMistake: {
        wrong: 'Writing 1/2 as 0.12 or 12%.',
        right: '1/2 means half of 100 → 50% = 0.50 (or 0.5).',
        why: 'Fraction digits never simply slide behind a dot.'
      },
      listenScript:
        'Percent always means out of one hundred. Memorise your superstar trio: half is zero point five or fifty percent; quarter is zero point two five or twenty-five percent; three-quarters is zero point seven five or seventy-five percent!'
    },
    coachGuide: {
      materialsNeeded: ['100-square grid drawn in notebook', 'Anchor match flashcards'],
      timedSteps: [
        { phase: '100-Grid Visual', minutes: 8, script: 'Shade 50 squares (50% = 0.5 = 1/2) and 25 squares (25% = 0.25 = 1/4).' },
        { phase: 'Anchor Sprint', minutes: 10, script: 'Flash cards linking 1/2, 1/4, 3/4, 1/5, 1/10 with decimals & %.' },
        { phase: '10% Building Blocks', minutes: 12, script: 'Find 10%, 20%, and 50% of ₦600 and ₦2,000.' },
        { phase: 'Quiz Score %', minutes: 8, script: 'Convert 7/10 = 70% and 15/20 = 75%.' },
        { phase: 'Exit Check', minutes: 7, script: 'Complete the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Always link back to ₦1 = 100 kobo or test scores out of 100.',
      extensionChallenge: 'Calculate the new price of a ₦2,000 bag after a 10% discount.'
    },
    practiceDrills: [
      {
        id: 'upri_m3_p1',
        question: 'Write 1/2 as a percentage.',
        options: ['12%', '20%', '50%', '5%'],
        answerIndex: 2,
        hint: 'Half of 100.',
        explanation: '1/2 = 50/100 = 50%.'
      },
      {
        id: 'upri_m3_p2',
        question: 'Write 0.75 as a fraction in simplest form.',
        options: ['1/4', '3/4', '7/5', '7/10'],
        answerIndex: 1,
        hint: '0.75 = 75/100.',
        explanation: '75/100 simplifies to 3/4.'
      },
      {
        id: 'upri_m3_p3',
        question: 'What is 10% of ₦500?',
        options: ['₦5', '₦50', '₦100', '₦25'],
        answerIndex: 1,
        hint: 'Divide ₦500 by 10.',
        explanation: '₦500 ÷ 10 = ₦50.'
      },
      {
        id: 'upri_m3_p4',
        question: 'Which value is the SAME as 25%?',
        options: ['0.25 and 1/4', '0.5 and 1/2', '0.75 and 3/4', '2.5 and 2/5'],
        answerIndex: 0,
        hint: 'Quarter of 100 is 25.',
        explanation: '25% = 25/100 = 0.25 = 1/4.'
      }
    ],
    exitQuiz: [
      {
        id: 'upri_m3_q1',
        question: 'Find 50% of ₦800.',
        options: ['₦400', '₦200', '₦80', '₦160'],
        answerIndex: 0,
        explanation: '50% is half of ₦800 = ₦400.'
      },
      {
        id: 'upri_m3_q2',
        question: 'A pupil scored 8 out of 10 in a test. What percent is that?',
        options: ['8%', '18%', '80%', '88%'],
        answerIndex: 2,
        explanation: '8/10 = 80/100 = 80%.'
      },
      {
        id: 'upri_m3_q3',
        question: 'Write 0.3 as a percentage.',
        options: ['3%', '30%', '0.3%', '13%'],
        answerIndex: 1,
        explanation: '0.3 × 100 = 30%.'
      },
      {
        id: 'upri_m3_q4',
        question: 'Find 20% of 100.',
        options: ['10', '20', '2', '50'],
        answerIndex: 1,
        explanation: '20 out of 100 is literally 20.'
      }
    ],
    parentTip: {
      title: 'Test Score Percentage Game',
      activity: 'Next time your child brings home a quiz score out of 10 or 20, turn it into a percentage out of 100 together!',
      praisePrompt: 'You switched between fractions, decimals, and percentages like a pro!'
    }
  },
  {
    id: 'upri_math_w4',
    band: 'upper_primary',
    track: 'maths',
    week: 4,
    level: 'Level 2',
    originClass: 'Primary 5',
    estimatedMinutes: 45,
    title: 'Ratios & Everyday Proportions',
    objective: 'Compare quantities using ratio (a : b), simplify ratios, and share sweets or money fairly by parts.',
    classworkLink: 'Directly covers Primary 5–6 sharing problems and Common Entrance ratio questions.',
    prerequisite: 'Week 1 (HCF) & Week 3 (Decimals/Percentages)',
    lessonNote: {
      summary:
        'A ratio compares how much of one thing there is compared to another (e.g., 2 oranges for every 3 mangoes is 2 : 3). To share in a ratio, add the parts first!',
      coreRules: [
        'Write ratios in the exact ORDER asked ("boys to girls" ≠ "girls to boys").',
        'Simplify ratios just like fractions using HCF (4 : 6 = 2 : 3).',
        'Sharing method: Add total parts → Divide total by parts to find 1 share → Multiply each share!'
      ],
      workedExamples: [
        {
          title: 'Sharing Oranges in a Ratio',
          problem: 'Share 15 oranges between Ada and Tobi in the ratio 2 : 3.',
          steps: [
            'Total parts = 2 + 3 = 5 parts.',
            '1 part = 15 ÷ 5 = 3 oranges.',
            'Ada gets 2 × 3 = 6 · Tobi gets 3 × 3 = 9. Check: 6 + 9 = 15!'
          ],
          answer: 'Ada: 6 oranges · Tobi: 9 oranges'
        },
        {
          title: 'Simplifying a Ratio',
          problem: 'Simplify the ratio 6 : 9.',
          steps: [
            'HCF of 6 and 9 is 3.',
            'Divide both numbers by 3: 2 : 3.'
          ],
          answer: '2 : 3'
        }
      ],
      commonMistake: {
        wrong: 'Dividing 15 by 2 and then by 3 instead of adding 2 + 3 = 5 parts first.',
        right: 'ALWAYS add the ratio numbers to find total equal parts before dividing.',
        why: 'Every person gets a slice from the same total number of equal boxes.'
      },
      listenScript:
        'Ratios compare groups side by side using a colon. Always keep the exact order asked! To share money or sweets in a ratio, add the parts first to find how many boxes in total, divide to fill one box, then count each person’s boxes.'
    },
    coachGuide: {
      materialsNeeded: ['Counters/bottle tops/beans', 'Box sketch in notebook'],
      timedSteps: [
        { phase: 'Counter Comparison', minutes: 6, script: 'Place 2 red and 4 blue counters; write ratio 2 : 4 and simplify to 1 : 2.' },
        { phase: 'Order Trap Check', minutes: 8, script: 'Ask "red to blue" vs "blue to red" so order discipline sticks.' },
        { phase: 'Box-Sharing Visual', minutes: 14, script: 'Draw 5 equal boxes for the 2 : 3 orange sharing problem and fill 3 inside each box.' },
        { phase: 'Naira Share Practice', minutes: 10, script: 'Share ₦1,000 in ratio 1 : 4 (₦200 and ₦800) and verify the total.' },
        { phase: 'Exit Check', minutes: 7, script: 'Run the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Draw little equal boxes side by side (e.g. [ ][ ] and [ ][ ][ ])—sharing visually clicks almost instantaneously.',
      extensionChallenge: 'If 2 cups of garri need 3 cups of water, how many cups of water do 6 cups of garri need?'
    },
    practiceDrills: [
      {
        id: 'upri_m4_p1',
        question: 'A class has 4 boys and 6 girls. What is the simplified ratio of boys to girls?',
        options: ['4 : 6', '2 : 3', '3 : 2', '1 : 2'],
        answerIndex: 1,
        hint: 'Boys first, girls second; divide both by 2.',
        explanation: '4 : 6 simplifies to 2 : 3.'
      },
      {
        id: 'upri_m4_p2',
        question: 'When sharing ₦500 in the ratio 2 : 3, how many TOTAL parts are there?',
        options: ['2', '3', '5', '6'],
        answerIndex: 2,
        hint: 'Add the two ratio numbers together.',
        explanation: '2 + 3 = 5 total equal parts.'
      },
      {
        id: 'upri_m4_p3',
        question: 'Share 10 sweets in the ratio 1 : 4. What is the smaller share?',
        options: ['2 sweets', '4 sweets', '8 sweets', '5 sweets'],
        answerIndex: 0,
        hint: 'Total parts = 5; 1 part = 10 ÷ 5.',
        explanation: '1 × 2 = 2 sweets (and larger share is 8).'
      },
      {
        id: 'upri_m4_p4',
        question: 'If 1 book costs ₦300, how much do 4 books cost?',
        options: ['₦600', '₦900', '₦1,200', '₦304'],
        answerIndex: 2,
        hint: 'Multiply by 4.',
        explanation: '4 × ₦300 = ₦1,200.'
      }
    ],
    exitQuiz: [
      {
        id: 'upri_m4_q1',
        question: 'Simplify 10 : 15.',
        options: ['2 : 3', '3 : 2', '5 : 10', '1 : 5'],
        answerIndex: 0,
        explanation: 'Divide both by HCF 5 → 2 : 3.'
      },
      {
        id: 'upri_m4_q2',
        question: 'Share ₦600 between two kids in the ratio 1 : 2. What is the larger share?',
        options: ['₦200', '₦300', '₦400', '₦500'],
        answerIndex: 2,
        explanation: '3 parts total → 1 part = ₦200 → larger share = ₦400.'
      },
      {
        id: 'upri_m4_q3',
        question: 'There are 3 pens and 5 pencils. Ratio of PENCILS to PENS is:',
        options: ['3 : 5', '5 : 3', '3 : 8', '8 : 5'],
        answerIndex: 1,
        explanation: 'Read order carefully: pencils (5) first, pens (3) second.'
      },
      {
        id: 'upri_m4_q4',
        question: 'If 3 pencils cost ₦150, what does 1 pencil cost?',
        options: ['₦30', '₦50', '₦450', '₦75'],
        answerIndex: 1,
        explanation: '₦150 ÷ 3 = ₦50.'
      }
    ],
    parentTip: {
      title: 'Cooking Mix Ratio',
      activity: 'When making pap, tea, or rice together, point out the ratio: "For every 1 cup of rice, we add 2 cups of water—so for 3 cups of rice, how much water?"',
      praisePrompt: 'You added the parts first and kept the order spot-on!'
    }
  },
  {
    id: 'upri_math_w5',
    band: 'upper_primary',
    track: 'maths',
    week: 5,
    level: 'Level 3',
    originClass: 'Primary 5',
    estimatedMinutes: 45,
    title: 'Simple Algebra & Missing Numbers',
    objective: 'Treat letters like x or n simply as mystery boxes, evaluate simple expressions, and combine like terms.',
    classworkLink: 'Makes Primary 5–6 "open sentences" easy and removes fear of letters before JSS 1.',
    prerequisite: 'Week 4: Arithmetic & Ratios',
    lessonNote: {
      summary:
        'Algebra is nothing scary—a letter like x is simply an empty box waiting for the right number! Once you see x + 3 = 10 as □ + 3 = 10, algebra feels completely natural.',
      coreRules: [
        '3x simply means 3 × x (three mystery boxes).',
        'Combine LIKE terms only: 2x + 3x = 5x, never add 2x + 3 into 5x!',
        'To evaluate when told "x = 4", swap x for 4 and calculate (e.g., 2x + 1 = 2×4 + 1 = 9).'
      ],
      workedExamples: [
        {
          title: 'Mystery Box Thinking',
          problem: 'Find the missing number: □ + 6 = 14 (or x + 6 = 14).',
          steps: [
            'Ask: what plus 6 equals 14?',
            'Subtract backward: 14 − 6 = 8.',
            'Check: 8 + 6 = 14 ✓'
          ],
          answer: 'x = 8'
        },
        {
          title: 'Combining Like Terms',
          problem: 'Simplify: 4a + 2 + 3a + 5',
          steps: [
            'Put a-terms together: 4a + 3a = 7a.',
            'Put plain numbers together: 2 + 5 = 7.'
          ],
          answer: '7a + 7'
        }
      ],
      commonMistake: {
        wrong: 'Combining letters and plain numbers like 3x + 4 = 7x.',
        right: 'Keep x-boxes separate from loose numbers: 3x + 4 stays 3x + 4.',
        why: '3 bags of oranges plus 4 bananas is NOT 7 bags of oranges.'
      },
      listenScript:
        'Algebra is just a missing-number puzzle! Whenever you see a letter like x, picture an empty box holding a secret number. And remember, only add matching items together: three x plus two x is five x.'
    },
    coachGuide: {
      materialsNeeded: ['Notebook with drawn box squares □', 'Small counters'],
      timedSteps: [
        { phase: 'Box-to-Letter Bridge', minutes: 8, script: 'Show □ + 4 = 9 next to x + 4 = 9 so the pupil laughs at how simple x really is.' },
        { phase: '3x Means 3 Groups', minutes: 10, script: 'Show a + a + a = 3a and 5y − 2y = 3y using fruit names (apples/yams).' },
        { phase: 'Like-Terms Sort', minutes: 10, script: 'Simplify 4a + 2 + 3a + 5 by underlining a-terms and circling plain numbers.' },
        { phase: 'Swap-In Substitution', minutes: 10, script: 'Plug x = 5 into x + 7, 3x, and 2x + 1.' },
        { phase: 'Exit Check', minutes: 7, script: 'Complete the 4 exit quiz items.' }
      ],
      stuckRescueTip: 'Say "apples" instead of "a" and "yams" instead of "y"—pupils instantly refuse to mix 3 apples + 2 yams!',
      extensionChallenge: 'Find the value of 4n − 3 when n = 5.'
    },
    practiceDrills: [
      {
        id: 'upri_m5_p1',
        question: 'Find x if x + 5 = 12.',
        options: ['17', '7', '6', '5'],
        answerIndex: 1,
        hint: '12 − 5 = ?',
        explanation: '7 + 5 = 12, so x = 7.'
      },
      {
        id: 'upri_m5_p2',
        question: 'What does 4m mean?',
        options: ['4 + m', '4 × m', 'm − 4', '4 ÷ m'],
        answerIndex: 1,
        hint: 'A number directly beside a letter means multiply.',
        explanation: '4m means 4 times m.'
      },
      {
        id: 'upri_m5_p3',
        question: 'Simplify: 5a + 2a',
        options: ['7a', '7a²', '3a', '10a'],
        answerIndex: 0,
        hint: '5 apples + 2 apples.',
        explanation: '5a + 2a = 7a.'
      },
      {
        id: 'upri_m5_p4',
        question: 'If y = 3, what is 2y + 4?',
        options: ['9', '10', '27', '14'],
        answerIndex: 1,
        hint: 'Swap y for 3 → (2 × 3) + 4.',
        explanation: '6 + 4 = 10.'
      }
    ],
    exitQuiz: [
      {
        id: 'upri_m5_q1',
        question: 'Find n if n − 4 = 9.',
        options: ['5', '13', '14', '36'],
        answerIndex: 1,
        explanation: '13 − 4 = 9.'
      },
      {
        id: 'upri_m5_q2',
        question: 'Simplify: 6x + 3 + 2x',
        options: ['11x', '8x + 3', '4x + 3', '9x + 2'],
        answerIndex: 1,
        explanation: 'Combine x-terms only: 6x + 2x = 8x, leaving 8x + 3.'
      },
      {
        id: 'upri_m5_q3',
        question: 'If p = 6, find 3p − 2.',
        options: ['16', '20', '18', '11'],
        answerIndex: 0,
        explanation: '3 × 6 = 18; 18 − 2 = 16.'
      },
      {
        id: 'upri_m5_q4',
        question: 'In algebra, a letter like x stands for:',
        options: ['Always zero', 'An unknown missing number', 'Always 10', 'A full stop'],
        answerIndex: 1,
        explanation: 'Letters hold the place of unknown numbers.'
      }
    ],
    parentTip: {
      title: 'Mystery Envelope Puzzle',
      activity: 'Hide 5 beans inside a small cup, put 3 beside it, and say: "Cup plus 3 equals 8—how many inside the cup?" Algebra made playful!',
      praisePrompt: 'You solved algebra easily—letters are just friendly mystery boxes!'
    }
  },
  {
    id: 'upri_math_w6',
    band: 'upper_primary',
    track: 'maths',
    week: 6,
    level: 'Level 3',
    originClass: 'Primary 6',
    estimatedMinutes: 50,
    title: 'Simple Equations & Multi-Step Word Problems',
    objective: 'Solve 1-step and 2-step equations cleanly using opposite operations and apply them to everyday story problems.',
    classworkLink: 'Directly prepares Primary 6 pupils for Common Entrance equations and smooth JSS 1 entry.',
    prerequisite: 'Week 5: Simple Algebra & Missing Numbers',
    lessonNote: {
      summary:
        'Solving equations uses the Balance Rule: do the OPPOSITE action on both sides so x stands alone! Then plug your answer back in to prove you are right.',
      coreRules: [
        'Opposite pairs: + undoes − · × undoes ÷.',
        'For 2-step equations (2x + 3 = 11): undo +/− FIRST, then undo ×/÷ last.',
        'Check every answer by plugging x back into the starting equation!'
      ],
      workedExamples: [
        {
          title: 'Two-Step Equation',
          problem: 'Solve: 2x + 3 = 11',
          steps: [
            'Take away 3 from both sides: 2x = 8.',
            'Divide both sides by 2: x = 4.',
            'Check: 2(4) + 3 = 8 + 3 = 11 ✓'
          ],
          answer: 'x = 4'
        },
        {
          title: 'Story to Equation',
          problem: '"I think of a number, multiply it by 3, and get 18." Find the number.',
          steps: [
            'Write equation: 3x = 18.',
            'Divide both sides by 3: x = 6.'
          ],
          answer: 'The number is 6.'
        }
      ],
      commonMistake: {
        wrong: 'Adding 3 instead of subtracting 3 when solving x + 3 = 11.',
        right: 'Always use the OPPOSITE operation to clear numbers away from x.',
        why: 'Opposite moves keep both sides balanced and uncover x cleanly.'
      },
      listenScript:
        'To solve an equation, use opposite moves: minus clears plus, and divide clears multiply! Always check your answer by plugging it right back into the puzzle. Congratulations on reaching Week 6!'
    },
    coachGuide: {
      materialsNeeded: ['Notebook', 'Simple balance-scale drawing'],
      timedSteps: [
        { phase: 'Opposite-Move Sprint', minutes: 6, script: 'Call out "+5", "−3", "×4", "÷2"; pupil instantly shouts the opposite move.' },
        { phase: '2-Step Balance Model', minutes: 12, script: 'Walk through 2x + 3 = 11 and 3y − 2 = 10 neatly line by line.' },
        { phase: 'Word Riddle Equations', minutes: 14, script: 'Translate 3 "I think of a number..." riddles into equations and solve them.' },
        { phase: 'Plug-Back Check', minutes: 10, script: 'Pupil verifies every single answer independently by substitution.' },
        { phase: 'Week 6 Graduation Quiz', minutes: 8, script: 'Run the Exit Quiz and celebrate completing Upper Primary Maths!' }
      ],
      stuckRescueTip: 'Always do the "undo +/− first" step in a bright box before dividing.',
      extensionChallenge: 'Solve: 4x + 5 = 29 and make up one riddle for the coach.'
    },
    practiceDrills: [
      {
        id: 'upri_m6_p1',
        question: 'Solve: 3x = 21',
        options: ['x = 6', 'x = 7', 'x = 18', 'x = 24'],
        answerIndex: 1,
        hint: 'Divide both sides by 3.',
        explanation: '21 ÷ 3 = 7.'
      },
      {
        id: 'upri_m6_p2',
        question: 'Solve: 2x + 5 = 15',
        options: ['x = 5', 'x = 10', 'x = 4', 'x = 6'],
        answerIndex: 0,
        hint: 'Subtract 5 first (2x = 10), then divide by 2.',
        explanation: '2(5) + 5 = 15 ✓'
      },
      {
        id: 'upri_m6_p3',
        question: 'Solve: x ÷ 4 = 5',
        options: ['x = 9', 'x = 1', 'x = 20', 'x = 1.25'],
        answerIndex: 2,
        hint: 'Opposite of ÷ 4 is × 4.',
        explanation: '5 × 4 = 20.'
      },
      {
        id: 'upri_m6_p4',
        question: 'Kemi had some pencils, gave 4 away, and has 9 left. How many did she start with?',
        options: ['5', '13', '36', '12'],
        answerIndex: 1,
        hint: 'p − 4 = 9.',
        explanation: '9 + 4 = 13 pencils.'
      }
    ],
    exitQuiz: [
      {
        id: 'upri_m6_q1',
        question: 'Solve: 3m − 1 = 14',
        options: ['m = 5', 'm = 4', 'm = 6', 'm = 13'],
        answerIndex: 0,
        explanation: '3m = 15 → m = 5.'
      },
      {
        id: 'upri_m6_q2',
        question: '"I think of a number, double it, add 2, and get 12." What is the number?',
        options: ['4', '5', '6', '7'],
        answerIndex: 1,
        explanation: '2x + 2 = 12 → 2x = 10 → x = 5.'
      },
      {
        id: 'upri_m6_q3',
        question: 'To check if x = 6 solves 2x + 1 = 13, you should:',
        options: [
          'Substitute 6 for x: 2(6) + 1 = 13 ✓',
          'Add 6 + 13',
          'Multiply 6 × 13',
          'Ignore the equals sign'
        ],
        answerIndex: 0,
        explanation: 'Plugging back proves both sides match.'
      },
      {
        id: 'upri_m6_q4',
        question: 'Solve: 5y = 35',
        options: ['y = 5', 'y = 6', 'y = 7', 'y = 8'],
        answerIndex: 2,
        explanation: '35 ÷ 5 = 7.'
      }
    ],
    parentTip: {
      title: 'Think-of-a-Number Family Game',
      activity: 'Play riddles in the car or at dinner: "I picked a number, doubled it, added 1, and got 9—what was it?"',
      praisePrompt: 'You finished all 6 weeks of Upper Primary Maths—LCM, fractions, ratios, percentages, algebra, and equations unlocked!'
    }
  }
];
