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

// Project highlights carousel

const carousel = document.querySelector(".projects__carousel");
const projectCards = document.querySelectorAll(".project-card");
const prevProject = document.querySelector("#prev-project");
const nextProject = document.querySelector("#next-project");
const projectCounter = document.querySelector("#current-project");

if (carousel && projectCards.length && prevProject &&
    nextProject && projectCounter) {

    let currentProject = 0;

    function showProject() {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        carousel.scrollTo({
            left: currentProject * carousel.clientWidth,
            behavior: reducedMotion ? "instant" : "smooth"
        });
    }

    nextProject.addEventListener("click", () => {
        currentProject =
            (currentProject + 1) % projectCards.length;

        showProject();
    });

    prevProject.addEventListener("click", () => {
        currentProject =
            (currentProject - 1 + projectCards.length)
            % projectCards.length;

        showProject();
    });

    // Update counter when swiping on mobile

    carousel.addEventListener("scroll", () => {
        const visibleProject = Math.round(
            carousel.scrollLeft / carousel.clientWidth
        );

        projectCounter.textContent =
            String(visibleProject + 1).padStart(2, "0");
    });

    carousel.addEventListener("scrollend", () => {
        currentProject = Math.round(
            carousel.scrollLeft / carousel.clientWidth
        );
    });
}