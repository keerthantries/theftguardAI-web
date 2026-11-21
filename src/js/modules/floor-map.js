import { $, reducedMotion } from "../lib/dom.js";

const RM = reducedMotion;
/* live floor heatmap */
var hm = $("hm"),
  hc = hm.getContext("2d"),
  HM = 0,
  HG = new Float32Array(26 * 22),
  PP = [];
var AIS = [
    [140, 130],
    [380, 130],
    [140, 235],
    [380, 235],
    [260, 310],
    [440, 320],
  ],
  TBL = [
    [100, 110],
    [260, 110],
    [420, 110],
    [100, 250],
    [260, 250],
    [420, 250],
  ];
for (var pi = 0; pi < 8; pi++)
  PP.push({
    x: Math.random() * 520,
    y: 380 + Math.random() * 50,
    t: null,
    w: 0,
  });
function hmF(ms) {
  hc.fillStyle = "#07142b";
  hc.fillRect(0, 0, 520, 440);
  hc.strokeStyle = "#112347";
  hc.lineWidth = 1;
  for (var g = 0; g <= 520; g += 20) {
    hc.beginPath();
    hc.moveTo(g, 0);
    hc.lineTo(g, 440);
    hc.stroke();
  }
  for (g = 0; g <= 440; g += 20) {
    hc.beginPath();
    hc.moveTo(0, g);
    hc.lineTo(520, g);
    hc.stroke();
  }
  for (var i = 0; i < HG.length; i++) {
    var h = HG[i];
    if (h > 0.04) {
      hc.fillStyle =
        h > 1.3
          ? "rgba(255,77,79," + Math.min(0.65, h * 0.35) + ")"
          : h > 0.6
            ? "rgba(227,155,0," + Math.min(0.55, h * 0.5) + ")"
            : "rgba(34,211,238," + Math.min(0.5, h * 0.7) + ")";
      hc.fillRect((i % 26) * 20, Math.floor(i / 26) * 20, 20, 20);
    }
    HG[i] = h * 0.998;
  }
  hc.fillStyle = "#1b3563";
  if (!HM) {
    [
      [60, 70, 160, 22],
      [300, 70, 160, 22],
      [60, 175, 160, 22],
      [300, 175, 160, 22],
    ].forEach(function (r) {
      hc.fillRect(r[0], r[1], r[2], r[3]);
    });
    hc.fillStyle = "#254271";
    hc.fillRect(380, 350, 110, 44);
    hc.fillStyle = "#f1f1f1";
    hc.font = "11px IBM Plex Mono,monospace";
    hc.fillText("BILLING", 405, 376);
    hc.fillStyle = "#ffb020";
    hc.fillRect(64, 392, 12, 12);
    hc.fillText("Staff idle 12 min", 84, 402);
  } else {
    TBL.forEach(function (t, i) {
      hc.beginPath();
      hc.arc(t[0], t[1], 24, 0, 7);
      hc.fill();
      if (i == 3) {
        hc.strokeStyle = Math.floor(ms / 500) % 2 ? "#ff4d4f" : "#7a1f2b";
        hc.lineWidth = 3;
        hc.stroke();
        hc.fillStyle = "#ff4d4f";
        hc.font = "11px IBM Plex Mono,monospace";
        hc.fillText("Unattended 9 min", t[0] - 48, t[1] + 44);
        hc.fillStyle = "#1b3563";
      }
    });
  }
  hc.fillStyle = "#9ca3af";
  hc.font = "11px IBM Plex Mono,monospace";
  hc.fillText("ENTRANCE", 230, 432);
  PP.forEach(function (p) {
    if (!p.t || p.w > 0) {
      if (p.w > 0) p.w--;
      if (!p.t || (p.w <= 0 && Math.random() < 0.02)) {
        var L = HM ? TBL : AIS,
          q = L[Math.floor(Math.random() * L.length)];
        p.t = [
          q[0] + (Math.random() - 0.5) * 50,
          q[1] + (Math.random() - 0.5) * 50 + 30,
        ];
      }
    } else {
      var dx = p.t[0] - p.x,
        dy = p.t[1] - p.y,
        d = Math.sqrt(dx * dx + dy * dy);
      if (d < 3) {
        p.w = 60 + Math.random() * 120;
        p.t = null;
      } else {
        p.x += (dx / d) * 1.1;
        p.y += (dy / d) * 1.1;
      }
    }
    var ci = Math.floor(p.y / 20) * 26 + Math.floor(p.x / 20);
    if (ci >= 0 && ci < HG.length) HG[ci] += p.w > 0 ? 0.05 : 0.015;
    hc.fillStyle = "#d0d4d8";
    hc.beginPath();
    hc.arc(p.x, p.y, 5, 0, 7);
    hc.fill();
  });
  if (!RM) requestAnimationFrame(hmF);
}
if (RM) {
  for (var k = 0; k < 400; k++)
    PP.forEach(function (p) {
      p.x = Math.random() * 500;
      p.y = 60 + Math.random() * 320;
      HG[Math.floor(p.y / 20) * 26 + Math.floor(p.x / 20)] += 0.4;
    });
  hmF(0);
} else requestAnimationFrame(hmF);

/** Switch the floor map between retail aisles (0) and restaurant tables (1). */
export function setFloorMode(mode) {
  HM = mode;
}
