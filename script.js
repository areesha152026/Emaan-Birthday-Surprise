document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // GET ALL SCREEN ELEMENTS
    // =====================================

    const screen1 = document.getElementById("screen1");
    const screen2 = document.getElementById("screen2");
    const screen3 = document.getElementById("screen3");
    const screen4 = document.getElementById("screen4");
    const screen5 = document.getElementById("screen5");
    const screen6 = document.getElementById("screen6");


    // =====================================
    // GET ALL BUTTON ELEMENTS
    // =====================================

    const openHeart = document.getElementById("openHeart");
    const nextToLetter = document.getElementById("nextToLetter");
    const openEnvelope = document.getElementById("openEnvelope");
    const letsCelebrate = document.getElementById("letsCelebrate");
    const startCelebration = document.getElementById("startCelebration");

    const lightCandle = document.getElementById("lightCandle");
    const cutCake = document.getElementById("cutCake");
    const enjoyCake = document.getElementById("enjoyCake");


    // =====================================
    // SCREEN 1 TO SCREEN 2
    // OPEN HEART
    // =====================================

    openHeart.addEventListener("click", function () {

        screen1.style.display = "none";
        screen2.style.display = "flex";

    });


    // =====================================
    // SCREEN 2 TO SCREEN 3
    // CONTINUE TO ENVELOPE
    // =====================================

    nextToLetter.addEventListener("click", function () {

        screen2.style.display = "none";
        screen3.style.display = "flex";

    });


    // =====================================
    // SCREEN 3 TO SCREEN 4
    // OPEN ENVELOPE
    // =====================================

    openEnvelope.addEventListener("click", function () {

        screen3.style.display = "none";
        screen4.style.display = "flex";

    });


    // =====================================
    // SCREEN 4 TO SCREEN 5
    // LET'S CELEBRATE
    // =====================================

    letsCelebrate.addEventListener("click", function () {

        screen4.style.display = "none";
        screen5.style.display = "flex";

    });


    // =====================================
    // SCREEN 5 TO SCREEN 6
    // START CELEBRATION
    // =====================================

    startCelebration.addEventListener("click", function () {

        screen5.style.display = "none";
        screen6.style.display = "flex";

    });


    // =====================================
    // SCREEN 6 ELEMENTS
    // =====================================

    const candleFlame = document.getElementById("candleFlame");
    const blowingAir = document.getElementById("blowingAir");
    const birthdayCake = document.getElementById("birthdayCake");


    // =====================================
    // STRIKE THE MATCH
    // LIGHT THE CANDLE
    // =====================================

    lightCandle.addEventListener("click", function () {

        // Prevent clicking again
        lightCandle.disabled = true;

        // Show candle flame
        candleFlame.classList.add("lit");

        // Change button text
        lightCandle.textContent = "Candle is Lit! ❤️";


        // Wait before blowing the candle
        setTimeout(function () {

            // Show blowing air effect
            blowingAir.classList.add("show-air");

        }, 2000);


        // Extinguish candle after air effect
        setTimeout(function () {

            // Turn off flame
            candleFlame.classList.remove("lit");

            // Hide air effect
            blowingAir.classList.remove("show-air");

            // Hide match button
            lightCandle.style.display = "none";

            // Show cake cutting button
            cutCake.style.display = "inline-block";

        }, 3500);

    });


    // =====================================
    // CUT THE CAKE
    // =====================================

    cutCake.addEventListener("click", function () {

        // Add cake cutting animation
        birthdayCake.classList.add("cake-cut");

        // Change button text
        cutCake.textContent = "Cake Cut Successfully! 🎂";

        // Prevent repeated clicking
        cutCake.disabled = true;


        // Show final button after cake cutting
        setTimeout(function () {

            cutCake.style.display = "none";

            enjoyCake.style.display = "inline-block";

        }, 1000);
    })
    // SCREEN 6 TO SCREEN 7

const screen7 = document.getElementById("screen7");

let finalButtonClicked = false;

enjoyCake.addEventListener("click", function () {

    if (!finalButtonClicked) {

        enjoyCake.textContent =
            "Enjoy Your Special Day, EMAAN GULL! ❤️";

        finalButtonClicked = true;

    } else {

        screen6.style.display = "none";
        screen7.style.display = "flex";

        createWordHeart();
    }

});


// =================================
// SCREEN 7 - 100 SENTENCES HEART
// =================================

