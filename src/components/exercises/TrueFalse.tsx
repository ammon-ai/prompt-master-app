import { motion } from 'framer-motion';
import type { TrueFalseExercise } from '../../types';

interface TrueFalseProps {
  exercise: TrueFalseExercise;
  selectedAnswer: boolean | null;
  showFeedback: boolean;
  onSelect: (answer: boolean) => void;
}

export default function TrueFalse({
  exercise,
  selectedAnswer,
  showFeedback,
  onSelect,
}: TrueFalseProps) {
  const options: { value: boolean; label: string }[] = [
    { value: true, label: 'True' },
    { value: false, label: 'False' },
  ];

  return (
    <div className="flex gap-3">
      {options.map(({ value, label }, index) => {
        const isSelected = selectedAnswer === value;
        const isCorrectOption = value === exercise.correctAnswer;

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
            key={String(value)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileTap={{ scale: showFeedback ? 1 : 0.98 }}
            onClick={() => !showFeedback && onSelect(value)}
            disabled={showFeedback}
            className={`flex-1 p-5 rounded-xl border-2 transition-all ${borderClass} ${bgClass}`}
          >
            <span className="text-base font-bold text-ui-text">{label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
