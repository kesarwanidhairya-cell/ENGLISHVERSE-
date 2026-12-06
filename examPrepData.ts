import { MockExamPaper, PYQItem } from '../types';

export interface ExcludedChapterInfo {
  section: string;
  title: string;
  status: 'Deleted / Rationalized by CBSE';
  advisory: string;
}

export const EXCLUDED_SYLLABUS_ITEMS: ExcludedChapterInfo[] = [
  {
    section: 'First Flight – Prose',
    title: 'The Hundred Dresses – I & II (Eleanor Estes)',
    status: 'Deleted / Rationalized by CBSE',
    advisory: 'Removed under NCERT/CBSE rationalization. Do not prepare for Class 10 Board Exam (Code 184).'
  },
  {
    section: 'First Flight – Poetry',
    title: 'Animals (Walt Whitman)',
    status: 'Deleted / Rationalized by CBSE',
    advisory: 'Excluded from the active 10-poem list in First Flight.'
  },
  {
    section: 'Footprints Without Feet',
    title: 'The Hack Driver (Sinclair Lewis)',
    status: 'Deleted / Rationalized by CBSE',
    advisory: 'Removed from the Supplementary Reader syllabus.'
  },
  {
    section: 'Grammar Section',
    title: 'Standalone Passive Voice, Clauses (Noun/Adverb/Relative), Prepositions',
    status: 'Deleted / Rationalized by CBSE',
    advisory: 'Active focus is strictly on Determiners, Tenses, Modals, Subject–Verb Concord, and Reported Speech.'
  }
];

export const EXAM_PAPER_PATTERN = {
  subjectCode: '184',
  subjectName: 'English Language and Literature',
  theoryMarks: 80,
  internalAssessment: 20,
  durationHours: 3,
  sections: [
    {
      name: 'Section A: Reading Skills',
      marks: 20,
      breakdown: [
        'Q1: Discursive Passage (400–450 words) — Inference, analysis & vocabulary (10 Marks)',
        'Q2: Case-Based Factual Passage with visual/statistical input (200–250 words) (10 Marks)'
      ]
    },
    {
      name: 'Section B: Writing Skills & Grammar',
      marks: 20,
      breakdown: [
        'Q3: Integrated Grammar (Gap-filling, Editing, Reported Speech — attempt 10 out of 12) (10 Marks)',
        'Q4A: Formal Letter (100–120 words, 1 out of 2 choices) (5 Marks)',
        'Q4B: Analytical Paragraph based on chart/data/cues (100–120 words, 1 out of 2 choices) (5 Marks)'
      ]
    },
    {
      name: 'Section C: Language Through Literature',
      marks: 40,
      breakdown: [
        'Q5: Reference to Context — 1 Prose Extract out of 2 from First Flight (5 Marks)',
        'Q6: Reference to Context — 1 Poetry Extract out of 2 from First Flight (5 Marks)',
        'Q7: 4 out of 5 Short Answer Questions from First Flight (40–50 words each, 4 × 3 = 12 Marks)',
        'Q8: 2 out of 3 Short Answer Questions from Footprints Without Feet (40–50 words each, 2 × 3 = 6 Marks)',
        'Q9: 1 out of 2 Long Answer Questions from First Flight (100–120 words, 6 Marks)',
        'Q10: 1 out of 2 Long Answer Questions from Footprints Without Feet (100–120 words, 6 Marks)'
      ]
    }
  ]
};