function createWordHeart() {

    const wordHeart = document.getElementById("wordHeart");

    if (!wordHeart) return;

    if (wordHeart.dataset.created === "true") {
        return;
    }

    wordHeart.dataset.created = "true";

    // 100 BEAUTIFUL SENTENCES IN 16 HEART ROWS

    const heartRows = [

        // ROW 1 - TWO TOP CURVES
        [
            "You are beautiful",
            "You are precious",
            "You are lovely",
            "You are special"
        ],

        // ROW 2
        [
            "Your smile is sunshine",
            "You are so sweet",
            "You are truly amazing",
            "Your heart is beautiful",
            "You are a blessing",
            "You are unforgettable"
        ],

        // ROW 3
        [
            "You make life brighter",
            "You have a golden heart",
            "Your kindness is beautiful",
            "You are naturally gorgeous",
            "You deserve endless happiness",
            "You are one of a kind",
            "Your smile makes my day",
            "You are wonderfully special"
        ],

        // ROW 4
        [
            "You are beautiful inside and out",
            "You bring happiness everywhere",
            "Your presence is a blessing",
            "You have the sweetest soul",
            "You deserve every beautiful thing",
            "You are loved and appreciated",
            "You make ordinary days special",
            "You are truly priceless"
        ],

        // ROW 5
        [
            "I love your beautiful smile",
            "I adore your kind heart",
            "You are my favourite person",
            "You make everything feel brighter",
            "Your happiness matters to me",
            "You are a precious gift",
            "You are so caring",
            "You are simply wonderful"
        ],

        // ROW 6
        [
            "You are my sunshine",
            "You are my happy place",
            "You are my bandrii ",
            "I am lucky to know you",
            "Life is sweeter with you",
            "You make memories beautiful",
            "Your laughter is precious",
            "You are truly irreplaceable"
        ],

        // ROW 7
        [
            "You deserve the purest happiness",
            "You are worthy of every blessing",
            "You are stronger than you think",
            "You can achieve beautiful things",
            "Your dreams are worth chasing",
            "You were born to shine",
            "Never doubt your worth",
            "You are capable of greatness"
        ],

        // ROW 8
        [
            "You are brave and beautiful",
            "Your heart deserves peace",
            "You deserve genuine love",
            "You deserve endless respect",
            "Your efforts will bloom",
            "Your future is so bright",
            "Keep believing in yourself",
            "Never stop being wonderful"
        ],

        // ROW 9
        [
            "May Allah always bless you",
            "May your dreams come true",
            "May your heart find sukoon",
            "May happiness follow you",
            "May success find your way",
            "May your smile never fade",
            "May your life bloom beautifully",
            "May Allah protect you"
        ],

        // ROW 10
        [
            "May every prayer be answered",
            "May your days be peaceful",
            "May your future sparkle",
            "May your heart stay happy",
            "May every path become easy",
            "May barakah surround you",
            "May love always find you",
            "May your worries turn into ease"
        ],

        // ROW 11
        [
            "You deserve beautiful memories",
            "You deserve loyal people",
            "You deserve countless smiles",
            "You deserve the whole universe",
            "You are admired beyond words",
            "You are appreciated every day",
            "You are a beautiful soul",
            "You are a little piece of magic"
        ],

        // ROW 12
        [
            "Your presence makes a difference",
            "Your smile is truly priceless",
            "Your kindness is rare",
            "Your dreams are precious",
            "You make hearts feel lighter",
            "You are a wonderful blessing"
        ],

        // ROW 13
        [
            "You are a beautiful star",
            "You are a lovely treasure",
            "You are pure sunshine",
            "You are full of grace",
            "You are simply unforgettable"
        ],

        // ROW 14
        [
            "Keep glowing, beautiful",
            "Keep smiling, lovely",
            "Keep chasing your dreams",
            "Keep being your amazing self"
        ],

        // ROW 15
        [
            "Always stay blessed",
            "Always stay happy"
        ],

        // ROW 16 - SHARP HEART POINT
        [
            "You are my precious one"
        ]

    ];

    // WIDTH OF EACH HEART ROW
    // Creates a symmetrical heart silhouette

    const rowWidths = [
        "60%",
        "72%",
        "84%",
        "94%",
        "100%",
        "100%",
        "100%",
        "100%",
        "98%",
        "92%",
        "82%",
        "70%",
        "58%",
        "44%",
        "27%",
        "12%"
    ];

    let phraseIndex = 0;

    // CREATE ALL HEART ROWS

    heartRows.forEach(function (phrases, rowIndex) {

        const row = document.createElement("div");

        row.classList.add("heart-row");

        row.style.setProperty(
            "--row-width",
            rowWidths[rowIndex]
        );

        row.style.setProperty(
            "--phrase-count",
            phrases.length
        );

        // FIRST ROW: TWO SEPARATE HEART LOBES

        if (rowIndex === 0) {

            row.classList.add("top-row");

            const leftLobe = document.createElement("div");
            leftLobe.classList.add("heart-lobe");

            const rightLobe = document.createElement("div");
            rightLobe.classList.add("heart-lobe");

            phrases.forEach(function (phrase, index) {

                const word = document.createElement("span");

                word.classList.add("heart-phrase");
                word.textContent = phrase;

                word.style.animationDelay =
                    (phraseIndex * 0.08) + "s";

                if (index < 2) {
                    leftLobe.appendChild(word);
                } else {
                    rightLobe.appendChild(word);
                }

                phraseIndex++;

            });

            row.appendChild(leftLobe);
            row.appendChild(rightLobe);

        } else {

            phrases.forEach(function (phrase) {

                const word = document.createElement("span");

                word.classList.add("heart-phrase");
                word.textContent = phrase;

                word.style.animationDelay =
                    (phraseIndex * 0.08) + "s";

                row.appendChild(word);

                phraseIndex++;

            });

        }

        wordHeart.appendChild(row);

    });


    // CENTRE MESSAGE INSIDE THE HEART

    const centerMessage = document.createElement("div");

    centerMessage.classList.add("heart-center-message");

    centerMessage.innerHTML = `
        <div>I LOVE YOU</div>
        <span>MY PRECIOUS ONE</span>
        <small>Forever special to me ♥</small>
    `;

    wordHeart.appendChild(centerMessage);


    // HEART GLOW AFTER ALL SENTENCES APPEAR

    const totalDuration = (phraseIndex * 80) + 1500;

    setTimeout(function () {

        wordHeart.classList.add("heart-complete");

        centerMessage.classList.add("center-message-show");

    }, totalDuration);

}
// SCREEN 7 TO SCREEN 8: Open Beautiful Memories

