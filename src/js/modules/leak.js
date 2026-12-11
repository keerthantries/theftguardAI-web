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
  var lg2 = $("lg2");
  var lkb = $("lkb");
  if (!lg2 || !lkb) return;
  lg2.innerHTML = g;
  lkb.onclick = function () {
    var on = $("lkw")?.classList.toggle("on");
    this.textContent = on ? "Turn off DarshaAI" : "Turn on DarshaAI";
    if ($("lkc")) {
      $("lkc").textContent = on
        ? "With DarshaAI, each leak is spotted and plugged as it opens."
        : "Without DarshaAI, money leaks out quietly, a little at a time.";
    }
  };
})();
