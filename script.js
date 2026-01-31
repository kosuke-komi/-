const timerDisplay = document.getElementById('time');
const startPauseBtn = document.getElementById('startPause');
const resetBtn = document.getElementById('reset');
const modeBtns = document.querySelectorAll('.mode-btn');

const MODES = {
    pomodoro: 5 * 60,
    shortBreak: 1 * 60,
    longBreak: 15 * 60
};

let currentTime = MODES.pomodoro;
let isRunning = false;
let timerInterval = null;
let currentMode = 'pomodoro';

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateDisplay() {
    timerDisplay.textContent = formatTime(currentTime);
    document.title = `${formatTime(currentTime)} - Pomodoro`;
}

function startTimer() {
    if (isRunning) return;

    isRunning = true;
    startPauseBtn.textContent = 'Pause';
    timerDisplay.classList.add('timer-running');

    timerInterval = setInterval(() => {
        currentTime--;
        updateDisplay();

        if (currentTime <= 0) {
            clearInterval(timerInterval);
            isRunning = false;
            startPauseBtn.textContent = 'Start';
            timerDisplay.classList.remove('timer-running');
            playNotification();
            alert('Timer Finished!');
            resetTimer(); // Optionally loop or stop
        }
    }, 1000);
}

function pauseTimer() {
    if (!isRunning) return;

    clearInterval(timerInterval);
    isRunning = false;
    startPauseBtn.textContent = 'Start';
    timerDisplay.classList.remove('timer-running');
}

function resetTimer() {
    pauseTimer();
    currentTime = MODES[currentMode];
    updateDisplay();
}

function toggleTimer() {
    if (isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
}

function switchMode(mode) {
    const targetMode = mode.getAttribute('id');
    if (currentMode === targetMode) return;

    currentMode = targetMode;

    // Update active button state
    modeBtns.forEach(btn => btn.classList.remove('active'));
    mode.classList.add('active');

    resetTimer();
}

function playNotification() {
    // Simple beep using Audio Context or Audio element
    // For now, let's use a simple system-like oscillator beep
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(440, audioCtx.currentTime); // 440Hz
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.5); // 0.5 seconds
}

// Event Listeners
startPauseBtn.addEventListener('click', toggleTimer);
resetBtn.addEventListener('click', resetTimer);

modeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => switchMode(e.target));
});

// Initialize
updateDisplay();
