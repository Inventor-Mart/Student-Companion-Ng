import type { FoundationCurriculumLesson } from './foundationCurriculum';

export const FOUNDATION_PRIMARY_LESSONS: FoundationCurriculumLesson[] = [
  // ======================== PRIMARY READING (WEEKS 1–6) ========================
  {
    id: 'pri_read_w1',
    band: 'primary',
    track: 'reading',
    week: 1,
    level: 'Level 1',
    originClass: 'Nursery 2 / Primary 1',
    estimatedMinutes: 45,
    title: 'Letter Sounds & CVC Blending',
    objective: 'Blend consonant-vowel-consonant sounds cleanly to read everyday short words without guessing.',
    classworkLink: 'Builds confident early reading for Nursery/Primary storybooks, English, and Basic Science labels.',
    lessonNote: {
      summary:
        'Letters make sounds, not just names. When we join three simple sounds together—starting, middle vowel, and ending—we unlock hundreds of real words like cup, bag, pen, and pot.',
      coreRules: [
        'Say each short vowel clearly: a (/æ/ as in ant), e (/e/ as in egg), i (/ɪ/ as in ink), o (/ɒ/ as in orange), u (/ʌ/ as in umbrella).',
        'Slide the first two sounds together first ("c-a" -> "ca"), then add the last sound ("ca-t" -> "cat").',
        'Point one finger under each letter as you sound it out so your eyes do not skip ahead.'
      ],
      workedExamples: [
        {
          title: 'Blending "bag"',
          problem: 'Read the three-letter word: b - a - g',
          steps: [
            'Sound out each letter slowly: /b/ · /a/ · /g/.',
            'Blend the first two: /b/ + /a/ -> "ba".',
            'Add the ending sound: "ba" + /g/ -> "bag".'
          ],
          answer: 'bag (as in school bag)'
        },
        {
          title: 'Changing one letter to make a new word',
          problem: 'Start with "pot". Change only the middle vowel from "o" to "e".',
          steps: [
            'Keep /p/ at the start and /t/ at the end.',
            'Swap /o/ for /e/ (egg sound).',
            'Blend smoothly: /p/ · /e/ · /t/ -> "pet".'
          ],
          answer: 'pet'
        }
      ],
      commonMistake: {
        wrong: 'Adding "uh" after every letter ("buh-a-tuh").',
        right: 'Keep consonant sounds short and crisp (/b/ - /a/ - /t/).',
        why: 'Extra "uh" sounds hide the real word when children try to blend fast.'
      },
      listenScript:
        'Every short word is made of crisp letter sounds. Point under each letter and slide them together: b, a, g says bag. p, e, t says pet. c, u, p says cup.'
    },
    coachGuide: {
      materialsNeeded: ['Alphabet cards or notebook strips', 'Pencil', '3 household items (cup, pen, bag)'],
      timedSteps: [
        { phase: 'Warm-Up', minutes: 5, script: 'Play "I Spy a Sound": say "I spy something starting with /c/" and let the learner point to a cup or chair.' },
        { phase: 'Mini-Lesson', minutes: 10, script: 'Model sliding sounds with your finger across "mat", "pin", and "sun". Emphasize short vowel sounds without adding "uh".' },
        { phase: 'Guided Practice', minutes: 12, script: 'Write 6 word frames (_at, _en, _op). Take turns swapping the first letter to read new real words.' },
        { phase: 'Independent Try', minutes: 10, script: 'Ask the learner to read 4 practice drills aloud and circle the vowel in each word.' },
        { phase: 'Exit Check & Wrap', minutes: 8, script: 'Run the 4-question Exit Quiz. Praise effort and share today’s home game with the parent.' }
      ],
      stuckRescueTip: 'If the learner forgets the first sound before finishing, blend only two sounds together first ("ma"), hold that sound, and tap the final sound ("-t").',
      extensionChallenge: 'Build a silly 3-word CVC phrase together like "a big red hen" and let the learner illustrate it.'
    },
    practiceDrills: [
      {
        id: 'pri_r1_p1',
        question: 'Which word do you get when you blend /p/ + /i/ + /n/?',
        options: ['pan', 'pen', 'pin', 'pot'],
        answerIndex: 2,
        hint: 'Listen to the middle vowel /i/ as in ink.',
        explanation: '/p/ + /i/ + /n/ blends cleanly to "pin".'
      },
      {
        id: 'pri_r1_p2',
        question: 'In the word "sun", what is the middle vowel sound?',
        options: ['a as in ant', 'e as in egg', 'o as in orange', 'u as in umbrella'],
        answerIndex: 3,
        hint: 'Stretch the middle of s-u-n.',
        explanation: 'The letter "u" in "sun" makes the short /ʌ/ sound like umbrella.'
      },
      {
        id: 'pri_r1_p3',
        question: 'If you swap the "b" in "bed" for "r", what new word do you read?',
        options: ['red', 'rod', 'rad', 'lid'],
        answerIndex: 0,
        hint: 'Keep "-ed" and start with /r/.',
        explanation: 'Replacing /b/ with /r/ turns "bed" into "red".'
      },
      {
        id: 'pri_r1_p4',
        question: 'Which word does NOT have the same "-at" ending?',
        options: ['cat', 'hat', 'mat', 'cot'],
        answerIndex: 3,
        hint: 'Look at the middle vowel of each word.',
        explanation: '"cot" has an "o" vowel sound, while cat, hat, and mat all end in "-at".'
      }
    ],
    exitQuiz: [
      {
        id: 'pri_r1_e1',
        question: 'Blend /m/ + /a/ + /p/. What word is it?',
        options: ['mop', 'map', 'mat', 'man'],
        answerIndex: 1,
        explanation: 'Starting /m/, middle /a/, ending /p/ spells "map".'
      },
      {
        id: 'pri_r1_e2',
        question: 'Which word uses the short "o" sound (like orange)?',
        options: ['pot', 'pet', 'pit', 'pat'],
        answerIndex: 0,
        explanation: '"pot" contains the short "o" vowel sound.'
      },
      {
        id: 'pri_r1_e3',
        question: 'Which word rhymes with "pen"?',
        options: ['pan', 'pin', 'hen', 'hat'],
        answerIndex: 2,
        explanation: '"hen" and "pen" share the same "-en" ending sound.'
      },
      {
        id: 'pri_r1_e4',
        question: 'What is the ending sound of "cup"?',
        options: ['/c/', '/u/', '/p/', '/t/'],
        answerIndex: 2,
        explanation: 'The last letter and sound you hear in "cup" is /p/.'
      }
    ],
    parentTip: {
      title: 'Kitchen Sound Swap',
      activity: 'During breakfast or dinner prep, point to three items (cup, pot, lid) and ask your child to clap each sound they hear. Change one letter aloud: "If pot starts with /h/, what word is it?"',
      praisePrompt: '“I love how you slid the sounds together instead of guessing!”'
    }
  },
  {
    id: 'pri_read_w2',
    band: 'primary',
    track: 'reading',
    week: 2,
    level: 'Level 1',
    originClass: 'Primary 1',
    estimatedMinutes: 45,
    title: 'Digraphs, Blends & Sight Words',
    objective: 'Read common letter teams (sh, ch, th) and high-frequency sight words smoothly on sight.',
    classworkLink: 'Unlocks everyday sentence words like "the", "with", "they", "shop", and "chair".',
    prerequisite: 'Week 1: Letter Sounds & CVC Blending',
    lessonNote: {
      summary:
        'Sometimes two letters team up to make ONE brand-new sound (like "sh" in shop or "ch" in chair). We also learn "sight words"—little helper words like "the", "said", and "was" that pop up on almost every page.',
      coreRules: [
        'sh says one quiet sound (/ʃ/), as in shop, fish, and wash.',
        'ch says a quick train sound (/tʃ/), as in chair, chin, and church.',
        'th can buzz gently (this, that) or whisper softly (think, bath).',
        'Sight words ("the", "was", "said", "you", "they") are snapped up with our eyes without sounding every letter out.'
      ],
      workedExamples: [
        {
          title: 'Sounding out "fish"',
          problem: 'Read: f - i - sh',
          steps: [
            'Spot the letter team "sh" at the end—treat it as ONE sound.',
            'Sound out 3 beats, not 4: /f/ · /i/ · /sh/.',
            'Blend smoothly: "fish".'
          ],
          answer: 'fish'
        },
        {
          title: 'Reading a sight-word sentence',
          problem: 'Read: "They went to the shop."',
          steps: [
            'Recognize sight words immediately: "They", "to", "the".',
            'Blend "went" (w-e-n-t) and "shop" (sh-o-p).',
            'Read the full sentence calmly from left to right.'
          ],
          answer: 'They went to the shop.'
        }
      ],
      commonMistake: {
        wrong: 'Reading "sh" as two separate letters: /s/ then /h/.',
        right: 'Underline "sh", "ch", and "th" first so your brain sees one team sound.',
        why: 'Separating digraph letters turns "ship" into nonsense sounds.'
      },
      listenScript:
        'Two letters can act like best friends making one sound. S-H says sh like in fish and shop. C-H says ch like in chair and chin. T-H says th like in this and bath.'
    },
    coachGuide: {
      materialsNeeded: ['Index cards for sh/ch/th', '5 sight word cards (the, said, they, was, with)', 'Marker'],
      timedSteps: [
        { phase: 'Warm-Up', minutes: 5, script: 'Quick flash review of 5 CVC words from Week 1 to celebrate growth.' },
        { phase: 'Mini-Lesson', minutes: 10, script: 'Draw hearts or boxes around "sh", "ch", and "th" in words like ship, chat, bath.' },
        { phase: 'Guided Practice', minutes: 12, script: 'Sort 9 word cards into three columns: sh, ch, and th. Read each aloud twice.' },
        { phase: 'Independent Try', minutes: 10, script: 'Complete the 4 practice drills and highlight sight words inside a 2-sentence story.' },
        { phase: 'Exit Check & Wrap', minutes: 8, script: 'Complete the Exit Quiz and review any tricky sight word gently.' }
      ],
      stuckRescueTip: 'For "sh", hold a finger to your lips ("shhh!") and for "ch", move arms like a train ("ch-ch-ch!"). Physical cues stick fast.',
      extensionChallenge: 'Spot 3 words with "sh", "ch", or "th" on a cereal box, shop sign, or textbook page.'
    },
    practiceDrills: [
      {
        id: 'pri_r2_p1',
        question: 'How many sounds are in the word "shop"?',
        options: ['4 sounds', '3 sounds', '2 sounds', '5 sounds'],
        answerIndex: 1,
        hint: 'Remember "sh" makes ONE sound.',
        explanation: 'The sounds are /sh/ · /o/ · /p/ — 3 sounds total.'
      },
      {
        id: 'pri_r2_p2',
        question: 'Which word starts with the "ch" team sound?',
        options: ['ship', 'thin', 'chair', 'shoe'],
        answerIndex: 2,
        hint: 'Listen for the train sound /tʃ/.',
        explanation: '"chair" begins with the "ch" digraph.'
      },
      {
        id: 'pri_r2_p3',
        question: 'Which sentence uses the sight word "they" correctly?',
        options: ['They are reading books.', 'She went they school.', 'The dog they happy.', 'I they a pencil.'],
        answerIndex: 0,
        hint: '"They" talks about more than one person.',
        explanation: '"They are reading books." is smooth and grammatically correct.'
      },
      {
        id: 'pri_r2_p4',
        question: 'In "bath", which two letters join to make one sound at the end?',
        options: ['b-a', 'a-t', 't-h', 'b-h'],
        answerIndex: 2,
        hint: 'Look at the final two letters.',
        explanation: 'The letters "th" form a single sound at the end of "bath".'
      }
    ],
    exitQuiz: [
      {
        id: 'pri_r2_e1',
        question: 'Which word ends with the "sh" sound?',
        options: ['watch', 'wash', 'with', 'when'],
        answerIndex: 1,
        explanation: '"wash" ends with the quiet /ʃ/ sound made by "sh".'
      },
      {
        id: 'pri_r2_e2',
        question: 'Pick the word with the "th" team sound:',
        options: ['this', 'chip', 'shut', 'dish'],
        answerIndex: 0,
        explanation: '"this" starts with the "th" digraph.'
      },
      {
        id: 'pri_r2_e3',
        question: 'Which word is a quick sight word you should recognize without sounding out every letter?',
        options: ['said', 'mat', 'cup', 'dog'],
        answerIndex: 0,
        explanation: '"said" has an unusual vowel sound, so we learn it as a sight word.'
      },
      {
        id: 'pri_r2_e4',
        question: 'How many sounds are in "chin"?',
        options: ['4 sounds', '3 sounds', '2 sounds', '5 sounds'],
        answerIndex: 1,
        explanation: 'The sounds are /ch/ · /i/ · /n/ — 3 sounds total.'
      }
    ],
    parentTip: {
      title: 'Street Sign Word Hunt',
      activity: 'On the walk or drive to school, look for words containing "sh", "ch", or "th" (like "shop", "church", "cloth", "the"). Let your child be the detective who spots them first.',
      praisePrompt: '“You caught that letter team right away—great reading eyes!”'
    }
  },
  {
    id: 'pri_read_w3',
    band: 'primary',
    track: 'reading',
    week: 3,
    level: 'Level 2',
    originClass: 'Primary 2',
    estimatedMinutes: 45,
    title: 'Smooth Sentences & Punctuation',
    objective: 'Read short sentences in smooth phrases while pausing properly at commas, full stops, and question marks.',
    classworkLink: 'Helps learners understand stories and test instructions instead of reading like a robot.',
    prerequisite: 'Week 2: Digraphs, Blends & Sight Words',
    lessonNote: {
      summary:
        'Punctuation marks are traffic signs for your voice! A comma tells you to tap the brakes briefly, a full stop says come to a full pause, and a question mark lifts your voice at the end.',
      coreRules: [
        'Comma (,): Take one quick breath and keep going.',
        'Full stop (.): Lower your voice gently and pause for two beats.',
        'Question mark (?): Let your voice rise up at the end as if asking a friend.',
        'Exclamation mark (!): Read with bright feeling or surprise—no shouting needed.'
      ],
      workedExamples: [
        {
          title: 'Using pauses in a list',
          problem: 'Read: "Ada bought yams, tomatoes, and beans."',
          steps: [
            'Say "Ada bought yams" (short breath at the comma).',
            'Say "tomatoes" (short breath at the comma).',
            'Finish calmly: "and beans." (full two-beat pause).'
          ],
          answer: 'Clear, natural rhythm with two short breaths and one full stop.'
        },
        {
          title: 'Question vs. statement',
          problem: 'Compare: "It is raining." vs. "Is it raining?"',
          steps: [
            'In the first, the voice drops slightly at the full stop (telling a fact).',
            'In the second, the voice rises on "raining" (asking to check outside).'
          ],
          answer: 'Same idea, two different voice tunes guided by punctuation.'
        }
      ],
      commonMistake: {
        wrong: 'Racing past full stops so two sentences crash together.',
        right: 'Tap the desk softly twice every time your eyes see a full stop.',
        why: 'Pausing lets your brain picture the meaning of one sentence before starting the next.'
      },
      listenScript:
        'Punctuation marks are road signs for reading. Pause briefly at a comma. Stop and breathe at a full stop. Lift your voice when you see a question mark.'
    },
    coachGuide: {
      materialsNeeded: ['Short 5-sentence Nigerian story card', 'Colored pencil for circling punctuation'],
      timedSteps: [
        { phase: 'Warm-Up', minutes: 5, script: 'Read the same greeting ("Good morning") three ways: calm (.), questioning (?), excited (!).' },
        { phase: 'Mini-Lesson', minutes: 10, script: 'Circle every comma, full stop, and question mark in a short passage and label each "pause" or "lift voice".' },
        { phase: 'Guided Practice', minutes: 12, script: 'Echo reading: Coach reads one sentence with natural flow, learner copies the exact rhythm right after.' },
        { phase: 'Independent Try', minutes: 10, script: 'Learner reads 3 sentences alone, then answers the 4 practice drills.' },
        { phase: 'Exit Check & Wrap', minutes: 8, script: 'Run the Exit Quiz and celebrate smoother storytelling voice.' }
      ],
      stuckRescueTip: 'Scoop pencil arcs beneath 3-word phrases so the learner stops reading choppily word-by-word.',
      extensionChallenge: 'Write 1 telling sentence and 1 asking sentence about today’s weather.'
    },
    practiceDrills: [
      {
        id: 'pri_r3_p1',
        question: 'Which mark belongs at the end of: "Where is my exercise book"',
        options: ['Full stop (.)', 'Comma (,)', 'Question mark (?)', 'Apostrophe (\')'],
        answerIndex: 2,
        hint: '"Where" starts an asking sentence.',
        explanation: 'Questions always end with a question mark (?).'
      },
      {
        id: 'pri_r3_p2',
        question: 'What should your voice do when you see a comma (,)?',
        options: ['Stop reading the page', 'Take a tiny one-beat pause', 'Shout the next word', 'Jump to the bottom'],
        answerIndex: 1,
        hint: 'Think of a yellow light slowing down slightly.',
        explanation: 'A comma signals a brief pause inside a sentence.'
      },
      {
        id: 'pri_r3_p3',
        question: 'Choose the sentence punctuated cleanly:',
        options: ['Tunde plays football.', 'tunde plays football', 'Tunde plays football,', 'tunde plays football?'],
        answerIndex: 0,
        hint: 'Start with a capital letter and end with a full stop.',
        explanation: '"Tunde plays football." starts with a capital letter and ends with a full stop.'
      },
      {
        id: 'pri_r3_p4',
        question: 'Why does pausing at full stops help you understand stories?',
        options: ['It hides hard words', 'It gives your brain time to picture each idea', 'It skips characters', 'It makes the book shorter'],
        answerIndex: 1,
        hint: 'Think of swallowing one bite before taking the next.',
        explanation: 'Pausing lets you process one complete thought before starting the next.'
      }
    ],
    exitQuiz: [
      {
        id: 'pri_r3_e1',
        question: 'Which mark shows a sentence is finished?',
        options: ['Comma (,)', 'Full stop (.)', 'Dash (-)', 'Colon (:)'],
        answerIndex: 1,
        explanation: 'A full stop marks the end of a telling sentence.'
      },
      {
        id: 'pri_r3_e2',
        question: 'Choose the best mark for: "Watch out for the puddle"',
        options: ['Comma (,)', 'Question mark (?)', 'Exclamation mark (!)', 'Semicolon (;)'],
        answerIndex: 2,
        explanation: 'An urgent warning uses an exclamation mark (!).'
      },
      {
        id: 'pri_r3_e3',
        question: 'Where do commas belong in: "We packed rice beans and plantain."',
        options: ['After "We"', 'After "rice" and "beans"', 'After "and"', 'Nowhere'],
        answerIndex: 1,
        explanation: 'Items in a list are separated cleanly by commas: rice, beans, and plantain.'
      },
      {
        id: 'pri_r3_e4',
        question: 'How does your voice sound at the end of a question?',
        options: ['Silent', 'Flat and rushed', 'Slightly lifted up', 'Whispering'],
        answerIndex: 2,
        explanation: 'Your voice lifts slightly to show you are asking a question.'
      }
    ],
    parentTip: {
      title: 'Two-Beat Stop Game',
      activity: 'Let your child read 3 lines of any storybook aloud while softly tapping the table once for a comma and twice for a full stop. Laugh together when a question makes voices jump up!',
      praisePrompt: '“That sounded just like a real storyteller on the radio!”'
    }
  },
  {
    id: 'pri_read_w4',
    band: 'primary',
    track: 'reading',
    week: 4,
    level: 'Level 2',
    originClass: 'Primary 2',
    estimatedMinutes: 50,
    title: 'Story Facts: Who, What & Where',
    objective: 'Read a short passage and locate exact facts answering who, what, where, and when.',
    classworkLink: 'Directly prepares learners for Primary comprehension exercises and school tests.',
    prerequisite: 'Week 3: Smooth Sentences & Punctuation',
    lessonNote: {
      summary:
        'Good readers are fact detectives! Every short story hides clear clues answering four big questions: WHO is in the story, WHAT happened, WHERE did it happen, and WHEN did it take place.',
      coreRules: [
        'WHO asks for a person, animal, or character.',
        'WHAT asks for an action, event, or thing.',
        'WHERE asks for a place (home, market, classroom, farm).',
        'WHEN asks for a time (morning, Saturday, after lunch). Go back and point to the exact line before answering!'
      ],
      workedExamples: [
        {
          title: 'Finding facts in a Benin market story',
          problem: 'Passage: "On Saturday morning, Efe walked to New Benin Market with her aunt to buy fresh mangoes." Answer: Who went and where?',
          steps: [
            'Underline names for WHO: Efe and her aunt.',
            'Underline place for WHERE: New Benin Market.',
            'Bonus check — WHEN: Saturday morning. WHAT: to buy fresh mangoes.'
          ],
          answer: 'Who: Efe and her aunt · Where: New Benin Market'
        },
        {
          title: 'Spotting WHEN and WHAT',
          problem: 'Passage: "After lunch, Musa watered the small pepper plants in his family garden." Answer: When and what happened?',
          steps: [
            'Find the time clue for WHEN: After lunch.',
            'Find the action for WHAT: watered the small pepper plants.',
            'Check WHERE: in his family garden.'
          ],
          answer: 'When: After lunch · What: Watered the pepper plants'
        }
      ],
      commonMistake: {
        wrong: 'Answering from memory or making up details not inside the story.',
        right: 'Touch the exact sentence with your finger before picking an answer.',
        why: 'Comprehension tests always reward proof right inside the passage.'
      },
      listenScript:
        'Be a story detective. Who is the person or animal? What did they do? Where is the place? When did it happen? Always point to the sentence that proves your answer.'
    },
    coachGuide: {
      materialsNeeded: ['2 short 4-sentence passages', '4 sticky tabs or crayon colors (Who/What/Where/When)'],
      timedSteps: [
        { phase: 'Warm-Up', minutes: 5, script: 'Share one sentence about your morning and have the learner name Who, What, Where, When.' },
        { phase: 'Mini-Lesson', minutes: 10, script: 'Read the Benin Market passage twice—once for fun, once hunting for exact proof words.' },
        { phase: 'Guided Practice', minutes: 15, script: 'Underline names in orange, places in blue, times in green on a second short story.' },
        { phase: 'Independent Try', minutes: 12, script: 'Learner solves the 4 practice drills using finger-pointing proof.' },
        { phase: 'Exit Check & Wrap', minutes: 8, script: 'Complete the Exit Quiz and celebrate detective accuracy.' }
      ],
      stuckRescueTip: 'If the passage feels long, fold the paper so only 2 sentences show at a time.',
      extensionChallenge: 'Have the learner invent 1 short sentence and quiz the coach with a "Where?" question.'
    },
    practiceDrills: [
      {
        id: 'pri_r4_p1',
        question: 'Read: "Before assembly, Musa swept the Primary 3 classroom." WHEN did Musa sweep?',
        options: ['After closing', 'Before assembly', 'On Sunday', 'At night'],
        answerIndex: 1,
        hint: 'Look at the first two words.',
        explanation: 'The passage directly says "Before assembly".'
      },
      {
        id: 'pri_r4_p2',
        question: 'Which question word asks for a PLACE?',
        options: ['Who', 'When', 'Where', 'Why'],
        answerIndex: 2,
        hint: 'Think of locations like school or market.',
        explanation: '"Where" always asks for a place or location.'
      },
      {
        id: 'pri_r4_p3',
        question: 'Read: "Bisi planted pepper seeds beside the blue bucket." WHERE did she plant them?',
        options: ['Inside the house', 'Beside the blue bucket', 'At the library', 'Near the gate'],
        answerIndex: 1,
        hint: 'Point to the place words after "planted".',
        explanation: 'The exact proof says "beside the blue bucket".'
      },
      {
        id: 'pri_r4_p4',
        question: 'In "The puppy chased a butterfly across the yard", WHO did the action?',
        options: ['The yard', 'The puppy', 'The wind', 'The grass'],
        answerIndex: 1,
        hint: 'Find the living creature doing the chasing.',
        explanation: 'The puppy is the character performing the action.'
      }
    ],
    exitQuiz: [
      {
        id: 'pri_r4_e1',
        question: 'Read: "On Friday afternoon, Chidi read a science book under the mango tree." WHERE did Chidi read?',
        options: ['In the kitchen', 'Under the mango tree', 'At the bus stop', 'Inside the library'],
        answerIndex: 1,
        explanation: 'The passage states he read "under the mango tree".'
      },
      {
        id: 'pri_r4_e2',
        question: 'From the same sentence, WHAT did Chidi read?',
        options: ['A letter', 'A newspaper', 'A science book', 'A comic'],
        answerIndex: 2,
        explanation: 'Chidi read "a science book".'
      },
      {
        id: 'pri_r4_e3',
        question: 'Which question word asks for a TIME?',
        options: ['Who', 'What', 'Where', 'When'],
        answerIndex: 3,
        explanation: '"When" asks for a day, season, or time.'
      },
      {
        id: 'pri_r4_e4',
        question: 'Before answering a comprehension question, the best habit is to:',
        options: ['Pick the longest option', 'Guess quickly', 'Point to the proof sentence in the passage', 'Close the book'],
        answerIndex: 2,
        explanation: 'Pointing to proof in the text ensures accurate answers.'
      }
    ],
    parentTip: {
      title: 'Evening News Detective',
      activity: 'After your child tells you about school, ask just two fun detective questions: "WHO sat beside you today?" and "WHAT made you smile?" Keep it playful.',
      praisePrompt: '“Great detective work—you found the exact fact right in the story!”'
    }
  },
  {
    id: 'pri_read_w5',
    band: 'primary',
    track: 'reading',
    week: 5,
    level: 'Level 3',
    originClass: 'Primary 3',
    estimatedMinutes: 50,
    title: 'Context Clues & New Words',
    objective: 'Figure out the meaning of unfamiliar words using neighboring clue words in the sentence.',
    classworkLink: 'Helps learners keep reading confidently when tests or textbooks use new words.',
    prerequisite: 'Week 4: Story Facts: Who, What & Where',
    lessonNote: {
      summary:
        'You do not need a dictionary every time you meet a brand-new word! Read the whole sentence again—neighboring words often act like friendly signposts whispering the meaning.',
      coreRules: [
        'Never freeze on one hard word; read to the end of the sentence first.',
        'Look for action clues (what someone did), feeling clues (happy, tired), or opposite words (but, instead).',
        'Try swapping in a simple word you already know—if the sentence still makes sense, you cracked the clue!'
      ],
      workedExamples: [
        {
          title: 'Cracking "famished"',
          problem: 'Sentence: "After playing football all afternoon, Sadiq was famished and ate two plates of jollof rice."',
          steps: [
            'Look at the clue after the word: "ate two plates of jollof rice".',
            'Swap in a simple guess: "very hungry".',
            'Check: "Sadiq was very hungry and ate two plates..." — makes total sense!'
          ],
          answer: 'famished = very hungry'
        },
        {
          title: 'Cracking "damp"',
          problem: 'Sentence: "The towel felt damp because the rain splashed through the window."',
          steps: [
            'Clue words: "rain splashed through the window".',
            'Guess: "slightly wet".',
            'Check: fits naturally!'
          ],
          answer: 'damp = slightly wet'
        }
      ],
      commonMistake: {
        wrong: 'Skipping the sentence immediately or asking for the answer without looking around the word.',
        right: 'Read one line before and one line after to gather clue words.',
        why: 'Writers almost always drop context hints close to new vocabulary.'
      },
      listenScript:
        'When you meet a brand-new word, read the whole sentence like a puzzle. Nearby words give you clues. Try swapping in a simple word you know and check if it makes sense.'
    },
    coachGuide: {
      materialsNeeded: ['5 mystery-word sentence strips', 'Blank paper for mini-dictionary'],
      timedSteps: [
        { phase: 'Warm-Up', minutes: 5, script: 'Cover one word in a familiar sentence and ask the learner to guess what word fits best.' },
        { phase: 'Mini-Lesson', minutes: 12, script: 'Walk through "famished" and "damp" showing how to test a swap word.' },
        { phase: 'Guided Practice', minutes: 13, script: 'Read 3 new sentences together; underline clue words and act out the meaning.' },
        { phase: 'Independent Try', minutes: 12, script: 'Solve the 4 practice drills using the swap-and-check trick.' },
        { phase: 'Exit Check & Wrap', minutes: 8, script: 'Run the Exit Quiz and add 2 new words to the learner’s personal word bank.' }
      ],
      stuckRescueTip: 'Offer two simple choices ("does it mean hot or very cold?") if the learner stalls on an open guess.',
      extensionChallenge: 'Use one new word from today in a funny spoken sentence about lunch.'
    },
    practiceDrills: [
      {
        id: 'pri_r5_p1',
        question: '"The kitten was timid and hid behind the sofa when visitors arrived." What does "timid" mean?',
        options: ['Loud', 'Shy and scared', 'Fast', 'Hungry'],
        answerIndex: 1,
        hint: 'Why would a kitten hide behind a sofa?',
        explanation: 'Hiding when visitors arrive shows the kitten felt shy and scared.'
      },
      {
        id: 'pri_r5_p2',
        question: '"We carried umbrellas because the sky looked gloomy and dark." "Gloomy" means:',
        options: ['Sunny and bright', 'Dark and cloudy', 'Tiny', 'Noisy'],
        answerIndex: 1,
        hint: 'Look at the neighbor word "dark".',
        explanation: 'Dark clouds and umbrellas tell us "gloomy" means dark and cloudy.'
      },
      {
        id: 'pri_r5_p3',
        question: '"Kemi was eager to open her birthday gift, bouncing up and down." "Eager" means:',
        options: ['Bored', 'Sleepy', 'Very excited', 'Angry'],
        answerIndex: 2,
        hint: 'Notice the action "bouncing up and down".',
        explanation: 'Bouncing shows excitement and wanting something right away.'
      },
      {
        id: 'pri_r5_p4',
        question: 'What is the FIRST thing to do when you meet a tricky word in a story?',
        options: ['Stop reading', 'Read the rest of the sentence for clues', 'Rip the page', 'Guess by the first letter only'],
        answerIndex: 1,
        hint: 'Clues sit right beside the word.',
        explanation: 'Reading the whole sentence reveals context clues.'
      }
    ],
    exitQuiz: [
      {
        id: 'pri_r5_e1',
        question: '"The enormous elephant towered over the small goat." What does "enormous" mean?',
        options: ['Very small', 'Very big', 'Very blue', 'Very slow'],
        answerIndex: 1,
        explanation: 'Towering over a small goat shows the elephant is very big.'
      },
      {
        id: 'pri_r5_e2',
        question: '"After running five laps, I took a sip from my chilled water bottle." "Chilled" means:',
        options: ['Boiling hot', 'Cool and cold', 'Empty', 'Heavy'],
        answerIndex: 1,
        explanation: 'After running, people enjoy cool/cold water.'
      },
      {
        id: 'pri_r5_e3',
        question: '"Even though the box looked sturdy, its bottom tore easily." Clue word "Even though" shows sturdy means:',
        options: ['Weak', 'Strong', 'Tiny', 'Lost'],
        answerIndex: 1,
        explanation: '"Even though" signals an opposite: it looked strong, yet tore easily.'
      },
      {
        id: 'pri_r5_e4',
        question: 'Which swap trick checks your meaning guess?',
        options: ['Count the vowels', 'Replace the word with your simple guess and re-read', 'Spell it backward', 'Skip the whole paragraph'],
        answerIndex: 1,
        explanation: 'Substituting your guess confirms whether the sentence still makes sense.'
      }
    ],
    parentTip: {
      title: 'Word of the Day Jar',
      activity: 'Pick one cool new word you hear at home or on TV (like "cheerful", "sturdy", or "chilly") and challenge everyone at dinner to sneak it into a sentence once.',
      praisePrompt: '“You used the clues around the word like a pro—no guessing needed!”'
    }
  },
  {
    id: 'pri_read_w6',
    band: 'primary',
    track: 'reading',
    week: 6,
    level: 'Level 3',
    originClass: 'Primary 3',
    estimatedMinutes: 50,
    title: 'Retelling & Simple Paragraph Writing',
    objective: 'Retell a story in order (Beginning, Middle, End) and write a clear 3-sentence answer.',
    classworkLink: 'Prepares learners to write full composition sentences and classwork explanations cleanly.',
    prerequisite: 'Week 5: Context Clues & New Words',
    lessonNote: {
      summary:
        'A neat mini-paragraph tells a clear beginning, middle, and end—just like three puzzle pieces snapping together! When answering school questions, use full sentences so your reader knows your exact idea.',
      coreRules: [
        'Beginning: Introduce who and where.',
        'Middle: Share what happened or the main problem.',
        'End: Show how it finished or what was learned.',
        'Start every sentence with a capital letter, leave finger spaces between words, and end with a full stop.'
      ],
      workedExamples: [
        {
          title: '3-Sentence Retell',
          problem: 'Turn notes ("Dami forgot umbrella / rained / shared aunt’s scarf") into a clean mini-paragraph.',
          steps: [
            'Beginning: "Yesterday, Dami walked home from school without an umbrella."',
            'Middle: "Halfway home, cool rain started falling fast."',
            'End: "Thankfully, her aunt met her at the corner and shared a wide umbrella."'
          ],
          answer: '3 clear, ordered sentences with capitals and full stops.'
        },
        {
          title: 'Fixing a Run-On Sentence',
          problem: 'Break up: "bisi woke up early and then she brushed her teeth and then she ate yam"',
          steps: [
            'Spot the three actions: woke up, brushed teeth, ate yam.',
            'Remove the repeated "and then" words.',
            'Write clean capitals and full stops: "Bisi woke up early. Next, she brushed her teeth. Finally, she ate yam."'
          ],
          answer: 'Three short, neat sentences with clear time words.'
        }
      ],
      commonMistake: {
        wrong: 'Writing one long string using "and then... and then..." with zero full stops.',
        right: 'Break each event into its own neat sentence ending in a full stop.',
        why: 'Short, complete sentences are easier to read and earn full marks.'
      },
      listenScript:
        'Every great story has three parts: Beginning, Middle, and End. Start each sentence with a capital letter, keep clean finger spaces, and finish with a full stop.'
    },
    coachGuide: {
      materialsNeeded: ['3-box story map (Beginning / Middle / End)', 'Ruled notebook & pencil'],
      timedSteps: [
        { phase: 'Warm-Up', minutes: 5, script: 'Retell a favorite cartoon or weekend event using just 3 fingers: First, Next, Finally.' },
        { phase: 'Mini-Lesson', minutes: 12, script: 'Build a 3-box story map for Dami’s rainy walk together.' },
        { phase: 'Guided Practice', minutes: 13, script: 'Help the learner turn 3 bullet ideas into 3 full, punctuated sentences.' },
        { phase: 'Independent Try', minutes: 12, script: 'Complete the 4 practice drills and self-check one written sentence.' },
        { phase: 'Exit Check & Wrap', minutes: 8, script: 'Complete the Week 6 Exit Quiz—celebrate graduating Primary Reading Reset!' }
      ],
      stuckRescueTip: 'Let the learner say the sentence aloud first and count words on their fingers before writing a single letter.',
      extensionChallenge: 'Draw 3 small comic boxes above the paragraph for Beginning, Middle, and End.'
    },
    practiceDrills: [
      {
        id: 'pri_r6_p1',
        question: 'Which order shows the right flow of a story?',
        options: ['End -> Beginning -> Middle', 'Beginning -> Middle -> End', 'Middle -> End -> Beginning', 'End -> End -> Start'],
        answerIndex: 1,
        hint: 'Start where things begin.',
        explanation: 'Stories flow cleanly from Beginning to Middle to End.'
      },
      {
        id: 'pri_r6_p2',
        question: 'Which answer is a COMPLETE sentence to "What is your favorite fruit?"',
        options: ['mango', 'because sweet', 'My favorite fruit is mango.', 'eating mango'],
        answerIndex: 2,
        hint: 'Look for a capital letter, full thought, and full stop.',
        explanation: '"My favorite fruit is mango." expresses a complete thought cleanly.'
      },
      {
        id: 'pri_r6_p3',
        question: 'Which transition word works best for the LAST part of a story?',
        options: ['First', 'Finally', 'Suddenly', 'Once'],
        answerIndex: 1,
        hint: 'Pick the word meaning "at the end".',
        explanation: '"Finally" signals the closing event.'
      },
      {
        id: 'pri_r6_p4',
        question: 'What quick check keeps handwriting neat between words?',
        options: ['No spaces', 'One finger space between words', 'All capital letters', 'Write backwards'],
        answerIndex: 1,
        hint: 'Use your helper finger!',
        explanation: 'Finger spaces keep every word clear and easy to read.'
      }
    ],
    exitQuiz: [
      {
        id: 'pri_r6_e1',
        question: 'Which sentence belongs in the BEGINNING of a story?',
        options: ['Finally, everyone cheered.', 'One sunny morning, Bola packed her bag for the zoo.', 'Next, the monkey grabbed a banana.', 'In the end, they drove home happily.'],
        answerIndex: 1,
        explanation: 'It introduces who (Bola), when (one sunny morning), and where (going to the zoo).'
      },
      {
        id: 'pri_r6_e2',
        question: 'Which sentence is punctuated correctly?',
        options: ['the boy helped his mother.', 'The boy helped his mother.', 'the boy helped his mother', 'The boy, helped his mother'],
        answerIndex: 1,
        explanation: 'Starts with capital T and ends cleanly with a full stop.'
      },
      {
        id: 'pri_r6_e3',
        question: 'What helps fix a giant "and then... and then..." sentence?',
        options: ['Add more "and"', 'Break it into shorter sentences with full stops', 'Remove all vowels', 'Write smaller'],
        answerIndex: 1,
        explanation: 'Full stops separate ideas into crisp, readable sentences.'
      },
      {
        id: 'pri_r6_e4',
        question: 'A good 3-sentence retell includes:',
        options: ['Only the ending', 'Only the characters’ names', 'Beginning, Middle, and End in order', 'Random words'],
        answerIndex: 2,
        explanation: 'All three story parts give a complete, clear retell.'
      }
    ],
    parentTip: {
      title: 'Three-Finger Bedtime Story',
      activity: 'Before sleep, ask your child to retell their day on 3 fingers: First (morning), Next (afternoon), Finally (evening). Celebrate completing all 6 weeks of Reading Reset!',
      praisePrompt: '“Look how clearly you put your whole story in order—you are a confident reader!”'
    }
  },

  // ======================== PRIMARY BASIC MATHS (WEEKS 1–6) ========================
  {
    id: 'pri_math_w1',
    band: 'primary',
    track: 'maths',
    week: 1,
    level: 'Level 1',
    originClass: 'Primary 1',
    estimatedMinutes: 45,
    title: 'Counting, Place Value & Number Bonds',
    objective: 'Read and split 2- and 3-digit numbers into Hundreds, Tens, and Ones, and master bonds to 10.',
    classworkLink: 'Makes addition, subtraction, and reading naira amounts fast and mistake-free.',
    lessonNote: {
      summary:
        'Where a digit sits tells you how much it is worth! The digit 4 means just 4 ones in 14, but it means 40 (four bundles of ten) in 41. Knowing number pairs that make 10 (like 7 + 3) speeds up every future maths sum.',
      coreRules: [
        'Always read columns from right to left for place value: Ones (O), Tens (T), Hundreds (H).',
        '10 Ones bundle into 1 Ten; 10 Tens bundle into 1 Hundred.',
        'Lock the magic Bonds to 10: 1+9, 2+8, 3+7, 4+6, 5+5.'
      ],
      workedExamples: [
        {
          title: 'Splitting 348 into Place Value',
          problem: 'What is the value of each digit in 348?',
          steps: [
            '3 sits in the Hundreds spot -> 300.',
            '4 sits in the Tens spot -> 40.',
            '8 sits in the Ones spot -> 8.',
            'Check: 300 + 40 + 8 = 348.'
          ],
          answer: '3 Hundreds, 4 Tens, 8 Ones'
        },
        {
          title: 'Fast Bond to 10',
          problem: 'Find the missing partner: 7 + __ = 10',
          steps: ['Hold up 7 fingers.', 'Count the folded fingers left to reach 10: 3.'],
          answer: '3'
        }
      ],
      commonMistake: {
        wrong: 'Saying the value of 5 in 52 is "5".',
        right: 'Check the column: 5 is in the Tens column, so its value is 50.',
        why: 'Position decides value, not just how the digit looks.'
      },
      listenScript:
        'Place value tells us the power of each digit. In three hundred and forty-eight, three means three hundred, four means forty, and eight means eight ones.'
    },
    coachGuide: {
      materialsNeeded: ['Straws, toothpicks, or bottle caps grouped in tens', 'H-T-O grid drawn on paper'],
      timedSteps: [
        { phase: 'Warm-Up', minutes: 5, script: 'Call out a number 1–9; learner snaps back its partner to make 10.' },
        { phase: 'Mini-Lesson', minutes: 10, script: 'Show 10 loose caps tied into 1 "Ten bundle", then place 3 bundles and 4 loose caps in T-O columns to make 34.' },
        { phase: 'Guided Practice', minutes: 12, script: 'Expand 4 numbers together (e.g., 265 = 200 + 60 + 5).' },
        { phase: 'Independent Try', minutes: 10, script: 'Complete the 4 practice drills.' },
        { phase: 'Exit Check & Wrap', minutes: 8, script: 'Run the Exit Quiz and celebrate clean H-T-O mastery.' }
      ],
      stuckRescueTip: 'Always write H, T, O directly above digits before asking for values.',
      extensionChallenge: 'Compare 409 and 490—which number has more Tens and why?'
    },
    practiceDrills: [
      {
        id: 'pri_m1_p1',
        question: 'What is the value of the digit 6 in 264?',
        options: ['6', '60', '600', '26'],
        answerIndex: 1,
        hint: '6 sits in the middle (Tens) column.',
        explanation: '6 Tens equals 60.'
      },
      {
        id: 'pri_m1_p2',
        question: 'Which number equals 400 + 30 + 5?',
        options: ['435', '453', '345', '4035'],
        answerIndex: 0,
        hint: 'Place 4 in Hundreds, 3 in Tens, 5 in Ones.',
        explanation: '400 + 30 + 5 = 435.'
      },
      {
        id: 'pri_m1_p3',
        question: 'Find the missing partner to make 10:  8 + __ = 10',
        options: ['1', '2', '3', '4'],
        answerIndex: 1,
        hint: 'Count up from 8: nine, ten.',
        explanation: '8 + 2 = 10.'
      },
      {
        id: 'pri_m1_p4',
        question: 'Which number is BIGGER: 308 or 299?',
        options: ['299', '308', 'They are equal', 'Cannot tell'],
        answerIndex: 1,
        hint: 'Compare the Hundreds digit first!',
        explanation: '3 Hundreds (308) is greater than 2 Hundreds (299).'
      }
    ],
    exitQuiz: [
      {
        id: 'pri_m1_e1',
        question: 'How many Tens are in 70?',
        options: ['0', '7', '17', '70'],
        answerIndex: 1,
        explanation: '7 bundles of 10 make 70.'
      },
      {
        id: 'pri_m1_e2',
        question: 'What is 500 + 0 + 9?',
        options: ['59', '590', '509', '905'],
        answerIndex: 2,
        explanation: 'Zero holds the Tens place cleanly: 509.'
      },
      {
        id: 'pri_m1_e3',
        question: 'Which pair makes 10?',
        options: ['6 + 3', '4 + 6', '5 + 4', '7 + 2'],
        answerIndex: 1,
        explanation: '4 + 6 = 10.'
      },
      {
        id: 'pri_m1_e4',
        question: 'In 812, which digit sits in the Hundreds spot?',
        options: ['1', '2', '8', '12'],
        answerIndex: 2,
        explanation: '8 is in the Hundreds position (worth 800).'
      }
    ],
    parentTip: {
      title: 'Naira Note Place Value',
      activity: 'Use clean ₦100 and ₦10 notes (or draw paper money). Ask your child to build ₦240 using the fewest notes: two ₦100s and four ₦10s!',
      praisePrompt: '“You spotted the Tens and Hundreds straight away—super sharp!”'
    }
  },
  {
    id: 'pri_math_w2',
    band: 'primary',
    track: 'maths',
    week: 2,
    level: 'Level 1',
    originClass: 'Primary 2',
    estimatedMinutes: 45,
    title: 'Addition with Carrying (Regrouping)',
    objective: 'Add 2- and 3-digit numbers neatly in columns by carrying 10 ones into 1 ten.',
    classworkLink: 'Used every day for adding scores, shopping totals, and school maths tests.',
    prerequisite: 'Week 1: Counting, Place Value & Number Bonds',
    lessonNote: {
      summary:
        'Each column can only hold one digit (0 to 9). Whenever a column adds up to 10 or more, write down the Ones digit and carry the Ten neatly up into the next column!',
      coreRules: [
        'Line up Ones under Ones, Tens under Tens, Hundreds under Hundreds.',
        'Always start adding from the RIGHT (Ones column).',
        'When Ones add to 13, write 3 in the Ones box and carry small +1 to the top of the Tens column.',
        'Do not forget to add that carried +1!'
      ],
      workedExamples: [
        {
          title: 'Adding 47 + 28',
          problem: 'Calculate 47 + 28',
          steps: [
            'Ones: 7 + 8 = 15. Write 5, carry +1 to Tens.',
            'Tens: 4 + 2 + 1 (carried) = 7.',
            'Read result: 75.'
          ],
          answer: '75'
        },
        {
          title: 'Adding 165 + 48',
          problem: 'Calculate 165 + 48',
          steps: [
            'Ones: 5 + 8 = 13 -> write 3, carry +1 to Tens.',
            'Tens: 6 + 4 + 1 = 11 -> write 1, carry +1 to Hundreds.',
            'Hundreds: 1 + 1 = 2.'
          ],
          answer: '213'
        }
      ],
      commonMistake: {
        wrong: 'Writing "15" inside the Ones column (47 + 28 = 615).',
        right: 'Write only the 5 and carry the 1 ten over to the Tens column.',
        why: 'Only single digits belong in each place-value column.'
      },
      listenScript:
        'Line up your columns neatly and start from the right. If the Ones make ten or more, write the Ones digit and carry one up to the Tens—and remember to add it!'
    },
    coachGuide: {
      materialsNeeded: ['Ruled notebook with T-O / H-T-O boxes', 'Pencil'],
      timedSteps: [
        { phase: 'Warm-Up', minutes: 5, script: 'Quick bonds to 10 plus 3 mental sums (e.g., 9 + 4, 8 + 5, 7 + 6).' },
        { phase: 'Mini-Lesson', minutes: 10, script: 'Demonstrate 47 + 28 step-by-step, circling the carried +1 in orange.' },
        { phase: 'Guided Practice', minutes: 12, script: 'Solve 3 two-digit and 1 three-digit sum together with neat column alignment.' },
        { phase: 'Independent Try', minutes: 10, script: 'Learner solves the 4 practice drills cleanly.' },
        { phase: 'Exit Check & Wrap', minutes: 8, script: 'Run the Exit Quiz and praise neat carrying habits.' }
      ],
      stuckRescueTip: 'Turn lined paper sideways so vertical lines form neat ready-made place-value columns!',
      extensionChallenge: 'Estimate first: "Is 49 + 32 closer to 70 or 80?" then check exact sum.'
    },
    practiceDrills: [
      {
        id: 'pri_m2_p1',
        question: 'Add:  36 + 27',
        options: ['53', '63', '513', '61'],
        answerIndex: 1,
        hint: '6 + 7 = 13: write 3, carry 1 to Tens.',
        explanation: '36 + 27 = 63.'
      },
      {
        id: 'pri_m2_p2',
        question: 'Add:  58 + 14',
        options: ['62', '72', '612', '74'],
        answerIndex: 1,
        hint: '8 + 4 = 12 -> write 2, carry 1.',
        explanation: '5 + 1 + 1 = 7 Tens -> 72.'
      },
      {
        id: 'pri_m2_p3',
        question: 'When adding 29 + 15, which column do you add FIRST?',
        options: ['Hundreds', 'Tens', 'Ones (right side)', 'Either side'],
        answerIndex: 2,
        hint: 'Always begin on the right so carrying works cleanly.',
        explanation: 'Start with the Ones column (9 + 5).'
      },
      {
        id: 'pri_m2_p4',
        question: 'Add:  145 + 38',
        options: ['173', '183', '1713', '193'],
        answerIndex: 1,
        hint: '5 + 8 = 13 -> write 3, carry 1.',
        explanation: '4 + 3 + 1 = 8 Tens -> 183.'
      }
    ],
    exitQuiz: [
      {
        id: 'pri_m2_e1',
        question: 'Calculate:  49 + 26',
        options: ['65', '75', '615', '74'],
        answerIndex: 1,
        explanation: '9 + 6 = 15 (write 5, carry 1); 4 + 2 + 1 = 7 -> 75.'
      },
      {
        id: 'pri_m2_e2',
        question: 'Calculate:  67 + 18',
        options: ['75', '85', '84', '715'],
        answerIndex: 1,
        explanation: '7 + 8 = 15 (write 5, carry 1); 6 + 1 + 1 = 8 -> 85.'
      },
      {
        id: 'pri_m2_e3',
        question: 'Ada has ₦125 and gets ₦47 more. How much does she have now?',
        options: ['₦162', '₦172', '₦1612', '₦182'],
        answerIndex: 1,
        explanation: '125 + 47 = ₦172.'
      },
      {
        id: 'pri_m2_e4',
        question: 'If you forget to add the carried 1 in 38 + 25, what wrong answer do you get?',
        options: ['63', '53', '65', '73'],
        answerIndex: 1,
        explanation: 'Forgetting the carried 1 gives 53 instead of the right answer 63.'
      }
    ],
    parentTip: {
      title: 'Quick Shop Total',
      activity: 'Let your child add two small items mentally or on scrap paper (e.g., biscuit ₦45 + sweet ₦28) and check the receipt together.',
      praisePrompt: '“You remembered to carry AND add that extra ten—brilliant work!”'
    }
  },
  {
    id: 'pri_math_w3',
    band: 'primary',
    track: 'maths',
    week: 3,
    level: 'Level 2',
    originClass: 'Primary 2',
    estimatedMinutes: 50,
    title: 'Subtraction with Borrowing (Regrouping)',
    objective: 'Subtract 2- and 3-digit numbers accurately by borrowing 1 ten (10 ones) when the top digit is smaller.',
    classworkLink: 'Essential for finding shop change, remaining items, and classwork subtraction.',
    prerequisite: 'Week 2: Addition with Carrying',
    lessonNote: {
      summary:
        'You cannot take a bigger number away from a smaller top digit in a column—never flip the bottom minus top! Instead, knock on the Tens door next to you, borrow 1 Ten (which turns into 10 Ones), and subtract cleanly.',
      coreRules: [
        'Line up columns and start at the RIGHT (Ones column).',
        'If Top >= Bottom, subtract directly.',
        'If Top < Bottom, cross out the Tens digit, reduce it by 1, and add 10 to the top Ones digit.',
        'Quick check: add your Answer + Bottom number — it should equal the Top number!'
      ],
      workedExamples: [
        {
          title: 'Solving 52 − 27',
          problem: 'Calculate 52 − 27',
          steps: [
            'Ones: 2 − 7 is too small. Borrow 1 ten from 5 (5 becomes 4).',
            '2 ones + 10 = 12 ones. Now 12 − 7 = 5.',
            'Tens: 4 − 2 = 2.',
            'Check: 25 + 27 = 52 ✓'
          ],
          answer: '25'
        },
        {
          title: 'Solving 70 − 24',
          problem: 'Calculate 70 − 24',
          steps: [
            'Ones: 0 − 4 needs borrowing. 7 becomes 6, 0 becomes 10.',
            '10 − 4 = 6. Tens: 6 − 2 = 4.',
            'Check: 46 + 24 = 70 ✓'
          ],
          answer: '46'
        }
      ],
      commonMistake: {
        wrong: 'Flipping upside down in 52 − 27 (doing 7 − 2 = 5 -> getting 35).',
        right: 'Borrow 1 ten so 2 becomes 12, then compute 12 − 7 = 5.',
        why: 'Subtraction order matters: always subtract bottom from top.'
      },
      listenScript:
        'More on top, no need to stop. More on the floor, go next door and borrow ten more! Always check your answer by adding back up.'
    },
    coachGuide: {
      materialsNeeded: ['Straws/bundles of ten', 'Ruled notebook'],
      timedSteps: [
        { phase: 'Warm-Up', minutes: 5, script: 'Practice 10 − 3, 12 − 5, 14 − 8 mentally.' },
        { phase: 'Mini-Lesson', minutes: 12, script: 'Physically untie one Ten bundle into 10 loose straws for 52 − 27 so borrowing feels concrete.' },
        { phase: 'Guided Practice', minutes: 13, script: 'Solve 3 borrowing sums together and ALWAYS run the addition check.' },
        { phase: 'Independent Try', minutes: 12, script: 'Solve the 4 practice drills.' },
        { phase: 'Exit Check & Wrap', minutes: 8, script: 'Complete the Exit Quiz and celebrate zero flip-errors.' }
      ],
      stuckRescueTip: 'Chant the rhyme gently: "More on the floor? Go next door, borrow 1 ten to make 10 more!"',
      extensionChallenge: 'Try finding change from ₦100 when buying a book for ₦65.'
    },
    practiceDrills: [
      {
        id: 'pri_m3_p1',
        question: 'Subtract:  43 − 18',
        options: ['35', '25', '31', '26'],
        answerIndex: 1,
        hint: 'Borrow 1 ten from 4 so 3 becomes 13.',
        explanation: '13 − 8 = 5; 3 − 1 = 2 -> 25.'
      },
      {
        id: 'pri_m3_p2',
        question: 'Subtract:  60 − 25',
        options: ['45', '35', '40', '30'],
        answerIndex: 1,
        hint: '6 becomes 5, and 0 becomes 10.',
        explanation: '10 − 5 = 5; 5 − 2 = 3 -> 35.'
      },
      {
        id: 'pri_m3_p3',
        question: 'What quick check proves 52 − 27 = 25 is right?',
        options: ['52 + 27', '25 + 27 = 52', '27 − 25', '52 − 25 = 10'],
        answerIndex: 1,
        hint: 'Add the answer back to the bottom number.',
        explanation: '25 + 27 = 52 confirms the subtraction is exact.'
      },
      {
        id: 'pri_m3_p4',
        question: 'Uche had ₦84 and spent ₦39. How much change is left?',
        options: ['₦55', '₦45', '₦53', '₦43'],
        answerIndex: 1,
        hint: '14 − 9 = 5, and remember 8 became 7.',
        explanation: '7 − 3 = 4 Tens -> ₦45.'
      }
    ],
    exitQuiz: [
      {
        id: 'pri_m3_e1',
        question: 'Calculate:  71 − 36',
        options: ['45', '35', '47', '34'],
        answerIndex: 1,
        explanation: '11 − 6 = 5; 6 − 3 = 3 -> 35.'
      },
      {
        id: 'pri_m3_e2',
        question: 'Calculate:  90 − 47',
        options: ['53', '43', '57', '47'],
        answerIndex: 1,
        explanation: '10 − 7 = 3; 8 − 4 = 4 -> 43.'
      },
      {
        id: 'pri_m3_e3',
        question: 'In 52 − 19, after borrowing 1 ten from 5, what do the top digits become?',
        options: ['4 and 12', '5 and 12', '4 and 2', '6 and 12'],
        answerIndex: 0,
        explanation: '5 drops to 4, and 2 gains 10 to become 12.'
      },
      {
        id: 'pri_m3_e4',
        question: 'A class has 63 pupils. 28 go out for sports. How many stay inside?',
        options: ['45', '35', '31', '41'],
        answerIndex: 1,
        explanation: '63 − 28 = 35 pupils.'
      }
    ],
    parentTip: {
      title: 'Be the Shopkeeper',
      activity: 'Pretend a snack costs ₦35 and hand over ₦50. Ask your child to work out the change and verify it by counting back up to ₦50.',
      praisePrompt: '“You borrowed neatly AND checked your own answer—awesome!”'
    }
  },
  {
    id: 'pri_math_w4',
    band: 'primary',
    track: 'maths',
    week: 4,
    level: 'Level 2',
    originClass: 'Primary 2',
    estimatedMinutes: 50,
    title: 'Multiplication Tables & Grouping',
    objective: 'Understand multiplication as equal groups and recall 2×, 3×, 4×, 5×, and 10× tables smoothly.',
    classworkLink: 'Speeds up division, fractions, area, and word problems across all Primary grades.',
    prerequisite: 'Week 2: Addition with Carrying',
    lessonNote: {
      summary:
        'Multiplication is simply fast repeated adding of equal groups! Instead of adding 5 + 5 + 5 + 5 slowly, we write 4 × 5 = 20 ("four groups of five").',
      coreRules: [
        'Skip-count smoothly: 2s (2, 4, 6...), 5s (5, 10, 15...), 10s (10, 20, 30...).',
        'Order does not change the answer: 3 × 4 gives the same total as 4 × 3 (12).',
        'Anything times 0 is 0; anything times 1 stays itself.'
      ],
      workedExamples: [
        {
          title: 'Equal baskets of oranges',
          problem: 'There are 4 baskets with 3 oranges in each. How many oranges total?',
          steps: [
            'Draw 4 circles with 3 dots in each.',
            'Skip-count by 3s: 3, 6, 9, 12.',
            'Write as multiplication: 4 × 3 = 12.'
          ],
          answer: '12 oranges'
        },
        {
          title: 'Using 5× skip counting',
          problem: 'What is 6 × 5?',
          steps: ['Count by 5s on 6 fingers: 5, 10, 15, 20, 25, 30.'],
          answer: '30'
        }
      ],
      commonMistake: {
        wrong: 'Confusing × with + (saying 3 × 4 = 7).',
        right: 'Read × aloud as "groups of": 3 groups of 4 = 4 + 4 + 4 = 12.',
        why: 'Words anchor the real meaning of the symbol.'
      },
      listenScript:
        'Multiplication means equal groups. Three times four means three groups of four: four, eight, twelve! Skip-counting by twos, fives, and tens makes tables super fun.'
    },
    coachGuide: {
      materialsNeeded: ['Counters or beans', '2×, 3×, 5×, 10× skip-count chart'],
      timedSteps: [
        { phase: 'Warm-Up', minutes: 5, script: 'Clap and skip-count together by 2s to 20 and by 5s to 50.' },
        { phase: 'Mini-Lesson', minutes: 12, script: 'Build 3 rows of 4 beans (array) and rotate paper to prove 3 × 4 = 4 × 3.' },
        { phase: 'Guided Practice', minutes: 13, script: 'Solve 5 rapid facts mixing 2×, 3×, 5×, and 10×.' },
        { phase: 'Independent Try', minutes: 12, script: 'Complete the 4 practice drills.' },
        { phase: 'Exit Check & Wrap', minutes: 8, script: 'Run the Exit Quiz and circle two facts to practice during the week.' }
      ],
      stuckRescueTip: 'For 4× facts, teach the "double-double" trick (4 × 6 -> double 6 is 12, double 12 is 24!).',
      extensionChallenge: 'How many legs do 7 chickens have? Write it as a multiplication sentence.'
    },
    practiceDrills: [
      {
        id: 'pri_m4_p1',
        question: 'Which multiplication matches  5 + 5 + 5 + 5 ?',
        options: ['5 × 3', '4 × 5', '4 + 5', '5 × 5'],
        answerIndex: 1,
        hint: 'Count how many groups of 5 you see.',
        explanation: 'There are 4 equal groups of 5, which is 4 × 5 = 20.'
      },
      {
        id: 'pri_m4_p2',
        question: 'What is 3 × 6?',
        options: ['9', '12', '18', '21'],
        answerIndex: 2,
        hint: '6 + 6 + 6 = ?',
        explanation: '3 groups of 6 equals 18.'
      },
      {
        id: 'pri_m4_p3',
        question: 'Which fact gives the exact same answer as 2 × 7?',
        options: ['7 × 2', '7 + 2', '2 × 5', '7 × 7'],
        answerIndex: 0,
        hint: 'Swapping order keeps the total the same.',
        explanation: '2 × 7 = 14 and 7 × 2 = 14.'
      },
      {
        id: 'pri_m4_p4',
        question: 'A pack has 10 pencils. How many pencils are in 4 packs?',
        options: ['14', '30', '40', '44'],
        answerIndex: 2,
        hint: 'Count by 10s four times.',
        explanation: '4 × 10 = 40 pencils.'
      }
    ],
    exitQuiz: [
      {
        id: 'pri_m4_e1',
        question: 'What is 5 × 7?',
        options: ['12', '30', '35', '40'],
        answerIndex: 2,
        explanation: 'Counting by 5s seven times gives 35.'
      },
      {
        id: 'pri_m4_e2',
        question: 'What is 4 × 4?',
        options: ['8', '12', '16', '20'],
        answerIndex: 2,
        explanation: 'Double 4 is 8, double 8 is 16.'
      },
      {
        id: 'pri_m4_e3',
        question: 'What is 9 × 0?',
        options: ['9', '0', '1', '90'],
        answerIndex: 1,
        explanation: 'Nine groups of zero is still zero.'
      },
      {
        id: 'pri_m4_e4',
        question: 'Each stool has 3 legs. How many legs do 5 stools have?',
        options: ['8', '12', '15', '18'],
        answerIndex: 2,
        explanation: '5 × 3 = 15 legs.'
      }
    ],
    parentTip: {
      title: 'Staircase Skip-Count',
      activity: 'Count by 2s, 5s, or 10s while climbing stairs or walking to the car. Quick 60-second bursts build lifelong times-table speed!',
      praisePrompt: '“You skipped straight to the answer without needing to count every single dot!”'
    }
  },
  {
    id: 'pri_math_w5',
    band: 'primary',
    track: 'maths',
    week: 5,
    level: 'Level 3',
    originClass: 'Primary 3',
    estimatedMinutes: 50,
    title: 'Fair Sharing (Division) & Halves/Quarters',
    objective: 'Share quantities equally (division) and spot simple fractions: half (½) and quarter (¼).',
    classworkLink: 'Builds strong visual understanding before JSS fractions and decimals.',
    prerequisite: 'Week 4: Multiplication Tables & Grouping',
    lessonNote: {
      summary:
        'Division means fair sharing so everyone gets the EXACT same amount! Fractions work the same way: cutting one whole shape or number into equal pieces (half = 2 equal parts, quarter = 4 equal parts).',
      coreRules: [
        'Divide (÷) is the opposite twin of multiply (×): since 3 × 4 = 12, then 12 ÷ 3 = 4.',
        'One half (½) splits a whole into 2 equal parts (half of 10 is 5).',
        'One quarter (¼) splits a whole into 4 equal parts (quarter of 8 is 2).'
      ],
      workedExamples: [
        {
          title: 'Sharing biscuits fairly',
          problem: 'Share 15 biscuits equally among 3 friends.',
          steps: [
            'Write 15 ÷ 3 = ?',
            'Ask the multiplication twin: "3 times what makes 15?" -> 3 × 5 = 15.',
            'Each friend gets 5 biscuits.'
          ],
          answer: '5 biscuits each'
        },
        {
          title: 'Finding a quarter',
          problem: 'What is ¼ of 12 mangoes?',
          steps: ['Split 12 into 4 equal shares: 12 ÷ 4 = 3.'],
          answer: '3 mangoes'
        }
      ],
      commonMistake: {
        wrong: 'Calling unequal pieces "halves".',
        right: 'Check that EVERY piece or share is the exact same size.',
        why: 'Fractions and fair sharing only work with equal parts.'
      },
      listenScript:
        'Division is fair sharing! Twelve divided by three asks: three times what equals twelve? Four! And fractions simply mean equal pieces of one whole.'
    },
    coachGuide: {
      materialsNeeded: ['12–16 counters', 'Paper circles/rectangles to fold into ½ and ¼'],
      timedSteps: [
        { phase: 'Warm-Up', minutes: 5, script: 'Hand learner 8 counters and ask them to share equally between 2 plates.' },
        { phase: 'Mini-Lesson', minutes: 12, script: 'Fold a paper strip in half (½), then fold again to show 4 equal quarters (¼).' },
        { phase: 'Guided Practice', minutes: 13, script: 'Link 3 multiplication facts to their division twins (e.g., 4 × 5 = 20 -> 20 ÷ 4 = 5).' },
        { phase: 'Independent Try', minutes: 12, script: 'Complete the 4 practice drills.' },
        { phase: 'Exit Check & Wrap', minutes: 8, script: 'Complete the Exit Quiz.' }
      ],
      stuckRescueTip: 'Deal counters one-by-one like playing cards ("one for you, one for me") until zero remain.',
      extensionChallenge: 'If half a cake is left, how many quarters is that equal to? (2/4)'
    },
    practiceDrills: [
      {
        id: 'pri_m5_p1',
        question: 'Share 18 sweets equally among 3 children. How many does each get?',
        options: ['4', '5', '6', '9'],
        answerIndex: 2,
        hint: 'Ask: 3 × __ = 18?',
        explanation: '18 ÷ 3 = 6 sweets each.'
      },
      {
        id: 'pri_m5_p2',
        question: 'What is ½ (half) of 16?',
        options: ['4', '6', '8', '10'],
        answerIndex: 2,
        hint: 'Split 16 into 2 equal groups.',
        explanation: '16 ÷ 2 = 8.'
      },
      {
        id: 'pri_m5_p3',
        question: 'What is ¼ (one quarter) of 20?',
        options: ['4', '5', '10', '16'],
        answerIndex: 1,
        hint: 'Share 20 into 4 equal parts.',
        explanation: '20 ÷ 4 = 5.'
      },
      {
        id: 'pri_m5_p4',
        question: 'If a bread loaf is cut into 2 very unequal pieces, are they true halves?',
        options: ['Yes, always', 'No, halves must be equal', 'Only on Mondays', 'Only if toasted'],
        answerIndex: 1,
        hint: 'Fractions require fair equal sizing.',
        explanation: 'Halves must be exactly equal in size.'
      }
    ],
    exitQuiz: [
      {
        id: 'pri_m5_e1',
        question: 'Calculate:  24 ÷ 4',
        options: ['4', '5', '6', '8'],
        answerIndex: 2,
        explanation: '4 × 6 = 24, so 24 ÷ 4 = 6.'
      },
      {
        id: 'pri_m5_e2',
        question: 'Which fraction means ONE out of FOUR equal parts?',
        options: ['½', '⅓', '¼', '¾'],
        answerIndex: 2,
        explanation: '¼ stands for one quarter.'
      },
      {
        id: 'pri_m5_e3',
        question: 'Half of ₦100 is:',
        options: ['₦20', '₦25', '₦40', '₦50'],
        answerIndex: 3,
        explanation: '₦100 ÷ 2 = ₦50.'
      },
      {
        id: 'pri_m5_e4',
        question: 'Which multiplication twin checks 30 ÷ 5 = 6?',
        options: ['5 + 6 = 11', '5 × 6 = 30', '30 − 6 = 24', '6 − 5 = 1'],
        answerIndex: 1,
        explanation: '5 × 6 = 30 verifies the division.'
      }
    ],
    parentTip: {
      title: 'Fair Snack Slice',
      activity: 'When slicing an orange or meat pie, ask your child: "How do we share this into halves? Now quarters?" Letting them check equal sizes makes fractions stick for life.',
      praisePrompt: '“Fair and exact! You connected dividing right back to your times tables!”'
    }
  },
  {
    id: 'pri_math_w6',
    band: 'primary',
    track: 'maths',
    week: 6,
    level: 'Level 3',
    originClass: 'Primary 3',
    estimatedMinutes: 50,
    title: 'Naira Money & Everyday Word Problems',
    objective: 'Turn short word stories into the right number sentence (+, −, ×, or ÷) and solve cleanly.',
    classworkLink: 'Pulls all 6 weeks together so learners read test word problems calmly without guessing operations.',
    prerequisite: 'Weeks 1–5 (Add, Subtract, Multiply, Divide)',
    lessonNote: {
      summary:
        'A word problem is just a tiny story hiding ONE maths step. Read it twice, look for clue actions (joining together, taking away, equal packs, or fair sharing), write your number sentence, then solve and label your answer.',
      coreRules: [
        'Total / altogether / bought more -> ADD (+).',
        'Left / change / difference / gave away -> SUBTRACT (−).',
        'Each pack has... / equal groups -> MULTIPLY (×).',
        'Shared equally / each child gets -> DIVIDE (÷).'
      ],
      workedExamples: [
        {
          title: 'Two-step market change',
          problem: 'Tobi buys 2 exercise books at ₦150 each. She pays with ₦500. What is her change?',
          steps: [
            'Step 1 (Cost): 2 × ₦150 = ₦300.',
            'Step 2 (Change): ₦500 − ₦300 = ₦200.'
          ],
          answer: '₦200 change'
        },
        {
          title: 'Sharing snacks fairly',
          problem: 'A father has ₦600 and shares it equally among his 3 children. How much does each child get?',
          steps: [
            'Spot the clue words: "shares it equally" → DIVIDE (÷).',
            'Divide the money: ₦600 ÷ 3 = ₦200.',
            'Check back: ₦200 + ₦200 + ₦200 = ₦600 ✓'
          ],
          answer: '₦200 each'
        }
      ],
      commonMistake: {
        wrong: 'Grabbing two numbers and adding them immediately without reading the story.',
        right: 'Cover the numbers first, tell what happened in your own words, then pick +, −, ×, or ÷.',
        why: 'Understanding the story prevents choosing the wrong operation.'
      },
      listenScript:
        'Never rush a word problem! Read twice, picture the story like a short movie, pick the right sign—add, subtract, multiply, or divide—and always write the unit like naira or books.'
    },
    coachGuide: {
      materialsNeeded: ['Toy/paper Naira amounts (₦50, ₦100, ₦200, ₦500)', '4-sign clue card (+, −, ×, ÷)'],
      timedSteps: [
        { phase: 'Warm-Up', minutes: 5, script: 'Say 4 mini actions ("shared equally", "change left", "altogether", "3 boxes of 4") and let learner point to the right sign.' },
        { phase: 'Mini-Lesson', minutes: 12, script: 'Act out Tobi’s bookshop problem with paper notes step by step.' },
        { phase: 'Guided Practice', minutes: 13, script: 'Match 4 short stories to +, −, ×, ÷ before solving.' },
        { phase: 'Independent Try', minutes: 12, script: 'Solve the 4 practice drills.' },
        { phase: 'Exit Check & Wrap', minutes: 8, script: 'Complete the Week 6 Exit Quiz—celebrate graduating Primary Maths Reset!' }
      ],
      stuckRescueTip: 'Replace big numbers (₦150) with tiny friendly numbers (₦5) first so the learner easily sees WHICH sign to use.',
      extensionChallenge: 'Create a mini shop list of 3 snacks totaling less than ₦500 and calculate exact change.'
    },
    practiceDrills: [
      {
        id: 'pri_m6_p1',
        question: 'Kola buys 3 pens at ₦60 each. Which number sentence finds the total cost?',
        options: ['₦60 + 3', '₦60 − 3', '3 × ₦60', '₦60 ÷ 3'],
        answerIndex: 2,
        hint: '3 equal pens costing ₦60 each.',
        explanation: '3 × ₦60 = ₦180.'
      },
      {
        id: 'pri_m6_p2',
        question: 'Amina had ₦200 and bought snacks for ₦135. How much change should she get?',
        options: ['₦75', '₦65', '₦55', '₦85'],
        answerIndex: 1,
        hint: '200 − 135 = ?',
        explanation: '₦200 − ₦135 = ₦65 change.'
      },
      {
        id: 'pri_m6_p3',
        question: '20 mangoes are shared equally into 5 bags. How many mangoes go in each bag?',
        options: ['4', '5', '15', '25'],
        answerIndex: 0,
        hint: '"Shared equally" means divide.',
        explanation: '20 ÷ 5 = 4 mangoes per bag.'
      },
      {
        id: 'pri_m6_p4',
        question: 'Why should you add the unit (like ₦, books, or apples) to your final answer?',
        options: ['It hides mistakes', 'It shows clearly what your number measures', 'It makes the sum harder', 'Teachers ignore it'],
        answerIndex: 1,
        hint: 'Think of 200 vs ₦200.',
        explanation: 'Units complete the story answer cleanly.'
      }
    ],
    exitQuiz: [
      {
        id: 'pri_m6_e1',
        question: 'Bola saves ₦100 on Monday and ₦150 on Tuesday. How much has she saved altogether?',
        options: ['₦50', '₦200', '₦250', '₦300'],
        answerIndex: 2,
        explanation: '₦100 + ₦150 = ₦250.'
      },
      {
        id: 'pri_m6_e2',
        question: 'There are 4 trays with 6 eggs each. How many eggs in total?',
        options: ['10', '18', '24', '28'],
        answerIndex: 2,
        explanation: '4 × 6 = 24 eggs.'
      },
      {
        id: 'pri_m6_e3',
        question: 'Samuel buys juice for ₦180 and pays with ₦500. What is his change?',
        options: ['₦320', '₦380', '₦420', '₦220'],
        answerIndex: 0,
        explanation: '₦500 − ₦180 = ₦320.'
      },
      {
        id: 'pri_m6_e4',
        question: '28 pencils are shared equally among 4 pupils. Each pupil receives:',
        options: ['6', '7', '8', '9'],
        answerIndex: 1,
        explanation: '28 ÷ 4 = 7 pencils each.'
      }
    ],
    parentTip: {
      title: 'Weekend Market Helper',
      activity: 'Give your child a pretend (or real) ₦500 task: pick 2 small items, predict the total and change BEFORE checking with the seller. Celebrate completing all 6 weeks of Maths Reset!',
      praisePrompt: '“You read the problem calmly, chose the right step, and got the exact naira change!”'
    }
  }
];
