import { $ } from "../lib/dom.js";

/* calculator */
function calc() {
  var a = +$("r1").value,
    s = +$("r2").value,
    r = +$("r3").value,
    q = +$("r4").value,
    l = (a * 100000 * 12 * s * r) / 100;
  $("v4").textContent = q + "%";
  $("sb").style.width = q + "%";
  $("v1").textContent = "₹" + a + " lakh";
  $("v2").textContent = s;
  $("v3").textContent = r + "%";
  var f = function (n) {
    return n >= 1e7
      ? "₹" + (n / 1e7).toFixed(2) + " crore"
      : "₹" + (n / 1e5).toFixed(1) + " lakh";
  };
  $("loss").textContent = f(l);
  $("rec").textContent = f((l * q) / 100);
}
["r1", "r2", "r3", "r4"].forEach(function (i) {
  $(i).oninput = calc;
});
calc();
