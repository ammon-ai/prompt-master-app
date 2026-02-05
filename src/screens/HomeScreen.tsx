import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAppStore, useDailyGoalProgress } from '../store/useAppStore';
import { curriculum } from '../data/curriculum';
import Header from '../components/layout/Header';
import StreakCard from '../components/ui/StreakCard';
import DailyGoalCard from '../components/ui/DailyGoalCard';
import { Play, ChevronRight, Check, Lock, Zap } from '../components/Icons';

export default function HomeScreen() {
  const {
    currentStreak,
    freezeTokens,
    completedLessons,
    startLesson,
  } = useAppStore();

  const dailyGoalProgress = useDailyGoalProgress();

  const nextLesson = useMemo(() => {
    for (const unit of curriculum.units) {
      for (const lesson of unit.lessons) {
        if (!completedLessons[lesson.id]) {
          return { lesson, unit };
        }
      }
    }
    return null;
  }, [completedLessons]);

  const totalLessons = curriculum.units.reduce(
    (sum, unit) => sum + unit.lessons.length,
    0
  );
  const completedCount = Object.keys(completedLessons).length;

  return (
    <div className="min-h-screen bg-ui-bg-secondary safe-area-top pb-20">
      <Header />

      <main className="max-w-lg mx-auto px-4 py-5 space-y-5">
        {/* Streak Card */}
        <StreakCard streak={currentStreak} freezeTokens={freezeTokens} />

        {/* Daily Goal */}
        <DailyGoalCard {...dailyGoalProgress} />

        {/* Start Learning CTA */}
        {nextLesson && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => startLesson(nextLesson.lesson)}
            className="w-full bg-gradient-to-r from-brand-green to-brand-green-dark text-white rounded-2xl p-4 shadow-lg shadow-brand-green/25"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2.5 rounded-xl">
                  <Play className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-xs text-white/80 font-medium">
                    Continue Learning
                  </span>
                  <h3 className="text-base font-bold">{nextLesson.lesson.title}</h3>
                  <p className="text-xs text-white/80 mt-0.5">
                    {nextLesson.lesson.estimated_minutes} min ·{' '}
                    {nextLesson.lesson.exercises.length} exercises
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5" />
            </div>
          </motion.button>
        )}

        {!nextLesson && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-brand-purple to-brand-blue text-white rounded-2xl p-6 text-center"
          >
            <span className="text-4xl">🎉</span>
            <h3 className="text-lg font-bold mt-2">All Lessons Complete!</h3>
            <p className="text-sm text-white/80 mt-1">
              You've mastered all available lessons. Check back soon for more!
            </p>
          </motion.div>
        )}

        {/* Progress */}
        <section className="bg-white rounded-2xl p-4 border border-ui-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-ui-text">
              Course Progress
            </span>
            <span className="text-xs text-ui-text-secondary">
              {completedCount}/{totalLessons} lessons
            </span>
          </div>
          <div className="h-2 bg-ui-bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(completedCount / totalLessons) * 100}%` }}
              className="h-full bg-gradient-to-r from-brand-green to-brand-green-dark rounded-full"
            />
          </div>
        </section>

        {/* Units & Lessons */}
        {curriculum.units.map((unit, unitIndex) => {
          const unitLessons = unit.lessons;
          const unitCompleted = unitLessons.filter(
            (l) => completedLessons[l.id]
          ).length;

          return (
            <section key={unit.id}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold text-ui-text">
                  {unit.title}
                </h2>
                <span className="text-xs text-ui-text-secondary">
                  {unitCompleted}/{unitLessons.length}
                </span>
              </div>
              <div className="bg-white rounded-2xl border border-ui-border overflow-hidden divide-y divide-ui-border">
                {unitLessons.map((lesson, lessonIndex) => {
                  const isCompleted = !!completedLessons[lesson.id];

                  // Check if lesson should be locked
                  let isLocked = false;
                  if (lessonIndex > 0) {
                    const prevLesson = unitLessons[lessonIndex - 1];
                    isLocked = !completedLessons[prevLesson.id];
                  } else if (unitIndex > 0) {
                    // First lesson of a unit requires previous unit's last lesson
                    const prevUnit = curriculum.units[unitIndex - 1];
                    const lastLessonOfPrevUnit = prevUnit.lessons[prevUnit.lessons.length - 1];
                    isLocked = !completedLessons[lastLessonOfPrevUnit.id];
                  }

                  return (
                    <motion.button
                      key={lesson.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: lessonIndex * 0.05 }}
                      onClick={() => !isLocked && startLesson(lesson)}
                      disabled={isLocked}
                      className={`w-full p-3 flex items-center gap-3 transition-colors ${
                        isLocked ? 'opacity-50' : 'active:bg-ui-bg-secondary'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isCompleted
                            ? 'bg-brand-green'
                            : isLocked
                            ? 'bg-ui-bg-secondary'
                            : 'bg-brand-purple'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="w-4 h-4 text-white" />
                        ) : isLocked ? (
                          <Lock className="w-3 h-3 text-ui-text-secondary" />
                        ) : (
                          <span className="text-xs font-bold text-white">
                            {lessonIndex + 1}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 text-left">
                        <h4 className="text-sm font-medium text-ui-text">
                          {lesson.title}
                        </h4>
                        <p className="text-xs text-ui-text-secondary">
                          {lesson.estimated_minutes} min
                        </p>
                      </div>
                      {!isCompleted && !isLocked && (
                        <div className="flex items-center gap-1 bg-brand-yellow/10 px-2 py-0.5 rounded-full">
                          <Zap className="w-3 h-3 text-brand-yellow" />
                          <span className="text-xs font-bold text-brand-yellow">
                            +{lesson.xp_reward}
                          </span>
                        </div>
                      )}
                      {isCompleted && (
                        <span className="text-xs text-brand-green font-medium">
                          ✓
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
