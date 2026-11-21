import { $, reducedMotion } from "../lib/dom.js";

const RM = reducedMotion;

/* dashboard: KPIs and live camera wall */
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
$("kpis").innerHTML = KP.map(function (k) {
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
var CN = [
    "Entrance",
    "Aisle 2",
    "Billing",
    "Stock room",
    "Aisle 5",
    "Exit",
  ],
  CM = [];
CN.forEach(function (n, i) {
  var d = document.createElement("div");
  d.className = "cam" + (i == 1 ? " al" : "");
  d.innerHTML =
    '<canvas width="240" height="135"></canvas><span class="lb">CAM 0' +
    (i + 1) +
    " · " +
    n +
    '</span><span class="lv">' +
    (i == 1 ? "ALERT" : "LIVE") +
    "</span>";
  $("cams").appendChild(d);
  CM.push({
    c: d.querySelector("canvas").getContext("2d"),
    al: i == 1,
    p: [0, 1, 2].map(function () {
      return {
        x: Math.random() * 240,
        v: 0.3 + Math.random() * 0.5,
        y: 75 + Math.random() * 35,
      };
    }),
  });
});
function camF(ms) {
  CM.forEach(function (k) {
    var q = k.c;
    q.fillStyle = "#0c1c38";
    q.fillRect(0, 0, 240, 135);
    q.fillStyle = "#18305a";
    q.fillRect(20, 30, 70, 10);
    q.fillRect(150, 30, 70, 10);
    q.fillRect(20, 58, 70, 10);
    q.fillRect(150, 58, 70, 10);
    k.p.forEach(function (p, j) {
      if (!RM) p.x += p.v;
      if (p.x > 260) p.x = -20;
      var red = k.al && j == 0;
      q.fillStyle = "#d0d4d8";
      q.beginPath();
      q.arc(p.x, p.y - 14, 5, 0, 7);
      q.fill();
      q.fillRect(p.x - 5, p.y - 9, 10, 18);
      q.strokeStyle = red
        ? Math.floor(ms / 400) % 2
          ? "#ff4d4f"
          : "#8a1f2b"
        : "#22d3ee";
      q.lineWidth = 1.5;
      q.strokeRect(p.x - 10, p.y - 24, 20, 42);
    });
  });
  if (!RM) requestAnimationFrame(camF);
}
requestAnimationFrame(camF);
