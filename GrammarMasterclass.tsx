import React, { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { GRAMMAR_TOPICS } from '../data/grammarData';

export const GrammarMasterclass: React.FC = () => {
  const [activeId, setActiveId] = useState(GRAMMAR_TOPICS[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const topic = GRAMMAR_TOPICS.find((t) => t.id === activeId) || GRAMMAR_TOPICS[0];

  return (
    <div className="space-y-8">
      {/* Topic Selector */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-violet-100/80 dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
        {GRAMMAR_TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveId(t.id)}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              t.id === topic.id
                ? 'bg-white dark:bg-violet-700 text-violet-950 dark:text-white shadow-sm'
                : 'text-violet-700 dark:text-violet-300 hover:text-violet-950 dark:hover:text-white'
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>

      {/* Overview */}
      <section className="rounded-2xl p-6 ev-gradient-soft border border-violet-200/80 dark:border-violet-700/50">
        <p className="text-xs font-semibold text-violet-700 dark:text-cyan-300">
          {topic.weightageNote}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-violet-950 dark:text-white mt-1">
          {topic.title} Masterclass
        </h2>
        <p className="text-sm sm:text-base text-violet-950/85 dark:text-violet-100/85 mt-2 leading-relaxed">
          {topic.overview}
        </p>
      </section>

      {/* Rules & Examples */}
      <section className="space-y-4">
        <h3 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
          Core Rules &amp; Patterns
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topic.rules.map((r) => (
            <div
              key={r.title}
              className="p-5 rounded-2xl bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-2"
            >
              <h4 className="font-semibold text-sm sm:text-base text-violet-800 dark:text-cyan-300">
                {r.title}
              </h4>
              <p className="text-sm text-violet-950/85 dark:text-violet-100/85 leading-relaxed">
                {r.rule}
              </p>
              {r.formula && (
                <p className="font-mono-tabular text-xs px-3 py-1.5 rounded-lg bg-[#FAF8FF] dark:bg-[#1D1630] text-violet-700 dark:text-cyan-300">
                  {r.formula}
                </p>
              )}
              <p className="text-xs sm:text-sm text-violet-900 dark:text-violet-200 pt-1">
                <strong>Example:</strong> {r.example}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Common Mistakes & Solved Exercises */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
          <h3 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
            Common Board Exam Mistakes
          </h3>
          <div className="space-y-3">
            {topic.commonMistakes.map((cm, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40 text-sm space-y-1"
              >
                <p className="text-rose-600 dark:text-rose-400">
                  <strong>Incorrect:</strong> {cm.mistake}
                </p>
                <p className="text-teal-700 dark:text-cyan-300 font-medium">
                  <strong>Correct:</strong> {cm.correction}
                </p>
                <p className="text-xs text-violet-900/75 dark:text-violet-200/75">
                  {cm.why}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
          <h3 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
            Solved CBSE Exercises
          </h3>
          <div className="space-y-3">
            {topic.solvedExamples.map((ex, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40 text-sm space-y-1.5"
              >
                <p className="font-medium text-violet-950 dark:text-white">{ex.question}</p>
                <p className="text-cyan-700 dark:text-cyan-300 font-semibold">
                  Solution: {ex.solution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Practice: MCQs, Gap-Fill, Editing */}
      <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-5">
        <div>
          <h3 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
            Interactive Grammar Practice (MCQs, Gap-Filling &amp; Editing)
          </h3>
          <p className="text-xs text-violet-700 dark:text-violet-300">
            Attempt each exercise and check instant explanations.
          </p>
        </div>

        <div className="space-y-4">
          {topic.exercises.map((ex, idx) => {
            const isChecked = checked[ex.id];
            const userVal = (answers[ex.id] || '').trim().toLowerCase();
            const isRight =
              userVal === ex.answer.trim().toLowerCase() ||
              (ex.kind === 'editing' && userVal.includes(ex.answer.split(' ')[0].toLowerCase()));

            return (
              <div
                key={ex.id}
                className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-violet-600 dark:text-cyan-300">
                  <span>
                    Exercise {idx + 1} · {ex.kind.toUpperCase()}
                    {ex.incorrectWord ? ` · Spot word: "${ex.incorrectWord}"` : ''}
                  </span>
                </div>
                <p className="text-sm sm:text-base font-medium text-violet-950 dark:text-white">
                  {ex.prompt}
                </p>

                {ex.options ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {ex.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setAnswers((p) => ({ ...p, [ex.id]: opt }));
                          setChecked((c) => ({ ...c, [ex.id]: true }));
                        }}
                        className={`text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border cursor-pointer ${
                          answers[ex.id] === opt
                            ? 'bg-violet-700 text-white border-violet-700'
                            : 'bg-white dark:bg-[#151022] border-violet-200 dark:border-violet-800 text-violet-950 dark:text-violet-100'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={answers[ex.id] || ''}
                      onChange={(e) =>
                        setAnswers((p) => ({ ...p, [ex.id]: e.target.value }))
                      }
                      placeholder={
                        ex.kind === 'editing'
                          ? 'Type the correction...'
                          : 'Fill in the blank...'
                      }
                      className="flex-1 min-w-52 px-3.5 py-2 rounded-lg text-sm bg-white dark:bg-[#151022] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={() => setChecked((c) => ({ ...c, [ex.id]: true }))}
                      className="px-4 py-2 rounded-lg text-xs font-semibold bg-violet-700 text-white cursor-pointer"
                    >
                      Verify
                    </button>
                  </div>
                )}

                {isChecked && (
                  <div className="flex items-start gap-2 pt-2 border-t border-violet-200/60 dark:border-violet-800/40 text-xs sm:text-sm">
                    {isRight ? (
                      <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-cyan-300 mt-0.5 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 mt-0.5 shrink-0" />
                    )}
                    <div>
                      <p className="font-semibold text-violet-950 dark:text-white">
                        {isRight ? 'Correct!' : `Answer: ${ex.answer}`}
                      </p>
                      <p className="text-violet-900/80 dark:text-violet-200/80">{ex.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
