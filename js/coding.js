// ================= BLOCK SKIPPING =================
if (localStorage.getItem("aptitudeDone") !== "true") {
  window.location.href = "../htmlfile/login.html";
}

// ================= CODING QUESTIONS =================
const codingQuestions = [
  { question: "Write a program to check whether a number is prime." },
  { question: "Write a program to reverse a string." }
];

// ================= VARIABLES =================
let currentCodeIndex = 0;
const answers = [];

const questionEl = document.getElementById("codingQuestion");
const codeArea = document.getElementById("codeArea");
const nextBtn = document.getElementById("nextCodeBtn");
const languageSelect = document.getElementById("languageSelect");

// ================= LANGUAGE TEMPLATES =================
const templates = {
  c: `#include <stdio.h>

int main() {
    // write your code here
    return 0;
}`,
  cpp: `#include <iostream>
using namespace std;

int main() {
    // write your code here
    return 0;
}`,
  java: `class Main {
    public static void main(String[] args) {
        // write your code here
    }
}`
};

// ================= LOAD QUESTION =================
function loadCodingQuestion() {
  questionEl.textContent =
    `Q${currentCodeIndex + 1}. ${codingQuestions[currentCodeIndex].question}`;

  // Load previous answer if exists
  if (answers[currentCodeIndex]) {
    codeArea.value = answers[currentCodeIndex].code;
    languageSelect.value = answers[currentCodeIndex].language;
  } else {
    codeArea.value = templates[languageSelect.value];
  }
}

// ================= LANGUAGE CHANGE =================
languageSelect.addEventListener("change", function () {
  codeArea.value = templates[this.value];
});

// ================= NEXT =================
nextBtn.onclick = function () {
  // Save code + language
  answers[currentCodeIndex] = {
    language: languageSelect.value,
    code: codeArea.value
  };

  currentCodeIndex++;

  if (currentCodeIndex < codingQuestions.length) {
    loadCodingQuestion();
  } else {
    localStorage.setItem("codingAnswers", JSON.stringify(answers));
    localStorage.setItem("codingDone", "true");
    window.location.href = "../htmlfile/result.html";
  }
};

// ================= START =================
loadCodingQuestion();
