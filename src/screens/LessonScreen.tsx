import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { X, Lightbulb } from '../components/Icons';
import ProgressBar from '../components/ui/ProgressBar';
import Button from '../components/ui/Button';
import MultipleChoice from '../components/exercises/MultipleChoice';
import TrueFalse from '../components/exercises/TrueFalse';
import Ranking from '../components/exercises/Ranking';
import FillBlank from '../components/exercises/FillBlank';
import Rewrite from '../components/exercises/Rewrite';
import Critique from '../components/exercises/Critique';
import { getCorrectFeedback, getIncorrectFeedback } from '../utils/feedback';
import type { Exercise } from '../types';

export default function LessonScreen() {
  const {
    currentLesson,
    currentExerciseIndex,
    sessionAnswers,
    recordAnswer,
    nextExercise,
    completeLesson,
    resetSession,
  } = useAppStore();

  const [selectedAnswer, setSelectedAnswer] = useState<string | boolean | null>(null);
  const [rankingOrder, setRankingOrder] = useState<string[]>([]);
  const [fillBlankAnswers, setFillBlankAnswers] = useState<Record<string, string>>({});
  const [rewriteAnswer, setRewriteAnswer] = useState('');
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');

  const lesson = currentLesson;
  const exercise = lesson?.exercises[currentExerciseIndex];

  // Initialize ranking order when exercise changes
  useEffect(() => {
    if (exercise?.type === 'ranking') {
      const shuffled = [...exercise.items]
        .sort(() => Math.random() - 0.5)
        .map((i) => i.id);
      setRankingOrder(shuffled);
    }
    // Reset state for new exercise
    setSelectedAnswer(null);
    setFillBlankAnswers({});
    setRewriteAnswer('');
    setSelectedIssues([]);
    setShowFeedback(false);
    setIsCorrect(false);
    setShowHint(false);
  }, [currentExerciseIndex, exercise]);

  const checkAnswer = useCallback((ex: Exercise): boolean => {
    switch (ex.type) {
      case 'multiple-choice':
        return selectedAnswer === ex.correctAnswer;
      case 'true-false':
        return selectedAnswer === ex.correctAnswer;
      case 'ranking':
        return JSON.stringify(rankingOrder) === JSON.stringify(ex.correctOrder);
      case 'fill-blank': {
        return ex.blanks.every((blank) => {
          const answer = fillBlankAnswers[blank.id]?.toLowerCase().trim() || '';
          return blank.correctAnswers.some(
            (correct) => correct.toLowerCase().trim() === answer
          );
        });
      }
      case 'rewrite': {
        // Simple heuristic evaluation
        return rewriteAnswer.length > ex.originalPrompt.length * 1.5;
      }
      case 'critique': {
        const correctCount = selectedIssues.filter((id) =>
          ex.correctIssues.includes(id)
        ).length;
        const falsePositives = selectedIssues.filter(
          (id) => !ex.correctIssues.includes(id)
        ).length;
        return correctCount >= ex.correctIssues.length / 2 && falsePositives === 0;
      }
      default:
        return false;
    }
  }, [selectedAnswer, rankingOrder, fillBlankAnswers, rewriteAnswer, selectedIssues, exercise]);

  const handleSubmit = useCallback(() => {
    if (!exercise) return;

    const correct = checkAnswer(exercise);
    setIsCorrect(correct);
    setShowFeedback(true);
    setFeedbackText(correct ? getCorrectFeedback() : getIncorrectFeedback());
    recordAnswer(exercise.id, correct);
  }, [exercise, checkAnswer, recordAnswer]);

  const handleContinue = useCallback(() => {
    if (!lesson) return;

    const hasMore = nextExercise();
    if (!hasMore) {
      // Calculate results
      const allAnswers = [...sessionAnswers, { exerciseId: exercise!.id, isCorrect }];
      const correctCount = allAnswers.filter((a) => a.isCorrect).length;
      const xpEarned = lesson.xp_reward + (correctCount === lesson.exercises.length ? 5 : 0);
      completeLesson(xpEarned, correctCount, lesson.exercises.length);
    }
  }, [lesson, nextExercise, sessionAnswers, exercise, isCorrect, completeLesson]);

  const moveRankingItem = useCallback((index: number, direction: 'up' | 'down') => {
    if (showFeedback) return;
    const newOrder = [...rankingOrder];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex >= 0 && newIndex < newOrder.length) {
      [newOrder[index], newOrder[newIndex]] = [newOrder[newIndex], newOrder[index]];
      setRankingOrder(newOrder);
    }
  }, [rankingOrder, showFeedback]);

  const toggleIssue = useCallback((issueId: string) => {
    setSelectedIssues((prev) =>
      prev.includes(issueId)
        ? prev.filter((id) => id !== issueId)
        : [...prev, issueId]
    );
  }, []);

  if (!lesson || !exercise) return null;

  const progress = ((currentExerciseIndex + 1) / lesson.exercises.length) * 100;

  const canSubmit = (() => {
    switch (exercise.type) {
      case 'multiple-choice':
      case 'true-false':
        return selectedAnswer !== null;
      case 'ranking':
        return rankingOrder.length > 0;
      case 'fill-blank':
        return Object.keys(fillBlankAnswers).length === exercise.blanks.length &&
          Object.values(fillBlankAnswers).every((v) => v.trim().length > 0);
      case 'rewrite':
        return rewriteAnswer.trim().length > 10;
      case 'critique':
        return selectedIssues.length > 0;
      default:
        return false;
    }
  })();

  return (
    <div className="min-h-screen bg-white flex flex-col safe-area-top safe-area-bottom">
      {/* Header */}
      <header className="px-4 py-3 border-b border-ui-border">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <button
            onClick={resetSession}
            className="p-1 text-ui-text-secondary active:text-ui-text"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <ProgressBar value={progress} size="md" animated />
          </div>
          <span className="text-xs font-medium text-ui-text-secondary min-w-[40px] text-right">
            {currentExerciseIndex + 1}/{lesson.exercises.length}
          </span>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-lg mx-auto px-4 py-5">
          <motion.h2
            key={exercise.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-lg font-bold text-ui-text mb-5 leading-snug"
          >
            {exercise.question}
          </motion.h2>

          {/* Exercise Content */}
          {exercise.type === 'multiple-choice' && (
            <MultipleChoice
              exercise={exercise}
              selectedAnswer={selectedAnswer as string | null}
              showFeedback={showFeedback}
              onSelect={setSelectedAnswer}
            />
          )}

          {exercise.type === 'true-false' && (
            <TrueFalse
              exercise={exercise}
              selectedAnswer={selectedAnswer as boolean | null}
              showFeedback={showFeedback}
              onSelect={setSelectedAnswer}
            />
          )}

          {exercise.type === 'ranking' && (
            <Ranking
              exercise={exercise}
              currentOrder={rankingOrder}
              showFeedback={showFeedback}
              onMove={moveRankingItem}
            />
          )}

          {exercise.type === 'fill-blank' && (
            <FillBlank
              exercise={exercise}
              showFeedback={showFeedback}
              onAnswerChange={setFillBlankAnswers}
              answers={fillBlankAnswers}
            />
          )}

          {exercise.type === 'rewrite' && (
            <Rewrite
              exercise={exercise}
              showFeedback={showFeedback}
              onAnswerChange={setRewriteAnswer}
              answer={rewriteAnswer}
            />
          )}

          {exercise.type === 'critique' && (
            <Critique
              exercise={exercise}
              selectedIssues={selectedIssues}
              showFeedback={showFeedback}
              onToggleIssue={toggleIssue}
            />
          )}

          {/* Hint Toggle - only for exercises with hint property */}
          {'hint' in exercise && exercise.hint && !showFeedback && (
            <button
              onClick={() => setShowHint(!showHint)}
              className="mt-4 flex items-center gap-2 text-brand-blue text-sm font-medium"
            >
              <Lightbulb className="w-4 h-4" />
              {showHint ? 'Hide hint' : 'Show hint'}
            </button>
          )}

          {/* Hint Content */}
          {showHint && 'hint' in exercise && exercise.hint && !showFeedback && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-2 p-3 bg-brand-blue/10 rounded-xl"
            >
              <p className="text-sm text-brand-blue">{exercise.hint}</p>
            </motion.div>
          )}

          {/* Feedback */}
          {showFeedback && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-5 p-4 rounded-xl ${
                isCorrect ? 'bg-feedback-correct-bg' : 'bg-feedback-incorrect-bg'
              }`}
            >
              <p
                className={`font-bold mb-2 ${
                  isCorrect ? 'text-feedback-correct' : 'text-feedback-incorrect'
                }`}
              >
                {feedbackText}
              </p>
              <p className="text-sm text-ui-text leading-relaxed">
                {exercise.explanation}
              </p>
            </motion.div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="px-4 py-3 border-t border-ui-border bg-white">
        <div className="max-w-lg mx-auto">
          {!showFeedback ? (
            <Button
              onClick={handleSubmit}
              disabled={!canSubmit}
              fullWidth
              variant={canSubmit ? 'primary' : 'ghost'}
            >
              Check Answer
            </Button>
          ) : (
            <Button onClick={handleContinue} fullWidth>
              Continue
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
}
