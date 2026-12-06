import { PoemChapter } from '../types';

export const POETRY_PART_2: PoemChapter[] = [
  {
    id: 'poem-6-amanda',
    number: 6,
    book: 'first-flight-poetry',
    bookLabel: 'First Flight – Poetry',
    title: 'Amanda!',
    poet: 'Robin Klein',
    poetIntro:
      'Robin Klein (born 1936) is an acclaimed Australian writer of children’s and young-adult literature who sensitively portrays teenage feelings and the longing for autonomy.',
    centralIdea:
      'Constant nagging and over-controlling parenting suffocate a child’s spirit, driving her into silent fantasy worlds of freedom and peace.',
    rhymeScheme: 'Parent stanzas: AABA; Amanda’s daydream stanzas: AAA (EEE / FFF / GGG)',
    toneAndMood: 'Nagging, commanding in outer stanzas; dreamy, peaceful, and longing in parenthetical stanzas.',
    stanzas: [
      {
        stanzaNumber: 1,
        summary: 'Parent scolds Amanda for biting nails, hunching shoulders, and slouching; Amanda escapes in imagination as a lone mermaid drifting gently across an emerald sea.',
        lineByLine: [
          { cue: 'Don’t bite your nails, Amanda! / Stop that slouching and sit up straight', meaning: 'Relentless rules focus purely on outward posture and manners.' },
          { cue: '(There is a languid, emerald sea, / where the sole inhabitant is me— / a mermaid, drifting blissfully.)', meaning: 'Parentheses show inner escapism—craving calm solitude without commands.' }
        ],
        devices: ['Anaphora ("Don’t...")', 'Metaphor (Amanda as mermaid)', 'Alliteration ("Stop that slouching")'],
        sceneTheme: 'window-daydream'
      },
      {
        stanzaNumber: 2,
        summary: 'Parent checks homework, room tidiness, and shoe cleaning; Amanda imagines herself an orphan roaming silently, drawing patterns in soft dust.',
        lineByLine: [
          { cue: '(I am an orphan, roaming the street... / The silence is golden, the freedom is sweet.)', meaning: 'Shocking yet poignant: silence feels so rare that orphanhood seems like sweet freedom.' }
        ],
        devices: ['Metaphor ("silence is golden", "freedom is sweet")', 'Assonance'],
        sceneTheme: 'window-daydream'
      },
      {
        stanzaNumber: 3,
        summary: 'Parent forbids chocolate warning of acne and complains Amanda isn’t even listening; Amanda dreams of Rapunzel in a tranquil tower—vowing never to let down her bright hair.',
        lineByLine: [
          { cue: '(I am Rapunzel, I have not a care... / I’ll never let down my bright hair!)', meaning: 'Unlike fairy-tale Rapunzel wanting rescue, Amanda refuses to let anyone enter her peaceful isolation.' }
        ],
        devices: ['Allusion (Rapunzel fairy tale)', 'Irony', 'Repetition ("Amanda!")'],
        sceneTheme: 'window-daydream'
      },
      {
        stanzaNumber: 4,
        summary: 'Parent scolds her for "sulking" and being moody, fearing neighbours will think they nagged her!',
        lineByLine: [
          { cue: 'Anyone would think that I nagged at you, Amanda!', meaning: 'Deep irony: the parent cares more about public reputation than Amanda’s genuine feelings.' }
        ],
        devices: ['Situational Irony', 'Alliteration ("Stop that sulking")'],
        sceneTheme: 'window-daydream'
      }
    ],
    poeticDevices: [
      { device: 'Allusion', explanation: 'Reference to well-known myth or story.', example: 'Mermaid (sea folklore) and Rapunzel (Grimm fairy tale).' },
      { device: 'Metaphor', explanation: 'Implicit comparison.', example: '"Silence is golden", "freedom is sweet", Amanda picturing herself as mermaid/orphan.' },
      { device: 'Anaphora', explanation: 'Repetition at start of lines.', example: '"Don’t bite your nails... Don’t hunch your shoulders..."' },
      { device: 'Parenthetical Contrast', explanation: 'Brackets visually separate outer scolding from inner daydreams.', example: 'Every daydream stanza sits enclosed inside parentheses ( ).' },
      { device: 'Irony', explanation: 'Contradiction in self-awareness.', example: 'After relentless nagging, the speaker snaps "Anyone would think that I nagged at you!"' }
    ],
    imageryAndSymbolism: {
      imagery: ['Calm emerald sea', 'Bare feet making patterns in soft street dust', 'High tranquil tower'],
      symbolism: ['Emerald sea & tower: peaceful autonomy', 'Parentheses ( ): mental shield protecting Amanda’s inner peace'],
      personification: ['Silence and freedom described with human-cherished qualities ("golden", "sweet").']
    },
    importantQuestions: [
      {
        question: 'Why does Amanda wish she were an orphan or Rapunzel?',
        answer:
          'Constant instructions about nails, posture, homework, shoes, and chocolate leave Amanda suffocated. To her, orphanhood promises undisturbed silence and freedom in dusty streets, while Rapunzel’s high tower represents peaceful solitude—so much so she vows never to let down her hair.',
        marks: 3,
        keywords: ['nagging', 'freedom', 'silence', 'Rapunzel', 'solitude'],
        year: 'CBSE 2023'
      },
      {
        question: 'What message does "Amanda!" convey to parents and adults regarding bringing up teenagers?',
        answer:
          'Robin Klein highlights that good manners should be nurtured through warm dialogue, trust, and breathing space rather than nonstop fault-finding. Excessive nagging damages confidence, disconnects children from parents, and pushes them into silent withdrawal—as seen when Amanda refuses even to look at the speaker.',
        marks: 6,
        keywords: ['dialogue', 'space', 'nagging', 'withdrawal', 'balance'],
        year: 'CBSE 2024'
      }
    ],
    extractBased: {
      contextSummary: 'Amanda’s final silent daydream and the parent’s complaint.',
      excerpt: '(I am Rapunzel, I have not a care; / life in a tower is tranquil and rare; / I’ll certainly never let down my bright hair!)',
      questions: [
        { question: 'Why does Amanda say she will never let down her bright hair?', answer: 'Because she fears anyone climbing up would disturb her rare peace.', type: 'Short' },
        {
          question: 'Which poetic device is used in referencing Rapunzel?',
          answer: 'Allusion',
          type: 'MCQ',
          options: ['Allusion', 'Oxymoron', 'Onomatopoeia', 'Transferred Epithet']
        }
      ]
    },
    quickRevisionSheet: [
      'Poet: Robin Klein | Theme: Child psychology vs. over-controlling nagging.',
      'Three fantasies (in brackets): Mermaid (emerald sea), Orphan (golden silence), Rapunzel (tranquil tower).',
      'Final irony: Speaker scolds Amanda for sulking lest others think they "nagged".'
    ],
    mindMap: {
      center: 'Amanda!',
      branches: [
        { label: 'Outer Commands', points: ['Nails & posture', 'Homework & shoes', 'No chocolate', 'Stop sulking'] },
        { label: 'Inner Escapes', points: ['Mermaid in sea', 'Orphan in street', 'Rapunzel in tower'] },
        { label: 'Devices', points: ['Allusion', 'Anaphora', 'Parentheses & Irony'] }
      ]
    },
    flashcards: [
      { front: 'Why are Amanda’s thoughts placed inside parentheses ( )?', back: 'To show they are silent, private daydreams spoken only inside her mind while being scolded.', tag: 'Structure' },
      { front: 'What three figures does Amanda imagine herself to be?', back: 'A mermaid, an orphan, and Rapunzel.', tag: 'Imagination' }
    ],
    quiz: [
      {
        id: 'p6-q1',
        chapterId: 'poem-6-amanda',
        chapterTitle: 'Amanda!',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'Why did the speaker ask Amanda not to eat chocolate?',
        options: ['It costs too much', 'Remembering her acne', 'It spoils dinner', 'It stains clothes'],
        correctAnswer: 'Remembering her acne',
        explanation: 'The parent says, "Don’t eat that chocolate, Amanda! Remember your acne, Amanda!"'
      }
    ]
  },
  {
    id: 'poem-7-the-trees',
    number: 7,
    book: 'first-flight-poetry',
    bookLabel: 'First Flight – Poetry',
    title: 'The Trees',
    poet: 'Adrienne Rich',
    poetIntro:
      'Adrienne Rich (1929–2012) was an influential American poet and feminist essayist known for rich symbolic verse exploring freedom, nature, and women’s emancipation.',
    centralIdea:
      'Just as house-bound trees strain all night to break glass and return to their natural forest, oppressed beings—especially women confined indoors—yearn to reclaim freedom and identity.',
    rhymeScheme: 'Free Verse (no regular rhyme scheme)',
    toneAndMood: 'Restless, determined, liberating, quiet yet revolutionary.',
    stanzas: [
      {
        stanzaNumber: 1,
        summary: 'Trees trapped indoors begin marching back into the empty forest, which had long missed shade for birds and insects.',
        lineByLine: [
          { cue: 'The forest that was empty all these days / where no bird could sit', meaning: 'Human destruction left ecosystems barren while keeping decorative plants trapped inside homes.' }
        ],
        devices: ['Personification ("no sun bury its feet in shadow")', 'Imagery'],
        sceneTheme: 'moving-trees'
      },
      {
        stanzaNumber: 2,
        summary: 'All night roots strain against veranda cracks, leaves press glass, and cramped boughs shuffle awkwardly like newly discharged clinic patients.',
        lineByLine: [
          { cue: 'like newly discharged patients / half-dazed, moving / to the clinic doors', meaning: 'Vivid simile capturing weakened yet eager steps toward freedom.' }
        ],
        devices: ['Simile ("like newly discharged patients")', 'Personification ("roots work to disengage")'],
        sceneTheme: 'moving-trees'
      },
      {
        stanzaNumber: 3,
        summary: 'The speaker sits indoors writing long letters, barely mentioning the departure while fresh forest scent drifts inside like whispered voices.',
        lineByLine: [
          { cue: 'scarcely mention the departure of the forest', meaning: 'Society often overlooks silent liberation movements happening right before its eyes.' }
        ],
        devices: ['Simile ("smell of leaves and lichen still reaches like a voice")', 'Alliteration ("long letters")'],
        sceneTheme: 'moving-trees'
      },
      {
        stanzaNumber: 4,
        summary: 'Glass shatters as trees stumble into the night; winds rush to greet them and the full moon shatters like a broken mirror atop the tallest oak.',
        lineByLine: [
          { cue: 'The moon is broken like a mirror, / its pieces flash now in the crown / of the tallest oak.', meaning: 'Triumphant restoration of nature’s beauty—branches break the uniform moon circle into gleaming fragments.' }
        ],
        devices: ['Simile ("broken like a mirror")', 'Personification ("Winds rush to meet them")'],
        sceneTheme: 'moving-trees'
      }
    ],
    poeticDevices: [
      { device: 'Extended Metaphor / Symbolism', explanation: 'Nature mirroring human freedom.', example: 'Confined trees stand for women or oppressed souls breaking domestic barriers.' },
      { device: 'Simile', explanation: 'Comparison using like/as.', example: 'Boughs like "newly discharged patients"; moon "broken like a mirror"; scent "like a voice".' },
      { device: 'Personification', explanation: 'Human actions for non-human things.', example: 'Roots "work", twigs "stiff with exertion", winds "rush to meet them".' },
      { device: 'Alliteration', explanation: 'Repeated initial consonants.', example: '"Long letters", "leaves and lichen", "forest from".' }
    ],
    imageryAndSymbolism: {
      imagery: ['Roots pulling out of veranda cracks', 'Shattered glass pane', 'Moonlight flashing like broken mirror shards in oak canopy'],
      symbolism: ['House/Glass: artificial domestic confinement', 'Forest: authentic freedom and belonging', 'Broken mirror moon: shattering old rigid reflections'],
      personification: ['Trees struggle patiently all night like living captives claiming liberation.']
    },
    importantQuestions: [
      {
        question: 'Why does Adrienne Rich compare the moving boughs to "newly discharged patients"?',
        answer:
          'Having been cramped under a low veranda roof for too long, the branches are stiff, weak, and half-dazed—just like patients recovering after prolonged hospital confinement, shuffling eagerly yet awkwardly toward the open exit.',
        marks: 3,
        keywords: ['cramped', 'stiff', 'half-dazed', 'confinement', 'freedom'],
        year: 'CBSE 2023'
      },
      {
        question: 'Explain the dual meaning of "The Trees"—both ecological and feminist.',
        answer:
          'Literally, the poem criticizes humans for destroying forests while potting plants indoors as ornament, celebrating the trees’ triumphant return to empty woods. Symbolically, the trees represent women long confined within domestic walls ("veranda", "glass") struggling patiently through the night until they shatter restrictions and reclaim their rightful space in the wider world.',
        marks: 6,
        keywords: ['ecological', 'feminist', 'confinement', 'glass', 'emancipation', 'forest'],
        year: 'CBSE 2024'
      }
    ],
    extractBased: {
      contextSummary: 'Final lines as the trees enter the night.',
      excerpt: 'The glass is breaking. / The trees are stumbling forward / into the night. Winds rush to meet them. / The moon is broken like a mirror',
      questions: [
        { question: 'Why is the moon described as "broken like a mirror"?', answer: 'The tall oak branches intersect the moonlight, splitting its reflection into flashing fragments.', type: 'Short' },
        {
          question: 'What does "breaking of glass" symbolize?',
          answer: 'Shattering barriers of confinement',
          type: 'MCQ',
          options: ['A thunderstorm', 'Shattering barriers of confinement', 'Careless gardening', 'Winter frost']
        }
      ]
    },
    quickRevisionSheet: [
      'Poet: Adrienne Rich | Form: Free Verse (4 stanzas).',
      'Dual meaning: Nature reclaiming forests + Women breaking domestic confinement.',
      'Key Similes: "newly discharged patients", "like a voice", "broken like a mirror".'
    ],
    mindMap: {
      center: 'The Trees',
      branches: [
        { label: 'Struggle', points: ['Roots disengage', 'Leaves strain at glass', 'Stiff boughs shuffle'] },
        { label: 'Breakout', points: ['Glass breaks', 'Winds welcome', 'Moon flashes in oak'] },
        { label: 'Symbolism', points: ['Ecological renewal', 'Human/Women freedom'] }
      ]
    },
    flashcards: [
      { front: 'What three things could not happen in an empty forest according to Stanza 1?', back: 'No bird could sit, no insect could hide, and no sun could bury its feet in shadow.', tag: 'Imagery' },
      { front: 'Which tree’s crown catches the "broken mirror" moonlight at the end?', back: 'The tallest oak.', tag: 'Detail' }
    ],
    quiz: [
      {
        id: 'p7-q1',
        chapterId: 'poem-7-the-trees',
        chapterTitle: 'The Trees',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'In "The Trees", where had the trees been kept before breaking free?',
        options: ['Inside a conservatory/house', 'On a desert island', 'Inside a wooden barn', 'On a mountain cliff'],
        correctAnswer: 'Inside a conservatory/house',
        explanation: 'Their roots worked to disengage themselves from the cracks in the veranda floor.'
      }
    ]
  },
  {
    id: 'poem-8-fog',
    number: 8,
    book: 'first-flight-poetry',
    bookLabel: 'First Flight – Poetry',
    title: 'Fog',
    poet: 'Carl Sandburg',
    poetIntro:
      'Carl Sandburg (1878–1967) was a three-time Pulitzer Prize-winning American poet celebrated for free verse capturing everyday urban landscapes with vivid, concise imagery.',
    centralIdea:
      'Nature moves with quiet, mysterious grace—arriving softly, pausing briefly to observe the city and harbour, and vanishing silently like an independent cat.',
    rhymeScheme: 'Free Verse (6 short unrhymed lines)',
    toneAndMood: 'Calm, mysterious, observant, and understated.',
    stanzas: [
      {
        stanzaNumber: 1,
        summary:
          'Fog creeps quietly over the harbour and city on silent padded paws, sits calmly watching on bent knees, and glides away without warning.',
        lineByLine: [
          { cue: 'The fog comes / on little cat feet.', meaning: 'Arrives silently, unpredictably, and softly without harsh wind or noise.' },
          { cue: 'It sits looking / over harbour and city / on silent haunches', meaning: 'Like a cat crouched patiently on hind legs, thick fog blankets buildings and ships in quiet stillness.' },
          { cue: 'and then moves on.', meaning: 'Disappears effortlessly just as mysteriously as it came—echoing nature’s fleeting rhythm.' }
        ],
        devices: ['Extended Metaphor (Fog compared directly to a cat)', 'Personification ("sits looking", "moves on")', 'Transferred Epithet ("silent haunches")', 'Enjambment'],
        sceneTheme: 'city-fog'
      }
    ],
    poeticDevices: [
      { device: 'Extended Metaphor', explanation: 'Sustained comparison across the entire poem without "like" or "as".', example: 'The fog IS a cat—having "little cat feet", sitting on "silent haunches", and moving on.' },
      { device: 'Personification', explanation: 'Attributing living posture and observation.', example: '"It sits looking over harbour and city."' },
      { device: 'Transferred Epithet', explanation: 'Quality transferred to body posture.', example: '"Silent haunches" (the fog/cat is silent, not haunches alone).' },
      { device: 'Enjambment', explanation: 'Flowing across lines without punctuation.', example: 'Lines 3–6 continue smoothly into "and then moves on."' }
    ],
    imageryAndSymbolism: {
      imagery: ['Visual and kinesthetic picture of mist curling silently across docks and rooftops like a prowling cat'],
      symbolism: ['Cat: quiet independence, mystery, and unpredictability of natural forces'],
      personification: ['Fog sits attentively watching urban life before departing at its own pace.']
    },
    importantQuestions: [
      {
        question: 'How does Carl Sandburg bring out the similarity between fog and a cat?',
        answer:
          'Sandburg builds a six-line extended metaphor: just as a cat enters noiselessly on padded paws ("little cat feet"), crouches patiently watching its surroundings ("silent haunches"), and slips away without warning ("moves on"), fog blankets a city quietly, lingers briefly over the harbour, and vanishes gently.',
        marks: 3,
        keywords: ['extended metaphor', 'cat feet', 'silent haunches', 'moves on', 'quietly'],
        year: 'CBSE 2023'
      }
    ],
    extractBased: {
      contextSummary: 'Complete 6-line text of "Fog".',
      excerpt: 'The fog comes / on little cat feet. / It sits looking / over harbour and city / on silent haunches / and then moves on.',
      questions: [
        { question: 'What does "haunches" mean?', answer: 'Hind legs / thighs crouched for sitting.', type: 'Short' },
        {
          question: 'Which poetic form is "Fog" written in?',
          answer: 'Free verse',
          type: 'MCQ',
          options: ['Sonnet', 'Ballad', 'Free verse', 'Limerick']
        }
      ]
    },
    quickRevisionSheet: [
      'Poet: Carl Sandburg | Length: 6 lines | Form: Free Verse.',
      'Core device: Extended Metaphor (Fog = Cat). Note: NOT a simile (no "like/as")!',
      'Three actions of Fog: Comes silently -> Sits watching harbour & city -> Moves on.'
    ],
    mindMap: {
      center: 'Fog (Carl Sandburg)',
      branches: [
        { label: 'Cat Comparison', points: ['Little cat feet', 'Silent haunches', 'Sits watching'] },
        { label: 'Movement', points: ['Silent arrival', 'Brief stillness', 'Sudden departure'] },
        { label: 'Poetics', points: ['Free verse', 'Extended metaphor', 'Enjambment'] }
      ]
    },
    flashcards: [
      { front: 'Is "The fog comes on little cat feet" a simile or a metaphor?', back: 'A metaphor (extended metaphor)—it does not use "like" or "as".', tag: 'Exam Trap' },
      { front: 'What two places does the fog look over?', back: 'The harbour and the city.', tag: 'Detail' }
    ],
    quiz: [
      {
        id: 'p8-q1',
        chapterId: 'poem-8-fog',
        chapterTitle: 'Fog',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'Which animal does Carl Sandburg compare the fog to?',
        options: ['A quiet owl', 'A cat', 'A wolf', 'A moth'],
        correctAnswer: 'A cat',
        explanation: 'The poem uses an extended metaphor comparing fog to a silent cat.'
      }
    ]
  },
  {
    id: 'poem-9-custard-dragon',
    number: 9,
    book: 'first-flight-poetry',
    bookLabel: 'First Flight – Poetry',
    title: 'The Tale of Custard the Dragon',
    poet: 'Ogden Nash',
    poetIntro:
      'Ogden Nash (1902–1971) was an American master of light humorous verse, famous for witty rhymes, invented spellings, and playful storytelling.',
    centralIdea:
      'True courage is revealed during real danger, not loud boasting—and humility belongs to heroes who stay modest even after saving the day.',
    rhymeScheme: 'AABB (Ballad in rhyming couplets)',
    toneAndMood: 'Comic, playful ballad shifting briefly into mock-heroic action, then back to humorous irony.',
    stanzas: [
      {
        stanzaNumber: 1,
        summary: 'Belinda lives in a little white house with four pets: black kitten Ink, grey mouse Blink, yellow dog Mustard, and cowardly pet dragon Custard.',
        lineByLine: [
          { cue: 'a realio, trulio, little pet dragon', meaning: 'Invented playful words add nursery-ballad charm.' }
        ],
        devices: ['Poetic Licence ("realio, trulio")', 'Refrain', 'Oxymoron ("pet dragon")'],
        sceneTheme: 'dragon-pirate'
      },
      {
        stanzaNumber: 2,
        summary: 'Custard has big sharp teeth, spikes, scales, a fireplace mouth, chimney nose, and dagger toes—yet cries constantly for a "nice safe cage" while Belinda and the other pets boast of extreme bravery.',
        lineByLine: [
          { cue: 'Belinda was as brave as a barrel full of bears... Custard cried for a nice safe cage', meaning: 'Sharp contrast between fierce outward look and timid desire for safety.' }
        ],
        devices: ['Simile ("brave as a barrel full of bears", "brave as a tiger in a rage")', 'Metaphor ("chimney for a nose", "mouth like a fireplace")', 'Irony'],
        sceneTheme: 'dragon-pirate'
      },
      {
        stanzaNumber: 3,
        summary: 'Suddenly an armed Pirate climbs through the window! Brave Belinda turns pale, Mustard flees yelping, Ink bolts downstairs, and Blink disappears into a mousehole—only "cowardly" Custard leaps up like an engine, clashes his iron tail, and swallows the pirate whole!',
        lineByLine: [
          { cue: 'snorting like an engine... went at the pirate like a robin at a worm', meaning: 'Comic similes capture Custard’s effortless, fearless takedown.' }
        ],
        devices: ['Onomatopoeia ("clatter", "clank", "jangling")', 'Simile ("like an engine", "like a robin at a worm")'],
        sceneTheme: 'dragon-pirate'
      },
      {
        stanzaNumber: 4,
        summary: 'After cheering briefly, the boastful pets immediately make excuses claiming they would have been three times braver—and modest Custard agrees everyone is braver than him and still asks for his safe cage!',
        lineByLine: [
          { cue: 'I quite agree / That everybody is braver than me.', meaning: 'Ultimate humility and comic irony: real heroes need no bragging.' }
        ],
        devices: ['Irony', 'Refrain (repetition of opening pets stanza in present tense)'],
        sceneTheme: 'dragon-pirate'
      }
    ],
    poeticDevices: [
      { device: 'Ballad Form', explanation: 'Narrative poem told in musical rhyming stanzas.', example: 'Tells a complete story of Belinda and her pets in AABB couplets.' },
      { device: 'Simile', explanation: 'Explicit comparison.', example: '"Brave as a barrel full of bears", "mouth like a fireplace", "like a robin at a worm".' },
      { device: 'Metaphor', explanation: 'Direct comparison.', example: '"Chimney for a nose", "daggers on his toes".' },
      { device: 'Poetic Licence', explanation: 'Invented/altered spelling for rhyme.', example: '"realio, trulio", "winda" (for window).' },
      { device: 'Onomatopoeia', explanation: 'Sound-imitating words.', example: '"Meowch!", "weeck!", "clatter", "clank", "trickled".' }
    ],
    imageryAndSymbolism: {
      imagery: ['Little white house and red wagon', 'Dragon with spikes and fireplace jaws', 'Pirate with pistols in both hands and cutlass in teeth'],
      symbolism: ['Nice safe cage: modesty and peaceful nature mistaken for cowardice', 'Boasting pets: hollow arrogance collapsing in crisis'],
      personification: ['Pets speak, boast, giggle, and make excuses like vain humans.']
    },
    importantQuestions: [
      {
        question: 'How did Belinda’s pets behave when the Pirate actually broke in? Contrast them with Custard.',
        answer:
          'Earlier, Belinda, Ink, Blink, and Mustard boasted endlessly and mocked Custard as a coward. Yet when an armed pirate climbed in, Belinda paled crying "Help!", Mustard fled yelping, Ink hid below, and Blink vanished into a mousehole. Only Custard—who looked fearful in peacetime—charged boldly and gobbled the pirate whole.',
        marks: 3,
        keywords: ['boasted', 'fled', 'mousehole', 'Custard', 'swallowed', 'pirate'],
        year: 'CBSE 2023'
      },
      {
        question: 'Why did Custard agree that everyone else was braver than him even after saving them?',
        answer:
          'Custard’s response reflects genuine humility and gentle good nature. Unlike Ink, Blink, and Mustard, who brag to protect false pride, Custard acts bravely only out of instinct to protect his home and has zero interest in boasting—preferring his quiet, safe cage.',
        marks: 6,
        keywords: ['humility', 'false pride', 'excuses', 'safe cage', 'action'],
        year: 'CBSE 2024'
      }
    ],
    extractBased: {
      contextSummary: 'Custard confronts the pirate.',
      excerpt: 'But up jumped Custard, snorting like an engine, / Clashed his tail like irons in a dungeon, / With a clatter and a clank and a jangling squirm, / He went at the pirate like a robin at a worm.',
      questions: [
        { question: 'What does "like a robin at a worm" show about Custard?', answer: 'He attacked the terrifying pirate effortlessly and swiftly.', type: 'Short' },
        {
          question: 'Who was "Blink" in Belinda’s house?',
          answer: 'A little grey mouse',
          type: 'MCQ',
          options: ['A black kitten', 'A little grey mouse', 'A dog', 'A dragon']
        }
      ]
    },
    quickRevisionSheet: [
      'Poet: Ogden Nash | Form: Humorous Ballad | Rhyme Scheme: AABB.',
      'Pets: Ink (black kitten), Blink (grey mouse), Mustard (dog), Custard (dragon).',
      'Mocking nickname for Custard: Percival (from King Arthur’s brave knight—ironic!).',
      'Core moral: Empty vessels make the most noise; real courage acts in crisis.'
    ],
    mindMap: {
      center: 'Custard the Dragon',
      branches: [
        { label: 'Boasters', points: ['Belinda (bears)', 'Ink & Blink (lions)', 'Mustard (tiger)', 'Mock "Percival"'] },
        { label: 'Crisis', points: ['Pirate with pistols', 'All pets flee', 'Custard eats pirate'] },
        { label: 'Ending', points: ['Pets make excuses', 'Custard stays humble', 'Asks for safe cage'] }
      ]
    },
    flashcards: [
      { front: 'Who nicknamed Custard "Percival", and why is it ironic?', back: 'Ink, Blink, and Mustard—ironic because Sir Percival was a legendary brave knight, whereas they thought Custard a coward.', tag: 'Irony' },
      { front: 'What happened to the Pirate?', back: 'Custard fired no shots—he simply gobbled the pirate down every bit.', tag: 'Plot' }
    ],
    quiz: [
      {
        id: 'p9-q1',
        chapterId: 'poem-9-custard-dragon',
        chapterTitle: 'The Tale of Custard the Dragon',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'Which pet was named "Mustard" in Belinda’s house?',
        options: ['The kitten', 'The mouse', 'The dog', 'The parrot'],
        correctAnswer: 'The dog',
        explanation: 'Belinda had a little yellow dog named Mustard.'
      }
    ]
  },
  {
    id: 'poem-10-for-anne-gregory',
    number: 10,
    book: 'first-flight-poetry',
    bookLabel: 'First Flight – Poetry',
    title: 'For Anne Gregory',
    poet: 'William Butler Yeats',
    poetIntro:
      'W.B. Yeats (1865–1939) was a Nobel Prize-winning Irish poet celebrated for lyrical rhythm, philosophical depth, and reflections on love, beauty, and spiritual truth.',
    centralIdea:
      'Human love is often superficial—captivated by outward beauty like golden hair—whereas only God loves individuals unconditionally for their inner soul alone.',
    rhymeScheme: 'ABCBDB (in all three 6-line stanzas)',
    toneAndMood: 'Conversational, gently teasing yet deeply philosophical.',
    stanzas: [
      {
        stanzaNumber: 1,
        summary: 'The speaker tells young Anne Gregory that despairing young men love her for her "yellow hair" (outer beauty) rather than her inner self alone.',
        lineByLine: [
          { cue: 'honey-coloured / Ramparts at your ear', meaning: 'Her golden hair curves around her ear like protective castle walls guarding her inner self.' },
          { cue: 'Love you for yourself alone / And not your yellow hair.', meaning: 'Questions whether mortals can look past physical charm.' }
        ],
        devices: ['Metaphor ("honey-coloured ramparts")', 'Alliteration ("your yellow")'],
        sceneTheme: 'golden-hair'
      },
      {
        stanzaNumber: 2,
        summary: 'Anne protests she could easily dye her hair brown, black, or carrot-red so young men might learn to love her for who she truly is inside.',
        lineByLine: [
          { cue: 'Set such colour there, / Brown, or black, or carrot', meaning: 'Outer appearance is superficial and changeable; inner worth stays constant.' }
        ],
        devices: ['Alliteration ("brown, or black", "set such")', 'Imagery of hair colours'],
        sceneTheme: 'golden-hair'
      },
      {
        stanzaNumber: 3,
        summary: 'The speaker recalls hearing an old religious man declare he found a sacred text proving only God—not mortals—can love someone solely for their inner self.',
        lineByLine: [
          { cue: 'Only God, my dear, / Could love you for yourself alone', meaning: 'Spiritual love sees beyond physical illusion; human attraction rarely separates body from soul.' }
        ],
        devices: ['Allusion (old religious text)', 'Anaphora / Refrain ("Love you for yourself alone / And not your yellow hair")'],
        sceneTheme: 'golden-hair'
      }
    ],
    poeticDevices: [
      { device: 'Metaphor', explanation: 'Implicit comparison.', example: '"Honey-coloured ramparts" compares locks of hair framing her ear to fortress walls.' },
      { device: 'Alliteration', explanation: 'Initial consonant repetition.', example: '"Your yellow", "brown, or black", "he had".' },
      { device: 'Repetition / Refrain', explanation: 'Repeating central question across stanzas.', example: '"Love you for yourself alone / And not your yellow hair."' },
      { device: 'Dialogue Form', explanation: 'Conversational exchange between poet and Anne.', example: 'Stanzas 1 & 3 spoken by poet; Stanza 2 spoken by Anne.' }
    ],
    imageryAndSymbolism: {
      imagery: ['Golden locks framing Anne’s ears like castle ramparts', 'Hair dyed brown, black, or carrot'],
      symbolism: ['Golden hair / Ramparts: external physical beauty that distracts suitors from seeing the soul inside'],
      personification: ['Despair of young lovers ("thrown into despair") attributed to outer beauty’s power.']
    },
    importantQuestions: [
      {
        question: 'What does the metaphor "honey-coloured ramparts" signify in "For Anne Gregory"?',
        answer:
          'Ramparts are high protective walls around a fort. Yeats compares Anne’s thick golden curls falling over her ears to fortress walls that dazzle young admirers from outside—preventing them from looking deeper into her inner character.',
        marks: 3,
        keywords: ['ramparts', 'fortress', 'outer beauty', 'inner character', 'dazzle'],
        year: 'CBSE 2023'
      },
      {
        question: 'Why does the old religious man conclude that "only God" can love someone for themselves alone?',
        answer:
          'Human beings are naturally swayed by physical attraction, appearances, and changing external traits—even if Anne dyed her hair brown or black, mortals would still judge by surface looks. Only divine love transcends physical illusion, valuing a person’s pure soul unconditionally.',
        marks: 6,
        keywords: ['superficial', 'physical', 'dye', 'divine love', 'soul', 'unconditionally'],
        year: 'CBSE 2024'
      }
    ],
    extractBased: {
      contextSummary: 'Anne Gregory’s reply in Stanza 2.',
      excerpt: 'But I can get a hair-dye / And set such colour there, / Brown, or black, or carrot, / That young men in despair / May love me for myself alone',
      questions: [
        { question: 'Why does Anne want to dye her hair?', answer: 'To test whether suitors truly love her inner self rather than her attractive golden hair.', type: 'Short' },
        {
          question: 'What is the rhyme scheme of each stanza in "For Anne Gregory"?',
          answer: 'ABCBDB',
          type: 'MCQ',
          options: ['ABABCC', 'ABCBDB', 'AABBCC', 'ABBAAB']
        }
      ]
    },
    quickRevisionSheet: [
      'Poet: W.B. Yeats | Stanzas: 3 (6 lines each) | Rhyme Scheme: ABCBDB.',
      'Speakers: Stanzas 1 & 3 = Poet | Stanza 2 = Anne Gregory.',
      'Key Metaphor: "Honey-coloured ramparts" (golden locks hiding her inner self).',
      'Core insight: Mortals judge by appearance; only God loves the soul alone.'
    ],
    mindMap: {
      center: 'For Anne Gregory',
      branches: [
        { label: 'Poet’s View', points: ['Honey-coloured ramparts', 'Men love yellow hair'] },
        { label: 'Anne’s Reply', points: ['Can use hair-dye', 'Brown, black, carrot', 'Wants true love'] },
        { label: 'Spiritual Truth', points: ['Old religious man', 'Sacred text', 'Only God loves soul'] }
      ]
    },
    flashcards: [
      { front: 'Who is the speaker of Stanza 2 in "For Anne Gregory"?', back: 'Anne Gregory herself (responding to the poet).', tag: 'Structure' },
      { front: 'What three hair-dye colours does Anne mention?', back: 'Brown, black, or carrot.', tag: 'Detail' }
    ],
    quiz: [
      {
        id: 'p10-q1',
        chapterId: 'poem-10-for-anne-gregory',
        chapterTitle: 'For Anne Gregory',
        difficulty: 'Easy',
        type: 'mcq',
        question: 'According to the old religious man, who alone can love Anne for herself alone?',
        options: ['True poets', 'Young men in despair', 'Only God', 'Her close friends'],
        correctAnswer: 'Only God',
        explanation: 'He cited a religious text proving only God loves individuals unconditionally beyond appearance.'
      }
    ]
  }
];
