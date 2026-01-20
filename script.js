// Computer chooses a random number ONCE
let secret = Math.floor(Math.random() * 100) + 1;
let count = 0;

function checkGuess() {
    let guess = Number(document.getElementById("guess").value);
    let message = document.getElementById("message");
    let attempts = document.getElementById("attempts");

    if (!guess || guess < 1 || guess > 100) {
        message.innerHTML = "⚠️ Enter a number between 1 and 100";
        message.style.color = "red";
        return;
    }

    count++;

    if (guess === secret) {
        message.innerHTML = "🎉 Correct! You guessed the number!";
        message.style.color = "green";
        attempts.innerHTML = "Total Attempts: " + count;
    }
    else if (guess >= secret - 10 && guess <= secret + 10) {
        message.innerHTML = "🔥 Hot";
        message.style.color = "orange";
        attempts.innerHTML = "Attempts: " + count;
    }
    else {
        message.innerHTML = "❄️ Cold";
        message.style.color = "blue";
        attempts.innerHTML = "Attempts: " + count;
    }
}

function resetGame() {
    secret = Math.floor(Math.random() * 100) + 1;
    count = 0;
    document.getElementById("guess").value = "";
    document.getElementById("message").innerHTML = "";
    document.getElementById("attempts").innerHTML = "";
}
