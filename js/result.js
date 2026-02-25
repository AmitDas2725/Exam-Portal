// block direct access
if (
  localStorage.getItem("aptitudeDone") !== "true" ||
  localStorage.getItem("codingDone") !== "true"
) {
  window.location.href = "../htmlfile/login.html";
}

// get stored values
const total = localStorage.getItem("totalAptitudeQuestions");
const attempted = localStorage.getItem("attemptedAptitude");
const correct = localStorage.getItem("aptitudeScore");

// calculate marks (1 mark per correct)
const marks = correct;

// show values on page
document.getElementById("total").innerText = total ?? 0;
document.getElementById("attempted").innerText = attempted ?? 0;
document.getElementById("correct").innerText = correct ?? 0;
document.getElementById("marks").innerText = marks ?? 0;

// finish button
function finishExam() {
  localStorage.clear();
  window.location.href = "../htmlfile/login.html";
}
