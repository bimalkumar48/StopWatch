let timer,
  ms = 0;
const display = document.getElementById("display");

function update() {
  let m = String(Math.floor(ms / 60000)).padStart(2, "0");
  let s = String(Math.floor((ms % 60000) / 1000)).padStart(2, "0");
  let cs = String(Math.floor((ms % 1000) / 10)).padStart(2, "0");
  display.textContent = `${m}:${s}:${cs}`;
}

function start() {
  if (!timer)
    timer = setInterval(() => {
      ms += 10;
      update();
      console.log(timer);
    }, 10);
}

function stop() {
  clearInterval(timer);
  timer = 0;
}

function reset() {
  stop();
  ms = 0;
  update();
}
