import { $, $$, reducedMotion } from "../lib/dom.js";

/**
 * Staged reveal of the workflow pipeline in #how: each step card lights up
 * in sequence, then the live log strip types itself in. Never throws when
 * the section is missing — the markup then just shows its static state.
 */
let lit = false;

function light() {
  if (lit) return;
  lit = true;

  const cards = $$("#hiwFlow > li");
  const log = $$(".hiw-log")[0];

  cards.forEach((card, index) => {
    if (reducedMotion) {
      card.classList.add("on");
      return;
    }
    setTimeout(() => card.classList.add("on"), index * 140);
  });
  if (log) {
    setTimeout(() => log.classList.add("on"), reducedMotion ? 0 : 1400);
  }
}

function start(attempt = 0) {
  const flow = $("hiwFlow");
  if (!flow) {
    if (attempt < 60) setTimeout(() => start(attempt + 1), 250);
    return;
  }

  if (reducedMotion || typeof IntersectionObserver !== "function") {
    light();
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        light();
        obs.disconnect();
      });
    },
    { threshold: 0.2 },
  );
  observer.observe(flow);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => start(), { once: true });
} else {
  start();
}
