import { motion } from 'framer-motion';
import { useAppStore, useDailyGoalProgress, useEarnedBadges } from '../store/useAppStore';
import Header from '../components/layout/Header';
import BadgeDisplay from '../components/ui/BadgeDisplay';
import { Flame, Trophy, Zap, Target } from '../components/Icons';
import type { DailyGoalLevel } from '../types';

const DAILY_GOALS: { level: DailyGoalLevel; xp: number; label: string }[] = [
  { level: 'casual', xp: 5, label: 'Casual' },
  { level: 'regular', xp: 15, label: 'Regular' },
  { level: 'serious', xp: 30, label: 'Serious' },
  { level: 'intense', xp: 50, label: 'Intense' },
];

export default function ProfileScreen() {
  const {
    currentStreak,
    longestStreak,
    totalXp,
    currentLevel,
    dailyGoal,
    badges,
    completedLessons,
    setDailyGoal,
  } = useAppStore();

  const dailyGoalProgress = useDailyGoalProgress();
  const earnedBadges = useEarnedBadges();

  const lessonsCompleted = Object.keys(completedLessons).length;

  return (
    <div className="min-h-screen bg-ui-bg-secondary safe-area-top pb-20">
      <Header />

      <main className="max-w-lg mx-auto px-4 py-5 space-y-5">
        {/* Stats Overview */}
        <section className="bg-white rounded-2xl p-5 border border-ui-border">
          <h2 className="text-lg font-bold text-ui-text mb-4">Your Progress</h2>

          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-brand-orange/10 rounded-xl p-4 text-center"
            >
              <Flame className="w-6 h-6 text-brand-orange mx-auto mb-2" />
              <p className="text-2xl font-bold text-brand-orange">{currentStreak}</p>
              <p className="text-xs text-ui-text-secondary">Day Streak</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-brand-yellow/10 rounded-xl p-4 text-center"
            >
              <Trophy className="w-6 h-6 text-brand-yellow mx-auto mb-2" />
              <p className="text-2xl font-bold text-brand-yellow">{totalXp}</p>
              <p className="text-xs text-ui-text-secondary">Total XP</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-brand-purple/10 rounded-xl p-4 text-center"
            >
              <Zap className="w-6 h-6 text-brand-purple mx-auto mb-2" />
              <p className="text-2xl font-bold text-brand-purple">Lv.{currentLevel}</p>
              <p className="text-xs text-ui-text-secondary">Current Level</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-brand-green/10 rounded-xl p-4 text-center"
            >
              <Target className="w-6 h-6 text-brand-green mx-auto mb-2" />
              <p className="text-2xl font-bold text-brand-green">{lessonsCompleted}</p>
              <p className="text-xs text-ui-text-secondary">Lessons Done</p>
            </motion.div>
          </div>

          <div className="mt-4 pt-4 border-t border-ui-border">
            <div className="flex justify-between text-sm">
              <span className="text-ui-text-secondary">Longest Streak</span>
              <span className="font-medium text-ui-text">{longestStreak} days</span>
            </div>
          </div>
        </section>

        {/* Daily Goal Setting */}
        <section className="bg-white rounded-2xl p-5 border border-ui-border">
          <h2 className="text-lg font-bold text-ui-text mb-2">Daily Goal</h2>
          <p className="text-sm text-ui-text-secondary mb-4">
            Today: {dailyGoalProgress.current}/{dailyGoalProgress.target} XP
            {dailyGoalProgress.completed && ' ✓'}
          </p>

          <div className="grid grid-cols-2 gap-2">
            {DAILY_GOALS.map(({ level, xp, label }) => (
              <button
                key={level}
                onClick={() => setDailyGoal(level)}
                className={`p-3 rounded-xl border-2 transition-all ${
                  dailyGoal === level
                    ? 'border-brand-green bg-brand-green/5'
                    : 'border-ui-border'
                }`}
              >
                <p className="font-medium text-ui-text">{label}</p>
                <p className="text-xs text-ui-text-secondary">{xp} XP/day</p>
              </button>
            ))}
          </div>
        </section>

        {/* Badges */}
        <section className="bg-white rounded-2xl p-5 border border-ui-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-ui-text">Badges</h2>
            <span className="text-xs text-ui-text-secondary">
              {earnedBadges.length}/{badges.length} earned
            </span>
          </div>

          <BadgeDisplay badges={badges} showAll />
        </section>
      </main>
    </div>
  );
}
