// block direct access
if (localStorage.getItem("loggedIn") !== "true") {
  window.location.href = "../htmlfile/login.html";
}

const checkbox = document.getElementById("acceptRules");
const proceedBtn = document.getElementById("proceedBtn");

// restore state
if (localStorage.getItem("instructionsAccepted") === "true") {
  checkbox.checked = true;
  proceedBtn.disabled = false;
}

// checkbox logic
checkbox.addEventListener("change", function () {
  proceedBtn.disabled = !this.checked;
  localStorage.setItem("instructionsAccepted", this.checked);
});

// proceed
proceedBtn.addEventListener("click", function () {
  if (!checkbox.checked) return;
  window.location.href = "../htmlfile/system-check.html";
});
