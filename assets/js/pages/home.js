import { QUESTION_BANK } from "../config/questions.js";
import { buildSession } from "../core/quiz-engine.js";
import { clearSession, hasActiveSession, saveSession } from "../core/storage.js";

const startBtn = document.getElementById("start-quiz");
const resetBtn = document.getElementById("reset-progress");
const status = document.getElementById("status-message");

function updateStatus(message) {
  status.textContent = message;
}

startBtn.addEventListener("click", () => {
  const session = buildSession(QUESTION_BANK);
  saveSession(session);
  window.location.href = "quiz.html";
});

resetBtn.addEventListener("click", () => {
  clearSession();
  updateStatus("Local progress berhasil dihapus.");
});

if (hasActiveSession()) {
  updateStatus("Kamu punya sesi aktif. Menekan Mulai akan membuat sesi baru.");
} else {
  updateStatus("Ready. Tekan Mulai Arcane Trial.");
}
