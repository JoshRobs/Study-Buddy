console.log("Game overlay loaded");

// Timer variables
let timerDuration = 25 * 60; // 25 minutes in seconds
let timer = timerDuration;
let timerInterval = null;

// UI elements
const timerDisplay = document.getElementById("timer-display");
const resetBtn = document.getElementById("reset-timer");
const focusBtn = document.getElementById("focus-btn");
const focusBtnContainer = document.getElementById("focus-btn-container");
const focusSetup = document.getElementById("focus-setup");
const focusTimeDisplay = document.getElementById("focus-time-display");
const focusSlider = document.getElementById("focus-slider");
const focusStartBtn = document.getElementById("focus-start-btn");
const focusBackBtn = document.getElementById("focus-back-btn");
const timerContainer = document.getElementById("timer-container");

function formatTime(secs) {
  const minutes = String(Math.floor(secs / 60)).padStart(2, "0");
  const seconds = String(secs % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function updateTimerDisplay() {
  timerDisplay.textContent = formatTime(timer);
}

function updateFocusTimeDisplay() {
  focusTimeDisplay.textContent = formatTime(focusSlider.value * 60);
}

function showFocusSetup() {
  focusBtnContainer.style.display = "none";
  focusSetup.style.display = "flex";
  timerContainer.style.display = "none";
  updateFocusTimeDisplay();
}

function hideFocusSetup() {
  focusBtnContainer.style.display = "flex";
  focusSetup.style.display = "none";
  timerContainer.style.display = "none";
}

function showTimer() {
  focusBtnContainer.style.display = "none";
  focusSetup.style.display = "none";
  timerContainer.style.display = "flex";
}

function startTimer() {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (timer > 0) {
      timer--;
      updateTimerDisplay();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      // TODO: Add end-of-timer logic (e.g., alert, sound, etc.)
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timer = timerDuration;
  updateTimerDisplay();
}

// Event listeners
focusBtn.addEventListener("click", showFocusSetup);

focusSlider.addEventListener("input", updateFocusTimeDisplay);

focusStartBtn.addEventListener("click", () => {
  timerDuration = focusSlider.value * 60;
  timer = timerDuration;
  updateTimerDisplay();
  showTimer();
  startTimer();
});

focusBackBtn.addEventListener("click", hideFocusSetup);

resetBtn.addEventListener("click", () => {
  resetTimer();
  hideFocusSetup();
  focusBtnContainer.style.display = "flex";
});

updateTimerDisplay();
updateFocusTimeDisplay();
