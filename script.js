// Plant Buddy JavaScript

const plant = document.getElementById("plant");
const mood = document.getElementById("mood");
const quote = document.getElementById("quote");
const progressBar = document.getElementById("progress-bar");

const waterCountText = document.getElementById("waterCount");
const growthLevelText = document.getElementById("growthLevel");

const waterBtn = document.getElementById("waterBtn");
const sunBtn = document.getElementById("sunBtn");
const growBtn = document.getElementById("growBtn");
const quoteBtn = document.getElementById("quoteBtn");
const themeBtn = document.getElementById("themeBtn");
const resetBtn = document.getElementById("resetBtn");

// Quotes
const quotes = [
    "Grow through what you go through. 🌱",
    "Every flower blooms in its own time. 🌸",
    "Keep growing, no matter how slow. 🍃",
    "Nature never hurries, yet everything is accomplished. 🌿",
    "Small roots become mighty trees. 🌳",
    "Bloom with grace. 🌼",
    "You are growing even when you don't notice. 💚"
];

// Plant stages
const stages = [
    "🌱",
    "🌿",
    "🪴",
    "🌳",
    "🌸"
];

let waterCount = Number(localStorage.getItem("waterCount")) || 0;
let growth = Number(localStorage.getItem("growth")) || 1;
let progress = Number(localStorage.getItem("progress")) || 10;

// Load saved data
updateUI();

function updateUI() {

    waterCountText.innerText = waterCount;
    growthLevelText.innerText = growth;

    progressBar.style.width = progress + "%";

    plant.innerHTML = stages[growth - 1];

    localStorage.setItem("waterCount", waterCount);
    localStorage.setItem("growth", growth);
    localStorage.setItem("progress", progress);

}

// Water Button
waterBtn.onclick = function () {

    waterCount++;

    mood.innerHTML = "😊 Happy";

    progress += 8;

    if (progress > 100)
        progress = 100;

    updateUI();

};

// Sunlight Button
sunBtn.onclick = function () {

    mood.innerHTML = "☀️ Enjoying Sunshine";

    plant.style.transform = "scale(1.15)";

    setTimeout(() => {

        plant.style.transform = "scale(1)";

    }, 300);

};

// Grow Button
growBtn.onclick = function () {

    if (growth < stages.length) {

        growth++;

        progress = 10;

        mood.innerHTML = "🌿 Growing";

    }
    else {

        mood.innerHTML = "🌸 Fully Grown!";

    }

    updateUI();

};

// Random Quote
quoteBtn.onclick = function () {

    const random = Math.floor(Math.random() * quotes.length);

    quote.innerHTML = quotes[random];

};

// Theme Toggle
themeBtn.onclick = function () {

    document.body.classList.toggle("dark");

};

// Reset
resetBtn.onclick = function () {

    if (confirm("Reset your Plant Buddy?")) {

        localStorage.clear();

        waterCount = 0;
        growth = 1;
        progress = 10;

        quote.innerHTML = "Every flower blooms at its own pace.";

        mood.innerHTML = "😊 Happy";

        updateUI();

    }

};

// Random mood every 10 seconds
const moods = [
    "😊 Happy",
    "💧 Needs Water",
    "😴 Sleeping",
    "🌞 Enjoying Sunshine",
    "🌿 Growing",
    "🌸 Blooming"
];

setInterval(() => {

    const random = Math.floor(Math.random() * moods.length);

    mood.innerHTML = moods[random];

}, 10000);

// Welcome quote
quote.innerHTML = quotes[Math.floor(Math.random() * quotes.length)];