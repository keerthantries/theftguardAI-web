import { $ } from "../lib/dom.js";

/* leak diagram */
(function () {
  var g = "";
  [
    ["Theft", 215],
    ["Billing gaps", 305],
    ["Idle time", 395],
    ["Hygiene lapses", 485],
  ].forEach(function (h, i) {
    g +=
      '<circle class="drop" cx="' +
      h[1] +
      '" cy="228" r="4.5" style="animation-delay:' +
      i * 0.3 +
      's"/><circle class="drop" cx="' +
      h[1] +
      '" cy="228" r="4.5" style="animation-delay:' +
      (i * 0.3 + 0.65) +
      's"/><circle class="plug" cx="' +
      h[1] +
      '" cy="220" r="11"/><text class="lbl" x="' +
      h[1] +
      '" y="312">' +
      h[0] +
      "</text>";
  });
  $("lg2").innerHTML = g;
  $("lkb").onclick = function () {
    var on = $("lkw").classList.toggle("on");
    this.textContent = on ? "Turn off VSAAS" : "Turn on VSAAS";
    $("lkc").textContent = on
      ? "With VSAAS, each leak is spotted and plugged as it opens."
      : "Without VSAAS, money leaks out quietly, a little at a time.";
  };
})();
