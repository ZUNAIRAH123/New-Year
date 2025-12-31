// Screen switch after 2 seconds
setTimeout(() => {
    document.getElementById("screen1").classList.add("hidden");
    document.getElementById("screen2").classList.remove("hidden");
    startCountdown();
}, 5000);

// Countdown function
let count = 3;

function startCountdown() {
    let countdownEl = document.getElementById("countdown");

    let timer = setInterval(() => {
        countdownEl.textContent = count;
        count--;

        if (count < 0) {
            clearInterval(timer);
            countdownEl.style.display = "none";
            show2026();
        }
    }, 1000);
}

// Show 2026 & stars
function show2026() {
    let year2026 = document.getElementById("year2026");
    year2026.style.opacity = "1";

    createStars();

    // Remove stars after 4 seconds
    setTimeout(() => {
        document.getElementById("stars").innerHTML = "";
    }, 4000);
}

// Create stars
function createStars() {
    let starsContainer = document.getElementById("stars");

    for (let i = 0; i < 150; i++) {
        let star = document.createElement("div");
        star.classList.add("star");
        star.style.top = Math.random() * 100 + "vh";
        star.style.left = Math.random() * 100 + "vw";
        star.style.animationDuration = (Math.random() * 2 + 1) + "s";
        starsContainer.appendChild(star);
    }
}
