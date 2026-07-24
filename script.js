// ===============================
// SHOW PASSWORD SCREEN AFTER INTRO
// ===============================

setTimeout(function () {
    document.getElementById("intro").classList.add("hidden");
    document.getElementById("passwordScreen").classList.remove("hidden");
}, 4000);


// ===============================
// PASSWORD CHECK
// ===============================

function checkPassword() {

    let pass = document.getElementById("password").value.trim();

    if (pass === "Gelhu") {

        document.getElementById("message").style.color = "#90EE90";
        document.getElementById("message").innerHTML = "Welcome, Birthday Boy ❤️";

        setTimeout(function () {

            document.getElementById("passwordScreen").classList.add("hidden");
            document.getElementById("balloonScreen").classList.remove("hidden");

        }, 1800);

    } else {

        document.getElementById("message").style.color = "#ff6b6b";
        document.getElementById("message").innerHTML = "Wrong Password 💔";

    }

}


// ===============================
// BALLOON GAME
// ===============================

let wrongBalloons = document.querySelectorAll(".wrong");
let correctBalloon = document.querySelector(".correct");

wrongBalloons.forEach(function(balloon){

    balloon.addEventListener("click", function(){

        this.style.opacity = "0.4";
        this.style.transform = "scale(0.9)";

        document.getElementById("balloonMessage").style.color = "#ffffff";
        document.getElementById("balloonMessage").innerHTML =
        "Not this one... Try another.";

    });

});


correctBalloon.addEventListener("click", function(){

    this.style.transform = "scale(1.2)";
    this.style.opacity = "0.2";

    document.getElementById("balloonMessage").style.color = "#FFD700";
    document.getElementById("balloonMessage").innerHTML =
    "✨ Perfect Choice...";

    setTimeout(function(){

        document.getElementById("balloonScreen").classList.add("hidden");
        document.getElementById("transitionScreen").classList.remove("hidden");

    },1800);

});


// ===============================
// CONTINUE BUTTON
// ===============================

document.getElementById("continueBtn").addEventListener("click", function(){

    document.getElementById("transitionScreen").classList.add("hidden");
    document.getElementById("letterScreen").classList.remove("hidden");

});


// ===============================
// LETTER SCREEN
// ===============================

document.getElementById("nextFromLetter").addEventListener("click", function(){

    document.getElementById("letterScreen").classList.add("hidden");

    document.getElementById("cakeScreen").classList.remove("hidden");

});
// ===============================
// OPEN LETTER
// ===============================

document.getElementById("openLetter").addEventListener("click", function(){

    document.getElementById("letterCard").classList.remove("hidden");

    document.getElementById("nextFromLetter").classList.remove("hidden");

    this.style.display = "none";

});
// ===============================
// CAKE
// ===============================

document.getElementById("blowCandles").addEventListener("click", function(){

    document.getElementById("cake").innerHTML = "🎂";
    document.getElementById("birthdayMusic").play();
    document.getElementById("cake").style.opacity = "0.4";
document.getElementById("cake").style.transform = "scale(1.1)";

    document.getElementById("cakeMessage").innerHTML = `
<h2>🎉 Happy Birthday, Gelhu! ❤️</h2>

<p>
May your smile never fade.
May this year bring you happiness, success, good health and endless love.
</p>

<h3>❤️ I Love You So Much ❤️</h3>

<div style="font-size:45px;">
🎆 ✨ 🎉 🎊 ✨ 🎆
</div>
`;

    this.style.display = "none";

});