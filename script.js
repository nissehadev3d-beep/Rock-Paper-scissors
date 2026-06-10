let humanScore = 0;
let computerScore = 0;
let currentRound = 1;
const maxRounds = 5;

function getComputerChoice() {
    let roll = Math.random();
    if (roll < 0.33) {
        return "rock";
    } else if (roll < 0.66) {
        return "paper";
    } else {
        return "scissors";
    }
}

function playRound(humanChoice, computerChoice) {
    const statusDisplay = document.querySelector("#game-status");

    if (humanChoice === computerChoice) {
        statusDisplay.innerHTML = `It's a tie round! <br> Both chose ${humanChoice}.`;
        statusDisplay.style.color = "inherit";
        return "tie";
    }

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        statusDisplay.innerHTML = `You win this round! <br> ${humanChoice} beats ${computerChoice}.`;
        statusDisplay.style.color = "#2ecc71";
        humanScore = humanScore + 1;
        return "human";
    } else {
        statusDisplay.innerHTML = `Computer wins this round! <br> ${computerChoice} beats ${humanChoice}.`;
        statusDisplay.style.color = "#e74c3c";
        computerScore = computerScore + 1;
        return "computer";
    }
}

const textInputField = document.querySelector("#user-input");
const playRoundButton = document.querySelector("#play-btn");
const roundCounterUI = document.querySelector("#round-counter");
const playerScoreUI = document.querySelector("#player-score-ui");
const computerScoreUI = document.querySelector("#computer-score-ui");
const statusDisplay = document.querySelector("#game-status");

playRoundButton.addEventListener("click", function() {
    if (currentRound > maxRounds) {
        alert("The match is complete! Refresh the browser page to start a new tournament.");
        return;
    }

    let rawInput = textInputField.value;
    let cleanHumanChoice = rawInput.toLowerCase();

    if (cleanHumanChoice !== "rock" && cleanHumanChoice !== "paper" && cleanHumanChoice !== "scissors") {
        alert("Invalid text value entry. Please type exactly 'rock', 'paper', or 'scissors'.");
        return;
    }

    let computerSelection = getComputerChoice();
    playRound(cleanHumanChoice, computerSelection);

    playerScoreUI.textContent = humanScore;
    computerScoreUI.textContent = computerScore;
    textInputField.value = "";

    if (currentRound === maxRounds) {
        roundCounterUI.textContent = "Match Finished!";
        playRoundButton.disabled = true;
        playRoundButton.style.backgroundColor = "#ccc";
        playRoundButton.style.cursor = "not-allowed";

        if (humanScore > computerScore) {
            statusDisplay.innerHTML += "<br><br>🏆 MATCH OVER: YOU ARE THE CHAMPION!";
            statusDisplay.style.color = "#2ecc71";
        } else if (computerScore > humanScore) {
            statusDisplay.innerHTML += "<br><br>🤖 MATCH OVER: THE COMPUTER WINS.";
            statusDisplay.style.color = "#e74c3c";
        } else {
            statusDisplay.innerHTML += "<br><br>🤝 MATCH OVER: OVERALL DRAW TIE!";
            statusDisplay.style.color = "#9cc4e4";
        }
        
        currentRound = currentRound + 1;
    } else {
        currentRound = currentRound + 1;
        roundCounterUI.textContent = "Round: " + currentRound + " / 5";
    }
});