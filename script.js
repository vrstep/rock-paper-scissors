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
        scoreText.textContent = "It's a tie";
        console.log("It's a tie");
    } else if (humanChoice == "rock" && computerChoice == "paper") {
        scoreText.textContent = "Computer wins! Paper beats rock";
        console.log("Computer wins! Paper beats rock");
        computerScore++;
    } else if (humanChoice == "rock" && computerChoice == "scissors") {
        scoreText.textContent = "You win! Rock beats scissors";
        console.log("You win! Rock beats scissors");
        humanScore++;
    } else if (humanChoice == "paper" && computerChoice == "rock") {
        scoreText.textContent = "You win! Paper beats rock";
        console.log("You win! Paper beats rock");
        humanScore++;
    } else if (humanChoice == "paper" && computerChoice == "paper") {
        scoreText.textContent = "It's a tie";
        console.log("It's a tie");
    } else if (humanChoice == "paper" && computerChoice == "scissors") {
        scoreText.textContent = "Computer wins! Scissors beat paper";
        console.log("Computer wins! Scissors beat paper");
        computerScore++;
    } else if (humanChoice == "scissors" && computerChoice == "rock") {
        scoreText.textContent = "Computer wins! Rock beats scissors";
        console.log("Computer wins! Rock beats scissors");
        computerScore++;
    } else if (humanChoice == "scissors" && computerChoice == "paper") {
        scoreText.textContent = "You win! Scissors beat paper";
        console.log("You win! Scissors beat paper");
        humanScore++;
    } else if (humanChoice == "scissors" && computerChoice == "scissors") {
        scoreText.textContent = "It's a tie";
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

// function playGame(humanSelection, computerSelection) {
//     while (humanScore <= 5 || computerScore <= 5) {
//         playRound(humanSelection, computerSelection);
//     }
//     if (humanScore > computerScore) {
//         console.log(`Human is the winner! You got ${humanScore} points`);
//     } else console.log(`Computer is the winner! Computer got ${computerScore}`);
// }

// console.log(playGame());

// console.log(getHumanChoice());
// console.log(playRound(humanSelection, computerSelection));
