// animasi typing effect
const text = "Muhammad Nuril Fahmi";
const typingElement = document.getElementById("typing-text");
let charIndex = 0;

if (typingElement) {
    function typeEffect() {
        if (charIndex < text.length) {
            typingElement.textContent += text.charAt(charIndex);
            charIndex++;
            setTimeout(typeEffect, 150);
        } else {
            // Kode tambahan: Hilangkan kursor saat pengetikan selesai
            const cursorElement = document.querySelector(".cursor");
            if (cursorElement) {
                cursorElement.style.display = "none";
            }
        }
    }
    typeEffect();
}