let humanScore = 0;
let computerScore = 0;

function getRandomInt() {
  return Math.floor(Math.random() * 3);
}

function getComputerChoice() {
   let roll = getRandomInt();
   function compChoice() {
    if (roll == 0) {
        return "rock";
    }
    else if (roll == 1) {
        return "paper";
    }
    else {
        return "scissors";
    }
   }

   return compChoice();
}

function getHumanChoice() {
    let choice = prompt("Please enter rock, paper or scissors: ");
    return choice.toLowerCase();
}

function playRound(humanChoice, computerChoice) {
    switch (humanChoice) {
        case "rock":
            if (computerChoice == 'rock') {
                console.log("Rock and rock. It's a draw.")
            }
            else if (computerChoice == 'paper') {
                computerScore = ++computerScore;
                console.log("You lose! Paper beats rock.");
                return computerScore;
            }
            else {
                humanScore = ++humanScore;
                console.log("You win! Rock beats scissors.");
                return humanScore;
            }
            break;
        case "paper":
            if (computerChoice == 'paper') {
                console.log("Paper and paper. It's a draw.")
            }
            else if (computerChoice == 'rock') {
                humanScore = ++humanScore;
                console.log("You win! Paper beats rock.");
                return humanScore;
            }
            else {
                computerScore = ++computerScore;
                console.log("You lose! Scissors beats paper.");
                return computerScore;
            }
            break;
        case "scissors":
            if (computerChoice == 'scissors') {
                console.log("Scissors and scissors. It's a draw.");
            }
            else if (computerChoice == 'rock') {
                computerScore = ++computerScore;
                console.log("You lose! Rock beats scissors.");
                return computerScore;
            }
            else {
                humanScore = ++humanScore;
                console.log("You win! Scissors beats paper.");
                return humanScore;
            }
            break;    

    }
    console.log("human: " + humanScore + "computer: " + computerScore);
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);


console.log('computer: ' + computerSelection);
console.log('human:' + humanSelection)
console.log("human: " + humanScore + "computer: " + computerScore);
//