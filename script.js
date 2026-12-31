// Dynamic Copyright Year

const currentYear = new Date().getFullYear();

document.getElementById("current-year").textContent = currentYear;

// Welcome Message in Console

console.log("Welcome to Rahul Mali's Portfolio!");

console.log("Portfolio Website Loaded Successfully!");

// Mobile Navigation Menu

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});