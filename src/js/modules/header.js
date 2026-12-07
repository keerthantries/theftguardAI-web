import { $ } from "../lib/dom.js";

/** Sticky header state + reading progress bar. */
const header = $("hd");
const progress = $("prog");

let queued = false;

function update() {
  queued = false;
  const y = window.scrollY;
  header?.classList.toggle("solid", y > 40);

  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${Math.min(100, (y / Math.max(max, 1)) * 100)}%`;
  }
}

function onScroll() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(update);
}

update();
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll, { passive: true });
