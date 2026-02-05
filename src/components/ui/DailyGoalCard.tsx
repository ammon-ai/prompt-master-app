import { motion } from 'framer-motion';
import { Target, Check } from '../Icons';
import ProgressBar from './ProgressBar';

interface DailyGoalCardProps {
  current: number;
  target: number;
  percentage: number;
  completed: boolean;
}

export default function DailyGoalCard({
  current,
  target,
  percentage,
  completed,
}: DailyGoalCardProps) {
  return (
    <section className="bg-white rounded-2xl p-4 border border-ui-border">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className={`p-2 rounded-full ${
              completed ? 'bg-brand-green/10' : 'bg-brand-purple/10'
            }`}
          >
            {completed ? (
              <Check className="w-4 h-4 text-brand-green" />
            ) : (
              <Target className="w-4 h-4 text-brand-purple" />
            )}
          </div>
          <span className="text-sm font-semibold text-ui-text">Daily Goal</span>
        </div>
        <span className="text-xs text-ui-text-secondary">
          {current}/{target} XP
        </span>
      </div>

      <ProgressBar
        value={percentage}
        variant={completed ? 'success' : 'warning'}
        size="md"
      />

      {completed && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-brand-green font-medium mt-2 text-center"
        >
          Goal reached! Great job! 🎉
        </motion.p>
      )}
    </section>
  );
}
