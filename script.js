
// =====================================
// 1. WELCOME MESSAGE
// =====================================
console.log("Welcome to my Developer Portfolio!");


// =====================================
// 2. SMOOTH SCROLLING
// =====================================
document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");

        if (targetId && targetId.startsWith("#")) {
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    });
});


// =====================================
// 3. AUTOMATIC FOOTER YEAR
// =====================================
const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =====================================
// 4. BACK TO TOP BUTTON
// =====================================
const backToTop = document.querySelector("#backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// =====================================
// 5. MOBILE NAVIGATION
// =====================================
const menuToggle = document.querySelector("#menuToggle");
const navMenu = document.querySelector("#navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// =====================================
// 6. TYPING ANIMATION
// =====================================
const typingText = document.querySelector(".typing-text");

const roles = [
    "Junior Web Developer",
    "BSIT Student",
    "Future Software Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    typingText.textContent =
        currentRole.substring(0, charIndex);

    if (!deleting) {

        charIndex++;

        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }

    } else {

        charIndex--;

        if (charIndex < 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            charIndex = 0;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

if (typingText) {
    typeEffect();
}


// =====================================
// 7. SCROLL REVEAL ANIMATION
// =====================================
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }

    });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// =====================================
// 8. ACTIVE NAVIGATION HIGHLIGHT
// =====================================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("#navMenu a");

function updateActiveNavigation() {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });
}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();


// =====================================
// PORTFOLIO JAVASCRIPT READY
// =====================================
console.log("All portfolio features are ready!");
// =====================================
// 9. WEBSITE LOADING SCREEN
// =====================================

window.addEventListener("load", () => {
    const loader = document.querySelector("#loader");

    if (loader) {
        loader.classList.add("hide");

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }
});