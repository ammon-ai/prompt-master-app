import { motion } from 'framer-motion';
import { AlertCircle } from '../Icons';
import type { CritiqueExercise } from '../../types';

interface CritiqueProps {
  exercise: CritiqueExercise;
  selectedIssues: string[];
  showFeedback: boolean;
  onToggleIssue: (issueId: string) => void;
}

export default function Critique({
  exercise,
  selectedIssues,
  showFeedback,
  onToggleIssue,
}: CritiqueProps) {
  return (
    <div className="space-y-4">
      {/* Prompt to Review */}
      <div className="bg-brand-orange/10 rounded-xl p-4 border-2 border-brand-orange/20">
        <div className="flex items-center gap-2 mb-2">
          <AlertCircle className="w-4 h-4 text-brand-orange" />
          <span className="text-xs font-medium text-brand-orange">
            Prompt to Critique
          </span>
        </div>
        <p className="text-sm text-ui-text italic">"{exercise.promptToReview}"</p>
      </div>

      {/* Issues Selection */}
      <div>
        <p className="text-sm font-medium text-ui-text mb-3">
          Select all issues you notice:
        </p>
        <div className="space-y-2">
          {exercise.issues.map((issue, index) => {
            const isSelected = selectedIssues.includes(issue.id);
            const isCorrectIssue = exercise.correctIssues.includes(issue.id);

            let borderClass = 'border-ui-border';
            let bgClass = 'bg-white';

            if (showFeedback) {
              if (isCorrectIssue && isSelected) {
                // Correctly identified
                borderClass = 'border-feedback-correct';
                bgClass = 'bg-feedback-correct-bg';
              } else if (isCorrectIssue && !isSelected) {
                // Missed this issue
                borderClass = 'border-brand-orange';
                bgClass = 'bg-brand-orange/10';
              } else if (!isCorrectIssue && isSelected) {
                // False positive
                borderClass = 'border-feedback-incorrect';
                bgClass = 'bg-feedback-incorrect-bg';
              }
            } else if (isSelected) {
              borderClass = 'border-brand-blue';
              bgClass = 'bg-brand-blue/5';
            }

            return (
              <motion.button
                key={issue.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileTap={{ scale: showFeedback ? 1 : 0.98 }}
                onClick={() => !showFeedback && onToggleIssue(issue.id)}
                disabled={showFeedback}
                className={`w-full p-3 rounded-xl border-2 text-left transition-all flex items-center gap-3 ${borderClass} ${bgClass}`}
              >
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                    isSelected
                      ? 'bg-brand-blue border-brand-blue'
                      : 'border-ui-border'
                  }`}
                >
                  {isSelected && (
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-ui-text">{issue.text}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Feedback Summary */}
      {showFeedback && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <div className="bg-ui-bg-secondary rounded-xl p-3">
            <p className="text-sm text-ui-text">
              <span className="font-medium">
                You identified{' '}
                {
                  selectedIssues.filter((id) =>
                    exercise.correctIssues.includes(id)
                  ).length
                }{' '}
                of {exercise.correctIssues.length} issues correctly.
              </span>
            </p>
            {selectedIssues.some(
              (id) => !exercise.correctIssues.includes(id)
            ) && (
              <p className="text-xs text-ui-text-secondary mt-1">
                Some selections weren't actual issues with this prompt.
              </p>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
