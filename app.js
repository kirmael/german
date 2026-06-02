let words = [];
let currentIndex = 0;
let results = [];

const TEST_SIZE = 50;

const startScreen = document.getElementById("start-screen");
const testScreen = document.getElementById("test-screen");
const resultScreen = document.getElementById("result-screen");

const wordElement = document.getElementById("word");
const answerInput = document.getElementById("answer");

const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

const scoreElement = document.getElementById("score");
const resultsBody = document.getElementById("results-body");

document
    .getElementById("start-btn")
    .addEventListener("click", startTest);

document
    .getElementById("next-btn")
    .addEventListener("click", nextWord);

answerInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        nextWord();
    }
});

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [array[i], array[j]] =
        [array[j], array[i]];
    }
}

async function startTest() {

    const setName =
        document.getElementById("language-set").value;

    try {

        const response =
            await fetch(setName + ".json");

        let allWords =
            await response.json();

        shuffle(allWords);

        words = allWords.slice(
            0,
            Math.min(TEST_SIZE, allWords.length)
        );

        currentIndex = 0;
        results = [];

        startScreen.classList.add("hidden");
        testScreen.classList.remove("hidden");

        showWord();

    } catch (error) {

        console.error(error);

        alert(
            "Failed to load vocabulary file."
        );
    }
}

function showWord() {

    const currentWord =
        words[currentIndex];

    wordElement.textContent =
        currentWord.question;

    answerInput.value = "";

    answerInput.focus();

    const progress =
        ((currentIndex + 1) /
        words.length) * 100;

    progressBar.style.width =
        progress + "%";

    progressText.textContent =
        (currentIndex + 1) +
        " / " +
        words.length;
}

function nextWord() {

    const userAnswer =
        answerInput.value.trim();

    results.push({
        question:
            words[currentIndex].question,

        userAnswer:
            userAnswer,

        correctAnswers:
            words[currentIndex].answers
    });

    currentIndex++;

    if (
        currentIndex >= words.length
    ) {
        finishTest();
    } else {
        showWord();
    }
}

function finishTest() {

    testScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    resultsBody.innerHTML = "";

    let correctCount = 0;

    results.forEach(function (item) {

        const isCorrect =
            item.correctAnswers.some(
                function(answer) {
                    return (
                        answer
                            .trim()
                            .toLowerCase() ===
                        item.userAnswer
                            .trim()
                            .toLowerCase()
                    );
                }
            );

        if (isCorrect) {
            correctCount++;
        }

        const row =
            document.createElement("tr");

        row.innerHTML =
            "<td>" + item.question + "</td>" +
            "<td>" + item.userAnswer + "</td>" +
            "<td>" + item.correctAnswers.join(", ") + "</td>" +
            "<td>" + (isCorrect ? "✅" : "❌") + "</td>";

        resultsBody.appendChild(row);
    });

    const percent =
        Math.round(
            (correctCount / results.length) * 100
        );

    scoreElement.textContent =
        "Result: " +
        correctCount +
        "/" +
        results.length +
        " (" +
        percent +
        "%)";
}