const nextToScreen8 = document.getElementById("nextToScreen8");
const screen8 = document.getElementById("screen8");

if (nextToScreen8 && screen7 && screen8) {
    nextToScreen8.addEventListener("click", function () {
        screen7.style.display = "none";
        screen8.style.display = "flex";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
// SCREEN 8 TO SCREEN 9

const nextToScreen9 = document.getElementById("nextToScreen9");
const screen9 = document.getElementById("screen9");

if (nextToScreen9 && screen8 && screen9) {
    nextToScreen9.addEventListener("click", function () {
        screen8.style.display = "none";
        screen9.style.display = "flex";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// SCREEN 9: FEEDBACK BUTTON

const sendFeedback = document.getElementById("sendFeedback");
const friendFeedback = document.getElementById("friendFeedback");
const feedbackResponse = document.getElementById("feedbackResponse");

if (sendFeedback && friendFeedback && feedbackResponse) {
    sendFeedback.addEventListener("click", function () {

        if (friendFeedback.value.trim() === "") {
            feedbackResponse.textContent =
                "Please write a little something for me first. ❤️";
            return;
        }

        feedbackResponse.textContent =
            "Thank you for your sweet feedback! It means so much to me. ❤️🌷";

        friendFeedback.disabled = true;
        sendFeedback.disabled = true;
        sendFeedback.textContent = "Feedback Received ❤️";
    });
}
// FINAL CLOSE WEBSITE BUTTON

const closeWebsite = document.getElementById("closeWebsite");
const closeMessage = document.getElementById("closeMessage");

if (closeWebsite && closeMessage) {
    closeWebsite.addEventListener("click", function () {
        window.close();

        closeMessage.textContent =
            "Thank you for being here! You can now close this tab. ❤️";
    });
}
// BACKGROUND MUSIC
const backgroundMusic = document.getElementById("backgroundMusic");

if (backgroundMusic) {
    backgroundMusic.volume = 0.25;

    document.addEventListener("click", function startMusic() {
        backgroundMusic.play().catch(function(error) {
            console.log("Music could not start:", error);
        });
    }, { once: true });
}
});