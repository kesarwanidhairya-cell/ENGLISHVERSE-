import React, { useEffect, useState } from 'react';
import { Calendar, Clock, FileCheck2, Printer } from 'lucide-react';
import {
  ANSWER_WRITING_TIPS,
  COMMON_EXAM_MISTAKES,
  EXAM_PAPER_PATTERN,
  MOCK_EXAM_PAPERS,
  VERIFIED_PYQS
} from '../data/examPrepData';
import { ALL_POEMS, ALL_PROSE_CHAPTERS } from '../data/syllabusIndex';
import { useStudy } from '../context/StudyContext';

type BoardTab = 'pattern' | 'pyqs' | 'mock-exam' | 'techniques' | 'timetable-lastmin';

export const BoardExamCenter: React.FC = () => {
  const { recordMockAttempt } = useStudy();
  const [tab, setTab] = useState<BoardTab>('pattern');
  const [pyqMarksFilter, setPyqMarksFilter] = useState<'all' | 3 | 6>('all');

  // Mock Exam Runner state
  const [selectedPaperId, setSelectedPaperId] = useState(MOCK_EXAM_PAPERS[0].id);
  const [mockStarted, setMockStarted] = useState(false);
  const [mockSecondsLeft, setMockSecondsLeft] = useState(180 * 60);
  const [mockAnswers, setMockAnswers] = useState<Record<string, string>>({});
  const [mockSubmitted, setMockSubmitted] = useState(false);

  // Revision Timetable Generator state
  const [daysUntilExam, setDaysUntilExam] = useState(14);

  const paper = MOCK_EXAM_PAPERS.find((p) => p.id === selectedPaperId) || MOCK_EXAM_PAPERS[0];

  useEffect(() => {
    if (!mockStarted || mockSubmitted) return;
    if (mockSecondsLeft <= 0) {
      handleSubmitMock();
      return;
    }
    const timer = setTimeout(() => setMockSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  });

  const handleSubmitMock = () => {
    let objScore = 0;
    let objTotal = 0;
    paper.sections.forEach((sec) => {
      sec.questions.forEach((q) => {
        if (q.type === 'mcq' && q.correctOption) {
          objTotal += q.marks;
          if (mockAnswers[q.qNo] === q.correctOption) {
            objScore += q.marks;
          }
        }
      });
    });
    setMockSubmitted(true);
    recordMockAttempt({
      paperId: paper.id,
      title: paper.title,
      objectiveScore: objScore,
      objectiveTotal: objTotal
    });
  };

  const filteredPYQs = VERIFIED_PYQS.filter(
    (p) => pyqMarksFilter === 'all' || p.marks === pyqMarksFilter
  );

  // Build smart revision timetable dynamically
  const timetableRows = Array.from({ length: Math.min(14, Math.max(3, daysUntilExam)) }, (_, i) => {
    const proseA = ALL_PROSE_CHAPTERS[(i * 2) % ALL_PROSE_CHAPTERS.length];
    const poemA = ALL_POEMS[i % ALL_POEMS.length];
    const focusBlock =
      i % 3 === 0
        ? 'Grammar: Tenses & Reported Speech + 1 Formal Letter'
        : i % 3 === 1
          ? 'Grammar: Modals & Concord + 1 Analytical Paragraph'
          : 'Full Extract Practice + 1 Timed Mock Section';
    return {
      day: `Day ${i + 1}`,
      literature: `${proseA.title} + Poem: ${poemA.title}`,
      skills: focusBlock
    };
  });

  const tabs: { id: BoardTab; label: string }[] = [
    { id: 'pattern', label: 'Paper Pattern & Marks' },
    { id: 'pyqs', label: 'Verified PYQs (2020–24)' },
    { id: 'mock-exam', label: 'Full Mock Exams' },
    { id: 'techniques', label: 'Topper Techniques & Mistakes' },
    { id: 'timetable-lastmin', label: 'Timetable & Last-Minute Sheet' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <p className="text-xs font-medium text-violet-600 dark:text-cyan-400">
          CBSE Class 10 English Code {EXAM_PAPER_PATTERN.subjectCode} · 80 Marks Theory + 20 Marks Internal
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-violet-950 dark:text-white mt-1">
          Board Examination Preparation Centre
        </h1>
      </div>

      {/* Tabs */}
      <div className="no-print flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-violet-100/80 dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
              tab === t.id
                ? 'bg-white dark:bg-violet-700 text-violet-950 dark:text-white shadow-sm'
                : 'text-violet-700 dark:text-violet-300 hover:text-violet-950 dark:hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Paper Pattern */}
      {tab === 'pattern' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EXAM_PAPER_PATTERN.sections.map((sec) => (
              <div
                key={sec.name}
                className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-3"
              >
                <p className="font-mono-tabular text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                  {sec.marks} Marks Weightage
                </p>
                <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
                  {sec.name}
                </h2>
                <ul className="space-y-2 text-sm text-violet-950/85 dark:text-violet-100/85">
                  {sec.breakdown.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Verified PYQs */}
      {tab === 'pyqs' && (
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            {(['all', 3, 6] as const).map((m) => (
              <button
                key={String(m)}
                type="button"
                onClick={() => setPyqMarksFilter(m)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                  pyqMarksFilter === m
                    ? 'bg-violet-700 text-white border-violet-700'
                    : 'bg-white dark:bg-[#151022] border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200'
                }`}
              >
                {m === 'all' ? 'All Marks' : `${m}-Mark Questions`}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredPYQs.map((pyq) => (
              <div
                key={pyq.id}
                className="p-6 rounded-2xl bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-2.5"
              >
                <p className="text-xs font-mono-tabular text-cyan-700 dark:text-cyan-300">
                  {pyq.year} · {pyq.book} · {pyq.chapter} · {pyq.marks} Marks
                </p>
                <h3 className="font-semibold text-base text-violet-950 dark:text-white">
                  {pyq.question}
                </h3>
                <p className="text-sm text-violet-950/85 dark:text-violet-100/85 leading-relaxed">
                  <strong>Model Answer:</strong> {pyq.modelAnswer}
                </p>
                <p className="text-xs text-violet-700 dark:text-violet-300 pt-1">
                  <strong>Examiner Tip:</strong> {pyq.examinerTip}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Full-Length Mock Examination */}
      {tab === 'mock-exam' && (
        <div className="space-y-6">
          <div className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300">
                Simulated Board Paper · 3-Hour Timer · Self-Check Scheme
              </p>
              <select
                value={selectedPaperId}
                onChange={(e) => {
                  setSelectedPaperId(e.target.value);
                  setMockStarted(false);
                  setMockSubmitted(false);
                }}
                className="mt-1 px-3.5 py-2 rounded-xl text-sm font-semibold bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
              >
                {MOCK_EXAM_PAPERS.map((mp) => (
                  <option key={mp.id} value={mp.id}>
                    {mp.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-3">
              {mockStarted && (
                <span className="inline-flex items-center gap-1.5 font-mono-tabular text-sm font-semibold text-violet-700 dark:text-cyan-300">
                  <Clock className="w-4 h-4" />
                  {Math.floor(mockSecondsLeft / 60)}m {mockSecondsLeft % 60}s
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  setMockAnswers({});
                  setMockSubmitted(false);
                  setMockSecondsLeft(paper.durationMinutes * 60);
                  setMockStarted(true);
                }}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold ev-gradient-accent text-white cursor-pointer"
              >
                {mockStarted ? 'Restart Mock Paper' : 'Start Timed Mock Exam'}
              </button>
            </div>
          </div>

          {mockStarted && (
            <div className="space-y-6">
              {paper.sections.map((sec) => (
                <section
                  key={sec.sectionTitle}
                  className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-5"
                >
                  <div>
                    <h2 className="font-display text-xl font-bold text-violet-950 dark:text-white">
                      {sec.sectionTitle}
                    </h2>
                    <p className="text-xs text-violet-700 dark:text-violet-300 mt-0.5">
                      {sec.instructions}
                    </p>
                  </div>

                  {sec.questions.map((q) => (
                    <div
                      key={q.qNo}
                      className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40 space-y-3"
                    >
                      {q.passage && (
                        <blockquote className="p-3 rounded-lg bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 text-xs sm:text-sm italic text-violet-950/90 dark:text-violet-100/90">
                          {q.passage}
                        </blockquote>
                      )}
                      <p className="text-sm font-semibold text-violet-950 dark:text-white">
                        {q.qNo} ({q.marks} Marks): {q.prompt}
                      </p>

                      {q.options ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              disabled={mockSubmitted}
                              onClick={() =>
                                setMockAnswers((prev) => ({ ...prev, [q.qNo]: opt }))
                              }
                              className={`text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border cursor-pointer ${
                                mockAnswers[q.qNo] === opt
                                  ? 'bg-violet-700 text-white border-violet-700'
                                  : 'bg-white dark:bg-[#151022] border-violet-200 dark:border-violet-800 text-violet-950 dark:text-violet-100'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <textarea
                          rows={4}
                          disabled={mockSubmitted}
                          value={mockAnswers[q.qNo] || ''}
                          onChange={(e) =>
                            setMockAnswers((prev) => ({ ...prev, [q.qNo]: e.target.value }))
                          }
                          placeholder="Write your board exam response..."
                          className="w-full p-3 rounded-lg text-sm bg-white dark:bg-[#151022] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
                        />
                      )}

                      {mockSubmitted && (
                        <div className="text-xs sm:text-sm pt-2 border-t border-violet-200/60 dark:border-violet-800/40">
                          <p className="font-semibold text-cyan-700 dark:text-cyan-300">
                            Marking Scheme / Model Answer:
                          </p>
                          <p className="text-violet-950/85 dark:text-violet-100/85 mt-0.5">
                            {q.modelAnswer}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </section>
              ))}

              {!mockSubmitted && (
                <button
                  type="button"
                  onClick={handleSubmitMock}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold ev-gradient-accent text-white cursor-pointer"
                >
                  <FileCheck2 className="w-4 h-4" />
                  Submit Mock Exam &amp; View Marking Scheme
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: Topper Techniques & Common Mistakes */}
      {tab === 'techniques' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
              Scoring Answer-Writing Techniques
            </h2>
            {ANSWER_WRITING_TIPS.map((tip) => (
              <div
                key={tip.title}
                className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40"
              >
                <p className="font-semibold text-sm text-violet-800 dark:text-cyan-300">
                  {tip.title}
                </p>
                <p className="text-sm text-violet-950/85 dark:text-violet-100/85 mt-1 leading-relaxed">
                  {tip.detail}
                </p>
              </div>
            ))}
          </section>

          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
              Common Mistakes to Avoid in Board Exams
            </h2>
            <ul className="space-y-3 text-sm text-violet-950/85 dark:text-violet-100/85">
              {COMMON_EXAM_MISTAKES.map((m, idx) => (
                <li
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-rose-200/60 dark:border-rose-900/40"
                >
                  <span className="font-mono-tabular text-xs font-bold text-rose-600 dark:text-rose-400 mr-2">
                    0{idx + 1}.
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {/* TAB 5: Revision Timetable & Last-Minute Sheet */}
      {tab === 'timetable-lastmin' && (
        <div className="space-y-8">
          <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-5 h-5 text-violet-700 dark:text-cyan-300" />
                <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
                  Personalized Revision Timetable
                </h2>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <label htmlFor="days-slider" className="font-medium text-violet-800 dark:text-violet-200">
                  Days left: <span className="font-mono-tabular font-bold">{daysUntilExam}</span>
                </label>
                <input
                  id="days-slider"
                  type="range"
                  min={3}
                  max={14}
                  value={daysUntilExam}
                  onChange={(e) => setDaysUntilExam(Number(e.target.value))}
                  className="accent-violet-700"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-violet-200 dark:border-violet-800 text-xs text-violet-600 dark:text-cyan-300">
                    <th className="py-2.5 pr-4">Day</th>
                    <th className="py-2.5 pr-4">Literature Chapters &amp; Poems</th>
                    <th className="py-2.5">Grammar, Writing &amp; Mock</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-100 dark:divide-violet-800/40">
                  {timetableRows.map((row) => (
                    <tr key={row.day}>
                      <td className="py-2.5 pr-4 font-mono-tabular font-semibold text-violet-800 dark:text-cyan-300">
                        {row.day}
                      </td>
                      <td className="py-2.5 pr-4 text-violet-950 dark:text-white">{row.literature}</td>
                      <td className="py-2.5 text-violet-900/80 dark:text-violet-200/80">{row.skills}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Last-Minute Revision Centre */}
          <section className="print-only-clean rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
                Last-Minute Master Cheat Sheet (All Authors, Poets &amp; Rhyme Schemes)
              </h2>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Cheat Sheet
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40 space-y-1.5">
                <p className="font-semibold text-violet-800 dark:text-cyan-300 mb-2">
                  All 10 Poems · Poets &amp; Rhyme Schemes
                </p>
                {ALL_POEMS.map((p) => (
                  <p key={p.id}>
                    <strong>{p.title}</strong> — {p.poet} ({p.rhymeScheme})
                  </p>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40 space-y-1.5">
                <p className="font-semibold text-violet-800 dark:text-cyan-300 mb-2">
                  Key Numbers &amp; Exam Traps
                </p>
                <p>• Lencho asked 100 pesos, received 70 pesos (shortfall 30).</p>
                <p>• Nelson Mandela Inauguration: 10 May 1994, Pretoria.</p>
                <p>• Valli: 8 yrs old, town 6 miles away, 30 paise one way (60 total).</p>
                <p>• Matilda: 400 fr dress, 36,000 fr replacement, original fake (&lt;500 fr), 10 yrs debt.</p>
                <p>• Bholi (Sulekha): Bishamber demanded Rs 5,000 dowry.</p>
                <p>• "Fog" uses Extended Metaphor (NOT simile).</p>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
