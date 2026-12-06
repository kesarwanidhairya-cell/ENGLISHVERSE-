import { WritingFormatItem } from '../types';

export const WRITING_SKILLS_DATA: WritingFormatItem[] = [
  {
    id: 'writing-letter-editor',
    category: 'Formal Letter',
    title: 'Letter to the Editor',
    wordLimit: '100–120 words',
    marksBreakdown: '5 Marks (Format: 1 | Content: 2 | Organisation & Accuracy: 2)',
    formatSteps: [
      { part: '1. Sender’s Address', detail: '2–3 crisp lines on top left (use fictional/given address; no comma at line ends).' },
      { part: '2. Date', detail: 'Leave 1 line blank. Write in full format: e.g., 14 March 2026 (never 14/03/26).' },
      { part: '3. Receiver’s Designation & Address', detail: 'Leave 1 line blank. Write: The Editor, The Hindustan Times, New Delhi.' },
      { part: '4. Subject', detail: 'Leave 1 line blank. Crisp 5–7 word line summarizing issue (e.g., Subject: Concern over rising urban plastic waste).' },
      { part: '5. Salutation', detail: 'Sir / Madam (avoid "Respected Sir/Madam" in modern CBSE style).' },
      { part: '6. Body (3 Paragraphs)', detail: 'Para 1: Opening ("Through the columns of your esteemed newspaper..."). Para 2: Causes, impact & evidence. Para 3: Practical solutions & appeal.' },
      { part: '7. Complimentary Close & Signature', detail: 'Yours sincerely / Yours truly, followed by Sender’s Name (from question prompt).' }
    ],
    stepByStepMethod: [
      'Identify sender, receiver newspaper, and exact social issue from the prompt.',
      'Draft 3 tight paragraphs staying within 100–120 words—never address the Editor as the solver; request public awareness and civic action.',
      'Include formal connectors ("Moreover", "Consequently", "It is imperative that...").',
      'Verify date format, left alignment throughout, and exact name from prompt.'
    ],
    solvedExample: {
      prompt:
        'You are Ananya/Arjun of 42 Rose Enclave, Lucknow. Write a letter to the Editor of a national daily highlighting the problem of erratic streetlights and unsafe crossings near schools.',
      modelAnswer: `42 Rose Enclave
Lucknow

14 March 2026

The Editor
The National Herald
Lucknow

Subject: Urgent concern over non-functional streetlights near school zones

Sir/Madam

Through the columns of your esteemed newspaper, I wish to draw the attention of civic authorities toward the hazardous condition of non-functional streetlights and unmarked crossings along Vidya Mandir Road.

For over two months, more than half the streetlamps have remained dark after sunset. Students attending evening coaching classes and elderly commuters face severe risk of road accidents, aggravated by speeding vehicles and poor visibility. Repeated complaints to the local municipal office have yielded no repair action.

It is imperative that the Municipal Corporation immediately replace faulty bulbs with energy-saving LED fixtures and paint high-visibility zebra crossings. Prompt publication of this concern will awaken authorities before an unfortunate mishap occurs.

Yours sincerely
Ananya`
    },
    practicePrompts: [
      {
        id: 'wp-editor-1',
        prompt:
          'You are Kabir/Kavya of 18 Green Park, Bengaluru. Write a letter to the Editor of The Deccan Chronicle expressing concern over increasing screen addiction among teenagers and suggesting balanced digital habits.',
        requiredElements: ['address', 'date', 'editor', 'subject', 'sir/madam', 'columns', 'yours'],
        keywords: ['screen', 'teenagers', 'addiction', 'health', 'sleep', 'outdoor', 'parents', 'awareness'],
        improvedModel: `18 Green Park
Bengaluru

18 March 2026

The Editor
The Deccan Chronicle
Bengaluru

Subject: Growing concern over screen addiction among teenagers

Sir/Madam

Through the columns of your esteemed newspaper, I wish to highlight the alarming rise in excessive smartphone and gaming screen addiction among school-going teenagers.

Unchecked late-night scrolling has severely disrupted sleep cycles, weakened eyesight, and reduced outdoor physical activity. Many students experience shortened attention spans and social isolation, affecting both academic performance and emotional well-being.

Parents and schools must collaboratively encourage screen-free family hours, digital literacy workshops, and engaging sports clubs. I hope your widely read daily sparks thoughtful dialogue across households.

Yours sincerely
Kavya`
      }
    ]
  },
  {
    id: 'writing-letter-complaint-order',
    category: 'Formal Letter',
    title: 'Complaint, Enquiry & Placing an Order Letters',
    wordLimit: '100–120 words',
    marksBreakdown: '5 Marks (Format: 1 | Content: 2 | Organisation & Accuracy: 2)',
    formatSteps: [
      { part: '1. Sender’s Address & Date', detail: 'Top left alignment; full date format (e.g., 20 March 2026).' },
      { part: '2. Receiver’s Address', detail: 'The Sales Manager / The Director / M/s Modern Electronics, City.' },
      { part: '3. Subject Line', detail: 'Include Bill/Order No. for complaints or exact item/course name for orders/enquiries.' },
      { part: '4. Salutation & Body', detail: 'Complaint: invoice details + specific defect + clear remedy (replacement/refund). Order: bulleted/tabulated list with quantity + delivery deadline + payment mode.' },
      { part: '5. Closing', detail: 'Yours sincerely / Yours faithfully + Name & Designation (if Head/Librarian).' }
    ],
    stepByStepMethod: [
      'For Placing Orders: Always specify catalogue number/title, brand, quantity, expected delivery date, discount expectation, and payment terms.',
      'For Complaints: Quote exact Bill/Invoice number and date of purchase; state the defect politely yet firmly and request replacement within warranty (e.g., 7 days).',
      'For Enquiries: List crisp bulleted questions (duration, fee structure, batch timing, scholarship, hostel).'
    ],
    solvedExample: {
      prompt:
        'You are Librarian of Sunrise Public School, Pune. Write a letter to M/s Vidya Book Depot placing an order for Class 10 CBSE English reference books and dictionaries.',
      modelAnswer: `Sunrise Public School
Pune

20 March 2026

The Sales Manager
M/s Vidya Book Depot
Pune

Subject: Order for Class 10 English reference books and dictionaries

Sir/Madam

Our school library wishes to place a bulk order for the following publications for the upcoming academic session 2026–27:

1. CBSE Class 10 English Question Bank (Latest Edition) — 40 copies
2. Oxford Learner’s English Dictionary — 25 copies
3. High School English Grammar & Composition — 30 copies

Kindly ensure all books belong to the latest rationalized edition without print defects, and deliver them by 5 April 2026. As a regular institutional buyer, we expect the standard 15% educational discount. Payment will be released via cheque upon verification of the consignment.

Yours sincerely
Rohan Mehta
Librarian`
    },
    practicePrompts: [
      {
        id: 'wp-order-1',
        prompt:
          'You are Meera/Manav of 12 Civil Lines, Jaipur. You bought a smart study tablet last week from TechZone Electronics, but its battery drains in two hours and the screen flickers. Write a complaint letter seeking replacement.',
        requiredElements: ['address', 'date', 'manager', 'subject', 'sir/madam', 'invoice', 'yours'],
        keywords: ['tablet', 'warranty', 'battery', 'flicker', 'replacement', 'invoice', 'bill'],
        improvedModel: `12 Civil Lines
Jaipur

22 March 2026

The Customer Care Manager
TechZone Electronics
Jaipur

Subject: Complaint regarding defective smart tablet (Invoice No. TZ-4082)

Sir/Madam

I purchased an AeroTab Study Pad from your showroom on 15 March 2026 vide Invoice No. TZ-4082. Unfortunately, the device started malfunctioning within three days of purchase.

The battery drains completely within two hours even after full charging, and the display flickers continuously during reading sessions. As a Class 10 student preparing for board examinations, this defect severely hampers my daily study schedule.

Since the tablet carries a one-year replacement warranty, I request you to inspect and replace the faulty unit within seven days. A prompt resolution will uphold your showroom’s trusted reputation.

Yours sincerely
Meera`
      }
    ]
  },
  {
    id: 'writing-analytical-paragraph',
    category: 'Analytical Paragraph',
    title: 'Analytical Paragraph (Data, Charts & Cues)',
    wordLimit: '100–120 words',
    marksBreakdown: '5 Marks (Content: 2 | Organisation of Ideas: 2 | Accuracy: 1)',
    formatSteps: [
      { part: '1. Single-Paragraph Structure (NO Heading Required, or brief 1-line title)', detail: 'Write strictly as ONE cohesive, well-connected paragraph—never split into bullet points.' },
      { part: '2. Opening Topic Sentence', detail: 'Introduce what the chart/table/cues depict ("The given bar graph illustrates...").' },
      { part: '3. Analytical Comparison & Extremes', detail: 'Highlight highest, lowest, sharp rises, steady declines, and comparative ratios using exact figures.' },
      { part: '4. Concluding Synthesis', detail: 'Wrap up the overall trend or takeaway in 1 crisp sentence without inventing outside data.' }
    ],
    stepByStepMethod: [
      'Read all axes, units (%, crores, hours), and time spans carefully before writing.',
      'Use analytical vocabulary: "surged", "witnessed a marginal decline", "accounted for nearly", "in stark contrast to", "peaked at".',
      'Never add personal opinions or imaginary reasons unless asked; stick strictly to given data/cues.',
      'Keep word count strictly between 100 and 120 words.'
    ],
    solvedExample: {
      prompt:
        'The survey below shows how Class 10 students spend their free hours weekly: Reading Books (15%), Outdoor Sports (30%), Social Media & Gaming (40%), Creative Hobbies (15%). Write an analytical paragraph in 100–120 words.',
      modelAnswer: `The given survey illustrates the weekly leisure-time distribution among Class 10 students across four primary activities. A striking dominance of digital engagement is evident, as social media and gaming alone account for the highest share at 40%, nearly matching the combined share of reading and creative pursuits. Outdoor sports rank second at 30%, demonstrating that a sizable section of teenagers still values physical fitness despite digital distractions. Conversely, both reading books and creative hobbies trail evenly at 15% each, indicating declining voluntary engagement with print reading and hands-on arts. Overall, the data highlights an urgent need to rebalance teenagers’ leisure schedules by encouraging offline hobbies and reading alongside sports.`
    },
    practicePrompts: [
      {
        id: 'wp-para-1',
        prompt:
          'Write an analytical paragraph (100–120 words) based on the following city library membership data over three years: 2023 (Print: 1,200 | E-Book: 400), 2024 (Print: 1,050 | E-Book: 750), 2025 (Print: 900 | E-Book: 1,300).',
        requiredElements: ['illustrates', '2023', '2025', 'print', 'e-book'],
        keywords: ['illustrates', 'decline', 'surge', 'overtook', 'trend', 'overall', 'contrast'],
        improvedModel: `The given data compares city library membership trends between print and e-book borrowers from 2023 to 2025. In 2023, print readers dominated with 1,200 members, three times higher than e-book subscribers at 400. However, over the next two years, a clear structural shift occurred: print memberships witnessed a steady decline of 150 annually, falling to 1,050 in 2024 and 900 in 2025. In sharp contrast, e-book memberships surged more than threefold, rising to 750 in 2024 and overtaking print at 1,300 in 2025. Overall, total library membership expanded from 1,600 to 2,200, reflecting growing reader preference for convenient digital formats.`
      }
    ]
  }
];
