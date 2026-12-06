import React, { useEffect, useMemo, useState } from 'react';
import { Clock, Layers, RotateCcw, Sparkles, Trophy, Users } from 'lucide-react';
import {
  ALL_FLASHCARDS,
  ALL_POEMS,
  ALL_PROSE_CHAPTERS,
  ALL_QUIZ_QUESTIONS,
  MEMORY_GAME_PAIRS
} from '../data/syllabusIndex';
import { DAILY_VOCAB_WORDS } from '../data/examPrepData';
import { DifficultyLevel, QuizQuestion } from '../types';
import { useStudy } from '../context/StudyContext';

type ArenaMode = 'quiz' | 'flashcards' | 'memory-game' | 'character-compare' | 'daily';

export const QuizArena: React.FC = () => {
  const { progress, recordQuizAttempt, toggleFlashcardMastered, markDailyChallengeSolved } =
    useStudy();

  const [mode, setMode] = useState<ArenaMode>('quiz');

  // Quiz state
  const [difficulty, setDifficulty] = useState<'All' | DifficultyLevel>('All');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [timedMode, setTimedMode] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(180);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [matchSelections, setMatchSelections] = useState<Record<string, Record<string, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  // Flashcards state
  const [fcIdx, setFcIdx] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);

  // Memory Game state
  const [memoryCards, setMemoryCards] = useState<
    { uid: string; pairId: string; text: string; kind: 'term' | 'match' }[]
  >([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  // Character Comparison state
  const allCharacters = useMemo(
    () =>
      ALL_PROSE_CHAPTERS.flatMap((ch) =>
        ch.characters.map((c) => ({
          id: `${ch.id}::${c.name}`,
          chapter: ch.title,
          ...c
        }))
      ),
    []
  );
  const [charA, setCharA] = useState(allCharacters[0]?.id || '');
  const [charB, setCharB] = useState(allCharacters[4]?.id || allCharacters[1]?.id || '');

  // Daily challenge state
  const dayIdx = new Date().getDate();
  const dailyVocab = DAILY_VOCAB_WORDS[dayIdx % DAILY_VOCAB_WORDS.length];
  const dailyQuizQ = ALL_QUIZ_QUESTIONS[dayIdx % ALL_QUIZ_QUESTIONS.length];
  const [dailyAnswer, setDailyAnswer] = useState('');
  const [dailyChecked, setDailyChecked] = useState(false);

  const chapterOptions = useMemo(
    () => [
      { id: 'all', title: 'Mixed Full Syllabus Challenge' },
      ...ALL_PROSE_CHAPTERS.map((c) => ({ id: c.id, title: c.title })),
      ...ALL_POEMS.map((p) => ({ id: p.id, title: `${p.title} (Poem)` }))
    ],
    []
  );

  const activeQuestions: QuizQuestion[] = useMemo(() => {
    return ALL_QUIZ_QUESTIONS.filter((q) => {
      const diffOk = difficulty === 'All' || q.difficulty === difficulty;
      const chOk = chapterFilter === 'all' || q.chapterId === chapterFilter;
      return diffOk && chOk;
    }).slice(0, 12);
  }, [difficulty, chapterFilter]);

  useEffect(() => {
    if (!quizStarted || !timedMode || submitted) return;
    if (timeLeft <= 0) {
      handleFinishQuiz();
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  });

  const startQuiz = () => {
    setAnswers({});
    setMatchSelections({});
    setSubmitted(false);
    setTimeLeft(activeQuestions.length * 30);
    setQuizStarted(true);
  };

  const evaluateMatchQuestion = (q: QuizQuestion) => {
    if (!q.matchPairs) return false;
    const sel = matchSelections[q.id] || {};
    return q.matchPairs.every((p) => sel[p.left] === p.right);
  };

  const handleFinishQuiz = () => {
    let score = 0;
    activeQuestions.forEach((q) => {
      if (q.type === 'match') {
        if (evaluateMatchQuestion(q)) score += 1;
      } else if (
        (answers[q.id] || '').trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()
      ) {
        score += 1;
      }
    });
    setSubmitted(true);
    recordQuizAttempt({
      title:
        chapterFilter === 'all'
          ? `Mixed Quiz (${difficulty})`
          : `${chapterOptions.find((c) => c.id === chapterFilter)?.title || 'Chapter'} Quiz`,
      score,
      total: activeQuestions.length,
      accuracy: Math.round((score / Math.max(1, activeQuestions.length)) * 100),
      chapterId: chapterFilter === 'all' ? undefined : chapterFilter
    });
  };

  // Init Memory Game
  const initMemoryGame = () => {
    const subset = [...MEMORY_GAME_PAIRS]
      .sort(() => Math.random() - 0.5)
      .slice(0, 6);
    const deck = subset
      .flatMap((pair) => [
        { uid: `${pair.id}-t`, pairId: pair.id, text: pair.term, kind: 'term' as const },
        { uid: `${pair.id}-m`, pairId: pair.id, text: pair.match, kind: 'match' as const }
      ])
      .sort(() => Math.random() - 0.5);
    setMemoryCards(deck);
    setFlippedIndices([]);
    setMatchedPairIds([]);
    setMoves(0);
  };

  useEffect(() => {
    if (mode === 'memory-game' && memoryCards.length === 0) {
      initMemoryGame();
    }
  }, [mode, memoryCards.length]);

  const handleFlipMemoryCard = (idx: number) => {
    if (
      flippedIndices.length === 2 ||
      flippedIndices.includes(idx) ||
      matchedPairIds.includes(memoryCards[idx].pairId)
    ) {
      return;
    }
    const nextFlipped = [...flippedIndices, idx];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [first, second] = nextFlipped;
      if (memoryCards[first].pairId === memoryCards[second].pairId) {
        setMatchedPairIds((prev) => [...prev, memoryCards[first].pairId]);
        setFlippedIndices([]);
      } else {
        setTimeout(() => setFlippedIndices([]), 750);
      }
    }
  };

  const charAObj = allCharacters.find((c) => c.id === charA);
  const charBObj = allCharacters.find((c) => c.id === charB);
  const currentCard = ALL_FLASHCARDS[fcIdx % ALL_FLASHCARDS.length];

  const tabs: { id: ArenaMode; label: string }[] = [
    { id: 'quiz', label: 'Quiz & Mixed Tests' },
    { id: 'flashcards', label: 'Flashcards Deck' },
    { id: 'memory-game', label: 'Memory Match Game' },
    { id: 'character-compare', label: 'Character Comparison' },
    { id: 'daily', label: 'Daily Challenge & Vocab' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <p className="text-xs font-medium text-violet-600 dark:text-cyan-400">
          MCQs · Match the Following · Fill in the Blanks · Assertion &amp; Reasoning · Memory Games
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-violet-950 dark:text-white mt-1">
          Interactive Quiz Arena &amp; Smart Games
        </h1>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-violet-100/80 dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMode(t.id)}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
              mode === t.id
                ? 'bg-white dark:bg-violet-700 text-violet-950 dark:text-white shadow-sm'
                : 'text-violet-700 dark:text-violet-300 hover:text-violet-950 dark:hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* MODE 1: QUIZ ARENA */}
      {mode === 'quiz' && (
        <div className="space-y-6">
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-xs font-semibold text-violet-700 dark:text-cyan-300 mb-1.5">
                Chapter / Mix
              </label>
              <select
                value={chapterFilter}
                onChange={(e) => {
                  setChapterFilter(e.target.value);
                  setQuizStarted(false);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
              >
                {chapterOptions.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-violet-700 dark:text-cyan-300 mb-1.5">
                Difficulty Level
              </label>
              <select
                value={difficulty}
                onChange={(e) => {
                  setDifficulty(e.target.value as 'All' | DifficultyLevel);
                  setQuizStarted(false);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
              >
                <option value="All">All Levels</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Difficult">Difficult</option>
              </select>
            </div>

            <div className="flex items-center gap-2.5 py-2">
              <input
                id="timed-toggle"
                type="checkbox"
                checked={timedMode}
                onChange={(e) => setTimedMode(e.target.checked)}
                className="w-4 h-4 accent-violet-700"
              />
              <label htmlFor="timed-toggle" className="text-sm font-medium text-violet-950 dark:text-violet-100">
                Timed Challenge
              </label>
            </div>

            <button
              type="button"
              onClick={startQuiz}
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold ev-gradient-accent text-white cursor-pointer"
            >
              Start Challenge ({activeQuestions.length} Qs)
            </button>
          </section>

          {quizStarted && (
            <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-violet-200/70 dark:border-violet-800/40">
                <p className="font-display text-lg font-semibold text-violet-950 dark:text-white">
                  Active Assessment ({activeQuestions.length} Questions)
                </p>
                {timedMode && (
                  <span className="inline-flex items-center gap-1.5 font-mono-tabular text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                    <Clock className="w-4 h-4" />
                    {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                  </span>
                )}
              </div>

              {activeQuestions.length === 0 ? (
                <p className="text-sm text-violet-700 dark:text-violet-300">
                  No questions match that exact filter combination. Switch Difficulty to "All Levels".
                </p>
              ) : (
                <div className="space-y-5">
                  {activeQuestions.map((q, idx) => {
                    const isRight =
                      q.type === 'match'
                        ? evaluateMatchQuestion(q)
                        : (answers[q.id] || '').trim().toLowerCase() ===
                          q.correctAnswer.trim().toLowerCase();

                    return (
                      <div
                        key={q.id}
                        className="p-5 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40 space-y-3"
                      >
                        <p className="text-xs font-medium text-violet-600 dark:text-cyan-300">
                          Q{idx + 1} · {q.chapterTitle} · {q.difficulty} · {q.type.toUpperCase()}
                        </p>
                        <p className="text-sm sm:text-base font-semibold text-violet-950 dark:text-white whitespace-pre-line">
                          {q.question}
                        </p>

                        {q.options && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                disabled={submitted}
                                onClick={() =>
                                  setAnswers((prev) => ({ ...prev, [q.id]: opt }))
                                }
                                className={`text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border cursor-pointer ${
                                  answers[q.id] === opt
                                    ? 'bg-violet-700 text-white border-violet-700'
                                    : 'bg-white dark:bg-[#151022] border-violet-200 dark:border-violet-800 text-violet-950 dark:text-violet-100'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        )}

                        {q.type === 'fill-blank' && (
                          <input
                            type="text"
                            disabled={submitted}
                            value={answers[q.id] || ''}
                            onChange={(e) =>
                              setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                            }
                            placeholder="Type missing word..."
                            className="w-full max-w-md px-3.5 py-2 rounded-lg text-sm bg-white dark:bg-[#151022] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
                          />
                        )}

                        {q.type === 'match' && q.matchPairs && (
                          <div className="space-y-2">
                            {q.matchPairs.map((pair) => (
                              <div
                                key={pair.left}
                                className="flex flex-col sm:flex-row sm:items-center gap-2 justify-between p-2.5 rounded-lg bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/50"
                              >
                                <span className="text-sm font-medium text-violet-950 dark:text-white">
                                  {pair.left}
                                </span>
                                <select
                                  disabled={submitted}
                                  value={(matchSelections[q.id] || {})[pair.left] || ''}
                                  onChange={(e) =>
                                    setMatchSelections((prev) => ({
                                      ...prev,
                                      [q.id]: {
                                        ...(prev[q.id] || {}),
                                        [pair.left]: e.target.value
                                      }
                                    }))
                                  }
                                  className="px-3 py-1.5 rounded-lg text-xs sm:text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
                                >
                                  <option value="">Select match...</option>
                                  {q.matchPairs!.map((opt) => (
                                    <option key={opt.right} value={opt.right}>
                                      {opt.right}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            ))}
                          </div>
                        )}

                        {submitted && (
                          <div className="pt-2 border-t border-violet-200/60 dark:border-violet-800/40 text-xs sm:text-sm">
                            <p
                              className={`font-semibold ${
                                isRight
                                  ? 'text-teal-700 dark:text-cyan-300'
                                  : 'text-rose-600 dark:text-rose-400'
                              }`}
                            >
                              {isRight ? 'Correct!' : `Answer: ${q.correctAnswer}`}
                            </p>
                            <p className="text-violet-900/80 dark:text-violet-200/80 mt-0.5">
                              {q.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {!submitted ? (
                    <button
                      type="button"
                      onClick={handleFinishQuiz}
                      className="px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold ev-gradient-accent text-white cursor-pointer"
                    >
                      Submit &amp; Record Accuracy
                    </button>
                  ) : (
                    <div className="p-4 rounded-xl ev-gradient-soft border border-violet-200/80 dark:border-violet-700/50 flex flex-wrap items-center justify-between gap-3">
                      <span className="font-display text-lg font-semibold text-violet-950 dark:text-white">
                        Score Saved! Accuracy:{' '}
                        {progress.quizAttempts[0]?.accuracy ?? 0}%
                      </span>
                      <button
                        type="button"
                        onClick={startQuiz}
                        className="px-4 py-2 rounded-lg text-xs font-semibold bg-violet-700 text-white cursor-pointer"
                      >
                        Try New Attempt
                      </button>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}
        </div>
      )}

      {/* MODE 2: FLASHCARDS */}
      {mode === 'flashcards' && currentCard && (
        <section className="max-w-2xl mx-auto rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300">
                {currentCard.chapterTitle} · {currentCard.tag} · Card{' '}
                {(fcIdx % ALL_FLASHCARDS.length) + 1} of {ALL_FLASHCARDS.length}
              </p>
              <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
                Complete Syllabus Flashcards
              </h2>
            </div>
            <button
              type="button"
              onClick={() => toggleFlashcardMastered(currentCard.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                progress.flashcardsMastered.includes(currentCard.id)
                  ? 'bg-teal-600 text-white border-teal-600'
                  : 'border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200'
              }`}
            >
              {progress.flashcardsMastered.includes(currentCard.id) ? 'Mastered' : 'Mark Mastered'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setFcFlipped((f) => !f)}
            className="w-full min-h-48 p-8 rounded-2xl ev-gradient-soft border border-violet-200/80 dark:border-violet-700/50 flex flex-col items-center justify-center text-center gap-3 cursor-pointer"
          >
            <Layers className="w-5 h-5 text-violet-600 dark:text-cyan-300" />
            <p className="text-xs font-medium text-violet-600 dark:text-cyan-300">
              {fcFlipped ? 'Answer Side (Click to flip)' : 'Question Side (Click to flip)'}
            </p>
            <p className="font-display text-xl font-semibold text-violet-950 dark:text-white">
              {fcFlipped ? currentCard.back : currentCard.front}
            </p>
          </button>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setFcIdx((i) => (i - 1 + ALL_FLASHCARDS.length) % ALL_FLASHCARDS.length);
                setFcFlipped(false);
              }}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200 cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => {
                setFcIdx((i) => (i + 1) % ALL_FLASHCARDS.length);
                setFcFlipped(false);
              }}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-violet-700 text-white cursor-pointer"
            >
              Next Flashcard
            </button>
          </div>
        </section>
      )}

      {/* MODE 3: INTERACTIVE MEMORY GAME */}
      {mode === 'memory-game' && (
        <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300">
                Match each Character / Device with its Chapter Clue · Moves: {moves} · Matched:{' '}
                {matchedPairIds.length}/6
              </p>
              <h2 className="font-display text-2xl font-semibold text-violet-950 dark:text-white">
                Literary Memory Pair Challenge
              </h2>
            </div>
            <button
              type="button"
              onClick={initMemoryGame}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-violet-700 text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Shuffle New Board
            </button>
          </div>

          {matchedPairIds.length === 6 && (
            <div className="p-4 rounded-xl ev-gradient-soft border border-cyan-300 text-sm font-semibold text-violet-950 dark:text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-cyan-600 dark:text-cyan-300" />
              All 6 literary pairs matched in {moves} moves! Click "Shuffle New Board" for another round.
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {memoryCards.map((card, idx) => {
              const isMatched = matchedPairIds.includes(card.pairId);
              const isFlipped = isMatched || flippedIndices.includes(idx);
              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => handleFlipMemoryCard(idx)}
                  className={`min-h-28 p-4 rounded-xl border text-center flex items-center justify-center transition-all cursor-pointer ${
                    isMatched
                      ? 'bg-cyan-50 dark:bg-cyan-950/50 border-cyan-400 text-cyan-900 dark:text-cyan-200'
                      : isFlipped
                        ? 'bg-violet-700 text-white border-violet-700'
                        : 'bg-[#FAF8FF] dark:bg-[#1D1630] border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 hover:border-violet-400'
                  }`}
                >
                  {isFlipped ? (
                    <span className="text-xs sm:text-sm font-semibold leading-snug">
                      {card.text}
                    </span>
                  ) : (
                    <span className="font-display text-sm font-semibold opacity-70">
                      ENGLISHVERSE
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* MODE 4: CHARACTER COMPARISON */}
      {mode === 'character-compare' && (
        <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-6">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 text-violet-700 dark:text-cyan-300" />
            <h2 className="font-display text-2xl font-semibold text-violet-950 dark:text-white">
              Side-by-Side Character Comparison
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={charA}
              onChange={(e) => setCharA(e.target.value)}
              className="px-4 py-2.5 rounded-xl text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
            >
              {allCharacters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.chapter})
                </option>
              ))}
            </select>
            <select
              value={charB}
              onChange={(e) => setCharB(e.target.value)}
              className="px-4 py-2.5 rounded-xl text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
            >
              {allCharacters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.chapter})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[charAObj, charBObj].map(
              (ch, i) =>
                ch && (
                  <div
                    key={`${ch.id}-${i}`}
                    className="p-5 rounded-2xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/70 dark:border-violet-800/40 space-y-3"
                  >
                    <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300">
                      {ch.chapter} · {ch.role}
                    </p>
                    <h3 className="font-display text-xl font-bold text-violet-950 dark:text-white">
                      {ch.name}
                    </h3>
                    <p className="text-sm text-violet-950/85 dark:text-violet-100/85 leading-relaxed">
                      {ch.overview}
                    </p>
                    <div className="pt-3 border-t border-violet-200/60 dark:border-violet-800/40 space-y-2">
                      {ch.traits.map((tr) => (
                        <p key={tr.trait} className="text-xs sm:text-sm">
                          <strong className="text-violet-700 dark:text-cyan-300">{tr.trait}: </strong>
                          {tr.example}
                        </p>
                      ))}
                    </div>
                  </div>
                )
            )}
          </div>
        </section>
      )}

      {/* MODE 5: DAILY VOCAB & DAILY CHALLENGE */}
      {mode === 'daily' && dailyVocab && dailyQuizQ && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl p-6 ev-gradient-soft border border-violet-200/80 dark:border-violet-700/50 space-y-3">
            <p className="text-xs font-semibold text-violet-700 dark:text-cyan-300">
              Daily Vocabulary Spotlight · From "{dailyVocab.chapter}"
            </p>
            <h2 className="font-display text-3xl font-bold text-violet-950 dark:text-white">
              {dailyVocab.word}
            </h2>
            <p className="text-base text-violet-950/90 dark:text-violet-100/90">
              <strong>Meaning:</strong> {dailyVocab.meaning}
            </p>
            <p className="text-sm italic text-violet-900/80 dark:text-violet-200/85">
              “{dailyVocab.usage}”
            </p>
          </div>

          <div className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                Daily Learning Challenge · Streak: {progress.streakDays} Day(s)
              </p>
              <Sparkles className="w-4 h-4 text-violet-600 dark:text-cyan-300" />
            </div>
            <p className="text-sm sm:text-base font-semibold text-violet-950 dark:text-white">
              {dailyQuizQ.question}
            </p>
            {dailyQuizQ.options ? (
              <div className="space-y-2">
                {dailyQuizQ.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setDailyAnswer(opt);
                      setDailyChecked(true);
                      if (opt === dailyQuizQ.correctAnswer) markDailyChallengeSolved();
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border cursor-pointer ${
                      dailyAnswer === opt
                        ? 'bg-violet-700 text-white border-violet-700'
                        : 'bg-[#FAF8FF] dark:bg-[#1D1630] border-violet-200 dark:border-violet-800 text-violet-950 dark:text-violet-100'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={dailyAnswer}
                  onChange={(e) => setDailyAnswer(e.target.value)}
                  placeholder="Type answer..."
                  className="flex-1 px-3.5 py-2 rounded-lg text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    setDailyChecked(true);
                    if (
                      dailyAnswer.trim().toLowerCase() ===
                      dailyQuizQ.correctAnswer.trim().toLowerCase()
                    ) {
                      markDailyChallengeSolved();
                    }
                  }}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-violet-700 text-white cursor-pointer"
                >
                  Submit
                </button>
              </div>
            )}
            {dailyChecked && (
              <p className="text-xs sm:text-sm text-teal-700 dark:text-cyan-300 font-medium">
                Answer: {dailyQuizQ.correctAnswer} — {dailyQuizQ.explanation}
              </p>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