export const VERIFIED_PYQS: PYQItem[] = [
  {
    id: 'pyq-2024-1',
    year: 'CBSE 2024',
    book: 'First Flight – Prose',
    chapter: 'Nelson Mandela: Long Walk to Freedom',
    marks: 3,
    question: 'Why did Nelson Mandela say that "the oppressor must be liberated just as surely as the oppressed"?',
    modelAnswer:
      'Mandela believed that a person who steals another’s freedom becomes a prisoner of hatred, locked behind bars of prejudice and narrow-mindedness. Therefore, oppression strips both the victim and the oppressor of their true humanity, and both need liberation.',
    examinerTip: 'Quote "prisoner of hatred" and connect both victim and oppressor losing humanity.'
  },
  {
    id: 'pyq-2024-2',
    year: 'CBSE 2024',
    book: 'Footprints Without Feet',
    chapter: 'Bholi',
    marks: 6,
    question: 'Education is considered a powerful tool for social empowerment. Justify this statement with reference to Sulekha’s transformation in "Bholi".',
    modelAnswer:
      'Initially neglected for her pockmarks and stammer, Sulekha was mocked as "Bholi". Attending village school changed her destiny: her teacher’s warmth and gift of books erased her fear and gave her fluency. When greedy Bishamber demanded 5,000 rupees dowry at the mandap, educated Sulekha stood upright, flung the garland into the fire, and refused to marry a coward. Choosing dignity over social pressure, she pledged to teach and care for her parents—proving education empowers individuals to fight injustice.',
    examinerTip: 'Cover before-and-after transformation, the teacher’s role, and the Rs 5,000 dowry rejection.'
  },
  {
    id: 'pyq-2023-1',
    year: 'CBSE 2023',
    book: 'First Flight – Poetry',
    chapter: 'The Ball Poem',
    marks: 3,
    question: 'What does John Berryman mean by "the epistemology of loss" in The Ball Poem?',
    modelAnswer:
      'The phrase refers to understanding the true nature of losing prized possessions. Through losing his beloved ball, the boy realizes that wealth ("money is external") cannot replace sentimental memories, and every human must learn to accept loss bravely and stand up again.',
    examinerTip: 'Define "epistemology" simply as understanding the nature of loss + mention resilience.'
  },
  {
    id: 'pyq-2023-2',
    year: 'CBSE 2023',
    book: 'First Flight – Prose',
    chapter: 'Madam Rides the Bus',
    marks: 3,
    question: 'How did Valli gather all information about the bus journey before stepping out?',
    modelAnswer:
      'Valli listened attentively to daily conversations between neighbours and regular commuters, and asked discreet casual questions. From these, she learned the town was six miles away, the fare was thirty paise one way, and the round trip took ninety minutes.',
    examinerTip: 'Include exact numbers: 6 miles, 30 paise one way, 45 minutes each way.'
  },
  {
    id: 'pyq-2022-1',
    year: 'CBSE 2022',
    book: 'Footprints Without Feet',
    chapter: 'A Triumph of Surgery',
    marks: 3,
    question: 'Why did Mrs. Pumphrey suffer from the misconception that Tricki’s recovery was "a triumph of surgery"?',
    modelAnswer:
      'Mrs. Pumphrey saw Tricki transform in just two weeks from a bloated, vomiting invalid into a sleek, energetic dog. Unaware that Dr. Herriot used zero medicines or operations—only fasting, water, and active play—she assumed advanced surgical treatment saved him.',
    examinerTip: 'Highlight the situational irony clearly.'
  },
  {
    id: 'pyq-2020-1',
    year: 'CBSE 2020',
    book: 'First Flight – Prose',
    chapter: 'A Letter to God',
    marks: 6,
    question: 'Contrast the faith of Lencho with the kindness of the postmaster. Why does the ending leave readers smiling with irony?',
    modelAnswer:
      'Lencho possesses absolute, childlike faith that God will never deny his request for 100 pesos after a hailstorm ruins his crops. Meanwhile, the amiable postmaster proves human compassion is divine help in action by donating part of his salary and pooling 70 pesos from staff, signing simply "God". Yet Lencho’s blind certainty leaves him distrustful of humans: counting 70 pesos, he assumes the very clerks who helped him stole 30 pesos and calls them "a bunch of crooks", creating sharp situational irony.',
    examinerTip: 'State exact peso amounts (100 requested, 70 sent, 30 shortfall) and explain the irony.'
  }
];

