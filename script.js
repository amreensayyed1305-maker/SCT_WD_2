let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

function updateDisplay() {
    let h = String(hours).padStart(2, "0");
    let m = String(minutes).padStart(2, "0");
    let s = String(seconds).padStart(2, "0");
    let ms = String(milliseconds).padStart(2, "0");

    display.textContent = `${h}:${m}:${s}.${ms}`;
}

function runStopwatch() {
    milliseconds++;

    if (milliseconds === 100) {
        milliseconds = 0;
        seconds++;
    }

    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes === 60) {
        minutes = 0;
        hours++;
    }

    updateDisplay();
}

document.getElementById("startBtn").addEventListener("click", () => {
    if (timer !== null) return;

    timer = setInterval(runStopwatch, 10);
});

document.getElementById("pauseBtn").addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
});

document.getElementById("resetBtn").addEventListener("click", () => {
    clearInterval(timer);
    timer = null;

    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;

    lapList.innerHTML = "";

    updateDisplay();
});

document.getElementById("lapBtn").addEventListener("click", () => {
    const lap = document.createElement("li");

    lap.innerHTML = `
        <span>Lap ${lapList.children.length + 1}</span>
        <span>${display.textContent}</span>
    `;

    lapList.prepend(lap);
});

updateDisplay();