// There's two players: human and computer. Computers moves will be randomized
// Human will choose their moves
// Computer's choice: randomly output rock, paper or scissors
// Create array

let moves = ["rock", "paper", "scissors"];

function getComputerChoice(moves) {
    let randomMove = Math.floor(Math.random() * moves.length);
    return moves[randomMove];
}

console.log(getComputerChoice(moves));
