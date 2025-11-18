let coins = 0;
let level = 1;
let selectedCharacter = "hero1";

const coinsEl = document.getElementById("coins");
const levelEl = document.getElementById("level");
const quizPanel = document.getElementById("quiz-panel");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options");
const feedback = document.getElementById("feedback");
const levelComplete = document.getElementById("level-complete");

// ============================
// 1. GENERATOR SOAL OTOMATIS
// ============================

function generateQuestion(level) {
    // Contoh Kurikulum SD (Matematika & IPA)
    const mathQ = {
        text: `Berapa hasil dari ${level} + ${level * 2}?`,
        correct: (level + level * 2),
        options: [level + level*2, level+1, level+3, level*3]
    };

    const scienceQ = {
        text: "Apa yang dibutuhkan tumbuhan untuk fotosintesis?",
        correct: "Cahaya matahari",
        options: ["Cahaya matahari", "Garam", "Bensin", "Plastik"]
    };

    let questions = [mathQ, scienceQ];

    return questions[Math.floor(Math.random() * questions.length)];
}

// ============================
// 2. KARAKTER SELECT
// ============================

document.querySelectorAll(".char-card").forEach(card => {
    card.addEventListener("click", () => {
        let cost = card.dataset.cost;

        if (cost && coins < cost) {
            alert("Koin tidak cukup untuk membuka karakter ini!");
            return;
        }

        if (cost && coins >= cost && card.classList.contains("locked")) {
            coins -= cost;
            coinsEl.textContent = coins;
            card.classList.remove("locked");
        }

        document.querySelectorAll(".char-card").forEach(c => c.style.border = "none");
        card.style.border = "3px solid #ff5f8e";

        selectedCharacter = card.dataset.char;
    });
});

// ============================
// 3. START GAME
// ============================

document.getElementById("start-btn").onclick = () => {
    document.getElementById("character-select").classList.add("hidden");
    startQuiz();
};

// ============================
// 4. QUIZ SYSTEM
// ============================

function startQuiz() {
    quizPanel.classList.remove("hidden");
    levelComplete.classList.add("hidden");

    let q = generateQuestion(level);
    questionText.textContent = q.text;

    optionsContainer.innerHTML = "";
    feedback.textContent = "";

    q.options.sort(() => Math.random() - 0.5);

    q.options.forEach(option => {
        let btn = document.createElement("button");
        btn.textContent = option;
        btn.onclick = () => checkAnswer(option, q.correct);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selected, correct) {
    if (selected == correct) {
        feedback.textContent = "Benar! 🎉";
        coins += 10;
        coinsEl.textContent = coins;

        quizPanel.classList.add("hidden");
        levelComplete.classList.remove("hidden");
    } else {
        feedback.textContent = "Salah! Coba lagi 😢";
    }
}

document.getElementById("next-level-btn").onclick = () => {
    level++;
    levelEl.textContent = level;
    startQuiz();
};
