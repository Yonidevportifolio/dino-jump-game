const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const scoreDisplay = document.getElementById("score");

let isJumping = false;
let score = 0;

// Jump on SPACE
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && !isJumping) {
    jump();
  }
});

function jump() {
  isJumping = true;
  dino.classList.add("jump");

  setTimeout(() => {
    dino.classList.remove("jump");
    isJumping = false;
  }, 500);
}

// Collision detection
setInterval(() => {
  const dinoTop = parseInt(window.getComputedStyle(dino).getPropertyValue("bottom"));
  const cactusLeft = parseInt(window.getComputedStyle(cactus).getPropertyValue("right"));

  // Cactus position relative to dino
  if (cactusLeft > 500 && cactusLeft < 560 && dinoTop < 50) {
    alert("💀 Game Over! Final Score: " + score);
    score = 0;
    scoreDisplay.innerText = "Score: 0";
  }
}, 50);

// Score counter
setInterval(() => {
  score++;
  scoreDisplay.innerText = "Score: " + score;
}, 1000);
