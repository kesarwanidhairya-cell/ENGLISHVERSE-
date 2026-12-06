import { GrammarTopic } from '../types';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'grammar-tenses',
    title: 'Tenses',
    weightageNote: 'Core CBSE Gap-Filling & Editing (3–4 marks)',
    overview:
      'Tenses express the exact time and completeness of an action across Past, Present, and Future (Simple, Continuous, Perfect, Perfect Continuous). CBSE tests tense consistency in short stories, historical facts, and conditional clauses.',
    rules: [
      {
        title: 'Simple Present (Habitual & Universal Truths)',
        rule: 'Use V1 (+ s/es for 3rd-person singular) for daily routines, universal facts, and scheduled timetables.',
        formula: 'Subject + V1(s/es) + Object',
        example: 'Water boils at 100°C. / The Shatabdi Express leaves at 6:00 a.m.'
      },
      {
        title: 'Present Perfect vs. Simple Past',
        rule: 'Use Simple Past (V2) whenever a specific past time marker (yesterday, in 2020, last week, ago) is mentioned. Use Present Perfect (has/have + V3) when the action links to the present without a finished time marker.',
        formula: 'has/have + V3 (Present Perfect) | V2 (Simple Past)',
        example: 'I saw him yesterday (NOT "have seen"). / She has already finished her homework.'
      },
      {
        title: 'Past Perfect (Earlier of Two Past Actions)',
        rule: 'When two actions happened in the past, the earlier action takes Past Perfect (had + V3), and the later action takes Simple Past (V2).',
        formula: 'had + V3 ... before / when ... V2',
        example: 'The train had left before we reached the station.'
      },
      {
        title: 'Present Perfect Continuous (Since vs. For)',
        rule: 'Use "since" with a starting point (since 2019, since morning) and "for" with a duration (for two hours, for five years).',
        formula: 'has/have + been + V-ing + since/for',
        example: 'He has been studying English since 7 a.m.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'I am living in Jaipur since 2018.',
        correction: 'I have been living in Jaipur since 2018.',
        why: 'Actions starting in the past and continuing now require Perfect Continuous, not Present Continuous.'
      },
      {
        mistake: 'Did you saw the notice?',
        correction: 'Did you see the notice?',
        why: '"Did" already marks past tense; always pair it with base verb V1.'
      },
      {
        mistake: 'If it will rain, we will cancel the picnic.',
        correction: 'If it rains, we will cancel the picnic.',
        why: 'First Conditional uses Simple Present in the "if" clause, never "will".'
      }
    ],
    solvedExamples: [
      {
        question: 'When I reached the auditorium, the chief guest _______ (already/arrive).',
        solution: 'had already arrived (Earlier of two past actions takes Past Perfect).'
      },
      {
        question: 'Neither of the books _______ (be) available in the library yesterday.',
        solution: 'was (Singular verb in past tense because of "yesterday").'
      }
    ],
    exercises: [
      {
        id: 'gr-t1',
        kind: 'mcq',
        prompt: 'By the time the ambulance arrived, the injured passenger _______ consciousness.',
        options: ['lost', 'has lost', 'had lost', 'loses'],
        answer: 'had lost',
        explanation: 'Losing consciousness happened before the ambulance arrived (Past Perfect).'
      },
      {
        id: 'gr-t2',
        kind: 'gap-fill',
        prompt: 'She _______ (practise) classical music for three years before moving to Pune.',
        answer: 'had been practising',
        explanation: 'Ongoing duration up to a past event takes Past Perfect Continuous.'
      },
      {
        id: 'gr-t3',
        kind: 'editing',
        prompt: 'Editing: "Last year, our school has organised an international science fair." Identify the incorrect word and give correction.',
        incorrectWord: 'has',
        answer: 'organised (remove "has")',
        explanation: '"Last year" is a finished past time marker, requiring Simple Past ("organised").'
      }
    ]
  },
  {
    id: 'grammar-modals',
    title: 'Modals',
    weightageNote: 'CBSE Gap-Filling & Dialogue Completion (2–3 marks)',
    overview:
      'Modal auxiliaries (can, could, may, might, must, shall, should, will, would, ought to, used to, need) express ability, permission, possibility, obligation, moral duty, or polite requests. Modals never change form for singular/plural subjects and are followed directly by bare infinitive V1.',
    rules: [
      {
        title: 'Must vs. Should / Ought to',
        rule: 'Use "must" for strong compulsion, official rules, or logical certainty. Use "should" or "ought to" for mild advice and moral duty.',
        example: 'Candidates must carry their admit cards. / We ought to respect senior citizens.'
      },
      {
        title: 'May vs. Might (Permission & Probability)',
        rule: 'Use "may" for formal permission, blessings, or strong possibility; use "might" for remote/weak possibility.',
        example: 'May I enter the classroom? / Look at those dark clouds—it might rain tonight.'
      },
      {
        title: 'Could / Would for Polite Requests',
        rule: 'Both "Could you..." and "Would you..." soften requests far more politely than "Can you...".',
        example: 'Would you please lend me your dictionary for a minute?'
      },
      {
        title: 'Used to (Discontinued Past Habit)',
        rule: 'Expresses a past habit or state that no longer exists today.',
        example: 'My grandfather used to walk five kilometres daily in his youth.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'He can speaks French fluently.',
        correction: 'He can speak French fluently.',
        why: 'Never add "-s" or "to" after modal verbs like can, must, should.'
      },
      {
        mistake: 'You must to follow traffic lights.',
        correction: 'You must follow traffic lights.',
        why: 'Only "ought" and "used" take "to"; "must" takes bare V1.'
      }
    ],
    solvedExamples: [
      {
        question: 'Work hard lest you _______ fail.',
        solution: 'should ("Lest" is always paired with "should", never "not" or "will").'
      },
      {
        question: 'Passengers _______ (not) smoke inside the railway compartment.',
        solution: 'must not (Strict prohibition).'
      }
    ],
    exercises: [
      {
        id: 'gr-m1',
        kind: 'mcq',
        prompt: 'Walk carefully lest you _______ slip on the wet corridor.',
        options: ['will', 'may', 'should', 'can'],
        answer: 'should',
        explanation: 'Conjunction "lest" is grammatically paired with "should".'
      },
      {
        id: 'gr-m2',
        kind: 'gap-fill',
        prompt: 'You _______ wear a helmet while riding a two-wheeler; it is compulsory by law.',
        answer: 'must',
        explanation: 'Legal compulsion requires "must".'
      },
      {
        id: 'gr-m3',
        kind: 'editing',
        prompt: 'Editing: "Could you kindly helped me carry these textbooks upstairs?"',
        incorrectWord: 'helped',
        answer: 'help',
        explanation: 'Modals ("could") always take base verb V1 ("help").'
      }
    ]
  },
  {
    id: 'grammar-concord',
    title: 'Subject–Verb Concord',
    weightageNote: 'High-Frequency CBSE Editing & Error Correction (2–3 marks)',
    overview:
      'A finite verb must agree in number and person with its true grammatical subject—not with nearby nouns inside prepositional phrases.',
    rules: [
      {
        title: 'Each, Every, Either, Neither, Everyone, Nobody',
        rule: 'Indefinite pronouns like each, every, everyone, someone, neither of, either of ALWAYS take a singular verb.',
        example: 'Each of the players was awarded a certificate. / Neither answer is correct.'
      },
      {
        title: 'Either...or / Neither...nor / Not only...but also',
        rule: 'The verb agrees with the CLOSER (nearest) subject after "or" / "nor".',
        example: 'Neither the teacher nor the students were present. / Either my friends or Rohan is bringing the chart.'
      },
      {
        title: 'With, As well as, Along with, Together with',
        rule: 'The verb agrees strictly with the FIRST subject before "as well as" or "along with".',
        example: 'The captain, along with all sailors, was rescued safely.'
      },
      {
        title: 'Collective Nouns, Distances, Sums & Subjects Ending in -s',
        rule: 'Mathematics, Physics, News, Measles, and single sums ("Ten kilometres", "Five thousand rupees") take singular verbs when treated as one unit.',
        example: 'Fifty kilometres is a long walk. / The news about the scholarship is encouraging.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'A bouquet of fresh roses were gifted to the principal.',
        correction: 'A bouquet of fresh roses was gifted to the principal.',
        why: 'The true subject is singular "bouquet", not plural "roses".'
      },
      {
        mistake: 'One of my cousins live in Bengaluru.',
        correction: 'One of my cousins lives in Bengaluru.',
        why: '"One of + plural noun" always takes a singular verb.'
      }
    ],
    solvedExamples: [
      {
        question: 'Slow and steady _______ (win) the race.',
        solution: 'wins (Two words forming a single paired idea take a singular verb).'
      },
      {
        question: 'A number of students _______ (has/have) registered for the debate.',
        solution: 'have ("A number of" = many -> plural; whereas "The number of" -> singular).'
      }
    ],
    exercises: [
      {
        id: 'gr-c1',
        kind: 'mcq',
        prompt: 'The quality of these handmade notebooks _______ remarkably high.',
        options: ['are', 'were', 'is', 'have been'],
        answer: 'is',
        explanation: 'The head noun is singular ("quality"), not "notebooks".'
      },
      {
        id: 'gr-c2',
        kind: 'gap-fill',
        prompt: 'Neither the coach nor the players _______ (was/were) satisfied with the scoreboard.',
        answer: 'were',
        explanation: 'With "neither...nor", the verb agrees with the nearer subject ("players" -> plural).'
      },
      {
        id: 'gr-c3',
        kind: 'editing',
        prompt: 'Editing: "The committee have submitted its unanimous report today."',
        incorrectWord: 'have',
        answer: 'has',
        explanation: '"Its" shows the collective noun "committee" is acting as one unified body -> singular "has".'
      }
    ]
  },
  {
    id: 'grammar-reported-speech',
    title: 'Reported Speech',
    weightageNote: 'Guaranteed CBSE 1–2 Questions (Statements, Questions, Commands)',
    overview:
      'Converting Direct Speech into Indirect (Reported) Speech requires shifting pronouns, verb tenses (backshift when reporting verb is in the past), time/place words, and sentence punctuation.',
    rules: [
      {
        title: 'Tense Backshift (When Reporting Verb is Past, e.g. "said")',
        rule: 'Simple Present -> Simple Past | Present Cont. -> Past Cont. | Present Perfect -> Past Perfect | Simple Past -> Past Perfect | will -> would | can -> could | may -> might. (Universal truths do NOT change tense!).',
        example: 'He said, "I am reading." -> He said that he was reading.'
      },
      {
        title: 'Reporting Yes/No & Wh- Questions',
        rule: 'Change "said to" into "asked/enquired". Use "if/whether" for Yes/No questions and keep the same Wh-word for Wh-questions. CRITICAL: Convert word order to Subject + Verb (statement order) and end with a full stop!',
        example: 'She asked me, "Where do you live?" -> She asked me where I lived.'
      },
      {
        title: 'Reporting Commands & Requests',
        rule: 'Use "ordered / requested / advised / forbade" + object + to + V1 (or "not to + V1" for negative commands).',
        example: 'The doctor said to him, "Take rest." -> The doctor advised him to take rest.'
      },
      {
        title: 'Time & Place Conversions',
        rule: 'now -> then | today -> that day | yesterday -> the previous day | tomorrow -> the next day | here -> there | this -> that.',
        example: 'Riya said, "I will submit it tomorrow." -> Riya said that she would submit it the next day.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'He asked me where was I going.',
        correction: 'He asked me where I was going.',
        why: 'In indirect questions, the subject ("I") must precede the auxiliary verb ("was").'
      },
      {
        mistake: 'Our teacher told us that the Earth revolved around the Sun.',
        correction: 'Our teacher told us that the Earth revolves around the Sun.',
        why: 'Scientific and universal truths stay in Simple Present.'
      }
    ],
    solvedExamples: [
      {
        question: 'Mother said to Rohan, "Do not waste water."',
        solution: 'Mother advised/forbade Rohan not to waste water (or advised him not to waste water).'
      },
      {
        question: 'Meera said to Kabir, "Have you completed the project?"',
        solution: 'Meera asked Kabir if/whether he had completed the project.'
      }
    ],
    exercises: [
      {
        id: 'gr-r1',
        kind: 'mcq',
        prompt: 'Report: Aarav said to Dia, "Can you help me solve this puzzle?"',
        options: [
          'Aarav asked Dia if she could help him solve that puzzle.',
          'Aarav asked Dia if could she help him solve this puzzle.',
          'Aarav told Dia that she can help him solve that puzzle.',
          'Aarav asked Dia whether she can solve this puzzle.'
        ],
        answer: 'Aarav asked Dia if she could help him solve that puzzle.',
        explanation: 'Yes/No question uses "if", Subject before verb ("she could"), "this" -> "that", and "me" -> "him".'
      },
      {
        id: 'gr-r2',
        kind: 'gap-fill',
        prompt: 'The librarian said to the students, "Maintain silence." -> The librarian instructed the students _______ silence.',
        answer: 'to maintain',
        explanation: 'Imperative commands convert to "to + base verb".'
      }
    ]
  },
  {
    id: 'grammar-determiners',
    title: 'Determiners',
    weightageNote: 'CBSE Gap-Filling & Editing Staple (2–3 marks)',
    overview:
      'Determiners precede nouns to clarify reference or quantity: Articles (a, an, the), Demonstratives (this, that, these, those), Possessives (my, their), Quantifiers (some, any, much, many, few, little), and Distributives (each, every).',
    rules: [
      {
        title: 'A vs. An vs. The (Sound, Not Spelling!)',
        rule: 'Use "a" before consonant SOUNDS ("a university", "a one-rupee coin") and "an" before vowel SOUNDS ("an honest man", "an MLA"). Use "the" for unique objects, superlatives, and nouns already mentioned.',
        example: 'He is an honest officer who studied at a European university.'
      },
      {
        title: 'Little / A little / The little vs. Few / A few / The few',
        rule: 'Use "little" family with UNCOUNTABLE nouns (water, patience, money) and "few" family with PLURAL COUNTABLE nouns (friends, books). Bare "little/few" = almost none (negative); "a little/a few" = some (positive); "the little/the few" = all that exists.',
        example: 'A little knowledge is a dangerous thing. / Only a few seats remain.'
      },
      {
        title: 'Some vs. Any & Much vs. Many',
        rule: 'Use "some" in affirmative sentences and polite offers; use "any" in negatives and general questions. Use "much" for uncountable nouns and "many" for plural countables.',
        example: 'Would you like some tea? / There isn’t any ink left. / How many chapters did you revise?'
      },
      {
        title: 'Each vs. Every',
        rule: '"Each" focuses on individuals in small definite groups (even 2); "Every" generalizes larger groups (3+).',
        example: 'Each of the two finalists received a medal. / Every citizen must vote.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'He gave me few advice before the exam.',
        correction: 'He gave me a little advice (or some advice) before the exam.',
        why: '"Advice" is uncountable in English; never pair it with "few" or "many".'
      },
      {
        mistake: 'She has less friends in the new city.',
        correction: 'She has fewer friends in the new city.',
        why: 'Use "fewer" with countable nouns ("friends") and "less" with uncountable nouns ("time", "sugar").'
      }
    ],
    solvedExamples: [
      {
        question: '_______ (Little / A little) hope remained after the doctors examined him closely, yet we stayed positive.',
        solution: 'Little (Implies practically no hope—negative sense).'
      },
      {
        question: 'Do you have _______ (some / any) spare sheets?',
        solution: 'any (Standard neutral interrogative sentence).'
      }
    ],
    exercises: [
      {
        id: 'gr-d1',
        kind: 'mcq',
        prompt: 'There is still _______ milk left in the flask; we can make two cups of tea.',
        options: ['little', 'a little', 'few', 'a few'],
        answer: 'a little',
        explanation: 'Milk is uncountable and enough exists for two cups (positive meaning -> "a little").'
      },
      {
        id: 'gr-d2',
        kind: 'gap-fill',
        prompt: '_______ (Every / Each) of the two brothers inherited half the orchard.',
        answer: 'Each',
        explanation: 'For a group of two, always use "Each", never "Every".'
      },
      {
        id: 'gr-d3',
        kind: 'editing',
        prompt: 'Editing: "Mr. Sharma is a honest principal respected across the district."',
        incorrectWord: 'a',
        answer: 'an',
        explanation: '"Honest" begins with a silent "h" and vowel sound /ɒ/, requiring "an".'
      }
    ]
  }
];
