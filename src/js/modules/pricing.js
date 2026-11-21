import { $ } from "../lib/dom.js";

/* pricing */
var PL = [
  {
    n: "Starter",
    p: 6999,
    l: 4,
    f: [
      "Up to 8 camera feeds",
      "4 AI modules of your choice",
      "Real-time alerts on dashboard",
      "30-day video retention",
      "Dashboard for up to 3 branches",
      "1 user account",
      "Email and chat support",
    ],
  },
  {
    n: "Growth",
    p: 11999,
    l: 8,
    pop: 1,
    f: [
      "Up to 20 camera feeds",
      "8 AI modules of your choice",
      "Mobile and dashboard alerts",
      "15-second evidence clip per alert",
      "60-day video retention",
      "Staff metrics, queue and footfall insights",
      "Dashboard for up to 10 branches",
      "5 user accounts",
    ],
  },
  {
    n: "Enterprise",
    p: 0,
    l: 12,
    f: [
      "Unlimited camera feeds",
      "All AI modules",
      "Custom retention",
      "Multi-location management with SSO",
      "AI Security Assistant and API access",
      "Dedicated success manager",
    ],
  },
];
var MODS = [
  "Concealment Watch",
  "Billing Guard",
  "Staff Activity Map",
  "Queue and Flow",
  "Shelf and Shrink",
  "Behaviour and Safety",
  "Intrusion Zones",
  "Crowd Count",
  "Table Status",
  "Service Time",
  "Hygiene Check",
  "Cash and Order Match",
];
var cur = 1,
  yr = false,
  pick = [];
function price(p) {
  return p
    ? "₹" +
        Math.round(yr ? p * 0.8 : p).toLocaleString("en-IN") +
        "<small> / store / month</small>"
    : "Custom<small> pricing</small>";
}
function rp() {
  $("plans").innerHTML = PL.map(function (x, i) {
    return (
      '<div class="plan' +
      (i == cur ? " sel" : "") +
      '">' +
      (x.pop ? '<span class="tag">Most chosen</span>' : "") +
      "<h3>" +
      x.n +
      '</h3><div class="price">' +
      price(x.p) +
      "</div><ul>" +
      x.f
        .map(function (t) {
          return "<li>" + t + "</li>";
        })
        .join("") +
      '</ul><button class="btn' +
      (i == cur ? "" : " g") +
      '" data-i="' +
      i +
      '">' +
      (i == cur ? "Selected" : "Choose " + x.n) +
      "</button></div>"
    );
  }).join("");
  [].forEach.call($("plans").querySelectorAll("button"), function (b) {
    b.onclick = function () {
      cur = +b.dataset.i;
      pick = pick.slice(0, PL[cur].l);
      rp();
    };
  });
  var L = PL[cur].l;
  $("pk").textContent = "Choose your AI modules";
  $("pn").textContent =
    PL[cur].n +
    " plan: " +
    pick.length +
    " of " +
    L +
    " modules selected.";
  $("mods").innerHTML = "";
  MODS.forEach(function (m) {
    var b = document.createElement("button"),
      on2 = pick.indexOf(m) > -1;
    b.textContent = m;
    b.setAttribute("aria-pressed", on2);
    b.disabled = !on2 && pick.length >= L;
    b.onclick = function () {
      on2 ? pick.splice(pick.indexOf(m), 1) : pick.push(m);
      rp();
    };
    $("mods").appendChild(b);
  });
}
$("bm").onclick = function () {
  yr = false;
  $("bm").setAttribute("aria-pressed", true);
  $("by").setAttribute("aria-pressed", false);
  rp();
};
$("by").onclick = function () {
  yr = true;
  $("by").setAttribute("aria-pressed", true);
  $("bm").setAttribute("aria-pressed", false);
  rp();
};
pick = ["Concealment Watch", "Billing Guard", "Queue and Flow"];
rp();
