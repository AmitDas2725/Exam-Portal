function login(event) {
  event.preventDefault();   // stop refresh
  localStorage.setItem("loggedIn", "true");
  window.location.href = "../htmlfile/index.html";
}
