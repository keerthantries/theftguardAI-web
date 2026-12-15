import { $, $$ } from "../lib/dom.js";

/** Header navigation: scroll spy, sliding highlight, mobile menu, FAB. */
const links = $$(".navlinks a");
const sections = links.map((link) => {
  const href = link.getAttribute("href") || "";
  return href.startsWith("#") ? document.querySelector(href) : null;
});
const highlight = $("nbg");
const header = $("hd");
const fab = $("fab");
const assistant = $("assistant");
const contact = $("contact");

let queued = false;

function navOffset() {
  const bottom = header?.getBoundingClientRect().bottom ?? 84;
  // Must be at least the CSS scroll-padding, or an anchored section sits just
  // below the probe and the previous section stays highlighted.
  return Math.max(104, bottom + 8);
}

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

function setActive(current) {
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
}

/* Anchor targets can shift while late/lazy content above them mounts, so a
   smooth anchor jump is re-aligned once the scroll comes to rest. */
function sectionTop(el) {
  return el.getBoundingClientRect().top + window.scrollY;
}

function alignTo(el) {
  window.scrollTo({
    top: Math.max(0, sectionTop(el) - navOffset()),
    behavior: "instant",
  });
}

let aim = null;
let aimTimer = 0;
let aimTries = 0;

function settleAim() {
  if (!aim) return;
  const desired = Math.max(0, sectionTop(aim) - navOffset());
  if (Math.abs(desired - window.scrollY) <= 2 || aimTries >= 8) {
    aim = null;
    spy();
    return;
  }
  aimTries += 1;
  window.scrollTo({ top: desired, behavior: "instant" });
}

function spy() {
  queued = false;
  // Small tolerance: scroll positions are rounded to device pixels.
  const probe = window.scrollY + navOffset() + 4;
  let current = -1;

  sections.forEach((section, index) => {
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    if (top <= probe) current = index;
  });

  // Contact is not in the nav. Clear the highlight once it takes over.
  const contactTop = contact
    ? contact.getBoundingClientRect().top + window.scrollY
    : null;
  if (contactTop !== null && probe >= contactTop) current = -1;

  // A clicked target stays highlighted until the page settles on it.
  const aimIndex = aim ? sections.indexOf(aim) : -1;
  if (aimIndex >= 0) current = aimIndex;

  setActive(current);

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

links.forEach((link, index) => {
  link.addEventListener("mouseenter", () => moveHighlight(link));
  link.addEventListener("mouseleave", spy);

  const target = sections[index];
  if (!target) return;
  link.addEventListener("click", () => {
    // Highlight the chosen section immediately, then let the jump settle.
    aim = target;
    aimTries = 0;
    setActive(index);
    clearTimeout(aimTimer);
    aimTimer = setTimeout(settleAim, 500);
  });
});
window.addEventListener(
  "scroll",
  () => {
    onScroll();
    if (!aim) return;
    clearTimeout(aimTimer);
    aimTimer = setTimeout(settleAim, 160);
  },
  { passive: true },
);
window.addEventListener("resize", onScroll, { passive: true });

// A manual scroll cancels the pending anchor correction.
["wheel", "touchstart", "keydown"].forEach((name) =>
  window.addEventListener(
    name,
    () => {
      if (!aim) return;
      aim = null;
      clearTimeout(aimTimer);
    },
    { passive: true },
  ),
);

// Cross-page hash links can land short while late content settles.
let hashWatch = 0;
let hashTries = 0;

function stopHashWatch() {
  clearInterval(hashWatch);
  hashWatch = 0;
}

function alignHash() {
  if (!window.location.hash || aim) return;
  const target = document.getElementById(window.location.hash.slice(1));
  if (!target) return;
  // Highlight the section the hash points at, exactly, even after layout shift.
  if (sections.includes(target)) {
    aim = target;
    aimTries = 0;
  }
  alignTo(target);
  spy();
  if (aim) {
    clearTimeout(aimTimer);
    aimTimer = setTimeout(settleAim, 400);
  }
}

function watchHash() {
  if (!window.location.hash) return;
  hashTries = 0;
  stopHashWatch();
  alignHash();
  hashWatch = setInterval(() => {
    // Keep correcting for a few seconds while lazy sections mount, then stop.
    if (aim || ++hashTries > 25) return stopHashWatch();
    alignHash();
  }, 200);
}

if (window.location.hash) {
  requestAnimationFrame(watchHash);
  window.addEventListener("load", watchHash);
}

window.addEventListener("hashchange", watchHash);

// Manual scrolling must win over the hash correction.
["wheel", "touchstart", "keydown"].forEach((name) =>
  window.addEventListener(name, stopHashWatch, { passive: true }),
);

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
