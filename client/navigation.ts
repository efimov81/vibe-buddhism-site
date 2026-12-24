import "./language.js";
import { element } from "./dom.js";
const button = element("#menu");
const menu = element("#navigation");
const languages = document.querySelector<HTMLDetailsElement>(".language-dropdown");
if (languages) {
  languages.addEventListener("toggle", () => {
    if (languages.open) toggleMenu(false);
  });
  document.addEventListener("click", (event) => {
    if (event.target instanceof Node && !languages.contains(event.target)) languages.open = false;
  });
}

element("header").classList.add("interactive");

function toggleMenu(open: boolean) {
  menu.classList.toggle("open", open);
  button.setAttribute("aria-expanded", String(open));
  button.textContent = open ? "×" : "☰";
}

button.onclick = () => toggleMenu(!menu.classList.contains("open"));
menu.onclick = () => toggleMenu(false);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && languages?.open) {
    languages.open = false;
    languages.querySelector("summary")?.focus();
  }
  if (event.key === "Escape" && menu.classList.contains("open")) {
    toggleMenu(false);
    button.focus();
  }
});

const legacyHome = document.body.dataset.legacyHome;
if (
  legacyHome &&
  ["#truth", "#path", "#wisdom", "#oracle", "#founder", "#top"].includes(location.hash)
) {
  location.replace(new URL(legacyHome, location.href).href + location.hash);
}

const backToTop = document.querySelector<HTMLAnchorElement>(".back-to-top");

if (backToTop) {
  const updateVisibility = () => {
    backToTop.hidden = window.scrollY < window.innerHeight;
  };

  window.addEventListener("scroll", updateVisibility, { passive: true });
  window.addEventListener("resize", updateVisibility);

  updateVisibility();
}
