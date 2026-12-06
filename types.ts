export type BookCategory = 'first-flight-prose' | 'first-flight-poetry' | 'footprints';

export type DifficultyLevel = 'Easy' | 'Medium' | 'Difficult';

export type QuestionType =
  | 'mcq'
  | 'fill-blank'
  | 'assertion-reason'
  | 'competency'
  | 'match';

export interface StoryScene {
  title: string;
  caption: string;
  mood: string;
  visualTheme:
    | 'storm-letter'
    | 'freedom-sunrise'
    | 'ocean-flight'
    | 'night-plane'
    | 'diary-attic'
    | 'bakery-coast'
    | 'mist-forest'
    | 'tea-valley'
    | 'otter-water'
    | 'village-bus'
    | 'lotus-sermon'
    | 'parlor-proposal'
    | 'snow-hemlock'
    | 'fire-ice'
    | 'zoo-tiger'
    | 'jungle-beasts'
    | 'harbour-ball'
    | 'window-daydream'
    | 'moving-trees'
    | 'city-fog'
    | 'dragon-pirate'
    | 'golden-hair'
    | 'clinic-dog'
    | 'train-station'
    | 'hotel-balcony'
    | 'safe-manor'
    | 'invisible-steps'
    | 'science-lab'
    | 'ballroom-necklace'
    | 'school-bholi'
    | 'mars-library';
}

export interface CharacterSketch {
  name: string;
  role: string;
  overview: string;
  traits: { trait: string; example: string }[];
}

export interface LiteraryDeviceItem {
  device: string;
  explanation: string;
  example: string;
}

export interface VocabItem {
  word: string;
  meaning: string;
  context: string;
}

export interface QuoteExplanation {
  line: string;
  meaning: string;
}

export interface ExamQA {
  question: string;
  answer: string;
  marks: 3 | 6;
  keywords: string[];
  year?: string;
}

export interface CompetencyQA {
  question: string;
  skillFocus: string;
  answer: string;
  keywords: string[];
}

export interface ExtractSet {
  contextSummary: string;
  excerpt: string;
  questions: {
    question: string;
    answer: string;
    type: 'MCQ' | 'Short';
    options?: string[];
  }[];
}

export interface MindMapBranch {
  label: string;
  points: string[];
}

export interface QuizQuestion {
  id: string;
  chapterId: string;
  chapterTitle: string;
  difficulty: DifficultyLevel;
  type: QuestionType;
  question: string;
  options?: string[];
  correctAnswer: string;
  matchPairs?: { left: string; right: string }[];
  explanation: string;
}

export interface FlashcardItem {
  front: string;
  back: string;
  tag: string;
}

export interface ProseChapter {
  id: string;
  number: number;
  book: 'first-flight-prose' | 'footprints';
  bookLabel: string;
  title: string;
  author: string;
  subParts?: string[];
  quickSummary30s: string;
  detailedSummary: string[];
  sections: { heading: string; explanation: string }[];
  scenes: StoryScene[];
  characters: CharacterSketch[];
  centralIdea: string;
  themes: string[];
  symbols: { symbol: string; meaning: string }[];
  literaryDevices: LiteraryDeviceItem[];
  vocabulary: VocabItem[];
  keyLines: QuoteExplanation[];
  moral: string;
  shortQuestions: ExamQA[];
  longQuestions: ExamQA[];
  competencyQuestions: CompetencyQA[];
  extractBased: ExtractSet;
  revisionNotes: string[];
  mindMap: { center: string; branches: MindMapBranch[] };
  flashcards: FlashcardItem[];
  quiz: QuizQuestion[];
}

export interface StanzaAnalysis {
  stanzaNumber: number;
  summary: string;
  lineByLine: { cue: string; meaning: string }[];
  devices: string[];
  sceneTheme: StoryScene['visualTheme'];
}

export interface PoemChapter {
  id: string;
  number: number;
  book: 'first-flight-poetry';
  bookLabel: 'First Flight – Poetry';
  title: string;
  poet: string;
  poetIntro: string;
  centralIdea: string;
  rhymeScheme: string;
  toneAndMood: string;
  stanzas: StanzaAnalysis[];
  poeticDevices: LiteraryDeviceItem[];
  imageryAndSymbolism: {
    imagery: string[];
    symbolism: string[];
    personification: string[];
  };
  importantQuestions: ExamQA[];
  extractBased: ExtractSet;
  quickRevisionSheet: string[];
  mindMap: { center: string; branches: MindMapBranch[] };
  flashcards: FlashcardItem[];
  quiz: QuizQuestion[];
}

export interface GrammarRule {
  title: string;
  rule: string;
  formula?: string;
  example: string;
}

export interface GrammarExercise {
  id: string;
  kind: 'mcq' | 'gap-fill' | 'editing';
  prompt: string;
  incorrectWord?: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface GrammarTopic {
  id: string;
  title: string;
  weightageNote: string;
  overview: string;
  rules: GrammarRule[];
  commonMistakes: { mistake: string; correction: string; why: string }[];
  solvedExamples: { question: string; solution: string }[];
  exercises: GrammarExercise[];
}

export interface WritingFormatItem {
  id: string;
  category: 'Formal Letter' | 'Analytical Paragraph';
  title: string;
  wordLimit: string;
  marksBreakdown: string;
  formatSteps: { part: string; detail: string }[];
  stepByStepMethod: string[];
  solvedExample: {
    prompt: string;
    modelAnswer: string;
  };
  practicePrompts: {
    id: string;
    prompt: string;
    requiredElements: string[];
    keywords: string[];
    improvedModel: string;
  }[];
}

export interface PYQItem {
  id: string;
  year: string;
  book: string;
  chapter: string;
  marks: 3 | 5 | 6;
  question: string;
  modelAnswer: string;
  examinerTip: string;
}

export interface MockExamSection {
  sectionTitle: string;
  marks: number;
  instructions: string;
  questions: {
    qNo: string;
    type: 'mcq' | 'subjective';
    marks: number;
    prompt: string;
    passage?: string;
    options?: string[];
    correctOption?: string;
    keywords?: string[];
    modelAnswer: string;
  }[];
}

export interface MockExamPaper {
  id: string;
  title: string;
  totalMarks: number;
  durationMinutes: number;
  sections: MockExamSection[];
}

export interface BookmarkItem {
  id: string;
  type: 'prose' | 'poetry' | 'grammar' | 'writing' | 'pyq';
  title: string;
  subtitle: string;
  targetId: string;
}

export interface PersonalNote {
  id: string;
  chapterTitle: string;
  content: string;
  updatedAt: string;
}

export interface QuizAttempt {
  id: string;
  title: string;
  score: number;
  total: number;
  accuracy: number;
  chapterId?: string;
  date: string;
}

export interface MockAttempt {
  paperId: string;
  title: string;
  objectiveScore: number;
  objectiveTotal: number;
  completedAt: string;
}

export interface UserProgress {
  completedChapters: string[];
  quizAttempts: QuizAttempt[];
  mockAttempts: MockAttempt[];
  bookmarks: BookmarkItem[];
  notes: PersonalNote[];
  streakDays: number;
  lastActiveDate: string;
  dailyChallengeSolvedDate: string | null;
  flashcardsMastered: string[];
}
