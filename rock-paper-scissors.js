let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  loses: 0,
  ties: 0,
};

updateScore();

function pickComputerMove() {
  const randomNumber = Math.random();

  let computerMove = "";

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = "rock";
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = "paper";
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = "scissors";
  }

  return computerMove;
}

function playGame(playerMove) {
  const computerMove = pickComputerMove();
  let result = "";

  if (playerMove === "rock") {
    if (computerMove === "rock") {
      result = "Tie.";
    } else if (computerMove === "paper") {
      result = "Lose.";
    } else if (computerMove === "scissors") {
      result = "Win.";
    }
  }

  if (playerMove === "paper") {
    if (computerMove === "rock") {
      result = "Win.";
    } else if (computerMove === "paper") {
      result = "Tie.";
    } else if (computerMove === "scissors") {
      result = "Lose.";
    }
  }

  if (playerMove === "scissors") {
    if (computerMove === "rock") {
      result = "Lose.";
    } else if (computerMove === "paper") {
      result = "Win.";
    } else if (computerMove === "scissors") {
      result = "Tie.";
    }
  }

  if (result === "Win.") {
    score.wins += 1;
  } else if (result === "Lose.") {
    score.loses += 1;
  } else if (result === "Tie.") {
    score.ties += 1;
  }

  localStorage.setItem("score", JSON.stringify(score));

  updateScore();

  document.querySelector(".gameMove").innerHTML =
    `You picked <img src="imags/${playerMove}-emoji.png" class="move-icon"> . Computer picked <img src="imags/${computerMove}-emoji.png" class="move-icon"> `;

  document.querySelector(".gameResult").innerHTML = `You ${result}`;
}
function updateScore() {
  document.querySelector(".scoreGame").innerHTML =
    `Wins: ${score.wins}, Losses: ${score.loses}, Ties: ${score.ties}`;
}
