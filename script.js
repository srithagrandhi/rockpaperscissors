let wins = 0, losses = 0, draws = 0;
const choices = ["rock", "paper", "scissors"];

const clickSound = document.getElementById("click");
const winSound = document.getElementById("win");
const loseSound = document.getElementById("lose");
const drawSound = document.getElementById("draw");

let audioUnlocked = false;

function unlockAudio() {
  if (audioUnlocked) return;
  [clickSound, winSound, loseSound, drawSound].forEach(s => {
    try {
      s.play();
      s.pause();
      s.currentTime = 0;
    } catch {}
  });
  audioUnlocked = true;
}

document.querySelectorAll(".controls button").forEach(btn => {
  btn.addEventListener("click", () => {
    unlockAudio();
    play(btn.dataset.choice);
  });
});

document.querySelector(".reset").addEventListener("click", resetGame);

function play(player) {
  clickSound.currentTime = 0;
  clickSound.play();

  const cpu = choices[Math.floor(Math.random() * 3)];
  let resultText = "";

  if (player === cpu) {
    draws++;
    drawSound.play();
    resultText = "DRAW";
  } else if (
    (player === "rock" && cpu === "scissors") ||
    (player === "paper" && cpu === "rock") ||
    (player === "scissors" && cpu === "paper")
  ) {
    wins++;
    winSound.play();
    resultText = "YOU WIN";
  } else {
    losses++;
    loseSound.play();
    resultText = "YOU LOSE";
  }

  updateUI(resultText, player, cpu);
}

function updateUI(result, player, cpu) {
  document.getElementById("wins").textContent = wins;
  document.getElementById("losses").textContent = losses;
  document.getElementById("draws").textContent = draws;

  document.getElementById("result").textContent = result;
  document.getElementById("moves").textContent =
    `PLAYER: ${player.toUpperCase()} | CPU: ${cpu.toUpperCase()}`;
}

function resetGame() {
  wins = losses = draws = 0;
  updateUI("SELECT YOUR MOVE", "", "");
  document.getElementById("moves").textContent = "";
}
