// Warm Coach Feedback System

const correctResponses = [
  "Nailed it! 🎯",
  "You're getting the hang of this!",
  "Exactly right - great thinking!",
  "Perfect! That's how you write a clear prompt.",
  "Spot on! You've got great instincts.",
  "Yes! That's the way to do it.",
  "Excellent work! Keep it up!",
  "You're a natural at this!",
];

const almostCorrectResponses = [
  "So close! You're on the right track.",
  "Almost there - you've got the right idea!",
  "Good thinking! Just a small adjustment needed.",
  "Nearly perfect! Let's refine that a bit.",
];

const incorrectResponses = [
  "Not quite - but you're learning!",
  "Close! Here's what to consider...",
  "Good try! Let's look at why...",
  "That's a common mistake - here's the key insight:",
  "Not this time, but you'll get it!",
  "Let's think about this differently...",
];

const encouragementPhrases = [
  "Every expert was once a beginner.",
  "Learning is all about trying!",
  "Mistakes are just stepping stones.",
  "You're building a valuable skill!",
];

export function getCorrectFeedback(): string {
  return correctResponses[Math.floor(Math.random() * correctResponses.length)];
}

export function getAlmostCorrectFeedback(): string {
  return almostCorrectResponses[Math.floor(Math.random() * almostCorrectResponses.length)];
}

export function getIncorrectFeedback(): string {
  return incorrectResponses[Math.floor(Math.random() * incorrectResponses.length)];
}

export function getEncouragement(): string {
  return encouragementPhrases[Math.floor(Math.random() * encouragementPhrases.length)];
}

export function getLessonCompleteFeedback(percentage: number): { title: string; message: string } {
  if (percentage === 100) {
    return {
      title: "Perfect Score! 🌟",
      message: "You crushed it! Every answer was spot on.",
    };
  }
  if (percentage >= 80) {
    return {
      title: "Great Job! 🎉",
      message: "You really understand this material!",
    };
  }
  if (percentage >= 60) {
    return {
      title: "Nice Work! 👍",
      message: "You're making good progress. Keep practicing!",
    };
  }
  return {
    title: "Lesson Complete! 📚",
    message: "Review this lesson again to strengthen your skills.",
  };
}

export function getStreakMessage(streak: number): string {
  if (streak === 0) return "Start learning today!";
  if (streak === 1) return "Great start! Come back tomorrow.";
  if (streak < 7) return "Keep the momentum going!";
  if (streak < 30) return "You're on fire! Don't break the chain.";
  if (streak < 100) return "Incredible dedication!";
  return "Legendary commitment! 🏆";
}
