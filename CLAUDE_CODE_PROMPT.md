# Claude Code Prompt: Deploy & Expand Prompt Master AI Learning App

## Context

I have a working prototype of a Duolingo-style AI micro-learning app called "Prompt Master" that teaches AI prompting skills. The prototype is in `~/ClaudeCode/prompt-master/index.html` - a single-file React app that works in the browser.

**Your tasks:**
1. Deploy this app to a public URL so I can access it on my phone
2. Then expand it into a full production-ready app

---

## Task 1: Deploy to Public URL

Deploy `index.html` to one of these free hosting options:

**Option A - Surge (simplest):**
```bash
cd ~/ClaudeCode/prompt-master
npx surge . prompt-master-app.surge.sh
```

**Option B - Netlify:**
```bash
cd ~/ClaudeCode/prompt-master
npx netlify-cli deploy --prod --dir=.
```

**Option C - GitHub Pages:**
1. Create a new repo called `prompt-master-app`
2. Push the index.html
3. Enable GitHub Pages in settings

Give me the public URL when done.

---

## Task 2: Expand to Production App

After deployment works, convert this to a proper React/Vite/TypeScript app with these requirements:

### Tech Stack
- React 18 + TypeScript + Vite
- Zustand for state management (with localStorage persistence)
- Tailwind CSS with custom brand colors
- Framer Motion for animations

### Brand Colors (from Duolingo research)
```javascript
colors: {
  brand: {
    green: '#58CC02',      // Primary - success, CTAs
    'green-dark': '#46A302',
    blue: '#1CB0F6',       // Secondary - info, hints
    purple: '#CE82FF',     // Accent - XP, levels
    red: '#FF4B4B',        // Error - incorrect
    orange: '#FF9600',     // Streak
    yellow: '#FFC800',     // Rewards
  }
}
```

### Core Features to Keep
1. **Streak System** - Track consecutive days with freeze tokens
2. **XP & Levels** - 100 XP per level, displayed in header
3. **Progress Persistence** - localStorage saves streak, XP, completed lessons
4. **6 Exercise Types:**
   - Multiple Choice
   - True/False
   - Ranking (drag to reorder)
   - Fill in the Blank (add this)
   - Rewrite the Prompt (add this)
   - Critique a Prompt (add this)

### Features to Add

**1. More Lessons**
Expand from 5 lessons to a full curriculum:
- Unit 1: Clear Instructions (5 lessons) ✓ exists
- Unit 2: Role & Persona (4 lessons)
- Unit 3: Few-Shot Examples (4 lessons)
- Unit 4: Chain of Thought (4 lessons)
- Unit 5: Advanced Techniques (5 lessons)

**2. New Exercise Types**

**Fill in the Blank:**
```typescript
{
  type: 'fill-blank',
  question: 'Complete this prompt to make it more specific:',
  template: 'Write a ___ about ___ for ___',
  blanks: [
    { id: 'b1', correctAnswers: ['blog post', 'article', 'guide'] },
    { id: 'b2', correctAnswers: ['productivity', 'time management'] },
    { id: 'b3', correctAnswers: ['busy professionals', 'entrepreneurs'] }
  ]
}
```

**Rewrite Exercise:**
```typescript
{
  type: 'rewrite',
  question: 'Improve this vague prompt:',
  originalPrompt: 'Help me with my presentation',
  hints: ['Add context about the topic', 'Specify the audience', 'Define the format'],
  evaluationCriteria: ['specificity', 'context', 'actionable'],
  exampleGoodAnswer: 'Create a 10-slide presentation about Q4 sales results for our executive team, highlighting key wins and areas for improvement'
}
```

**Critique Exercise:**
```typescript
{
  type: 'critique',
  question: 'What problems do you see with this prompt?',
  promptToReview: 'Write something interesting about AI',
  issues: [
    { id: 'i1', text: 'Too vague - "something" is undefined', selected: false },
    { id: 'i2', text: 'No format specified', selected: false },
    { id: 'i3', text: '"Interesting" is subjective', selected: false },
    { id: 'i4', text: 'Missing target audience', selected: false }
  ],
  correctIssues: ['i1', 'i2', 'i3', 'i4']
}
```

**3. Spaced Repetition**
Implement SM-2 algorithm for review scheduling:
- Track performance per exercise
- Schedule reviews based on difficulty rating
- Show "Review Due" indicator on lessons

**4. Achievement Badges**
```typescript
const badges = [
  { id: 'first-lesson', name: 'First Steps', icon: '🎯', requirement: 'Complete first lesson' },
  { id: 'streak-7', name: 'Week Warrior', icon: '🔥', requirement: '7-day streak' },
  { id: 'streak-30', name: 'Monthly Master', icon: '⚡', requirement: '30-day streak' },
  { id: 'perfect-lesson', name: 'Perfectionist', icon: '💯', requirement: '100% on any lesson' },
  { id: 'unit-complete', name: 'Unit Champion', icon: '🏆', requirement: 'Complete a full unit' },
];
```

**5. Daily Goal Setting**
Let users choose:
- Casual: 5 XP/day (1 lesson)
- Regular: 15 XP/day (1-2 lessons)
- Serious: 30 XP/day (2-3 lessons)
- Intense: 50 XP/day (3-4 lessons)

**6. Warm Coach Feedback**
Replace generic "Correct!" with personality:
```typescript
const correctResponses = [
  "Nailed it! 🎯",
  "You're getting the hang of this!",
  "Exactly right - great thinking!",
  "Perfect! That's how you write a clear prompt.",
];

const incorrectResponses = [
  "Not quite - but you're learning!",
  "Close! Here's what to consider...",
  "Good try! Let's look at why...",
];
```

### File Structure
```
prompt-master/
├── src/
│   ├── components/
│   │   ├── exercises/
│   │   │   ├── MultipleChoice.tsx
│   │   │   ├── TrueFalse.tsx
│   │   │   ├── Ranking.tsx
│   │   │   ├── FillBlank.tsx
│   │   │   ├── Rewrite.tsx
│   │   │   └── Critique.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   ├── StreakCard.tsx
│   │   │   └── Confetti.tsx
│   │   └── layout/
│   │       ├── Header.tsx
│   │       └── BottomNav.tsx
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── LessonScreen.tsx
│   │   ├── CelebrationScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── data/
│   │   └── curriculum.ts
│   ├── store/
│   │   └── useAppStore.ts
│   ├── utils/
│   │   ├── spacedRepetition.ts
│   │   └── feedback.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

### Design Requirements
- Mobile-first (375px base width)
- Large touch targets (44px minimum)
- Smooth animations (300ms default)
- Safe area handling for notched phones
- Works offline after first load
- Add to Home Screen support (PWA manifest)

### Reference
The working prototype in `index.html` shows:
- Complete UI/UX patterns
- State management approach
- Exercise flow logic
- Animation patterns
- Color scheme implementation

Use it as a reference but build proper components.

---

## Success Criteria

1. ✅ App deployed to public URL I can open on my phone
2. ✅ Full React/TypeScript codebase (not single HTML file)
3. ✅ All 6 exercise types working
4. ✅ At least 2 complete units (10+ lessons)
5. ✅ Streak, XP, and progress persist across sessions
6. ✅ Feels polished and fun to use

Start with Task 1 (deployment), then move to Task 2. Ask me if you need clarification on anything.
