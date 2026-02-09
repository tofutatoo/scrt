const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const letterWindow = document.querySelector(".letter-window");
const noBtn = document.getElementById("no-btn");
const yesBtn = document.getElementById("yes-btn");
const catImg = document.getElementById("letter-cat");
const title = document.getElementById("letter-title");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

let yesScale = 1;

// 1. Open Envelope
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";
    setTimeout(() => {
        letterWindow.classList.add("open");
    }, 50);
});

// 2. The Interaction Logic
noBtn.addEventListener("mouseover", () => {
    // MOVE NO BUTTON
    noBtn.style.position = "fixed";
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const btnRect = noBtn.getBoundingClientRect();
    const padding = 50;

    const maxX = screenWidth - btnRect.width - padding;
    const maxY = screenHeight - btnRect.height - padding;

    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;

    // GROW YES BUTTON
    // Increase by 0.5 each time. After about 10-15 hovers, it will be huge.
    yesScale += 0.5;
    yesBtn.style.transform = `scale(${yesScale})`;

    // If the button gets massive, make it cover other elements
    if (yesScale > 4) {
        yesBtn.style.zIndex = "10000";
    }
});

// 3. Yes button Clicked
yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee!";
    catImg.src = "cat_dance.gif"; 
    
    // Switch to date text
    buttons.style.display = "none";
    finalText.style.display = "block";
    
    // Hide the 'No' button entirely
    noBtn.style.display = "none";

    // Reset Yes button scale so we can see the text
    yesBtn.style.transform = "scale(1)";
    yesBtn.style.display = "none";
});