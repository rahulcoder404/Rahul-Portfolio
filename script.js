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
// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    "section, .skill-card, .project-card, .detail-box, .contact-card"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-active");

                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.10,
        rootMargin: "0px 0px -30px 0px"
    }
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});