export const MOCK_EXAM_PAPERS: MockExamPaper[] = [
  {
    id: 'mock-paper-1',
    title: 'CBSE Board Full Mock Examination – Set A (Code 184)',
    totalMarks: 80,
    durationMinutes: 180,
    sections: [
      {
        sectionTitle: 'Section A: Reading Skills (20 Marks)',
        marks: 20,
        instructions: 'Read the passage carefully and answer the questions that follow.',
        questions: [
          {
            qNo: 'Q1(a)',
            type: 'mcq',
            marks: 2,
            passage:
              'Urban rooftop gardens are rapidly transforming concrete skylines into productive green lungs. Beyond supplying chemical-free vegetables to families, rooftop plots absorb excess rainwater, cool building interiors by up to 4°C in peak summer, and restore habitats for urban pollinators like bees and butterflies. However, municipal surveys note that high initial waterproofing costs and lack of horticultural guidance still deter nearly 60% of apartment associations.',
            prompt: 'According to the passage, what are two direct environmental benefits of urban rooftop gardens?',
            options: [
              'Lowering property taxes and increasing parking space',
              'Cooling building interiors and restoring habitats for urban pollinators',
              'Eliminating municipal water pipelines completely',
              'Replacing all commercial farms immediately'
            ],
            correctOption: 'Cooling building interiors and restoring habitats for urban pollinators',
            modelAnswer: 'They cool building interiors by up to 4°C, absorb rainwater, and restore habitats for bees and butterflies.'
          },
          {
            qNo: 'Q1(b)',
            type: 'subjective',
            marks: 2,
            prompt: 'Why do nearly 60% of apartment associations still hesitate to adopt rooftop gardens?',
            keywords: ['waterproofing', 'cost', 'guidance', 'horticultural'],
            modelAnswer: 'High initial waterproofing costs and a lack of expert horticultural guidance discourage them.'
          },
          {
            qNo: 'Q2(a)',
            type: 'mcq',
            marks: 2,
            passage:
              'Case Study Data: A 2025 school sleep audit of 500 Class 10 students revealed that students sleeping 7.5–8 hours scored an average of 14% higher in comprehension tests than peers sleeping under 6 hours due to late-night screen usage. Furthermore, 72% of low scorers kept smartphones beside their pillows.',
            prompt: 'What percentage higher did well-rested students score in comprehension tests?',
            options: ['6%', '14%', '60%', '72%'],
            correctOption: '14%',
            modelAnswer: 'Students sleeping 7.5–8 hours scored 14% higher on average.'
          }
        ]
      },
      {
        sectionTitle: 'Section B: Grammar & Writing Skills (20 Marks)',
        marks: 20,
        instructions: 'Answer integrated grammar items accurately and compose formal writing within 100–120 words.',
        questions: [
          {
            qNo: 'Q3(i)',
            type: 'mcq',
            marks: 1,
            prompt: 'Fill in the blank: Neither the captain nor the team members _______ willing to give up.',
            options: ['was', 'were', 'is', 'has been'],
            correctOption: 'were',
            modelAnswer: 'were (Agrees with nearer plural noun "members").'
          },
          {
            qNo: 'Q3(ii)',
            type: 'mcq',
            marks: 1,
            prompt: 'Report the sentence: Teacher said to Aman, "Did you revise the poem?"',
            options: [
              'Teacher asked Aman if he had revised the poem.',
              'Teacher asked Aman did he revised the poem.',
              'Teacher told Aman that he revised the poem.',
              'Teacher asked Aman whether had he revised the poem.'
            ],
            correctOption: 'Teacher asked Aman if he had revised the poem.',
            modelAnswer: 'Teacher asked Aman if he had revised the poem.'
          },
          {
            qNo: 'Q4',
            type: 'subjective',
            marks: 5,
            prompt:
              'Write a Letter to the Editor of a local daily highlighting the need for dedicated pedestrian footpaths and safe cycle tracks in your city. (100–120 words)',
            keywords: ['editor', 'subject', 'columns', 'pedestrian', 'cycle', 'accidents', 'yours'],
            modelAnswer:
              'Include Sender Address, Date, Editor Address, Subject, Sir/Madam, "Through the columns of your esteemed newspaper...", problem impact, civic solution, and Yours sincerely.'
          }
        ]
      },
      {
        sectionTitle: 'Section C: Language Through Literature (40 Marks)',
        marks: 40,
        instructions: 'Answer extract-based, short (40–50 words), and long (100–120 words) questions.',
        questions: [
          {
            qNo: 'Q5',
            type: 'mcq',
            marks: 2,
            passage: '"What faith! I wish I had the faith of the man who wrote this letter."',
            prompt: 'Who spoke these lines, and what action followed?',
            options: [
              'Lencho; he wrote a second letter',
              'The postmaster; he collected 70 pesos from staff and friends',
              'The postman; he threw the envelope away',
              'Lencho’s wife; she prayed for rain'
            ],
            correctOption: 'The postmaster; he collected 70 pesos from staff and friends',
            modelAnswer: 'The postmaster admired Lencho’s faith and raised 70 pesos to protect it.'
          },
          {
            qNo: 'Q7',
            type: 'subjective',
            marks: 3,
            prompt: 'Why did Anne Frank decide to name her diary "Kitty"? (40–50 words)',
            keywords: ['confide', 'friend', 'patience', 'lonely', 'Kitty'],
            modelAnswer:
              'Despite having loving parents and thirty acquaintances, Anne lacked one true friend in whom she could confide deeply. Believing "paper has more patience than people", she treated her diary as a real confidante named Kitty.'
          },
          {
            qNo: 'Q10',
            type: 'subjective',
            marks: 6,
            prompt:
              'Contrast how Hari Singh in "The Thief’s Story" and Griffin in "Footprints Without Feet" responded to opportunities for change. (100–120 words)',
            keywords: ['Hari Singh', 'Anil', 'trust', 'education', 'Griffin', 'lawless', 'conscience'],
            modelAnswer:
              'Both Hari Singh and Griffin stood at moral crossroads, yet chose opposite paths. Hari Singh, a young thief, encountered Anil’s genuine trust and gift of education. Realizing broken trust would hurt Anil and cost him a respectable future, Hari’s conscience brought back the stolen 600 rupees. In contrast, Griffin possessed extraordinary scientific brilliance yet zero moral conscience—burning his landlord’s house, robbing innocents, and assaulting Constable Jaffers. Thus, empathy and conscience reform Hari, while unchecked ego ruins Griffin.'
          }
        ]
      }
    ]
  },
  {
    id: 'mock-paper-2',
    title: 'CBSE Competency & Extract Focus Mock – Set B (Code 184)',
    totalMarks: 80,
    durationMinutes: 180,
    sections: [
      {
        sectionTitle: 'Section B: Integrated Grammar Drill',
        marks: 10,
        instructions: 'Select the grammatically accurate option.',
        questions: [
          {
            qNo: 'Q1',
            type: 'mcq',
            marks: 1,
            prompt: 'Walk briskly lest you _______ miss the morning assembly.',
            options: ['will', 'should', 'can', 'might'],
            correctOption: 'should',
            modelAnswer: 'should ("Lest" pairs with "should").'
          },
          {
            qNo: 'Q2',
            type: 'mcq',
            marks: 1,
            prompt: 'There is _______ truth in what the witness claims; check the records carefully.',
            options: ['few', 'many', 'little', 'a few'],
            correctOption: 'little',
            modelAnswer: 'little (Uncountable noun "truth" with sceptical/near-zero sense).'
          }
        ]
      },
      {
        sectionTitle: 'Section C: Literature Competency & Long Answer',
        marks: 12,
        instructions: 'Evaluate character motivations and themes thoughtfully.',
        questions: [
          {
            qNo: 'Q3',
            type: 'subjective',
            marks: 6,
            prompt:
              '"Appearance can be deeply deceptive." Illustrate this idea using "The Midnight Visitor" and "The Necklace". (100–120 words)',
            keywords: ['Ausable', 'sloppy', 'intelligence', 'necklace', 'paste', '500 francs', 'Matilda'],
            modelAnswer:
              'Both stories expose how appearances mislead judgment. In "The Midnight Visitor", chubby, ordinary-looking Ausable disappoints Fowler’s romantic image of spies, yet defeats armed Max effortlessly using pure presence of mind and a fictional balcony. Similarly, in "The Necklace", dazzling diamonds borrowed by Matilda appear priceless, driving the Loisels into ten years of crushing labour to pay 36,000 francs—only for them to discover the original necklace was false paste worth under 500 francs. True worth lies beneath surface glamour.'
          }
        ]
      }
    ]
  }
];

