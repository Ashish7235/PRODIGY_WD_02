let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let lapCount = 0;

function start() {
    if (timerInterval !== null) return; // prevent multiple intervals

    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        updateDisplay(elapsedTime);
    }, 10);
}

function pause() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function reset() {
    clearInterval(timerInterval);
    timerInterval = null;
    elapsedTime = 0;
    lapCount = 0;
    updateDisplay(0);
    document.getElementById("laps").innerHTML = "";
}

function lap() {
    if (timerInterval === null) return;

    lapCount++;
    const lapTime = formatTime(elapsedTime);

    const li = document.createElement("li");
    li.textContent = `Lap ${lapCount} → ${lapTime}`;
    document.getElementById("laps").appendChild(li);
}

function updateDisplay(time) {
    document.getElementById("display").textContent = formatTime(time);
}

function formatTime(time) {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    return (
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + ":" +
        String(milliseconds).padStart(2, "0")
    );
}
