let countOfRounds = 0;

let game = {
    playerScore: 0,
    computerScore: 0
}

function rockPaperScissors(playerChoice) {
    countOfRounds += 1

    const choices = ["rock", "paper", "scissors"]
    const computerChoice = choices[Math.floor(Math.random() * 3)]


    let round = {
        playerChoice: playerChoice,
        computerChoice: computerChoice,
        point: "",
    }

    let message = "";

    if((round.playerChoice === "scissors" && round.computerChoice === "paper") ||
    (round.playerChoice === "paper" && round.computerChoice === "rock") ||
    (round.playerChoice === "rock" && round.computerChoice === "scissors")) {
        game.playerScore += 1
        round.point = "player"
        message = `Player gets the point! ${round.playerChoice} beats ${round.computerChoice}.`
    }
    else if((round.computerChoice === "scissors" && round.playerChoice === "paper") ||
    (round.computerChoice === "paper" && round.playerChoice === "rock") ||
    (round.computerChoice === "rock" && round.playerChoice === "scissors")) {
        game.computerScore += 1
        round.point = "computer"
        message = `Computer gets the point! ${round.computerChoice} beats ${round.playerChoice}.`
    }
    else {
        round.point = "tie"
        message = `It's a tie. You both chose ${round.playerChoice}.`
    }

    game[`round${countOfRounds}`] = round
    return message
}

function hasGameEnded() {
    if (scores.player === 3 || scores.computer === 3) {
        console.log("Game over")
        for (let i=0;i<choices.length;i++) {
            choices[i].setAttribute("disabled", "")
        }
        winLabel.style.display = "block"
        winLabel.textContent = `Player scored ${game.playerScore}. Computer scored ${game.computerScore}.`
        resetBtn.style.display = "block"
        countOfRounds = 0
        game = {
            playerScore: 0,
            computerScore: 0
        }
    }
    
}
function displayResult(result) {
    // disable button interactions while computer chooses
    for (let i=0;i<choices.length;i++) {
        choices[i].setAttribute("disabled", "")
    }
    resultElement.textContent = "Computer is choosing..."
    // wait 1.8 seconds before displaying result and re-enabling buttons
    setTimeout(function() {
        resultElement.textContent = result;
        for (let i=0;i<choices.length;i++) {
            choices[i].removeAttribute("disabled")
        }
        computerScoreElement.textContent = game.computerScore
        playerScoreElement.textContent = game.playerScore
        hasGameEnded()
    }, 1800)
    
    
}

// get all elements with class choice
const choices = document.querySelectorAll(".choice")
const resultElement = document.getElementById("result")
const winLabel = document.getElementById("win-label")
const resetBtn = document.getElementById("reset")
const computerScoreElement = document.getElementById("computer-score")
const playerScoreElement = document.getElementById("player-score")

// add EventListener to each element in the NodeList
for (let i=0;i<choices.length;i++) {
    choices[i].addEventListener("click", () => {
    result = rockPaperScissors(choices[i].id);
    displayResult(result)
})
}

resetBtn.addEventListener("click", () => {
    scores.computer = scores.player = 0
    computerScoreElement.textContent = playerScoreElement.textContent = "0"
    resultElement.textContent = ""
    winLabel.style.display = resetBtn.style.display = "none"
    for (let i=0;i<choices.length;i++) {
        choices[i].removeAttribute("disabled")
    }
})
