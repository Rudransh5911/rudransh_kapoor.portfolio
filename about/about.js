// Initialize Lucide icons
if (typeof lucide !== "undefined") {
    lucide.createIcons();
}

// Respect reduced motion preferences
const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// Reveal sections on scroll
const sections = document.querySelectorAll(".about__reveal");

if (!reducedMotion && "IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.remove("is-hidden");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    sections.forEach((section) => {
        section.classList.add("is-hidden");
        observer.observe(section);
    });
}

// Smooth scrolling
document.querySelector(".about__scroll").addEventListener("click", (event) => {
    event.preventDefault();

    document.querySelector("#about-me").scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth"
    });
});

// Back to top
document.querySelector(".about__back-top").addEventListener("click", (event) => {
    event.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth"
    });
});