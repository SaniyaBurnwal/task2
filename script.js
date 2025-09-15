let startTime = 0;
let elapsedTime = 0;
let interval;
let running = false;

function formatTime(ms) {
  const centiseconds = Math.floor((ms % 1000) / 10);
  const seconds = Math.floor(ms / 1000) % 60;
  const minutes = Math.floor(ms / (1000 * 60)) % 60;
  const hours = Math.floor(ms / (1000 * 60 * 60));
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
}

function updateDisplay() {
  const now = Date.now();
  const time = elapsedTime + (running ? now - startTime : 0);
  document.getElementById("display").textContent = formatTime(time);
}

function start() {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    interval = setInterval(updateDisplay, 10);
    running = true;
  }
}

function pause() {
  if (running) {
    elapsedTime += Date.now() - startTime;
    clearInterval(interval);
    running = false;
  }
}

function reset() {
  clearInterval(interval);
  startTime = 0;
  elapsedTime = 0;
  running = false;
  document.getElementById("display").textContent = "00:00:00.00";
  document.getElementById("lapsList").innerHTML = '';
}

function lap() {
  if (running) {
    const now = Date.now();
    const time = elapsedTime + (now - startTime);
    const lapTime = formatTime(time);
    const lapItem = document.createElement("li");
    lapItem.textContent = lapTime;
    document.getElementById("lapsList").appendChild(lapItem);
  }
}
