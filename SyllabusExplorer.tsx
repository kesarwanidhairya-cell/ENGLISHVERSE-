import React, { useState } from 'react';
import { AlertCircle, BookOpen, CheckCircle2, Feather, Footprints, Search } from 'lucide-react';
import {
  ALL_POEMS,
  FIRST_FLIGHT_PROSE,
  FOOTPRINTS_PROSE
} from '../data/syllabusIndex';
import { EXCLUDED_SYLLABUS_ITEMS } from '../data/examPrepData';
import { PoemChapter, ProseChapter } from '../types';
import { useStudy } from '../context/StudyContext';

interface SyllabusExplorerProps {
  onOpenProse: (chapter: ProseChapter) => void;
  onOpenPoem: (poem: PoemChapter) => void;
  onJumpGrammarWriting: (tab: 'grammar' | 'writing') => void;
}

type SyllabusFilter = 'all' | 'ff-prose' | 'ff-poetry' | 'footprints' | 'excluded';

export const SyllabusExplorer: React.FC<SyllabusExplorerProps> = ({
  onOpenProse,
  onOpenPoem,
  onJumpGrammarWriting
}) => {
  const { progress } = useStudy();
  const [filter, setFilter] = useState<SyllabusFilter>('all');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  const ffProseFiltered = FIRST_FLIGHT_PROSE.filter(
    (c) =>
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.author.toLowerCase().includes(q)
  );
  const ffPoemsFiltered = ALL_POEMS.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.poet.toLowerCase().includes(q)
  );
  const footprintsFiltered = FOOTPRINTS_PROSE.filter(
    (c) =>
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.author.toLowerCase().includes(q)
  );

  const filters: { id: SyllabusFilter; label: string }[] = [
    { id: 'all', label: 'Complete Syllabus' },
    { id: 'ff-prose', label: 'First Flight – Prose (9)' },
    { id: 'ff-poetry', label: 'First Flight – Poetry (10)' },
    { id: 'footprints', label: 'Footprints Without Feet (9)' },
    { id: 'excluded', label: 'Excluded / Deleted' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Header & Search */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-medium text-violet-600 dark:text-cyan-400">
            CBSE Class 10 English Language &amp; Literature · Subject Code 184
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-violet-950 dark:text-white mt-1">
            Complete Prescribed Syllabus Library
          </h1>
          <p className="text-sm sm:text-base text-violet-900/75 dark:text-violet-200/80 mt-2 max-w-2xl">
            Every active NCERT prose chapter, poem, grammar module, and writing format—verified against the latest CBSE rationalized curriculum.
          </p>
        </div>

        <div className="relative w-full lg:w-80 shrink-0">
          <Search className="w-4 h-4 text-violet-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters, poems, authors..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-white dark:bg-[#151022] border border-violet-200 dark:border-violet-800 text-violet-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
      </div>

      {/* Filter Bar + Quick Grammar/Writing Jump */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-violet-100/80 dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === f.id
                  ? 'bg-white dark:bg-violet-700 text-violet-950 dark:text-white shadow-sm'
                  : 'text-violet-700 dark:text-violet-300 hover:text-violet-950 dark:hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onJumpGrammarWriting('grammar')}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-violet-200 dark:border-violet-800 bg-white dark:bg-[#151022] text-violet-800 dark:text-cyan-300 hover:bg-violet-50 dark:hover:bg-violet-900/40 cursor-pointer"
          >
            Grammar Masterclass (5 Topics)
          </button>
          <button
            type="button"
            onClick={() => onJumpGrammarWriting('writing')}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-violet-200 dark:border-violet-800 bg-white dark:bg-[#151022] text-violet-800 dark:text-cyan-300 hover:bg-violet-50 dark:hover:bg-violet-900/40 cursor-pointer"
          >
            Writing Skills (Letters &amp; Paragraphs)
          </button>
        </div>
      </div>

      {/* First Flight - Prose */}
      {(filter === 'all' || filter === 'ff-prose') && (
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-violet-700 dark:text-cyan-400" />
            <h2 className="font-display text-2xl font-semibold text-violet-950 dark:text-white">
              First Flight – Prose
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ffProseFiltered.map((ch) => {
              const done = progress.completedChapters.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onOpenProse(ch)}
                  className="text-left p-5 rounded-2xl bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 hover:border-violet-500 dark:hover:border-cyan-400 transition-all group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-violet-600 dark:text-cyan-400">
                      <span>Chapter {ch.number} · {ch.author}</span>
                      {done && <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-cyan-300 shrink-0" />}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-violet-950 dark:text-white mt-1.5 group-hover:text-violet-700 dark:group-hover:text-cyan-300 transition-colors">
                      {ch.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-violet-950/75 dark:text-violet-200/75 mt-2 line-clamp-2">
                      {ch.quickSummary30s}
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-violet-700 dark:text-cyan-300 mt-4 pt-3 border-t border-violet-100 dark:border-violet-800/40">
                    Open 20-Point Study Classroom →
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* First Flight - Poetry */}
      {(filter === 'all' || filter === 'ff-poetry') && (
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Feather className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            <h2 className="font-display text-2xl font-semibold text-violet-950 dark:text-white">
              First Flight – Poetry
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ffPoemsFiltered.map((poem) => {
              const done = progress.completedChapters.includes(poem.id);
              return (
                <button
                  key={poem.id}
                  type="button"
                  onClick={() => onOpenPoem(poem)}
                  className="text-left p-5 rounded-2xl bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 hover:border-cyan-500 dark:hover:border-cyan-400 transition-all group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-cyan-700 dark:text-cyan-300">
                      <span>Poem {poem.number} · {poem.poet}</span>
                      {done && <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-cyan-300 shrink-0" />}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-violet-950 dark:text-white mt-1.5 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                      {poem.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-violet-950/75 dark:text-violet-200/75 mt-2 line-clamp-2">
                      {poem.centralIdea}
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-300 mt-4 pt-3 border-t border-violet-100 dark:border-violet-800/40">
                    Open Poetry Classroom ({poem.rhymeScheme}) →
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Footprints Without Feet */}
      {(filter === 'all' || filter === 'footprints') && (
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Footprints className="w-5 h-5 text-violet-700 dark:text-violet-300" />
            <h2 className="font-display text-2xl font-semibold text-violet-950 dark:text-white">
              Footprints Without Feet (Supplementary Reader)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {footprintsFiltered.map((ch) => {
              const done = progress.completedChapters.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onOpenProse(ch)}
                  className="text-left p-5 rounded-2xl bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 hover:border-violet-500 dark:hover:border-cyan-400 transition-all group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-violet-600 dark:text-cyan-400">
                      <span>Story {ch.number} · {ch.author}</span>
                      {done && <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-cyan-300 shrink-0" />}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-violet-950 dark:text-white mt-1.5 group-hover:text-violet-700 dark:group-hover:text-cyan-300 transition-colors">
                      {ch.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-violet-950/75 dark:text-violet-200/75 mt-2 line-clamp-2">
                      {ch.quickSummary30s}
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-violet-700 dark:text-cyan-300 mt-4 pt-3 border-t border-violet-100 dark:border-violet-800/40">
                    Open 20-Point Study Classroom →
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Excluded / Deleted Syllabus Advisory */}
      {(filter === 'all' || filter === 'excluded') && (
        <section className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/80 dark:border-violet-800/50 space-y-4">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
            <div>
              <h2 className="font-display text-xl font-semibold text-violet-950 dark:text-white">
                Excluded / Rationalized Chapters &amp; Topics (Not in Board Exam)
              </h2>
              <p className="text-xs text-violet-700 dark:text-violet-300">
                Verify you do not spend revision hours on chapters permanently removed by CBSE.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {EXCLUDED_SYLLABUS_ITEMS.map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-[#1D1630] border border-rose-200/60 dark:border-rose-900/40"
              >
                <p className="text-xs font-medium text-rose-700 dark:text-rose-300">
                  {item.section} · {item.status}
                </p>
                <p className="font-semibold text-sm text-violet-950 dark:text-white mt-0.5">
                  {item.title}
                </p>
                <p className="text-xs text-violet-900/75 dark:text-violet-200/75 mt-1">
                  {item.advisory}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
