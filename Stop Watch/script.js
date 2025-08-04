const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const lapBtn = document.getElementById('lap-btn');
const lapsContainer = document.getElementById('laps');
let timer;
let elapsedTime = 0;
let isRunning = false;
function updateTimer() 
{
  const hours = Math.floor(elapsedTime / 3600);
  const minutes = Math.floor((elapsedTime % 3600) / 60);
  const seconds = elapsedTime % 60;

  timerDisplay.textContent =
    `${hours.toString().padStart(2, '0')}:` +
    `${minutes.toString().padStart(2, '0')}:` +
    `${seconds.toString().padStart(2, '0')}`;
}
function startTimer()
{
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() =>
    {
      elapsedTime++;
      updateTimer();
    }, 1000);
  }
}
function pauseTimer()
{
  isRunning = false;
  clearInterval(timer);
}
function resetTimer()
{
  isRunning = false;
  clearInterval(timer);
  elapsedTime = 0;
  updateTimer();
  lapsContainer.innerHTML = '';
}
function recordLap()
{
  if (isRunning){
    const li = document.createElement('li');
    li.textContent = timerDisplay.textContent;
    lapsContainer.appendChild(li);
  }
}
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
lapBtn.addEventListener('click', recordLap);
updateTimer();