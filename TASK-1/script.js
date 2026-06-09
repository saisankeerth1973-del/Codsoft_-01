// Welcome Message
window.onload = function() {
    alert("Welcome to My Portfolio Website!");
};

// Resume Button Click
document.addEventListener("DOMContentLoaded", function() {
    const resumeLink = document.querySelector("#resume a");

    resumeLink.addEventListener("click", function() {
        alert("Resume Download Started!");
    });
});