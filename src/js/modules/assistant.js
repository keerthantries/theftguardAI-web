import { $ } from "../lib/dom.js";

/* ---------- demo data (same numbers as the dashboard section) ---------- */
const STORES = {
  bengaluru: {
    name: "Bengaluru",
    short: "Bengaluru",
    alerts: 11,
    week: 14,
    conceal: 10,
    billing: 1,
    peak: "4–6 pm",
    zone: "cosmetics aisle",
    cz: "cosmetics aisle",
    top: "suspected concealment",
    cams: [12, 12],
    risk: "High",
    night: 0,
    fa: 0,
    clips: [
      ["Concealment · Cosmetics aisle", "Cam 07 · 4:12 pm · 0:18"],
      ["Concealment · Aisle 3", "Cam 04 · 5:03 pm · 0:22"],
    ],
  },
  hyderabad: {
    name: "Hyderabad",
    short: "Hyderabad",
    alerts: 7,
    week: 9,
    conceal: 3,
    billing: 5,
    peak: "6–8 pm",
    zone: "billing counter 2",
    cz: "grocery aisles",
    top: "billing gaps",
    cams: [18, 18],
    risk: "Elevated",
    night: 0,
    fa: 0,
    clips: [["Item not scanned · Counter 2", "Cam 02 · 6:41 pm · 0:15"]],
  },
  visakhapatnam: {
    name: "Visakhapatnam",
    short: "Vizag",
    alerts: 2,
    week: 6,
    conceal: 3,
    billing: 0,
    peak: "after hours",
    zone: "loading bay",
    cz: "stock room approach",
    top: "after-hours entry",
    cams: [9, 10],
    risk: "Normal",
    night: 2,
    fa: 2,
    clips: [["Loading bay entry", "Cam 11 · 1:42 am · 0:31"]],
  },
  chennai: {
    name: "Chennai",
    short: "Chennai",
    alerts: 1,
    week: 5,
    conceal: 3,
    billing: 2,
    peak: "12–2 pm",
    zone: "electronics wall",
    cz: "electronics wall",
    top: "suspected concealment",
    cams: [7, 8],
    risk: "Normal",
    night: 0,
    fa: 1,
    clips: [["Concealment · Electronics", "Cam 05 · 1:10 pm · 0:20"]],
  },
};
const KEYS = Object.keys(STORES);
const ALL = KEYS.map((k) => STORES[k]);
const sum = (f) => ALL.reduce((n, s) => n + f(s), 0);
const TODAY = sum((s) => s.alerts); // 21
const WEEK = sum((s) => s.week); // 34
const CONCEAL = sum((s) => s.conceal); // 19
const BILLING = sum((s) => s.billing); // 8
const OTHER = WEEK - CONCEAL - BILLING; // 7

const ALIAS = {
  bengaluru: ["bengaluru", "bangalore", "bengalooru", "blr"],
  hyderabad: ["hyderabad", "hyderbad", "hydrabad", "hyd"],
  visakhapatnam: ["visakhapatnam", "vishakhapatnam", "visakha", "vizag", "vsp"],
  chennai: ["chennai", "madras"],
};

const POOL = [
  "Which store had the most alerts today?",
  "Show intrusion attempts last night",
  "Summarize this week’s incidents",
  "Compare Hyderabad and Chennai",
  "When is our peak time?",
  "Are all cameras online?",
  "Where are billing gaps happening?",
  "How many false alarms this week?",
  "What should we do about Bengaluru?",
];

