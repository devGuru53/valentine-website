// Buttons
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");

// Heart container 
const heartsContainer = document.querySelector(".hearts");

// Yes button action 
yesBtn.addEventListener("click", () => {
    response.innerHTML = "yayyy!!!  I love you";
});

// No button runs away 
noBtn.addEventListener("mouseover", () => {
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * 80 + "vw";
    noBtn.style.top = Math.random() * 80 + "vh";
});

// Create floating hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    // Random heart emojis
    const hearts = ["&#10084;&#65039;", "&#10084;&#65039;", "&#10084;&#65039;", "&#10048;&#65039;"];
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Generate hearts continuously
setInterval(createHeart, 300);