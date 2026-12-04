import { $, $$, reducedMotion } from "../lib/dom.js";

/** Syncs the real-footage timeline to the background video. */
const video = document.querySelector("#realtime video");
const steps = $$("#rtSteps li");
const toast = $("rtToast");
const fill = $("rtFill");
const thresholds = [0, 0.22, 0.5, 0.78];

function update(progress) {
  steps.forEach((step, index) => {
    step.classList.toggle("on", progress >= thresholds[index]);
  });
  toast?.classList.toggle("on", progress >= 0.8);
  if (fill) fill.style.width = `${progress * 100}%`;
}

if (video) {
  video.addEventListener("timeupdate", () => {
    if (video.duration) update(video.currentTime / video.duration);
  });

  // Only play while the section is on screen.
  new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          video.play()?.catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.25 },
  ).observe(video);

  // If the source fails, keep the timeline moving so the section still reads.
  video.addEventListener("error", () => {
    const started = Date.now();
    setInterval(() => update(((Date.now() - started) % 12000) / 12000), 100);
  });

  if (reducedMotion) {
    video.removeAttribute("autoplay");
    video.pause();
    update(0.9);
  }
}
