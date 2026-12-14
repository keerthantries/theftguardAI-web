import { $, $$ } from "../lib/dom.js";

/** Header navigation: scroll spy, sliding highlight, mobile menu, FAB. */
const links = $$(".navlinks a");
const sections = links.map((link) => {
  const href = link.getAttribute("href") || "";
  return href.startsWith("#") ? document.querySelector(href) : null;
});
const highlight = $("nbg");
const fab = $("fab");
const assistant = $("assistant");
const contact = $("contact");

let queued = false;

function moveHighlight(link) {
  if (!highlight) return;
  if (!link) {
    highlight.style.opacity = "0";
    return;
  }
  highlight.style.opacity = "1";
  highlight.style.left = `${link.offsetLeft}px`;
  highlight.style.width = `${link.offsetWidth}px`;
}

function spy() {
  queued = false;
  const probe = window.scrollY + 160;
  let current = -1;

  sections.forEach((section, index) => {
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    if (top <= probe) current = index;
  });

  links.forEach((link, index) => {
    // Page links (e.g. /solutions/) are not scroll targets — keep their state.
    if (!sections[index]) return;
    const active = index === current;
    link.classList.toggle("act", active);
    if (active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  const activeLink =
    current >= 0
      ? links[current]
      : links.find((link) => link.classList.contains("act"));
  moveHighlight(activeLink || null);

  if (fab && assistant) {
    const insideAssistant =
      assistant.offsetTop - 300 < window.scrollY &&
      window.scrollY < assistant.offsetTop + assistant.offsetHeight;
    const nearContact = contact ? contact.offsetTop - 300 < window.scrollY : false;
    fab.classList.toggle("hide", window.scrollY < 500 || insideAssistant || nearContact);
  }
}

function onScroll() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(spy);
}

links.forEach((link) => {
  link.addEventListener("mouseenter", () => moveHighlight(link));
  link.addEventListener("mouseleave", spy);
});
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll, { passive: true });
spy();

/* Mobile menu */
const burger = $("bgr");
const menu = $("mm");

if (burger && menu) {
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
    if (open) menu.querySelector("a")?.focus({ preventScroll: true });
  };

  burger.addEventListener("click", () => {
    setMenu(!menu.classList.contains("open"));
  });

  menu.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.classList.contains("open")) return;
    setMenu(false);
    burger.focus();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && menu.classList.contains("open")) setMenu(false);
  });
}
