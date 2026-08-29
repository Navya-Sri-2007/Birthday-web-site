/* MOBILE MENU */

function toggleMenu() {

    const nav = document.getElementById("navLinks");

    if (nav) {
        nav.classList.toggle("show");
    }

}


/* FINAL SURPRISE */

function openSurprise() {

    const before = document.getElementById("before-surprise");
    const after = document.getElementById("after-surprise");

    if (before && after) {

        before.classList.add("hidden");

        after.classList.remove("hidden");

        createConfetti();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


/* CONFETTI */

function createConfetti() {

    const shapes = ["🎉", "✨", "💖", "🎈", "⭐", "💕"];

    for (let i = 0; i < 80; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.innerHTML =
            shapes[Math.floor(Math.random() * shapes.length)];

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.top =
            -Math.random() * 30 + "vh";

        piece.style.fontSize =
            12 + Math.random() * 20 + "px";

        piece.style.animationDuration =
            2 + Math.random() * 3 + "s";

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);

    }

}


/* IMAGE LIGHTBOX */

function openLightbox(src) {

    const lightbox = document.getElementById("lightbox");

    const image = document.getElementById("lightbox-img");

    if (lightbox && image) {

        image.src = src;

        lightbox.classList.add("show");

    }

}


function closeLightbox() {

    const lightbox = document.getElementById("lightbox");

    if (lightbox) {

        lightbox.classList.remove("show");

    }

}


/* ESC KEY CLOSES IMAGE */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeLightbox();

    }

});


/* SMALL FLOATING PARTICLES */

function createParticles() {

    const container =
        document.getElementById("particles");

    if (!container) return;

    for (let i = 0; i < 20; i++) {

        const particle =
            document.createElement("div");

        particle.innerHTML =
            Math.random() > .5 ? "✦" : "•";

        particle.style.position = "fixed";

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.top =
            Math.random() * 100 + "%";

        particle.style.opacity =
            .1 + Math.random() * .3;

        particle.style.fontSize =
            8 + Math.random() * 15 + "px";

        container.appendChild(particle);

    }

}


createParticles();