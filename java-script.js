const buttons = document.querySelectorAll(".choice");
let playerChoice = "";
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    playerChoice = button.dataset.choice.toLocaleLowerCase();
    play(playerChoice);
    console.log(playerChoice);
  });
});

function computerChoice() {
  let random = Math.floor(Math.random() * 3) + 1;
  if (random === 1) {
    return "rock";
  } else if (random === 2) {
    return "paper";
  } else {
    return "scissor";
  }
}
let hscore = 0;
let cscore = 0;
const humanScore = document.querySelector("#player-score");
const computerScore = document.querySelector("#computer-score");
function scoreIncreaser(winner) {
  if (winner === "human") {
    hscore++;
    humanScore.textContent = hscore;
  } else if (winner === "computer") {
    cscore++;
    computerScore.textContent = cscore;
  } else {
    return "error";
  }
}
let resultStatement = document.querySelector(".result");
function play(hChoice) {
  const cChoice = computerChoice();

  if (cChoice === hChoice) {
    resultStatement.textContent = "It's a draw";
  } else if (
    (hChoice === "rock" && cChoice === "scissor") ||
    (hChoice === "paper" && cChoice === "rock") ||
    (hChoice === "scissor" && cChoice === "paper")
  ) {
    resultStatement.textContent =
      "You won! you picked " + hChoice + " and the computer picked " + cChoice;
    scoreIncreaser("human");
  } else {
    resultStatement.textContent =
      "You lost! you picked " + hChoice + " and the computer picked " + cChoice;
    scoreIncreaser("computer");
  }
  if (hscore === 5) {
    alert("you won 5 rounds congrats");
    resetScore();
  } else if (cscore === 5) {
    alert("you lost 5 rounds congrats");
    resetScore();
  }
}

function resetScore() {
  humanScore.textContent = 0;
  computerScore.textContent = 0;
}
const reset = document.querySelector(".resetScore");
reset.addEventListener("click", resetScore);
