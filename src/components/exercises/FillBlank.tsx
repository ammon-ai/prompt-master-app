import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { FillBlankExercise } from '../../types';

interface FillBlankProps {
  exercise: FillBlankExercise;
  showFeedback: boolean;
  onAnswerChange: (answers: Record<string, string>) => void;
  answers: Record<string, string>;
}

export default function FillBlank({
  exercise,
  showFeedback,
  onAnswerChange,
  answers,
}: FillBlankProps) {
  const [localAnswers, setLocalAnswers] = useState<Record<string, string>>(answers);

  useEffect(() => {
    onAnswerChange(localAnswers);
  }, [localAnswers, onAnswerChange]);

  const handleChange = (blankId: string, value: string) => {
    setLocalAnswers((prev) => ({ ...prev, [blankId]: value }));
  };

  const isCorrect = (blankId: string) => {
    const blank = exercise.blanks.find((b) => b.id === blankId);
    const answer = localAnswers[blankId]?.toLowerCase().trim() || '';
    return blank?.correctAnswers.some(
      (correct) => correct.toLowerCase().trim() === answer
    );
  };

  // Parse template and render with input fields
  const parts = exercise.template.split('___');

  return (
    <div className="space-y-4">
      <div className="bg-ui-bg-secondary rounded-xl p-4">
        <p className="text-sm text-ui-text leading-relaxed">
          {parts.map((part, index) => (
            <span key={index}>
              {part}
              {index < exercise.blanks.length && (
                <span className="inline-block mx-1">
                  <input
                    type="text"
                    value={localAnswers[exercise.blanks[index].id] || ''}
                    onChange={(e) =>
                      handleChange(exercise.blanks[index].id, e.target.value)
                    }
                    disabled={showFeedback}
                    placeholder={`blank ${index + 1}`}
                    className={`inline-block w-32 px-2 py-1 text-sm border-2 rounded-lg focus:outline-none transition-colors ${
                      showFeedback
                        ? isCorrect(exercise.blanks[index].id)
                          ? 'border-feedback-correct bg-feedback-correct-bg'
                          : 'border-feedback-incorrect bg-feedback-incorrect-bg'
                        : 'border-brand-blue focus:border-brand-blue-dark bg-white'
                    }`}
                  />
                </span>
              )}
            </span>
          ))}
        </p>
      </div>

      {showFeedback && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          {exercise.blanks.map((blank, index) => (
            <div
              key={blank.id}
              className={`p-2 rounded-lg text-sm ${
                isCorrect(blank.id)
                  ? 'bg-feedback-correct-bg text-feedback-correct'
                  : 'bg-feedback-incorrect-bg text-feedback-incorrect'
              }`}
            >
              <span className="font-medium">Blank {index + 1}: </span>
              {isCorrect(blank.id) ? (
                'Correct!'
              ) : (
                <>
                  Accepted answers: {blank.correctAnswers.join(', ')}
                </>
              )}
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
