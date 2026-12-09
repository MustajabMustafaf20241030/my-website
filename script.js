
// Find the heading element
const heading = document.getElementById("welcome-heading");

// Find the button element
const button = document.getElementById("change-heading");

// Add click event to the button
button.addEventListener("click", function () {

    // Change the heading text
    heading.textContent = "Welcome to My Updated Portfolio";

});

