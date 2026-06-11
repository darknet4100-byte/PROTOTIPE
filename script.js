// BOOTING TEXT EFFECT

const bootText = document.querySelector(".boot");

const text = ">_ BOOTING SYSTEM...";

let index = 0;

bootText.innerHTML = "";

function typingEffect() {

    if (index < text.length) {

        bootText.innerHTML += text.charAt(index);

        index++;

        setTimeout(typingEffect, 80);

    }

}

typingEffect();

/* CYBER SIDEBAR */

const sidebar =
document.querySelector(".cyber-sidebar");

const trigger =
document.querySelector(".sidebar-trigger");

trigger.addEventListener("mouseenter", () => {

    sidebar.classList.add("active");

});

sidebar.addEventListener("mouseleave", () => {

    sidebar.classList.remove("active");

});

/* CLICK LOGO */

const logo = document.querySelector(".hud-logo");
const circle1 = document.querySelector(".circle-1");
const circle2 = document.querySelector(".circle-2");

/* MODE NORMAL */

logo.addEventListener("click", () => {

    /* jika gyro aktif → matikan semua */

    if (
        logo.classList.contains("gyro")
    ) {

        logo.classList.remove("gyro");
        circle1.classList.remove("gyro");
        circle2.classList.remove("gyro");

        return;
    }

    /* mode normal */

    logo.classList.toggle("active");
    circle1.classList.toggle("active");
    circle2.classList.toggle("active");

});


/* MODE GYROSCOPE */

logo.addEventListener("dblclick", () => {

    /* matikan mode normal */

    logo.classList.remove("active");
    circle1.classList.remove("active");
    circle2.classList.remove("active");

    /* aktif/nonaktif gyro */

    logo.classList.toggle("gyro");
    circle1.classList.toggle("gyro");
    circle2.classList.toggle("gyro");

});