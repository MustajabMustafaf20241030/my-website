
// Find the heading element
const heading = document.getElementById("welcome-heading");
const button = document.getElementById("change-heading");

button.addEventListener("click", function() {
    if (heading.textContent === "Welcome to My Portfolio") {
        heading.textContent = "Welcome to My Updated Portfolio!";
    } else {
        heading.textContent = "Welcome to My Portfolio";
    }
});