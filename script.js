// There's two players: human and computer. Computers moves will be randomized
// Human will choose their moves
// Computer's choice: randomly output rock, paper or scissors
// Human moves will work by prompting user

let moves = ["rock", "paper", "scissors"];

let humanScore = 0;
let computerScore = 0;

function getComputerChoice(moves) {
    let randomMove = Math.floor(Math.random() * moves.length);
    return moves[randomMove];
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

console.log(getComputerChoice(moves));
console.log(getHumanChoice());
