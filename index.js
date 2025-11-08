const buttons = document.querySelectorAll('button');
const resultE1 = document.getElementById('result');
const userScoreEl = document.getElementById('user-score');
const computerScoreEl = document.getElementById('computer-score');
let playerScore = 0;
let computerScore = 0;

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const result = playRound(btn.id, computerPlay());
        // resultE1.textContent = result;
    });
});

function computerPlay() {
    const gameArray = ['rock', 'paper', 'scissors'];
    const randomchoice = Math.floor(Math.random() * gameArray.length);
    return gameArray[randomchoice];  
}

function playRound(playerSelection, computerSelection) {
    playerSelection = playerSelection.toLowerCase();
    if (playerSelection === computerSelection) {
        return "It's a tie!";
    } else if (
        (playerSelection === 'rock' && computerSelection === 'scissors') ||
        (playerSelection === 'paper' && computerSelection === 'rock') ||
        (playerSelection === 'scissors' && computerSelection === 'paper')
    ) {
        playerScore++;
        userScoreEl.textContent = playerScore;
        // return `You win! ${playerSelection} beats ${computerSelection}`;
        resultE1.textContent = `You win! ${playerSelection} beats ${computerSelection}`;
    } else {
        computerScore++;
        computerScoreEl.textContent = computerScore;
        // return `You lose! ${computerSelection} beats ${playerSelection}`;
        resultE1.textContent = `You lose! ${computerSelection} beats ${playerSelection}`;
    }
}
