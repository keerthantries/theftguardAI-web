import { $ } from "../lib/dom.js";

/* ---------- demo data ---------- */
const STORES = {
  bengaluru: {
    name: "Bengaluru",
    alerts: 11,
    week: 14,
    peak: "4–6 pm",
    zone: "cosmetics aisle",
    top: "suspected concealment",
    clips: [
      ["Concealment · Cosmetics aisle", "Cam 07 · 4:12 pm · 0:18"],
      ["Concealment · Aisle 3", "Cam 04 · 5:03 pm · 0:22"],
    ],
  },
  hyderabad: {
    name: "Hyderabad",
    alerts: 6,
    week: 9,
    peak: "6–8 pm",
    zone: "billing counter 2",
    top: "billing gaps",
    clips: [["Item not scanned · Counter 2", "Cam 02 · 6:41 pm · 0:15"]],
  },
  visakhapatnam: {
    name: "Visakhapatnam",
    alerts: 4,
    week: 6,
    peak: "after hours",
    zone: "loading bay",
    top: "after-hours entry",
    clips: [["Loading bay entry", "Cam 11 · 1:42 am · 0:31"]],
  },
  chennai: {
    name: "Chennai",
    alerts: 3,
    week: 5,
    peak: "12–2 pm",
    zone: "electronics wall",
    top: "suspected concealment",
    clips: [["Concealment · Electronics", "Cam 05 · 1:10 pm · 0:20"]],
  },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const has = (q, words) => words.some((w) => q.includes(w));

/* ---------- intent engine ---------- */
let last = null; // context for follow-ups

function respond(raw) {
  const q = raw.toLowerCase();
  const list = Object.values(STORES);
  const ranked = [...list].sort((a, b) => b.alerts - a.alerts);
  const total = list.reduce((s, x) => s + x.alerts, 0);

  // store mentioned
  const hit = list.find((s) => q.includes(s.name.toLowerCase().slice(0, 5)));
  if (hit) {
    last = { clips: hit.clips };
    return {
      text: `${hit.name}: **${hit.alerts} alerts today** and ${hit.week} this week. Most are ${hit.top}, mainly around the ${hit.zone}, with a peak at ${hit.peak}. I've linked the clips.`,
      clips: hit.clips,
      follow: [
        "Which store had the most alerts today?",
        "Summarize this week’s incidents",
      ],
    };
  }

  if (has(q, ["clip", "footage", "evidence", "show me", "video"]) && last) {
    return {
      text: "Here are the clips linked to that answer.",
      clips: last.clips,
      follow: ["Show intrusion attempts last night"],
    };
  }

  if (
    has(q, [
      "most alert",
      "which store",
      "worst",
      "highest",
      "top store",
      "ranking",
      "compare",
    ])
  ) {
    const t = ranked[0];
    last = { clips: t.clips };
    return {
      text: `${t.name} had the most alerts today with **${t.alerts} of ${total}**, mostly near the ${t.zone} around ${t.peak}. Next: ${ranked[1].name} (${ranked[1].alerts}) and ${ranked[2].name} (${ranked[2].alerts}). I suggest extra floor staff at ${t.name} in that window.`,
      clips: t.clips,
      follow: ["What about Chennai?", "When is our peak time?"],
    };
  }

  if (
    has(q, [
      "intrusion",
      "last night",
      "after hours",
      "break",
      "overnight",
      "night",
    ])
  ) {
    const c = [
      ["Loading bay entry · Visakhapatnam", "Cam 11 · 1:42 am · 0:31"],
    ];
    last = { clips: c };
    return {
      text: "**2 events** last night. A person entered the Visakhapatnam loading bay at 1:42 am and left after 3 minutes. A 3:10 am event was an animal and is marked false alarm. No forced entry detected.",
      clips: c,
      follow: [
        "How many false alarms this week?",
        "Summarize this week’s incidents",
      ],
    };
  }

  if (has(q, ["false alarm", "false positive", "accuracy"])) {
    return {
      text: "**3 false alarms** this week out of 37 alerts (about 8%). Two were animals in the loading bay and one was a reflection on glass at Chennai. All are excluded from the incident count.",
      follow: [
        "Show intrusion attempts last night",
        "Which store had the most alerts today?",
      ],
    };
  }

  if (has(q, ["billing", "pos", "counter", "cash", "scan"])) {
    const c = STORES.hyderabad.clips;
    last = { clips: c };
    return {
      text: "**8 billing gaps** this week, mostly at Hyderabad counter 2 between 6 and 8 pm. Items passed the scanner without a matching POS entry. I'd review that cashier's evening shifts first.",
      clips: c,
      follow: ["Tell me about Hyderabad", "When is our peak time?"],
    };
  }

  if (has(q, ["conceal", "theft", "shoplift", "steal", "cosmetic"])) {
    const c = STORES.bengaluru.clips;
    last = { clips: c };
    return {
      text: "**19 suspected concealment cases** this week, the biggest category. Over half are in the Bengaluru cosmetics aisle and the Chennai electronics wall, usually in the evening.",
      clips: c,
      follow: ["Tell me about Bengaluru", "When is our peak time?"],
    };
  }

  if (has(q, ["peak", "busiest", "when", "staff", "rush"])) {
    return {
      text: "Incidents peak on **Friday evenings between 4 and 8 pm**. Weekday mornings are quiet. Adding one floor staff member in that window at Bengaluru and Hyderabad would cover about 60% of the risk.",
      follow: [
        "Summarize this week’s incidents",
        "Which store had the most alerts today?",
      ],
    };
  }

  if (has(q, ["week", "summary", "summarize", "report", "export", "trend"])) {
    return {
      text: "**34 incidents** across 4 stores, up 12% on last week. Most were suspected concealment (19), then billing gaps (8), and other (7). Friday evening is the peak. The weekly report is ready to export.",
      follow: ["Show the clips", "When is our peak time?"],
    };
  }

  if (has(q, ["hello", "hi", "hey", "help", "what can"])) {
    return {
      text: "I can summarize incidents, compare stores, check overnight events, look at billing gaps or find peak times, and I link the clips. Try a store name too.",
      follow: [
        "Which store had the most alerts today?",
        "Show intrusion attempts last night",
      ],
    };
  }

  return {
    text: "I couldn't match that to your data. I can answer about alerts by store, last night's intrusions, billing gaps, concealment, false alarms, peak times and weekly summaries.",
    follow: [
      "Which store had the most alerts today?",
      "Summarize this week’s incidents",
    ],
  };
}

/* ---------- UI ---------- */
function bubble(cls) {
  const d = document.createElement("div");
  d.className = "m " + cls;
  $("msgs").appendChild(d);
  scroll();
  return d;
}
function scroll() {
  const m = $("msgs");
  m.scrollTop = m.scrollHeight;
}

// **bold** rendered safely
function paint(el, text) {
  el.textContent = "";
  text.split("**").forEach((part, i) => {
    if (i % 2) {
      const b = document.createElement("b");
      b.textContent = part;
      el.appendChild(b);
    } else {
      el.appendChild(document.createTextNode(part));
    }
  });
}

function clipCard([title, meta]) {
  const c = document.createElement("div");
  c.className = "clipc";
  c.innerHTML =
    '<div class="cth"><div class="mv"><u></u></div></div><div><b></b><span></span></div>';
  c.querySelector("b").textContent = title;
  c.querySelector("span").textContent = meta;
  return c;
}

function setChips(items) {
  const box = $("chips");
  box.textContent = "";
  items.forEach((q) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = q;
    b.onclick = () => ask(q);
    box.appendChild(b);
  });
}

