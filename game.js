// Get a random number from 1-3 and assign to computer
function getComputerChoice() {
   let roll = Math.floor(Math.random() * 3);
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

// Get the user choice
function getHumanChoice() {
    let choice = prompt("Please enter rock, paper or scissors: ");
    return choice.toLowerCase();
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let humanSelection;
    let computerSelection;

    // Logic for one round of game play
    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log(`It's a tie.`)
        }
        else {
            switch (humanChoice) {
                case "rock":
                    if (computerChoice == 'paper') {
                        computerScore += 1;
                        console.log("You lose! Paper beats rock.");
                    }
                    else {
                        humanScore += 1;
                        console.log("You win! Rock beats scissors.");
                    }
                    break;
                case "paper":
                    if (computerChoice == 'rock') {
                        humanScore += 1;
                        console.log("You win! Paper beats rock.");
                    }
                    else {
                        computerScore += 1;
                        console.log("You lose! Scissors beats paper.");
                    }
                    break;
                case "scissors":
                    if (computerChoice == 'rock') {
                        computerScore += 1;
                        console.log("You lose! Rock beats scissors.");
                    }
                    else {
                        humanScore += 1;
                        console.log("You win! Scissors beats paper.");
                    }
                    break;    

            }
        }
    }

    // Play 5 rounds
    for (let i=0; i < 5; i++) {
        humanSelection = getHumanChoice();
        computerSelection = getComputerChoice();

        console.log(`Human: ${humanSelection} - Computer: ${computerSelection}`);

        playRound(humanSelection, computerSelection);
    }

    console.log(`FINAL SCORE - Human: ${humanScore} Computer: ${computerScore}`);

}

playGame();
