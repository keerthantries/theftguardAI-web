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
      "Dedicated success manager",
    ],
  },
];
var MODS = [
  "Item Concealment",
  "Pocketing",
  "Sweethearting (Cashier Fraud)",
  "Unbagged Item",
  "Cart Pushout",
  "Restricted Area Trespass",
  "Fallen / Dropped Item",
  "Blacklisted Person",
  "Suspicious Bending / Tampering",
  "Suspicious Loitering",
  "Queue line exceeded alert",
  "General Theft Detection",
];
var cur = -1,
  yr = false,
  pick = [];
function price(p) {
  if (!p) return "Custom<small> pricing</small>";
  var value = Math.min(Math.round(yr ? p * 0.8 : p), 9999999);
  var amount = value.toLocaleString("en-IN");
  var long = amount.replace(/\D/g, "").length >= 6 ? ' class="price-sm"' : "";
  return (
    "<span" +
    long +
    ">₹" +
    amount +
    "</span><small> / store / month</small>"
  );
}
function updateFormPlan() {
  var plan = PL[cur];
  var planInput = $("selected-plan-input");
  var modulesInput = $("selected-modules-input");
  var summary = $("selected-plan-summary");

  if (!plan) {
    if (planInput) planInput.value = "";
    if (modulesInput) modulesInput.value = "";
    if (summary)
      summary.textContent = "Please select a plan and AI modules";
    return;
  }

  var slug = plan.slug || plan.n.toLowerCase();
  if (planInput) planInput.value = slug;
  if (modulesInput) modulesInput.value = JSON.stringify(pick);

  if (summary)
    summary.textContent =
      plan.n +
      " · " +
      pick.length +
      " of " +
      plan.l +
      " AI modules" +
      (pick.length ? ": " + pick.join(", ") : " selected");
}

function rp() {
  updateFormPlan();
  var planCount = PL.length;
  var cols =
    planCount === 4 ? 4 : planCount === 2 ? 2 : planCount === 1 ? 1 : 3;
  if ($("plans")) {
    $("plans").style.setProperty("--plan-cols", cols);
  }
  $("plans").innerHTML = PL.map(function (x, i) {
    var tagHtml = x.badgeText
      ? '<span class="tag">' + x.badgeText + "</span>"
      : x.pop
        ? '<span class="tag">Most chosen</span>'
        : "";
    return (
      '<div class="plan' +
      (i == cur ? " sel" : "") +
      '" data-slug="' +
      (x.slug || x.n.toLowerCase()) +
      '" data-name="' +
      x.n +
      '">' +
      tagHtml +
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
      (i == cur ? "Select AI modules" : "Choose " + x.n) +
      "</button></div>"
    );
  }).join("");
  [].forEach.call($("plans").querySelectorAll("button"), function (b) {
    b.onclick = function () {
      cur = +b.dataset.i;
      pick = pick.slice(0, PL[cur].l);
      rp();
      var picker = $("pk") || document.querySelector(".picker");
      if (picker)
        picker.scrollIntoView({ behavior: "smooth", block: "center" });
    };
  });
  var selected = PL[cur];
  if (!selected) {
    $("pk").textContent = "Choose your AI modules";
    $("pn").textContent = "Select a plan above to unlock AI modules.";
    $("mods").innerHTML = "";
    if ($("modsNext")) $("modsNext").hidden = true;
    return;
  }
  var L = selected.l;
  $("pk").textContent = "Choose your AI modules";
  $("pn").textContent =
    selected.n + " plan: " + pick.length + " of " + L + " modules selected.";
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
  var next = $("modsNext");
  if (next) next.hidden = pick.length === 0;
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
pick = [];
rp();

if ($("modsNext")) {
  $("modsNext").onclick = function () {
    var contact = document.getElementById("contact");
    if (contact) contact.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(function () {
      var first = document.getElementById("first-name");
      if (first) first.focus({ preventScroll: true });
    }, 700);
  };
}

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "/api").replace(
  /\/+$/,
  "",
);

fetch(API_BASE + "/plans")
  .then((res) => (res.ok ? res.json() : null))
  .then((data) => {
    if (data?.ok && Array.isArray(data.plans) && data.plans.length > 0) {
      PL = data.plans.map((p, idx) => {
        let limit = Number(p.aiModuleLimit);
        if (!Number.isFinite(limit) || limit <= 0) {
          const slug = p.slug?.toLowerCase() || "";
          if (slug.includes("starter")) limit = 4;
          else if (slug.includes("growth")) limit = 8;
          else if (slug.includes("enterprise")) limit = MODS.length;
          else if (idx === 0) limit = 4;
          else if (idx === 1) limit = 8;
          else limit = MODS.length;
        }
        limit = Math.max(1, Math.min(MODS.length, Math.round(limit)));

        return {
          n: p.name,
          slug: p.slug,
          p: p.price ?? 0,
          l: limit,
          pop: p.badge ? 1 : 0,
          badgeText: p.badge || "",
          f: p.features || [],
        };
      });
      if (cur >= PL.length) cur = 0;
      rp();
    }
  })
  .catch(() => {});
