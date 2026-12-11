import { $ } from "../lib/dom.js";

/* proof rings and chart */
(function () {
  var V = [100, 96, 91, 84, 77, 70, 63, 56, 50, 46, 42, 40],
    P = "",
    A = "";
  V.forEach(function (v, i) {
    var x = 40 + i * (460 / 11),
      y = 220 - (v / 100) * 170;
    P += (i ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
  });
  A = P + " L500 220 L40 220Z";
  var lc = $("lc");
  var lcRect = $("lcRect");
  var la = $("la");
  var ld = $("ld");
  var proofEl = document.querySelector(".proof");
  if (!lc || !la || !ld || !proofEl) return;

  lc.setAttribute("d", P);
  la.setAttribute("d", A);
  if (lcRect) {
    lcRect.style.transformOrigin = "40px 0";
    lcRect.style.transform = "scaleX(0)";
    lcRect.style.transition = "transform 2s ease";
  }
  var ex = 500,
    ey = 220 - 0.4 * 170;
  ld.setAttribute("cx", ex);
  ld.setAttribute("cy", ey);
  ld.style.opacity = 0;
  ld.style.transition = "opacity .4s 2s";
  var io2 = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        [].forEach.call(document.querySelectorAll(".rf"), function (r) {
          r.style.strokeDashoffset = 301.6 * (1 - r.dataset.p / 100);
        });
        if (lcRect) {
          lcRect.style.transform = "scaleX(1)";
        }
        la.style.opacity = 1;
        ld.style.opacity = 1;
        io2.disconnect();
      });
    },
    { threshold: 0.3 },
  );
  io2.observe(proofEl);
})();
