import { PoemChapter } from '../types';

export const POETRY_PART_1: PoemChapter[] = [
  {
    id: 'poem-1-dust-of-snow',
    number: 1,
    book: 'first-flight-poetry',
    bookLabel: 'First Flight – Poetry',
    title: 'Dust of Snow',
    poet: 'Robert Frost',
    poetIntro:
      'Robert Frost (1874–1963) was a celebrated American poet famed for realistic portrayals of rural New England life, using simple everyday nature scenes to explore deep human emotions and philosophy.',
    centralIdea:
      'Even the tiniest, seemingly negative or ordinary encounter with nature can unexpectedly lift a gloomy mood and save the rest of our day from regret.',
    rhymeScheme: 'ABAB CDCD',
    toneAndMood: 'Initially gloomy and regretful; shifts suddenly to hopeful, refreshed, and grateful.',
    stanzas: [
      {
        stanzaNumber: 1,
        summary:
          'A crow perched on a poisonous hemlock tree shakes fine particles of snow down onto the poet standing below.',
        lineByLine: [
          { cue: 'Line 1–2: The way a crow / Shook down on me', meaning: 'A sudden motion by a black crow—often linked with bad luck—drops snow onto the speaker.' },
          { cue: 'Line 3–4: The dust of snow / From a hemlock tree', meaning: 'Fine powdery snow falls from a poisonous hemlock tree, turning gloom into crisp sensation.' }
        ],
        devices: ['Alliteration ("shook down", "has given")', 'Symbolism (crow & hemlock as gloom)', 'Enjambment (single sentence flows across stanzas)'],
        sceneTheme: 'snow-hemlock'
      },
      {
        stanzaNumber: 2,
        summary:
          'The sudden cool touch of falling snow instantly shifts the poet’s depressed heart, rescuing the remaining hours of a wasted day.',
        lineByLine: [
          { cue: 'Line 5–6: Has given my heart / A change of mood', meaning: 'The physical chill refreshes his mind and melts away heaviness.' },
          { cue: 'Line 7–8: And saved some part / Of a day I had rued', meaning: 'He stops regretting his morning gloom and salvages the rest of his day positively.' }
        ],
        devices: ['Synecdoche / Metaphor ("my heart" represents whole inner self)', 'Alliteration ("saved some")', 'Enjambment'],
        sceneTheme: 'snow-hemlock'
      }
    ],
    poeticDevices: [
      { device: 'Symbolism', explanation: 'Using ordinary objects to stand for deeper ideas.', example: 'Crow and hemlock tree traditionally symbolize sorrow/bad omens, yet here bring healing joy.' },
      { device: 'Alliteration', explanation: 'Repetition of initial consonant sounds.', example: '"Has given my heart" (h), "And saved some part" (s).' },
      { device: 'Enjambment', explanation: 'Sentence continuing across line and stanza breaks without punctuation.', example: 'The entire 8-line poem forms one continuous sentence.' },
      { device: 'Assonance', explanation: 'Repetition of prominent vowel sounds.', example: '"Shook down on me" (repeated "o" sound).' },
      { device: 'Contrast / Irony', explanation: 'Unexpected positive effect from gloomy symbols.', example: 'A crow and hemlock produce brightness of mood.' }
    ],
    imageryAndSymbolism: {
      imagery: ['Visual imagery of fine powdery snow dusting down from winter branches', 'Tactile sensation of cool snowflakes touching the poet'],
      symbolism: ['Crow: traditionally sorrow/gloom, redefined as agent of renewal', 'Hemlock tree: poisonous plant representing dark mood', 'Dust of snow: pure natural blessing and fresh start'],
      personification: ['Nature acts quietly as a gentle healer altering the speaker’s spirit without words.']
    },
    importantQuestions: [
      {
        question: 'Why did Robert Frost deliberately choose a crow and a hemlock tree instead of a nightingale and a rose?',
        answer:
          'Poets usually pick graceful birds and sweet trees to celebrate beauty. Frost intentionally picked a crow (associated with gloom) and a poisonous hemlock tree to reflect his own depressed state—proving joy can emerge even from unpromising, "inauspicious" things in nature.',
        marks: 3,
        keywords: ['crow', 'hemlock', 'inauspicious', 'depressed', 'joy'],
        year: 'CBSE 2023'
      },
      {
        question: 'How does "Dust of Snow" prove that small moments hold great significance in life?',
        answer:
          'Before the snow fell, the poet had wasted part of his day in regret ("rued"). A fleeting, accidental shake of powdery snow from a branch instantly refreshed his heart and saved the remaining day. Frost reminds readers never to underestimate tiny acts of nature or kindness.',
        marks: 6,
        keywords: ['rued', 'saved', 'small moment', 'change of mood', 'healing'],
        year: 'CBSE 2024'
      }
    ],
    extractBased: {
      contextSummary: 'Second stanza of "Dust of Snow".',
      excerpt: 'Has given my heart / A change of mood / And saved some part / Of a day I had rued.',
      questions: [
        { question: 'What does "rued" mean in the extract?', answer: 'Held in deep regret or sorrow.', type: 'Short' },
        {
          question: 'What is the rhyme scheme of this stanza?',
          answer: 'CDCD',
          type: 'MCQ',
          options: ['AABB', 'ABBA', 'CDCD', 'ABCD']
        }
      ]
    },
    quickRevisionSheet: [
      'Poet: Robert Frost | 2 Stanzas, 8 lines (1 continuous sentence — Enjambment).',
      'Rhyme scheme: ABAB CDCD.',
      'Symbols: Crow & Hemlock (initial gloom/negativity) -> Dust of Snow (healing purity).',
      'Core message: Small incidents in nature can transform our darkest moods.'
    ],
    mindMap: {
      center: 'Dust of Snow',
      branches: [
        { label: 'Imagery', points: ['Crow shakes branch', 'Hemlock tree', 'Powdery snow falls'] },
        { label: 'Transformation', points: ['Mood lifts', 'Heart refreshed', 'Saves part of day'] },
        { label: 'Craft', points: ['ABAB CDCD', 'Enjambment', 'Alliteration'] }
      ]
    },
    flashcards: [
      { front: 'What is a hemlock tree?', back: 'A poisonous plant with small white flowers—used by Frost to mirror initial gloom.', tag: 'Vocabulary' },
      { front: 'What is the rhyme scheme of "Dust of Snow"?', back: 'ABAB CDCD.', tag: 'Poetics' }
    ],
    quiz: [
      {
        id: 'p1-q1',
        chapterId: 'poem-1-dust-of-snow',
        chapterTitle: 'Dust of Snow',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'Which poetic device runs through the entire poem "Dust of Snow" because there is no punctuation until the end?',
        options: ['Oxymoron', 'Enjambment', 'Refrain', 'Onomatopoeia'],
        correctAnswer: 'Enjambment',
        explanation: 'All eight lines form one single unbroken sentence flowing across line breaks.'
      },
      {
        id: 'p1-q2',
        chapterId: 'poem-1-dust-of-snow',
        chapterTitle: 'Dust of Snow',
        difficulty: 'Medium',
        type: 'fill-blank',
        question: 'The poet saved some part of a day he had earlier _______.',
        correctAnswer: 'rued',
        explanation: '"Rued" means regretted.'
      }
    ]
  },
  {
    id: 'poem-2-fire-and-ice',
    number: 2,
    book: 'first-flight-poetry',
    bookLabel: 'First Flight – Poetry',
    title: 'Fire and Ice',
    poet: 'Robert Frost',
    poetIntro:
      'Robert Frost uses crisp, conversational understatement to raise profound questions about human passion, destructive emotions, and the fate of civilization.',
    centralIdea:
      'Uncontrolled human emotions—fiery desire/greed ("Fire") and icy hatred/indifference ("Ice")—are equally capable of destroying the entire world.',
    rhymeScheme: 'ABA ABC BCB',
    toneAndMood: 'Reflective, cautionary, slightly detached yet ominous.',
    stanzas: [
      {
        stanzaNumber: 1,
        summary:
          'People debate whether the world will end in flames or freezing ice; having experienced intense human desire, the poet initially sides with fire.',
        lineByLine: [
          { cue: 'Some say the world will end in fire, / Some say in ice.', meaning: 'Contrasting scientific/apocalyptic views—and metaphorically passion vs. cold hate.' },
          { cue: 'From what I’ve tasted of desire / I hold with those who favour fire.', meaning: 'Having seen how destructive human greed and lust are, he agrees fire could end Earth first.' }
        ],
        devices: ['Anaphora ("Some say")', 'Metaphor (Fire = Desire)', 'Alliteration ("favour fire")'],
        sceneTheme: 'fire-ice'
      },
      {
        stanzaNumber: 2,
        summary:
          'Yet if Earth were destroyed twice, the poet knows enough about human hatred to recognize that cold "ice" is equally fatal.',
        lineByLine: [
          { cue: 'But if it had to perish twice, / I think I know enough of hate', meaning: 'Human cruelty and cold prejudice are just as lethal as fiery greed.' },
          { cue: 'To say that for destruction ice / Is also great / And would suffice.', meaning: 'Understated conclusion: hatred/indifference is completely enough ("suffice") to ruin humanity.' }
        ],
        devices: ['Metaphor (Ice = Hatred/Indifference)', 'Understatement ("would suffice")', 'Personification of Fire & Ice as world destroyers'],
        sceneTheme: 'fire-ice'
      }
    ],
    poeticDevices: [
      { device: 'Symbolism / Extended Metaphor', explanation: 'Physical elements stand for human vices.', example: 'Fire stands for burning desire, greed, fury; Ice stands for cold hatred, intolerance, indifference.' },
      { device: 'Anaphora', explanation: 'Repetition at the start of consecutive lines.', example: '"Some say the world..." / "Some say in ice."' },
      { device: 'Alliteration', explanation: 'Repeated initial consonants.', example: '"Favour fire", "world will".' },
      { device: 'Oxymoron / Antithesis', explanation: 'Juxtaposition of opposite elements.', example: 'Fire and Ice paired together as twin destroyers.' },
      { device: 'Understatement', explanation: 'Saying less for powerful ironic impact.', example: '"And would suffice" calmly concludes total global destruction.' }
    ],
    imageryAndSymbolism: {
      imagery: ['Visual contrast between blazing fire and frozen solid ice'],
      symbolism: ['Fire: uncontrolled passion, greed, avarice, lust', 'Ice: cold hatred, insensitivity, rigidity, prejudice'],
      personification: ['Fire and ice act as conscious forces capable of bringing destruction.']
    },
    importantQuestions: [
      {
        question: 'What do "Fire" and "Ice" symbolize in Robert Frost’s poem?',
        answer:
          '"Fire" symbolizes burning human desire, greed, lust, and uncontrolled fury, while "Ice" symbolizes cold hatred, indifference, intolerance, and emotional rigidity. Frost warns that both extremes destroy humanity.',
        marks: 3,
        keywords: ['desire', 'greed', 'hatred', 'indifference', 'destroy'],
        year: 'CBSE 2023'
      },
      {
        question: 'How does the last line "And would suffice" deepen the poem’s message?',
        answer:
          'Rather than shouting dramatically, Frost ends with quiet understatement ("would suffice"). This calm tone emphasizes that hatred does not even need explosive violence to destroy civilization—cold indifference alone is completely enough.',
        marks: 6,
        keywords: ['understatement', 'suffice', 'hatred', 'indifference', 'civilization'],
        year: 'CBSE 2022'
      }
    ],
    extractBased: {
      contextSummary: 'Opening lines of "Fire and Ice".',
      excerpt: 'From what I’ve tasted of desire / I hold with those who favour fire.',
      questions: [
        { question: 'Why does the poet favour fire first?', answer: 'Because he has personally witnessed how quickly fiery human desire consumes reason.', type: 'Short' },
        {
          question: 'Which poetic device is seen in "Some say... Some say..."?',
          answer: 'Anaphora',
          type: 'MCQ',
          options: ['Simile', 'Anaphora', 'Onomatopoeia', 'Refrain']
        }
      ]
    },
    quickRevisionSheet: [
      'Poet: Robert Frost | Length: 9 lines | Rhyme Scheme: ABA ABC BCB.',
      'Fire = Desire, greed, avarice, fury | Ice = Hatred, coldness, indifference.',
      'Key message: Self-control and empathy are vital before extreme emotions ruin society.'
    ],
    mindMap: {
      center: 'Fire and Ice',
      branches: [
        { label: 'Fire', points: ['Burning desire', 'Greed & lust', '1st destruction'] },
        { label: 'Ice', points: ['Cold hatred', 'Indifference', 'Equally sufficient'] },
        { label: 'Devices', points: ['ABA ABC BCB', 'Anaphora', 'Understatement'] }
      ]
    },
    flashcards: [
      { front: 'What does "perish twice" mean in Fire and Ice?', back: 'If the Earth had to be destroyed a second time.', tag: 'Meaning' },
      { front: 'What is the rhyme scheme of Fire and Ice?', back: 'ABA ABC BCB.', tag: 'Poetics' }
    ],
    quiz: [
      {
        id: 'p2-q1',
        chapterId: 'poem-2-fire-and-ice',
        chapterTitle: 'Fire and Ice',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'In "Fire and Ice", what human emotion does "Ice" represent?',
        options: ['Lust', 'Hatred and indifference', 'Joy', 'Courage'],
        correctAnswer: 'Hatred and indifference',
        explanation: 'Frost equates icy coldness with hatred and lack of empathy.'
      },
      {
        id: 'p2-q2',
        chapterId: 'poem-2-fire-and-ice',
        chapterTitle: 'Fire and Ice',
        difficulty: 'Medium',
        type: 'fill-blank',
        question: 'To say that for destruction ice is also great and would _______.',
        correctAnswer: 'suffice',
        explanation: '"Suffice" means be enough.'
      }
    ]
  },
  {
    id: 'poem-3-tiger-in-zoo',
    number: 3,
    book: 'first-flight-poetry',
    bookLabel: 'First Flight – Poetry',
    title: 'A Tiger in the Zoo',
    poet: 'Leslie Norris',
    poetIntro:
      'Leslie Norris (1921–2006) was a prize-winning Welsh poet and short-story writer celebrated for delicate nature observation and deep compassion for wild creatures.',
    centralIdea:
      'Captivity strips magnificent wild animals of their natural dignity and purpose; wild creatures belong in forests, not concrete cages for human entertainment.',
    rhymeScheme: 'ABCB (each 4-line stanza)',
    toneAndMood: 'Sympathetic, indignant against captivity, bittersweet and tense.',
    stanzas: [
      {
        stanzaNumber: 1,
        summary:
          'Inside his small concrete cage, the tiger paces a few constrained steps on soft velvet paws in silent, suppressed rage.',
        lineByLine: [
          { cue: 'He stalks in his vivid stripes / The few steps of his cage', meaning: 'Bright stripes highlight royal majesty cramped into tiny steps.' },
          { cue: 'On pads of velvet quiet, / In his quiet rage.', meaning: 'Silent paws contrast with fierce anger forced into silence.' }
        ],
        devices: ['Metaphor ("pads of velvet")', 'Oxymoron ("quiet rage")', 'Personification ("He")'],
        sceneTheme: 'zoo-tiger'
      },
      {
        stanzaNumber: 2,
        summary:
          'Contrasts the cage with where he truly belongs: lurking in tall jungle shadows beside a water hole to hunt plump deer.',
        lineByLine: [
          { cue: 'He should be lurking in shadow, / Sliding through long grass', meaning: 'Wild stealth and natural freedom.' },
          { cue: 'Near the water hole / Where plump deer pass.', meaning: 'Natural food chain and ecological role.' }
        ],
        devices: ['Alliteration ("plump deer pass")', 'Visual Imagery'],
        sceneTheme: 'zoo-tiger'
      },
      {
        stanzaNumber: 3,
        summary:
          'In the wild, he would prowl around jungle-edge villages, baring white fangs and claws to inspire natural awe.',
        lineByLine: [
          { cue: 'He should be snarling around houses / At the jungle’s edge', meaning: 'Asserting wild territory freely.' },
          { cue: 'Baring his white fangs, his claws, / Terrorising the village!', meaning: 'Fearsome majesty as apex predator.' }
        ],
        devices: ['Onomatopoeia ("snarling")', 'Visual Imagery ("white fangs")'],
        sceneTheme: 'zoo-tiger'
      },
      {
        stanzaNumber: 4,
        summary:
          'Back to harsh reality: locked behind concrete walls, his strength caged, he ignores zoo visitors completely.',
        lineByLine: [
          { cue: 'But he’s locked in a concrete cell, / His strength behind bars', meaning: 'Concrete emphasizes unnatural prison.' },
          { cue: 'Stalking the length of his cage, / Ignoring visitors.', meaning: 'Quiet pride—refusing to perform for staring crowds.' }
        ],
        devices: ['Alliteration ("concrete cell", "behind bars")', 'Contrast'],
        sceneTheme: 'zoo-tiger'
      },
      {
        stanzaNumber: 5,
        summary:
          'Late at night, hearing patrolling cars instead of jungle sounds, the tiger gazes wistfully at brilliant free stars.',
        lineByLine: [
          { cue: 'He hears the last voice at night, / The patrolling cars', meaning: 'Mechanical urban surveillance replaces forest silence.' },
          { cue: 'And stares with his brilliant eyes / At the brilliant stars.', meaning: 'Longing for boundless sky and lost freedom.' }
        ],
        devices: ['Repetition ("brilliant")', 'Alliteration ("he hears")', 'Visual Imagery'],
        sceneTheme: 'zoo-tiger'
      }
    ],
    poeticDevices: [
      { device: 'Oxymoron', explanation: 'Contradictory terms paired together.', example: '"Quiet rage" (suppressed fury forced into silence).' },
      { device: 'Metaphor', explanation: 'Direct comparison.', example: '"Pads of velvet" (soft cushioned paws).' },
      { device: 'Personification', explanation: 'Human pronouns/feelings for animal.', example: 'Calling the tiger "He" who feels rage and ignores visitors.' },
      { device: 'Repetition', explanation: 'Repeating words for emphasis.', example: '"Quiet" (stanza 1), "Brilliant" (stanza 5).' },
      { device: 'Alliteration', explanation: 'Initial consonant repetition.', example: '"Concrete cell", "behind bars", "plump... pass".' }
    ],
    imageryAndSymbolism: {
      imagery: ['Vivid stripes against grey concrete', 'Tall grass beside water hole', 'Brilliant eyes reflecting starry night'],
      symbolism: ['Concrete cell: artificial human cruelty', 'Brilliant stars: infinite freedom'],
      personification: ['Tiger treated as dignified captive ("He", "ignoring visitors").']
    },
    importantQuestions: [
      {
        question: 'Why does the tiger ignore visitors at the zoo?',
        answer:
          'Locked inside a concrete cell, the tiger knows his true strength is trapped behind bars. He views visitors as intruders staring at his helplessness and refuses to entertain them, preserving quiet dignity despite his anger.',
        marks: 3,
        keywords: ['concrete cell', 'strength', 'bars', 'dignity', 'helplessness'],
        year: 'CBSE 2023'
      },
      {
        question: 'How does Leslie Norris contrast the tiger’s life in the zoo with life in the wild?',
        answer:
          'Norris alternates between cage and jungle: in the zoo, the tiger takes "a few steps" in "quiet rage", trapped inside concrete walls hearing patrolling cars, ignoring crowds. In the jungle, he glides silently through tall grass near water holes hunting deer and roaring freely near forest edges. This sharp contrast exposes the cruelty of caging wild beauty.',
        marks: 6,
        keywords: ['contrast', 'concrete', 'quiet rage', 'water hole', 'patrolling cars', 'freedom'],
        year: 'CBSE 2024'
      }
    ],
    extractBased: {
      contextSummary: 'Final stanza of "A Tiger in the Zoo".',
      excerpt: 'He hears the last voice at night, / The patrolling cars, / And stares with his brilliant eyes / At the brilliant stars.',
      questions: [
        { question: 'Why does the tiger stare at the stars?', answer: 'Out of deep longing for freedom and the vast open sky.', type: 'Short' },
        {
          question: 'Which poetic device appears in "brilliant eyes / brilliant stars"?',
          answer: 'Repetition',
          type: 'MCQ',
          options: ['Oxymoron', 'Repetition', 'Onomatopoeia', 'Simile']
        }
      ]
    },
    quickRevisionSheet: [
      'Poet: Leslie Norris | Stanzas: 5 (ABCB rhyme scheme).',
      'Stanzas 1, 4, 5 = Zoo captivity | Stanzas 2, 3 = Natural jungle freedom.',
      'Key devices: Oxymoron ("quiet rage"), Metaphor ("pads of velvet"), Repetition ("brilliant").'
    ],
    mindMap: {
      center: 'A Tiger in the Zoo',
      branches: [
        { label: 'In Cage (1,4,5)', points: ['Few steps', 'Concrete cell', 'Ignores visitors', 'Stares at stars'] },
        { label: 'In Jungle (2,3)', points: ['Long grass', 'Water hole & deer', 'Snarls near village'] },
        { label: 'Devices', points: ['ABCB', 'Quiet rage (Oxymoron)', 'Pads of velvet'] }
      ]
    },
    flashcards: [
      { front: 'Explain the oxymoron "quiet rage".', back: 'The tiger feels fierce anger at being caged, yet stays silent because he is powerless behind bars.', tag: 'Device' },
      { front: 'What is the rhyme scheme of every stanza in "A Tiger in the Zoo"?', back: 'ABCB.', tag: 'Poetics' }
    ],
    quiz: [
      {
        id: 'p3-q1',
        chapterId: 'poem-3-tiger-in-zoo',
        chapterTitle: 'A Tiger in the Zoo',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'Where should the tiger be lurking according to the poet?',
        options: ['Behind iron bars', 'In long grass near a water hole', 'Inside a circus tent', 'Near patrolling cars'],
        correctAnswer: 'In long grass near a water hole',
        explanation: 'He belongs naturally in jungle shadows hunting deer near water holes.'
      }
    ]
  },
  {
    id: 'poem-4-tell-wild-animals',
    number: 4,
    book: 'first-flight-poetry',
    bookLabel: 'First Flight – Poetry',
    title: 'How to Tell Wild Animals',
    poet: 'Carolyn Wells',
    poetIntro:
      'Carolyn Wells (1862–1942) was a prolific American author and humorist famous for witty light verse, clever wordplay, and playful parody.',
    centralIdea:
      'A humorous, ironic "field guide" describing deadly wild beasts—explaining that identifying them by their fatal habits leaves the observer dead!',
    rhymeScheme: 'ABABCC (in all 6 stanzas)',
    toneAndMood: 'Playful, witty, exaggerated, mock-serious humour.',
    stanzas: [
      {
        stanzaNumber: 1,
        summary: 'If a huge tawny beast roars at you while you are dying in eastern jungles, it is the Asian Lion.',
        lineByLine: [
          { cue: 'tawny beast... roars at you as you’re dyin’', meaning: 'Comically suggests you recognize a lion at the exact moment it kills you.' }
        ],
        devices: ['Poetic Licence ("dyin’" to rhyme with "lion")', 'Enjambment'],
        sceneTheme: 'jungle-beasts'
      },
      {
        stanzaNumber: 2,
        summary: 'A noble beast with black stripes on yellow-brown fur who eats you is the Bengal Tiger.',
        lineByLine: [
          { cue: 'Just notice if he eats you', meaning: 'Dark humour: being eaten confirms it is the Bengal Tiger.' }
        ],
        devices: ['Irony', 'Alliteration ("roaming round")'],
        sceneTheme: 'jungle-beasts'
      },
      {
        stanzaNumber: 3,
        summary: 'A spotted beast that leaps repeatedly even while you roar in pain is the Leopard.',
        lineByLine: [
          { cue: 'He’ll only lep and lep again', meaning: 'Wordplay deliberately misspelling "leap" as "lep" to match "leopard".' }
        ],
        devices: ['Poetic Licence ("lep")', 'Repetition'],
        sceneTheme: 'jungle-beasts'
      },
      {
        stanzaNumber: 4,
        summary: 'If a creature in your yard hugs you painfully tight, it is a Bear—offering "one more caress".',
        lineByLine: [
          { cue: 'Just one more caress', meaning: 'Irony: a deadly bear hug disguised as an affectionate embrace.' }
        ],
        devices: ['Alliteration ("bear... hugs")', 'Irony ("caress")'],
        sceneTheme: 'jungle-beasts'
      },
      {
        stanzaNumber: 5,
        summary: 'Novices may confuse predators—remember Hyenas wear merry smiles while Crocodiles weep tears as they swallow prey.',
        lineByLine: [
          { cue: 'Hyenas come with merry smiles; / But if they weep they’re Crocodiles.', meaning: 'Playful contrast between false smiles and "crocodile tears".' }
        ],
        devices: ['Alliteration ("novice... nonplus")', 'Antithesis (smiles vs. weep)'],
        sceneTheme: 'jungle-beasts'
      },
      {
        stanzaNumber: 6,
        summary: 'A tiny lizard-like creature without ears or wings—if nothing appears visible on the tree, you are looking at a camouflaged Chameleon.',
        lineByLine: [
          { cue: 'If there is nothing on the tree, / ’Tis the chameleon you see.', meaning: 'Paradoxical wit explaining camouflage.' }
        ],
        devices: ['Paradox / Irony', 'Alliteration ("he hasn’t")'],
        sceneTheme: 'jungle-beasts'
      }
    ],
    poeticDevices: [
      { device: 'Poetic Licence', explanation: 'Bending spelling/grammar for rhyme or rhythm.', example: '"dyin’" (for lion), "lep" (for leopard).' },
      { device: 'Humour & Irony', explanation: 'Treating fatal attacks casually.', example: 'A lethal bear squeeze called a "caress"; identifying a tiger if it eats you.' },
      { device: 'Alliteration', explanation: 'Repeated initial consonants.', example: '"Roaming round", "lep and lep", "novice might nonplus".' },
      { device: 'Paradox', explanation: 'Self-contradictory truth.', example: 'Seeing "nothing on the tree" means you see a chameleon.' }
    ],
    imageryAndSymbolism: {
      imagery: ['Tawny lion, striped Bengal tiger, peppered leopard hide, weeping crocodile, tree-blending chameleon'],
      symbolism: ['Hyena’s smile & crocodile’s tears symbolize deceptive appearances.'],
      personification: ['Animals described as polite hosts offering hugs, smiles, or tears.']
    },
    importantQuestions: [
      {
        question: 'How does Carolyn Wells create humour while describing dangerous wild animals?',
        answer:
          'Wells pairs terrifying animal attacks with absurdly polite, casual advice—telling readers they can identify an Asian Lion while dying from its roar, confirm a Bengal Tiger if it eats them, and recognize a Bear from its deadly "caress". She also uses playful poetic licence ("dyin’", "lep") and paradox about the invisible chameleon.',
        marks: 6,
        keywords: ['humour', 'poetic licence', 'caress', 'dyin', 'lep', 'paradox'],
        year: 'CBSE 2023'
      }
    ],
    extractBased: {
      contextSummary: 'Stanza distinguishing Hyenas and Crocodiles.',
      excerpt: 'Though to distinguish beasts of prey / A novice might nonplus, / The Crocodile you always may / Tell from the Hyena thus:',
      questions: [
        { question: 'What does "nonplus" mean?', answer: 'Puzzle or confuse.', type: 'Short' },
        {
          question: 'How can one distinguish a Crocodile from a Hyena according to the poem?',
          answer: 'Crocodiles weep while Hyenas smile merrily',
          type: 'MCQ',
          options: ['Crocodiles roar while Hyenas bark', 'Crocodiles weep while Hyenas smile merrily', 'Crocodiles climb trees', 'Hyenas camouflage']
        }
      ]
    },
    quickRevisionSheet: [
      'Poet: Carolyn Wells | 6 Stanzas | Rhyme Scheme: ABABCC.',
      '6 Animals: Asian Lion, Bengal Tiger, Leopard, Bear, Hyena/Crocodile, Chameleon.',
      'Poetic Licence examples: "dyin’" (lion) & "lep" (leopard).'
    ],
    mindMap: {
      center: 'How to Tell Wild Animals',
      branches: [
        { label: 'Predators', points: ['Lion roars', 'Tiger eats', 'Leopard leps'] },
        { label: 'Deceivers', points: ['Bear hugs', 'Hyena smiles', 'Crocodile weeps'] },
        { label: 'Craft', points: ['ABABCC', 'Poetic licence', 'Camouflage paradox'] }
      ]
    },
    flashcards: [
      { front: 'Why did the poet spell "leap" as "lep"?', back: 'Using poetic licence to echo the sound of "leopard" and keep rhythm.', tag: 'Poetics' },
      { front: 'Which animal has no ears and no wings in the poem?', back: 'The Chameleon.', tag: 'Fact' }
    ],
    quiz: [
      {
        id: 'p4-q1',
        chapterId: 'poem-4-tell-wild-animals',
        chapterTitle: 'How to Tell Wild Animals',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'Which animal is described as giving "just one more caress"?',
        options: ['Bengal Tiger', 'Leopard', 'Bear', 'Hyena'],
        correctAnswer: 'Bear',
        explanation: 'A bear hugs its victim tightly, humorously called a caress.'
      }
    ]
  },
  {
    id: 'poem-5-ball-poem',
    number: 5,
    book: 'first-flight-poetry',
    bookLabel: 'First Flight – Poetry',
    title: 'The Ball Poem',
    poet: 'John Berryman',
    poetIntro:
      'John Berryman (1914–1972) was a Pulitzer Prize-winning American poet noted for psychological insight into childhood memories, grief, and growing up.',
    centralIdea:
      'Losing his beloved ball teaches a young boy the "epistemology of loss"—an unavoidable truth that possessions vanish, and true maturity means learning to stand up and move forward despite sorrow.',
    rhymeScheme: 'Free Verse (no fixed rhyme scheme)',
    toneAndMood: 'Empathetic, melancholic, thoughtful, and philosophical.',
    stanzas: [
      {
        stanzaNumber: 1,
        summary:
          'A boy watches helplessly as his beloved ball bounces merrily down the street and drops into the harbour water; buying another ball cannot replace his lost childhood memories.',
        lineByLine: [
          { cue: 'Merrily bouncing, down the street... into the water!', meaning: 'Sudden, playful disappearance of something deeply loved.' },
          { cue: 'No use to say "O there are other balls"', meaning: 'Replacement cannot erase the emotional attachment tied to that specific ball.' },
          { cue: 'All his young days into the harbour where / His ball went.', meaning: 'The lost ball symbolizes innocence and carefree childhood slipping away.' }
        ],
        devices: ['Anaphora ("What is the boy... What, what", "Merrily...")', 'Personification ("merrily bouncing")', 'Alliteration ("buys a ball back")'],
        sceneTheme: 'harbour-ball'
      },
      {
        stanzaNumber: 2,
        summary:
          'The speaker chooses not to intrude with cheap money, letting the trembling boy learn responsibility and the nature of loss for the first time.',
        lineByLine: [
          { cue: 'I would not intrude on him; / A dime, another ball, is worthless.', meaning: 'Material money cannot buy back lost time or mend grief.' },
          { cue: 'Now / He senses first responsibility / In a world of possessions.', meaning: 'He learns things we own can break or vanish.' },
          { cue: 'Money is external.', meaning: 'Wealth operates outside our deepest feelings; it cannot buy lost memories.' },
          { cue: 'He is learning... The epistemology of loss, how to stand up', meaning: 'Understanding what loss means and gaining resilience to endure it.' }
        ],
        devices: ['Transferred Epithet ("desperate eyes")', 'Metaphor (Ball = childhood/loved ones)', 'Repetition ("ball", "what")'],
        sceneTheme: 'harbour-ball'
      }
    ],
    poeticDevices: [
      { device: 'Metaphor / Symbolism', explanation: 'Object stands for deeper experience.', example: 'The lost ball represents lost childhood innocence and everything dear we eventually lose.' },
      { device: 'Anaphora', explanation: 'Repetition at line beginnings.', example: '"What is the boy now..." / "What, what is he to do?" / "Merrily bouncing... Merrily over..."' },
      { device: 'Transferred Epithet', explanation: 'Adjective shifted from person to body part.', example: '"Desperate eyes" (the boy feels desperate, not his eyes alone).' },
      { device: 'Alliteration', explanation: 'Repeated consonant sounds.', example: '"Buys a ball back" (b).' },
      { device: 'Personification', explanation: 'Human emotion given to object.', example: 'The ball goes "merrily" bouncing.' }
    ],
    imageryAndSymbolism: {
      imagery: ['Boy standing rigid and trembling, staring down into dark harbour water'],
      symbolism: ['The Ball: carefree childhood & cherished attachments', 'Harbour water: irreversible passage of time', 'A dime: superficial material comfort'],
      personification: ['The ball behaves "merrily" as if unaware of the boy’s grief.']
    },
    importantQuestions: [
      {
        question: 'Why does the poet say "I would not intrude on him"?',
        answer:
          'Offering a dime to buy a new ball would feel worthless because the boy mourns the childhood memories attached to his old ball. By stepping back, the poet lets him confront loss independently and learn his first lesson in responsibility and emotional strength.',
        marks: 3,
        keywords: ['intrude', 'dime', 'worthless', 'responsibility', 'learn'],
        year: 'CBSE 2023'
      },
      {
        question: 'What does "Money is external" mean in "The Ball Poem"?',
        answer:
          'Money can only purchase physical substitutes; it exists outside human emotion and cannot restore lost memories, loved people, or vanished childhood years. Inner resilience—knowing "how to stand up"—cannot be bought.',
        marks: 6,
        keywords: ['external', 'memories', 'substitute', 'epistemology of loss', 'stand up'],
        year: 'CBSE 2024'
      }
    ],
    extractBased: {
      contextSummary: 'Closing philosophical reflection of "The Ball Poem".',
      excerpt: 'He is learning, well behind his desperate eyes, / The epistemology of loss, how to stand up / Knowing what every man must one day know',
      questions: [
        { question: 'What does "epistemology of loss" mean?', answer: 'Understanding the true nature and meaning of losing things we cherish.', type: 'Short' },
        {
          question: 'Which poetic device is used in "desperate eyes"?',
          answer: 'Transferred Epithet',
          type: 'MCQ',
          options: ['Oxymoron', 'Transferred Epithet', 'Simile', 'Onomatopoeia']
        }
      ]
    },
    quickRevisionSheet: [
      'Poet: John Berryman | Form: Free Verse (unrhymed).',
      'Core concept: "Epistemology of loss" & "Money is external".',
      'Devices: Transferred Epithet ("desperate eyes"), Alliteration ("buys a ball back"), Symbolism (ball = childhood).'
    ],
    mindMap: {
      center: 'The Ball Poem',
      branches: [
        { label: 'Incident', points: ['Ball bounces away', 'Falls in harbour', 'Boy shakes in grief'] },
        { label: 'Insight', points: ['Dime is worthless', 'Money is external', 'World of possessions'] },
        { label: 'Growth', points: ['First responsibility', 'Epistemology of loss', 'Learn to stand up'] }
      ]
    },
    flashcards: [
      { front: 'What does the word "epistemology" mean in "The Ball Poem"?', back: 'The study or deep understanding of knowledge—here, understanding the nature of loss.', tag: 'Vocabulary' },
      { front: 'Why did the poet refuse to give the boy a dime?', back: 'Because a new ball cannot replace the sentimental memories of the lost one, and the boy must learn resilience.', tag: 'Theme' }
    ],
    quiz: [
      {
        id: 'p5-q1',
        chapterId: 'poem-5-ball-poem',
        chapterTitle: 'The Ball Poem',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'Where did the boy’s ball fall?',
        options: ['Into a deep well', 'Into the harbour water', 'Down a sewer drain', 'Across a highway'],
        correctAnswer: 'Into the harbour water',
        explanation: 'The boy stared down into the harbour where his ball sank.'
      }
    ]
  }
];
