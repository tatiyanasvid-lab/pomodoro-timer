const MODE_CONFIG = {
  work: { label: 'Работа', seconds: 25 * 60 },
  short: { label: 'Короткий перерыв', seconds: 5 * 60 },
  long: { label: 'Длинный перерыв', seconds: 15 * 60 },
};

const timerEl = document.getElementById('timer');
const statusEl = document.getElementById('status');
const startPauseBtn = document.getElementById('startPauseBtn');
const resetBtn = document.getElementById('resetBtn');
const modeBtns = document.querySelectorAll('.mode-btn');

let currentMode = 'work';
let remainingSeconds = MODE_CONFIG[currentMode].seconds;
let intervalId = null;

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function render() {
  timerEl.textContent = formatTime(remainingSeconds);
  statusEl.textContent = `Режим: ${MODE_CONFIG[currentMode].label}`;
}

function stopTimer() {
  clearInterval(intervalId);
  intervalId = null;
  startPauseBtn.textContent = 'Старт';
}

function startTimer() {
  if (intervalId) {
    return;
  }

  startPauseBtn.textContent = 'Пауза';
  intervalId = setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds -= 1;
      render();
      return;
    }

    stopTimer();
    alert(`Время вышло: ${MODE_CONFIG[currentMode].label}`);
  }, 1000);
}

function setMode(mode) {
  currentMode = mode;
  remainingSeconds = MODE_CONFIG[mode].seconds;
  stopTimer();

  modeBtns.forEach((btn) => {
    const isActive = btn.dataset.mode === mode;
    btn.classList.toggle('active', isActive);
  });

  render();
}

startPauseBtn.addEventListener('click', () => {
  if (intervalId) {
    stopTimer();
  } else {
    startTimer();
  }
});

resetBtn.addEventListener('click', () => {
  remainingSeconds = MODE_CONFIG[currentMode].seconds;
  stopTimer();
  render();
});

modeBtns.forEach((btn) => {
  btn.addEventListener('click', () => setMode(btn.dataset.mode));
});

render();
