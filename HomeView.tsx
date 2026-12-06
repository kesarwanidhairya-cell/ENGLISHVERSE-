import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Feather,
  Footprints,
  GraduationCap,
  Moon,
  PenTool,
  Sparkles,
  Sun
} from 'lucide-react';
import {
  ALL_POEMS,
  FIRST_FLIGHT_PROSE,
  FOOTPRINTS_PROSE
} from '../data/syllabusIndex';
import { DAILY_VOCAB_WORDS } from '../data/examPrepData';
import { PoemChapter, ProseChapter } from '../types';
import { useStudy } from '../context/StudyContext';
import { AppSection } from './Navbar';

interface HomeViewProps {
  onNavigate: (section: AppSection) => void;
  onOpenProse: (ch: ProseChapter) => void;
  onOpenPoem: (p: PoemChapter) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenProse,
  onOpenPoem
}) => {
  const { progress, theme, toggleTheme } = useStudy();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const dayIdx = new Date().getDate();
  const todayVocab = DAILY_VOCAB_WORDS[dayIdx % DAILY_VOCAB_WORDS.length];
  const completedCount = progress.completedChapters.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      {/* Workspace Utility Toolbar (Theme Toggle + Quick Streak — placed cleanly below header per Top Bar Contract) */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-violet-200/70 dark:border-violet-800/40">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-violet-700 dark:text-cyan-300">
          <span>CBSE Class 10 · Code 184</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular">
            {completedCount}/28 Units Completed
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular">
            {progress.streakDays}-Day Streak
          </span>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#151022] border border-violet-200 dark:border-violet-800 text-violet-900 dark:text-violet-100 hover:bg-violet-50 dark:hover:bg-violet-900/40 cursor-pointer"
        >
          {theme === 'light' ? (
            <>
              <Moon className="w-3.5 h-3.5 text-violet-700" />
              Dark Theme
            </>
          ) : (
            <>
              <Sun className="w-3.5 h-3.5 text-cyan-300" />
              Light Theme
            </>
          )}
        </button>
      </div>

      {/* Hero Split — Focal Anchor + Single Primary CTA */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <p className="text-xs sm:text-sm font-semibold text-violet-700 dark:text-cyan-300">
            Digital Textbook · Interactive Classroom · Practice &amp; Board Exam Hub
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-violet-950 dark:text-white text-balance leading-[1.12]">
            Master Every Chapter, Poem &amp; Board Skill in One Place.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-violet-950/80 dark:text-violet-100/80 max-w-2xl">
            ENGLISHVERSE brings together all 18 NCERT prose chapters, 10 prescribed poems, 5 grammar masterclasses, CBSE writing formats, timed quizzes, and an instant answer checker—built for clarity and full marks.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('syllabus')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold ev-gradient-accent text-white shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
            >
              Open Complete Syllabus
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('board-prep')}
              className="px-5 py-3.5 rounded-xl text-sm font-semibold bg-white dark:bg-[#151022] border border-violet-200 dark:border-violet-800 text-violet-900 dark:text-violet-100 hover:border-violet-500 cursor-pointer"
            >
              Board Mock Exams
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full min-h-64 rounded-2xl overflow-hidden border border-violet-200/70 dark:border-violet-800/40 bg-gradient-to-br from-violet-100 via-white to-cyan-100 dark:from-[#1D1630] dark:via-[#151022] dark:to-[#0F2430]">
            {!heroImgFailed ? (
              <img
                src="/src/assets/images/englishverse_hero_library_1796494894540.jpg"
                alt="ENGLISHVERSE interactive digital literature textbook surrounded by translucent violet and cyan planes"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <BookOpen className="w-12 h-12 text-violet-700 dark:text-cyan-300 mb-3" />
                <p className="font-display text-xl font-semibold text-violet-950 dark:text-white">
                  ENGLISHVERSE Digital Library
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4-Column Curriculum KPI Strip below Hero */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'First Flight Prose', value: '9 Chapters', sub: '20 study tools per chapter' },
          { label: 'First Flight Poetry', value: '10 Poems', sub: 'Line-by-line & devices' },
          { label: 'Footprints Reader', value: '9 Stories', sub: 'Characters, extracts & maps' },
          { label: 'Code 184 Prep', value: '80 Marks', sub: 'PYQs, Mocks & Answer Checker' }
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl p-5 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40"
          >
            <p className="text-xs font-medium text-violet-600 dark:text-cyan-300">
              {kpi.label}
            </p>
            <p className="font-display text-2xl font-bold text-violet-950 dark:text-white mt-1">
              {kpi.value}
            </p>
            <p className="text-xs text-violet-800/75 dark:text-violet-200/75 mt-1">
              {kpi.sub}
            </p>
          </div>
        ))}
      </section>

      {/* Interactive Textbook Showcase (Custom Illustrated Book Cards) */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-300">
              Prescribed CBSE Class 10 Curriculum
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-violet-950 dark:text-white mt-1">
              Jump Straight Into Your Classroom
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Book 1: First Flight Prose */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.18 }}
            className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl ev-gradient-soft flex items-center justify-center border border-violet-200 dark:border-violet-700">
                <BookOpen className="w-6 h-6 text-violet-700 dark:text-cyan-300" />
              </div>
              <h3 className="font-display text-xl font-bold text-violet-950 dark:text-white">
                First Flight – Prose
              </h3>
              <p className="text-sm text-violet-950/75 dark:text-violet-200/80">
                All 9 chapters from Lencho’s faith and Nelson Mandela to Anne Frank, Coorg, Valli, and Chekhov’s play.
              </p>
              <div className="space-y-1.5 pt-2">
                {FIRST_FLIGHT_PROSE.slice(0, 3).map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onOpenProse(ch)}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium bg-[#FAF8FF] dark:bg-[#1D1630] hover:bg-violet-100 dark:hover:bg-violet-900/50 text-violet-900 dark:text-violet-100 flex items-center justify-between cursor-pointer"
                  >
                    <span className="truncate">{ch.number}. {ch.title}</span>
                    {progress.completedChapters.includes(ch.id) && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-cyan-300 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('syllabus')}
              className="text-xs font-semibold text-violet-700 dark:text-cyan-300 hover:underline text-left cursor-pointer"
            >
              Browse All 9 Prose Chapters →
            </button>
          </motion.div>

          {/* Book 2: First Flight Poetry */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.18 }}
            className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl ev-gradient-soft flex items-center justify-center border border-cyan-200 dark:border-cyan-700">
                <Feather className="w-6 h-6 text-cyan-600 dark:text-cyan-300" />
              </div>
              <h3 className="font-display text-xl font-bold text-violet-950 dark:text-white">
                First Flight – Poetry
              </h3>
              <p className="text-sm text-violet-950/75 dark:text-violet-200/80">
                All 10 poems with stanza-wise &amp; line-wise meanings, rhyme schemes, devices, and visual scenes.
              </p>
              <div className="space-y-1.5 pt-2">
                {ALL_POEMS.slice(0, 3).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onOpenPoem(p)}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium bg-[#FAF8FF] dark:bg-[#1D1630] hover:bg-cyan-50 dark:hover:bg-violet-900/50 text-violet-900 dark:text-violet-100 flex items-center justify-between cursor-pointer"
                  >
                    <span className="truncate">{p.number}. {p.title}</span>
                    {progress.completedChapters.includes(p.id) && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-cyan-300 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('syllabus')}
              className="text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:underline text-left cursor-pointer"
            >
              Browse All 10 Poems →
            </button>
          </motion.div>

          {/* Book 3: Footprints Without Feet */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.18 }}
            className="rounded-2xl p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl ev-gradient-soft flex items-center justify-center border border-violet-200 dark:border-violet-700">
                <Footprints className="w-6 h-6 text-violet-700 dark:text-cyan-300" />
              </div>
              <h3 className="font-display text-xl font-bold text-violet-950 dark:text-white">
                Footprints Without Feet
              </h3>
              <p className="text-sm text-violet-950/75 dark:text-violet-200/80">
                All 9 supplementary stories—Tricki, Hari Singh, Ausable, Griffin, Matilda, Bholi, and Think-Tank.
              </p>
              <div className="space-y-1.5 pt-2">
                {FOOTPRINTS_PROSE.slice(0, 3).map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onOpenProse(ch)}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium bg-[#FAF8FF] dark:bg-[#1D1630] hover:bg-violet-100 dark:hover:bg-violet-900/50 text-violet-900 dark:text-violet-100 flex items-center justify-between cursor-pointer"
                  >
                    <span className="truncate">{ch.number}. {ch.title}</span>
                    {progress.completedChapters.includes(ch.id) && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-cyan-300 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('syllabus')}
              className="text-xs font-semibold text-violet-700 dark:text-cyan-300 hover:underline text-left cursor-pointer"
            >
              Browse All 9 Stories →
            </button>
          </motion.div>
        </div>
      </section>

      {/* Practice Studios + Daily Vocab Spotlight */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('grammar-writing')}
            className="text-left p-6 rounded-2xl bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 hover:border-violet-500 transition-all cursor-pointer"
          >
            <PenTool className="w-5 h-5 text-violet-700 dark:text-cyan-300 mb-3" />
            <h3 className="font-display text-lg font-bold text-violet-950 dark:text-white">
              Grammar &amp; Writing Masterclass
            </h3>
            <p className="text-xs sm:text-sm text-violet-950/75 dark:text-violet-200/75 mt-1.5">
              Tenses, Modals, Concord, Reported Speech, Determiners + Formal Letters &amp; Analytical Paragraphs.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('quiz-arena')}
            className="text-left p-6 rounded-2xl bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 hover:border-cyan-500 transition-all cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-cyan-600 dark:text-cyan-300 mb-3" />
            <h3 className="font-display text-lg font-bold text-violet-950 dark:text-white">
              Quiz Arena &amp; Memory Games
            </h3>
            <p className="text-xs sm:text-sm text-violet-950/75 dark:text-violet-200/75 mt-1.5">
              Easy/Medium/Hard quizzes, Flashcards, Memory Pairs, and Character Comparison.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('answer-checker')}
            className="text-left p-6 rounded-2xl bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 hover:border-violet-500 transition-all cursor-pointer"
          >
            <GraduationCap className="w-5 h-5 text-violet-700 dark:text-cyan-300 mb-3" />
            <h3 className="font-display text-lg font-bold text-violet-950 dark:text-white">
              Smart Answer Checker
            </h3>
            <p className="text-xs sm:text-sm text-violet-950/75 dark:text-violet-200/75 mt-1.5">
              Instant content, grammar, word-limit, and model answer evaluation with unofficial score.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('board-prep')}
            className="text-left p-6 rounded-2xl bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40 hover:border-cyan-500 transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-5 h-5 text-cyan-600 dark:text-cyan-300 mb-3" />
            <h3 className="font-display text-lg font-bold text-violet-950 dark:text-white">
              Board Exam Prep Centre
            </h3>
            <p className="text-xs sm:text-sm text-violet-950/75 dark:text-violet-200/75 mt-1.5">
              Code 184 pattern, PYQs, full mock exams, timetable, and last-minute cheat sheets.
            </p>
          </button>
        </div>

        {/* Daily Vocab Card */}
        <div className="lg:col-span-5 rounded-2xl p-6 ev-gradient-soft border border-violet-200/80 dark:border-violet-700/50 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-violet-700 dark:text-cyan-300">
              Daily Vocabulary · {todayVocab.chapter}
            </p>
            <h3 className="font-display text-3xl font-bold text-violet-950 dark:text-white">
              {todayVocab.word}
            </h3>
            <p className="text-sm font-medium text-violet-950/90 dark:text-violet-100/90">
              {todayVocab.meaning}
            </p>
            <p className="text-sm italic text-violet-900/80 dark:text-violet-200/80 pt-1">
              “{todayVocab.usage}”
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('quiz-arena')}
            className="self-start px-4 py-2 rounded-lg text-xs font-semibold bg-violet-700 text-white hover:bg-violet-600 cursor-pointer"
          >
            Take Today’s Challenge →
          </button>
        </div>
      </section>
    </div>
  );
};
