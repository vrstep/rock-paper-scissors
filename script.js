// There's two players: human and computer. Computers moves will be randomized
// Human will choose their moves
// Computer's choice: randomly output rock, paper or scissors
// Human moves will work by prompting user

let btnContainer = document.querySelector(".btn-container");
const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");

const resultContainer = document.querySelector(".result-container");
const scoreList = document.createElement("ul");
const score = document.createElement("li");
const resultText = document.createElement("span");
resultContainer.appendChild(resultText);

const gameWindow = document.querySelector(".game-window");
const imageContainer = document.querySelector(".image-container");
const scoreContainer = document.querySelector(".score-container");
const humanPickImage = document.createElement("img");
const computerPickImage = document.createElement("img");

let humanScoreContainer = document.createElement("span");
let computerScoreContainer = document.createElement("span");

imageContainer.appendChild(humanPickImage);
imageContainer.appendChild(computerPickImage);
scoreContainer.appendChild(humanScoreContainer);
scoreContainer.appendChild(computerScoreContainer);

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

humanScoreContainer.textContent = "You: " + 0;
computerScoreContainer.textContent = "Computer: " + 0;

function playRound(humanChoice, computerChoice) {
    if (humanChoice == "rock" && computerChoice == "rock") {
        resultText.textContent = `Round: ${gameRound}: ` + "It's a tie";
        console.log("It's a tie");
    } else if (humanChoice == "rock" && computerChoice == "paper") {
        resultText.textContent =
            `Round: ${gameRound}: ` +
            "Computer won this round! Paper beats rock";
        console.log("Computer won this round! Paper beats rock");
        computerScoreContainer.textContent = "Computer: " + ++computerScore;
    } else if (humanChoice == "rock" && computerChoice == "scissors") {
        resultText.textContent =
            `Round: ${gameRound}: ` + "You won this round! Rock beats scissors";
        console.log("You won this round! Rock beats scissors");
        humanScoreContainer.textContent = "You: " + ++humanScore;
    } else if (humanChoice == "paper" && computerChoice == "rock") {
        resultText.textContent =
            `Round: ${gameRound}: ` + "You won this round! Paper beats rock";
        console.log("You won this round! Paper beats rock");
        humanScoreContainer.textContent = "You: " + ++humanScore;
    } else if (humanChoice == "paper" && computerChoice == "paper") {
        resultText.textContent = `Round: ${gameRound}: ` + "It's a tie";
        console.log("It's a tie");
    } else if (humanChoice == "paper" && computerChoice == "scissors") {
        resultText.textContent =
            `Round: ${gameRound}: ` +
            "Computer won this round! Scissors beat paper";
        console.log("Computer won this round! Scissors beat paper");
        computerScoreContainer.textContent = "Computer: " + ++computerScore;
    } else if (humanChoice == "scissors" && computerChoice == "rock") {
        resultText.textContent =
            `Round: ${gameRound}: ` +
            "Computer won this round! Rock beats scissors";
        console.log("Computer won this round! Rock beats scissors");
        computerScoreContainer.textContent = "Computer: " + ++computerScore;
    } else if (humanChoice == "scissors" && computerChoice == "paper") {
        resultText.textContent =
            `Round: ${gameRound}: ` + "You won this round! Scissors beat paper";
        console.log("You won this round! Scissors beat paper");
        humanScoreContainer.textContent = "You: " + ++humanScore;
    } else if (humanChoice == "scissors" && computerChoice == "scissors") {
        resultText.textContent = `Round: ${gameRound}: ` + "It's a tie";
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
            resultText.textContent = `Congratulations! You are the winner, you got ${humanScore} points!`;
        } else
            resultText.textContent = `GGs, game is over! Computer got ${computerScore}`;
        return;
    } else playRound(humanSelection, computerSelection);
    if (humanScore == 5 || computerScore == 5) {
        if (humanScore > computerScore) {
            resultText.textContent = `Congratulations! You are the winner, you got ${humanScore} points!`;
        } else
            resultText.textContent = `GGs, game is over! Computer got ${computerScore}`;
    }
}