export const ANSWER_WRITING_TIPS = [
  {
    title: '3-Step Short Answer Formula (3 Marks · 40–50 Words)',
    detail:
      'Line 1: Direct thesis answering the exact "Why/How". Lines 2–3: Two specific textual details (names, numbers, incidents). Line 4: Crisp concluding insight linking back to the question.'
  },
  {
    title: 'Long Answer Architecture (6 Marks · 100–120 Words)',
    detail:
      'Para 1 (25 words): Context + theme statement naming author/chapter. Para 2 (65 words): Textual evidence, character actions, or contrast. Para 3 (25 words): Value takeaway or moral.'
  },
  {
    title: 'Word-Limit Discipline & Keyword Highlighting',
    detail:
      'Avoid retelling the entire story plot when asked a character or value question. Keep sentences simple, accurate in tense (usually Simple Past for plot events, Simple Present for themes), and underline key phrases neatly.'
  }
];

export const COMMON_EXAM_MISTAKES = [
  'Writing plot summaries instead of answering the specific competency or value asked.',
  'Confusing characters or chapters (e.g., mixing up Horace Danby with Hari Singh, or Custard’s pets).',
  'Writing "Respected Sir/Madam" or abbreviated dates ("12/03/26") in Formal Letters.',
  'Splitting an Analytical Paragraph into bullet points or adding imagined causes absent from the data.',
  'Using question order ("where was he going") inside Reported Speech ("where he was going").'
];

