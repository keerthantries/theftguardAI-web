import { $$, reducedMotion } from "../lib/dom.js";

/** Count-up animation for the hero statistics. */
const counters = $$("[data-n]");

if (counters.length) {
  if (reducedMotion) {
    counters.forEach((node) => {
      node.textContent = `${node.dataset.n}${node.dataset.s || ""}`;
    });
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animate(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.5 },
    );
    counters.forEach((node) => observer.observe(node));
  }
}

function animate(node) {
  const target = Number(node.dataset.n);
  const suffix = node.dataset.s || "";
  const duration = 900;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    node.textContent = `${Math.round(target * eased)}${suffix}`;
    if (progress < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}
