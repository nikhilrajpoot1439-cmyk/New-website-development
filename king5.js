const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
document.addEventListener("DOMContentLoaded", () => {

    const music = document.getElementById("bgMusic");
    const clickStart = document.getElementById("clickStart");

    if (!music || !clickStart) {
        console.log("Audio or clickStart not found");
        return;
    }

    clickStart.addEventListener("click", () => {
        music.currentTime = 0;
        music.play()
            .then(() => console.log("Music started"))
            .catch(err => console.log("Music error:", err));

        clickStart.style.display = "none";
    });

});

// Yes Button
yesBtn.addEventListener("click", () => {
    const ring = document.querySelector(".ring");
    ring.style.display = "block";

    setTimeout(() => {
        document.body.innerHTML = `
            <div class="final">
                <h1>She Said YES! 🎉❤️</h1>
                <p>
                    With this ring, I promise my forever 💖<br>
                    I love you endlessly 💍
                </p>
            </div>
        `;
    }, 2000);
});

// No Button moves
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 300 - 150; // move left/right
    const y = Math.random() * 150 - 75;  // move up/down
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// Floating Hearts
const heartsContainer = document.querySelector(".hearts-container");
setInterval(() => {
    const heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 3) + "s";
    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 7000);
}, 300);

// Floating Petals
const petalsContainer = document.querySelector(".petals-container");
setInterval(() => {
    const petal = document.createElement("span");
    petal.innerHTML = "🌹";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = (5 + Math.random() * 4) + "s";
    petalsContainer.appendChild(petal);

    setTimeout(() => petal.remove(), 8000);
}, 400);