/* ---------- helpers ---------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const list = (a) =>
  a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a.slice(-1);
const peakTxt = (s) =>
  s.peak === "after hours" ? "after hours" : `between ${s.peak}`;
const byAlerts = (a, b) => b.alerts - a.alerts || b.week - a.week;

function findStores(q) {
  const found = [];
  KEYS.forEach((k) => {
    let at = -1;
    ALIAS[k].forEach((a) => {
      const i = q.search(new RegExp("\\b" + a + (a.length <= 3 ? "\\b" : "")));
      if (i >= 0 && (at < 0 || i < at)) at = i;
    });
    if (at >= 0) found.push([at, k]);
  });
  return found.sort((a, b) => a[0] - b[0]).map((x) => x[1]);
}

const RX = {
  greet: /^(hi|hii|hello|hey|namaste|good (morning|afternoon|evening))\b/,
  help: /\b(help|what can you|what do you do|who are you|how do you work|capabilit)/,
  thanks: /\b(thanks|thank you|thx|great|awesome|nice)\b/,
  compare:
    /\b(compar|versus|vs|differen|differ|against|better than|worse than|side by side)/,
  high: /\b(most|highest|worst|top|riskiest|biggest|maximum)\b/,
  low: /\b(least|lowest|fewest|best|safest|quietest|minimum)\b/,
  conceal: /\b(conceal|theft|thefts|shoplift|steal|stolen|pocket|tuck|pilfer)/,
  billing:
    /\b(billing|bill|pos|counter|cashier|cash|scan|sweetheart|checkout|register)\b/,
  intrusion:
    /\b(intrusion|intruder|night|overnight|after hours|after-hours|break in|trespass|loading bay|unauthori[sz]ed|restricted)/,
  falsealarm: /\b(false|accuracy|mistake|wrong alert)/,
  cameras: /\b(camera|cameras|cam|offline|online|uptime|health)\b/,
  peak: /\b(peak|busiest|rush|when|what time|hours?|timing)\b/,
  summary:
    /\b(summar|overview|report|export|trend|recap|digest|incident|incidents|week|weekly)/,
  alerts: /\b(alert|alerts|today|notification|notifications)\b/,
  clips: /\b(clip|clips|footage|evidence|video|proof|recording)/,
  recommend:
    /\b(recommend|suggest|advice|what should|action|improve|reduce|prevent|staffing|staff)/,
  badTime:
    /\b(yesterday|last week|last month|this month|month|monthly|quarter|year|yearly|annual|january|february|march|april|june|july|august|september|october|november|december)\b/,
};

let ctx = { topic: null, clips: null };
const asked = new Set();

function out(text, o = {}) {
  ctx = {
    topic: o.topic !== undefined ? o.topic : ctx.topic,
    clips: o.ctxClips || o.clips || null,
  };
  return {
    text,
    clips: o.clips || [],
    table: o.table || null,
    follow: o.follow || [],
    src: o.src || "",
  };
}

/* ---------- comparison ---------- */
function compare(keys) {
  const picked =
    keys.length >= 2
      ? keys
      : [...keys, ...KEYS.filter((k) => !keys.includes(k))];
  const L = picked.map((k) => STORES[k]);
  const metrics = [
    ["Alerts today", (s) => s.alerts, true],
    ["This week", (s) => s.week, true],
    ["Concealment", (s) => s.conceal, true],
    ["Billing gaps", (s) => s.billing, true],
    ["Peak time", (s) => s.peak],
    ["Cameras online", (s) => `${s.cams[0]}/${s.cams[1]}`],
    ["Risk level", (s) => s.risk],
  ];
  const rows = metrics.map(([label, get, num]) => {
    const vals = L.map(get);
    let hot = -1;
    if (num) {
      const max = Math.max(...vals);
      if (max > 0 && vals.filter((v) => v === max).length === 1)
        hot = vals.indexOf(max);
    }
    return { label, cells: vals.map(String), hot };
  });

  const r = [...L].sort(byAlerts);
  let text;
  if (keys.length === 1) {
    const s = STORES[keys[0]];
    const rank = [...ALL].sort(byAlerts).indexOf(s) + 1;
    const rankW = [...ALL].sort((a, b) => b.week - a.week).indexOf(s) + 1;
    text = `**${s.name} against the other stores.** It ranks **#${rank} of 4** for alerts today (${s.alerts}) and #${rankW} for incidents this week (${s.week}). Its main issue is ${s.top}.`;
  } else if (L.length === 2) {
    const [hi, lo] = r;
    text =
      hi.alerts === lo.alerts && hi.week === lo.week
        ? `**${hi.name} and ${lo.name}** are level on alerts and incidents.`
        : `**${L[0].name} vs ${L[1].name}.** ${hi.name} is busier, with **${hi.alerts} alerts today** against ${lo.alerts}, and ${hi.week} incidents this week against ${lo.week}. ${hi.name} is mainly ${hi.top}; ${lo.name} is mainly ${lo.top}.`;
  } else {
    text = `**${L.length}-store comparison.** ${r[0].name} is highest today with ${r[0].alerts} alerts and ${r[r.length - 1].name} is lowest with ${r[r.length - 1].alerts}.`;
  }
  return out(text, {
    topic: "alerts",
    table: { head: L.map((s) => s.short), rows },
    ctxClips: r[0].clips,
    follow: ["Show the clips", "When is our peak time?"],
    src: "Demo data · today and this week",
  });
}

