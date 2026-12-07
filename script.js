
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Dark and light theme
const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light");
}

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light");

    const theme = document.body.classList.contains("light")
        ? "light"
        : "dark";

    localStorage.setItem("portfolio-theme", theme);
});

// Automatic year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Scroll reveal animation
const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll(
    ".section, .skill-card, .project-card, .hero-content, .hero-card"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

// Project category filter
const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", function () {

        filterButtons.forEach(item =>
            item.classList.remove("active")
        );

        button.classList.add("active");

        const selected = button.dataset.filter;

        projectCards.forEach(card => {
            const category = card.dataset.category;

            card.hidden =
                selected !== "all" && selected !== category;
        });
    });
});

// Scroll progress and back to top
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", function () {
    backTop.classList.toggle("show", window.scrollY > 400);
});

backTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
