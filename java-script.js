let humanScore = 0;
let computerScore = 0;

function turnChoiceToText(choice) {
  if (choice === 1) return "rock";
  if (choice === 2) return "paper";
  return "scissor";
}

function getHumanChoice() {
  const input = prompt(
    "1 = rock\n2 = paper\n3 = scissors\n4 = reset score\n5 = end game",
  );
  if (input === null) return 5; // Cancel ends the game
  return Number(input); // convert string to number
}

function getComputerChoice() {
  return turnChoiceToText(Math.floor(Math.random() * 3) + 1);
}

function showScore() {
  alert("your score: " + humanScore + "   computer's score: " + computerScore);
}

function restartGame() {
  humanScore = 0;
  computerScore = 0;
}

function endGame() {
  alert("game over");
  showScore();
}

function playRound(human, computer) {
  const result = "you chose " + human + " and computer chose " + computer;

  if (human === computer) {
    alert(result + ", it's a draw");
  } else if (
    (human === "rock" && computer === "scissor") ||
    (human === "paper" && computer === "rock") ||
    (human === "scissor" && computer === "paper")
  ) {
    alert(result + ", you won");
    humanScore++;
  } else {
    alert(result + ", you lost");
    computerScore++;
  }
  showScore();
}

function play() {
  while (true) {
    const choice = getHumanChoice();

    if (choice === 5) {
      endGame();
      break;
    } else if (choice === 4) {
      restartGame();
      showScore();
    } else if (choice === 1 || choice === 2 || choice === 3) {
      playRound(turnChoiceToText(choice), getComputerChoice());
    } else {
      alert("no such option");
    }
  }
}

play();
