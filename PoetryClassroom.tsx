import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Printer
} from 'lucide-react';
import { PoemChapter } from '../types';
import { useStudy } from '../context/StudyContext';
import { SceneIllustration } from './VisualSceneStage';
import { MindMapViewer } from './MindMapViewer';

interface PoetryClassroomProps {
  poem: PoemChapter;
  onBack: () => void;
}

type PoetryTab = 'stanzas' | 'devices-imagery' | 'exam-extracts' | 'revision-quiz';

export const PoetryClassroom: React.FC<PoetryClassroomProps> = ({ poem, onBack }) => {
  const {
    progress,
    toggleChapterCompleted,
    toggleBookmark,
    isBookmarked,
    focusMode,
    setFocusMode,
    recordQuizAttempt,
    toggleFlashcardMastered
  } = useStudy();

  const [activeTab, setActiveTab] = useState<PoetryTab>('stanzas');
  const [selectedStanza, setSelectedStanza] = useState(0);
  const [extractAnswers, setExtractAnswers] = useState<Record<number, string>>({});
  const [showExtractSolutions, setShowExtractSolutions] = useState(false);

  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const isCompleted = progress.completedChapters.includes(poem.id);
  const bookmarked = isBookmarked(poem.id);
  const currentStanza = poem.stanzas[selectedStanza] || poem.stanzas[0];

  const currentFlashcard = poem.flashcards[cardIdx % poem.flashcards.length];
  const flashcardGlobalId = `${poem.id}-fc-${cardIdx % poem.flashcards.length}`;
  const isCardMastered = progress.flashcardsMastered.includes(flashcardGlobalId);

  const handleQuizSubmit = () => {
    let score = 0;
    poem.quiz.forEach((q) => {
      if ((quizAnswers[q.id] || '').trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()) {
        score += 1;
      }
    });
    setQuizSubmitted(true);
    recordQuizAttempt({
      title: `${poem.title} Poetry Quiz`,
      score,
      total: poem.quiz.length,
      accuracy: Math.round((score / Math.max(1, poem.quiz.length)) * 100),
      chapterId: poem.id
    });
    if (score >= Math.ceil(poem.quiz.length * 0.6) && !isCompleted) {
      toggleChapterCompleted(poem.id);
    }
  };

  const tabs: { id: PoetryTab; label: string }[] = [
    { id: 'stanzas', label: 'Poet, Stanzas & Visual Poem' },
    { id: 'devices-imagery', label: 'Poetic Devices & Imagery' },
    { id: 'exam-extracts', label: 'Extracts & Exam Q&A' },
    { id: 'revision-quiz', label: 'Revision Sheet, Mind Map & Quiz' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Top Controls */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-violet-200/70 dark:border-violet-800/40">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-violet-700 dark:text-cyan-300 hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Syllabus
        </button>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setFocusMode(!focusMode)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-violet-200 dark:border-violet-800 text-violet-900 dark:text-violet-100 cursor-pointer"
          >
            {focusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            {focusMode ? 'Exit Focus' : 'Focus Mode'}
          </button>
          <button
            type="button"
            onClick={() =>
              toggleBookmark({
                id: poem.id,
                type: 'poetry',
                title: poem.title,
                subtitle: `First Flight – Poetry · ${poem.poet}`,
                targetId: poem.id
              })
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border cursor-pointer ${
              bookmarked
                ? 'bg-cyan-50 dark:bg-cyan-950/50 border-cyan-400 text-cyan-800 dark:text-cyan-300'
                : 'border-violet-200 dark:border-violet-800 text-violet-900 dark:text-violet-100'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-violet-200 dark:border-violet-800 text-violet-900 dark:text-violet-100 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Sheet
          </button>
          <button
            type="button"
            onClick={() => toggleChapterCompleted(poem.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
              isCompleted ? 'bg-teal-600 text-white' : 'ev-gradient-accent text-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </button>
        </div>
      </div>

      {/* Title & Metadata */}
      <div className="py-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-violet-600 dark:text-cyan-400">
          <span>First Flight – Poetry</span>
          <span aria-hidden="true">·</span>
          <span>Poem {poem.number}</span>
          <span aria-hidden="true">·</span>
          <span>By {poem.poet}</span>
          <span aria-hidden="true">·</span>
          <span>Rhyme Scheme: {poem.rhymeScheme}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-violet-950 dark:text-white mt-2">
          {poem.title}
        </h1>
      </div>

      {/* Navigation Tabs */}
      <div className="no-print flex items-center gap-1.5 overflow-x-auto pb-2 mb-6 border-b border-violet-200/70 dark:border-violet-800/40">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-violet-700 text-white shadow-sm'
                : 'text-violet-800 dark:text-violet-200 hover:bg-violet-100/70 dark:hover:bg-violet-900/40'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Poet Intro, Central Idea, Tone/Mood, Visual & Stanza/Line Meaning */}
      {activeTab === 'stanzas' && (
        <div className="space-y-8">
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
              <p className="text-xs font-semibold text-violet-600 dark:text-cyan-300 mb-1">
                Poet Introduction
              </p>
              <h2 className="font-display text-lg font-semibold text-violet-950 dark:text-white mb-2">
                {poem.poet}
              </h2>
              <p className="text-sm leading-relaxed text-violet-950/85 dark:text-violet-100/85">
                {poem.poetIntro}
              </p>
            </div>
            <div className="lg:col-span-2 rounded-2xl p-6 ev-gradient-soft border border-violet-200/80 dark:border-violet-700/50 space-y-3">
              <div>
                <p className="text-xs font-semibold text-violet-700 dark:text-cyan-300 mb-1">
                  Central Idea
                </p>
                <p className="text-sm sm:text-base font-medium leading-relaxed text-violet-950 dark:text-violet-50">
                  {poem.centralIdea}
                </p>
              </div>
              <div className="pt-3 border-t border-violet-200/60 dark:border-violet-700/40 flex flex-wrap gap-6 text-xs sm:text-sm">
                <span>
                  <strong className="text-violet-800 dark:text-cyan-300">Rhyme Scheme:</strong>{' '}
                  {poem.rhymeScheme}
                </span>
                <span>
                  <strong className="text-violet-800 dark:text-cyan-300">Tone &amp; Mood:</strong>{' '}
                  {poem.toneAndMood}
                </span>
              </div>
            </div>
          </section>

          {/* Visual Poem Explanation & Interactive Stanza Walkthrough */}
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300">
                  Visual Poem Explanation &amp; Stanza Breakdown
                </p>
                <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
                  Stanza {currentStanza.stanzaNumber} of {poem.stanzas.length}
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {poem.stanzas.map((st, idx) => (
                  <button
                    key={st.stanzaNumber}
                    type="button"
                    onClick={() => setSelectedStanza(idx)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer ${
                      selectedStanza === idx
                        ? 'bg-violet-700 text-white'
                        : 'bg-violet-100 dark:bg-[#1D1630] text-violet-800 dark:text-violet-200'
                    }`}
                  >
                    Stanza {st.stanzaNumber}
                  </button>
                ))}
              </div>
            </div>

            <SceneIllustration theme={currentStanza.sceneTheme} sceneIndex={selectedStanza} />

            <div className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40">
              <p className="text-xs font-semibold text-violet-700 dark:text-cyan-300 mb-1">
                Stanza Explanation
              </p>
              <p className="text-sm sm:text-base text-violet-950/90 dark:text-violet-100/90 leading-relaxed">
                {currentStanza.summary}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-violet-800 dark:text-cyan-300">
                Line-Wise Meaning
              </h3>
              {currentStanza.lineByLine.map((lb, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/50 dark:border-violet-800/40"
                >
                  <p className="font-display italic text-sm text-violet-900 dark:text-cyan-200">
                    “{lb.cue}”
                  </p>
                  <p className="text-sm text-violet-950/85 dark:text-violet-100/85 mt-1">
                    {lb.meaning}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs sm:text-sm text-violet-700 dark:text-violet-300">
              <strong>Devices in this stanza:</strong> {currentStanza.devices.join(' · ')}
            </p>
          </section>
        </div>
      )}

      {/* TAB 2: Poetic Devices, Figures of Speech, Imagery, Symbolism, Personification */}
      {activeTab === 'devices-imagery' && (
        <div className="space-y-8">
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white mb-4">
              All Poetic Devices &amp; Figures of Speech
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {poem.poeticDevices.map((dev) => (
                <div
                  key={dev.device}
                  className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40"
                >
                  <h3 className="font-semibold text-sm text-violet-800 dark:text-cyan-300">
                    {dev.device}
                  </h3>
                  <p className="text-xs text-violet-700/80 dark:text-violet-300/80 mt-0.5">
                    {dev.explanation}
                  </p>
                  <p className="text-sm text-violet-950 dark:text-violet-100 mt-2">
                    <strong>Example:</strong> {dev.example}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl p-5 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
              <h3 className="font-display text-lg font-semibold text-violet-950 dark:text-white mb-3">
                Imagery
              </h3>
              <ul className="space-y-2 text-sm text-violet-950/85 dark:text-violet-100/85">
                {poem.imageryAndSymbolism.imagery.map((im) => (
                  <li key={im}>• {im}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl p-5 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
              <h3 className="font-display text-lg font-semibold text-violet-950 dark:text-white mb-3">
                Symbolism
              </h3>
              <ul className="space-y-2 text-sm text-violet-950/85 dark:text-violet-100/85">
                {poem.imageryAndSymbolism.symbolism.map((sy) => (
                  <li key={sy}>• {sy}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl p-5 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
              <h3 className="font-display text-lg font-semibold text-violet-950 dark:text-white mb-3">
                Personification
              </h3>
              <ul className="space-y-2 text-sm text-violet-950/85 dark:text-violet-100/85">
                {poem.imageryAndSymbolism.personification.map((pe) => (
                  <li key={pe}>• {pe}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: Extract-Based & Important Q&A */}
      {activeTab === 'exam-extracts' && (
        <div className="space-y-8">
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300 mb-1">
              Extract-Based Practice · Reference to Context
            </p>
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white mb-3">
              {poem.extractBased.contextSummary}
            </h2>
            <blockquote className="p-4 rounded-xl ev-gradient-soft border border-violet-200/70 dark:border-violet-700/50 text-sm sm:text-base italic text-violet-950 dark:text-violet-100 mb-4">
              {poem.extractBased.excerpt}
            </blockquote>
            <div className="space-y-4">
              {poem.extractBased.questions.map((eq, idx) => (
                <div key={idx} className="space-y-2">
                  <p className="text-sm font-semibold text-violet-950 dark:text-white">
                    Q{idx + 1}. {eq.question}
                  </p>
                  {eq.options ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {eq.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setExtractAnswers((prev) => ({ ...prev, [idx]: opt }))
                          }
                          className={`text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border cursor-pointer ${
                            extractAnswers[idx] === opt
                              ? 'bg-violet-700 text-white border-violet-700'
                              : 'bg-[#FAF8FF] dark:bg-[#1D1630] border-violet-200 dark:border-violet-800 text-violet-950 dark:text-violet-100'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={extractAnswers[idx] || ''}
                      onChange={(e) =>
                        setExtractAnswers((prev) => ({ ...prev, [idx]: e.target.value }))
                      }
                      placeholder="Write your short response..."
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
                    />
                  )}
                  {showExtractSolutions && (
                    <p className="text-xs sm:text-sm text-teal-700 dark:text-cyan-300 font-medium">
                      Model Answer: {eq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowExtractSolutions((s) => !s)}
              className="mt-4 px-4 py-2 rounded-lg text-xs font-semibold bg-violet-700 text-white cursor-pointer"
            >
              {showExtractSolutions ? 'Hide Solutions' : 'Check Extract Solutions'}
            </button>
          </section>

          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
              Important Questions &amp; CBSE Model Answers
            </h2>
            {poem.importantQuestions.map((qa, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40"
              >
                <p className="text-xs font-mono-tabular text-violet-600 dark:text-cyan-300 mb-1">
                  {qa.marks} Marks {qa.year ? `· ${qa.year}` : ''}
                </p>
                <p className="font-semibold text-sm sm:text-base text-violet-950 dark:text-white">
                  {qa.question}
                </p>
                <p className="text-sm text-violet-950/85 dark:text-violet-100/85 mt-2 leading-relaxed">
                  {qa.answer}
                </p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* TAB 4: Revision Sheet, Mind Map, Flashcards & Quiz */}
      {activeTab === 'revision-quiz' && (
        <div className="space-y-8">
          <section className="print-only-clean rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
                Quick Poetry Revision Sheet
              </h2>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Sheet
              </button>
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-violet-950/85 dark:text-violet-100/85">
              {poem.quickRevisionSheet.map((item, idx) => (
                <li key={idx}>• {item}</li>
              ))}
            </ul>
          </section>

          <MindMapViewer center={poem.mindMap.center} branches={poem.mindMap.branches} />

          {currentFlashcard && (
            <section className="no-print rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300">
                  Poetry Flashcard {(cardIdx % poem.flashcards.length) + 1} of {poem.flashcards.length}
                </p>
                <button
                  type="button"
                  onClick={() => toggleFlashcardMastered(flashcardGlobalId)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                    isCardMastered
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200'
                  }`}
                >
                  {isCardMastered ? 'Mastered' : 'Mark Mastered'}
                </button>
              </div>
              <button
                type="button"
                onClick={() => setCardFlipped((f) => !f)}
                className="w-full min-h-32 p-6 rounded-xl ev-gradient-soft border border-violet-200/80 dark:border-violet-700/50 text-center cursor-pointer"
              >
                <p className="font-display text-lg font-semibold text-violet-950 dark:text-white">
                  {cardFlipped ? currentFlashcard.back : currentFlashcard.front}
                </p>
              </button>
              <div className="flex justify-end mt-3">
                <button
                  type="button"
                  onClick={() => {
                    setCardIdx((i) => i + 1);
                    setCardFlipped(false);
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-violet-700 text-white cursor-pointer"
                >
                  Next Card
                </button>
              </div>
            </section>
          )}

          <section className="no-print rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
              Poem Mastery Quiz
            </h2>
            {poem.quiz.map((q, idx) => (
              <div
                key={q.id}
                className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40 space-y-2.5"
              >
                <p className="text-sm font-semibold text-violet-950 dark:text-white">
                  {idx + 1}. {q.question}
                </p>
                {q.options ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: opt }))
                        }
                        className={`text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border cursor-pointer ${
                          quizAnswers[q.id] === opt
                            ? 'bg-violet-700 text-white border-violet-700'
                            : 'bg-white dark:bg-[#151022] border-violet-200 dark:border-violet-800 text-violet-950 dark:text-violet-100'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <input
                    type="text"
                    disabled={quizSubmitted}
                    value={quizAnswers[q.id] || ''}
                    onChange={(e) =>
                      setQuizAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="Type answer..."
                    className="w-full max-w-md px-3.5 py-2 rounded-lg text-sm bg-white dark:bg-[#151022] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
                  />
                )}
                {quizSubmitted && (
                  <p className="text-xs sm:text-sm text-teal-700 dark:text-cyan-300">
                    Answer: <strong>{q.correctAnswer}</strong> — {q.explanation}
                  </p>
                )}
              </div>
            ))}
            {!quizSubmitted ? (
              <button
                type="button"
                onClick={handleQuizSubmit}
                className="px-5 py-2.5 rounded-lg text-xs font-semibold ev-gradient-accent text-white cursor-pointer"
              >
                Submit Poetry Quiz
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
                className="px-4 py-2 rounded-lg text-xs font-semibold border border-violet-300 dark:border-violet-700 text-violet-800 dark:text-violet-200 cursor-pointer"
              >
                Retake Quiz
              </button>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
