/* ----- Colour themes ----- */
const THEMES = {
  purple: ["#41146a", "#6a3a94", "#9456c0", "#a064d6", "#bf86ea", "#e6c8ff"],
  blue: ["#193061", "#365a94", "#5782c7", "#6495d4", "#85b2ea", "#adcfff"],
  orange: ["#5f3412", "#946a3e", "#c4915e", "#d9a566", "#ecc487", "#ffddab"],
  red: ["#6a1616", "#983a3d", "#c75a5c", "#db6565", "#ec8586", "#f9a8ab"],
};
const sws = [...document.querySelectorAll(".sw")];
function setTheme(n) {
  THEMES[n].forEach((c, i) => document.documentElement.style.setProperty("--c" + (i + 1), c));
  sws.forEach((s) => s.setAttribute("aria-pressed", s.dataset.theme === n));
  try {
    localStorage.setItem("kappa-theme", n);
  } catch (e) {}
}
sws.forEach((s) => (s.onclick = () => setTheme(s.dataset.theme)));
try {
  const t = localStorage.getItem("kappa-theme");
  if (THEMES[t]) setTheme(t);
} catch (e) {}

/* ----- Section slide logic: out to the right, then the next one in ----- */
const panel = document.getElementById("panel"),
  ghost = document.getElementById("ghost");
const links = [...document.querySelectorAll(".menu [data-go]")];
let current = null,
  busy = false;
const dur = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--slide")) * 1000;

function show(name) {
  ghost.textContent = name;
  panel.scrollTop = 0;
  links.forEach((b) => b.toggleAttribute("aria-current", b.dataset.go === name) || b.removeAttribute("aria-current"));
  links.forEach((b) => {
    if (b.dataset.go === name) b.setAttribute("aria-current", "page");
  });
  panel.classList.add("open");
  current = name;
  setTimeout(() => {
    busy = false;
    panel.classList.remove("moving");
  }, dur() + 30);
}
function go(name) {
  if (busy || name === current) return;
  busy = true;
  panel.classList.add("moving");
  if (panel.classList.contains("open")) {
    panel.classList.remove("open");
    setTimeout(() => show(name), dur() + 30);
  } else show(name);
}
document.querySelectorAll("[data-go]").forEach((el) =>
  el.addEventListener("click", (e) => {
    e.preventDefault();
    go(el.dataset.go);
  }),
);
document.querySelector(".book").addEventListener("click", (e) => e.preventDefault());

/* On load: let the hero show for a beat, then slide the first section in */
requestAnimationFrame(() => setTimeout(() => go("home"), 350));
