// Declaring as constant increases readibility and performance if used repeatedly
const darkModeToggle = document.getElementById("darkmode-toggle");
const htmlClass = document.documentElement.classList;

darkModeToggle.addEventListener("click", () => {
  htmlClass.toggle("darkmode");
});
