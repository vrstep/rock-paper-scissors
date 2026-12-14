// There's two players: human and computer. Computers moves will be randomized
// Human will choose their moves
// Computer's choice: randomly output rock, paper or scissors
// Human moves will work by prompting user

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
        console.log("It's a tie");
    } else if (humanChoice == "rock" && computerChoice == "paper") {
        console.log("Computer wins! Paper beats rock");
        computerScore++;
    } else if (humanChoice == "rock" && computerChoice == "scissors") {
        console.log("You win! Rocks beats scissors");
        humanScore++;
    } else if (humanChoice == "paper" && computerChoice == "rock") {
        console.log("You win! Paper beats rock");
        humanScore++;
    } else if (humanChoice == "paper" && computerChoice == "paper") {
        console.log("It's a tie");
    } else if ((humanChoice = "paper" && computerChoice == "scissors")) {
        console.log("Computer wins! Paper beats scissors");
        computerScore++;
    } else if (humanChoice == "scissors" && computerChoice == "rock") {
        console.log("Computer wins! Scissors beat scissors");
        computerScore++;
    } else if (humanChoice == "scissors" && computerChoice == "paper") {
        console.log("You win! Scissors beat paper");
        humanScore++;
    } else if (humanChoice == "scissors" && computerChoice == "scissors") {
        console.log("It's a tie!");
    }
}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice(moves);

console.log(humanSelection);
console.log(computerSelection);

// console.log(getHumanChoice());
// console.log(playRound(humanSelection, computerSelection));
