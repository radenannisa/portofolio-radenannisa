// Typing Effect
const text = "Web Developer & UI Enthusiast";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 80);
    }
}

window.onload = typeEffect;

// Button Alert
document.getElementById("btnMessage").addEventListener("click", function() {
    alert("Terima kasih sudah mengunjungi portfolio saya 😊");
});