export const DAILY_VOCAB_WORDS = [
  { word: 'Inscrutable', meaning: 'Impossible to understand or interpret', chapter: 'The Sermon at Benares', usage: 'Benares reflects the inscrutable mysteries of sorrow and peace.' },
  { word: 'Indomitable', meaning: 'Impossible to subdue or defeat', chapter: 'Nelson Mandela', usage: 'Freedom fighters displayed indomitable courage under apartheid.' },
  { word: 'Incorrigible', meaning: 'Not able to be changed or reformed', chapter: 'From the Diary of Anne Frank', usage: 'Mr. Keesing jokingly branded Anne an incorrigible chatterbox.' },
  { word: 'Epistemology', meaning: 'Theory or deep understanding of knowledge/experience', chapter: 'The Ball Poem', usage: 'The boy begins learning the epistemology of loss.' },
  { word: 'Peevishly', meaning: 'Irritably or in an annoyed manner', chapter: 'The Book That Saved the Earth', usage: 'Think-Tank snapped peevishly whenever Noodle offered smarter ideas.' },
  { word: 'Lithe', meaning: 'Thin, supple, and gracefully agile', chapter: 'A Triumph of Surgery', usage: 'Within two weeks, Tricki transformed into a lithe, hard-muscled dog.' },
  { word: 'Amiable', meaning: 'Friendly and pleasant in manner', chapter: 'A Letter to God', usage: 'The amiable postmaster turned serious upon seeing Lencho’s faith.' }
];
