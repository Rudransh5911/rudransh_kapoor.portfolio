const entranceReveal = document.querySelector(".entrance-reveal");
const revealBars = document.querySelectorAll(".reveal-bar");

const animationDelay = 75;

if (entranceReveal && revealBars.length > 0 &&
    !sessionStorage.getItem("introPlayed") &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    revealBars.forEach((bar, index) => {
        bar.style.animationDelay = `${index * animationDelay}ms`;
    });

    entranceReveal.classList.add("is-active");

    revealBars[revealBars.length - 1].addEventListener(
        "animationend",
        () => {
            entranceReveal.remove();
        },
        { once: true }
    );

    sessionStorage.setItem("introPlayed", "true");
}