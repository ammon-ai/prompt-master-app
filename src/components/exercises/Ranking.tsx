import { motion } from 'framer-motion';
import { ArrowUp, ArrowDown } from '../Icons';
import type { RankingExercise } from '../../types';

interface RankingProps {
  exercise: RankingExercise;
  currentOrder: string[];
  showFeedback: boolean;
  onMove: (index: number, direction: 'up' | 'down') => void;
}

export default function Ranking({
  exercise,
  currentOrder,
  showFeedback,
  onMove,
}: RankingProps) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-ui-text-secondary mb-3">
        Tap arrows to reorder:
      </p>
      {currentOrder.map((itemId, index) => {
        const item = exercise.items.find((i) => i.id === itemId);
        if (!item) return null;

        const correctIndex = exercise.correctOrder.indexOf(itemId);
        const isCorrectPosition = index === correctIndex;

        let bgClass = 'bg-white';
        let borderClass = 'border-ui-border';

        if (showFeedback) {
          if (isCorrectPosition) {
            bgClass = 'bg-feedback-correct-bg';
            borderClass = 'border-feedback-correct';
          } else {
            bgClass = 'bg-feedback-incorrect-bg';
            borderClass = 'border-feedback-incorrect';
          }
        }

        return (
          <motion.div
            key={itemId}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`flex items-center gap-2 p-3 rounded-xl border-2 ${borderClass} ${bgClass}`}
          >
            <span className="w-6 h-6 rounded-full bg-brand-purple/10 text-brand-purple text-xs font-bold flex items-center justify-center flex-shrink-0">
              {index + 1}
            </span>
            <span className="flex-1 text-sm text-ui-text">{item.text}</span>
            {!showFeedback && (
              <div className="flex flex-col gap-0.5">
                <button
                  onClick={() => onMove(index, 'up')}
                  disabled={index === 0}
                  className={`p-1 rounded ${
                    index === 0
                      ? 'text-ui-border'
                      : 'text-ui-text-secondary active:text-ui-text'
                  }`}
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onMove(index, 'down')}
                  disabled={index === currentOrder.length - 1}
                  className={`p-1 rounded ${
                    index === currentOrder.length - 1
                      ? 'text-ui-border'
                      : 'text-ui-text-secondary active:text-ui-text'
                  }`}
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
