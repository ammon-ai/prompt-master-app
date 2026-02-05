import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Lesson, Badge, DailyGoalLevel, LessonResult, SpacedRepetitionData } from '../types';

interface AppState {
  // Streak
  currentStreak: number;
  longestStreak: number;
  freezeTokens: number;
  lastActivityDate: string | null;

  // XP & Level
  totalXp: number;
  currentLevel: number;
  todayXp: number;

  // Progress
  completedLessons: Record<string, LessonResult>;

  // Spaced Repetition
  spacedRepetitionData: Record<string, SpacedRepetitionData>;

  // Badges
  badges: Badge[];

  // Settings
  dailyGoal: DailyGoalLevel;

  // Current Session
  currentScreen: 'home' | 'lesson' | 'celebration' | 'profile' | 'settings';
  currentLesson: Lesson | null;
  currentExerciseIndex: number;
  sessionAnswers: { exerciseId: string; isCorrect: boolean }[];

  // Actions
  setScreen: (screen: AppState['currentScreen']) => void;
  startLesson: (lesson: Lesson) => void;
  recordAnswer: (exerciseId: string, isCorrect: boolean) => void;
  completeLesson: (xpEarned: number, correct: number, total: number) => void;
  nextExercise: () => boolean;
  updateStreak: () => void;
  useFreeze: () => boolean;
  setDailyGoal: (goal: DailyGoalLevel) => void;
  earnBadge: (badgeId: string) => void;
  updateSpacedRepetition: (exerciseId: string, quality: number) => void;
  resetSession: () => void;
}

const DAILY_GOALS: Record<DailyGoalLevel, number> = {
  casual: 5,
  regular: 15,
  serious: 30,
  intense: 50,
};

