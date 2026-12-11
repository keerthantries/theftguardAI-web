import { $, reducedMotion } from "../lib/dom.js";

/** Rotating headline phrase + cursor-follow glow. */
const rotator = $("rot");
const phrases = [
  "leaves the store.",
  "slips into a bag.",
  "walks out the door.",
  "eats into your margin.",
];

let index = 0;

if (rotator && !reducedMotion) {
  setInterval(() => {
    rotator.classList.add("out");
    setTimeout(() => {
      index = (index + 1) % phrases.length;
      rotator.textContent = phrases[index];
      rotator.classList.remove("out");
    }, 450);
  }, 3200);
}

const hero = document.querySelector(".hero");
const glow = $("cg");

if (hero && glow && !reducedMotion) {
  let rect = null;
  let frame = 0;

  const measure = () => {
    rect = hero.getBoundingClientRect();
  };

  const paint = (event) => {
    frame = 0;
    if (!rect) measure();
    glow.style.setProperty("--cx", `${event.clientX - rect.left}px`);
    glow.style.setProperty("--cy", `${event.clientY - rect.top}px`);
  };

  hero.addEventListener("pointerenter", measure, { passive: true });
  hero.addEventListener(
    "pointermove",
    (event) => {
      if (frame) return;
      frame = requestAnimationFrame(() => paint(event));
    },
    { passive: true },
  );
  window.addEventListener("resize", measure, { passive: true });
}
