import React, { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ALL_POEMS, ALL_PROSE_CHAPTERS } from '../data/syllabusIndex';
import { WRITING_SKILLS_DATA } from '../data/writingData';
import { AnswerCheckResult, evaluateStudentAnswer } from '../utils/answerChecker';

interface CheckerPromptOption {
  id: string;
  label: string;
  mode: 'short-3m' | 'long-6m' | 'formal-letter' | 'analytical-paragraph';
  prompt: string;
  keywords: string[];
  modelAnswer: string;
  requiredElements?: string[];
}

export const SmartAnswerCheckerView: React.FC = () => {
  const promptBank = useMemo<CheckerPromptOption[]>(() => {
    const items: CheckerPromptOption[] = [];
    ALL_PROSE_CHAPTERS.forEach((ch) => {
      ch.shortQuestions.slice(0, 1).forEach((sq, i) => {
        items.push({
          id: `${ch.id}-s-${i}`,
          label: `${ch.title} (3M Short)`,
          mode: 'short-3m',
          prompt: sq.question,
          keywords: sq.keywords,
          modelAnswer: sq.answer
        });
      });
      ch.longQuestions.slice(0, 1).forEach((lq, i) => {
        items.push({
          id: `${ch.id}-l-${i}`,
          label: `${ch.title} (6M Long)`,
          mode: 'long-6m',
          prompt: lq.question,
          keywords: lq.keywords,
          modelAnswer: lq.answer
        });
      });
    });
    ALL_POEMS.slice(0, 5).forEach((p) => {
      const q = p.importantQuestions[0];
      if (q) {
        items.push({
          id: `${p.id}-p`,
          label: `${p.title} (${q.marks}M Poetry)`,
          mode: q.marks === 6 ? 'long-6m' : 'short-3m',
          prompt: q.question,
          keywords: q.keywords,
          modelAnswer: q.answer
        });
      }
    });
    WRITING_SKILLS_DATA.forEach((w) => {
      const pr = w.practicePrompts[0];
      if (pr) {
        items.push({
          id: pr.id,
          label: `${w.title} (5M Writing)`,
          mode: w.category === 'Formal Letter' ? 'formal-letter' : 'analytical-paragraph',
          prompt: pr.prompt,
          keywords: pr.keywords,
          modelAnswer: pr.improvedModel,
          requiredElements: pr.requiredElements
        });
      }
    });
    return items;
  }, []);

  const [selectedId, setSelectedId] = useState(promptBank[0]?.id || '');
  const [answerText, setAnswerText] = useState('');
  const [result, setResult] = useState<AnswerCheckResult | null>(null);

  const selected = promptBank.find((p) => p.id === selectedId) || promptBank[0];

  const handleCheck = () => {
    if (!selected || !answerText.trim()) return;
    setResult(
      evaluateStudentAnswer({
        studentAnswer: answerText,
        questionPrompt: selected.prompt,
        expectedKeywords: selected.keywords,
        modelAnswer: selected.modelAnswer,
        mode: selected.mode,
        requiredFormatElements: selected.requiredElements
      })
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <p className="text-xs font-medium text-violet-600 dark:text-cyan-400">
          Offline Rubric Evaluator · Literature &amp; Writing Practice
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-violet-950 dark:text-white mt-1">
          Smart Answer Checker
        </h1>
        <p className="text-sm sm:text-base text-violet-900/75 dark:text-violet-200/80 mt-2">
          Select any board-pattern question, draft your response, and receive structured content, grammar, relevance, and format feedback alongside a model CBSE answer.
        </p>
      </div>

      <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-5">
        <div>
          <label
            htmlFor="checker-question-select"
            className="block text-xs font-semibold text-violet-700 dark:text-cyan-300 mb-2"
          >
            Choose Practice Question
          </label>
          <select
            id="checker-question-select"
            value={selectedId}
            onChange={(e) => {
              setSelectedId(e.target.value);
              setResult(null);
            }}
            className="w-full px-4 py-2.5 rounded-xl text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            {promptBank.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label} — {opt.prompt.slice(0, 72)}...
              </option>
            ))}
          </select>
        </div>

        {selected && (
          <div className="p-4 rounded-xl ev-gradient-soft border border-violet-200/70 dark:border-violet-700/50">
            <p className="text-xs font-medium text-violet-700 dark:text-cyan-300 mb-1">
              Question ({selected.label})
            </p>
            <p className="text-sm sm:text-base font-semibold text-violet-950 dark:text-white">
              {selected.prompt}
            </p>
          </div>
        )}

        <div>
          <label
            htmlFor="checker-answer-input"
            className="block text-xs font-semibold text-violet-700 dark:text-cyan-300 mb-2"
          >
            Your Answer
          </label>
          <textarea
            id="checker-answer-input"
            rows={7}
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            placeholder="Write your complete answer here..."
            className="w-full p-4 rounded-xl text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
            <span className="text-xs font-mono-tabular text-violet-700 dark:text-violet-300">
              Word count: {answerText.trim() ? answerText.trim().split(/\s+/).length : 0}
            </span>
            <button
              type="button"
              onClick={handleCheck}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold ev-gradient-accent text-white cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Evaluate Answer
            </button>
          </div>
        </div>
      </section>

      {result && (
        <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-cyan-300/70 dark:border-cyan-700/50 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-violet-200/70 dark:border-violet-800/40">
            <div>
              <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                Evaluation Report · Target: {result.targetRangeLabel}
              </p>
              <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
                Unofficial Practice Score (Self-Evaluation Aid)
              </h2>
            </div>
            <div className="font-mono-tabular text-2xl font-bold text-violet-800 dark:text-cyan-300">
              {result.unofficialScore} / {result.maxScore}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40">
              <p className="font-semibold text-violet-800 dark:text-cyan-300 mb-1">
                Content Coverage
              </p>
              <p className="text-violet-950/85 dark:text-violet-100/85">{result.contentFeedback}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40">
              <p className="font-semibold text-violet-800 dark:text-cyan-300 mb-1">
                Relevance to Question
              </p>
              <p className="text-violet-950/85 dark:text-violet-100/85">{result.relevanceFeedback}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40">
              <p className="font-semibold text-violet-800 dark:text-cyan-300 mb-1">
                Structure &amp; Format
              </p>
              <p className="text-violet-950/85 dark:text-violet-100/85">{result.structureFeedback}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40">
              <p className="font-semibold text-violet-800 dark:text-cyan-300 mb-1">
                Grammar &amp; Mechanics
              </p>
              <ul className="list-disc pl-4 space-y-1 text-violet-950/85 dark:text-violet-100/85">
                {result.grammarFeedback.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-5 rounded-xl ev-gradient-soft border border-violet-200/70 dark:border-violet-700/50">
            <p className="text-xs font-semibold text-violet-700 dark:text-cyan-300 mb-1.5">
              Suggested CBSE Scoring Model Answer
            </p>
            <p className="text-sm leading-relaxed text-violet-950 dark:text-violet-50 whitespace-pre-wrap">
              {result.modelAnswer}
            </p>
          </div>
        </section>
      )}
    </div>
  );
};