let busy = false;
async function ask(q) {
  q = q.trim();
  if (!q || busy) return;
  busy = true;
  $("askin").value = "";
  $("askin").disabled = true;
  $("asksend").disabled = true;

  bubble("u").textContent = q;
  const d = bubble("a");
  d.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';

  const res = respond(q);
  await sleep(700 + Math.random() * 700);

  const words = res.text.split(" ");
  let shown = "";
  d.textContent = "";
  for (const w of words) {
    shown += (shown ? " " : "") + w;
    paint(d, shown.split("**").length % 2 ? shown : shown + "**");
    scroll();
    await sleep(22);
  }
  paint(d, res.text);

  (res.clips || []).forEach((c) => d.appendChild(clipCard(c)));
  scroll();
  setChips(res.follow || []);

  busy = false;
  $("askin").disabled = false;
  $("asksend").disabled = false;
  $("askin").focus({ preventScroll: true });
}

function init(attempt = 0) {
  if (!$("msgs") || !$("chips") || !$("askform")) {
    if (attempt < 40) setTimeout(() => init(attempt + 1), 100);
    return;
  }
  setChips([
    "Which store had the most alerts today?",
    "Show intrusion attempts last night",
    "Summarize this week’s incidents",
  ]);
  $("askform").addEventListener("submit", (e) => {
    e.preventDefault();
    ask($("askin").value);
  });
  $("clearchat").addEventListener("click", () => {
    if (busy) return;
    last = null;
    $("msgs").innerHTML =
      '<div class="m a">Hello. Ask about incidents across your sites, or pick a question below.</div>';
    setChips([
      "Which store had the most alerts today?",
      "Show intrusion attempts last night",
      "Summarize this week’s incidents",
    ]);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => init(), { once: true });
} else {
  init();
}
