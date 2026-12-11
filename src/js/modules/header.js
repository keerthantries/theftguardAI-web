import { $ } from "../lib/dom.js";

/** Sticky header state + reading progress bar. */
const header = $("hd");
const progress = $("prog");

let queued = false;
let maxScroll = 1;

/** Read layout once and cache it; updates only on resize. */
function measure() {
  maxScroll = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight,
  );
}

function update() {
  queued = false;
  const y = window.scrollY;
  header?.classList.toggle("solid", y > 40);

  if (progress) {
    progress.style.width = `${Math.min(100, (y / maxScroll) * 100)}%`;
  }
}

function onScroll() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(update);
}

measure();
update();
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", () => {
  measure();
  onScroll();
}, { passive: true });

if (typeof ResizeObserver === "function") {
  new ResizeObserver(() => {
    measure();
  }).observe(document.documentElement);
}
