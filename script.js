
// LANGUAFY - LANGUAGE LEARNING APP

const vocabulary = {
    English: [
        { word: "Hello", meaning: "A greeting" },
        { word: "Beautiful", meaning: "Pleasant to look at" },
        { word: "Thank you", meaning: "An expression of gratitude" },
        { word: "Friend", meaning: "A person you like and trust" },
        { word: "Welcome", meaning: "A friendly greeting" }
    ],

    French: [
        { word: "Bonjour", meaning: "Hello / Good morning" },
        { word: "Merci", meaning: "Thank you" },
        { word: "Amour", meaning: "Love" },
        { word: "Ami", meaning: "Friend" },
        { word: "Belle", meaning: "Beautiful" }
    ],

    Japanese: [
        { word: "こんにちは", meaning: "Hello" },
        { word: "ありがとう", meaning: "Thank you" },
        { word: "愛", meaning: "Love" },
        { word: "友達", meaning: "Friend" },
        { word: "水", meaning: "Water" }
    ],

    Korean: [
        { word: "안녕하세요", meaning: "Hello" },
        { word: "감사합니다", meaning: "Thank you" },
        { word: "사랑", meaning: "Love" },
        { word: "친구", meaning: "Friend" },
        { word: "물", meaning: "Water" }
    ],

    Spanish: [
        { word: "Hola", meaning: "Hello" },
        { word: "Gracias", meaning: "Thank you" },
        { word: "Amor", meaning: "Love" },
        { word: "Amigo", meaning: "Friend" },
        { word: "Agua", meaning: "Water" }
    ],

    Tamil: [
        { word: "வணக்கம்", meaning: "Hello" },
        { word: "நன்றி", meaning: "Thank you" },
        { word: "அன்பு", meaning: "Love" },
        { word: "நண்பன்", meaning: "Friend" },
        { word: "தண்ணீர்", meaning: "Water" }
    ]
};

const questions = {
    English: [
        { q: "What is the meaning of Hello?", options: ["Goodbye", "A greeting", "Thank you", "Sorry"], answer: "A greeting" },
        { q: "What does Beautiful mean?", options: ["Angry", "Sad", "Pleasant to look at", "Tired"], answer: "Pleasant to look at" },
        { q: "Which word means gratitude?", options: ["Thank you", "Goodbye", "Friend", "Welcome"], answer: "Thank you" }
    ],

    French: [
        { q: "What does Bonjour mean?", options: ["Goodbye", "Hello", "Love", "Water"], answer: "Hello" },
        { q: "What does Merci mean?", options: ["Thank you", "Friend", "Beautiful", "Good night"], answer: "Thank you" },
        { q: "What does Amour mean?", options: ["Water", "Friend", "Love", "Hello"], answer: "Love" }
    ],

    Japanese: [
        { q: "What does こんにちは mean?", options: ["Hello", "Thank you", "Water", "Love"], answer: "Hello" },
        { q: "What does ありがとう mean?", options: ["Friend", "Thank you", "Goodbye", "Water"], answer: "Thank you" },
        { q: "What does 愛 mean?", options: ["Water", "Friend", "Love", "Hello"], answer: "Love" }
    ],

    Korean: [
        { q: "What does 안녕하세요 mean?", options: ["Thank you", "Hello", "Friend", "Love"], answer: "Hello" },
        { q: "What does 감사합니다 mean?", options: ["Water", "Love", "Thank you", "Goodbye"], answer: "Thank you" },
        { q: "What does 사랑 mean?", options: ["Friend", "Love", "Hello", "Water"], answer: "Love" }
    ],

    Spanish: [
        { q: "What does Hola mean?", options: ["Goodbye", "Love", "Hello", "Water"], answer: "Hello" },
        { q: "What does Gracias mean?", options: ["Thank you", "Friend", "Hello", "Love"], answer: "Thank you" },
        { q: "What does Amor mean?", options: ["Water", "Friend", "Love", "Hello"], answer: "Love" }
    ],

    Tamil: [
        { q: "What does வணக்கம் mean?", options: ["Thank you", "Hello", "Love", "Water"], answer: "Hello" },
        { q: "What does நன்றி mean?", options: ["Friend", "Love", "Thank you", "Goodbye"], answer: "Thank you" },
        { q: "What does அன்பு mean?", options: ["Water", "Hello", "Love", "Friend"], answer: "Love" }
    ]
};

// LOAD SAVED DATA

let saved = JSON.parse(localStorage.getItem("languafyData")) || {
    learned: [],
    correct: 0,
    streak: 1
};

let selectedLanguage = "English";
let cardIndex = 0;
let questionIndex = 0;
let score = 0;
let answered = false;
let translationVisible = false;

function saveData() {
    localStorage.setItem("languafyData", JSON.stringify(saved));
}

// LANGUAGE SELECTION

