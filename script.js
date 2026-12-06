// Dark Mode / Light Mode
function changeMode() {
    document.body.classList.toggle("dark-mode");
}

// Display current date and time
function displayDate() {
    let date = new Date();
    document.getElementById("date").innerHTML = date.toLocaleString();
}

// Display welcome message
function welcomeMessage() {
    alert("Welcome to my Resume and Bio-data Website!");
}