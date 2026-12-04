import { $$ } from "../lib/dom.js";

/**
 * Cursor-follow spotlight overlay for cards.
 * Cards rendered later (features, pricing) get one through the observer.
 */
const SELECTOR = ".card,.mc,.plan,.kpi,.vcard,.steps2>div";

function addSpot(root) {
  $$(SELECTOR, root).forEach((card) => {
    if (card.querySelector(":scope > .spot")) return;
    const spot = document.createElement("i");
    spot.className = "spot";
    spot.setAttribute("aria-hidden", "true");
    card.appendChild(spot);
  });
}

addSpot(document);

new MutationObserver(() => addSpot(document)).observe(document.body, {
  childList: true,
  subtree: true,
});

document.addEventListener(
  "pointermove",
  (event) => {
    const card = event.target.closest?.(SELECTOR);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  },
  { passive: true },
);
