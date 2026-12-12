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

// Initialize social icons
if (typeof lucide !== "undefined") {
    lucide.createIcons();
}

// Interactive whoami button
const whoamiButton = document.querySelector("#whoami");
const heroIntro = document.querySelector("#hero-intro");

if (whoamiButton && heroIntro) {
    const originalIntro = heroIntro.textContent.trim();
    let isRevealed = false;

    whoamiButton.addEventListener("click", () => {
        if (isRevealed) {
            heroIntro.textContent = originalIntro;
        } else {
            heroIntro.textContent =
                "rudransh kapoor / cst student / curious human / always learning.";
        }

        isRevealed = !isRevealed;
    });
}