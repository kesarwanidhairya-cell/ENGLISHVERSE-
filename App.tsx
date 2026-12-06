/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { StudyProvider, useStudy } from './context/StudyContext';
import { AppSection, Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { SyllabusExplorer } from './components/SyllabusExplorer';
import { ProseClassroom } from './components/ProseClassroom';
import { PoetryClassroom } from './components/PoetryClassroom';
import { GrammarMasterclass } from './components/GrammarMasterclass';
import { WritingMasterclass } from './components/WritingMasterclass';
import { QuizArena } from './components/QuizArena';
import { BoardExamCenter } from './components/BoardExamCenter';
import { SmartAnswerCheckerView } from './components/SmartAnswerCheckerView';
import { ProgressDashboard } from './components/ProgressDashboard';
import { ALL_POEMS, ALL_PROSE_CHAPTERS } from './data/syllabusIndex';
import { PoemChapter, ProseChapter } from './types';

function EnglishVerseShell() {
  const { focusMode, setFocusMode } = useStudy();
  const [section, setSection] = useState<AppSection>('home');
  const [activeProse, setActiveProse] = useState<ProseChapter | null>(null);
  const [activePoem, setActivePoem] = useState<PoemChapter | null>(null);
  const [gwTab, setGwTab] = useState<'grammar' | 'writing'>('grammar');

  const handleNavigate = (next: AppSection) => {
    setActiveProse(null);
    setActivePoem(null);
    setFocusMode(false);
    setSection(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProse = (ch: ProseChapter) => {
    setActivePoem(null);
    setActiveProse(ch);
    setSection('syllabus');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPoem = (p: PoemChapter) => {
    setActiveProse(null);
    setActivePoem(p);
    setSection('syllabus');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBookmark = (type: string, targetId: string) => {
    if (type === 'prose') {
      const ch = ALL_PROSE_CHAPTERS.find((c) => c.id === targetId);
      if (ch) openProse(ch);
    } else if (type === 'poetry') {
      const p = ALL_POEMS.find((po) => po.id === targetId);
      if (p) openPoem(p);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8FF] dark:bg-[#0D0A14] text-[#1E1633] dark:text-[#F7F4FF] transition-colors">
      <Navbar
        activeSection={section}
        onNavigate={handleNavigate}
        focusMode={focusMode}
        onExitFocus={() => setFocusMode(false)}
      />

      <main className="flex-1">
        {activeProse ? (
          <ProseClassroom
            chapter={activeProse}
            onBack={() => {
              setActiveProse(null);
              setFocusMode(false);
            }}
          />
        ) : activePoem ? (
          <PoetryClassroom
            poem={activePoem}
            onBack={() => {
              setActivePoem(null);
              setFocusMode(false);
            }}
          />
        ) : section === 'home' ? (
          <HomeView
            onNavigate={handleNavigate}
            onOpenProse={openProse}
            onOpenPoem={openPoem}
          />
        ) : section === 'syllabus' ? (
          <SyllabusExplorer
            onOpenProse={openProse}
            onOpenPoem={openPoem}
            onJumpGrammarWriting={(tab) => {
              setGwTab(tab);
              handleNavigate('grammar-writing');
            }}
          />
        ) : section === 'grammar-writing' ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-violet-600 dark:text-cyan-400">
                  Section B · 20 Marks Mastery
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-violet-950 dark:text-white mt-1">
                  Grammar &amp; Writing Skills Masterclass
                </h1>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-xl bg-violet-100/80 dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
                <button
                  type="button"
                  onClick={() => setGwTab('grammar')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg cursor-pointer ${
                    gwTab === 'grammar'
                      ? 'bg-white dark:bg-violet-700 text-violet-950 dark:text-white shadow-sm'
                      : 'text-violet-700 dark:text-violet-300'
                  }`}
                >
                  Grammar (10 Marks)
                </button>
                <button
                  type="button"
                  onClick={() => setGwTab('writing')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg cursor-pointer ${
                    gwTab === 'writing'
                      ? 'bg-white dark:bg-violet-700 text-violet-950 dark:text-white shadow-sm'
                      : 'text-violet-700 dark:text-violet-300'
                  }`}
                >
                  Writing Skills (10 Marks)
                </button>
              </div>
            </div>

            {gwTab === 'grammar' ? <GrammarMasterclass /> : <WritingMasterclass />}
          </div>
        ) : section === 'quiz-arena' ? (
          <QuizArena />
        ) : section === 'board-prep' ? (
          <BoardExamCenter />
        ) : section === 'answer-checker' ? (
          <SmartAnswerCheckerView />
        ) : (
          <ProgressDashboard onOpenBookmark={handleOpenBookmark} />
        )}
      </main>

      {!focusMode && (
        <footer className="no-print border-t border-violet-200/70 dark:border-violet-800/40 bg-white/60 dark:bg-[#151022]/60 mt-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-violet-800/75 dark:text-violet-200/70">
            <span className="font-display font-semibold text-sm text-violet-950 dark:text-white">
              ENGLISHVERSE
            </span>
            <span>
              CBSE Class 10 English Language &amp; Literature (Code 184) · Complete Rationalized Syllabus
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleNavigate('syllabus')}
                className="hover:underline cursor-pointer"
              >
                Syllabus
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('board-prep')}
                className="hover:underline cursor-pointer"
              >
                Board Prep
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('progress')}
                className="hover:underline cursor-pointer"
              >
                Progress
              </button>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StudyProvider>
      <EnglishVerseShell />
    </StudyProvider>
  );
}
