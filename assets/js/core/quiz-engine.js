export const QUIZ_LENGTH = 20;
export const TIME_PER_QUESTION = 60;
export const POINT_CORRECT = 100;

export function shuffleList(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildSession(questionBank) {
  if (questionBank.length < QUIZ_LENGTH) {
    throw new Error("Question bank must contain at least 20 questions.");
  }

  const selected = shuffleList(questionBank).slice(0, QUIZ_LENGTH);
  const questionIds = selected.map((q) => q.id);

  const answers = {};
  const timeSpentSec = {};
  for (const q of selected) {
    answers[q.id] = null;
    timeSpentSec[q.id] = 0;
  }

  return {
    startedAt: new Date().toISOString(),
    questionIds,
    answers,
    timeSpentSec,
    score: 0,
    currentIndex: 0,
    completed: false
  };
}

export function gradeAnswer(question, selectedIndex) {
  const isCorrect = selectedIndex === question.correctIndex;
  return {
    isCorrect,
    earned: isCorrect ? POINT_CORRECT : 0
  };
}

export function getGradeLabel(accuracy) {
  if (accuracy >= 85) {
    return "Arcane Scholar";
  }
  if (accuracy >= 65) {
    return "Forest Adept";
  }
  return "Mystic Apprentice";
}
