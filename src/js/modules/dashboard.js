import { $, reducedMotion } from "../lib/dom.js";

const RM = reducedMotion;

/* dashboard: KPIs, chart and video wall — built only when the section nears view */
var KP = [
  ["Alerts today", "22", [3, 5, 4, 7, 6, 9, 8, 11]],
  ["Cameras online", "46 / 48", [44, 45, 46, 46, 45, 46, 47, 46]],
  ["Avg. response", "8 s", [14, 12, 11, 10, 9, 9, 8, 8]],
  ["Evidence clips", "19", [2, 4, 3, 6, 8, 7, 9, 10]],
];
function spark(a) {
  var mn = Math.min.apply(0, a),
    mx = Math.max.apply(0, a),
    p = a.map(function (v, i) {
      return (
        (i * (120 / (a.length - 1))).toFixed(1) +
        " " +
        (32 - ((v - mn) / (mx - mn || 1)) * 28).toFixed(1)
      );
    });
  return (
    '<svg viewBox="0 0 120 34" preserveAspectRatio="none"><path d="M' +
    p.join(" L") +
    '" fill="none" stroke="var(--lens)" stroke-width="2"/></svg>'
  );
}

/* Video wall - 3 videos repeated in 2 rows */
const VIDEOS = [
  "https://res.cloudinary.com/doqbjnliq/video/upload/v1795771812/herovideo_qiguvy.mp4",
  "https://res.cloudinary.com/doqbjnliq/video/upload/v1795771813/clip_50bb4230-541e-4549-802c-b6e4da997cef_1795699861969_bylfxl.mp4",
  "https://res.cloudinary.com/doqbjnliq/video/upload/v1795771812/clip_0630fbc2-9a35-4eb6-b6a7-42825bd6f2dc_1795692153951_lowref.mp4",
];
const ORDER = [0, 2, 1, 1, 0, 2];
const LABELS = ["Entrance", "Aisle 2", "Billing", "Stock room", "Aisle 5", "Exit"];

let built = false;

function build() {
  if (built) return;
  built = true;

  const kpis = $("kpis");
  if (kpis) {
    kpis.innerHTML = KP.map(function (k) {
      return (
        '<div class="kpi"><small>' +
        k[0] +
        "</small><b>" +
        k[1] +
        "</b>" +
        spark(k[2]) +
        "</div>"
      );
    }).join("");
  }

  const cams = $("cams");
  if (cams) {
    cams.innerHTML = ORDER.map(function (idx, i) {
      return (
        '<div class="cam">' +
        '<video class="wall-video" src="' +
        VIDEOS[idx] +
        '" autoPlay loop muted playsInline preload="metadata"></video>' +
        '<span class="lb">CAM 0' +
        (i + 1) +
        " · " +
        LABELS[i] +
        '</span><span class="lv">LIVE</span>' +
        "</div>"
      );
    }).join("");
  }
}

function start() {
  build();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start, { once: true });
} else {
  start();
}
