import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { WRITING_SKILLS_DATA } from '../data/writingData';
import { evaluateStudentAnswer, AnswerCheckResult } from '../utils/answerChecker';

export const WritingMasterclass: React.FC = () => {
  const [selectedId, setSelectedId] = useState(WRITING_SKILLS_DATA[0].id);
  const [draft, setDraft] = useState('');
  const [result, setResult] = useState<AnswerCheckResult | null>(null);
  const [showImproved, setShowImproved] = useState(false);

  const item = WRITING_SKILLS_DATA.find((w) => w.id === selectedId) || WRITING_SKILLS_DATA[0];
  const promptObj = item.practicePrompts[0];

  const handleEvaluate = () => {
    if (!draft.trim() || !promptObj) return;
    const mode =
      item.category === 'Formal Letter' ? 'formal-letter' : 'analytical-paragraph';
    const res = evaluateStudentAnswer({
      studentAnswer: draft,
      questionPrompt: promptObj.prompt,
      expectedKeywords: promptObj.keywords,
      modelAnswer: promptObj.improvedModel,
      mode,
      requiredFormatElements: promptObj.requiredElements
    });
    setResult(res);
  };

  return (
    <div className="space-y-8">
      {/* Category Selector */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-violet-100/80 dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
        {WRITING_SKILLS_DATA.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => {
              setSelectedId(w.id);
              setDraft('');
              setResult(null);
              setShowImproved(false);
            }}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
              w.id === item.id
                ? 'bg-white dark:bg-violet-700 text-violet-950 dark:text-white shadow-sm'
                : 'text-violet-700 dark:text-violet-300 hover:text-violet-950 dark:hover:text-white'
            }`}
          >
            {w.title}
          </button>
        ))}
      </div>

      {/* Format & Marks Header */}
      <section className="rounded-2xl p-6 ev-gradient-soft border border-violet-200/80 dark:border-violet-700/50">
        <p className="text-xs font-semibold text-violet-700 dark:text-cyan-300">
          {item.category} · Word Limit: {item.wordLimit} · {item.marksBreakdown}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-violet-950 dark:text-white mt-1">
          {item.title}
        </h2>
      </section>

      {/* Format Anatomy & Step-by-Step Method */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
          <h3 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
            Official CBSE Format Anatomy
          </h3>
          <div className="divide-y divide-violet-100 dark:divide-violet-800/40">
            {item.formatSteps.map((fs) => (
              <div key={fs.part} className="py-3 first:pt-0 last:pb-0">
                <p className="font-semibold text-sm text-violet-800 dark:text-cyan-300">
                  {fs.part}
                </p>
                <p className="text-sm text-violet-950/85 dark:text-violet-100/85 mt-0.5">
                  {fs.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
          <h3 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
            Step-by-Step Writing Method
          </h3>
          <ol className="space-y-3 text-sm text-violet-950/85 dark:text-violet-100/85">
            {item.stepByStepMethod.map((step, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="font-mono-tabular text-xs font-bold px-2 py-0.5 rounded bg-violet-100 dark:bg-[#1D1630] text-violet-700 dark:text-cyan-300 mt-0.5">
                  0{i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Solved Example */}
      <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
        <h3 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
          Solved CBSE Model Example
        </h3>
        <p className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40 text-sm font-medium text-violet-950 dark:text-white">
          <strong>Prompt:</strong> {item.solvedExample.prompt}
        </p>
        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed p-5 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40 text-violet-950/90 dark:text-violet-100/90">
          {item.solvedExample.modelAnswer}
        </pre>
      </section>

      {/* Live Writing Practice & Evaluation */}
      {promptObj && (
        <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
          <h3 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
            Guided Practice &amp; Answer Evaluation
          </h3>
          <p className="p-4 rounded-xl ev-gradient-soft border border-violet-200/70 dark:border-violet-700/50 text-sm font-medium text-violet-950 dark:text-white">
            {promptObj.prompt}
          </p>

          <textarea
            rows={9}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Compose your ${item.category} here (100–120 words)...`}
            className="w-full p-4 rounded-xl text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono-tabular text-violet-700 dark:text-cyan-300">
              Word count: {draft.trim() ? draft.trim().split(/\s+/).length : 0} / Target: 100–120 words
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowImproved((s) => !s)}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200 cursor-pointer"
              >
                {showImproved ? 'Hide Improved Model' : 'View Improved Model'}
              </button>
              <button
                type="button"
                onClick={handleEvaluate}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg ev-gradient-accent text-white cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Evaluate Writing
              </button>
            </div>
          </div>

          {result && (
            <div className="p-5 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-cyan-300/70 dark:border-cyan-700/50 space-y-2.5 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-violet-200/70 dark:border-violet-800/40">
                <span className="font-semibold text-violet-950 dark:text-white">
                  Unofficial Practice Score (Self-Evaluation Aid)
                </span>
                <span className="font-mono-tabular font-bold text-lg text-cyan-700 dark:text-cyan-300">
                  {result.unofficialScore} / {result.maxScore}
                </span>
              </div>
              <p><strong className="text-violet-800 dark:text-cyan-300">Content:</strong> {result.contentFeedback}</p>
              <p><strong className="text-violet-800 dark:text-cyan-300">Format &amp; Structure:</strong> {result.structureFeedback}</p>
              <p><strong className="text-violet-800 dark:text-cyan-300">Relevance:</strong> {result.relevanceFeedback}</p>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-0.5">
                {result.grammarFeedback.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>
          )}

          {(showImproved || result) && (
            <div className="p-5 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/70 dark:border-violet-800/40">
              <p className="text-xs font-semibold text-violet-700 dark:text-cyan-300 mb-2">
                Improved CBSE Model Answer (5/5 Standard)
              </p>
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-violet-950/90 dark:text-violet-100/90">
                {promptObj.improvedModel}
              </pre>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