/* ---------- ranking ---------- */
function rank(dir, metric) {
  const M = {
    alerts: ["alerts today", (s) => s.alerts],
    week: ["incidents this week", (s) => s.week],
    conceal: ["concealment cases this week", (s) => s.conceal],
    billing: ["billing gaps this week", (s) => s.billing],
  }[metric];
  const r = [...ALL].sort((a, b) =>
    dir === "low" ? M[1](a) - M[1](b) : M[1](b) - M[1](a),
  );
  const t = r[0];
  const order = r.slice(1).map((s) => `${s.name} (${M[1](s)})`);
  const advice =
    dir === "high" && metric === "alerts"
      ? ` I suggest extra floor staff at ${t.name} ${peakTxt(t)}.`
      : "";
  return out(
    `**${t.name}** has the ${dir === "low" ? "fewest" : "most"} ${M[0]} with **${M[1](t)}**. Next: ${list(order)}.${advice}`,
    {
      topic:
        metric === "alerts" ? "alerts" : metric === "week" ? "summary" : metric,
      clips: dir === "high" && metric !== "billing" ? t.clips : [],
      ctxClips: t.clips,
      follow: [`What about ${r[1].name}?`, "Compare Hyderabad and Chennai"],
      src: `Demo data · ${M[0]} · 4 stores`,
    },
  );
}

/* ---------- topic answers ---------- */
function network(topic) {
  switch (topic) {
    case "alerts": {
      const r = [...ALL].sort(byAlerts);
      return out(
        `**${TODAY} alerts** across 4 stores today. ${r[0].name} leads with ${r[0].alerts}, then ${r[1].name} (${r[1].alerts}), ${r[2].name} (${r[2].alerts}) and ${r[3].name} (${r[3].alerts}).`,
        {
          topic,
          clips: r[0].clips,
          follow: ["Compare Bengaluru and Hyderabad", "When is our peak time?"],
          src: "Demo data · alerts today · 4 stores",
        },
      );
    }
    case "conceal": {
      const r = [...ALL].sort((a, b) => b.conceal - a.conceal);
      return out(
        `**${CONCEAL} suspected concealment cases** this week, the biggest category. ${r[0].name} has ${r[0].conceal}, mostly in the ${r[0].cz}. Then ${r[1].name}, ${r[2].name} and ${r[3].name} with ${r[1].conceal} each. Evenings are the busiest window.`,
        {
          topic,
          clips: STORES.bengaluru.clips,
          follow: [
            "What should we do about Bengaluru?",
            "When is our peak time?",
          ],
          src: "Demo data · concealment · this week",
        },
      );
    }
    case "billing": {
      return out(
        `**${BILLING} billing gaps** this week. Hyderabad has ${STORES.hyderabad.billing}, mostly at counter 2 between 6 and 8 pm, then Chennai (${STORES.chennai.billing}) and Bengaluru (${STORES.bengaluru.billing}). Items passed the scanner without a matching POS entry. I'd review the evening shifts at Hyderabad counter 2 first.`,
        {
          topic,
          clips: STORES.hyderabad.clips,
          follow: ["Compare Hyderabad and Chennai", "When is our peak time?"],
          src: "Demo data · billing · this week",
        },
      );
    }
    case "intrusion":
      return out(
        "**2 events** last night, both at Visakhapatnam. A person entered the loading bay at 1:42 am and left after 3 minutes. A 3:10 am event was an animal and is marked false alarm. No forced entry detected. The other three stores had no overnight events.",
        {
          topic,
          clips: STORES.visakhapatnam.clips,
          follow: [
            "How many false alarms this week?",
            "Summarize this week’s incidents",
          ],
          src: "Demo data · last night · 4 stores",
        },
      );
    case "falsealarm":
      return out(
        `**3 false alarms** this week out of ${WEEK + 3} alerts (about 8%). Two were animals in the Visakhapatnam loading bay and one was a reflection on glass at Chennai. All are excluded from the incident count.`,
        {
          topic,
          follow: [
            "Show intrusion attempts last night",
            "Are all cameras online?",
          ],
          src: "Demo data · false alarms · this week",
        },
      );
    case "cameras": {
      const on = sum((s) => s.cams[0]);
      const tot = sum((s) => s.cams[1]);
      const off = ALL.filter((s) => s.cams[0] < s.cams[1]).map(
        (s) => `${s.name} (${s.cams[0]} of ${s.cams[1]})`,
      );
      return out(
        `**${on} of ${tot} cameras** are online. ${list(off)} each have one camera offline and need a check. The other stores are fully online.`,
        {
          topic,
          follow: [
            "Which store had the most alerts today?",
            "Compare Hyderabad and Chennai",
          ],
          src: "Demo data · camera status",
        },
      );
    }
    case "peak":
      return out(
        "Incidents peak on **Friday evenings between 4 and 8 pm**. Weekday mornings are quiet. Bengaluru peaks 4–6 pm and Hyderabad 6–8 pm, so one extra floor staff member in those windows would cover about 60% of the risk.",
        {
          topic,
          follow: [
            "What should we do about Bengaluru?",
            "Summarize this week’s incidents",
          ],
          src: "Demo data · this week",
        },
      );
    default:
      return out(
        `**${WEEK} incidents** across 4 stores, up 12% on last week. Most were suspected concealment (${CONCEAL}), then billing gaps (${BILLING}) and other (${OTHER}). Bengaluru accounts for ${STORES.bengaluru.week}. Friday evening is the peak. The weekly report is ready to export.`,
        {
          topic: "summary",
          follow: ["Show the clips", "When is our peak time?"],
          src: "Demo data · this week · 4 stores",
        },
      );
  }
}

