const buttons = document.querySelectorAll('button.btn-game');
let message = '';
let humanScore = 0;
let computerScore = 0;

let humanSelection;
let computerSelection;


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

// Logic for one round of game play
function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        message = "It's a tie.";
    }
    else {
            switch (humanChoice) {
                case "rock":
                    if (computerChoice == 'paper') {
                        computerScore += 1;
                        message = "You lose! Paper beats rock.";
                    }
                    else {
                        humanScore += 1;
                        message = "You win! Rock beats scissors.";
                    }
                    break;
                case "paper":
                    if (computerChoice == 'rock') {
                        humanScore += 1;
                        message = "You win! Paper beats rock.";
                    }
                    else {
                        computerScore += 1;
                        message = "You lose! Scissors beats paper.";
                    }
                    break;
                case "scissors":
                    if (computerChoice == 'rock') {
                        computerScore += 1;
                        message = "You lose! Rock beats scissors.";
                    }
                    else {
                        humanScore += 1;
                        message = "You win! Scissors beats paper."
                    }
                    break;    

            }
    }
    let choiceDisplay = document.querySelector("#choices");
    choiceDisplay.textContent = "Your Choice: " + humanChoice + " — " + " Computer Choice: " + computerChoice;

    let scoreMessage = document.querySelector("#messageArea");
    scoreMessage.textContent = message;

    let scoreTotal = document.querySelector("#scoreArea");
    scoreTotal.textContent = "You: " + humanScore + " — " + " Computer: " + computerScore;

}

//Display message when a final score of 5 is reached
function displayFinalScore(roundHumanScore, roundComputerScore) {
    const container = document.querySelector("#container");
    const finalScoreMessage = document.createElement("div");

    if (roundHumanScore == 5 || roundComputerScore == 5) {
        container.appendChild(finalScoreMessage);
        finalScoreMessage.classList.add("winner");
    }

    if (roundHumanScore == 5) {
        finalScoreMessage.textContent = "You win!";        
    }
    else if (roundComputerScore == 5) {
        finalScoreMessage.textContent = "Computer wins!"
    }
};

buttons.forEach((button) => {
    button.addEventListener("click", () =>{
        humanSelection = button.id;
        computerSelection = getComputerChoice();
        console.log(button.id + " choice")
        playRound(humanSelection, computerSelection);
        displayFinalScore(humanScore, computerScore);
    });
});

