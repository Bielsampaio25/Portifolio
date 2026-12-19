// Menu responsivo, navegação, progresso e revelação ao rolar.
document.documentElement.classList.add("js");


const menu = document.querySelector("#menu-principal");
const menuButton = document.querySelector(".menu-toggle");

function setMenu(open) {
    menu.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
    }
});
document.addEventListener("click", (event) => {
    if (!event.target.closest(".nav-container")) setMenu(false);
});
window.matchMedia("(min-width: 901px)").addEventListener("change", () => setMenu(false));

const navLinks = [...document.querySelectorAll(".nav-links a")];
const pageSections = navLinks.map((link) => document.querySelector(link.getAttribute("href")));
const progress = document.querySelector(".scroll-progress");
const header = document.querySelector(".site-header");
let queued = false;

function updateScroll() {
    const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollMax > 0 ? Math.min(100, Math.max(0, window.scrollY / scrollMax * 100)) : 0;
    progress.style.width = percent + "%";

    let active = 0;
    const checkpoint = window.scrollY + header.offsetHeight + Math.min(110, window.innerHeight * .15);
    pageSections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top + window.scrollY <= checkpoint) active = index;
    });
    if (scrollMax > 0 && window.scrollY >= scrollMax - 3) active = pageSections.length - 1;
    navLinks.forEach((link, index) => {
        link.classList.toggle("active", active === index);
        if (active === index) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
    });
    queued = false;
}

function queueScroll() {
    if (!queued) {
        queued = true;
        requestAnimationFrame(updateScroll);
    }
}

window.addEventListener("scroll", queueScroll, { passive: true });
window.addEventListener("resize", queueScroll);
window.addEventListener("load", queueScroll);
updateScroll();

const revealElements = document.querySelectorAll(".reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: .1 });
    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
}

const year = document.getElementById("ano-atual");
if (year) year.textContent = new Date().getFullYear();

// Ajusta o letreiro à largura disponível, inclusive quando uma fonte local Druk
// substitui a alternativa incluída. A altura e a proporção vertical são mantidas.
const heroDisplay = document.querySelector(".hero-display");
const heroDisplayText = document.querySelector(".hero-display-text");
function fitHeroTitle() {
    if (!heroDisplay || !heroDisplayText || !heroDisplayText.offsetWidth) return;
    const available = heroDisplay.clientWidth;
    heroDisplayText.style.setProperty("--headline-scale",
        String(Math.min(1.25, available / heroDisplayText.offsetWidth)));
}
window.addEventListener("resize", fitHeroTitle);
window.addEventListener("load", fitHeroTitle);
if (document.fonts) document.fonts.ready.then(fitHeroTitle);
fitHeroTitle();