function forStore(topic, k) {
  const s = STORES[k];
  const src = `Demo data · ${s.name}`;
  const n = (x, w) => `${x} ${w}${x === 1 ? "" : "s"}`;
  switch (topic) {
    case "conceal":
      return out(
        s.conceal
          ? `${s.name}: **${n(s.conceal, "concealment case")}** this week out of ${s.week} incidents, mostly around the ${s.cz}. The peak window is ${s.peak}.`
          : `No concealment cases at ${s.name} this week.`,
        {
          topic,
          clips:
            s.conceal && (k === "bengaluru" || k === "chennai") ? s.clips : [],
          follow: [
            "Compare Hyderabad and Chennai",
            `What should we do about ${s.name}?`,
          ],
          src,
        },
      );
    case "billing":
      return out(
        s.billing
          ? `${s.name}: **${n(s.billing, "billing gap")}** this week. Items passed the scanner without a matching POS entry${k === "hyderabad" ? ", mostly at counter 2 between 6 and 8 pm" : ""}.`
          : `No billing gaps at ${s.name} this week.`,
        {
          topic,
          clips: k === "hyderabad" ? s.clips : [],
          follow: [
            "Where are billing gaps happening?",
            "Compare Hyderabad and Chennai",
          ],
          src,
        },
      );
    case "intrusion":
      return out(
        s.night
          ? `${s.name}: **${s.night} events** last night. A person entered the loading bay at 1:42 am and left after 3 minutes, and a 3:10 am event was an animal (false alarm).`
          : `No intrusion events at ${s.name} last night. Overnight activity was only at Visakhapatnam.`,
        {
          topic,
          clips: s.night ? s.clips : [],
          follow: [
            "Show intrusion attempts last night",
            "Are all cameras online?",
          ],
          src,
        },
      );
    case "falsealarm":
      return out(
        s.fa
          ? `${s.name}: **${n(s.fa, "false alarm")}** this week${k === "visakhapatnam" ? ", both animals in the loading bay" : ", a reflection on glass"}. They are excluded from the incident count.`
          : `${s.name} had no false alarms this week.`,
        {
          topic,
          follow: [
            "How many false alarms this week?",
            "Are all cameras online?",
          ],
          src,
        },
      );
    case "cameras": {
      const off = s.cams[1] - s.cams[0];
      return out(
        `${s.name}: **${s.cams[0]} of ${s.cams[1]} cameras** online. ${off ? `${n(off, "camera")} ${off === 1 ? "is" : "are"} offline and need${off === 1 ? "s" : ""} a check.` : "All cameras are healthy."}`,
        {
          topic,
          follow: ["Are all cameras online?", `Tell me about ${s.name}`],
          src,
        },
      );
    }
    case "peak":
      return out(
        `${s.name} peaks **${peakTxt(s)}**, mainly around the ${s.zone}. ${s.alerts} alerts today and ${s.week} this week.`,
        {
          topic,
          follow: [
            "When is our peak time?",
            `What should we do about ${s.name}?`,
          ],
          src,
        },
      );
    default:
      return out(
        `${s.name} (risk: ${s.risk}): **${s.alerts} alerts today** and ${s.week} this week, mostly ${s.top} around the ${s.zone}, peaking ${peakTxt(s)}. ${s.cams[0]} of ${s.cams[1]} cameras online. I've linked the clips.`,
        {
          topic: "alerts",
          clips: s.clips,
          follow: [
            "Which store had the most alerts today?",
            `Compare ${s.name} with the others`,
          ],
          src,
        },
      );
  }
}

