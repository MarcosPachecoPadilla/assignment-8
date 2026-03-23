console.log("script.js connected!");

let userAnswers = {};

let questionBlocks = document.querySelectorAll(".question-block");

questionBlocks.forEach(function (block) {
    let questionName = block.dataset.question;
    let buttons = block.querySelectorAll(".answer-btn");

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            buttons.forEach(function (btn) {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");
            userAnswers[questionName] = button.dataset.answer;

            console.log(userAnswers);
        });
    });
});

function displayResult() {
    let resultContainer = document.getElementById("result-container");
    let resultText = document.getElementById("result-text");

    if (!userAnswers.q1 || !userAnswers.q2 || !userAnswers.q3 || !userAnswers.q4) {
        resultContainer.style.display = "block";
        resultText.textContent = "Please answer every question before checking your result.";
        return;
    }

    let shooterCount = 0;
    let playmakerCount = 0;
    let defenderCount = 0;

    for (let key in userAnswers) {
        if (userAnswers[key] === "shooter") {
            shooterCount++;
        } else if (userAnswers[key] === "playmaker") {
            playmakerCount++;
        } else if (userAnswers[key] === "defender") {
            defenderCount++;
        }
    }

    resultContainer.style.display = "block";

    if (shooterCount >= playmakerCount && shooterCount >= defenderCount) {
        resultText.textContent = "You are a Shooter! You love scoring, confidence, and big moments.";
    } else if (playmakerCount >= shooterCount && playmakerCount >= defenderCount) {
        resultText.textContent = "You are a Playmaker! You like helping teammates and controlling the game.";
    } else {
        resultText.textContent = "You are a Defender! You bring energy, toughness, and make winning plays.";
    }
}

document.getElementById("show-result").addEventListener("click", displayResult);