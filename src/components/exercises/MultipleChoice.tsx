import { motion } from 'framer-motion';
import type { MultipleChoiceExercise } from '../../types';

interface MultipleChoiceProps {
  exercise: MultipleChoiceExercise;
  selectedAnswer: string | null;
  showFeedback: boolean;
  onSelect: (answerId: string) => void;
}

export default function MultipleChoice({
  exercise,
  selectedAnswer,
  showFeedback,
  onSelect,
}: MultipleChoiceProps) {
  return (
    <div className="space-y-2.5">
      {exercise.options.map((option, index) => {
        const isSelected = selectedAnswer === option.id;
        const isCorrectOption = option.id === exercise.correctAnswer;

        let borderClass = 'border-ui-border';
        let bgClass = 'bg-white';

        if (showFeedback) {
          if (isCorrectOption) {
            borderClass = 'border-feedback-correct';
            bgClass = 'bg-feedback-correct-bg';
          } else if (isSelected && !isCorrectOption) {
            borderClass = 'border-feedback-incorrect';
            bgClass = 'bg-feedback-incorrect-bg';
          }
        } else if (isSelected) {
          borderClass = 'border-brand-blue';
          bgClass = 'bg-brand-blue/5';
        }

        return (
          <motion.button
            key={option.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileTap={{ scale: showFeedback ? 1 : 0.98 }}
            onClick={() => !showFeedback && onSelect(option.id)}
            disabled={showFeedback}
            className={`w-full p-3.5 rounded-xl border-2 text-left transition-all ${borderClass} ${bgClass}`}
          >
            <span className="text-sm font-medium text-ui-text">{option.text}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