function recommend(keys) {
  if (keys.length === 1) {
    const s = STORES[keys[0]];
    const act =
      s.top === "billing gaps"
        ? `audit the evening POS shifts at counter 2 (${s.peak}) and compare scans against the linked clips`
        : s.top === "after-hours entry"
          ? "keep after-hours alerts routed to the control desk and fix the offline camera"
          : `add a floor staff member near the ${s.zone} ${peakTxt(s)} and review the linked clips`;
    return out(
      `For **${s.name}** (${s.week} incidents this week, mostly ${s.top}): ${act}.`,
      {
        topic: "alerts",
        clips: s.clips,
        follow: ["Compare Hyderabad and Chennai", "When is our peak time?"],
        src: `Demo data · ${s.name}`,
      },
    );
  }
  return out(
    "Based on this week: **1)** add floor cover at Bengaluru 4–6 pm near the cosmetics aisle, **2)** review the evening POS shifts at Hyderabad counter 2, **3)** keep Visakhapatnam’s after-hours alerts on and fix its offline camera.",
    {
      topic: "alerts",
      follow: [
        "What should we do about Bengaluru?",
        "Compare Hyderabad and Chennai",
      ],
      src: "Demo data · this week · 4 stores",
    },
  );
}

/* ---------- intent engine ---------- */
function respond(raw) {
  const q = norm(raw);
  const keys = findStores(q);
  const f = {};
  Object.keys(RX).forEach((k) => (f[k] = RX[k].test(q)));
  const words = q.split(" ").length;
  const note = f.badTime
    ? "I only keep today, last night and this week in detail, so here is this week. "
    : "";
  const wrap = (r) => {
    if (note) r.text = note + r.text;
    return r;
  };

  if (f.thanks && words <= 4 && !keys.length)
    return out(
      "Happy to help. Ask about a store, an incident type or a comparison any time.",
      {
        follow: [
          "Which store had the most alerts today?",
          "Compare Hyderabad and Chennai",
        ],
      },
    );

  if ((f.greet && words <= 3) || (f.help && !keys.length && words <= 6))
    return out(
      "I can break down **alerts by store**, **compare any two stores**, check **last night’s intrusions**, **billing gaps**, **concealment**, **false alarms**, **camera health** and **peak times**, and I link the clips. Try a store name too.",
      {
        topic: null,
        follow: [
          "Which store had the most alerts today?",
          "Compare Hyderabad and Chennai",
        ],
      },
    );

  // comparisons
  if ((f.compare || keys.length >= 2) && !f.clips) return wrap(compare(keys));

  const topic = [
    "conceal",
    "billing",
    "intrusion",
    "falsealarm",
    "cameras",
    "peak",
    "summary",
    "alerts",
  ].find((t) => f[t]);

  // rankings across stores
  if ((f.high || f.low) && !keys.length) {
    const metric = f.conceal
      ? "conceal"
      : f.billing
        ? "billing"
        : f.badTime || topic === "summary"
          ? "week"
          : "alerts";
    return wrap(rank(f.low ? "low" : "high", metric));
  }

  if (f.recommend && !f.clips) return recommend(keys);

  // clips
  if (f.clips && !topic) {
    if (keys.length === 1) {
      const s = STORES[keys[0]];
      return out(
        `Here ${s.clips.length === 1 ? "is the clip" : "are the clips"} linked to ${s.name}.`,
        {
          topic: "alerts",
          clips: s.clips,
          follow: [
            "Show intrusion attempts last night",
            "Compare Hyderabad and Chennai",
          ],
        },
      );
    }
    if (ctx.clips)
      return out("Here are the clips linked to that answer.", {
        clips: ctx.clips,
        ctxClips: ctx.clips,
        follow: [
          "Show intrusion attempts last night",
          "When is our peak time?",
        ],
      });
    return out(
      "I link clips to specific answers. Ask about a store or an incident type first, then I can show the evidence.",
      {
        follow: [
          "Which store had the most alerts today?",
          "Show intrusion attempts last night",
        ],
      },
    );
  }

  // topic (+ optional store)
  if (topic)
    return wrap(keys.length ? forStore(topic, keys[0]) : network(topic));

  // store only: reuse the previous topic ("What about Chennai?")
  if (keys.length)
    return forStore(
      ctx.topic && ctx.topic !== "summary" ? ctx.topic : "alerts",
      keys[0],
    );

  // generic fallback
  return out(
    q.includes("?") || words > 3
      ? "That’s outside what I can see in your security data. I can answer about alerts by store, store-to-store comparisons, last night’s intrusions, billing gaps, concealment, false alarms, camera health and peak times. Try one of these."
      : "I didn’t quite catch that. Ask about a store, an incident type or a comparison, for example “Compare Hyderabad and Chennai”.",
    {
      topic: null,
      follow: [
        "Which store had the most alerts today?",
        "Compare Hyderabad and Chennai",
      ],
    },
  );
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

function tableCard({ head, rows }) {
  const t = document.createElement("div");
  t.className = "cmp";
  t.style.setProperty("--cols", head.length);
  const cell = (txt, cls) => {
    const s = document.createElement("span");
    s.className = cls || "";
    s.textContent = txt;
    t.appendChild(s);
  };
  cell("", "h");
  head.forEach((h) => cell(h, "h"));
  rows.forEach((r) => {
    cell(r.label, "k");
    r.cells.forEach((c, i) => cell(c, i === r.hot ? "hot" : ""));
  });
  return t;
}

const INITIAL = [
  "Which store had the most alerts today?",
  "Show intrusion attempts last night",
  "Summarize this week’s incidents",
];

function pick(follow = []) {
  const seen = (x) => asked.has(norm(x));
  const res = follow.filter((x) => !seen(x));
  POOL.forEach((x) => {
    if (res.length < 3 && !seen(x) && !res.includes(x)) res.push(x);
  });
  return (res.length ? res : follow).slice(0, 3);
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

  asked.add(norm(q));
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

  if (res.table) d.appendChild(tableCard(res.table));
  (res.clips || []).forEach((c) => d.appendChild(clipCard(c)));
  if (res.src) {
    const s = document.createElement("div");
    s.className = "src";
    s.textContent = res.src;
    d.appendChild(s);
  }
  scroll();
  setChips(pick(res.follow || []));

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
  setChips(INITIAL);
  $("askform").addEventListener("submit", (e) => {
    e.preventDefault();
    ask($("askin").value);
  });
  $("clearchat").addEventListener("click", () => {
    if (busy) return;
    ctx = { topic: null, clips: null };
    asked.clear();
    $("msgs").innerHTML =
      '<div class="m a">Hello. Ask about incidents across your sites, or pick a question below.</div>';
    setChips(INITIAL);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => init(), { once: true });
} else {
  init();
}
