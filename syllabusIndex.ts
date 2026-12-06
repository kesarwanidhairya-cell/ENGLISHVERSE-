import { FIRST_FLIGHT_PROSE_PART_1 } from './proseFirstFlight1';
import { FIRST_FLIGHT_PROSE_PART_2 } from './proseFirstFlight2';
import { FOOTPRINTS_PROSE_PART_1 } from './proseFootprints1';
import { FOOTPRINTS_PROSE_PART_2 } from './proseFootprints2';
import { POETRY_PART_1 } from './poetryData1';
import { POETRY_PART_2 } from './poetryData2';
import { PoemChapter, ProseChapter, QuizQuestion } from '../types';

export const FIRST_FLIGHT_PROSE: ProseChapter[] = [
  ...FIRST_FLIGHT_PROSE_PART_1,
  ...FIRST_FLIGHT_PROSE_PART_2
];

export const FOOTPRINTS_PROSE: ProseChapter[] = [
  ...FOOTPRINTS_PROSE_PART_1,
  ...FOOTPRINTS_PROSE_PART_2
];

export const ALL_PROSE_CHAPTERS: ProseChapter[] = [
  ...FIRST_FLIGHT_PROSE,
  ...FOOTPRINTS_PROSE
];

export const ALL_POEMS: PoemChapter[] = [
  ...POETRY_PART_1,
  ...POETRY_PART_2
];

const EXTRA_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'mix-ar-1',
    chapterId: 'ff-2-nelson-mandela',
    chapterTitle: 'Nelson Mandela: Long Walk to Freedom',
    difficulty: 'Difficult',
    type: 'assertion-reason',
    question:
      'Assertion (A): Two national anthems were sung on 10 May 1994 in Pretoria.\nReason (R): South Africa wanted to symbolize unity and mutual respect between Black and White citizens.',
    options: [
      'Both A and R are true, and R explains A',
      'Both A and R are true, but R does not explain A',
      'A is true, but R is false',
      'A is false, but R is true'
    ],
    correctAnswer: 'Both A and R are true, and R explains A',
    explanation: 'Singing both "Nkosi Sikelel’ iAfrika" and "Die Stem" stood for national reconciliation.'
  },
  {
    id: 'mix-match-1',
    chapterId: 'poem-9-custard-dragon',
    chapterTitle: 'The Tale of Custard the Dragon',
    difficulty: 'Medium',
    type: 'match',
    question: 'Match each poem to its poet:',
    matchPairs: [
      { left: 'Dust of Snow', right: 'Robert Frost' },
      { left: 'A Tiger in the Zoo', right: 'Leslie Norris' },
      { left: 'Amanda!', right: 'Robin Klein' },
      { left: 'Fog', right: 'Carl Sandburg' }
    ],
    correctAnswer: 'Robert Frost|Leslie Norris|Robin Klein|Carl Sandburg',
    explanation: 'Knowing exact poets for all 10 poems prevents losing marks in 5-mark Poetry Extracts!'
  },
  {
    id: 'mix-match-2',
    chapterId: 'fwf-7-the-necklace',
    chapterTitle: 'The Necklace',
    difficulty: 'Medium',
    type: 'match',
    question: 'Match each story character to their iconic trait or role:',
    matchPairs: [
      { left: 'Ausable', right: 'Quick-witted secret agent' },
      { left: 'Horace Danby', right: 'Lock-maker who loved rare books' },
      { left: 'Richard Ebright', right: 'Monarch butterfly researcher' },
      { left: 'Hari Singh', right: 'Reformed 15-year-old thief' }
    ],
    correctAnswer: 'Quick-witted secret agent|Lock-maker who loved rare books|Monarch butterfly researcher|Reformed 15-year-old thief',
    explanation: 'All four belong to Footprints Without Feet.'
  },
  {
    id: 'mix-comp-1',
    chapterId: 'fwf-8-bholi',
    chapterTitle: 'Bholi',
    difficulty: 'Difficult',
    type: 'competency',
    question: 'Which statement best captures the turning point in Sulekha’s life in "Bholi"?',
    options: [
      'Moving from her village to a big city college',
      'Receiving gentle encouragement and books from her primary school teacher',
      'Inheriting Ramlal’s farmland',
      'Listening to Bishamber’s wedding band'
    ],
    correctAnswer: 'Receiving gentle encouragement and books from her primary school teacher',
    explanation: 'Her teacher’s patience replaced fear with self-worth, making her reject dowry later.'
  },
  {
    id: 'mix-ar-2',
    chapterId: 'poem-8-fog',
    chapterTitle: 'Fog',
    difficulty: 'Difficult',
    type: 'assertion-reason',
    question:
      'Assertion (A): "The fog comes on little cat feet" is a simile.\nReason (R): A simile explicitly compares two things using "like" or "as".',
    options: [
      'Both A and R are true, and R explains A',
      'Both A and R are true, but R does not explain A',
      'A is false, but R is true',
      'A is true, but R is false'
    ],
    correctAnswer: 'A is false, but R is true',
    explanation: 'There is no "like" or "as" in the line—so it is a metaphor, not a simile!'
  }
];

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = [
  ...ALL_PROSE_CHAPTERS.flatMap((c) => c.quiz),
  ...ALL_POEMS.flatMap((p) => p.quiz),
  ...EXTRA_QUIZ_QUESTIONS
];

export const ALL_FLASHCARDS = [
  ...ALL_PROSE_CHAPTERS.flatMap((c) =>
    c.flashcards.map((f, idx) => ({
      id: `${c.id}-fc-${idx}`,
      chapterId: c.id,
      chapterTitle: c.title,
      ...f
    }))
  ),
  ...ALL_POEMS.flatMap((p) =>
    p.flashcards.map((f, idx) => ({
      id: `${p.id}-fc-${idx}`,
      chapterId: p.id,
      chapterTitle: p.title,
      ...f
    }))
  )
];

export const MEMORY_GAME_PAIRS = [
  { id: 'mg-1', term: 'Lencho', match: 'Asked God for 100 pesos' },
  { id: 'mg-2', term: 'Postmaster', match: 'Signed letter "God" with 70 pesos' },
  { id: 'mg-3', term: 'Dakota DS 088', match: 'Guided by mystery black plane' },
  { id: 'mg-4', term: 'Kitty', match: 'Anne Frank’s patient diary' },
  { id: 'mg-5', term: 'Pader & Kabai', match: 'Traditional Goan baker' },
  { id: 'mg-6', term: 'Valli', match: 'Saved 60 paise for bus ride' },
  { id: 'mg-7', term: 'Kisa Gotami', match: 'Searched for mustard seeds' },
  { id: 'mg-8', term: 'Oxen Meadows', match: 'Lomov & Natalya’s land fight' },
  { id: 'mg-9', term: 'Tricki', match: 'Cured with water & play' },
  { id: 'mg-10', term: 'Hari Singh', match: 'Returned damp 600 rupees' },
  { id: 'mg-11', term: 'Ausable', match: 'Fake balcony outwits Max' },
  { id: 'mg-12', term: 'Matilda Loisel', match: 'Repaid 36,000 fr for fake gems' },
  { id: 'mg-13', term: 'Sulekha (Bholi)', match: 'Rejected 5,000-rupee dowry' },
  { id: 'mg-14', term: 'Mother Goose', match: 'Scared Think-Tank to Alpha Centauri' },
  { id: 'mg-15', term: 'Quiet Rage', match: 'Oxymoron in A Tiger in the Zoo' },
  { id: 'mg-16', term: 'Fog', match: 'Extended metaphor of a cat' }
];
