import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Printer,
  Save,
  Sparkles
} from 'lucide-react';
import { ProseChapter } from '../types';
import { useStudy } from '../context/StudyContext';
import { VisualSceneStage } from './VisualSceneStage';
import { MindMapViewer } from './MindMapViewer';
import { evaluateStudentAnswer, AnswerCheckResult } from '../utils/answerChecker';

interface ProseClassroomProps {
  chapter: ProseChapter;
  onBack: () => void;
}

type ProseTab =
  | 'story'
  | 'characters-themes'
  | 'literary-vocab'
  | 'exam-practice'
  | 'revision-quiz';

export const ProseClassroom: React.FC<ProseClassroomProps> = ({ chapter, onBack }) => {
  const {
    progress,
    toggleChapterCompleted,
    toggleBookmark,
    isBookmarked,
    saveNote,
    focusMode,
    setFocusMode,
    recordQuizAttempt,
    toggleFlashcardMastered
  } = useStudy();

  const [activeTab, setActiveTab] = useState<ProseTab>('story');
  const [noteText, setNoteText] = useState('');
  const [noteSavedMsg, setNoteSavedMsg] = useState(false);

  // Extract Q&A state
  const [extractAnswers, setExtractAnswers] = useState<Record<number, string>>({});
  const [showExtractSolutions, setShowExtractSolutions] = useState(false);

  // Short & Long practice with Smart Answer Checker
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [practiceType, setPracticeType] = useState<'short' | 'long'>('short');
  const [studentDraft, setStudentDraft] = useState('');
  const [checkResult, setCheckResult] = useState<AnswerCheckResult | null>(null);

  // Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  // Chapter Completion Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const isCompleted = progress.completedChapters.includes(chapter.id);
  const bookmarked = isBookmarked(chapter.id);

  const currentPracticeItem =
    practiceType === 'short'
      ? chapter.shortQuestions[practiceIdx % chapter.shortQuestions.length]
      : chapter.longQuestions[practiceIdx % chapter.longQuestions.length];

  const handleCheckAnswer = () => {
    if (!currentPracticeItem || !studentDraft.trim()) return;
    const res = evaluateStudentAnswer({
      studentAnswer: studentDraft,
      questionPrompt: currentPracticeItem.question,
      expectedKeywords: currentPracticeItem.keywords,
      modelAnswer: currentPracticeItem.answer,
      mode: practiceType === 'short' ? 'short-3m' : 'long-6m'
    });
    setCheckResult(res);
  };

  const handleSaveNote = () => {
    if (!noteText.trim()) return;
    saveNote(chapter.title, noteText.trim());
    setNoteText('');
    setNoteSavedMsg(true);
    setTimeout(() => setNoteSavedMsg(false), 2500);
  };

  const handleQuizSubmit = () => {
    let score = 0;
    chapter.quiz.forEach((q) => {
      const given = (quizAnswers[q.id] || '').trim().toLowerCase();
      if (given === q.correctAnswer.trim().toLowerCase()) {
        score += 1;
      }
    });
    setQuizSubmitted(true);
    recordQuizAttempt({
      title: `${chapter.title} Completion Quiz`,
      score,
      total: chapter.quiz.length,
      accuracy: Math.round((score / Math.max(1, chapter.quiz.length)) * 100),
      chapterId: chapter.id
    });
    if (score >= Math.ceil(chapter.quiz.length * 0.6) && !isCompleted) {
      toggleChapterCompleted(chapter.id);
    }
  };

  const tabs: { id: ProseTab; label: string }[] = [
    { id: 'story', label: 'Summary & Visual Story' },
    { id: 'characters-themes', label: 'Characters & Themes' },
    { id: 'literary-vocab', label: 'Devices, Vocab & Lines' },
    { id: 'exam-practice', label: 'Exam Q&A & Practice' },
    { id: 'revision-quiz', label: 'Mind Map, Cards & Quiz' }
  ];

  const currentFlashcard = chapter.flashcards[cardIdx % chapter.flashcards.length];
  const flashcardGlobalId = `${chapter.id}-fc-${cardIdx % chapter.flashcards.length}`;
  const isCardMastered = progress.flashcardsMastered.includes(flashcardGlobalId);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Top Action Strip */}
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
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-violet-200 dark:border-violet-800 text-violet-900 dark:text-violet-100 hover:bg-violet-50 dark:hover:bg-violet-900/40 cursor-pointer"
          >
            {focusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            {focusMode ? 'Exit Focus' : 'Focus Mode'}
          </button>
          <button
            type="button"
            onClick={() =>
              toggleBookmark({
                id: chapter.id,
                type: 'prose',
                title: chapter.title,
                subtitle: `${chapter.bookLabel} · ${chapter.author}`,
                targetId: chapter.id
              })
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              bookmarked
                ? 'bg-cyan-50 dark:bg-cyan-950/50 border-cyan-400 text-cyan-800 dark:text-cyan-300'
                : 'border-violet-200 dark:border-violet-800 text-violet-900 dark:text-violet-100 hover:bg-violet-50 dark:hover:bg-violet-900/40'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-violet-200 dark:border-violet-800 text-violet-900 dark:text-violet-100 hover:bg-violet-50 dark:hover:bg-violet-900/40 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Notes
          </button>
          <button
            type="button"
            onClick={() => toggleChapterCompleted(chapter.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              isCompleted
                ? 'bg-teal-600 text-white'
                : 'ev-gradient-accent text-white hover:opacity-95'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </button>
        </div>
      </div>

      {/* Chapter Title Banner */}
      <div className="py-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-violet-600 dark:text-cyan-400">
          <span>{chapter.bookLabel}</span>
          <span aria-hidden="true">·</span>
          <span>Chapter {chapter.number}</span>
          <span aria-hidden="true">·</span>
          <span>By {chapter.author}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-violet-950 dark:text-white mt-2">
          {chapter.title}
        </h1>
        {chapter.subParts && (
          <p className="text-sm text-violet-700 dark:text-violet-300 mt-1">
            Sub-parts covered: {chapter.subParts.join(' · ')}
          </p>
        )}
      </div>

      {/* Classroom Navigation Tabs */}
      <div className="no-print flex items-center gap-1.5 overflow-x-auto pb-2 mb-6 border-b border-violet-200/70 dark:border-violet-800/40">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                active
                  ? 'bg-violet-700 text-white shadow-sm'
                  : 'text-violet-800 dark:text-violet-200 hover:bg-violet-100/70 dark:hover:bg-violet-900/40'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: 30s Summary, Detailed Summary, Section-by-Section, Visual Story */}
      {activeTab === 'story' && (
        <div className="space-y-8">
          {/* 1. Ultra-Short 30-Second Summary */}
          <section className="rounded-2xl p-6 ev-gradient-soft border border-violet-200/80 dark:border-violet-700/50">
            <p className="text-xs font-semibold text-violet-700 dark:text-cyan-300 mb-2">
              01. Ultra-Short Summary (30 Seconds)
            </p>
            <p className="text-base leading-relaxed text-violet-950 dark:text-violet-50 font-medium">
              {chapter.quickSummary30s}
            </p>
          </section>

          {/* 4. Visual Storytelling Mode */}
          <section>
            <VisualSceneStage scenes={chapter.scenes} chapterTitle={chapter.title} />
          </section>

          {/* 2. Detailed Summary in Simple English */}
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white mb-4">
              02. Detailed Summary in Simple English
            </h2>
            <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-violet-950/85 dark:text-violet-100/85">
              {chapter.detailedSummary.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* 3. Section-by-Section Complete Explanation */}
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white mb-4">
              03. Section-by-Section Complete Explanation
            </h2>
            <div className="divide-y divide-violet-100 dark:divide-violet-800/40">
              {chapter.sections.map((sec) => (
                <div key={sec.heading} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="font-semibold text-base text-violet-800 dark:text-cyan-300 mb-1.5">
                    {sec.heading}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-violet-950/85 dark:text-violet-100/85">
                    {sec.explanation}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: Character Sketches, Traits, Central Idea, Themes, Symbols, Moral */}
      {activeTab === 'characters-themes' && (
        <div className="space-y-8">
          {/* 5 & 6. Character Sketches & Traits */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-violet-950 dark:text-white">
              Character Sketches &amp; Textual Traits
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {chapter.characters.map((char) => (
                <div
                  key={char.name}
                  className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40"
                >
                  <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300">
                    {char.role}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-violet-950 dark:text-white mt-0.5">
                    {char.name}
                  </h3>
                  <p className="text-sm text-violet-950/80 dark:text-violet-100/80 mt-2 leading-relaxed">
                    {char.overview}
                  </p>
                  <div className="mt-4 pt-4 border-t border-violet-100 dark:border-violet-800/40 space-y-2.5">
                    {char.traits.map((t) => (
                      <div key={t.trait} className="text-sm">
                        <span className="font-semibold text-violet-700 dark:text-violet-300">
                          {t.trait}:{' '}
                        </span>
                        <span className="text-violet-950/85 dark:text-violet-100/85">
                          {t.example}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 7 & 12. Central Idea, Themes & Moral */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-violet-950 dark:text-white mb-1.5">
                  Central Idea
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-violet-950/85 dark:text-violet-100/85">
                  {chapter.centralIdea}
                </p>
              </div>
              <div className="pt-4 border-t border-violet-100 dark:border-violet-800/40">
                <h3 className="font-display text-lg font-semibold text-violet-950 dark:text-white mb-2">
                  Key Themes
                </h3>
                <ul className="space-y-1.5 text-sm text-violet-950/85 dark:text-violet-100/85">
                  {chapter.themes.map((th) => (
                    <li key={th} className="flex items-start gap-2">
                      <span className="text-violet-600 dark:text-cyan-400">•</span>
                      <span>{th}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-violet-100 dark:border-violet-800/40">
                <h3 className="font-display text-lg font-semibold text-violet-950 dark:text-white mb-1.5">
                  Moral &amp; Message
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-cyan-800 dark:text-cyan-200 font-medium">
                  {chapter.moral}
                </p>
              </div>
            </div>

            {/* 8. Symbols & Meanings */}
            <div className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
              <h3 className="font-display text-lg font-semibold text-violet-950 dark:text-white mb-4">
                Important Symbols &amp; Meanings
              </h3>
              <div className="divide-y divide-violet-100 dark:divide-violet-800/40">
                {chapter.symbols.map((sym) => (
                  <div key={sym.symbol} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="font-semibold text-sm text-violet-800 dark:text-cyan-300">
                      {sym.symbol}
                    </p>
                    <p className="text-sm text-violet-950/85 dark:text-violet-100/85 mt-1">
                      {sym.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: Literary Devices, Vocabulary, Key Lines */}
      {activeTab === 'literary-vocab' && (
        <div className="space-y-8">
          {/* 9. Literary Devices */}
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white mb-4">
              Literary Devices &amp; Figures of Speech
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {chapter.literaryDevices.map((dev) => (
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
                    <span className="font-medium">Example: </span>
                    {dev.example}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 10. Important Vocabulary */}
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white mb-4">
              Important Vocabulary &amp; Context
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-violet-200 dark:border-violet-800 text-xs text-violet-600 dark:text-cyan-300">
                    <th className="py-2.5 pr-4 font-semibold">Word / Phrase</th>
                    <th className="py-2.5 pr-4 font-semibold">Simple Meaning</th>
                    <th className="py-2.5 font-semibold">Chapter Usage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-100 dark:divide-violet-800/40">
                  {chapter.vocabulary.map((v) => (
                    <tr key={v.word}>
                      <td className="py-3 pr-4 font-semibold text-violet-900 dark:text-violet-100">
                        {v.word}
                      </td>
                      <td className="py-3 pr-4 text-violet-950/80 dark:text-violet-200/85">
                        {v.meaning}
                      </td>
                      <td className="py-3 text-violet-950/75 dark:text-violet-300/80">
                        {v.context}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 11. Important Key Lines Explained */}
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white mb-4">
              Key Lines &amp; Quotations Explained
            </h2>
            <div className="space-y-4">
              {chapter.keyLines.map((kl) => (
                <div
                  key={kl.line}
                  className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40"
                >
                  <p className="font-display italic text-base text-violet-900 dark:text-cyan-200">
                    “{kl.line}”
                  </p>
                  <p className="text-sm text-violet-950/85 dark:text-violet-100/85 mt-2">
                    {kl.meaning}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: Exam Q&A, Competency, Extract-Based & Short/Long Practice */}
      {activeTab === 'exam-practice' && (
        <div className="space-y-8">
          {/* 16. Extract-Based Questions */}
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300 mb-1">
              Extract-Based Practice (Reference to Context · 5 Marks Pattern)
            </p>
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white mb-3">
              {chapter.extractBased.contextSummary}
            </h2>
            <blockquote className="p-4 rounded-xl ev-gradient-soft border border-violet-200/70 dark:border-violet-700/50 text-sm sm:text-base italic text-violet-950 dark:text-violet-100 mb-5">
              {chapter.extractBased.excerpt}
            </blockquote>
            <div className="space-y-4">
              {chapter.extractBased.questions.map((eq, idx) => (
                <div key={idx} className="space-y-2">
                  <p className="text-sm font-semibold text-violet-950 dark:text-white">
                    Q{idx + 1}. {eq.question}
                  </p>
                  {eq.options ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {eq.options.map((opt) => {
                        const selected = extractAnswers[idx] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setExtractAnswers((prev) => ({ ...prev, [idx]: opt }))
                            }
                            className={`text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border transition-colors cursor-pointer ${
                              selected
                                ? 'bg-violet-700 text-white border-violet-700'
                                : 'bg-[#FAF8FF] dark:bg-[#1D1630] border-violet-200 dark:border-violet-800 text-violet-950 dark:text-violet-100'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={extractAnswers[idx] || ''}
                      onChange={(e) =>
                        setExtractAnswers((prev) => ({ ...prev, [idx]: e.target.value }))
                      }
                      placeholder="Type your short answer..."
                      className="w-full px-3.5 py-2 rounded-lg text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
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
              className="mt-4 px-4 py-2 rounded-lg text-xs font-semibold bg-violet-700 text-white hover:bg-violet-600 cursor-pointer"
            >
              {showExtractSolutions ? 'Hide Extract Solutions' : 'Check Extract Solutions'}
            </button>
          </section>

          {/* 13 & 14. Short & Long Important Exam Q&A */}
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-5">
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
              Important CBSE Exam Questions &amp; Model Answers
            </h2>
            <div className="space-y-4">
              {[...chapter.shortQuestions, ...chapter.longQuestions].map((qa, i) => (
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
            </div>
          </section>

          {/* 15. Competency-Based Questions */}
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
              Competency-Based Questions
            </h2>
            {chapter.competencyQuestions.map((cq, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40"
              >
                <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300">
                  Skill Focus: {cq.skillFocus}
                </p>
                <p className="font-semibold text-sm sm:text-base text-violet-950 dark:text-white mt-1">
                  {cq.question}
                </p>
                <p className="text-sm text-violet-950/85 dark:text-violet-100/85 mt-2 leading-relaxed">
                  {cq.answer}
                </p>
              </div>
            ))}
          </section>

          {/* 17. Interactive Short & Long Answer Practice with Smart Checker */}
          <section className="no-print rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
                  Short &amp; Long Answer Writing Practice
                </h2>
                <p className="text-xs text-violet-700 dark:text-violet-300">
                  Type your answer below to receive instant rubric, grammar, and model answer feedback.
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-violet-100 dark:bg-[#1D1630]">
                <button
                  type="button"
                  onClick={() => {
                    setPracticeType('short');
                    setPracticeIdx(0);
                    setCheckResult(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                    practiceType === 'short'
                      ? 'bg-white dark:bg-violet-700 text-violet-950 dark:text-white shadow-sm'
                      : 'text-violet-700 dark:text-violet-300'
                  }`}
                >
                  Short (3M · 40–50w)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPracticeType('long');
                    setPracticeIdx(0);
                    setCheckResult(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                    practiceType === 'long'
                      ? 'bg-white dark:bg-violet-700 text-violet-950 dark:text-white shadow-sm'
                      : 'text-violet-700 dark:text-violet-300'
                  }`}
                >
                  Long (6M · 100–120w)
                </button>
              </div>
            </div>

            {currentPracticeItem && (
              <div className="space-y-3">
                <div className="p-4 rounded-xl ev-gradient-soft border border-violet-200/60 dark:border-violet-700/50">
                  <p className="text-sm sm:text-base font-semibold text-violet-950 dark:text-white">
                    {currentPracticeItem.question}
                  </p>
                </div>
                <textarea
                  rows={practiceType === 'short' ? 4 : 6}
                  value={studentDraft}
                  onChange={(e) => setStudentDraft(e.target.value)}
                  placeholder="Write your CBSE-style answer here..."
                  className="w-full p-4 rounded-xl text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono-tabular text-violet-600 dark:text-violet-300">
                    Word count: {studentDraft.trim() ? studentDraft.trim().split(/\s+/).length : 0}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPracticeIdx((p) => p + 1);
                        setStudentDraft('');
                        setCheckResult(null);
                      }}
                      className="px-3.5 py-2 text-xs font-medium rounded-lg border border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200 cursor-pointer"
                    >
                      Switch Question
                    </button>
                    <button
                      type="button"
                      onClick={handleCheckAnswer}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg ev-gradient-accent text-white cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Check My Answer
                    </button>
                  </div>
                </div>

                {checkResult && (
                  <div className="mt-4 p-5 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-cyan-300/70 dark:border-cyan-700/50 space-y-3 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-violet-200/70 dark:border-violet-800/40">
                      <span className="font-semibold text-violet-950 dark:text-white">
                        Unofficial Practice Score (Self-Evaluation Aid)
                      </span>
                      <span className="font-mono-tabular font-bold text-lg text-cyan-700 dark:text-cyan-300">
                        {checkResult.unofficialScore} / {checkResult.maxScore}
                      </span>
                    </div>
                    <p><strong className="text-violet-800 dark:text-cyan-300">Content:</strong> {checkResult.contentFeedback}</p>
                    <p><strong className="text-violet-800 dark:text-cyan-300">Relevance:</strong> {checkResult.relevanceFeedback}</p>
                    <p><strong className="text-violet-800 dark:text-cyan-300">Structure:</strong> {checkResult.structureFeedback}</p>
                    <div>
                      <strong className="text-violet-800 dark:text-cyan-300">Grammar &amp; Mechanics:</strong>
                      <ul className="list-disc pl-5 mt-1 space-y-0.5">
                        {checkResult.grammarFeedback.map((g, gi) => (
                          <li key={gi}>{g}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-3 border-t border-violet-200/70 dark:border-violet-800/40">
                      <p className="font-semibold text-violet-800 dark:text-cyan-300 mb-1">
                        Suggested CBSE Model Answer:
                      </p>
                      <p className="text-violet-950/90 dark:text-violet-100/90 leading-relaxed">
                        {checkResult.modelAnswer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 5: Revision Notes, Mind Map, Flashcards, Personal Notes & Chapter Quiz */}
      {activeTab === 'revision-quiz' && (
        <div className="space-y-8">
          {/* 18. Quick Revision Notes */}
          <section className="print-only-clean rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
                Quick Revision Sheet (Printable)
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
              {chapter.revisionNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono-tabular text-xs font-semibold text-violet-600 dark:text-cyan-400 mt-1">
                    0{idx + 1}.
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 19. Chapter Mind Map */}
          <MindMapViewer center={chapter.mindMap.center} branches={chapter.mindMap.branches} />

          {/* Interactive Flashcards */}
          {currentFlashcard && (
            <section className="no-print rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300">
                    Chapter Flashcards · {(cardIdx % chapter.flashcards.length) + 1} of{' '}
                    {chapter.flashcards.length} · {currentFlashcard.tag}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-violet-950 dark:text-white">
                    Active Recall Flip Cards
                  </h3>
                </div>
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
                className="w-full min-h-36 p-6 rounded-xl ev-gradient-soft border border-violet-200/80 dark:border-violet-700/50 text-center flex flex-col items-center justify-center gap-2 cursor-pointer transition-transform active:scale-[0.99]"
              >
                <span className="text-xs font-medium text-violet-600 dark:text-cyan-300">
                  {cardFlipped ? 'Answer (Click to flip back)' : 'Prompt (Click to reveal answer)'}
                </span>
                <p className="font-display text-lg font-semibold text-violet-950 dark:text-white max-w-xl">
                  {cardFlipped ? currentFlashcard.back : currentFlashcard.front}
                </p>
              </button>
              <div className="flex justify-end gap-2 mt-3">
                <button
                  type="button"
                  onClick={() => {
                    setCardIdx((i) => i + 1);
                    setCardFlipped(false);
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-violet-700 text-white hover:bg-violet-600 cursor-pointer"
                >
                  Next Flashcard
                </button>
              </div>
            </section>
          )}

          {/* Personal Notes Widget */}
          <section className="no-print rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
            <h3 className="font-display text-lg font-semibold text-violet-950 dark:text-white mb-2">
              Personal Study Notes (Saved Offline)
            </h3>
            <textarea
              rows={3}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder={`Jot down your own revision tip or quote for ${chapter.title}...`}
              className="w-full p-3.5 rounded-xl text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-teal-600 dark:text-cyan-300 font-medium">
                {noteSavedMsg ? 'Saved to your Progress Notebook!' : ''}
              </span>
              <button
                type="button"
                onClick={handleSaveNote}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-violet-700 text-white hover:bg-violet-600 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Save Personal Note
              </button>
            </div>
          </section>

          {/* 20. Chapter Completion Quiz */}
          <section className="no-print rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-5">
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
              20. Chapter Completion Quiz
            </h2>
            <div className="space-y-5">
              {chapter.quiz.map((q, qIndex) => (
                <div
                  key={q.id}
                  className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40 space-y-2.5"
                >
                  <p className="text-xs font-medium text-violet-600 dark:text-cyan-300">
                    Question {qIndex + 1} · {q.difficulty} · {q.type.toUpperCase()}
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-violet-950 dark:text-white whitespace-pre-line">
                    {q.question}
                  </p>
                  {q.options ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => {
                        const selected = quizAnswers[q.id] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: opt }))
                            }
                            className={`text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border cursor-pointer ${
                              selected
                                ? 'bg-violet-700 text-white border-violet-700'
                                : 'bg-white dark:bg-[#151022] border-violet-200 dark:border-violet-800 text-violet-950 dark:text-violet-100'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  ) : q.matchPairs ? (
                    <p className="text-xs text-violet-700 dark:text-violet-300">
                      Pair check: {q.matchPairs.map((p) => `${p.left} → ${p.right}`).join(' · ')}
                      <button
                        type="button"
                        onClick={() =>
                          setQuizAnswers((prev) => ({
                            ...prev,
                            [q.id]: q.correctAnswer
                          }))
                        }
                        className="ml-2 underline font-semibold text-cyan-700 dark:text-cyan-300 cursor-pointer"
                      >
                        Confirm Match Verified
                      </button>
                    </p>
                  ) : (
                    <input
                      type="text"
                      disabled={quizSubmitted}
                      value={quizAnswers[q.id] || ''}
                      onChange={(e) =>
                        setQuizAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Type the missing word..."
                      className="w-full max-w-md px-3.5 py-2 rounded-lg text-sm bg-white dark:bg-[#151022] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
                    />
                  )}

                  {quizSubmitted && (
                    <div className="text-xs sm:text-sm pt-2 border-t border-violet-200/60 dark:border-violet-800/40">
                      <p
                        className={`font-semibold ${
                          (quizAnswers[q.id] || '').trim().toLowerCase() ===
                          q.correctAnswer.trim().toLowerCase()
                            ? 'text-teal-700 dark:text-cyan-300'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {(quizAnswers[q.id] || '').trim().toLowerCase() ===
                        q.correctAnswer.trim().toLowerCase()
                          ? 'Correct!'
                          : `Correct Answer: ${q.correctAnswer}`}
                      </p>
                      <p className="text-violet-950/80 dark:text-violet-200/85 mt-0.5">
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {!quizSubmitted ? (
                <button
                  type="button"
                  onClick={handleQuizSubmit}
                  className="px-5 py-2.5 rounded-lg text-xs font-semibold ev-gradient-accent text-white cursor-pointer"
                >
                  Submit Chapter Quiz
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
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
