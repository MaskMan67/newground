import { QUESTION_BANK } from "../config/questions.js";
import { QUIZ_LENGTH, buildSession, getGradeLabel } from "../core/quiz-engine.js";
import { getSession, saveSession } from "../core/storage.js";

const scoreEl = document.getElementById("final-score");
const correctEl = document.getElementById("correct-count");
const accuracyEl = document.getElementById("accuracy-value");
const gradeEl = document.getElementById("grade-title");
const summaryEl = document.getElementById("summary-text");
const reviewList = document.getElementById("review-list");
const playAgainBtn = document.getElementById("play-again");

const questionMap = new Map(QUESTION_BANK.map((q) => [q.id, q]));
const session = getSession();

if (!session || !session.completed) {
  window.location.href = "index.html";
  throw new Error("Session is not completed.");
}

function calculateResult() {
  let correct = 0;

  for (const qid of session.questionIds) {
    const q = questionMap.get(qid);
    if (!q) {
      continue;
    }

    if (session.answers[qid] === q.correctIndex) {
      correct += 1;
    }
  }

  const total = session.questionIds.length || QUIZ_LENGTH;
  const accuracy = Math.round((correct / total) * 100);
  return { total, correct, accuracy };
}

function renderSummary() {
  const { total, correct, accuracy } = calculateResult();
  const grade = getGradeLabel(accuracy);

  scoreEl.textContent = String(session.score);
  correctEl.textContent = `${correct}/${total}`;
  accuracyEl.textContent = `${accuracy}%`;
  gradeEl.textContent = grade;
  summaryEl.textContent = `Kamu menjawab benar ${correct} dari ${total} soal dengan akurasi ${accuracy}%.`;
}

function reviewItem(index, question, answer) {
  const card = document.createElement("article");
  const userAnswer = answer === null ? "Timeout / no answer" : question.options[answer];
  const correctAnswer = question.options[question.correctIndex];
  const isCorrect = answer === question.correctIndex;

  card.className = `review-item ${isCorrect ? "ok" : "bad"}`;
  card.innerHTML = `
    <p class="review-topic">${index + 1}. ${question.topic}</p>
    <h3>${question.questionText}</h3>
    <p>Your answer: ${userAnswer}</p>
    <p>Correct answer: ${correctAnswer}</p>
    <p>Explain: ${question.explanation}</p>
  `;
  return card;
}

function renderReview() {
  reviewList.innerHTML = "";
  session.questionIds.forEach((qid, index) => {
    const question = questionMap.get(qid);
    if (!question) {
      return;
    }

    const answer = session.answers[qid];
    reviewList.appendChild(reviewItem(index, question, answer));
  });
}

playAgainBtn.addEventListener("click", () => {
  const newSession = buildSession(QUESTION_BANK);
  saveSession(newSession);
  window.location.href = "quiz.html";
});

renderSummary();
renderReview();