function chooseLanguage(language) {
    selectedLanguage = language;

    document.getElementById("languageSelect").value = language;

    cardIndex = 0;
    questionIndex = 0;
    score = 0;

    renderLessons();
    showFlashcard();
    startQuiz();

    document.getElementById("lessons").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("languageSelect").addEventListener("change", function () {
    chooseLanguage(this.value);
});

// LEVEL SELECTION

document.getElementById("levelSelect").addEventListener("change", function () {
    const level = this.value;

    document.querySelector("#lessonLanguage").textContent =
        selectedLanguage + " - " + level + " Vocabulary";

    alert("Your learning level is now " + level + "!");
});

// DAILY LESSONS

function renderLessons() {
    const words = vocabulary[selectedLanguage];

    document.getElementById("lessonLanguage").textContent =
        selectedLanguage + " Vocabulary";

    const grid = document.getElementById("vocabularyGrid");

    grid.innerHTML = "";

    words.forEach((item, index) => {
        const isLearned = saved.learned.includes(
            selectedLanguage + ":" + index
        );

        grid.innerHTML += `
            <div class="vocab-card">
                <span>📖</span>
                <h3>${item.word}</h3>
                <p>${item.meaning}</p>

                <button onclick="markLearned(${index})">
                    ${isLearned ? "✓ Learned" : "Mark as Learned"}
                </button>
            </div>
        `;
    });
}

// MARK WORDS AS LEARNED

function markLearned(index) {
    const key = selectedLanguage + ":" + index;

    if (!saved.learned.includes(key)) {
        saved.learned.push(key);
        saveData();
        renderLessons();
        updateDashboard();
    } else {
        alert("You have already learned this word!");
    }
}

// FLASHCARDS

function showFlashcard() {
    const words = vocabulary[selectedLanguage];

    document.getElementById("flashWord").textContent =
        words[cardIndex].word;

    document.getElementById("flashMeaning").textContent =
        translationVisible
            ? words[cardIndex].meaning
            : "Click below to reveal the translation.";

    document.getElementById("flipBtn").textContent =
        translationVisible ? "Hide Translation" : "Show Translation";

    document.getElementById("cardCounter").textContent =
        (cardIndex + 1) + " / " + words.length;
}

document.getElementById("flipBtn").addEventListener("click", function () {
    translationVisible = !translationVisible;
    showFlashcard();
});

document.getElementById("nextBtn").addEventListener("click", function () {
    cardIndex = (cardIndex + 1) % vocabulary[selectedLanguage].length;
    translationVisible = false;
    showFlashcard();
});

document.getElementById("prevBtn").addEventListener("click", function () {
    const total = vocabulary[selectedLanguage].length;

    cardIndex = (cardIndex - 1 + total) % total;
    translationVisible = false;
    showFlashcard();
});

// QUIZ SYSTEM

function startQuiz() {
    questionIndex = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    const quiz = questions[selectedLanguage];
    const current = quiz[questionIndex];

    answered = false;

    document.getElementById("questionNumber").textContent =
        "QUESTION " + (questionIndex + 1) + " / " + quiz.length;

    document.getElementById("quizScore").textContent =
        "Score: " + score;

    document.getElementById("questionText").textContent = current.q;

    document.getElementById("quizFeedback").textContent = "";

    document.getElementById("nextQuestionBtn").disabled = true;

    document.getElementById("nextQuestionBtn").textContent =
        questionIndex === quiz.length - 1
            ? "See My Result →"
            : "Next Question →";

    document.getElementById("quizProgress").style.width =
        (questionIndex / quiz.length * 100) + "%";

    const options = document.getElementById("quizOptions");

    options.innerHTML = "";

    current.options.forEach(option => {
        const button = document.createElement("button");

        button.className = "option-btn";
        button.textContent = option;

        button.addEventListener("click", () => checkAnswer(option, button));

        options.appendChild(button);
    });
}

function checkAnswer(option, button) {
    if (answered) return;

    answered = true;

    const current = questions[selectedLanguage][questionIndex];

    const allButtons = document.querySelectorAll(".option-btn");

    allButtons.forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === current.answer) {
            btn.classList.add("correct");
        }
    });

    if (option === current.answer) {
        score++;
        saved.correct++;

        document.getElementById("quizFeedback").textContent =
            "🎉 Correct! Great job!";

        document.getElementById("quizFeedback").style.color = "#39844e";
    } else {
        button.classList.add("wrong");

        document.getElementById("quizFeedback").textContent =
            "Not quite! Correct answer: " + current.answer;

        document.getElementById("quizFeedback").style.color = "#bd5555";
    }

    document.getElementById("quizScore").textContent =
        "Score: " + score;

    document.getElementById("nextQuestionBtn").disabled = false;

    saveData();
    updateDashboard();
}

document.getElementById("nextQuestionBtn").addEventListener("click", function () {
    if (!answered) return;

    if (questionIndex < questions[selectedLanguage].length - 1) {
        questionIndex++;
        showQuestion();
    } else {
        document.getElementById("quizProgress").style.width = "100%";

        document.getElementById("quizOptions").innerHTML = "";

        document.getElementById("questionText").textContent =
            "Quiz Completed! 🎉";

        document.getElementById("quizFeedback").textContent =
            "You scored " + score + " out of " +
            questions[selectedLanguage].length + "!";

        document.getElementById("questionNumber").textContent =
            "YOUR RESULT";

        document.getElementById("nextQuestionBtn").textContent =
            "Try Again";

        document.getElementById("nextQuestionBtn").disabled = false;

        this.onclick = function () {
            startQuiz();
            this.onclick = null;
        };
    }
});

// DASHBOARD

function updateDashboard() {
    document.getElementById("learnedCount").textContent =
        saved.learned.length;

    document.getElementById("quizCount").textContent =
        saved.correct;

    document.getElementById("streakCount").textContent =
        saved.streak;

    const totalWords = Object.values(vocabulary).reduce(
        (total, words) => total + words.length, 0
    );

    const percentage = Math.round(
        (saved.learned.length / totalWords) * 100
    );

    document.getElementById("overallBar").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "% completed";
}

// RESET PROGRESS

document.getElementById("resetBtn").addEventListener("click", function () {
    const confirmReset = confirm(
        "Are you sure you want to reset all your learning progress?"
    );

    if (confirmReset) {
        saved = {
            learned: [],
            correct: 0,
            streak: 1
        };

        saveData();
        renderLessons();
        updateDashboard();

        alert("Your learning progress has been reset!");
    }
});

// INITIALIZE APP

renderLessons();
showFlashcard();
startQuiz();
updateDashboard();
