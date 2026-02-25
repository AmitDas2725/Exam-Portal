// ================= BLOCK DIRECT ACCESS =================
if (
  localStorage.getItem("loggedIn") !== "true" ||
  localStorage.getItem("instructionsAccepted") !== "true"
) {
  window.location.href = "../htmlfile/login.html";
}

// ================= GET BUTTON =================
const startBtn = document.getElementById("startExamBtn");

// ================= ENABLE BUTTON AFTER 2 SECONDS =================
setTimeout(() => {
  startBtn.disabled = false;
}, 2000);

// ================= START EXAM =================
startBtn.addEventListener("click", function () {
  localStorage.setItem("systemCheckDone", "true");

  // ✅ direct navigation (no popup)
  window.location.href = "../htmlfile/aptitude.html";
});
