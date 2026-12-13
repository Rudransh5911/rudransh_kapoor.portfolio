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

/* ==========================================================
   GRAVITY COLLAPSE
   ========================================================== */

const gravityTrigger = document.querySelector("#gravity-trigger");

let gravityActive = false;

gravityTrigger.addEventListener("click", function () {

    if (gravityActive || typeof Matter === "undefined") {
        return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    gravityActive = true;

    const { Engine, Runner, Bodies, Composite, Body, Events } = Matter;

    const engine = Engine.create();
    const runner = Runner.create();

    const width = window.innerWidth;
    const height = window.innerHeight;

    engine.gravity.y = 1;

    // Create invisible ground and walls
    const ground = Bodies.rectangle(
        width / 2, height + 25, width, 50,
        { isStatic: true }
    );

    const leftWall = Bodies.rectangle(
        -25, height / 2, 50, height * 3,
        { isStatic: true }
    );

    const rightWall = Bodies.rectangle(
        width + 25, height / 2, 50, height * 3,
        { isStatic: true }
    );

    Composite.add(engine.world, [
        ground, leftWall, rightWall
    ]);

    const elements = document.querySelectorAll(`
        .hero__name,
        .hero__avatar,
        .hero__tagline,
        .hero__terminal,
        .hero__intro,
        .section__heading,
        .skills__list span,
        .education__item
    `);

    const objects = [];

    elements.forEach(function (element) {

        const rect = element.getBoundingClientRect();

        // Only animate elements visible on screen
        if (rect.top < 0 || rect.bottom > height ||
            rect.width === 0 || rect.height === 0) {
            return;
        }

        const clone = element.cloneNode(true);

        clone.setAttribute("aria-hidden", "true");
        clone.inert = true;

        Object.assign(clone.style, {
            position: "fixed",
            left: `${rect.left}px`,
            top: `${rect.top}px`,
            width: `${rect.width}px`,
            height: `${rect.height}px`,
            margin: "0",
            boxSizing: "border-box",
            zIndex: "9998",
            pointerEvents: "none",
            transition: "none"
        });

        document.body.appendChild(clone);

        const originalVisibility = element.style.visibility;

        element.style.visibility = "hidden";

        const options = {
            restitution: 0.35,
            friction: 0.5,
            frictionAir: 0.015
        };

        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        const body = element.classList.contains("hero__avatar")
            ? Bodies.circle(x, y, rect.width / 2, options)
            : Bodies.rectangle(x, y, rect.width, rect.height, options);

        Body.setAngularVelocity(
            body, (Math.random() - 0.5) * 0.04
        );

        Composite.add(engine.world, body);

        objects.push({
            element,
            clone,
            body,
            rect,
            originalVisibility
        });
    });

    Events.on(engine, "afterUpdate", function () {

        objects.forEach(function (object) {

            const x = object.body.position.x - object.rect.width / 2;
            const y = object.body.position.y - object.rect.height / 2;

            object.clone.style.left = `${x}px`;
            object.clone.style.top = `${y}px`;

            object.clone.style.transform =
                `rotate(${object.body.angle}rad)`;
        });
    });

    Runner.run(runner, engine);

    // Restore the website after five seconds
    setTimeout(function () {

        Runner.stop(runner);

        objects.forEach(function (object) {

            object.clone.style.transition = "all 1s ease";

            object.clone.style.left = `${object.rect.left}px`;
            object.clone.style.top = `${object.rect.top}px`;
            object.clone.style.transform = "rotate(0rad)";
        });

        setTimeout(function () {

            objects.forEach(function (object) {
                object.clone.remove();
                object.element.style.visibility =
                    object.originalVisibility;
            });

            Composite.clear(engine.world, false);
            Engine.clear(engine);

            gravityActive = false;

        }, 1100);

    }, 5000);
});

/* ==========================================================
   SITE ZERO THUMBNAIL
   ========================================================== */

const gamePreview = document.querySelector("#game-preview");

const gameMessages = [
    "Exploring the island...",
    "Coconut discovered.",
    "Monster encountered!",
    "Monster defeated.",
    "Searching for the boat...",
    "Escape boat discovered!"
];

let messageIndex = 0;

if (gamePreview &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    setInterval(function () {
        messageIndex = (messageIndex + 1) % gameMessages.length;
        gamePreview.textContent = gameMessages[messageIndex];
    }, 2000);

}

const avatarTrigger = document.querySelector("#avatar-trigger");

if (avatarTrigger) {
    avatarTrigger.addEventListener("click", () => {
        const active = avatarTrigger.classList.toggle("is-active");

        avatarTrigger.setAttribute("aria-pressed", String(active));
    });

    avatarTrigger.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "mouse") {
            avatarTrigger.classList.remove("is-active");
            avatarTrigger.setAttribute("aria-pressed", "false");
        }
    });
}