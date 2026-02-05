import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Flame } from '../components/Icons';
import Confetti from '../components/ui/Confetti';
import Button from '../components/ui/Button';
import { getLessonCompleteFeedback } from '../utils/feedback';

export default function CelebrationScreen() {
  const { currentLesson, currentStreak, sessionAnswers, resetSession } = useAppStore();
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (!currentLesson) return null;

  const correct = sessionAnswers.filter((a) => a.isCorrect).length;
  const total = currentLesson.exercises.length;
  const percentage = Math.round((correct / total) * 100);
  const xpEarned = currentLesson.xp_reward + (percentage === 100 ? 5 : 0);

  const { title, message } = getLessonCompleteFeedback(percentage);

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-purple/10 to-brand-blue/10 flex flex-col items-center justify-center p-6 safe-area-top safe-area-bottom">
      {showConfetti && <Confetti count={60} />}

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="text-center w-full max-w-sm"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="text-6xl mb-4"
        >
          {percentage === 100 ? '🌟' : percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '📚'}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-ui-text mb-1"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-ui-text-secondary mb-2"
        >
          {currentLesson.title}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-sm text-ui-text-secondary mb-6"
        >
          {message}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-5 shadow-lg mb-6"
        >
          <div className="grid grid-cols-3 gap-4 mb-5">
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-green">
                {correct}/{total}
              </div>
              <div className="text-xs text-ui-text-secondary">Correct</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-purple">
                +{xpEarned}
              </div>
              <div className="text-xs text-ui-text-secondary">XP Earned</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-orange">
                {percentage}%
              </div>
              <div className="text-xs text-ui-text-secondary">Accuracy</div>
            </div>
          </div>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: 'spring' }}
            className="flex items-center justify-center gap-2 text-brand-orange"
          >
            <Flame className="w-5 h-5" />
            <span className="font-bold text-sm">{currentStreak} day streak!</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <Button onClick={resetSession} fullWidth>
            Continue Learning
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
