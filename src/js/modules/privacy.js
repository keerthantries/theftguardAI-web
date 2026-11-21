import { $ } from "../lib/dom.js";

/* privacy preview */
var pc = $("pv").getContext("2d"),
  blur = true;
function pdraw() {
  pc.fillStyle = "#0e1d38";
  pc.fillRect(0, 0, 520, 220);
  [
    [60, 90],
    [300, 90],
  ].forEach(function (p) {
    pc.fillStyle = "#1b3563";
    pc.fillRect(p[0], p[1], 160, 26);
  });
  [
    [150, 150],
    [380, 150],
  ].forEach(function (p) {
    pc.fillStyle = "#d0d4d8";
    pc.fillRect(p[0] - 12, p[1] - 20, 24, 44);
    pc.beginPath();
    pc.arc(p[0], p[1] - 34, 12, 0, 7);
    pc.fill();
    if (blur) {
      pc.fillStyle = "#6b7280";
      pc.fillRect(p[0] - 14, p[1] - 48, 28, 28);
    } else {
      pc.fillStyle = "#07142b";
      pc.fillRect(p[0] - 6, p[1] - 38, 4, 4);
      pc.fillRect(p[0] + 3, p[1] - 38, 4, 4);
      pc.fillRect(p[0] - 5, p[1] - 28, 10, 2);
    }
  });
}
pdraw();
$("sw").onclick = function () {
  blur = !blur;
  this.setAttribute("aria-checked", blur);
  $("pvl").textContent = blur
    ? "Privacy blur is on"
    : "Blur off: manager review of confirmed incident";
  pdraw();
};
