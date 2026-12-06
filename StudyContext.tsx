import React, { createContext, useContext, useEffect, useState } from 'react';
import { BookmarkItem, MockAttempt, PersonalNote, QuizAttempt, UserProgress } from '../types';

const STORAGE_KEY = 'englishverse_cbse10_progress_v1';
const THEME_KEY = 'englishverse_theme_v1';

const getTodayKey = () => new Date().toISOString().slice(0, 10);

const DEFAULT_PROGRESS: UserProgress = {
  completedChapters: [],
  quizAttempts: [],
  mockAttempts: [],
  bookmarks: [],
  notes: [],
  streakDays: 1,
  lastActiveDate: getTodayKey(),
  dailyChallengeSolvedDate: null,
  flashcardsMastered: []
};

interface StudyContextValue {
  progress: UserProgress;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  focusMode: boolean;
  setFocusMode: (v: boolean) => void;
  toggleChapterCompleted: (chapterId: string) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'date'>) => void;
  recordMockAttempt: (attempt: Omit<MockAttempt, 'completedAt'>) => void;
  toggleBookmark: (item: BookmarkItem) => void;
  isBookmarked: (id: string) => boolean;
  saveNote: (chapterTitle: string, content: string, existingId?: string) => void;
  deleteNote: (id: string) => void;
  markDailyChallengeSolved: () => void;
  toggleFlashcardMastered: (cardId: string) => void;
  resetAllProgress: () => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [focusMode, setFocusMode] = useState(false);

  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(raw) as UserProgress;
      const today = getTodayKey();
      let streak = parsed.streakDays || 1;
      if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
        const last = new Date(parsed.lastActiveDate);
        const now = new Date(today);
        const diffDays = Math.round((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) streak += 1;
        else if (diffDays > 1) streak = 1;
      }
      return {
        ...DEFAULT_PROGRESS,
        ...parsed,
        streakDays: streak,
        lastActiveDate: today
      };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const toggleChapterCompleted = (chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.completedChapters.includes(chapterId);
      return {
        ...prev,
        completedChapters: exists
          ? prev.completedChapters.filter((id) => id !== chapterId)
          : [...prev.completedChapters, chapterId]
      };
    });
  };

  const recordQuizAttempt = (attempt: Omit<QuizAttempt, 'id' | 'date'>) => {
    const entry: QuizAttempt = {
      ...attempt,
      id: `qa-${Date.now()}`,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
    };
    setProgress((prev) => ({
      ...prev,
      quizAttempts: [entry, ...prev.quizAttempts].slice(0, 40)
    }));
  };

  const recordMockAttempt = (attempt: Omit<MockAttempt, 'completedAt'>) => {
    const entry: MockAttempt = {
      ...attempt,
      completedAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
    };
    setProgress((prev) => ({
      ...prev,
      mockAttempts: [entry, ...prev.mockAttempts].slice(0, 20)
    }));
  };

  const toggleBookmark = (item: BookmarkItem) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.some((b) => b.id === item.id);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((b) => b.id !== item.id)
          : [item, ...prev.bookmarks]
      };
    });
  };

  const isBookmarked = (id: string) => progress.bookmarks.some((b) => b.id === id);

  const saveNote = (chapterTitle: string, content: string, existingId?: string) => {
    if (!content.trim()) return;
    const nowLabel = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
    setProgress((prev) => {
      if (existingId) {
        return {
          ...prev,
          notes: prev.notes.map((n) =>
            n.id === existingId ? { ...n, chapterTitle, content, updatedAt: nowLabel } : n
          )
        };
      }
      const newNote: PersonalNote = {
        id: `note-${Date.now()}`,
        chapterTitle,
        content,
        updatedAt: nowLabel
      };
      return { ...prev, notes: [newNote, ...prev.notes] };
    });
  };

  const deleteNote = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id)
    }));
  };

  const markDailyChallengeSolved = () => {
    setProgress((prev) => ({
      ...prev,
      dailyChallengeSolvedDate: getTodayKey()
    }));
  };

  const toggleFlashcardMastered = (cardId: string) => {
    setProgress((prev) => {
      const exists = prev.flashcardsMastered.includes(cardId);
      return {
        ...prev,
        flashcardsMastered: exists
          ? prev.flashcardsMastered.filter((id) => id !== cardId)
          : [...prev.flashcardsMastered, cardId]
      };
    });
  };

  const resetAllProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <StudyContext.Provider
      value={{
        progress,
        theme,
        toggleTheme,
        focusMode,
        setFocusMode,
        toggleChapterCompleted,
        recordQuizAttempt,
        recordMockAttempt,
        toggleBookmark,
        isBookmarked,
        saveNote,
        deleteNote,
        markDailyChallengeSolved,
        toggleFlashcardMastered,
        resetAllProgress
      }}
    >
      {children}
    </StudyContext.Provider>
  );
};

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used inside StudyProvider');
  return ctx;
}
