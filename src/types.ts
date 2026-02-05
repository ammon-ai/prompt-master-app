// Exercise Types
export interface MultipleChoiceExercise {
  id: string;
  type: 'multiple-choice';
  question: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
  hint?: string;
}

export interface TrueFalseExercise {
  id: string;
  type: 'true-false';
  question: string;
  correctAnswer: boolean;
  explanation: string;
  hint?: string;
}

export interface RankingExercise {
  id: string;
  type: 'ranking';
  question: string;
  items: { id: string; text: string }[];
  correctOrder: string[];
  explanation: string;
  hint?: string;
}

export interface FillBlankExercise {
  id: string;
  type: 'fill-blank';
  question: string;
  template: string;
  blanks: { id: string; correctAnswers: string[] }[];
  explanation: string;
  hint?: string;
}

export interface RewriteExercise {
  id: string;
  type: 'rewrite';
  question: string;
  originalPrompt: string;
  hints: string[];
  evaluationCriteria: string[];
  exampleGoodAnswer: string;
  explanation: string;
}

export interface CritiqueExercise {
  id: string;
  type: 'critique';
  question: string;
  promptToReview: string;
  issues: { id: string; text: string }[];
  correctIssues: string[];
  explanation: string;
  hint?: string;
}

export type Exercise =
  | MultipleChoiceExercise
  | TrueFalseExercise
  | RankingExercise
  | FillBlankExercise
  | RewriteExercise
  | CritiqueExercise;

// Lesson & Curriculum Types
export interface Lesson {
  id: string;
  title: string;
  description: string;
  estimated_minutes: number;
  xp_reward: number;
  exercises: Exercise[];
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Curriculum {
  id: string;
  title: string;
  units: Unit[];
}

// Badge Type
export interface Badge {
  id: string;
  name: string;
  icon: string;
  requirement: string;
  earned?: boolean;
  earnedAt?: string;
}

// Daily Goal Type
export type DailyGoalLevel = 'casual' | 'regular' | 'serious' | 'intense';

export interface DailyGoal {
  level: DailyGoalLevel;
  xpTarget: number;
  label: string;
}

// App State Types
export interface LessonResult {
  lessonId: string;
  correct: number;
  total: number;
  xpEarned: number;
  percentage: number;
  completedAt: string;
}

export interface SpacedRepetitionData {
  exerciseId: string;
  interval: number;
  easeFactor: number;
  repetitions: number;
  nextReviewDate: string;
  lastReviewDate: string;
}
