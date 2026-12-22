// There's two players: human and computer. Computers moves will be randomized
// Human will choose their moves
// Computer's choice: randomly output rock, paper or scissors
// Human moves will work by prompting user

let btnContainer = document.querySelector(".btn-container");
const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");

const scoreContainer = document.querySelector(".score-container");
const scoreList = document.createElement("ul");
const score = document.createElement("li");
const scoreText = document.createElement("span");
scoreContainer.appendChild(scoreText);

const gameWindow = document.querySelector(".game-window");
const humanPickImage = document.createElement("img");
const computerPickImage = document.createElement("img");

const humanScoreContainer = document.createElement("span");
const computerScoreContainer = document.createElement("span");

gameWindow.appendChild(humanScoreContainer);
gameWindow.appendChild(humanPickImage);
gameWindow.appendChild(computerPickImage);

let moves = ["rock", "paper", "scissors"];

let gameRound = 0;
let humanScore = 0;
let computerScore = 0;

function getComputerChoice(arr) {
    let randomMove = Math.floor(Math.random() * arr.length);
    return arr[randomMove];
}

function getHumanChoice() {
    let humanChoice = prompt("Please, make you move: ").toLowerCase().trim();

    while (!moves.includes(humanChoice.toLowerCase().trim())) {
        humanChoice = prompt(
            "Try again! You have to type only rock, paper or scissors!",
        );
    }

    return humanChoice.toLowerCase();
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice == "rock" && computerChoice == "rock") {
        scoreText.textContent = `Round: ${gameRound}: ` + "It's a tie";
        console.log("It's a tie");
    } else if (humanChoice == "rock" && computerChoice == "paper") {
        scoreText.textContent =
            `Round: ${gameRound}: ` +
            "Computer won this round! Paper beats rock";
        console.log("Computer won this round! Paper beats rock");
        computerScore++;
    } else if (humanChoice == "rock" && computerChoice == "scissors") {
        scoreText.textContent =
            `Round: ${gameRound}: ` + "You won this round! Rock beats scissors";
        console.log("You won this round! Rock beats scissors");
        humanScore++;
    } else if (humanChoice == "paper" && computerChoice == "rock") {
        scoreText.textContent =
            `Round: ${gameRound}: ` + "You won this round! Paper beats rock";
        console.log("You won this round! Paper beats rock");
        humanScore++;
    } else if (humanChoice == "paper" && computerChoice == "paper") {
        scoreText.textContent = `Round: ${gameRound}: ` + "It's a tie";
        console.log("It's a tie");
    } else if (humanChoice == "paper" && computerChoice == "scissors") {
        scoreText.textContent =
            `Round: ${gameRound}: ` +
            "Computer won this round! Scissors beat paper";
        console.log("Computer won this round! Scissors beat paper");
        computerScore++;
    } else if (humanChoice == "scissors" && computerChoice == "rock") {
        scoreText.textContent =
            `Round: ${gameRound}: ` +
            "Computer won this round! Rock beats scissors";
        console.log("Computer won this round! Rock beats scissors");
        computerScore++;
    } else if (humanChoice == "scissors" && computerChoice == "paper") {
        scoreText.textContent =
            `Round: ${gameRound}: ` + "You won this round! Scissors beat paper";
        console.log("You won this round! Scissors beat paper");
        humanScore++;
    } else if (humanChoice == "scissors" && computerChoice == "scissors") {
        scoreText.textContent = `Round: ${gameRound}: ` + "It's a tie";
        console.log("It's a tie!");
    }
}

btnContainer.addEventListener("click", (e) => {
    let target = e.target;
    let humanSelection;
    let computerSelection = getComputerChoice(moves);

    switch (target.id) {
        case "rock":
            humanSelection = target.id;
            humanPickImage.src = `img/${humanSelection}.png`;
            computerPickImage.src = `img/${computerSelection}.png`;
            playGame(humanSelection, computerSelection);
            break;
        case "paper":
            humanSelection = target.id;
            humanPickImage.src = `img/${humanSelection}.png`;
            computerPickImage.src = `img/${computerSelection}.png`;
            playGame(humanSelection, computerSelection);
            break;
        case "scissors":
            humanSelection = target.id;
            humanPickImage.src = `img/${humanSelection}.png`;
            computerPickImage.src = `img/${computerSelection}.png`;
            playGame(humanSelection, computerSelection);
            break;
    }
});

function playGame(humanSelection, computerSelection) {
    gameRound++;
    if (humanScore == 5 || computerScore == 5) {
        console.log("game over");
        if (humanScore > computerScore) {
            scoreText.textContent = `Congratulations! You are the winner, you got ${humanScore} points!`;
        } else
            scoreText.textContent = `GGs, game is over! Computer got ${computerScore}`;
        return;
    } else playRound(humanSelection, computerSelection);
}
