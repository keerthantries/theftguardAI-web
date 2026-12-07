import { $$, reducedMotion } from "../lib/dom.js";

/**
 * Scroll reveal. Elements start hidden only when JS is available (the
 * `js` class is added before first paint by an inline snippet), so the
 * page degrades to fully visible content without JavaScript.
 */
const items = $$(".rv");

if (items.length && !reducedMotion) {
  // Stagger siblings so grouped cards cascade instead of popping at once.
  items.forEach((item) => {
    const siblings = Array.from(item.parentElement.children).filter((child) =>
      child.classList.contains("rv"),
    );
    item.style.setProperty("--d", `${siblings.indexOf(item) * 0.09}s`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
  );

  items.forEach((item) => observer.observe(item));
} else {
  items.forEach((item) => item.classList.add("in"));
}
