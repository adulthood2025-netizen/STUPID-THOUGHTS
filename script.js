// -----------------------------
// Background Music
// -----------------------------

const music = document.getElementById("bgMusic");

music.play().catch(() => {});

document.addEventListener("click", () => {
    music.play();
}, { once: true });


// -----------------------------
// Falling Flowers
// -----------------------------

const flowerContainer = document.getElementById("flowers");

for (let i = 0; i < 50; i++) {

    let flower = document.createElement("div");

    flower.className = "flower";

    flower.innerHTML = Math.random() > 0.5 ? "🌸" : "🌺";

    flower.style.left = Math.random() * 100 + "vw";

    flower.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    flower.style.animationDelay =
        Math.random() * 5 + "s";

    flower.style.fontSize =
        (20 + Math.random() * 20) + "px";

    flowerContainer.appendChild(flower);

}


// -----------------------------
// YES Button Escapes
// -----------------------------

const yesBtn = document.getElementById("yesBtn");

let escapeCount = 0;

function moveButton() {

    const rect = yesBtn.getBoundingClientRect();

    const btnWidth = rect.width;
    const btnHeight = rect.height;

    const margin = 20;

    const maxX = window.innerWidth - btnWidth - margin;
    const maxY = window.innerHeight - btnHeight - margin;

    const x = Math.floor(Math.random() * (maxX - margin)) + margin;
    const y = Math.floor(Math.random() * (maxY - margin)) + margin;

    yesBtn.style.left = `${x}px`;
    yesBtn.style.top = `${y}px`;


    escapeCount++;

    // After 15 tries she can finally click it
    if (escapeCount >= 15) {

        yesBtn.removeEventListener(
            "mouseenter",
            moveButton
        );

        yesBtn.removeEventListener(
            "touchstart",
            moveButton
        );

        yesBtn.innerHTML = "❤️ OKAY ❤️";

    }

}

moveButton();

yesBtn.addEventListener("mouseover", moveButton);

yesBtn.addEventListener(
    "touchstart",
    moveButton
);


// -----------------------------
// YES Click
// -----------------------------

yesBtn.addEventListener("click", () => {

    document.querySelector(".buttons").style.display = "none";

    document.getElementById("message").style.display = "block";

    heartExplosion();

});


// -----------------------------
// NO Click
// -----------------------------

document.getElementById("noBtn").onclick = () => {

    alert(
        "Aww 😜 Nice try! You are already mine ❤️"
    );

};


// -----------------------------
// Hearts
// -----------------------------

function heartExplosion() {

    for (let i = 0; i < 120; i++) {

        let heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML =
            Math.random() > 0.5 ? "❤️" : "💖";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        heart.style.fontSize =
            (18 + Math.random() * 30) + "px";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 6000);

    }

}


// -----------------------------
// Resize Protection
// -----------------------------

window.addEventListener("resize", () => {

    moveButton();

});
