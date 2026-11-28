import { $ } from "../lib/dom.js";

/* live demo: shopper pockets an item */
var cv = $("cv");
if (cv && cv.getContext) {
  var c = cv.getContext("2d"),
    reduce = matchMedia("(prefers-reduced-motion:reduce)").matches,
    on = false,
    done = false;
function lp(a, b, t) {
  return a + (b - a) * t;
}
function sg(t, a, b) {
  return Math.max(0, Math.min(1, (t - a) / (b - a)));
}
function ez(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}
function ln(x1, y1, x2, y2, w, col) {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}
function human(px, fy, s, wk, hand) {
  var sw = Math.sin(wk) * 26 * s,
    hy = fy - 140 * s,
    sy = fy - 230 * s,
    K = {};
  ln(px, hy, px + sw, fy, 17 * s, "#3c4043");
  ln(px, hy, px - sw, fy, 17 * s, "#3c4043");
  c.fillStyle = "#a08f91";
  c.beginPath();
  c.roundRect(px - 32 * s, sy, 64 * s, 92 * s, 14 * s);
  c.fill();
  c.fillStyle = "#80868b";
  c.beginPath();
  c.roundRect(px + 8 * s, hy - 22 * s, 26 * s, 22 * s, 5 * s);
  c.fill();
  c.fillStyle = "#d9b99b";
  c.beginPath();
  c.arc(px, fy - 264 * s, 24 * s, 0, 7);
  c.fill();
  c.fillStyle = "#3a2a2c";
  c.beginPath();
  c.arc(px, fy - 272 * s, 24 * s, Math.PI, 0);
  c.fill();
  var sh = [px + 26 * s, sy + 14 * s],
    h = hand || [px + 34 * s + Math.sin(wk + 3) * 14 * s, hy + 4 * s],
    el = [(sh[0] + h[0]) / 2 + 10 * s, (sh[1] + h[1]) / 2 + 14 * s];
  var fs = [px - 26 * s, sy + 14 * s],
    fh = [px - 36 * s - Math.sin(wk + 3) * 12 * s, hy + 2 * s];
  ln(fs[0], fs[1], fh[0], fh[1], 13 * s, "#80868b");
  ln(sh[0], sh[1], el[0], el[1], 14 * s, "#a08f91");
  ln(el[0], el[1], h[0], h[1], 13 * s, "#a08f91");
  c.fillStyle = "#d9b99b";
  c.beginPath();
  c.arc(h[0], h[1], 7 * s, 0, 7);
  c.fill();
  K.h = h;
  K.p = [px, fy - 264 * s];
  K.s = sh;
  K.e = el;
  K.hip = [px, hy];
  K.l = [px + sw, fy];
  K.r = [px - sw, fy];
  return K;
}
function skel(K, col) {
  c.fillStyle = col;
  [K.p, K.s, K.e, K.h, K.hip, K.l, K.r].forEach(function (q) {
    c.beginPath();
    c.arc(q[0], q[1], 4.5, 0, 7);
    c.fill();
  });
}
function box(x, y, w, h, col, l) {
  c.strokeStyle = col;
  c.lineWidth = 2.5;
  c.strokeRect(x, y, w, h);
  c.font = "600 13px IBM Plex Mono,monospace";
  var tw = c.measureText(l).width + 14;
  c.fillStyle = col;
  c.fillRect(x, y - 22, tw, 22);
  c.fillStyle = "#07121d";
  c.fillText(l, x + 7, y - 6);
}
var PAL = [
  "#b06a3b",
  "#e0a13a",
  "#5aa57a",
  "#a67a3f",
  "#c4545a",
  "#a05555",
];
function fr(ms) {
  var T = 13,
    t = (ms / 1000) % T;
  var g = c.createLinearGradient(0, 0, 0, 640);
  g.addColorStop(0, "#1b1214");
  g.addColorStop(1, "#0e090a");
  c.fillStyle = g;
  c.fillRect(0, 0, 560, 640);
  c.fillStyle = "#150e10";
  c.fillRect(0, 545, 560, 95);
  c.strokeStyle = "#322225";
  c.lineWidth = 1;
  for (var i = 0; i < 6; i++) {
    ln(280, 545, i * 112, 640, 1, "#322225");
  }
  [575, 615].forEach(function (y) {
    ln(0, y, 560, y, 1, "#322225");
  });
  c.fillStyle = "#241819";
  c.fillRect(80, 250, 460, 300);
  [290, 400, 510].forEach(function (py, r) {
    c.fillStyle = "#3a2a2c";
    c.fillRect(80, py, 460, 8);
    for (var k = 0; k < 9; k++) {
      if (r == 1 && k == 5 && t < 4.4) continue;
      if (r == 1 && k == 5) {
        continue;
      }
      c.fillStyle = PAL[(k + r * 2) % 6];
      c.fillRect(104 + 52 * k, py - 46, 40, 46);
    }
  });
  if (t < 4.4) {
    c.fillStyle = "#ffb020";
    c.fillRect(364, 354, 40, 46);
  }
  var mv = t < 3 || t > 9.2,
    wk = mv ? (ms / 1000) * 7 : 0;
  var px =
    t < 3
      ? lp(-60, 280, ez(sg(t, 0, 3)))
      : t < 9.2
        ? 280
        : lp(280, 760, ez(sg(t, 9.2, 13)));
  /* background shopper */
  var bx = lp(700, -80, t / T);
  human(bx, 590, 0.55, (ms / 1000) * 6, null);
  box(bx - 34, 420, 68, 175, "#e0404a", "Person 2");
  var rest = [px + 36, 470],
    it = [px + 104, 376],
    pk = [px + 26, 492],
    hd = null;
  if (t >= 3 && t < 4.2)
    hd = [
      lp(rest[0], it[0], ez(sg(t, 3, 4.2))),
      lp(rest[1], it[1], ez(sg(t, 3, 4.2))),
    ];
  else if (t >= 4.2 && t < 4.6) hd = it;
  else if (t >= 4.6 && t < 6)
    hd = [
      lp(it[0], pk[0], ez(sg(t, 4.6, 6))),
      lp(it[1], pk[1], ez(sg(t, 4.6, 6))),
    ];
  else if (t >= 6 && t < 6.4) hd = pk;
  else if (t >= 6.4 && t < 7.6)
    hd = [
      lp(pk[0], rest[0], ez(sg(t, 6.4, 7.6))),
      lp(pk[1], rest[1], ez(sg(t, 6.4, 7.6))),
    ];
  var K = human(px, 620, 1, wk, hd);
  if (t >= 4.2 && t < 6.1) {
    c.fillStyle = "#ffb020";
    c.fillRect(K.h[0] - 14, K.h[1] - 30, 28, 32);
  }
  if (px > -20 && px < 700) {
    var alert1 = t >= 6.2 && t < 11,
      an = t >= 4.6 && t < 6.2;
    var col = alert1 ? "#ff4d4f" : an ? "#ffb020" : "#e0404a",
      lb = alert1
        ? "Concealment 96%"
        : an
          ? "Analyzing gesture"
          : "Person 1 tracking";
    if (t > 3 && t < 11) skel(K, alert1 ? "#ff4d4f" : "#e0404a");
    box(px - 56, 316, 130, 322, col, lb);
    if (t >= 6.2 && t < 8.4) {
      var r = lp(10, 70, sg(t, 6.2, 8.4));
      c.strokeStyle = "rgba(255,77,79," + (1 - sg(t, 6.2, 8.4)) + ")";
      c.lineWidth = 3;
      c.beginPath();
      c.arc(pk[0], pk[1], r, 0, 7);
      c.stroke();
    }
  }
  /* HUD */
  c.fillStyle = "#f1f1f1";
  c.font = "600 13px IBM Plex Mono,monospace";
  c.fillText("CAM 03 · AISLE 2", 44, 50);
  c.fillText(new Date().toTimeString().slice(0, 8), 440, 50);
  if (Math.floor(ms / 500) % 2 || reduce) {
    c.fillStyle = "#ff4d4f";
    c.beginPath();
    c.arc(30, 45, 5, 0, 7);
    c.fill();
  }
  c.strokeStyle = "#f1f1f1";
  c.lineWidth = 2;
  [
    [18, 18, 1, 1],
    [542, 18, -1, 1],
    [18, 622, 1, -1],
    [542, 622, -1, -1],
  ].forEach(function (q) {
    c.beginPath();
    c.moveTo(q[0], q[1] + q[3] * 22);
    c.lineTo(q[0], q[1]);
    c.lineTo(q[0] + q[2] * 22, q[1]);
    c.stroke();
  });
  c.fillStyle = "#a08f91";
  c.font = "12px IBM Plex Mono,monospace";
  c.fillText("VSAAS AI · gesture model · live", 44, 616);
  var show = t >= 6.4 && t < 11.2;
  if (show !== on) {
    on = show;
    $("ac").classList.toggle("on", show);
    if (!show && done) {
      done = false;
      $("acb").innerHTML =
        "<button>Review clip</button><button>False alarm</button>";
      bind();
    }
  }
  $("chip").classList.toggle("on", t >= 7.2 && t < 11);
  if (!reduce) requestAnimationFrame(fr);
}
function bind() {
  [].forEach.call($("acb").querySelectorAll("button"), function (b) {
    b.onclick = function () {
      done = true;
      $("acb").innerHTML =
        "<span>Thanks. Model updated for this store.</span>";
    };
  });
}
bind();
if (reduce) {
  fr(7500);
  if ($("ac")) $("ac").classList.add("on");
  if ($("chip")) $("chip").classList.add("on");
} else requestAnimationFrame(fr);
}
