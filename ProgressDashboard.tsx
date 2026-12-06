import React, { useMemo, useState } from 'react';
import { Bookmark, Flame, Printer, RotateCcw, Save, Trash2 } from 'lucide-react';
import { ALL_POEMS, ALL_PROSE_CHAPTERS } from '../data/syllabusIndex';
import { useStudy } from '../context/StudyContext';

interface ProgressDashboardProps {
  onOpenBookmark: (type: string, targetId: string) => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({ onOpenBookmark }) => {
  const { progress, saveNote, deleteNote, toggleBookmark, resetAllProgress } = useStudy();
  const [noteTitle, setNoteTitle] = useState(ALL_PROSE_CHAPTERS[0].title);
  const [noteContent, setNoteContent] = useState('');

  const totalChapters = ALL_PROSE_CHAPTERS.length + ALL_POEMS.length; // 18 + 10 = 28
  const completedCount = progress.completedChapters.length;
  const revisionPct = Math.round((completedCount / totalChapters) * 100);

  const avgAccuracy = useMemo(() => {
    if (progress.quizAttempts.length === 0) return 0;
    const sum = progress.quizAttempts.reduce((acc, a) => acc + a.accuracy, 0);
    return Math.round(sum / progress.quizAttempts.length);
  }, [progress.quizAttempts]);

  const { strongTopics, weakTopics } = useMemo(() => {
    const byChapter: Record<string, { title: string; accuracies: number[] }> = {};
    progress.quizAttempts.forEach((qa) => {
      const key = qa.chapterId || qa.title;
      if (!byChapter[key]) byChapter[key] = { title: qa.title, accuracies: [] };
      byChapter[key].accuracies.push(qa.accuracy);
    });
    const strong: string[] = [];
    const weak: string[] = [];
    Object.values(byChapter).forEach((entry) => {
      const avg =
        entry.accuracies.reduce((a, b) => a + b, 0) / entry.accuracies.length;
      if (avg >= 75) strong.push(`${entry.title} (${Math.round(avg)}%)`);
      else weak.push(`${entry.title} (${Math.round(avg)}%)`);
    });
    return { strongTopics: strong, weakTopics: weak };
  }, [progress.quizAttempts]);

  const handleAddNote = () => {
    if (!noteContent.trim()) return;
    saveNote(noteTitle, noteContent.trim());
    setNoteContent('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-violet-600 dark:text-cyan-400">
            Saved Locally Offline · CBSE Class 10 Readiness
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-violet-950 dark:text-white mt-1">
            Personal Progress &amp; Study Notebook
          </h1>
        </div>
        <div className="no-print flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Notes
          </button>
          <button
            type="button"
            onClick={resetAllProgress}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Data
          </button>
        </div>
      </div>

      {/* 4-Column KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl p-5 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
          <p className="text-xs font-medium text-violet-600 dark:text-cyan-300">
            Chapters &amp; Poems Completed
          </p>
          <p className="font-mono-tabular text-3xl font-bold text-violet-950 dark:text-white mt-1">
            {completedCount} / {totalChapters}
          </p>
          <div className="w-full h-2 rounded-full bg-violet-100 dark:bg-[#1D1630] mt-3 overflow-hidden">
            <div
              className="h-full ev-gradient-accent transition-all"
              style={{ width: `${revisionPct}%` }}
            />
          </div>
          <p className="text-xs text-violet-700 dark:text-violet-300 mt-1.5">
            {revisionPct}% Revision Progress
          </p>
        </div>

        <div className="rounded-2xl p-5 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
          <p className="text-xs font-medium text-violet-600 dark:text-cyan-300">
            Overall Quiz Accuracy
          </p>
          <p className="font-mono-tabular text-3xl font-bold text-violet-950 dark:text-white mt-1">
            {avgAccuracy}%
          </p>
          <p className="text-xs text-violet-700 dark:text-violet-300 mt-2">
            Across {progress.quizAttempts.length} quiz attempt(s)
          </p>
        </div>

        <div className="rounded-2xl p-5 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
          <p className="text-xs font-medium text-violet-600 dark:text-cyan-300">
            Study Streak
          </p>
          <div className="flex items-center gap-2 mt-1">
            <Flame className="w-6 h-6 text-cyan-600 dark:text-cyan-300" />
            <p className="font-mono-tabular text-3xl font-bold text-violet-950 dark:text-white">
              {progress.streakDays} Day{progress.streakDays > 1 ? 's' : ''}
            </p>
          </div>
          <p className="text-xs text-violet-700 dark:text-violet-300 mt-2">
            Flashcards mastered: {progress.flashcardsMastered.length}
          </p>
        </div>

        <div className="rounded-2xl p-5 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
          <p className="text-xs font-medium text-violet-600 dark:text-cyan-300">
            Mock Examinations
          </p>
          <p className="font-mono-tabular text-3xl font-bold text-violet-950 dark:text-white mt-1">
            {progress.mockAttempts.length}
          </p>
          <p className="text-xs text-violet-700 dark:text-violet-300 mt-2">
            {progress.mockAttempts[0]
              ? `Latest Obj: ${progress.mockAttempts[0].objectiveScore}/${progress.mockAttempts[0].objectiveTotal}`
              : 'No mock exam recorded yet'}
          </p>
        </div>
      </div>

      {/* Strong vs Weak Topics & Quiz History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
          <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
            Strong &amp; Weak Topic Diagnosis
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-cyan-300/60 dark:border-cyan-800/50">
              <p className="text-xs font-semibold text-teal-700 dark:text-cyan-300 mb-2">
                Strong Topics (≥ 75%)
              </p>
              {strongTopics.length === 0 ? (
                <p className="text-xs text-violet-800/75 dark:text-violet-300/75">
                  Complete chapter quizzes to identify your strongest chapters.
                </p>
              ) : (
                <ul className="space-y-1 text-xs sm:text-sm text-violet-950 dark:text-white">
                  {strongTopics.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-rose-200/60 dark:border-rose-900/50">
              <p className="text-xs font-semibold text-rose-700 dark:text-rose-300 mb-2">
                Needs Revision (&lt; 75%)
              </p>
              {weakTopics.length === 0 ? (
                <p className="text-xs text-violet-800/75 dark:text-violet-300/75">
                  No weak topics flagged yet—keep testing yourself!
                </p>
              ) : (
                <ul className="space-y-1 text-xs sm:text-sm text-violet-950 dark:text-white">
                  {weakTopics.map((w) => (
                    <li key={w}>• {w}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
          <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
            Recent Quiz &amp; Mock Scores
          </h2>
          {progress.quizAttempts.length === 0 && progress.mockAttempts.length === 0 ? (
            <p className="text-sm text-violet-800/75 dark:text-violet-300/75">
              Attempt any chapter quiz, mixed challenge, or mock paper to track your score timeline here.
            </p>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {progress.quizAttempts.map((qa) => (
                <div
                  key={qa.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40 text-xs sm:text-sm"
                >
                  <div>
                    <p className="font-semibold text-violet-950 dark:text-white">{qa.title}</p>
                    <p className="text-xs text-violet-700 dark:text-violet-300">{qa.date}</p>
                  </div>
                  <span className="font-mono-tabular font-bold text-cyan-700 dark:text-cyan-300">
                    {qa.score}/{qa.total} ({qa.accuracy}%)
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Bookmarks & Personal Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="no-print rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-violet-700 dark:text-cyan-300" />
            <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
              Saved Bookmarks ({progress.bookmarks.length})
            </h2>
          </div>
          {progress.bookmarks.length === 0 ? (
            <p className="text-sm text-violet-800/75 dark:text-violet-300/75">
              Click "Bookmark" inside any prose chapter or poem to pin it for quick revision.
            </p>
          ) : (
            <div className="space-y-2.5">
              {progress.bookmarks.map((bm) => (
                <div
                  key={bm.id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40"
                >
                  <button
                    type="button"
                    onClick={() => onOpenBookmark(bm.type, bm.targetId)}
                    className="text-left cursor-pointer"
                  >
                    <p className="font-semibold text-sm text-violet-950 dark:text-white hover:underline">
                      {bm.title}
                    </p>
                    <p className="text-xs text-violet-700 dark:text-cyan-300">{bm.subtitle}</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(bm)}
                    aria-label="Remove bookmark"
                    className="p-1.5 text-violet-500 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="print-only-clean rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 space-y-4">
          <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
            Offline Personal Study Notes
          </h2>
          <div className="no-print space-y-2.5">
            <select
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
            >
              {[...ALL_PROSE_CHAPTERS, ...ALL_POEMS].map((item) => (
                <option key={item.id} value={item.title}>
                  {item.title}
                </option>
              ))}
            </select>
            <textarea
              rows={3}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Write a personal note, quote, or reminder..."
              className="w-full p-3 rounded-xl text-sm bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white"
            />
            <button
              type="button"
              onClick={handleAddNote}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-violet-700 text-white cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              Save Note
            </button>
          </div>

          <div className="space-y-2.5">
            {progress.notes.map((n) => (
              <div
                key={n.id}
                className="p-3.5 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-violet-200/60 dark:border-violet-800/40 flex items-start justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-semibold text-violet-700 dark:text-cyan-300">
                    {n.chapterTitle} · {n.updatedAt}
                  </p>
                  <p className="text-sm text-violet-950 dark:text-white mt-1 whitespace-pre-wrap">
                    {n.content}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteNote(n.id)}
                  aria-label="Delete note"
                  className="no-print p-1 text-violet-500 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
