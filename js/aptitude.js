// ================= BLOCK SKIPPING =================
if (localStorage.getItem("systemCheckDone") !== "true") {
  window.location.href = "../htmlfile/login.html";
}

// ================= TIMER =================
let totalTime = 15 * 60;
const timerElement = document.getElementById("timer");

const timerInterval = setInterval(() => {
  const minutes = Math.floor(totalTime / 60);
  const seconds = totalTime % 60;

  timerElement.textContent =
    `Time Left: ${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

  totalTime--;

  if (totalTime < 0) {
    clearInterval(timerInterval);
    endTestDueToTime();
  }
}, 1000);

// ================= QUESTIONS =================

const questions = [
  { question: "What is 15 + 25 ?", options: ["30","35","40","45"], answer: 2 },
  { question: "What is the square of 6 ?", options: ["12","24","36","48"], answer: 2 },
  { question: "If x = 5, what is 2x + 3 ?", options: ["10","11","13","15"], answer: 2 },
  { question: "What is 20% of 200 ?", options: ["20","30","40","50"], answer: 2 },
  { question: "Which number is the smallest?", options: ["-2","0","5","10"], answer: 0 },
  { question: "What is 9 × 7 ?", options: ["56","63","72","81"], answer: 1 }
];

// ================= VARIABLES =================
let currentIndex = 0;
let score = 0;
let selectedAnswer = null;

const questionText = document.getElementById("questionText");
const optionsDiv = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

// ================= LOAD QUESTION =================
function loadQuestion() {
  const q = questions[currentIndex];
  questionText.textContent = `Q${currentIndex + 1}. ${q.question}`;
  optionsDiv.innerHTML = "";
  selectedAnswer = null;
  nextBtn.disabled = true;

  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = function () {
      selectedAnswer = index;
      nextBtn.disabled = false;
    };
    optionsDiv.appendChild(btn);
  });
}

// ================= NEXT BUTTON =================
nextBtn.onclick = function () {
  if (selectedAnswer === questions[currentIndex].answer) {
    score++;
  }

  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    finishTest();
  }
};

// ================= FINISH =================
function finishTest() {
  clearInterval(timerInterval);
  localStorage.setItem("aptitudeScore", score);
  localStorage.setItem("aptitudeDone", "true");
  alert("Aptitude completed. Moving to Coding.");
  window.location.href = "../htmlfile/coding.html";
}

function endTestDueToTime() {
  localStorage.setItem("aptitudeScore", score);
  localStorage.setItem("aptitudeDone", "true");
  alert("Time up. Moving to Coding.");
  window.location.href = "../htmlfile/coding.html";
}

// ================= START =================
loadQuestion();
