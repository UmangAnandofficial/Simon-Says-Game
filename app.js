let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "blue", "orange", "purple"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");
let allBtns = document.querySelectorAll(".btn");

// 🔹 Start game
document.addEventListener("keydown", function () {
  if (!started) {
    started = true;
    level = 0;
    gameSeq = [];
    h2.innerText = "Level 1";
    levelUp();
  }
});

// 🔹 Flash effect (game sequence)
function gameFlash(btn) {
  btn.classList.add("flash");
  setTimeout(() => {
    btn.classList.remove("flash");
  }, 250);
}

// 🔹 Flash effect (user click)
function userFlash(btn) {
  btn.classList.add("userFlash");
  setTimeout(() => {
    btn.classList.remove("userFlash");
  }, 150);
}

// 🔹 Level up logic
function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = `Level ${level}`;

  let randIdx = Math.floor(Math.random() * btns.length);
  let randColor = btns[randIdx];
  let randBtn = document.querySelector(`.${randColor}`);

  gameSeq.push(randColor);
  gameFlash(randBtn);

  console.log("Game Seq:", gameSeq);
}

// 🔹 Button click handler
function btnPress() {
  let btn = this;
  userFlash(btn);

  let userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkAnswer(userSeq.length - 1);
}

// 🔹 Check user input
function checkAnswer(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length === gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    gameOver();
  }
}

// 🔹 Game over logic
function gameOver() {
  h2.innerHTML = `Game Over! your score is ${level}<br>Press any key to restart`;
  document.body.classList.add("game-over");

  setTimeout(() => {
    document.body.classList.remove("game-over");
  }, 200);
  document.querySelector("body").style.backgroundColor="red";
  setTimeout(function () {}, 150);
  resetGame();
}

// 🔹 Reset game
function resetGame() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
}

// 🔹 Add click listeners
for (let btn of allBtns) {
  btn.addEventListener("click", btnPress);
}
