var button = document.getElementById("toggle");

// Set the button text according to the current theme
function updateButtonText() {
  if (document.body.classList.contains("dark")) {
    button.textContent = "Light mode";
  } else {
    button.textContent = "Dark mode";
  }
}

// When the page opens or refreshes: apply the saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
updateButtonText();

// When the button is clicked: toggle the theme and save it
button.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }

  updateButtonText();
});
