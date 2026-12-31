const timeElement = document.getElementById("time");
const startText = timeElement.textContent.trim();

let interval = null;

// Read the starting time from the markup (MM:SS) and keep it in a valid range.
let [startMinute, startSecond] = startText.split(":").map((part) => parseInt(part, 10) || 0);
startMinute = Math.min(Math.max(startMinute, 0), 60);
startSecond = Math.min(Math.max(startSecond, 0), 59);

let minute = startMinute;
let second = startSecond;

function render() {
    timeElement.textContent = String(minute).padStart(2, "0") + ":" + String(second).padStart(2, "0");
}

function resetTime() {
    minute = startMinute;
    second = startSecond;
    render();
}

function Time() {
    if (second > 0) {
        second--;
    } else if (minute > 0) {
        second = 59;
        minute--;
    }

    render();

    if (minute === 0 && second === 0) {
        clearInterval(interval);
        interval = null;
        // Let the browser paint 00:00 before the blocking alert, then reset.
        setTimeout(() => {
            alert("Time is up!");
            resetTime();
        }, 50);
    }
}

function pauseTime() {
    clearInterval(interval);
    interval = null;
}

function playTime() {
    clearInterval(interval);
    if (minute === 0 && second === 0) return;
    interval = setInterval(Time, 1000);
}

render();
