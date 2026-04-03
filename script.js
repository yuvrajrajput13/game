let userScore = 0;
let computerScore = 0;

let xp = Number(localStorage.getItem("xp")) || 0;
let bestScore = Number(localStorage.getItem("bestScore")) || 0;

const xpEl = document.getElementById("xp");
const bestScoreEl = document.getElementById("bestScore");
const userScoreEl = document.getElementById("userScore");
const computerScoreEl = document.getElementById("computerScore");
const userChoiceEl = document.getElementById("userChoice");
const computerChoiceEl = document.getElementById("computerChoice");
const resultEl = document.getElementById("result");

xpEl.innerText = xp;
bestScoreEl.innerText = bestScore;

function playGame(userChoice) {
    const choices = ["rock", "paper", "scissors"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let resultText = "";

    if (userChoice === computerChoice) {
        resultText = "🤝 Draw";
        resultEl.style.background = "rgba(255,255,255,0.7)";
        resultEl.style.color = "black";
    } 
    else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        resultText = "🎉 You Win";
        userScore++;
        xp += 10;

        resultEl.style.color = "#c8f7c5";
        resultEl.style.background = "#146c2e";
    } 
    else {
        resultText = "💻 Computer Wins";
        computerScore++;

        resultEl.style.color = "#ffd6d6";
        resultEl.style.background = "#b00020";
    }

    if (userScore > bestScore) {
        bestScore = userScore;
    }

    localStorage.setItem("xp", xp);
    localStorage.setItem("bestScore", bestScore);

    xpEl.innerText = xp;
    bestScoreEl.innerText = bestScore;

    userChoiceEl.innerText = `You: ${userChoice}`;
    computerChoiceEl.innerText = `Computer: ${computerChoice}`;
    resultEl.innerText = resultText;

    userScoreEl.innerText = userScore;
    computerScoreEl.innerText = computerScore;

    if (userScore === 5) {
        showPopup("🏆 You Won the Match!");
    }

    if (computerScore === 5) {
        showPopup("💻 Computer Won the Match!");
    }
}

function showPopup(message) {
    const popup = document.getElementById("popup");
    popup.innerText = message;
    popup.classList.remove("hidden");

    setTimeout(() => {
        popup.classList.add("hidden");
    }, 2000);
}

function resetGame() {
    userScore = 0;
    computerScore = 0;

    userScoreEl.innerText = 0;
    computerScoreEl.innerText = 0;

    userChoiceEl.innerText = "You: -";
    computerChoiceEl.innerText = "Computer: -";

    resultEl.innerText = "Choose your move";
    resultEl.style.background = "rgba(255,255,255,0.7)";
    resultEl.style.color = "black";
}

document.getElementById("themeToggle").onclick = () => {
    document.body.classList.toggle("dark");
};