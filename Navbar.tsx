import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppSection =
  | 'home'
  | 'syllabus'
  | 'grammar-writing'
  | 'quiz-arena'
  | 'board-prep'
  | 'answer-checker'
  | 'progress';

interface NavbarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  focusMode: boolean;
  onExitFocus: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  focusMode,
  onExitFocus
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (focusMode) {
    return (
      <header className="no-print sticky top-0 z-40 border-b border-violet-200/60 dark:border-violet-800/40 bg-white/85 dark:bg-[#151022]/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <span className="font-display text-lg font-semibold tracking-tight text-violet-950 dark:text-violet-100 whitespace-nowrap">
            ENGLISHVERSE Focus Reader
          </span>
          <button
            type="button"
            onClick={onExitFocus}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-violet-700 text-white hover:bg-violet-600 transition-colors whitespace-nowrap shrink-0"
          >
            Exit Focus Mode
          </button>
        </div>
      </header>
    );
  }

  const navLinks: { id: AppSection; label: string }[] = [
    { id: 'syllabus', label: 'Syllabus' },
    { id: 'grammar-writing', label: 'Grammar & Writing' },
    { id: 'quiz-arena', label: 'Quiz Arena' },
    { id: 'answer-checker', label: 'Answer Checker' },
    { id: 'progress', label: 'Progress' }
  ];

  const handleNav = (id: AppSection) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-violet-200/70 dark:border-violet-800/40 bg-white/85 dark:bg-[#151022]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-xl font-bold tracking-tight ev-text-gradient whitespace-nowrap shrink-0 cursor-pointer"
        >
          ENGLISHVERSE
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-violet-900/75 dark:text-violet-200/80">
          {navLinks.map((link) => {
            const active = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-violet-700 dark:text-cyan-300 font-semibold'
                    : 'hover:text-violet-700 dark:hover:text-cyan-300'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('board-prep')}
            className={`hidden sm:inline-flex px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeSection === 'board-prep'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'ev-gradient-accent text-white hover:opacity-95 shadow-sm'
            }`}
          >
            Board Prep
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-violet-200 dark:border-violet-800 text-violet-900 dark:text-violet-100"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-violet-200/70 dark:border-violet-800/40 bg-white dark:bg-[#151022] px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              activeSection === 'home'
                ? 'bg-violet-50 dark:bg-violet-900/40 text-violet-700 dark:text-cyan-300'
                : 'text-violet-900 dark:text-violet-100'
            }`}
          >
            Home Overview
          </button>
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNav(link.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeSection === link.id
                  ? 'bg-violet-50 dark:bg-violet-900/40 text-violet-700 dark:text-cyan-300'
                  : 'text-violet-900 dark:text-violet-100'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav('board-prep')}
            className="w-full mt-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white ev-gradient-accent text-center"
          >
            Board Prep Centre
          </button>
        </div>
      )}
    </header>
  );
};
