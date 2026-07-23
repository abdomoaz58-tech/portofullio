const themeToggleBtn = document.getElementById("theme-toggle");
const body = document.body;

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  body.setAttribute("data-theme", "dark");
  themeToggleBtn.innerText = "☀️";
}

themeToggleBtn.addEventListener("click", () => {
  if (body.getAttribute("data-theme") === "dark") {
    body.removeAttribute("data-theme");
    localStorage.setItem("portfolio-theme", "light");
    themeToggleBtn.innerText = "🌙";
  } else {
    body.setAttribute("data-theme", "dark");
    localStorage.setItem("portfolio-theme", "dark");
    themeToggleBtn.innerText = "☀️";
  }
});