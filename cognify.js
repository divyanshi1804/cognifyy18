const words = ["Apple", "River", "Chair", "Moon", "Book"];

function startTest() {
    const wordBox = document.getElementById("wordBox");
    const answerSection = document.getElementById("answerSection");
    const result = document.getElementById("result");

    result.textContent = "";
    answerSection.classList.add("hidden");

    wordBox.textContent = words.join(", ");

    setTimeout(() => {
        wordBox.textContent = "";
        answerSection.classList.remove("hidden");
    }, 6000);
}

function checkAnswer() {
    const userAns = document.getElementById("userAnswer").value.split(",").map(w => w.trim().toLowerCase());
    const correct = words.map(w => w.toLowerCase());

    let score = 0;
    userAns.forEach(word => {
        if (correct.includes(word)) score++;
    });

    document.getElementById("result").textContent = 
        `You remembered ${score} out of ${words.length} words.`;
}

function scrollToTest() {
    document.getElementById("test").scrollIntoView({ behavior: "smooth" });
}
const API_BASE = "http://localhost:3000/api";
window.addEventListener("DOMContentLoaded", loadContent);

