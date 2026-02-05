import type { SpacedRepetitionData } from '../types';

// SM-2 Algorithm Implementation
// Quality ratings:
// 0 - Complete blackout
// 1 - Incorrect response but remembered upon seeing answer
// 2 - Incorrect response but answer was easy to recall
// 3 - Correct response with serious difficulty
// 4 - Correct response after hesitation
// 5 - Correct response with perfect recall

export function calculateNextReview(
  existing: SpacedRepetitionData | undefined,
  quality: number // 0-5
): SpacedRepetitionData {
  let interval: number;
  let easeFactor: number;
  let repetitions: number;

  if (!existing) {
    // First review
    easeFactor = 2.5;
    if (quality >= 3) {
      repetitions = 1;
      interval = 1;
    } else {
      repetitions = 0;
      interval = 0; // Review immediately
    }
  } else {
    // Subsequent reviews
    easeFactor = Math.max(
      1.3,
      existing.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    );

    if (quality < 3) {
      // Failed recall - reset
      repetitions = 0;
      interval = 1;
    } else {
      repetitions = existing.repetitions + 1;

      if (repetitions === 1) {
        interval = 1;
      } else if (repetitions === 2) {
        interval = 6;
      } else {
        interval = Math.round(existing.interval * easeFactor);
      }
    }
  }

  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + interval);

  return {
    exerciseId: existing?.exerciseId || '',
    interval,
    easeFactor,
    repetitions,
    nextReviewDate: nextReviewDate.toISOString(),
    lastReviewDate: new Date().toISOString(),
  };
}

export function isDueForReview(data: SpacedRepetitionData): boolean {
  const now = new Date();
  const reviewDate = new Date(data.nextReviewDate);
  return now >= reviewDate;
}

export function getDaysUntilReview(data: SpacedRepetitionData): number {
  const now = new Date();
  const reviewDate = new Date(data.nextReviewDate);
  const diffTime = reviewDate.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function qualityFromCorrectness(isCorrect: boolean, usedHint: boolean): number {
  if (!isCorrect) {
    return usedHint ? 1 : 2; // Incorrect
  }
  return usedHint ? 3 : 5; // Correct
}
