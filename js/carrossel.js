// Carrossel circular: botões, indicadores, teclado e gestos de toque.
const carousel = document.querySelector("#carrossel-projetos");
const projects = [...carousel.querySelectorAll(".projeto")];
const previousButton = document.querySelector("#projeto-anterior");
const nextButton = document.querySelector("#projeto-proximo");
const dots = [...document.querySelectorAll(".carousel-pagination .dot")];
const count = document.querySelector("#project-count");

let currentProject = 0;
carousel.classList.add("is-enhanced");

function showProject(index) {
    currentProject = (index + projects.length) % projects.length;

    projects.forEach((project, i) => {
        const active = i === currentProject;
        project.classList.toggle("ativo", active);
        project.setAttribute("aria-hidden", String(!active));
        project.inert = !active;
    });

    dots.forEach((dot, i) => {
        const active = i === currentProject;
        dot.classList.toggle("active", active);
        if (active) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
    });

    count.replaceChildren(String(currentProject + 1).padStart(2, "0"), " ");
    const separator = document.createElement("span");
    separator.textContent = "/";
    count.append(separator, " " + String(projects.length).padStart(2, "0"));
}

previousButton.addEventListener("click", () => showProject(currentProject - 1));
nextButton.addEventListener("click", () => showProject(currentProject + 1));
dots.forEach((dot, index) => dot.addEventListener("click", () => showProject(index)));

carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
        event.preventDefault();
        showProject(currentProject - 1);
    } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showProject(currentProject + 1);
    }
});

let touchStart = null;
carousel.addEventListener("touchstart", (event) => {
    if (event.touches.length !== 1) return;
    touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
}, { passive: true });
carousel.addEventListener("touchend", (event) => {
    if (!touchStart || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - touchStart.x;
    const dy = event.changedTouches[0].clientY - touchStart.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        showProject(currentProject + (dx < 0 ? 1 : -1));
    }
    touchStart = null;
}, { passive: true });
carousel.addEventListener("touchcancel", () => { touchStart = null; });

showProject(0);
