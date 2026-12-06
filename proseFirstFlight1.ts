import { ProseChapter } from '../types';

export const FIRST_FLIGHT_PROSE_PART_1: ProseChapter[] = [
  {
    id: 'ff-1-letter-to-god',
    number: 1,
    book: 'first-flight-prose',
    bookLabel: 'First Flight – Prose',
    title: 'A Letter to God',
    author: 'G.L. Fuentes',
    quickSummary30s:
      'Lencho, a poor farmer, loses his entire corn crop to a sudden hailstorm. With blind faith in God, he writes a letter asking for 100 pesos. Moved by his faith, the postmaster collects 70 pesos from staff and signs the envelope "God". Ironically, Lencho suspects the post office employees stole the missing 30 pesos.',
    detailedSummary: [
      'Lencho lived in a solitary house on the crest of a low hill overlooking his ripe cornfield and river. All morning he scanned the northeast sky hoping for rain to nourish his harvest.',
      'During supper, big drops of rain began falling. Overjoyed, Lencho compared raindrops to silver coins. Suddenly, a strong wind blew and huge hailstones pelted the valley for an hour, turning the field white as if covered with salt and destroying every leaf and flower.',
      'Left with nothing to eat that year, Lencho pinned his sole hope on God. Though a hardworking ox-like farmer, he knew how to write. On Sunday morning, he wrote a letter addressed simply "To God" asking for one hundred pesos to sow his field again and survive until harvest.',
      'At the post office, a postman laughed heartily at the unusual address before handing it to the amiable, fat postmaster. Reading Lencho’s unshakeable faith, the postmaster turned serious and decided to answer the letter by collecting money.',
      'Contributing part of his own salary and gathering donations from colleagues and friends for an act of charity, the postmaster managed to collect seventy pesos and mailed it signed only "God".',
      'Next Sunday, Lencho came early and opened the envelope without any surprise—only anger upon counting seventy pesos. Convinced God could never make a mistake or deny him, he immediately wrote a second letter asking God to send the remaining thirty pesos directly, not through the mail, because he believed the post office employees were a "bunch of crooks".'
    ],
    sections: [
      {
        heading: '1. The Valley, Hope for Rain, and the Hailstorm',
        explanation:
          'Establishes Lencho’s deep bond with the land and his family’s dependence on a single harvest. What begins as refreshing rain—celebrated as new coins—abruptly shifts into destructive hailstones, showing nature’s unpredictable power.'
      },
      {
        heading: '2. Despair and Unconditional Faith',
        explanation:
          'Standing in the ruined field, Lencho calculates his loss ("a plague of locusts would have left more than this"). Yet his belief in divine justice remains absolute: "no one dies of hunger." He writes directly to God for 100 pesos.'
      },
      {
        heading: '3. Empathy at the Post Office',
        explanation:
          'The postman’s initial amusement contrasts with the postmaster’s emotional maturity. Rather than mocking Lencho, the postmaster respects his faith and mobilizes collective human kindness to raise 70 pesos.'
      },
      {
        heading: '4. Situational Irony in the Second Letter',
        explanation:
          'Instead of feeling grateful, Lencho becomes indignant at the 30-peso shortfall. His blind certainty in heaven blinds him to earthly generosity, leading him to accuse his very benefactors of theft.'
      }
    ],
    scenes: [
      {
        title: 'Hilltop House & Storm Clouds',
        caption: 'Lencho gazes northeast over his lush cornfield, praying for a gentle shower.',
        mood: 'Expectant',
        visualTheme: 'storm-letter'
      },
      {
        title: 'The Salt-White Ruined Field',
        caption: 'An hour-long hailstorm strips every stalk bare, leaving the valley frozen and silent.',
        mood: 'Desolate',
        visualTheme: 'storm-letter'
      },
      {
        title: 'Postmaster’s Secret Charity',
        caption: 'Touched by Lencho’s letter, the postmaster and clerks pool seventy pesos into an envelope signed "God".',
        mood: 'Compassionate',
        visualTheme: 'storm-letter'
      },
      {
        title: 'The Second Letter of Irony',
        caption: 'Counting only seventy pesos, Lencho frowns and warns God against the "crooks" at the post office.',
        mood: 'Ironic',
        visualTheme: 'storm-letter'
      }
    ],
    characters: [
      {
        name: 'Lencho',
        role: 'Protagonist & Peasant Farmer',
        overview:
          'A simple, industrious farmer whose absolute faith in God is both admirable and naive, ultimately clouding his judgment of fellow humans.',
        traits: [
          { trait: 'Hardworking', example: 'Described as an "ox of a man", working tirelessly in the fields yet still literate.' },
          { trait: 'Unshakeable Faith', example: 'Shows zero surprise upon receiving an envelope from God; only anger at the missing amount.' },
          { trait: 'Suspicious & Naive', example: 'Immediately brands the helpful postal workers a "bunch of crooks" without proof.' }
        ]
      },
      {
        name: 'The Postmaster',
        role: 'Foil & Anonymous Benefactor',
        overview:
          'A pleasant, generous official who transforms laughter into empathy and proves that human kindness often answers prayers.',
        traits: [
          { trait: 'Empathetic', example: 'Wishes he had Lencho’s level of faith and refuses to let it break.' },
          { trait: 'Generous & Resourceful', example: 'Donates part of his salary and persuades colleagues to contribute.' },
          { trait: 'Humble', example: 'Signs the letter simply "God", seeking no personal credit or gratitude.' }
        ]
      }
    ],
    centralIdea:
      'While absolute faith gives humans strength to endure devastating loss, blind faith coupled with distrust of humanity can prevent us from recognizing goodness right in front of us.',
    themes: [
      'Power and limits of blind faith',
      'Humanity and selfless charity',
      'Nature’s dual power to nurture and destroy',
      'Situational irony and ingratitude'
    ],
    symbols: [
      { symbol: 'Raindrops as New Coins', meaning: 'Prosperity, economic survival, and harvest wealth.' },
      { symbol: 'Hailstones as Frozen Pearls / Salt', meaning: 'Deceptive beauty that brings total ruin and barrenness.' },
      { symbol: 'The Letter Signed "God"', meaning: 'Compassion as the true earthly vehicle of divine help.' }
    ],
    literaryDevices: [
      {
        device: 'Metaphor',
        explanation: 'Direct comparison without "like" or "as".',
        example: 'Big raindrops compared to ten-cent pieces; Lencho called "an ox of a man".'
      },
      {
        device: 'Simile',
        explanation: 'Explicit comparison using "like" or "as".',
        example: 'The ruined cornfield looked "as if covered with salt".'
      },
      {
        device: 'Situational Irony',
        explanation: 'Sharp contrast between what happens and what is expected.',
        example: 'Lencho calls the very people who gave him 70 pesos "a bunch of crooks".'
      },
      {
        device: 'Personification',
        explanation: 'Giving human qualities to non-human entities.',
        example: 'The field "draped in a curtain of rain".'
      }
    ],
    vocabulary: [
      { word: 'Crest', meaning: 'Top of a hill or ridge', context: 'Lencho’s house stood on the crest of a low hill.' },
      { word: 'Draped', meaning: 'Covered or wrapped loosely', context: 'The cornfield was draped in a curtain of rain.' },
      { word: 'Locusts', meaning: 'Swarming insects that devour crops', context: 'Even a plague of locusts would have left more crop.' },
      { word: 'Amiable', meaning: 'Friendly and pleasant', context: 'The postmaster was a fat, amiable fellow.' },
      { word: 'Contentment', meaning: 'A state of peaceful satisfaction', context: 'The postmaster watched Lencho with contentment after helping.' }
    ],
    keyLines: [
      {
        line: 'A plague of locusts would have left more than this.',
        meaning: 'Highlights the totality of the hailstorm’s destruction—not a single leaf survived.'
      },
      {
        line: 'God could not have made a mistake, nor could he have denied Lencho.',
        meaning: 'Shows Lencho’s dogmatic certainty in God, which forces him to blame humans for the missing 30 pesos.'
      }
    ],
    moral:
      'Faith inspires resilience, yet true wisdom lies in appreciating human kindness and verifying facts before judging others.',
    shortQuestions: [
      {
        question: 'Why did Lencho say the raindrops were like "new coins"?',
        answer:
          'Lencho’s ripe cornfield badly needed a shower for a bumper harvest. Good crops meant money and food for his family, so big drops felt like ten-cent pieces and little ones like five-cent pieces.',
        marks: 3,
        keywords: ['harvest', 'money', 'ten-cent', 'five-cent', 'prosperity'],
        year: 'CBSE 2020'
      },
      {
        question: 'Why did the postmaster decide to answer Lencho’s letter?',
        answer:
          'The postmaster was deeply moved by Lencho’s immense faith in God. So that the writer’s faith would not be shaken, he resolved to send money by collecting contributions from his staff and friends.',
        marks: 3,
        keywords: ['moved', 'faith', 'shaken', 'charity', 'staff'],
        year: 'CBSE 2023'
      }
    ],
    longQuestions: [
      {
        question:
          'There are two kinds of conflict in "A Letter to God": between humans and nature, and between humans themselves. Discuss.',
        answer:
          'The first conflict is between Lencho and nature. Although Lencho works hard and hopes for gentle rain, a violent hailstorm wipes out his entire corn harvest in one hour, exposing human helplessness before natural calamities. The second conflict is psychological and social—between humans themselves. Moved by compassion, the postmaster and his colleagues sacrifice part of their income to send Lencho 70 pesos anonymously. Yet Lencho, lacking trust in fellow humans, misinterprets the shortfall and labels his helpers "a bunch of crooks." Thus, G.L. Fuentes illustrates how human empathy bridges crises while suspicion creates ironic division.',
        marks: 6,
        keywords: ['conflict', 'hailstorm', 'nature', 'postmaster', 'irony', 'crooks'],
        year: 'CBSE 2019'
      }
    ],
    competencyQuestions: [
      {
        question:
          'If you were the postmaster reading Lencho’s second letter, how would you feel and respond? Justify using traits from the story.',
        skillFocus: 'Empathy & Critical Evaluation',
        answer:
          'As the amiable and empathetic postmaster, I would initially feel stung by being called a "crook" despite sacrificing part of my salary. However, recognizing Lencho’s simple, unworldly faith, I would feel amused rather than vengeful—understanding that his gratitude was simply misdirected toward heaven rather than earthly helpers.',
        keywords: ['amiable', 'empathy', 'sacrifice', 'faith', 'misdirected']
      }
    ],
    extractBased: {
      contextSummary: 'The postmaster reacts upon seeing the letter addressed to God.',
      excerpt:
        'The postmaster—a fat, amiable fellow—also broke out laughing, but almost immediately he turned serious and, tapping the letter on his desk, commented, "What faith! I wish I had the faith of the man who wrote this letter."',
      questions: [
        {
          question: 'Why did the postmaster turn serious immediately after laughing?',
          answer: 'He realized the depth and sincerity of Lencho’s extraordinary faith in God.',
          type: 'Short'
        },
        {
          question: 'What did the postmaster decide to do next?',
          answer: 'To collect money from staff and friends to answer the letter.',
          type: 'MCQ',
          options: [
            'To throw the letter away',
            'To summon Lencho for questioning',
            'To collect money from staff and friends to answer the letter',
            'To report Lencho to the police'
          ]
        },
        {
          question: 'Which trait of the postmaster is revealed here?',
          answer: 'Deep empathy and respect for sincere human belief.',
          type: 'Short'
        }
      ]
    },
    revisionNotes: [
      'Setting: Solitary house on the crest of a low hill overlooking a valley.',
      'Crop destroyed: Cornfield (ripe with flowers) ruined by 1-hour hailstorm.',
      'Amount requested: 100 pesos | Amount collected & sent: 70 pesos.',
      'Key irony: Helpful postal workers called "a bunch of crooks".',
      'Author: G.L. Fuentes | Tone: Humorous yet deeply ironic.'
    ],
    mindMap: {
      center: 'A Letter to God',
      branches: [
        { label: 'Crisis', points: ['Hopes for rain', 'Hailstorm ruins corn', 'Fears starvation'] },
        { label: 'Faith Action', points: ['Writes to God', 'Asks 100 pesos', 'Mails on Sunday'] },
        { label: 'Humanity', points: ['Postmaster moved', 'Staff donate 70 pesos', 'Signed "God"'] },
        { label: 'Irony', points: ['Counts 70 pesos', 'Writes 2nd letter', 'Calls staff crooks'] }
      ]
    },
    flashcards: [
      { front: 'How much money did Lencho ask God for, and how much did he receive?', back: 'He asked for 100 pesos and received 70 pesos.', tag: 'Plot Fact' },
      { front: 'Why did Lencho compare raindrops to coins?', back: 'Rain ensured a rich corn harvest that would bring money to his family.', tag: 'Metaphor' },
      { front: 'What is the central irony at the end of the story?', back: 'Lencho calls the kind postal workers who donated 70 pesos "a bunch of crooks".', tag: 'Irony' }
    ],
    quiz: [
      {
        id: 'ff1-q1',
        chapterId: 'ff-1-letter-to-god',
        chapterTitle: 'A Letter to God',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'What destroyed Lencho’s cornfield completely?',
        options: ['A plague of locusts', 'A heavy hailstorm', 'A river flood', 'Wild animals'],
        correctAnswer: 'A heavy hailstorm',
        explanation: 'A strong wind brought large hailstones for an hour, stripping every leaf and flower.'
      },
      {
        id: 'ff1-q2',
        chapterId: 'ff-1-letter-to-god',
        chapterTitle: 'A Letter to God',
        difficulty: 'Medium',
        type: 'fill-blank',
        question: 'The postmaster managed to collect _______ pesos for Lencho.',
        correctAnswer: '70',
        explanation: 'He collected a little more than half of 100 pesos—specifically seventy pesos.'
      },
      {
        id: 'ff1-q3',
        chapterId: 'ff-1-letter-to-god',
        chapterTitle: 'A Letter to God',
        difficulty: 'Difficult',
        type: 'assertion-reason',
        question:
          'Assertion (A): Lencho showed no surprise when he received the money envelope.\nReason (R): He knew the postmaster had organized a charity drive for him.',
        options: [
          'Both A and R are true, and R explains A',
          'Both A and R are true, but R does not explain A',
          'A is true, but R is false',
          'A is false, but R is true'
        ],
        correctAnswer: 'A is true, but R is false',
        explanation: 'Lencho was unsurprised because of his total confidence in God; he had no idea the postmaster sent it.'
      },
      {
        id: 'ff1-q4',
        chapterId: 'ff-1-letter-to-god',
        chapterTitle: 'A Letter to God',
        difficulty: 'Medium',
        type: 'competency',
        question: 'Which statement best captures the postmaster’s character?',
        options: [
          'He mocks rural superstition publicly',
          'He values empathy and preserves another human’s faith quietly',
          'He expects public praise for his donation',
          'He refuses to help people he does not know'
        ],
        correctAnswer: 'He values empathy and preserves another human’s faith quietly',
        explanation: 'Signing the envelope "God" shows selfless generosity without seeking recognition.'
      }
    ]
  },
  {
    id: 'ff-2-nelson-mandela',
    number: 2,
    book: 'first-flight-prose',
    bookLabel: 'First Flight – Prose',
    title: 'Nelson Mandela: Long Walk to Freedom',
    author: 'Nelson Rolihlahla Mandela',
    quickSummary30s:
      'Extracted from his autobiography, this chapter describes May 10, 1994—South Africa’s historic inauguration of its first non-racial democratic government. Mandela reflects on apartheid’s brutality, the courage of fallen freedom fighters, twin obligations to family and country, and how both oppressor and oppressed need liberation from hatred.',
    detailedSummary: [
      'On the bright autumn morning of 10 May 1994, world leaders gathered at the sandstone amphitheatre of the Union Buildings in Pretoria for the installation of South Africa’s first democratic, non-racial government.',
      'Accompanied by his daughter Zenani, Nelson Mandela took the oath as President, promising to uphold the Constitution and liberate South Africans from poverty, deprivation, and discrimination.',
      'South African jets flew in a precision display, trailing black, red, green, blue, and gold smoke of the new national flag, while two national anthems—"Nkosi Sikelel’ iAfrika" and "Die Stem"—were sung together as a symbol of unity.',
      'Mandela reflected on the dark decades of apartheid—one of the harshest racial systems in human history—which forged extraordinary leaders of courage and resilience like Oliver Tambo, Walter Sisulu, and Chief Luthuli.',
      'He explained that every individual has twin obligations: one to family and another to community and country. Under apartheid, fulfilling duty to one’s people inevitably led to imprisonment and isolation from family.',
      'Gradually realizing that his childhood "freedom" was an illusion while his people were in chains, Mandela transformed from a frightened young man into a bold rebel. He concluded that the oppressor is as much a prisoner of prejudice as the oppressed, and both must be liberated.'
    ],
    sections: [
      {
        heading: '1. The Historic Inauguration (10 May 1994)',
        explanation:
          'At the Union Buildings in Pretoria—once the seat of white supremacy—a rainbow gathering of nations celebrates the birth of a non-racial democracy.'
      },
      {
        heading: '2. Symbolism of Anthems & Military Salute',
        explanation:
          'Generals who would once have arrested Mandela now salute him, showing loyalty to democracy. Singing both black and white anthems embodies reconciliation.'
      },
      {
        heading: '3. Meaning of Courage & Triumph Over Fear',
        explanation:
          'Mandela defines courage not as the absence of fear, but the victory over it. Oppression unintentionally produced heroes of unbreakable character.'
      },
      {
        heading: '4. Twin Obligations & Evolving Freedom',
        explanation:
          'Traces Mandela’s personal journey from carefree boy to student wanting transitory freedoms, to activist fighting for indivisible collective freedom.'
      }
    ],
    scenes: [
      {
        title: 'Pretoria Amphitheatre Dawn',
        caption: 'World dignitaries assemble beneath a clear autumn sky to witness South Africa’s rebirth.',
        mood: 'Triumphant',
        visualTheme: 'freedom-sunrise'
      },
      {
        title: 'Two Anthems & Jet Trails',
        caption: 'Impala jets paint the new flag across the sky while citizens sing side by side.',
        mood: 'Unified',
        visualTheme: 'freedom-sunrise'
      },
      {
        title: 'Legacy of Fallen Patriots',
        caption: 'Mandela remembers comrades who sacrificed their lives so equality could rise.',
        mood: 'Solemn',
        visualTheme: 'freedom-sunrise'
      },
      {
        title: 'Liberation of Oppressor & Oppressed',
        caption: 'A dawn of empathy breaks chains of hatred for every citizen alike.',
        mood: 'Visionary',
        visualTheme: 'freedom-sunrise'
      }
    ],
    characters: [
      {
        name: 'Nelson Mandela',
        role: 'Statesman & Autobiography Narrator',
        overview:
          'A humble, visionary leader who endured 27+ years of imprisonment yet emerged without bitterness, championing reconciliation over revenge.',
        traits: [
          { trait: 'Grateful & Humble', example: 'Calls himself "simply the sum of all those African patriots who had gone before me".' },
          { trait: 'Courageous', example: 'Stood firm against brutal torture, viewing courage as triumph over fear.' },
          { trait: 'Compassionate', example: 'Believed love comes more naturally to the human heart than hate.' }
        ]
      }
    ],
    centralIdea:
      'True freedom is indivisible; lasting peace is achieved not through hatred or vengeance, but through equality, moral courage, and mutual liberation.',
    themes: [
      'Triumph of democracy over racial apartheid',
      'True meaning of courage and sacrifice',
      'Twin obligations of citizens',
      'Love as a stronger force than hate'
    ],
    symbols: [
      { symbol: 'Autumn Day (May 10)', meaning: 'Harvest of freedom after decades of wintery oppression.' },
      { symbol: 'Singing Two National Anthems', meaning: 'Racial reconciliation and shared national identity.' },
      { symbol: 'Flame That Can Be Hidden', meaning: 'Human goodness—never extinguished even in darkest prisons.' }
    ],
    literaryDevices: [
      { device: 'Metaphor', explanation: 'Implicit comparison.', example: 'Human goodness compared to "a flame that can be hidden but never extinguished".' },
      { device: 'Antithesis', explanation: 'Contrasting ideas balanced in parallel structure.', example: '"The oppressed and the oppressor alike are robbed of their humanity."' },
      { device: 'Alliteration', explanation: 'Repetition of initial consonant sounds.', example: '"Man’s goodness", "depths of oppression".' }
    ],
    vocabulary: [
      { word: 'Apartheid', meaning: 'System of institutionalized racial segregation', context: 'Apartheid created a deep wound in South Africa.' },
      { word: 'Emancipation', meaning: 'Setting free from legal or political restrictions', context: 'Mandela pledged to liberate people from continuing bondage.' },
      { word: 'Transitory', meaning: 'Temporary; not permanent', context: 'As a student, Mandela only desired transitory freedoms.' },
      { word: 'Indivisible', meaning: 'Unable to be divided or separated', context: 'The chains on any one citizen were chains on all.' }
    ],
    keyLines: [
      {
        line: 'Courage was not the absence of fear, but the triumph over it.',
        meaning: 'Brave people still feel fear; what makes them heroic is refusing to let fear stop them.'
      },
      {
        line: 'The oppressor must be liberated just as surely as the oppressed.',
        meaning: 'Hatred dehumanizes the one who inflicts cruelty as well as the victim.'
      }
    ],
    moral:
      'Freedom demands responsibility, gratitude toward past sacrifices, and the courage to replace hatred with justice.',
    shortQuestions: [
      {
        question: 'What did Mandela mean by "twin obligations"?',
        answer:
          'Every person has two duties: first to their family, parents, spouse, and children; second to their community, people, and country. Under apartheid, a Black South African who served his country was forced to live apart from his family.',
        marks: 3,
        keywords: ['family', 'community', 'country', 'apartheid', 'punished'],
        year: 'CBSE 2022'
      },
      {
        question: 'How did Mandela’s understanding of freedom change with age?',
        answer:
          'As a boy, freedom meant running in fields and roasting mealies. As a student, he wanted transitory personal freedoms like staying out late. As a young man in Johannesburg, he realized freedom was indivisible—meaning his brothers and sisters also had to be free.',
        marks: 3,
        keywords: ['boyhood', 'transitory', 'indivisible', 'brothers', 'hunger'],
        year: 'CBSE 2024'
      }
    ],
    longQuestions: [
      {
        question:
          'How does Mandela justify that "depths of oppression" create "heights of character"? Explain with reference to the chapter.',
        answer:
          'Mandela observed that decades of brutal racial apartheid caused unimaginable suffering in South Africa, yet out of that extreme cruelty rose men of extraordinary courage, wisdom, and generosity—leaders such as Oliver Tambo, Walter Sisulu, Chief Luthuli, Yusuf Dadoo, and Bram Fischer. Just as immense pressure turns carbon into diamonds, relentless persecution tested ordinary citizens and forged unbreakable resilience. Their moral strength proved that human goodness is like a flame that can be hidden under tyranny, yet never extinguished.',
        marks: 6,
        keywords: ['apartheid', 'diamonds', 'Oliver Tambo', 'Walter Sisulu', 'resilience', 'flame'],
        year: 'CBSE 2020'
      }
    ],
    competencyQuestions: [
      {
        question:
          'Why did the generals salute Mandela when years earlier they would have arrested him? What lesson about institutional power does this teach?',
        skillFocus: 'Historical & Civic Reasoning',
        answer:
          'Their salute reflected loyalty not merely to an individual, but to the newly elected democratic Constitution. It shows how lawful democratic change transforms state institutions from tools of oppression into guardians of citizen rights.',
        keywords: ['democracy', 'constitution', 'loyalty', 'transformation']
      }
    ],
    extractBased: {
      contextSummary: 'Mandela speaks on human capacity for love versus hate.',
      excerpt:
        'No one is born hating another person because of the colour of his skin, or his background, or his religion. People must learn to hate, and if they can learn to hate, they can be taught to love, for love comes more naturally to the human heart than its opposite.',
      questions: [
        {
          question: 'According to Mandela, why is hate unnatural?',
          answer: 'Because nobody is born with hatred; it is learned socially, whereas love is natural.',
          type: 'Short'
        },
        {
          question: 'Where did Mandela witness a glimmer of humanity even in darkest times?',
          answer: 'In a prison guard’s brief moment of compassion.',
          type: 'MCQ',
          options: [
            'At an international summit',
            'In a prison guard’s brief moment of compassion',
            'During the jet flypast',
            'In his childhood village'
          ]
        }
      ]
    },
    revisionNotes: [
      'Date: 10 May 1994 | Place: Union Buildings amphitheatre, Pretoria.',
      'Deputy Presidents: Mr. de Klerk (2nd) & Thabo Mbeki (1st).',
      'Two Anthems: Nkosi Sikelel’ iAfrika (Black) & Die Stem (White).',
      'Freedom stages: Boyhood (illusion) -> Student (transitory) -> Adult (indivisible).',
      'Core message: Both oppressor and oppressed are robbed of humanity.'
    ],
    mindMap: {
      center: 'Long Walk to Freedom',
      branches: [
        { label: 'Inauguration', points: ['10 May 1994', 'Pretoria Union Buildings', 'Rainbow gathering'] },
        { label: 'Ideals', points: ['Courage = triumph over fear', 'Love is natural', 'No racial supremacy'] },
        { label: 'Obligations', points: ['Family duty', 'National duty', 'Conflict under apartheid'] },
        { label: 'Freedom Arc', points: ['Boyhood illusion', 'Transitory freedom', 'Indivisible freedom'] }
      ]
    },
    flashcards: [
      { front: 'Who accompanied Nelson Mandela to the inauguration?', back: 'His daughter, Zenani.', tag: 'Fact' },
      { front: 'How does Mandela define courage?', back: 'Not the absence of fear, but the triumph over it.', tag: 'Key Quote' },
      { front: 'Why were two national anthems sung on 10 May 1994?', back: 'To symbolize unity and equality between Black and White South Africans.', tag: 'Symbolism' }
    ],
    quiz: [
      {
        id: 'ff2-q1',
        chapterId: 'ff-2-nelson-mandela',
        chapterTitle: 'Nelson Mandela: Long Walk to Freedom',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'Where did the historic 1994 inauguration ceremony take place?',
        options: ['Cape Town Harbour', 'Johannesburg Square', 'Union Buildings Amphitheatre, Pretoria', 'Durban Stadium'],
        correctAnswer: 'Union Buildings Amphitheatre, Pretoria',
        explanation: 'The sandstone amphitheatre in Pretoria had previously been the seat of white supremacy.'
      },
      {
        id: 'ff2-q2',
        chapterId: 'ff-2-nelson-mandela',
        chapterTitle: 'Nelson Mandela: Long Walk to Freedom',
        difficulty: 'Medium',
        type: 'fill-blank',
        question: 'Mandela stated that man’s goodness is a _______ that can be hidden but never extinguished.',
        correctAnswer: 'flame',
        explanation: 'Even in prison, a brief glimmer of humanity from a guard kept his faith in goodness alive.'
      },
      {
        id: 'ff2-q3',
        chapterId: 'ff-2-nelson-mandela',
        chapterTitle: 'Nelson Mandela: Long Walk to Freedom',
        difficulty: 'Difficult',
        type: 'competency',
        question: 'Why did Mandela say "the oppressed and the oppressor alike are robbed of their humanity"?',
        options: [
          'Because both lose their property in war',
          'Because hatred imprisons the oppressor’s conscience just as chains bind the victim',
          'Because the economy collapses during elections',
          'Because soldiers refuse to follow orders'
        ],
        correctAnswer: 'Because hatred imprisons the oppressor’s conscience just as chains bind the victim',
        explanation: 'A person who takes away another’s freedom becomes a prisoner of prejudice and narrow-mindedness.'
      }
    ]
  },
  {
    id: 'ff-3-two-stories-flying',
    number: 3,
    book: 'first-flight-prose',
    bookLabel: 'First Flight – Prose',
    title: 'Two Stories about Flying',
    author: 'Liam O’Flaherty & Frederick Forsyth',
    subParts: ['I. His First Flight', 'II. The Black Aeroplane'],
    quickSummary30s:
      'Part I tells of a timid young seagull terrified to leap off his ledge until hunger drives him to dive at a fish held by his mother, discovering his wings naturally support him. Part II follows a Dakota pilot flying from France to England who gets trapped inside massive storm clouds—all instruments fail until a mysterious black aeroplane guides him safely to a runway, then vanishes without trace.',
    detailedSummary: [
      'Part I (His First Flight): A young seagull sits alone on a cliff ledge while his two brothers and sister have already mastered flying. Though his wings are actually longer than his sister’s, he convinces himself they will never support him over the vast green sea.',
      'His parents scold, threaten to starve him, and ignore him for twenty-four hours. Driven frantic by hunger, he spots his mother tearing a piece of fish. She flies toward him with a scrap in her beak, pausing just out of reach.',
      'Maddened by hunger, the young seagull dives forward at the fish. Falling outward into empty space, panic seizes him for a moment before his wings spread naturally, catching the wind. Soaring gracefully, he joins his cheering family over the sea.',
      'Part II (The Black Aeroplane): A pilot flies his old Dakota DS 088 over peaceful sleeping France at 1:30 a.m., dreaming of an English breakfast with his family in London.',
      'Suddenly, huge black storm clouds loom like mountains ahead. With too little fuel to fly around them or return to Paris, he takes the risk and plunges straight into the pitch-black storm. Inside, the compass spins wildly, the radio dies, and he is completely lost.',
      'Miraculously, another pilot in an unlit black aeroplane appears beside him and signals "Follow me." Guiding him through the blackness for thirty minutes on his final fuel drops, the stranger leads him safely down to a bright runway—only for the control tower lady to shock him by saying no other plane was on the radar that stormy night.'
    ],
    sections: [
      {
        heading: 'Part I: Paralysis of Self-Doubt & Hunger Catalyst',
        explanation:
          'The seagull’s obstacle is purely psychological—his wings are capable, yet fear freezes him. Tough parental love uses hunger to push him past his comfort zone.'
      },
      {
        heading: 'Part I: The Plunge & Triumph of Flight',
        explanation:
          'Taking the first scary step unlocks innate capability. His terror lasts only a minute before turning into exhilaration as he floats on the green sea.'
      },
      {
        heading: 'Part II: Risking the Storm Clouds',
        explanation:
          'Impatience to reach home makes the Dakota pilot gamble on flying straight into dangerous storm clouds without sufficient fuel.'
      },
      {
        heading: 'Part II: The Mysterious Rescue & Open Ending',
        explanation:
          'When technology fails (dead compass and radio), an inexplicable black plane guides him to safety, leaving readers wondering if it was his own subconscious intuition or supernatural grace.'
      }
    ],
    scenes: [
      {
        title: 'Lonely Cliff Ledge',
        caption: 'The timid young seagull watches his siblings dive effortlessly into the sea air.',
        mood: 'Fearful',
        visualTheme: 'ocean-flight'
      },
      {
        title: 'The Dive & Open Wings',
        caption: 'Lunging for fish in his mother’s beak, he falls—and discovers the wind holding him aloft.',
        mood: 'Exhilarated',
        visualTheme: 'ocean-flight'
      },
      {
        title: 'Inside the Black Storm',
        caption: 'Dakota DS 088 tosses in pitch darkness with a dead radio and spinning compass.',
        mood: 'Suspenseful',
        visualTheme: 'night-plane'
      },
      {
        title: 'Radar Mystery at Midnight',
        caption: 'Safely landed on the runway, the pilot learns his plane was the only dot on the radar.',
        mood: 'Mysterious',
        visualTheme: 'night-plane'
      }
    ],
    characters: [
      {
        name: 'The Young Seagull (Part I)',
        role: 'Timid Learner',
        overview: 'Represents anyone held back by self-doubt before discovering hidden courage.',
        traits: [
          { trait: 'Fearful & Hesitant', example: 'Refuses to run to the brink even when threatened with starvation.' },
          { trait: 'Adaptable', example: 'Once airborne, quickly forgets his fear and enjoys diving and soaring.' }
        ]
      },
      {
        name: 'The Mother Seagull (Part I)',
        role: 'Wise Mentor',
        overview: 'Balances tough love with strategic encouragement to help her child become independent.',
        traits: [
          { trait: 'Clever & Caring', example: 'Hovers just within reach with fish to tempt him into taking his first leap.' }
        ]
      },
      {
        name: 'The Dakota Pilot (Part II)',
        role: 'Narrator & Aviator',
        overview: 'Eager to reunite with family, impulsive in taking a dangerous shortcut, yet attentive enough to follow rescue cues.',
        traits: [
          { trait: 'Impulsive yet Optimistic', example: 'Enters dark storm clouds thinking about English breakfast.' },
          { trait: 'Obedient in Crisis', example: 'Follows the mysterious black aeroplane like an obedient child.' }
        ]
      }
    ],
    centralIdea:
      'Overcoming fear requires taking the first daring leap of faith; in moments of crisis when reason and instruments fail, unexpected help—whether inner intuition or unseen grace—guides us home.',
    themes: [
      'Conquering self-doubt through action',
      'Role of parents in fostering independence',
      'Mystery, intuition, and human vulnerability',
      'Risk vs. judgment in moments of haste'
    ],
    symbols: [
      { symbol: 'The Vast Green Sea', meaning: 'The unknown future that looks terrifying until we trust our wings.' },
      { symbol: 'The Black Aeroplane', meaning: 'Hope, inner survival instinct, or divine providence in darkness.' }
    ],
    literaryDevices: [
      { device: 'Simile', explanation: 'Comparison using like/as.', example: 'Storm clouds looked like "black mountains"; pilot followed "like an obedient child".' },
      { device: 'Onomatopoeia', explanation: 'Sound-imitating words.', example: '"Ga, ga, ga", "Gaw-col-ah" (calls of the seagulls).' },
      { device: 'Suspense & Mystery', explanation: 'Withholding final explanation.', example: 'Unanswered question of who flew the black aeroplane.' }
    ],
    vocabulary: [
      { word: 'Brink', meaning: 'Extreme edge of land before a steep drop', context: 'He ran out to the brink of the ledge.' },
      { word: 'Upbraiding', meaning: 'Scolding or criticizing sharply', context: 'His parents flew around scolding and upbraiding him.' },
      { word: 'Maddened', meaning: 'Driven wild with intense emotion', context: 'Maddened by hunger, he dived at the fish.' },
      { word: 'Runway', meaning: 'Strip of paved ground where planes take off and land', context: 'He saw two long straight lines of lights—the runway!' }
    ],
    keyLines: [
      {
        line: 'He felt certain that his wings would never support him.',
        meaning: 'Shows that fear lives in imagination rather than physical weakness.'
      },
      {
        line: 'So who helped me to arrive there safely without a compass or a radio?',
        meaning: 'Leaves the mystery open—inviting reflection on intuition or miraculous aid.'
      }
    ],
    moral:
      'Growth begins the moment we step off the safe ledge of fear; never underestimate your unseen capabilities.',
    shortQuestions: [
      {
        question: 'How did the mother seagull trick the young seagull into flying?',
        answer:
          'Knowing hunger would conquer his fear, she picked up a piece of fish and flew close to his ledge, stopping mid-air just out of his reach. Maddened by hunger, he lunged forward and fell into space, forcing his wings to open.',
        marks: 3,
        keywords: ['hunger', 'fish', 'mid-air', 'dived', 'wings'],
        year: 'CBSE 2023'
      },
      {
        question: 'Why did the narrator fly his Dakota straight into the storm clouds?',
        answer:
          'He did not have enough fuel to fly north or south around the massive clouds or return to Paris. Driven by his strong desire to reach England in time for breakfast with his family, he took the risk.',
        marks: 3,
        keywords: ['fuel', 'Paris', 'breakfast', 'risk', 'England'],
        year: 'CBSE 2020'
      }
    ],
    longQuestions: [
      {
        question:
          'Compare the theme of courage and fear in both parts of "Two Stories about Flying".',
        answer:
          'Both stories explore flying as a test of courage. In "His First Flight," the fear is internal: the young seagull doubts his own wings and clings to safety until hunger pushes him into his maiden flight, proving that self-belief awakens once we act. In "The Black Aeroplane," the fear is external and sudden: an experienced pilot rushes into lethal storm clouds due to low fuel and homesickness. When technology fails, his survival depends on trusting a mysterious guide in the darkness. Together, both stories teach that courage means moving forward despite uncertainty.',
        marks: 6,
        keywords: ['internal', 'external', 'seagull', 'Dakota', 'courage', 'uncertainty'],
        year: 'CBSE 2024'
      }
    ],
    competencyQuestions: [
      {
        question:
          'Do you think the black aeroplane was real or a projection of the pilot’s survival instinct? Give two reasons supporting your view.',
        skillFocus: 'Interpretive Reasoning',
        answer:
          'It can be seen as a manifestation of his own subconscious flying instinct under extreme stress: first, no other plane appeared on the control tower radar; second, the pilot himself possessed years of experience to sense the runway lights once he kept calm and stayed level.',
        keywords: ['radar', 'instinct', 'subconscious', 'calm']
      }
    ],
    extractBased: {
      contextSummary: 'The Dakota pilot lands and questions the control centre.',
      excerpt:
        'She looked at me very strangely, and then laughed. "Another aeroplane? Up there in this storm? No other aeroplanes were flying tonight. Yours was the only one I could see on the radar."',
      questions: [
        {
          question: 'Who is "she" in the extract?',
          answer: 'The woman working at the airport control centre.',
          type: 'Short'
        },
        {
          question: 'Why did she laugh when the pilot asked about the other pilot?',
          answer: 'Because radar showed no other aircraft flying in that violent storm.',
          type: 'Short'
        }
      ]
    },
    revisionNotes: [
      'Part I Author: Liam O’Flaherty | Protagonist: Young Seagull afraid of his first flight.',
      'Trigger: 24 hours without food + mother tempting with a piece of fish.',
      'Part II Author: Frederick Forsyth | Aircraft: Old Dakota DS 088 (Paris to London).',
      'Crisis: 1:30 a.m. storm clouds, dead compass/radio, fuel for only 5-10 minutes left.',
      'Mystery: Unlit black plane leads him safely, absent from radar.'
    ],
    mindMap: {
      center: 'Two Stories about Flying',
      branches: [
        { label: 'His First Flight', points: ['Afraid on ledge', 'Siblings fly away', 'Mother fish trick', 'Soars over green sea'] },
        { label: 'Black Aeroplane', points: ['Dakota DS 088', 'Enters storm clouds', 'Instruments fail', 'Mystery plane saves'] }
      ]
    },
    flashcards: [
      { front: 'What was the name and number of the narrator’s plane in Part II?', back: 'Old Dakota DS 088.', tag: 'Fact' },
      { front: 'For how long had the young seagull been left alone without food?', back: 'Twenty-four hours.', tag: 'Detail' },
      { front: 'What happened to the compass and radio inside the storm?', back: 'The compass spun wildly and went dead; the radio also stopped working.', tag: 'Crisis' }
    ],
    quiz: [
      {
        id: 'ff3-q1',
        chapterId: 'ff-3-two-stories-flying',
        chapterTitle: 'Two Stories about Flying',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'Where was the Dakota pilot flying from and to?',
        options: ['London to New York', 'Paris to England', 'Rome to Paris', 'Madrid to London'],
        correctAnswer: 'Paris to England',
        explanation: 'He was flying over France back home to England at 1:30 a.m.'
      },
      {
        id: 'ff3-q2',
        chapterId: 'ff-3-two-stories-flying',
        chapterTitle: 'Two Stories about Flying',
        difficulty: 'Medium',
        type: 'fill-blank',
        question: 'The young seagull finally dived because he was maddened by _______.',
        correctAnswer: 'hunger',
        explanation: 'He had eaten nothing since the previous nightfall and lunged at the fish in his mother’s beak.'
      },
      {
        id: 'ff3-q3',
        chapterId: 'ff-3-two-stories-flying',
        chapterTitle: 'Two Stories about Flying',
        difficulty: 'Difficult',
        type: 'competency',
        question: 'What was unusual about the black aeroplane that guided the narrator?',
        options: [
          'It carried bright searchlights',
          'It had no lights on its wings and never appeared on radar',
          'It flew backwards above the storm',
          'Its pilot communicated over FM radio'
        ],
        correctAnswer: 'It had no lights on its wings and never appeared on radar',
        explanation: 'Despite having no wing lights, the pilot could see the stranger’s face clearly and follow it safely.'
      }
    ]
  },
  {
    id: 'ff-4-anne-frank',
    number: 4,
    book: 'first-flight-prose',
    bookLabel: 'First Flight – Prose',
    title: 'From the Diary of Anne Frank',
    author: 'Anne Frank',
    quickSummary30s:
      'Thirteen-year-old Anne Frank confides in her diary "Kitty" because she lacks a true best friend with whom she can share her deepest thoughts. She introduces her loving family and school life in Amsterdam before describing how her witty poem about a duckling family silenced her strict maths teacher, Mr. Keesing.',
    detailedSummary: [
      'Anne Frank begins by reflecting that writing a diary feels strange—both because she has never written one before and because she doubts anyone would care about a thirteen-year-old girl’s musings. Yet she feels a deep urge to get things off her chest.',
      'Believing "paper has more patience than people", Anne names her diary "Kitty" on her thirteenth birthday. Though surrounded by loving parents, an elder sister Margot, and thirty acquaintances, she cannot bring herself to talk about anything beyond everyday things.',
      'She provides a brief sketch of her family: her adorable father Otto Frank, mother Edith, sister Margot, and cherished grandmother in Holland whose death deeply saddened her. She also mentions her early schooling at Montessori Nursery School and affectionate farewell with Mrs. Kuperus.',
      'Moving to June 1942, Anne describes her classmates’ anxiety over promotion results. While Anne is confident about most subjects, mathematics worries her, and her maths teacher Mr. Keesing grows exasperated by her nonstop talking in class.',
      'As punishment, Mr. Keesing assigns her an essay on "A Chatterbox". Anne humorously argues that talking is a student’s trait inherited from her mother. Mr. Keesing laughs, then assigns two more essays—"An Incorrigible Chatterbox" and "Quack, Quack, Quack, Said Mistress Chatterbox".',
      'With help from her friend Sanne, who is good at poetry, Anne writes the third assignment in verse about a mother duck and father swan whose three ducklings are bitten to death for quacking too much. Mr. Keesing takes the joke sportingly, reads it aloud to classes, and allows Anne to talk thereafter.'
    ],
    sections: [
      {
        heading: '1. Why Anne Needs "Kitty"',
        explanation:
          'Loneliness amidst company: Anne has people to chat with, yet lacks a true confidante. Her diary becomes a loyal, non-judgmental friend.'
      },
      {
        heading: '2. Family Roots & Early Years',
        explanation:
          'Quickly sketches her emigration from Frankfurt to Holland so her diary entries make sense to future readers, showing warmth toward her father and late grandmother.'
      },
      {
        heading: '3. Classroom Tension & Result Anxiety',
        explanation:
          'Captures relatable teenage school life—students betting on who moves up, half the class quaking in their boots, and Anne’s playful honesty.'
      },
      {
        heading: '4. Turning Punishment into Creative Wit',
        explanation:
          'Anne uses logical humor and collaborative verse (with Sanne) to win over a strict teacher rather than sulking or rebelling rudely.'
      }
    ],
    scenes: [
      {
        title: 'Thirteenth Birthday & "Kitty"',
        caption: 'Anne opens her red-and-white diary, realizing paper has more patience than people.',
        mood: 'Reflective',
        visualTheme: 'diary-attic'
      },
      {
        title: 'Classroom Bets Before Results',
        caption: 'Classmates whisper nervously about maths scores while teachers meet behind closed doors.',
        mood: 'Playful',
        visualTheme: 'diary-attic'
      },
      {
        title: 'Mr. Keesing’s Extra Homework',
        caption: 'Stern Mr. Keesing assigns essays on "A Chatterbox" to quiet the lively Anne.',
        mood: 'Challenging',
        visualTheme: 'diary-attic'
      },
      {
        title: 'The Duckling Poem Triumph',
        caption: 'Mr. Keesing laughs heartily at Anne’s satirical poem and stops assigning penalties.',
        mood: 'Heartwarming',
        visualTheme: 'diary-attic'
      }
    ],
    characters: [
      {
        name: 'Anne Frank',
        role: 'Diarist & Student',
        overview: 'Observant, articulate, witty, and emotionally perceptive thirteen-year-old.',
        traits: [
          { trait: 'Witty & Intelligent', example: 'Justifies talking as an inherited trait she cannot fully cure.' },
          { trait: 'Introspective', example: 'Recognizes the gap between casual friends and a real confidante.' },
          { trait: 'Warm-hearted', example: 'Lights an extra candle for her beloved grandmother on her birthday.' }
        ]
      },
      {
        name: 'Mr. Keesing',
        role: 'Mathematics Teacher',
        overview: 'Initially strict and old-fashioned, yet fair-minded with a strong sense of humor.',
        traits: [
          { trait: 'Disciplined yet Sportive', example: 'Punishes chatter creatively with essays, then appreciates Anne’s clever poem.' }
        ]
      }
    ],
    centralIdea:
      'Writing provides an honest refuge for teenage emotions, while creativity, humor, and respectful wit can disarm conflict and turn strict authority into mutual respect.',
    themes: [
      'Adolescent loneliness and need for self-expression',
      'Teacher–student bond and positive humor',
      'Resilience and optimism beneath looming Nazi persecution'
    ],
    symbols: [
      { symbol: 'Kitty (The Diary)', meaning: 'Unconditional listening, safe emotional sanctuary, and historical voice.' },
      { symbol: 'The Father Swan & Ducklings', meaning: 'Satirical mirror showing Mr. Keesing how harsh silence can be.' }
    ],
    literaryDevices: [
      { device: 'Metaphor', explanation: 'Implicit comparison.', example: '"Paper has more patience than people."' },
      { device: 'Satire & Humor', explanation: 'Playful exaggeration to make a point.', example: 'Calling talkativeness an inherited female trait and writing the duckling poem.' },
      { device: 'Idiom', explanation: 'Figurative everyday expression.', example: '"Quaking in its boots", "not to lose heart".' }
    ],
    vocabulary: [
      { word: 'Confide', meaning: 'Tell someone about a secret or private matter', context: 'Anne wanted a friend in whom she could confide.' },
      { word: 'Incorrigible', meaning: 'Not able to be changed or reformed', context: 'Her second essay title was "An Incorrigible Chatterbox".' },
      { word: 'Quaking', meaning: 'Shaking or trembling with fear', context: 'Half the class was quaking in its boots before results.' },
      { word: 'Ingenious', meaning: 'Clever, original, and inventive', context: 'Anne wanted to come up with convincing arguments to prove talking necessary.' }
    ],
    keyLines: [
      {
        line: 'Paper has more patience than people.',
        meaning: 'Written pages never interrupt, judge, or grow bored when someone pours out their heart.'
      },
      {
        line: 'Teachers are the most unpredictable creatures on earth.',
        meaning: 'Reflects students’ playful helplessness when waiting for exam promotions.'
      }
    ],
    moral:
      'Honest self-expression heals loneliness, and creative humor solves disagreements far better than anger.',
    shortQuestions: [
      {
        question: 'Why did Anne think "paper has more patience than people"?',
        answer:
          'Anne felt depressed and lacked a real confidante despite having family and friends. Paper listens silently without judging, interrupting, or getting tired of one’s feelings, making her diary a safer outlet than people.',
        marks: 3,
        keywords: ['confidante', 'listen', 'judge', 'feelings', 'patience'],
        year: 'CBSE 2023'
      },
      {
        question: 'How did Mr. Keesing react to Anne’s third essay written in verse?',
        answer:
          'Instead of feeling offended by the poem about a father swan biting his ducklings for quacking, Mr. Keesing understood the humor, read it aloud to Anne’s class and others, and never punished her for talking again.',
        marks: 3,
        keywords: ['verse', 'humor', 'read aloud', 'punished', 'accepted'],
        year: 'CBSE 2020'
      }
    ],
    longQuestions: [
      {
        question:
          'What impression do you form of Anne Frank as a student and young writer from her diary entries?',
        answer:
          'Anne emerges as a lively, observant, and deeply thoughtful teenager. As a student, she is confident in her abilities—except perhaps mathematics—and deeply connected to classmates like G.N. and Sanne, even though she jokes about boys being "dummies." She refuses to be crushed by Mr. Keesing’s punishments, instead responding with logical wit and imaginative poetry. As a writer, she shows remarkable maturity: she avoids listing dry facts, prefers capturing genuine emotions, and understands human nature keenly, turning an ordinary classroom conflict into memorable literature.',
        marks: 6,
        keywords: ['observant', 'witty', 'Sanne', 'Keesing', 'maturity', 'creative'],
        year: 'CBSE 2024'
      }
    ],
    competencyQuestions: [
      {
        question:
          'What does Mr. Keesing’s handling of Anne’s talkativeness teach modern educators about classroom discipline?',
        skillFocus: 'Critical Pedagogy & Character Analysis',
        answer:
          'Rather than humiliating or suspending Anne, Mr. Keesing channeled her verbal energy into writing tasks, and later possessed the humility to laugh at himself when outwitted creatively. Good discipline nurtures a student’s strengths instead of crushing their spirit.',
        keywords: ['channel', 'creativity', 'humility', 'strengths']
      }
    ],
    extractBased: {
      contextSummary: 'Anne explains why she keeps a diary.',
      excerpt:
        'I don’t want to jot down the facts in this diary the way most people would do, but I want the diary to be my friend, and I’m going to call this friend "Kitty".',
      questions: [
        { question: 'Why did Anne avoid listing mere facts?', answer: 'She wanted an emotional bond like a true friend, not a dry logbook.', type: 'Short' },
        {
          question: 'Who helped Anne write her third essay in verse?',
          answer: 'Her friend Sanne',
          type: 'MCQ',
          options: ['Margot', 'Sanne', 'Mrs. Kuperus', 'Mr. Keesing']
        }
      ]
    },
    revisionNotes: [
      'Diary Name: Kitty (gifted on 13th birthday, June 1942).',
      'Family: Otto Frank (father), Edith (mother), Margot (sister, b. 1926), Anne (b. 1929).',
      '3 Essays by Mr. Keesing: (1) A Chatterbox, (2) An Incorrigible Chatterbox, (3) Quack, Quack, Quack, Said Mistress Chatterbox.',
      'Helper for verse essay: Sanne.',
      'Key quote: "Paper has more patience than people."'
    ],
    mindMap: {
      center: 'Diary of Anne Frank',
      branches: [
        { label: 'Why "Kitty"', points: ['No true confidante', 'Paper has patience', 'Emotional outlet'] },
        { label: 'Family & Roots', points: ['Frankfurt to Holland', 'Grandmother’s love', 'Montessori school'] },
        { label: 'Mr. Keesing Saga', points: ['Talks in Maths', '3 essays assigned', 'Duckling poem wins'] }
      ]
    },
    flashcards: [
      { front: 'What name did Anne give her diary?', back: 'Kitty.', tag: 'Fact' },
      { front: 'Who was Mrs. Kuperus?', back: 'Anne’s Montessori teacher and headmistress, with whom she shared a tearful farewell.', tag: 'Character' },
      { front: 'What were the titles of the three essays assigned by Mr. Keesing?', back: 'A Chatterbox, An Incorrigible Chatterbox, and Quack, Quack, Quack, Said Mistress Chatterbox.', tag: 'Plot' }
    ],
    quiz: [
      {
        id: 'ff4-q1',
        chapterId: 'ff-4-anne-frank',
        chapterTitle: 'From the Diary of Anne Frank',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'Which subject was Anne least sure about passing?',
        options: ['History', 'English', 'Mathematics', 'Geography'],
        correctAnswer: 'Mathematics',
        explanation: 'Anne noted that she and her friends only worried about Maths, where Mr. Keesing taught.'
      },
      {
        id: 'ff4-q2',
        chapterId: 'ff-4-anne-frank',
        chapterTitle: 'From the Diary of Anne Frank',
        difficulty: 'Medium',
        type: 'fill-blank',
        question: 'Anne’s friend _______ helped her write the third essay in verse.',
        correctAnswer: 'Sanne',
        explanation: 'Sanne was good at poetry and offered to help Anne compose the verse about the ducks.'
      },
      {
        id: 'ff4-q3',
        chapterId: 'ff-4-anne-frank',
        chapterTitle: 'From the Diary of Anne Frank',
        difficulty: 'Difficult',
        type: 'assertion-reason',
        question:
          'Assertion (A): Mr. Keesing stopped punishing Anne after her third essay.\nReason (R): He took the satirical poem in good humour and admired her wit.',
        options: [
          'Both A and R are true, and R explains A',
          'Both A and R are true, but R does not explain A',
          'A is true, but R is false',
          'A is false, but R is true'
        ],
        correctAnswer: 'Both A and R are true, and R explains A',
        explanation: 'He read the poem to multiple classes and even began cracking jokes himself.'
      }
    ]
  },
  {
    id: 'ff-5-glimpses-of-india',
    number: 5,
    book: 'first-flight-prose',
    bookLabel: 'First Flight – Prose',
    title: 'Glimpses of India',
    author: 'Lucio Rodrigues, Lokesh Abrol & Arup Kumar Datta',
    subParts: ['I. A Baker from Goa', 'II. Coorg', 'III. Tea from Assam'],
    quickSummary30s:
      'A cultural trilogy celebrating India’s regional diversity: Part I nostalgically recalls traditional Portuguese-era village bakers ("paders") of Goa and their bamboo thuds; Part II explores misty, coffee-scented Coorg, home to brave Kodavu warriors and rich wildlife; Part III follows friends Rajvir and Pranjol by train into Assam’s endless tea gardens, sharing legends of tea’s origin.',
    detailedSummary: [
      'I. A Baker from Goa (Lucio Rodrigues): Elders in Goa fondly remember Portuguese days and the beloved village baker ("pader"). Though the Portuguese left, their furnaces still burn. Twice a day, the baker arrives with a jingling bamboo staff ("jhang, jhang")—selling loaves to adults and sweet bread-bangles to eager children.',
      'No Goan festival or wedding is complete without "bol" (sweet bread), sandwiches for a daughter’s engagement, or bolinhas at Christmas. Wearing the knee-length frock "kabai", bakers kept monthly accounts on walls in pencil and remained prosperous with plump, jackfruit-like physiques.',
      'II. Coorg (Lokesh Abrol): Midway between Mysore and Mangalore lies Coorg (Kodagu), Karnataka’s smallest district—a piece of heaven covered in evergreen rainforests, spices, and coffee estates. Best visited from September to March, it smells of invigorating coffee and echoes with the roar of the Kaveri river.',
      'Its fiercely independent people (Kodavus) are believed to descend from Greeks or Arabs, evidenced by their long black coat with embroidered waist-belt ("kuppia", akin to the Arab "kuffia"). Famous for hospitality and valour, Coorg Regiment is one of the Indian Army’s most decorated, and Kodavus are uniquely permitted to carry firearms without a licence. Adventure sports and views from Brahmagiri hills delight travellers.',
      'III. Tea from Assam (Arup Kumar Datta): Pranjol, raised in Assam, and his Delhi classmate Rajvir travel by train to Dhekiabari Tea Estate managed by Pranjol’s father. Rajvir eagerly watches lush green paddy fields give way to neat sea-like bushes of tea shaded by tall trees.',
      'Rajvir shares fascinating legends: a Chinese emperor accidentally tasting boiled leaves falling into hot water, and Buddhist monk Bodhidharma cutting off his eyelids so tea plants sprouted to banish sleep. Arriving at Dhekiabari during the second-flush (May–July) sprouting season, Rajvir impresses Pranjol’s father Mr. Barua with his preparation.'
    ],
    sections: [
      {
        heading: 'Part I: The Pader & Goan Heritage',
        explanation:
          'Demonstrates how culinary traditions survive political eras. Bread shapes everyday family joy, childhood excitement, and ceremonial pride.'
      },
      {
        heading: 'Part II: Coorg’s Nature, Origins & Martial Pride',
        explanation:
          'Blends geography, possible Greek/Arab ancestry, and wildlife (mahseer fish, macaques, kingfishers) into a vivid travelogue.'
      },
      {
        heading: 'Part III: Journey to Assam & Tea Lore',
        explanation:
          'Contrasts Pranjol’s casual familiarity with Rajvir’s fresh curiosity, weaving global tea statistics (80 crore cups daily!) and folklore.'
      }
    ],
    scenes: [
      {
        title: 'Jingling Bamboo in Goa',
        caption: 'Children race outside to peek into the pader’s basket for sweet bread-bangles.',
        mood: 'Nostalgic',
        visualTheme: 'bakery-coast'
      },
      {
        title: 'Misty Coffee Hills of Coorg',
        caption: 'Rainforest mist drifts over coffee plantations while mahseer splash in the Kaveri.',
        mood: 'Serene',
        visualTheme: 'mist-forest'
      },
      {
        title: 'Sea of Green in Assam',
        caption: 'Pranjol’s train glides past manicured tea bushes and bamboo-basket pluckers.',
        mood: 'Curious',
        visualTheme: 'tea-valley'
      }
    ],
    characters: [
      {
        name: 'The Pader (Baker)',
        role: 'Goan Village Artisan',
        overview: 'Friend, companion, and guide to Goan children; symbol of prosperous tradition.',
        traits: [
          { trait: 'Punctual & Welcoming', example: 'Visited twice daily with musical bamboo thuds.' },
          { trait: 'Prosperous', example: 'Plump appearance ("jackfruit-like") showed bakers never starved.' }
        ]
      },
      {
        name: 'Rajvir',
        role: 'Observant Delhi Student',
        overview: 'Curious, well-read traveller who researches Assam tea before visiting.',
        traits: [
          { trait: 'Inquisitive & Prepared', example: 'Quotes Chinese/Indian tea legends and identifies the second-flush period.' }
        ]
      },
      {
        name: 'Pranjol',
        role: 'Rajvir’s Classmate from Assam',
        overview: 'Calm host accustomed to tea estates, absorbed in detective fiction.',
        traits: [
          { trait: 'Relaxed Host', example: 'Invites Rajvir to his father’s estate during summer break.' }
        ]
      }
    ],
    centralIdea:
      'India’s strength lies in its vibrant mosaic of regional heritage—preserved through everyday crafts, courageous communities, and rich agricultural traditions.',
    themes: [
      'Preservation of cultural heritage (Goa)',
      'Harmony of nature and martial valour (Coorg)',
      'Curiosity and appreciation of local livelihoods (Assam)'
    ],
    symbols: [
      { symbol: 'Bamboo Staff & Bread-Bangles', meaning: 'Simple childhood joy and enduring village warmth.' },
      { symbol: 'Kuppia', meaning: 'Historical cultural synthesis connecting Coorg to Arab traditions.' },
      { symbol: 'Second-Flush Sprouts', meaning: 'Peak quality born from patient seasonal growth.' }
    ],
    literaryDevices: [
      { device: 'Simile', explanation: 'Comparison using like/as.', example: 'Baker’s physique "like a jackfruit"; tea pluckers moving "like doll-like figures".' },
      { device: 'Imagery', explanation: 'Vivid sensory appeal.', example: 'Smell of fresh loaves, invigorating coffee air, endless sea of green bushes.' },
      { device: 'Onomatopoeia', explanation: 'Sound words.', example: '"Jhang, jhang" of the bamboo staff.' }
    ],
    vocabulary: [
      { word: 'Nostalgically', meaning: 'With fond longing for the past', context: 'Goan elders reminisce nostalgically about Portuguese loaves.' },
      { word: 'Valour', meaning: 'Great courage in danger or battle', context: 'Coorgi homes proudly share tales of their sons’ valour.' },
      { word: 'Invigorating', meaning: 'Making one feel strong, healthy, and energized', context: 'Coorg’s air breathes of invigorating coffee.' },
      { word: 'Sprouting', meaning: 'Growing new shoots or buds', context: 'May to July is the best tea-sprouting period.' }
    ],
    keyLines: [
      {
        line: 'The thud and jingle of the traditional baker’s bamboo can still be heard.',
        meaning: 'Traditions adapt and survive across generations even when rulers change.'
      },
      {
        line: 'Over eighty crore cups of tea are drunk every day throughout the world.',
        meaning: 'Highlights the immense global scale of Assam’s signature crop.'
      }
    ],
    moral:
      'Travelling with curiosity and respecting local traditions deepens our pride in cultural diversity.',
    shortQuestions: [
      {
        question: 'How do we know baking was a profitable profession in old Goa?',
        answer:
          'The baker and his family never starved; he, his family, and his servants always looked happy and prosperous. Their plump, "jackfruit-like" physique served as open testimony to their comfortable livelihood.',
        marks: 3,
        keywords: ['profitable', 'never starved', 'plump', 'jackfruit', 'servants'],
        year: 'CBSE 2022'
      },
      {
        question: 'What are the two theories regarding the descent of the people of Coorg?',
        answer:
          'First, Greek origin: part of Alexander’s army moved south and settled when return became impractical, marrying locals. Second, Arab origin: suggested by the traditional black coat and embroidered belt ("kuppia"), closely resembling the Arab "kuffia".',
        marks: 3,
        keywords: ['Alexander', 'Greek', 'Arab', 'kuppia', 'kuffia'],
        year: 'CBSE 2023'
      }
    ],
    longQuestions: [
      {
        question:
          'Compare Rajvir and Pranjol’s attitudes toward the Assam tea gardens. What lesson does Rajvir’s approach teach learners?',
        answer:
          'Having grown up in a tea estate, Pranjol treats the scenery casually and stays buried in a detective novel. In contrast, Rajvir approaches the journey with eager curiosity: he observes the changing landscape, shares historical Chinese and Indian legends about tea’s origin, and prepares well enough to impress Mr. Barua by identifying the second-flush sprouting season. Rajvir’s attitude teaches students that genuine learning happens when we research ahead, stay observant, and approach unfamiliar places with curiosity rather than indifference.',
        marks: 6,
        keywords: ['Rajvir', 'Pranjol', 'detective', 'legends', 'second-flush', 'curiosity'],
        year: 'CBSE 2024'
      }
    ],
    competencyQuestions: [
      {
        question:
          'Why is Coorg called "a piece of heaven"? Mention three features that attract both nature lovers and adventure seekers.',
        skillFocus: 'Synthesis & Descriptive Analysis',
        answer:
          'Its rolling hills, lush rainforests, and coffee aroma offer serene natural beauty with wildlife like Malabar squirrels and kingfishers. Simultaneously, activities like river rafting, rappelling, rock climbing, and trekking up Brahmagiri hills thrill adventure enthusiasts.',
        keywords: ['rainforests', 'coffee', 'rafting', 'Brahmagiri']
      }
    ],
    extractBased: {
      contextSummary: 'Rajvir arrives at Dhekiabari Tea Estate and speaks with Mr. Barua.',
      excerpt:
        '"This is the second-flush or sprouting period, isn’t it, Mr. Barua?" Rajvir asked. "It lasts from May to July and yields the best tea." "You seem to have done your homework before coming," Pranjol’s father said in surprise.',
      questions: [
        { question: 'Which months mark the second-flush period?', answer: 'May to July.', type: 'Short' },
        {
          question: 'Why was Mr. Barua surprised?',
          answer: 'Because Rajvir had researched Assam tea cultivation thoroughly beforehand.',
          type: 'Short'
        }
      ]
    },
    revisionNotes: [
      'Goa: Pader (baker), Kabai (frock), Bol (sweet bread), Bolinhas (Christmas cakes), Bamboo ("jhang, jhang").',
      'Coorg: Smallest Karnataka district; best season Sep–Mar; General Cariappa was Coorgi; firearms allowed without licence.',
      'Assam: Dhekiabari Tea Estate; Legends (Chinese emperor & Bodhidharma); Tea reached Europe in 16th century (initially as medicine).'
    ],
    mindMap: {
      center: 'Glimpses of India',
      branches: [
        { label: 'Baker from Goa', points: ['Pader & bamboo', 'Bol & kabai', 'Plump prosperity'] },
        { label: 'Coorg', points: ['Sep–Mar best', 'Greek/Arab roots', 'Kuppia & Army valour'] },
        { label: 'Tea from Assam', points: ['Rajvir & Pranjol', '2 Tea legends', 'May–July second flush'] }
      ]
    },
    flashcards: [
      { front: 'What was "kabai" in old Goa?', back: 'A single-piece long frock reaching down to the knees worn by traditional bakers.', tag: 'Goa' },
      { front: 'Who was the first Chief of the Indian Army, hailing from Coorg?', back: 'General Cariappa.', tag: 'Coorg' },
      { front: 'During which months does Assam produce its best "second-flush" tea?', back: 'May to July.', tag: 'Assam' }
    ],
    quiz: [
      {
        id: 'ff5-q1',
        chapterId: 'ff-5-glimpses-of-india',
        chapterTitle: 'Glimpses of India',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'Which river obtains its water from the hills and forests of Coorg?',
        options: ['Godavari', 'Kaveri', 'Krishna', 'Narmada'],
        correctAnswer: 'Kaveri',
        explanation: 'The Kaveri river originates in Coorg, famous for mahseer fish.'
      },
      {
        id: 'ff5-q2',
        chapterId: 'ff-5-glimpses-of-india',
        chapterTitle: 'Glimpses of India',
        difficulty: 'Medium',
        type: 'fill-blank',
        question: 'Traditional Goan bakers recorded monthly bills on a wall in _______.',
        correctAnswer: 'pencil',
        explanation: 'Bills were collected at month-end and written on a wall in pencil.'
      },
      {
        id: 'ff5-q3',
        chapterId: 'ff-5-glimpses-of-india',
        chapterTitle: 'Glimpses of India',
        difficulty: 'Difficult',
        type: 'match',
        question: 'Match each regional detail to its state/region:',
        matchPairs: [
          { left: 'Bolinhas & Kabai', right: 'Goa' },
          { left: 'Kuppia & Mahseer', right: 'Coorg' },
          { left: 'Second-flush & Dhekiabari', right: 'Assam' }
        ],
        correctAnswer: 'Goa|Coorg|Assam',
        explanation: 'Each region has iconic cultural, geographical, and agricultural markers.'
      }
    ]
  }
];
