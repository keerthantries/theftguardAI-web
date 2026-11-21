/* Decorative particle field behind the hero. */
(function () {
  var cv = document.getElementById("fx");
  if (!cv) return;
  var cx = cv.getContext("2d"),
    W = 0,
    H = 0,
    DPR = 1,
    ps = [],
    raf = 0,
    reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

  function seed() {
    var n = Math.max(48, Math.min(190, Math.round((W * H) / 9000)));
    ps = [];
    for (var i = 0; i < n; i++) {
      ps.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.3 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -0.12 - Math.random() * 0.34,
        a: 0.25 + Math.random() * 0.5,
        tw: Math.random() * 6.28,
        ts: 0.004 + Math.random() * 0.012,
        c: Math.random() < 0.22 ? "34,211,238" : "185,212,255"
      });
    }
  }

  function size() {
    var r = cv.getBoundingClientRect();
    W = r.width;
    H = r.height;
    DPR = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    cx.setTransform(DPR, 0, 0, DPR, 0, 0);
    seed();
  }

  function draw() {
    cx.clearRect(0, 0, W, H);
    var i, j, p, q, dx, dy, d, lim = 150;
    for (i = 0; i < ps.length; i++) {
      p = ps[i];
      p.x += p.vx;
      p.y += p.vy;
      p.tw += p.ts;
      if (p.y < -12) {
        p.y = H + 10;
        p.x = Math.random() * W;
      }
      if (p.x < -12) p.x = W + 10;
      if (p.x > W + 12) p.x = -10;
    }
    for (i = 0; i < ps.length; i++) {
      p = ps[i];
      for (j = i + 1; j < ps.length; j++) {
        q = ps[j];
        dx = p.x - q.x;
        dy = p.y - q.y;
        if (dx > lim || dx < -lim || dy > lim || dy < -lim) continue;
        d = Math.sqrt(dx * dx + dy * dy);
        if (d < lim) {
          cx.beginPath();
          cx.moveTo(p.x, p.y);
          cx.lineTo(q.x, q.y);
          cx.strokeStyle =
            "rgba(125,175,255," + (0.34 * (1 - d / lim)).toFixed(3) + ")";
          cx.lineWidth = 1;
          cx.stroke();
        }
      }
    }
    for (i = 0; i < ps.length; i++) {
      p = ps[i];
      var a = p.a * (0.55 + 0.45 * Math.sin(p.tw));
      cx.beginPath();
      cx.arc(p.x, p.y, p.r, 0, 6.283);
      cx.fillStyle = "rgba(" + p.c + "," + a.toFixed(3) + ")";
      cx.fill();
    }
  }

  function loop() {
    draw();
    raf = requestAnimationFrame(loop);
  }

  size();
  if (reduce) draw();
  else {
    raf = requestAnimationFrame(loop);
    document.addEventListener("visibilitychange", function () {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(loop);
    });
  }

  var t;
  addEventListener("resize", function () {
    clearTimeout(t);
    t = setTimeout(function () {
      size();
      if (reduce) draw();
    }, 180);
  });
})();
