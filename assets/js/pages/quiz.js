import { QUESTION_BANK } from "../config/questions.js";
import { TIME_PER_QUESTION, gradeAnswer } from "../core/quiz-engine.js";
import { getSession, saveSession } from "../core/storage.js";

const questionEl = document.getElementById("question-text");
const topicEl = document.getElementById("topic-text");
const optionsWrap = document.getElementById("options-wrap");
const progressText = document.getElementById("progress-text");
const scoreText = document.getElementById("score-text");
const timerText = document.getElementById("timer-text");
const timerFill = document.getElementById("timer-fill");
const feedbackPanel = document.getElementById("feedback-panel");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackAnswer = document.getElementById("feedback-answer");
const feedbackExplanation = document.getElementById("feedback-explanation");
const nextBtn = document.getElementById("next-btn");

const questionMap = new Map(QUESTION_BANK.map((q) => [q.id, q]));
const session = getSession();

if (!session || session.completed) {
  window.location.href = "index.html";
  throw new Error("Session is missing or already completed.");
}

let timeLeft = TIME_PER_QUESTION;
let timerId = null;
let answered = false;
let activeQuestion = null;

function getCurrentQuestion() {
  const qid = session.questionIds[session.currentIndex];
  return questionMap.get(qid);
}

function renderOptions(question) {
  optionsWrap.innerHTML = "";
  question.options.forEach((label, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${String.fromCharCode(65 + index)}. ${label}`;
    btn.type = "button";
    btn.addEventListener("click", () => submitAnswer(index));
    optionsWrap.appendChild(btn);
  });
}

function updateTopInfo() {
  progressText.textContent = `Question ${session.currentIndex + 1}/${session.questionIds.length}`;
  scoreText.textContent = `Score: ${session.score}`;
}

function setTimerUI() {
  timerText.textContent = `${timeLeft}s`;
  const pct = (timeLeft / TIME_PER_QUESTION) * 100;
  timerFill.style.width = `${Math.max(0, pct)}%`;
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function startTimer() {
  stopTimer();
  timerId = setInterval(() => {
    timeLeft -= 1;
    setTimerUI();
    if (timeLeft <= 0) {
      submitAnswer(null);
    }
  }, 1000);
}

function disableOptions() {
  const buttons = optionsWrap.querySelectorAll("button");
  buttons.forEach((button) => {
    button.disabled = true;
  });
}

function showFeedback(selectedIndex) {
  const correct = activeQuestion.correctIndex;
  const correctText = activeQuestion.options[correct];
  const selectedText = selectedIndex === null ? "Timeout" : activeQuestion.options[selectedIndex];

  if (selectedIndex === correct) {
    feedbackTitle.textContent = "Correct spell!";
    feedbackPanel.classList.add("correct");
    feedbackPanel.classList.remove("wrong");
  } else {
    feedbackTitle.textContent = "Not quite";
    feedbackPanel.classList.add("wrong");
    feedbackPanel.classList.remove("correct");
  }

  feedbackAnswer.textContent = `Jawaban kamu: ${selectedText} | Correct answer: ${correctText}`;
  feedbackExplanation.textContent = activeQuestion.explanation;
  feedbackPanel.classList.remove("hidden");
  nextBtn.classList.remove("hidden");
  nextBtn.textContent = session.currentIndex === session.questionIds.length - 1 ? "Lihat Hasil" : "Next Question";
}

function submitAnswer(selectedIndex) {
  if (answered) {
    return;
  }

  answered = true;
  stopTimer();
  disableOptions();

  const qid = activeQuestion.id;
  session.timeSpentSec[qid] = TIME_PER_QUESTION - Math.max(timeLeft, 0);

  const result = gradeAnswer(activeQuestion, selectedIndex);
  if (result.isCorrect) {
    session.score += result.earned;
  }

  session.answers[qid] = selectedIndex;
  saveSession(session);

  updateTopInfo();
  showFeedback(selectedIndex);
}

function renderQuestion() {
  activeQuestion = getCurrentQuestion();
  if (!activeQuestion) {
    window.location.href = "result.html";
    return;
  }

  answered = false;
  timeLeft = TIME_PER_QUESTION;
  questionEl.textContent = activeQuestion.questionText;
  topicEl.textContent = activeQuestion.topic;
  feedbackPanel.classList.add("hidden");
  feedbackPanel.classList.remove("correct", "wrong");
  nextBtn.classList.add("hidden");
  updateTopInfo();
  setTimerUI();
  renderOptions(activeQuestion);
  startTimer();
}

nextBtn.addEventListener("click", () => {
  session.currentIndex += 1;
  if (session.currentIndex >= session.questionIds.length) {
    session.completed = true;
    session.finishedAt = new Date().toISOString();
    saveSession(session);
    window.location.href = "result.html";
    return;
  }

  saveSession(session);
  renderQuestion();
});

window.addEventListener("beforeunload", () => {
  stopTimer();
});

renderQuestion();
