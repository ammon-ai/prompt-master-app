import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, AlertCircle } from '../Icons';
import type { RewriteExercise } from '../../types';

interface RewriteProps {
  exercise: RewriteExercise;
  showFeedback: boolean;
  onAnswerChange: (answer: string) => void;
  answer: string;
}

export default function Rewrite({
  exercise,
  showFeedback,
  onAnswerChange,
  answer,
}: RewriteProps) {
  const [showHints, setShowHints] = useState(false);
  const [localAnswer, setLocalAnswer] = useState(answer);

  useEffect(() => {
    onAnswerChange(localAnswer);
  }, [localAnswer, onAnswerChange]);

  // Simple evaluation: check if the rewrite addresses the evaluation criteria
  const evaluateRewrite = () => {
    const lowerAnswer = localAnswer.toLowerCase();
    const scores = exercise.evaluationCriteria.map((criterion) => {
      // Simple heuristic checks
      switch (criterion) {
        case 'specificity':
          return lowerAnswer.length > exercise.originalPrompt.length * 1.5;
        case 'context':
          return /for|about|regarding|when|where/i.test(localAnswer);
        case 'actionable':
          return /create|write|build|design|develop|analyze|explain/i.test(localAnswer);
        default:
          return localAnswer.length > 20;
      }
    });
    return {
      passed: scores.filter(Boolean).length >= scores.length / 2,
      score: scores.filter(Boolean).length,
      total: scores.length,
    };
  };

  const evaluation = showFeedback ? evaluateRewrite() : null;

  return (
    <div className="space-y-4">
      {/* Original Prompt */}
      <div className="bg-brand-red/10 rounded-xl p-4 border-2 border-brand-red/20">
        <div className="flex items-center gap-2 mb-2">
          <AlertCircle className="w-4 h-4 text-brand-red" />
          <span className="text-xs font-medium text-brand-red">
            Original (Vague) Prompt
          </span>
        </div>
        <p className="text-sm text-ui-text italic">"{exercise.originalPrompt}"</p>
      </div>

      {/* Your Rewrite */}
      <div>
        <label className="block text-sm font-medium text-ui-text mb-2">
          Your Improved Prompt:
        </label>
        <textarea
          value={localAnswer}
          onChange={(e) => setLocalAnswer(e.target.value)}
          disabled={showFeedback}
          placeholder="Write a more specific, clear prompt..."
          rows={4}
          className={`w-full p-3 text-sm border-2 rounded-xl resize-none focus:outline-none transition-colors ${
            showFeedback
              ? evaluation?.passed
                ? 'border-feedback-correct bg-feedback-correct-bg'
                : 'border-feedback-incorrect bg-feedback-incorrect-bg'
              : 'border-ui-border focus:border-brand-blue'
          }`}
        />
      </div>

      {/* Hints */}
      {!showFeedback && (
        <button
          onClick={() => setShowHints(!showHints)}
          className="flex items-center gap-2 text-brand-blue text-sm font-medium"
        >
          <Lightbulb className="w-4 h-4" />
          {showHints ? 'Hide tips' : 'Show tips'}
        </button>
      )}

      {showHints && !showFeedback && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-brand-blue/10 rounded-xl p-4"
        >
          <p className="text-xs font-medium text-brand-blue mb-2">
            Tips for a better prompt:
          </p>
          <ul className="space-y-1">
            {exercise.hints.map((hint, index) => (
              <li key={index} className="text-sm text-ui-text flex items-start gap-2">
                <span className="text-brand-blue">•</span>
                {hint}
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Feedback */}
      {showFeedback && evaluation && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div
            className={`p-4 rounded-xl ${
              evaluation.passed
                ? 'bg-feedback-correct-bg'
                : 'bg-feedback-incorrect-bg'
            }`}
          >
            <p
              className={`font-bold mb-2 ${
                evaluation.passed ? 'text-feedback-correct' : 'text-feedback-incorrect'
              }`}
            >
              {evaluation.passed ? 'Good improvement!' : 'Needs more work'}
            </p>
            <p className="text-sm text-ui-text">
              Your rewrite met {evaluation.score} of {evaluation.total} criteria.
            </p>
          </div>

          <div className="bg-brand-green/10 rounded-xl p-4 border-2 border-brand-green/20">
            <p className="text-xs font-medium text-brand-green mb-2">
              Example of a Good Rewrite:
            </p>
            <p className="text-sm text-ui-text">"{exercise.exampleGoodAnswer}"</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
