const btn = document.getElementById("welcomeBtn");
const msg = document.getElementById("message");

btn.addEventListener("click", function () {
  msg.textContent = "أهلاً بك في صفحتي! نورت الموقع 🌟";
  document.body.style.backgroundColor = "#e8f1f2";
});