const DEFAULT_BADGES: Badge[] = [
  { id: 'first-lesson', name: 'First Steps', icon: '🎯', requirement: 'Complete first lesson' },
  { id: 'streak-7', name: 'Week Warrior', icon: '🔥', requirement: '7-day streak' },
  { id: 'streak-30', name: 'Monthly Master', icon: '⚡', requirement: '30-day streak' },
  { id: 'perfect-lesson', name: 'Perfectionist', icon: '💯', requirement: '100% on any lesson' },
  { id: 'unit-complete', name: 'Unit Champion', icon: '🏆', requirement: 'Complete a full unit' },
  { id: 'xp-100', name: 'Century Club', icon: '💎', requirement: 'Earn 100 XP' },
  { id: 'xp-500', name: 'XP Master', icon: '👑', requirement: 'Earn 500 XP' },
];

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentStreak: 0,
      longestStreak: 0,
      freezeTokens: 2,
      lastActivityDate: null,
      totalXp: 0,
      currentLevel: 1,
      todayXp: 0,
      completedLessons: {},
      spacedRepetitionData: {},
      badges: DEFAULT_BADGES,
      dailyGoal: 'regular',
      currentScreen: 'home',
      currentLesson: null,
      currentExerciseIndex: 0,
      sessionAnswers: [],

      // Actions
      setScreen: (screen) => set({ currentScreen: screen }),

      startLesson: (lesson) => set({
        currentScreen: 'lesson',
        currentLesson: lesson,
        currentExerciseIndex: 0,
        sessionAnswers: [],
      }),

      recordAnswer: (exerciseId, isCorrect) => set((state) => ({
        sessionAnswers: [...state.sessionAnswers, { exerciseId, isCorrect }],
      })),

      nextExercise: () => {
        const state = get();
        if (!state.currentLesson) return false;

        const nextIndex = state.currentExerciseIndex + 1;
        if (nextIndex >= state.currentLesson.exercises.length) {
          return false; // No more exercises
        }

        set({ currentExerciseIndex: nextIndex });
        return true;
      },

      completeLesson: (xpEarned, correct, total) => {
        const state = get();
        if (!state.currentLesson) return;

        const today = new Date().toDateString();
        const percentage = Math.round((correct / total) * 100);

        // Update streak
        let newStreak = state.currentStreak;
        if (state.lastActivityDate !== today) {
          const lastDate = state.lastActivityDate ? new Date(state.lastActivityDate) : null;
          const todayDate = new Date(today);

          if (lastDate) {
            const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
            if (diffDays === 1) {
              newStreak = state.currentStreak + 1;
            } else if (diffDays > 1) {
              newStreak = 1; // Reset streak
            }
          } else {
            newStreak = 1;
          }
        }

        const newTotalXp = state.totalXp + xpEarned;
        const newLevel = Math.floor(newTotalXp / 100) + 1;
        const newTodayXp = state.lastActivityDate === today
          ? state.todayXp + xpEarned
          : xpEarned;

        const lessonResult: LessonResult = {
          lessonId: state.currentLesson.id,
          correct,
          total,
          xpEarned,
          percentage,
          completedAt: new Date().toISOString(),
        };

        set({
          currentScreen: 'celebration',
          totalXp: newTotalXp,
          currentLevel: newLevel,
          currentStreak: newStreak,
          longestStreak: Math.max(state.longestStreak, newStreak),
          lastActivityDate: today,
          todayXp: newTodayXp,
          completedLessons: {
            ...state.completedLessons,
            [state.currentLesson.id]: lessonResult,
          },
        });

        // Check for badges
        const earnBadge = get().earnBadge;

        if (Object.keys(get().completedLessons).length === 1) {
          earnBadge('first-lesson');
        }
        if (percentage === 100) {
          earnBadge('perfect-lesson');
        }
        if (newStreak >= 7) {
          earnBadge('streak-7');
        }
        if (newStreak >= 30) {
          earnBadge('streak-30');
        }
        if (newTotalXp >= 100) {
          earnBadge('xp-100');
        }
        if (newTotalXp >= 500) {
          earnBadge('xp-500');
        }
      },

      updateStreak: () => {
        const state = get();
        const today = new Date().toDateString();
        const lastActivity = state.lastActivityDate;

        if (lastActivity && lastActivity !== today) {
          const lastDate = new Date(lastActivity);
          const todayDate = new Date(today);
          const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));

          if (diffDays > 1) {
            // Check if we can use a freeze
            if (state.freezeTokens > 0 && diffDays === 2) {
              set({ freezeTokens: state.freezeTokens - 1 });
            } else {
              set({ currentStreak: 0, todayXp: 0 });
            }
          }
        }

        // Reset today's XP if it's a new day
        if (lastActivity !== today) {
          set({ todayXp: 0 });
        }
      },

      useFreeze: () => {
        const state = get();
        if (state.freezeTokens > 0) {
          set({ freezeTokens: state.freezeTokens - 1 });
          return true;
        }
        return false;
      },

      setDailyGoal: (goal) => set({ dailyGoal: goal }),

      earnBadge: (badgeId) => set((state) => ({
        badges: state.badges.map((badge) =>
          badge.id === badgeId && !badge.earned
            ? { ...badge, earned: true, earnedAt: new Date().toISOString() }
            : badge
        ),
      })),

      updateSpacedRepetition: (exerciseId, quality) => {
        const state = get();
        const existing = state.spacedRepetitionData[exerciseId];

        // SM-2 Algorithm
        let interval: number;
        let easeFactor: number;
        let repetitions: number;

        if (!existing) {
          easeFactor = 2.5;
          repetitions = quality >= 3 ? 1 : 0;
          interval = quality >= 3 ? 1 : 0;
        } else {
          easeFactor = Math.max(1.3, existing.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));

          if (quality < 3) {
            repetitions = 0;
            interval = 1;
          } else {
            repetitions = existing.repetitions + 1;
            if (repetitions === 1) {
              interval = 1;
            } else if (repetitions === 2) {
              interval = 6;
            } else {
              interval = Math.round(existing.interval * easeFactor);
            }
          }
        }

        const nextReviewDate = new Date();
        nextReviewDate.setDate(nextReviewDate.getDate() + interval);

        set({
          spacedRepetitionData: {
            ...state.spacedRepetitionData,
            [exerciseId]: {
              exerciseId,
              interval,
              easeFactor,
              repetitions,
              nextReviewDate: nextReviewDate.toISOString(),
              lastReviewDate: new Date().toISOString(),
            },
          },
        });
      },

      resetSession: () => set({
        currentScreen: 'home',
        currentLesson: null,
        currentExerciseIndex: 0,
        sessionAnswers: [],
      }),
    }),
    {
      name: 'prompt-master-storage',
      partialize: (state) => ({
        currentStreak: state.currentStreak,
        longestStreak: state.longestStreak,
        freezeTokens: state.freezeTokens,
        lastActivityDate: state.lastActivityDate,
        totalXp: state.totalXp,
        currentLevel: state.currentLevel,
        todayXp: state.todayXp,
        completedLessons: state.completedLessons,
        spacedRepetitionData: state.spacedRepetitionData,
        badges: state.badges,
        dailyGoal: state.dailyGoal,
      }),
    }
  )
);

// Selector hooks
export const useDailyGoalProgress = () => {
  const { todayXp, dailyGoal } = useAppStore();
  const target = DAILY_GOALS[dailyGoal];
  return {
    current: todayXp,
    target,
    percentage: Math.min(100, Math.round((todayXp / target) * 100)),
    completed: todayXp >= target,
  };
};

export const useEarnedBadges = () => {
  const { badges } = useAppStore();
  return badges.filter((b) => b.earned);
};

export const useNextLesson = (curriculum: { units: { lessons: { id: string }[] }[] }) => {
  const { completedLessons } = useAppStore();

  for (const unit of curriculum.units) {
    for (const lesson of unit.lessons) {
      if (!completedLessons[lesson.id]) {
        return lesson;
      }
    }
  }
  return null;
};
