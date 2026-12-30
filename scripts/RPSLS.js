// This code file is for the variant, Rock Paper Scissors Lizard Spock
let countOfRounds = 0;

let game = {
    playerScore: 0,
    computerScore: 0
}

let roundsDisabled = false

const verbs = {
    // each object within this object contains the verb for when each item wins/loses
    "rock": {
        "scissors": "crushes",
        "paper": "is covered by",
        "lizard": "crushes",
        "spock": "is vaporised by"
    },
    "paper": {
        "rock": "covers",
        "scissors": "is cut by",
        "spock": "disproves",
        "lizard": "is eaten by"
    },
    "scissors": {
        "paper": "cuts",
        "rock": "crushed by",
        "lizard": "decapitates",
        "spock": "is smashed by"
    },
    "lizard": {
        "spock": "poisons",
        "paper": "eats",
        "rock": "is crushed by",
        "scissors": "is decapitated by"
    },
    "spock": {
        "scissors": "smashes",
        "rock": "vaporises",
        "paper": "is disproved by",
        "lizard": "is poisoned by"
    }
}

function getVerb(playerChoice, computerChoice) {
    return verbs[playerChoice][computerChoice]
}

const emojis = {
    "rock": "🪨",
    "scissors": "✂️",
    "paper": "📄",
    "lizard": "🦎",
    "spock": "🖖"
}

function emojify(choice) {
    choiceText = choice.split("")
    choiceText[0] = choiceText[0].toUpperCase()
    choiceText = choiceText.join("")
    return `${emojis[choice]} ${choiceText}`
}

function rockPaperScissorsLizardSpock(playerChoice) {
    countOfRounds += 1

    const choices = ["rock", "paper", "scissors", "lizard", "spock"]
    const computerChoice = choices[Math.floor(Math.random() * 3)]


    let round = {
        playerChoice: playerChoice,
        computerChoice: computerChoice,
        point: "",
    }

    let message = "";

    if((round.playerChoice === "scissors" && round.computerChoice === "paper") ||
    (round.playerChoice === "paper" && round.computerChoice === "rock") ||
    (round.playerChoice === "rock" && round.computerChoice === "lizard") ||
    (round.playerChoice === "lizard" && round.computerChoice === "spock") ||
    (round.playerChoice === "spock" && round.computerChoice === "scissors") ||
    (round.playerChoice === "scissors" && round.computerChoice === "lizard") ||
    (round.playerChoice === "paper" && round.computerChoice === "spock") ||
    (round.playerChoice === "spock" && round.computerChoice === "rock") ||
    (round.playerChoice === "rock" && round.computerChoice === "scissors")) {
        game.playerScore += 1
        round.point = "player"
        message = `You won this round. ${emojify(round.playerChoice)} ${getVerb(round.playerChoice, round.computerChoice)} ${emojify(round.computerChoice)}.`
    }
    else if((round.computerChoice === "scissors" && round.playerChoice === "paper") ||
    (round.computerChoice === "paper" && round.playerChoice === "rock") ||
    (round.computerChoice === "rock" && round.playerChoice === "lizard") ||
    (round.computerChoice === "lizard" && round.playerChoice === "spock") ||
    (round.computerChoice === "spock" && round.playerChoice === "scissors") ||
    (round.computerChoice === "scissors" && round.playerChoice === "lizard") ||
    (round.computerChoice === "paper" && round.playerChoice === "spock") ||
    (round.computerChoice === "spock" && round.playerChoice === "rock") ||
    (round.computerChoice === "rock" && round.playerChoice === "scissors")) {
        game.computerScore += 1
        round.point = "computer"
        message = `You lost this round. ${emojify(round.playerChoice)} ${getVerb(round.playerChoice, round.computerChoice)} ${emojify(round.computerChoice)}.`
    }
    else {
        round.point = "tie"
        message = `It's a tie. You both chose ${round.playerChoice}.`
    }

    game[`round${countOfRounds}`] = round
    return message
}

function endGame() {
    console.log("Game ended.")
    roundsDisabled = true
    winLabel.hidden = false
    winLabel.textContent = `Player scored ${game.playerScore}. Computer scored ${game.computerScore}.`
    resetBtn.hidden = false
    exportBtn.hidden = false
    
}

function displayResult(result) {
    // disable button interactions while computer chooses
    roundsDisabled = true
    resultElement.textContent = "Computer is choosing..."
    // wait 1 second before displaying result and re-enabling buttons
    setTimeout(function() {
        resultElement.textContent = result;
        computerScoreElement.textContent = game.computerScore
        playerScoreElement.textContent = game.playerScore
        console.group(`ROUND ${countOfRounds}`)
        console.dir(game)
        console.log(`Round ${countOfRounds} has ended.`)
        console.groupEnd()
        if (game.playerScore === 3 || game.computerScore === 3) {
            endGame()
        } else {
            roundsDisabled = false
        }
    }, 1000)
    
    
}

function startNewRound(choice) {
    if (!roundsDisabled) {
        result = rockPaperScissorsLizardSpock(choice)
        displayResult(result)
    }
}

// get all elements with class choice
const choices = document.querySelectorAll(".choice")
const resultElement = document.getElementById("result")
const exportElement = document.getElementById("export-result")
const winLabel = document.getElementById("win-label")
const resetBtn = document.getElementById("reset")
const exportBtn = document.getElementById("export")
const computerScoreElement = document.getElementById("computer-score")
const playerScoreElement = document.getElementById("player-score")

// add EventListener to each element in the NodeList
for (let i=0;i<choices.length;i++) {
    choices[i].addEventListener("click", () => {
        startNewRound(choices[i].id)
    })
}

resetBtn.addEventListener("click", () => {
    game.computerScore = game.playerScore = 0
    computerScoreElement.textContent = playerScoreElement.textContent = "0"
    resultElement.textContent = ""
    winLabel.hidden = true
    resetBtn.hidden = true
    exportBtn.hidden = true
    exportElement.hidden = true
    countOfRounds = 0
    game = {
        playerScore: 0,
        computerScore: 0
    }
    roundsDisabled = false
})

exportBtn.addEventListener("click", () => {
    exportElement.hidden = false
    exportElement.textContent = JSON.stringify(game, null, " ")
})

document.addEventListener("keydown", (e) => {
    console.log(e.key)
    switch (e.key.toUpperCase()) {
        case "R":
            startNewRound("rock")
            break;
        case "P":
            startNewRound("paper")
            break;
        case "S":
            startNewRound("scissors")
            break;
        case "L":
            startNewRound("lizard")
            break;
        case "K":
            startNewRound("spock")
            break;
    }
})