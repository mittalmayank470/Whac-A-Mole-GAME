const squares = document.querySelectorAll(".square");
const mole = document.querySelector(".mole");
const timeLeft = document.querySelector("#time-left");
const score = document.querySelector("#score");
let timerId = null;

let result = 0;
let hitPosition;
let currentTime = 60;

function randomSquare() {
  squares.forEach((square) => {
    square.classList.remove("mole");
  });

  let randomPosition = squares[Math.floor(Math.random() * 9)];
  randomPosition.classList.add("mole");
  hitPosition = randomPosition.id;
}

squares.forEach((square) => {
  square.addEventListener("click", () => {
    if (square.id == hitPosition) {
      result++;
      score.innerHTML = result;
      hitPosition = null;
    }
  });
});

function moveMole() {
  timerId = setInterval(randomSquare, 2000);
}
moveMole();

function countDown() {
  currentTime--;
  timeLeft.innerHTML = currentTime;

  if (currentTime == 0) {
    clearInterval(counDownTimerId);
    clearInterval(timerId);
    alert("YOUR FINAL RESULT IS " + result);
  }
}
let counDownTimerId = setInterval(countDown, 1000);
