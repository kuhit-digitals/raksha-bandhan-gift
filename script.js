/* ========================================
   ELEMENTS
======================================== */

const nameForm = document.getElementById("name-form");

const nameInput = document.getElementById("sister-name");

const inputError = document.getElementById("input-error");

const welcomeScreen = document.getElementById("welcome-screen");

const giftScreen = document.getElementById("gift-screen");

const letterScreen = document.getElementById("letter-screen");

const nameDisplay = document.getElementById("name-display");

const letterName = document.getElementById("letter-name");

const giftBox = document.getElementById("gift-box");

const restartButton = document.getElementById("restart-button");


/* ========================================
   STATE
======================================== */

let sisterName = "";


/* ========================================
   SHOW SCREEN
======================================== */

function showScreen(screenToShow) {

    const screens = [
        welcomeScreen,
        giftScreen,
        letterScreen
    ];

    screens.forEach(screen => {

        screen.hidden = screen !== screenToShow;

        screen.classList.toggle(
            "active",
            screen === screenToShow
        );

    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* ========================================
   NAME FORM
======================================== */

nameForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const enteredName = nameInput.value.trim();


    // Validation

    if (!enteredName) {

        inputError.textContent =
            "Please enter your name.";

        nameInput.focus();

        return;
    }


    if (enteredName.length < 2) {

        inputError.textContent =
            "Please enter a valid name.";

        nameInput.focus();

        return;
    }


    // Clear error

    inputError.textContent = "";


    // Capitalize first letter

    sisterName =
        enteredName.charAt(0).toUpperCase() +
        enteredName.slice(1);


    // Insert name

    nameDisplay.textContent = sisterName;

    letterName.textContent = sisterName;


    // Move to gift screen

    showScreen(giftScreen);

});


/* ========================================
   GIFT BOX
======================================== */

giftBox.addEventListener("click", function () {

    // Prevent clicking multiple times

    if (giftBox.classList.contains("opening")) {
        return;
    }


    giftBox.classList.add("opening");

    giftBox.setAttribute(
        "aria-expanded",
        "true"
    );


    // Wait for animation

    setTimeout(() => {

        showScreen(letterScreen);

    }, 850);

});


/* ========================================
   RESTART
======================================== */

restartButton.addEventListener("click", function () {

    // Reset state

    sisterName = "";

    nameInput.value = "";

    inputError.textContent = "";


    // Reset gift

    giftBox.classList.remove("opening");

    giftBox.setAttribute(
        "aria-expanded",
        "false"
    );


    // Go back

    showScreen(welcomeScreen);

    nameInput.focus();

});

/* =====================================================
   RAKSHA BANDHAN — EXTRA ANIMATION LAYER
   Self-contained animation system
===================================================== */

(function () {

    const rbLayer =
        document.getElementById("rb-animation-layer");

    if (!rbLayer) return;


    /* =================================================
       HELPERS
    ================================================= */

    function random(min, max) {
        return Math.random() * (max - min) + min;
    }


    function removeAfter(element, duration) {
        setTimeout(() => {
            element.remove();
        }, duration);
    }


    /* =================================================
       FLOATING HEART
    ================================================= */

    function createHeart() {

        const heart =
            document.createElement("span");

        heart.className = "rb-heart";

        heart.style.left =
            `${random(5, 95)}%`;

        heart.style.bottom =
            `${random(-5, 10)}%`;

        heart.style.setProperty(
            "--rb-drift",
            `${random(-80, 80)}px`
        );

        const duration =
            random(4, 7);

        heart.style.setProperty(
            "--rb-duration",
            `${duration}s`
        );

        heart.style.transform =
            `scale(${random(0.6, 1.2)}) rotate(45deg)`;

        rbLayer.appendChild(heart);

        removeAfter(
            heart,
            duration * 1000
        );
    }


    /* =================================================
       BACKGROUND HEART STREAM
    ================================================= */

    function startHeartStream() {

        setInterval(() => {

            createHeart();

        }, 1100);

    }


    /* =================================================
       SPARKLE
    ================================================= */

    function createSparkle() {

        const sparkle =
            document.createElement("span");

        sparkle.className =
            "rb-sparkle";

        sparkle.style.left =
            `${random(5, 95)}%`;

        sparkle.style.top =
            `${random(10, 90)}%`;

        const duration =
            random(1.5, 3);

        sparkle.style.setProperty(
            "--rb-duration",
            `${duration}s`
        );

        rbLayer.appendChild(sparkle);

        removeAfter(
            sparkle,
            duration * 1000
        );
    }


    function startSparkles() {

        setInterval(() => {

            createSparkle();

        }, 700);

    }


    /* =================================================
       PETAL
    ================================================= */

    function createPetal() {

        const petal =
            document.createElement("span");

        petal.className =
            "rb-petal";

        petal.style.left =
            `${random(0, 100)}%`;

        petal.style.top =
            "-30px";

        petal.style.setProperty(
            "--rb-drift",
            `${random(-120, 120)}px`
        );

        const duration =
            random(6, 10);

        petal.style.setProperty(
            "--rb-duration",
            `${duration}s`
        );

        rbLayer.appendChild(petal);

        removeAfter(
            petal,
            duration * 1000
        );
    }


    /* =================================================
       NAME REVEAL EFFECT
    ================================================= */

    function nameRevealEffect() {

        const nameElement =
            document.getElementById(
                "name-display"
            );

        if (!nameElement) return;

        const rect =
            nameElement.getBoundingClientRect();


        for (let i = 0; i < 10; i++) {

            const sparkle =
                document.createElement("span");

            sparkle.className =
                "rb-name-sparkle";

            sparkle.style.left =
                `${rect.left + random(0, rect.width)}px`;

            sparkle.style.top =
                `${rect.top + random(0, rect.height)}px`;

            sparkle.style.background =
                "#d9a441";

            sparkle.style.borderRadius =
                "50%";

            sparkle.style.animationDelay =
                `${random(0, 0.35)}s`;

            document.body.appendChild(
                sparkle
            );

            removeAfter(
                sparkle,
                1300
            );
        }

    }


    /* =================================================
       GIFT CELEBRATION
    ================================================= */

    function giftCelebration() {

        const gift =
            document.getElementById(
                "gift-box"
            );

        if (!gift) return;

        const rect =
            gift.getBoundingClientRect();

        const centerX =
            rect.left + rect.width / 2;

        const centerY =
            rect.top + rect.height / 2;


        for (let i = 0; i < 35; i++) {

            const particle =
                document.createElement("span");

            particle.className =
                "rb-particle";

            particle.style.left =
                `${centerX}px`;

            particle.style.top =
                `${centerY}px`;


            const angle =
                random(0, Math.PI * 2);

            const distance =
                random(70, 190);

            const x =
                Math.cos(angle) * distance;

            const y =
                Math.sin(angle) * distance;


            particle.style.setProperty(
                "--rb-x",
                `${x}px`
            );

            particle.style.setProperty(
                "--rb-y",
                `${y}px`
            );

            particle.style.setProperty(
                "--rb-rotation",
                `${random(-360, 360)}deg`
            );

            particle.style.setProperty(
                "--rb-duration",
                `${random(0.8, 1.5)}s`
            );


            const shapes = [
                "#e96b8a",
                "#d9a441",
                "#9f4162",
                "#f3b6c7"
            ];

            particle.style.background =
                shapes[
                    Math.floor(
                        random(0, shapes.length)
                    )
                ];


            rbLayer.appendChild(
                particle
            );

            removeAfter(
                particle,
                1600
            );
        }


        /* Extra hearts */

        for (let i = 0; i < 8; i++) {

            setTimeout(() => {

                createHeart();

            }, i * 80);

        }

    }


    /* =================================================
       DETECT PAGE CHANGES
    ================================================= */

    const observer =
        new MutationObserver(() => {

            const giftScreen =
                document.getElementById(
                    "gift-screen"
                );

            if (
                giftScreen &&
                !giftScreen.hidden
            ) {

                nameRevealEffect();

            }

        });


    observer.observe(
        document.body,
        {
            attributes: true,
            subtree: true,
            attributeFilter: ["hidden"]
        }
    );


    /* =================================================
       GIFT CLICK DETECTION
    ================================================= */

    const giftBox =
        document.getElementById(
            "gift-box"
        );

    if (giftBox) {

        giftBox.addEventListener(
            "click",
            () => {

                giftCelebration();

            }
        );

    }


    /* =================================================
       START AMBIENT ANIMATIONS
    ================================================= */

    startHeartStream();

    startSparkles();


    /* =================================================
       PETALS — START SLOWLY
    ================================================= */

    setTimeout(() => {

        setInterval(() => {

            createPetal();

        }, 1800);

    }, 2000);

})();