"use client";
import dynamic from "next/dynamic";
import Boot from "../components/Boot";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import LazyMount from "../components/LazyMount";
import { useState, useEffect, useRef } from "react";
import { submitLead } from "../src/js/lib/api.js";

const HowPhone = dynamic(() => import("./home/HowPhone"), { ssr: false });
const CapScene = dynamic(() => import("./home/CapScene"), { ssr: false });

const PHONE_CODES = { IN: "91", US: "1", AE: "971", GB: "44" };
const PHONE_LENS = { IN: 10, US: 10, AE: 9, GB: 10 };

const HX_PATHS = {
  "l-dn": "M0 50 C55 50 45 90 100 90",
  "l-up": "M0 50 C55 50 45 10 100 10",
  "r-dn": "M0 90 C55 90 45 50 100 50",
  "r-up": "M0 10 C55 10 45 50 100 50",
};

function HxLink({ side, dir }) {
  const d = HX_PATHS[`${side}-${dir}`];
  return (
    <i className={`hx-link ${dir}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path className="base" d={d} />
        <path className="flow" d={d} />
      </svg>
      <b className="a"></b>
      <b className="z"></b>
    </i>
  );
}

const HIW_STEPS = [
  {
    title: "Connect",
    text: "Connect to the cameras you already have. No new hardware needed.",
    cap: "Every channel goes live in the app. No new hardware.",
  },

  {
    title: "Calibrate",
    text: "Mark shelves, counters and staff-only zones on the live view.",
    cap: "Zones are marked right on the live view.",
  },
  {
    title: "Alert",
    text: "You get a notification on your phone and the control room gets the clip and the reason.",
    cap: "The alert reaches the lock screen with the clip attached.",
  },
  {
    title: "Improve",
    text: "Every confirmation sharpens accuracy for your store.",
    cap: "One note and one tap. The system learns your store.",
  },
];
const IND_DATA = [
  {
    key: "supermarket",
    name: "Supermarkets",
    sub: "High footfall & cart audit",
    tag: "HIGH-FOOTFALL RETAIL",
    cam: "CAM-02 · AISLE 04 OVERHEAD",
    title: "Supermarkets & Grocery Hypermarkets",
    desc: "Dense aisles and busy cashiers create peak shrinkage risks. DarshaAI automates cart pushout detection, catches concealed pocketing, and audits skipped register scans in real time.",
    loss: "Concealment & Cart Walkout",
    dispatch: "< 3 Seconds to Staff",
    accuracy: "98.7% Verified",
    flag: "Concealment",
    pills: [
      "Cart Pushout Alarm",
      "Sweethearting Guard",
      "Pocketing Detector",
      "Queue Spillover",
    ],
    boxes: [
      { x: 36, y: 34, w: 20, h: 48 },
      { x: 64, y: 28, w: 15, h: 52 },
      { x: 10, y: 44, w: 14, h: 40 },
    ],
    icon: {
      circles: [
        [8, 21, 1],
        [19, 21, 1],
      ],
      paths: [
        "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
      ],
    },
  },
  {
    key: "fashion",
    name: "Apparel & Fashion",
    sub: "Fitting room & tag defense",
    tag: "PREMIUM APPAREL & LUXURY",
    cam: "CAM-05 · FITTING ROOM CORRIDOR",
    title: "Fashion, Lifestyle & Designer Apparel",
    desc: "High-value apparel faces fitting-room concealment and magnetic tag removal. DarshaAI spots bulk rack sweeps, abnormal fitting room dwell, and bag stashing before exit.",
    loss: "Fitting Room Stashing & De-Tagging",
    dispatch: "Instant Floor Alert",
    accuracy: "99.1% Verified",
    flag: "Tag tampering",
    pills: [
      "Tag Tampering Alert",
      "Fitting Room Dwell",
      "Bulk Rack Clearing",
      "Bag Occlusion Watch",
    ],
    boxes: [
      { x: 52, y: 26, w: 18, h: 54 },
      { x: 18, y: 36, w: 16, h: 46 },
      { x: 78, y: 40, w: 12, h: 38 },
    ],
    icon: {
      paths: [
        "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",
      ],
    },
  },
  {
    key: "pharmacy",
    name: "Pharmacies & Health",
    sub: "High-value OTC & vaults",
    tag: "HEALTHCARE & DISPENSARIES",
    cam: "CAM-03 · HIGH-VALUE OTC RACK",
    title: "Pharmacies, Health & Cosmetics Stores",
    desc: "Compact cosmetic units and OTC products are frequent targets of bulk sweeps. DarshaAI guards cosmetics racks and enforces zero-trust boundaries around medicine vaults.",
    loss: "Shelf Sweeping & Vault Trespass",
    dispatch: "< 2.5s Real-Time Trigger",
    accuracy: "99.4% Verified",
    flag: "Shelf sweep",
    pills: [
      "Shelf Sweep Watch",
      "Vault Geofence Alarm",
      "Cosmetics Anti-Tuck",
      "Night Loiter Alert",
    ],
    boxes: [
      { x: 28, y: 30, w: 22, h: 42 },
      { x: 66, y: 36, w: 16, h: 46 },
      { x: 8, y: 48, w: 12, h: 34 },
    ],
    icon: {
      paths: [
        "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z",
        "m8.5 8.5 7 7",
      ],
    },
  },
  {
    key: "luxury",
    name: "Jewellery & Luxury",
    sub: "Vitrine & reach-over watch",
    tag: "HIGH-VALUE VITRINES",
    cam: "CAM-01 · SHOWCASE COUNTER 2",
    title: "Jewellery, Watches & High-Value Vitrines",
    desc: "High unit prices require second-by-second vigilance. DarshaAI tracks reach-overs, tray exchange deception tricks, and unusual distraction tactics near open vitrines.",
    loss: "Tray Distraction & Reach-Over",
    dispatch: "Silent Control Desk Alert",
    accuracy: "99.8% Verified",
    flag: "Reach-over",
    pills: [
      "Reach-Over Detection",
      "Tray Item Audit",
      "Loitering Threshold",
      "Glass Tap Detection",
    ],
    boxes: [
      { x: 42, y: 46, w: 24, h: 30 },
      { x: 14, y: 26, w: 16, h: 52 },
      { x: 74, y: 30, w: 14, h: 46 },
    ],
    icon: {
      paths: ["M6 3h12l4 6-10 13L2 9Z", "M11 3 8 9l4 13 4-13-3-6", "M2 9h20"],
    },
  },
  {
    key: "warehouse",
    name: "Logistics & Depot",
    sub: "Bay control & perimeter",
    tag: "SUPPLY CHAIN & LOGISTICS",
    cam: "CAM-08 · LOADING BAY DOCK 03",
    title: "Warehouses, Depots & Fulfillment Centers",
    desc: "Large facility footprints make physical patrols ineffective. DarshaAI automates loading dock access verification, tracks perimeter boundaries, and alerts on safety violations.",
    loss: "Dock Trespass & Cargo Diversion",
    dispatch: "Instant Security Dispatch",
    accuracy: "99.6% Verified",
    flag: "Dock trespass",
    pills: [
      "Loading Bay Perimeter",
      "Forklift Zone Hazard",
      "Night Loiter Alarm",
      "Pallet Staging Breach",
    ],
    boxes: [
      { x: 58, y: 40, w: 26, h: 40 },
      { x: 20, y: 34, w: 18, h: 46 },
      { x: 44, y: 24, w: 10, h: 30 },
    ],
    icon: {
      paths: [
        "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
        "m3.3 7 8.7 5 8.7-5",
        "M12 22V12",
      ],
    },
  },
  {
    key: "dining",
    name: "Restaurants & QSR",
    sub: "Walkout defense & hygiene",
    tag: "HOSPITALITY & DINING",
    cam: "CAM-04 · MAIN DINING HALL",
    title: "Restaurants, Cafés & Quick-Service Dining",
    desc: "Bustling dining rooms risk unbilled walkouts and slow table turnover. DarshaAI tracks guest exit trajectories, alerts on unbilled departures, and audits hygiene compliance.",
    loss: "Unsettled Walkouts & Cash Gaps",
    dispatch: "Host Tablet & POS Alert",
    accuracy: "98.5% Verified",
    flag: "Unbilled exit",
    pills: [
      "Walkout Prevention",
      "Hygiene & Mask Audit",
      "Unattended Table Alert",
      "Kitchen Flow Map",
    ],
    boxes: [
      { x: 70, y: 32, w: 16, h: 50 },
      { x: 30, y: 40, w: 20, h: 40 },
      { x: 10, y: 28, w: 12, h: 36 },
    ],
    icon: {
      paths: [
        "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",
        "M7 2v20",
        "M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",
      ],
    },
  },
];

function IndIcon({ icon }) {
  const circles = (icon && icon.circles) || [];
  const paths = (icon && icon.paths) || [];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {circles.map((c, i) => (
        <circle key={`c${i}`} cx={c[0]} cy={c[1]} r={c[2]} />
      ))}
      {paths.map((d, i) => (
        <path key={`p${i}`} d={d} />
      ))}
    </svg>
  );
}
const CAP_DATA = [
  {
    key: "theft",
    n: "01",
    title: "Theft & Pocketing",
    short: "Spots concealment before it leaves the aisle",
    cam: "LIVE CAM-02 · AISLE 04",
    alert: "Concealment in pocket flagged",
    badge: "Pocketing · 98%",
    tone: "red",
    catches: [
      "Item concealing",
      "Trolley walkouts",
      "Suspicious rack tampering",
    ],
    tags: ["Retail", "Grocery", "Pharmacies"],
  },
  /* {
    key: "pos",
    n: "02",
    title: "Sweethearting & POS Fraud",
    short: "Matches camera frames with scanner registers",
    cam: "POS CAM-01 · COUNTER 3",
    alert: "Unscanned item in bag",
    badge: "Scan bypassed",
    tone: "amber",
    catches: [
      "Missed barcode scans",
      "Unscanned items in the bag",
      "Camera and register mismatch",
    ],
    tags: ["Checkouts", "Self-Pay", "Wholesale"],
  }, */
  {
    key: "zone",
    n: "02",
    title: "Perimeter & Restricted Access",
    short: "Zero-trust boundaries around sensitive areas",
    cam: "PERIMETER-06 · VAULT ZONE",
    alert: "Unauthorized intrusion",
    badge: "Geofence breach",
    tone: "red",
    catches: ["Cash room boundaries", "Stockroom access", "Loading bay entry"],
    tags: ["Warehouses", "Vaults", "Back-Offices"],
  },
  {
    key: "flow",
    n: "03",
    title: "Safety & Queue Flow",
    short: "Catches bottlenecks, loitering and fallen items",
    cam: "FLOOR CAM-03 · MAIN LOBBY",
    alert: "Staff dispatch triggered",
    badge: "Queue > 8 persons",
    tone: "amber",
    catches: [
      "Customer wait bottlenecks",
      "Loitering anomalies",
      "Fallen items",
    ],
    tags: ["Dining", "Malls", "Supermarkets"],
  },
];

const CAP_SMART = [
  {
    ico: "i12",
    title: "Video proof on every alert",
    text: "A short clip with time, camera and location comes with each alert.",
  },
  {
    ico: "i9",
    title: "Works on your cameras",
    text: "Works with the cameras you already use. Nothing to replace.",
  },
  {
    ico: "i5",
    title: "Momentary recognition",
    text: "Detection reads movement and behaviour",
  },
  {
    ico: "i13",
    title: "Runs on site",
    text: "Keeps working offline and syncs when the connection returns.",
  },
];

const IND_POSE = {
  supermarket: ["pocket", "stand", "walk"],
  fashion: ["pocket", "walk", "stand"],
  pharmacy: ["reach", "stand", "walk"],
  luxury: ["reach", "stand", "stand"],
  warehouse: ["walk", "stand", "walk"],
  dining: ["walk", "stand", "stand"],
};

function IndPerson({ pose = "stand", flag = false }) {
  const armR =
    pose === "pocket"
      ? "M44 32L51 52L41 64"
      : pose === "reach"
        ? "M44 32L55 44L58 28"
        : "M44 32L50 56L47 66";
  return (
    <svg
      className={`ind-fig ${pose}${flag ? " flag" : ""}`}
      viewBox="0 0 60 120"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      <path className="lg l" d="M17 66H29L28 116H19Z" />
      <path className="lg r" d="M31 66H43L41 116H32Z" />
      <path className="bd" d="M16 32C16 26 22 23 30 23S44 26 44 32L46 68H14Z" />
      <circle className="hd" cx="30" cy="13" r="9" />
      <path className="arm" d="M16 32L10 56L13 66" />
      <g className="arm-r">
        <path className="arm" d={armR} />
        {pose === "pocket" && (
          <rect className="it" x="39" y="58" width="8" height="10" rx="2" />
        )}
      </g>
      <circle className="j" cx="16" cy="32" r="2.2" />
      <circle className="j" cx="44" cy="32" r="2.2" />
      <circle className="j" cx="30" cy="68" r="2.2" />
    </svg>
  );
}
export default function Page() {
  const heroVideoRef = useRef(null);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    let attached = false;
    let timerId = null;
    const events = ["pointerdown", "keydown", "scroll", "touchstart"];

    const attachVideo = () => {
      if (attached) return;
      attached = true;
      if (timerId !== null) clearTimeout(timerId);
      events.forEach((ev) => window.removeEventListener(ev, attachVideo));
      const src = video.dataset.src;
      if (src && !video.src) {
        video.src = src;
        video.load();
        video.play().catch(() => {});
      }
    };

    events.forEach((ev) =>
      window.addEventListener(ev, attachVideo, { once: true, passive: true }),
    );
    const rafId = requestAnimationFrame(() => {
      timerId = window.setTimeout(attachVideo, 3500);
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (timerId !== null) clearTimeout(timerId);
      events.forEach((ev) => window.removeEventListener(ev, attachVideo));
    };
  }, []);

  const [indActive, setIndActive] = useState(0);
  const indCur = IND_DATA[indActive] || IND_DATA[0];

  const indKey = (e) => {
    const n = IND_DATA.length;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setIndActive((indActive + 1) % n);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setIndActive((indActive - 1 + n) % n);
    }
  };
  const hiwRef = useRef(null);
  const [hiwStep, setHiwStep] = useState(0);
  const [hiwSeen, setHiwSeen] = useState(false);
  const [hiwPaused, setHiwPaused] = useState(false);
  const [hiwStatic, setHiwStatic] = useState(false);

  // Loss calculator state
  const [calcRev, setCalcRev] = useState(40);
  const [calcStores, setCalcStores] = useState(5);
  const [calcShrink, setCalcShrink] = useState(1.5);
  const [calcRed, setCalcRed] = useState(30);

  // Contact form state (React-owned so submission never depends on a DOM module)
  const [phoneCountry, setPhoneCountry] = useState("IN");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [leadStatus, setLeadStatus] = useState({ state: "idle", msg: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [businessType, setBusinessType] = useState("Retail");
  const [businessOther, setBusinessOther] = useState("");
  const phoneLen = PHONE_LENS[phoneCountry] || 10;

  function onCountryChange(event) {
    const code = event.target.value;
    setPhoneCountry(code);
    setPhoneDigits((digits) => digits.slice(0, PHONE_LENS[code] || 10));
  }

  async function handleLeadSubmit(event) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const data = new FormData(event.currentTarget);
    const firstName = String(data.get("firstName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const location = String(data.get("location") || "").trim();
    const digits = phoneDigits.replace(/\D/g, "");

    const selectedPlanEl = document.querySelector("#plans .plan.sel");
    const planSlug = selectedPlanEl?.dataset.slug || data.get("plan") || "";
    const pickedModules = Array.from(
      document.querySelectorAll('#mods button[aria-pressed="true"]'),
    )
      .map((button) => button.textContent.trim())
      .filter(Boolean);
    const aiModules = pickedModules.length
      ? pickedModules
      : data.get("aiModules");

    const errors = {};
    if (!firstName) errors.firstName = "Please enter your name.";
    else if (/\d/.test(firstName))
      errors.firstName = "Name cannot contain numbers.";
    if (!email) errors.email = "Please enter your email.";
    else if (
      !/^[A-Za-z0-9](?:[A-Za-z0-9._%+-]*[A-Za-z0-9])?@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/.test(
        email,
      ) ||
      /\.\./.test(email)
    )
      errors.email = "Please enter a valid email address.";
    if (!digits) errors.phone = "Please enter your phone number.";
    else if (digits.length !== phoneLen)
      errors.phone = `Enter a ${phoneLen}-digit phone number.`;
    if (!location) errors.location = "Please enter your store location.";
    if (businessType === "Other" && !businessOther.trim())
      errors.businessOther = "Please tell us about your business.";
    if (data.get("consent") !== "on")
      errors.consent = "Please confirm we can contact you about DarshaAI.";

    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      setLeadStatus({ state: "idle", msg: "" });
      const firstId = {
        firstName: "first-name",
        email: "email",
        phone: "phone",
        location: "location",
        businessOther: "business-other",
        consent: "consent",
      }[Object.keys(errors)[0]];
      document.getElementById(firstId)?.focus();
      return;
    }
    setFieldErrors({});

    setLeadStatus({ state: "pending", msg: "Sending…" });
    try {
      await submitLead({
        firstName: data.get("firstName"),
        email: data.get("email"),
        phone: `+${PHONE_CODES[phoneCountry] || ""} ${digits}`.trim(),
        businessType:
          businessType === "Other" ? businessOther.trim() : businessType,
        location: data.get("location"),
        message: data.get("message"),
        consent: data.get("consent") === "on",
        plan: planSlug,
        aiModules,
        company_website: data.get("company_website"),
      });
      setPhoneDigits("");
      setBusinessType("Retail");
      setBusinessOther("");
      formEl.reset();
      setLeadStatus({
        state: "success",
        msg: "Thanks — we've received your request and will reply within 48 hours.",
      });
    } catch (error) {
      console.error("[lead-form]", error);
      const fieldMap = {};
      (error?.fields || []).forEach((item) => {
        if (item?.field && item?.message) fieldMap[item.field] = item.message;
      });
      if (Object.keys(fieldMap).length) {
        setFieldErrors((prev) => ({ ...prev, ...fieldMap }));
      }
      setLeadStatus({
        state: "error",
        msg: /timed out/i.test(error?.message || "")
          ? "The request timed out. Please try again, or email info@vsaastechnologies.com."
          : error?.message ||
            "Something went wrong. Please try again, or email info@vsaastechnologies.com.",
      });
    }
  }

  const clearFieldError = (key) =>
    setFieldErrors((prev) => (prev[key] ? { ...prev, [key]: "" } : prev));

  const resetSentState = () => {
    setLeadStatus((prev) =>
      prev.state === "success" ? { state: "idle", msg: "" } : prev,
    );
  };

  const formatInr = (val) => {
    if (val >= 1e7) return `₹${(val / 1e7).toFixed(2)} crore`;
    if (val >= 1e5) return `₹${(val / 1e5).toFixed(1)} lakh`;
    return `₹${Math.round(val).toLocaleString("en-IN")}`;
  };

  const yearlyRevenue = calcRev * 100000 * 12 * calcStores;
  const yearlyLoss = (yearlyRevenue * calcShrink) / 100;
  const recoverable = (yearlyLoss * calcRed) / 100;

  const sliderTrackStyle = (val, min, max) => {
    const pct = ((val - min) / (max - min)) * 100;
    return {
      background: `linear-gradient(90deg, #99000e 0%, #99000e ${pct}%, #efe5e2 ${pct}%, #efe5e2 100%)`,
    };
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHiwStatic(true);
      setHiwStep(3);
    }
  }, []);

  useEffect(() => {
    const el = hiwRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setHiwSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e && e.isIntersecting) setHiwSeen(true);
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (hiwStatic || hiwPaused || !hiwSeen) return;
    const ms = [4400, 5000, 8200, 8800][hiwStep] || 5000;
    const t = setTimeout(
      () => setHiwStep((s) => (s + 1) % HIW_STEPS.length),
      ms,
    );
    return () => clearTimeout(t);
  }, [hiwStep, hiwPaused, hiwSeen, hiwStatic]);
  // AI capabilities explorer
  const capRef = useRef(null);
  const [capActive, setCapActive] = useState(0);
  const [capSeen, setCapSeen] = useState(false);
  const [capPaused, setCapPaused] = useState(false);
  const capCur = CAP_DATA[capActive] || CAP_DATA[0];

  useEffect(() => {
    const el = capRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setCapSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => setCapSeen(!!(e && e.isIntersecting)),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (hiwStatic || capPaused || !capSeen) return;
    const t = setTimeout(
      () => setCapActive((s) => (s + 1) % CAP_DATA.length),
      7000,
    );
    return () => clearTimeout(t);
  }, [capActive, capPaused, capSeen, hiwStatic]);
  const STATUS_STYLE = {
    new: "bg-[#faf0f1] text-[#99000e] border border-[#fbd5d5]",
    contacted: "bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe]",
    qualified: "bg-[#f0fdf4] text-[#16a34a] border border-[#bbf7d0]",
    closed: "bg-[#faf8f8] text-[#6f6264] border border-[#eae3e0]",
    spam: "bg-[#fffbeb] text-[#b45309] border border-[#fde68a]",
  };
  return (
    <>
      <Boot />

      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <div className="prog" id="prog"></div>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <symbol id="i1" viewBox="0 0 24 24">
            <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
            <path d="M9 8h6M9 12h6" />
          </symbol>

          <symbol id="i5" viewBox="0 0 24 24">
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
            <path d="M12 8v5M12 16v.5" />
          </symbol>

          <symbol id="i9" viewBox="0 0 24 24">
            <rect x="3" y="7" width="18" height="10" rx="2" />
            <circle cx="12" cy="12" r="2.5" />
          </symbol>

          <symbol id="i12" viewBox="0 0 24 24">
            <rect x="3" y="7" width="14" height="10" rx="2" />
            <path d="M17 11l4-2v6l-4-2" />
          </symbol>
          <symbol id="i13" viewBox="0 0 24 24">
            <rect x="7" y="7" width="10" height="10" rx="1" />
            <path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" />
          </symbol>
        </defs>
      </svg>
      <SiteHeader isHome />

      <main id="top">
        <section className="hero" id="home">
          <div className="hero-bg" aria-hidden="true">
            <i className="hx-glow"></i>
          </div>

          <div className="w">
            {/* TOP: centered copy */}
            <div className="hero-copy">
              <span className="hero-kicker">
                <b>AI-POWERED VIDEO INTELLIGENCE</b>
                <span>
                  BY{" "}
                  <span className="brand">
                    Darsha<sup>AI</sup>
                  </span>
                </span>
              </span>
              <h1>
                AI CCTV loss prevention that sees the risk{" "}
                <em data-text="before it slips away.">before it slips away.</em>
              </h1>
              <p className="hero-sub">
                Turn your existing security cameras into intelligent eyes.
                Darsha AI detects suspicious activities, identifies potential
                losses and sends real-time video alerts directly to your phone —
                helping your team act before it&apos;s too late.
              </p>
              <div className="hero-actions">
                <a className="hero-btn" href="#contact">
                  Book a Demo <span aria-hidden="true">→</span>
                </a>
                <a className="hero-link" href="#features">
                  Explore the Platform <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            {/* STAGE */}
            <div className="hx-stage">
              <div className="hx-rings" aria-hidden="true"></div>

              {/* LEFT */}
              <div className="hx-col hx-col-l">
                <div className="hx-card hx-float-a">
                  <div className="hx-tag">
                    <i className="hx-dot hx-dot-amber"></i> Zone Analysis
                  </div>
                  <b className="hx-title">Rack 04 · High-Risk Cosmetics</b>
                  <p className="hx-desc">
                    Shopper movement tracked near shelf tier 2. Interaction
                    duration: 18s.
                  </p>
                  <div className="hx-row">
                    <span>Shelf Activity</span>
                    <strong className="hx-amber">Item Handled</strong>
                  </div>
                  <HxLink side="l" dir="dn" />
                </div>

                <div className="hx-card hx-card-alert hx-float-b">
                  <div className="hx-tag">
                    <i className="hx-dot hx-dot-red"></i> Action Triggered
                  </div>
                  <b className="hx-title">Concealment in Pocket</b>
                  <p className="hx-desc">
                    Hand-to-pocket motion verified via posture &amp; object
                    occlusion AI.
                  </p>
                  <div className="hx-meter">
                    <i style={{ width: "98%" }}></i>
                  </div>
                  <div className="hx-row">
                    <span>Priority Rate</span>
                    <strong className="hx-red">98% High Priority</strong>
                  </div>
                  <HxLink side="l" dir="up" />
                </div>
              </div>

              {/* CENTER: live feed */}
              <div
                className="hx-device"
                role="group"
                aria-label="CCTV Video Intelligence: real-time AI security detection"
              >
                <div className="hx-chip on" id="chip">
                  <i></i>Alert Dispatched in 2.8s
                </div>

                <div className="hx-view">
                  <video
                    ref={heroVideoRef}
                    className="hx-video"
                    poster="/hero-poster.webp"
                    data-src="https://res.cloudinary.com/doqbjnliq/video/upload/v1795766512/herovideo_tfqys3.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="none"
                  ></video>

                  <div className="hx-hud" aria-hidden="true">
                    <span className="hx-cam">
                      <i></i>CAM-03 · Rack 04 Overhead
                    </span>
                    <span className="hx-corner hx-c1"></span>
                    <span className="hx-corner hx-c2"></span>
                    <span className="hx-corner hx-c3"></span>
                    <span className="hx-corner hx-c4"></span>
                    <i className="hx-scan"></i>
                    <div className="hx-box">
                      <span>Concealment · 98%</span>
                    </div>
                  </div>
                </div>

                <ol className="hx-flow" aria-label="Detection pipeline">
                  <li className="s1">
                    <i data-n="1">1</i>Detect
                  </li>
                  <li className="s2">
                    <i data-n="2">2</i>Verify
                  </li>
                  <li className="s3">
                    <i data-n="3">3</i>Alert
                  </li>
                  <span className="hx-track" aria-hidden="true">
                    <em></em>
                  </span>
                </ol>
              </div>

              {/* RIGHT */}
              <div className="hx-col hx-col-r">
                <div className="hx-card hx-float-b">
                  <div className="hx-tag">
                    <i className="hx-dot hx-dot-green"></i> Live Incident Feed
                  </div>
                  <b className="hx-title">Floor Dispatch Alert</b>
                  <p className="hx-desc">
                    Evidence clip + rack coordinate pushed to floor supervisors.
                  </p>
                  <div className="hx-pills">
                    <span>3 Staff Phones</span>
                    <span>1 Guard Tablet</span>
                  </div>
                  <HxLink side="r" dir="dn" />
                </div>

                <div className="hx-card hx-float-a">
                  <div className="hx-tag">
                    <i className="hx-dot hx-dot-red"></i> Location Metadata
                  </div>
                  <dl className="hx-kv">
                    <div>
                      <dt>Aisle</dt>
                      <dd>Aisle 02 (East)</dd>
                    </div>
                    <div>
                      <dt>Rack ID</dt>
                      <dd>RCK-04-B</dd>
                    </div>
                    <div>
                      <dt>Camera</dt>
                      <dd>4K Dome #03</dd>
                    </div>
                    <div>
                      <dt>Alert Delay</dt>
                      <dd className="hx-red">&lt; 4 seconds</dd>
                    </div>
                  </dl>
                  <HxLink side="r" dir="up" />
                </div>
              </div>
            </div>

            <ul className="hx-feats" role="list">
              <li>
                <i>✓</i>Real-time AI Detection
              </li>
              <li>
                <i>✓</i>Instant Mobile Video Alerts
              </li>
              <li>
                <i>✓</i>Works with Your Existing Cameras
              </li>
            </ul>
          </div>
        </section>

        <section id="how" className="hiw" ref={hiwRef}>
          <div className="w hiw-grid">
            <div
              className="hiw-copy rv"
              onMouseEnter={() => setHiwPaused(true)}
              onMouseLeave={() => setHiwPaused(false)}
              onFocus={() => setHiwPaused(true)}
              onBlur={() => setHiwPaused(false)}
            >
              <span className="hiw-eyebrow">How it works</span>
              <h2 className="hiw-title">
                Alerts your team can act on in seconds.
              </h2>
              <p className="hiw-lead">
                Your CCTV already sees what leaves the store. DarshaAI reads the
                movement, saves a short clip, and sends it to the person who can
                act.
              </p>

              <ol className="hiw-steps">
                {HIW_STEPS.map((s, i) => (
                  <li
                    key={s.title}
                    className={
                      i === hiwStep ? "is-on" : i < hiwStep ? "is-done" : ""
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setHiwStep(i)}
                      aria-current={i === hiwStep ? "step" : undefined}
                    >
                      <span className="n">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="t">
                        <b>{s.title}</b>
                        <small>{s.text}</small>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>

              <a className="btn hiw-btn" href="#contact">
                Book a demo
              </a>
            </div>

            <div className="hiw-visual rv" aria-hidden="true">
              <LazyMount minHeight={500}>
                <HowPhone step={hiwStep} />
              </LazyMount>
              <p className="hiw-cap" key={hiwStep}>
                {HIW_STEPS[hiwStep].cap}
              </p>
            </div>
          </div>
        </section>

        {/* <section id="what" className="s-white">
          <div className="w">
            <h2 className="big">What is Darsha AI?</h2>
            <p className="lead">
              Darsha AI is VSAAS&apos;s loss-prevention platform. It turns
              the CCTV cameras already installed in your store into an active
              detection system that watches for concealment, skipped scans, cart
              walkouts and restricted-zone access. Each event arrives as a short
              video alert on your dashboard and phone, so your team can respond
              while the situation is still happening.
            </p>
            <h2 className="big" style={{ marginTop: 44 }}>
              How it works
            </h2>
            <p className="lead">
              DarshaAI connects to your existing IP cameras over RTSP or ONVIF
              and processes the video on site. Zones are marked for shelves,
              counters, stockrooms and exits, and the detections that match your
              store are switched on. When behaviour matches a risk pattern, the
              system saves a clip and sends it to the right person in seconds.
            </p>
            <p className="lead" style={{ marginTop: 24 }}>
              Explore the solution closest to your site:{" "}
              <a
                href="/solutions/retail-theft-detection/"
                style={{ color: "var(--blue)", fontWeight: 600 }}
              >
                retail theft detection
              </a>
              ,{" "}
              <a
                href="/solutions/cctv-ai-analytics/"
                style={{ color: "var(--blue)", fontWeight: 600 }}
              >
                CCTV AI analytics
              </a>
              ,{" "}
              <a
                href="/solutions/supermarket-loss-prevention/"
                style={{ color: "var(--blue)", fontWeight: 600 }}
              >
                supermarket loss prevention
              </a>
              ,{" "}
              <a
                href="/solutions/warehouse-security-ai/"
                style={{ color: "var(--blue)", fontWeight: 600 }}
              >
                warehouse security AI
              </a>{" "}
              and{" "}
              <a
                href="/solutions/pharmacy-shoplifting-prevention/"
                style={{ color: "var(--blue)", fontWeight: 600 }}
              >
                pharmacy shoplifting prevention
              </a>
              .
            </p>
          </div>
        </section> */}

        <div className="mq" aria-label="Sectors we support">
          <div>
            <span>Supermarkets</span>
            <span>Kirana and convenience</span>
            <span>Pharmacies</span>
            <span>Fashion and lifestyle</span>
            <span>Restaurants and cafés</span>
            <span>Warehouses</span>
            <span>Banks and ATMs</span>
            <span>Hospitals</span>
            <span>Jewellery</span>
            <span>Supermarkets</span>
            <span>Kirana and convenience</span>
            <span>Pharmacies</span>
            <span>Fashion and lifestyle</span>
            <span>Restaurants and cafés</span>
            <span>Warehouses</span>
            <span>Banks and ATMs</span>
            <span>Hospitals</span>
            <span>Jewellery</span>
          </div>
        </div>

        <section id="about" className="s-white">
          <div className="w">
            <div className="split">
              <div className="rv">
                <span className="pill">
                  About{" "}
                  <span className="brand">
                    Darsha<sup>AI</sup>
                  </span>
                </span>
                <h2 className="big">
                  Profit rarely disappears in one big moment.{" "}
                  <span className="hl">It leaks.</span>
                </h2>
                <p className="lead">
                  Theft at the shelf, skipped scans, idle zones, and slow
                  service. Cameras record all of it, but nobody can watch every
                  feed. DarshaAI watches continuously and acts in real time so
                  every camera earns its place.
                </p>
                <div className="mcs">
                  <div className="mc">
                    <small>MISSION</small>
                    <h3>Close the leaks</h3>
                    <p>Stop losses on existing store cameras.</p>
                  </div>
                  <div className="mc">
                    <small>VISION</small>
                    <h3>AI for every store</h3>
                    <p>Intelligent security across Indian retail.</p>
                  </div>
                  <div className="mc">
                    <small>BELIEFS</small>
                    <h3>Earn its keep</h3>
                    <p>Better vision, zero new hardware needed.</p>
                  </div>
                </div>
              </div>
              <div className="leak rv" id="lkw">
                <div className="seal" aria-hidden="true">
                  <svg viewBox="0 0 120 120">
                    <defs>
                      <path
                        id="sp"
                        d="M60,60 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0"
                      />
                    </defs>
                    <circle cx="60" cy="60" r="59" fill="#99000e" />
                    <text
                      fontSize="10"
                      fontWeight="700"
                      fill="#fff"
                      letterSpacing="1.5"
                      fontFamily="Inter,sans-serif"
                    >
                      <textPath href="#sp">
                        BUILT FOR INDIAN RETAIL • EXISTING CCTV •{" "}
                      </textPath>
                    </text>
                    <circle
                      cx="60"
                      cy="60"
                      r="17"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="3"
                    />
                    <circle cx="60" cy="60" r="6.5" fill="#fff" />
                  </svg>
                </div>
                <svg
                  viewBox="0 0 680 330"
                  role="img"
                  aria-label="Animated diagram: revenue leaking through four gaps, which DarshaAI plugs"
                >
                  <rect
                    id="wat"
                    x="154"
                    y="44"
                    width="372"
                    height="172"
                    rx="14"
                  />
                  <path
                    className="bk"
                    d="M150 40V200a20 20 0 0 0 20 20H510a20 20 0 0 0 20-20V40"
                  />
                  <text
                    x="340"
                    y="140"
                    textAnchor="middle"
                    style={{
                      font: '800 28px "Inter", sans-serif',
                      fill: "#fff",
                    }}
                  >
                    REVENUE
                  </text>
                  <g id="lg2"></g>
                </svg>
                <p className="note" id="lkc">
                  Without DarshaAI, money leaks out quietly, a little at a time.
                </p>
                <button className="btn lk-btn" id="lkb">
                  Turn on DarshaAI
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="cap" ref={capRef}>
          <div className="w">
            <div className="rv cap-head">
              <span className="pill">AI capabilities</span>
              <h2 className="big">
                See What Others Miss.{" "}
                <span className="hl">In Milliseconds.</span>
              </h2>
              <p className="lead">
                Three intelligent vision models working simultaneously across
                your existing cameras to stop shrinkage, fraud, and operational
                blind spots.
              </p>
            </div>

            <div
              className="cap-grid rv"
              onMouseEnter={() => setCapPaused(true)}
              onMouseLeave={() => setCapPaused(false)}
              onFocus={() => setCapPaused(true)}
              onBlur={() => setCapPaused(false)}
            >
              <ul className="cap-list">
                {CAP_DATA.map((c, i) => {
                  const on = i === capActive;
                  return (
                    <li
                      key={c.key}
                      className={`cap-item${on ? " is-on" : ""}${
                        capPaused ? " hold" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setCapActive(i)}
                        aria-current={on ? "true" : undefined}
                      >
                        <span className="cap-n">{c.n}</span>
                        <span className="cap-t">
                          <b>{c.title}</b>
                          <small>{c.short}</small>
                        </span>
                        <span className="cap-arrow" aria-hidden="true">
                          →
                        </span>
                      </button>
                      <div className="cap-more">
                        <div>
                          <ul className="cap-catch">
                            {c.catches.map((x) => (
                              <li key={x}>{x}</li>
                            ))}
                          </ul>
                          <div className="cap-tags">
                            {c.tags.map((x) => (
                              <span key={x}>{x}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="cap-prog" aria-hidden="true">
                        {on && <i key={`${i}-${capPaused}`} />}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div
                className="cap-device"
                role="group"
                aria-label={`Live demo: ${capCur.title}`}
              >
                <div className="cap-view">
                  <LazyMount minHeight={280}>
                    <CapScene key={capCur.key} k={capCur.key} />
                  </LazyMount>
                  <i className="cap-scan" aria-hidden="true"></i>
                  <span className="cap-corner c1"></span>
                  <span className="cap-corner c2"></span>
                  <span className="cap-corner c3"></span>
                  <span className="cap-corner c4"></span>
                  <span className="cap-rec">
                    <i></i>
                    {capCur.cam}
                  </span>
                </div>
                <div className="cap-foot" key={capCur.key}>
                  <span className={`cap-state ${capCur.tone}`}>
                    <i></i>
                    {capCur.alert}
                  </span>
                  <span className="cap-badge">{capCur.badge}</span>
                </div>
              </div>
            </div>

            <div className="cap-smart rv">
              {CAP_SMART.map((s) => (
                <div className="cap-sc" key={s.title}>
                  <span className="cap-ico">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <use href={`#${s.ico}`} />
                    </svg>
                  </span>
                  <b>{s.title}</b>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>

            <div className="cap-strip rv">
              <div>
                <b>&lt; 3s</b>
                <span>Alert dispatch delay</span>
              </div>
              <div>
                <b>98.4%</b>
                <span>Incident accuracy</span>
              </div>
              <div>
                <b>Zero</b>
                <span>New camera hardware</span>
              </div>
              <div>
                <b>Existing CCTVs</b>
                <span>Deploy without replacing cameras</span>
              </div>
            </div>
          </div>
        </section>

        <section id="industries" className="ind-sec">
          <div className="w">
            <div className="rv ind-head">
              <span className="pill">Cross-Industry Coverage</span>
              <h2 className="big">
                Architected for the Complexities of{" "}
                <span className="hl">Every Floor</span>.
              </h2>
              <p className="lead center-lead">
                Loss prevention isn't one-size-fits-all. Explore how DarshaAI
                tunes real-time telemetry, spatial boundaries, and alert
                priorities for each commercial environment.
              </p>
            </div>

            <div
              className="ind-tabs rv"
              role="tablist"
              aria-label="Select industry"
              onKeyDown={indKey}
            >
              {IND_DATA.map((d, i) => {
                const on = i === indActive;
                return (
                  <button
                    key={d.key}
                    type="button"
                    role="tab"
                    id={`ind-tab-${d.key}`}
                    aria-selected={on}
                    aria-controls="ind-panel"
                    tabIndex={on ? 0 : -1}
                    className={`ind-tab${on ? " is-on" : ""}`}
                    onClick={() => setIndActive(i)}
                  >
                    <span className="ind-ico">
                      <IndIcon icon={d.icon} />
                    </span>
                    <span className="ind-tab-txt">
                      <b>{d.name}</b>
                      <small>{d.sub}</small>
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="ind-stage rv"
              role="tabpanel"
              id="ind-panel"
              aria-labelledby={`ind-tab-${indCur.key}`}
            >
              <div className="ind-info">
                <div className="ind-info-top">
                  <span className="ind-badge">
                    <i aria-hidden="true" />
                    {indCur.tag}
                  </span>
                </div>

                <div className="ind-copy" key={indCur.key}>
                  <h3>{indCur.title}</h3>
                  <p>{indCur.desc}</p>

                  <div className="ind-metrics">
                    <div>
                      <span>Primary risk</span>
                      <b className="is-red">{indCur.loss}</b>
                    </div>
                    <div>
                      <span>Detection speed</span>
                      <b>{indCur.dispatch}</b>
                    </div>
                    <div>
                      <span>Accuracy rate</span>
                      <b>{indCur.accuracy}</b>
                    </div>
                  </div>

                  <div className="ind-mods">
                    <span className="ind-mods-label">Active modules</span>
                    <ul>
                      {(indCur.pills || []).map((p, i) => (
                        <li key={p} style={{ "--d": `${i * 0.08}s` }}>
                          <i aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="ind-view" aria-hidden="true">
                <div className="ind-floor" />
                <div className="ind-scan" />
                <span className="ind-corner tl" />
                <span className="ind-corner tr" />
                <span className="ind-corner bl" />
                <span className="ind-corner br" />

                <div className="ind-hud top">
                  <span className="ind-rec">
                    <i /> REC · {indCur.cam}
                  </span>
                </div>

                {(indCur.boxes || []).map((b, i) => (
                  <div
                    key={`${indCur.key}-${i}`}
                    className={`ind-box${i === 0 ? " is-primary" : ""}`}
                    style={{
                      "--x": `${b.x}%`,
                      "--y": `${b.y}%`,
                      "--w": `${b.w}%`,
                      "--h": `${b.h}%`,
                    }}
                  >
                    <b>{i === 0 ? indCur.flag : `Person 0${i + 1}`}</b>
                    <IndPerson
                      pose={(IND_POSE[indCur.key] || [])[i] || "stand"}
                      flag={i === 0}
                    />
                  </div>
                ))}

                <div className="ind-hud bottom">
                  <span>
                    <span className="brand">
                      Darsha<sup>AI</sup>
                    </span>{" "}
                    · LIVE ANALYSIS
                  </span>
                  <span>
                    {(indCur.boxes || []).length} PERSONS TRACKED · 1 FLAGGED
                  </span>
                </div>
              </div>
            </div>

            <div className="ind-strip rv">
              <div className="ind-strip-txt">
                <b>
                  Also Protecting: Electronics Chains · ATM Kiosks · Convenience
                  Retail · Hardware Stores
                </b>
                <p>
                  One unified platform working with the cameras you already
                  have. No sensor rewiring needed.
                </p>
              </div>
              <a className="btn" href="#contact">
                Request Sector Blueprint
              </a>
            </div>
          </div>
        </section>
        <section id="proof" className="s-navy">
          <div className="w">
            <div className="rv">
              <span className="pill">Proof</span>
              <h2 className="big">
                Built to cut <span className="hl">repeat losses</span>.
              </h2>
              <p className="lead">Based on DarshaAI pilot benchmarks.</p>
            </div>
            <div className="proof">
              <div className="rings">
                <div className="ring">
                  <div className="ring-dial">
                    <svg viewBox="0 0 120 120">
                      <circle className="rt" cx="60" cy="60" r="48" />
                      <circle
                        className="rf"
                        cx="60"
                        cy="60"
                        r="48"
                        data-p="90"
                      />
                    </svg>
                    <b>90%+</b>
                  </div>
                  <span>detection accuracy (target)</span>
                </div>
                <div className="ring">
                  <div className="ring-dial">
                    <svg viewBox="0 0 120 120">
                      <circle className="rt" cx="60" cy="60" r="48" />
                      <circle
                        className="rf"
                        cx="60"
                        cy="60"
                        r="48"
                        data-p="60"
                      />
                    </svg>
                    <b>60%</b>
                  </div>
                  <span>fewer repeat incidents (target)</span>
                </div>
                <div className="ring">
                  <div className="ring-dial">
                    <svg viewBox="0 0 120 120">
                      <circle className="rt" cx="60" cy="60" r="48" />
                      <circle
                        className="rf"
                        cx="60"
                        cy="60"
                        r="48"
                        data-p="100"
                      />
                    </svg>
                    <b>24/7</b>
                  </div>
                  <span>cameras watched</span>
                </div>
              </div>
              <div className="chartbox">
                <svg
                  viewBox="0 0 520 240"
                  id="ch"
                  role="img"
                  aria-label="12-week chart: weekly incidents per store fall from about 100 at go-live in Week 1 to about 40 by Week 12"
                >
                  <defs>
                    <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#3CC4D6" stopOpacity=".4" />
                      <stop offset="1" stopColor="#3CC4D6" stopOpacity="0" />
                    </linearGradient>
                    <clipPath id="lcClip">
                      <rect id="lcRect" x="40" y="0" width="465" height="230" />
                    </clipPath>
                  </defs>
                  <line className="gl" x1="40" x2="500" y1="40" y2="40" />
                  <line className="gl" x1="40" x2="500" y1="100" y2="100" />
                  <line className="gl" x1="40" x2="500" y1="160" y2="160" />
                  <line className="gl" x1="40" x2="500" y1="220" y2="220" />
                  <path id="la" />
                  <path id="lc" clipPath="url(#lcClip)" />
                  <circle id="ld" r="6" fill="#E39B00" />
                  <text className="ct" x="40" y="236">
                    Week 1
                  </text>
                  <text className="ct" x="165" y="236" textAnchor="middle">
                    Week 4
                  </text>
                  <text className="ct" x="332" y="236" textAnchor="middle">
                    Week 8
                  </text>
                  <text className="ct" x="460" y="236" textAnchor="end">
                    Week 12
                  </text>
                  <text className="ct" x="44" y="32">
                    Weekly incidents per store
                  </text>
                </svg>
                <p className="chart-note">
                  12 weeks (3 months) after go-live. Week 1 is the launch week;
                  by Week 12 incidents fall to about 40% of the starting level.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="calc" className="s-blue">
          <div className="w split">
            <div className="rv">
              <span className="pill">Loss calculator</span>
              <h2 className="big">
                What are <span className="hl">leaks costing</span> your stores?
              </h2>
              <p className="lead">
                Move the sliders for a rough yearly estimate. An illustrative
                model, not a guarantee.
              </p>
            </div>
            <div className="calc rv">
              <label>
                Monthly revenue per store: <span>₹{calcRev} lakh</span>
                <input
                  id="r1"
                  type="range"
                  min="1"
                  max="200"
                  value={calcRev}
                  style={sliderTrackStyle(calcRev, 1, 200)}
                  onChange={(e) => setCalcRev(+e.target.value)}
                />
              </label>
              <label>
                Number of stores: <span>{calcStores}</span>
                <input
                  id="r2"
                  type="range"
                  min="1"
                  max="100"
                  value={calcStores}
                  style={sliderTrackStyle(calcStores, 1, 100)}
                  onChange={(e) => setCalcStores(+e.target.value)}
                />
              </label>
              <label>
                Shrinkage rate: <span>{calcShrink.toFixed(1)}%</span>
                <input
                  id="r3"
                  type="range"
                  min="0.5"
                  max="4"
                  step="0.1"
                  value={calcShrink}
                  style={sliderTrackStyle(calcShrink, 0.5, 4)}
                  onChange={(e) => setCalcShrink(+e.target.value)}
                />
              </label>
              <label>
                Loss reduction with DarshaAI: <span>{calcRed}%</span>
                <input
                  id="r4"
                  type="range"
                  min="10"
                  max="60"
                  value={calcRed}
                  style={sliderTrackStyle(calcRed, 10, 60)}
                  onChange={(e) => setCalcRed(+e.target.value)}
                />
              </label>
              <div className="sbarcap">
                <span>Recovery potential</span>
                <b>{formatInr(recoverable)} recovered a year</b>
              </div>
              <div className="sbar" aria-hidden="true">
                <i style={{ width: `${calcRed}%` }}></i>
              </div>
              <div className="res2">
                Estimated yearly loss
                <br />
                <b id="loss">{formatInr(yearlyLoss)}</b>
                <p className="note">
                  Recoverable at the selected reduction:{" "}
                  <span>
                    Approx. {formatInr(recoverable)} ·{" "}
                    {formatInr(recoverable / calcStores)} per store
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="assistant" className="s-navy">
          <div className="w split">
            <div className="rv">
              <span className="pill">AI Security Assistant</span>
              <h2 className="big">
                <span className="hl">Ask your cameras</span> a question.
              </h2>
              <p className="lead">
                Administrators query incidents in plain language and get answers
                with linked clips, trends and next steps. No filters, no
                scrubbing through footage.
              </p>
            </div>

            <div className="chat rv">
              <div className="chathead">
                <span className="dot" /> Security Assistant · online
                <button type="button" id="clearchat" className="clr">
                  Clear
                </button>
              </div>
              <div className="msgs" id="msgs" aria-live="polite">
                <div className="m a">
                  Hello. Ask about incidents across your sites, or pick a
                  question below.
                </div>
              </div>
              <div className="chips" id="chips"></div>
              <form className="askrow" id="askform" autoComplete="off">
                <input
                  id="askin"
                  type="text"
                  placeholder="Ask about incidents, stores, trends…"
                  aria-label="Ask the assistant"
                />
                <button type="submit" id="asksend" aria-label="Send">
                  →
                </button>
              </form>
              <p className="note">Conversation with live demo data.</p>
            </div>
          </div>
        </section>

        <section id="platform" className="s-grid">
          <div className="w">
            <div className="rv">
              <span className="pill">Multi-location dashboard</span>
              <h2 className="big sq">
                <span className="hl">Every branch</span> on one screen.
              </h2>
              <p className="lead mt-[34px]">
                Compare stores, check camera health and open the evidence behind
                any alert.
              </p>
            </div>
            <div className="kpis rv" id="kpis"></div>
            <div className="cams rv" id="cams"></div>
            <div
              className="sites"
              role="table"
              aria-label="Multi-store dashboard"
            >
              <div className="row h" role="row">
                <span role="columnheader">Store</span>
                <span role="columnheader">Cameras online</span>
                <span role="columnheader">Alerts today</span>
                <span role="columnheader">Risk</span>
              </div>
              <div className="row" role="row">
                <span role="cell">Hyderabad flagship</span>
                <span role="cell" data-label="Cameras">
                  18 / 18
                </span>
                <span role="cell" data-label="Alerts">
                  7
                </span>
                <span role="cell" data-label="Risk">
                  <i className="d a"></i>Elevated
                </span>
              </div>
              <div className="row" role="row">
                <span role="cell">Bengaluru branch</span>
                <span role="cell" data-label="Cameras">
                  12 / 12
                </span>
                <span role="cell" data-label="Alerts">
                  11
                </span>
                <span role="cell" data-label="Risk">
                  <i className="d r"></i>High
                </span>
              </div>
              <div className="row" role="row">
                <span role="cell">Visakhapatnam outlet</span>
                <span role="cell" data-label="Cameras">
                  9 / 10
                </span>
                <span role="cell" data-label="Alerts">
                  2
                </span>
                <span role="cell" data-label="Risk">
                  <i className="d"></i>Normal
                </span>
              </div>
              <div className="row" role="row">
                <span role="cell">Chennai kiosks</span>
                <span role="cell" data-label="Cameras">
                  7 / 8
                </span>
                <span role="cell" data-label="Alerts">
                  1
                </span>
                <span role="cell" data-label="Risk">
                  <i className="d"></i>Normal
                </span>
              </div>
            </div>
            <p className="note">Live demo data.</p>
          </div>
        </section>

        <section id="testimonials" className="s-grid pt-10">
          <div className="w">
            <div className="rv">
              <span className="pill">Voices from the floor</span>
              <h2 className="big sq">
                {/* What <span className="hl">store owners</span> tell us. */}
                <span className="hl">Testimonials</span>.
              </h2>
            </div>
          </div>
          <div className="tqm" id="tqm"></div>
        </section>

        <section className="s-grid pt-5 pb-26">
          <div className="w">
            <div className="partner rv">
              <div>
                <h2>Security or IT provider?</h2>
                <p>
                  Offer your customers AI loss prevention on the cameras you
                  already install. Join the DarshaAI partner programme.
                </p>
              </div>
              <a className="btn" href="#contact">
                Become a partner
              </a>
              <div
                className="spark top-4 right-[30%] text-black"
                aria-hidden="true"
              >
                <svg
                  width="48"
                  height="48"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="s-grid pt-5">
          <div className="w">
            <div className="rv faq-head">
              <span className="pill">FAQ</span>
              <h2 className="big sq">Questions, answered.</h2>
              <p className="lead">
                Everything teams ask before a pilot, from cameras and accuracy
                to setup and go-live.
              </p>
            </div>
            <div className="faq-grid rv">
              <div className="faq-col">
                <details>
                  <summary>Do I need new cameras?</summary>
                  <p>
                    No. DarshaAI connects to the cameras you already use. Image
                    quality and angle affect accuracy, and we check them during
                    setup.
                  </p>
                </details>
                <details>
                  <summary>How accurate is detection?</summary>
                  <p>
                    Our target is 90%+ for theft and behaviour patterns,
                    measured per store during the pilot and tuned from your
                    feedback.
                  </p>
                </details>
                <details>
                  <summary>Will I get video proof?</summary>
                  <p>
                    Yes. Each alert carries a short clip with time, camera and
                    location.
                  </p>
                </details>
                <details>
                  <summary>Does it work offline?</summary>
                  <p>
                    Yes. Processing runs on site and syncs to the cloud when the
                    connection returns.
                  </p>
                </details>
              </div>
              <div className="faq-col">
                <details>
                  <summary>Can I manage all stores from one place?</summary>
                  <p>
                    Yes. One dashboard with role-based access across branches.
                  </p>
                </details>
                <details>
                  <summary>What can it detect?</summary>
                  <p>
                    Pocketing and bag concealment, billing gaps, intrusions,
                    queues, idle zones, table status, hygiene and service
                    delays.
                  </p>
                </details>
                <details>
                  <summary>How fast can we go live?</summary>
                  <p>
                    Typically days per store, since there is nothing to replace.
                  </p>
                </details>
                <details>
                  <summary>Is my footage secure?</summary>
                  <p>
                    Yes. Access is role-based, and video stays on your network
                    unless you opt into cloud sync.
                  </p>
                </details>
              </div>
            </div>
            <p className="faq-more">
              Still unsure? <a href="#contact">Talk to our team</a> and we will
              walk your store through it.
            </p>
          </div>
        </section>

        <section id="pricing" className="s-grid">
          <div className="w">
            <div className="rv">
              <span className="pill">Pricing</span>
              <h2 className="big sq">
                Pick the plan that <span className="hl">fits your store</span>.
              </h2>
              <p className="lead mt-[34px]">
                Per store, per month. Every plan includes real-time alerts,
                evidence clips and the dashboard. Pricing subject to
                confirmation.
              </p>
            </div>
            <div className="seg" role="group" aria-label="Billing">
              <button id="bm" aria-pressed="true">
                Monthly
              </button>
              <button id="by" aria-pressed="false">
                Yearly · save 20%
              </button>
            </div>
            <p className="plans-hint" aria-hidden="true">
              Swipe to see all plans <span>→</span>
            </p>
            <div className="plans" id="plans"></div>
            <div className="picker rv">
              <h3 id="pk"></h3>
              <p className="note" id="pn"></p>
              <div className="mods" id="mods"></div>
              <button className="mods-next" id="modsNext" type="button" hidden>
                <span>Book a demo with these modules</span>
                <i className="mods-next-arrow" aria-hidden="true">
                  ↓
                </i>
              </button>
              <div className="addons">
                <span>+ On-site calibration</span>
                <span>+ Camera health monitoring</span>
                <span>+ WhatsApp alerts</span>
                <span>+ Edge box for offline sites</span>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="s-navy">
          <div className="w cgrid">
            <div className="rv">
              <span className="pill">Contact</span>
              <h2 className="big">Let’s talk about your stores.</h2>
              <p className="lead">
                Whether it is a demo, a partnership or a press enquiry, the
                DarshaAI team replies within 48 hours.
              </p>
              <div className="cinfo">
                <div>
                  <small>Email</small>
                  <a href="mailto:info@vsaastechnologies.com?subject=DarshaAI%20enquiry">
                    <b>info@vsaastechnologies.com</b>
                  </a>
                </div>
                <div>
                  <small>Phone</small>
                  <a href="tel:8125291166">
                    <b>+91 8125291166</b>
                  </a>
                </div>
                <div>
                  <small>Office</small>
                  <a
                    href="https://maps.app.goo.gl/eJ16nDZWRVYuE2Ti7"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <b>
                      Capital Park, Capital Pk Rd, Ayyappa Society, VIP Hills,
                      Silicon Valley, Madhapur, Hyderabad, Telangana 500081
                    </b>
                  </a>
                </div>
              </div>

              <div className="radar" aria-hidden="true">
                <i></i>
              </div>
            </div>
            <form
              className="cform rv"
              onSubmit={handleLeadSubmit}
              onInput={resetSentState}
              onChange={resetSentState}
              noValidate
            >
              <input
                type="hidden"
                name="plan"
                id="selected-plan-input"
                defaultValue=""
              />
              <input
                type="hidden"
                name="aiModules"
                id="selected-modules-input"
                defaultValue=""
              />
              <div
                id="selected-plan-modules-count"
                className="modules-hint"
                role="link"
                tabIndex={0}
                onClick={() =>
                  document
                    .getElementById("plans")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" })
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    document
                      .getElementById("plans")
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }
                }}
              >
                <span id="selected-plan-summary">
                  Please select a plan and AI modules
                </span>
              </div>
              <div className="fg2">
                <label>
                  <span>
                    Name{" "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </span>
                  <input
                    id="first-name"
                    name="firstName"
                    type="text"
                    required
                    maxLength="60"
                    autoComplete="given-name"
                    aria-describedby="first-name-error"
                    onInput={(e) => {
                      e.currentTarget.value = e.currentTarget.value.replace(
                        /\d/g,
                        "",
                      );
                      clearFieldError("firstName");
                    }}
                  />
                  {fieldErrors.firstName && (
                    <span id="first-name-error" className="field-error">
                      {fieldErrors.firstName}
                    </span>
                  )}
                </label>
                <label>
                  <span>
                    Email{" "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength="120"
                    inputMode="email"
                    autoComplete="email"
                    aria-describedby="email-error"
                    onInput={() => clearFieldError("email")}
                  />
                  {fieldErrors.email && (
                    <span id="email-error" className="field-error">
                      {fieldErrors.email}
                    </span>
                  )}
                </label>
                <label className="fg-phone">
                  <span>
                    Phone{" "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </span>
                  <div className="phone-row">
                    <select
                      id="phone-country"
                      name="phoneCountry"
                      aria-label="Country code"
                      value={phoneCountry}
                      onChange={onCountryChange}
                    >
                      <option value="IN">IN +91</option>
                      <option value="US">US +1</option>
                      <option value="AE">AE +971</option>
                      <option value="GB">GB +44</option>
                    </select>
                    <input
                      id="phone"
                      name="phoneNational"
                      type="tel"
                      required
                      maxLength={phoneLen}
                      pattern={`[0-9]{${phoneLen}}`}
                      inputMode="numeric"
                      autoComplete="tel-national"
                      aria-describedby="phone-error"
                      value={phoneDigits}
                      onInput={() => clearFieldError("phone")}
                      onChange={(e) =>
                        setPhoneDigits(
                          e.target.value.replace(/\D/g, "").slice(0, phoneLen),
                        )
                      }
                    />
                  </div>
                  {fieldErrors.phone && (
                    <span id="phone-error" className="field-error">
                      {fieldErrors.phone}
                    </span>
                  )}
                </label>
              </div>
              <div className="fg2">
                <label>
                  Business type
                  <select
                    id="business-type"
                    name="businessType"
                    value={businessType}
                    onChange={(e) => {
                      setBusinessType(e.target.value);
                      resetSentState();
                    }}
                  >
                    <option value="Retail">Retail</option>
                    <option value="Supermarket">Supermarket</option>
                    <option value="Pharmacy">Pharmacy</option>
                    <option value="Restaurant or café">
                      Restaurant or café
                    </option>
                    <option value="Warehouse">Warehouse</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
                <label>
                  <span>
                    Location{" "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </span>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    required
                    maxLength="80"
                    autoComplete="address-level2"
                    aria-describedby="location-error"
                    onInput={() => clearFieldError("location")}
                  />
                  {fieldErrors.location && (
                    <span id="location-error" className="field-error">
                      {fieldErrors.location}
                    </span>
                  )}
                </label>
              </div>
              {businessType === "Other" && (
                <label>
                  <span>
                    Tell us about your business{" "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </span>
                  <input
                    id="business-other"
                    name="businessOther"
                    type="text"
                    maxLength="80"
                    placeholder="e.g. Electronics showroom"
                    aria-describedby="business-other-error"
                    value={businessOther}
                    onChange={(e) => {
                      setBusinessOther(e.target.value);
                      clearFieldError("businessOther");
                    }}
                  />
                  {fieldErrors.businessOther && (
                    <span id="business-other-error" className="field-error">
                      {fieldErrors.businessOther}
                    </span>
                  )}
                </label>
              )}
              <label>
                Message
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  maxLength="1000"
                  placeholder="Tell us about your stores and cameras"
                ></textarea>
              </label>
              <label className="ck">
                <input
                  id="consent"
                  name="consent"
                  type="checkbox"
                  required
                  onChange={() => clearFieldError("consent")}
                />
                <span>
                  I give permission to contact me about DarshaAI.{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </span>
                {fieldErrors.consent && (
                  <span id="consent-error" className="field-error">
                    {fieldErrors.consent}
                  </span>
                )}
              </label>
              <div className="hp-field" aria-hidden="true">
                <label>
                  Leave this field empty
                  <input
                    type="text"
                    name="company_website"
                    tabIndex="-1"
                    autoComplete="off"
                  />
                </label>
              </div>
              <button
                className={`btn${leadStatus.state === "success" ? " is-sent" : ""}`}
                type="submit"
                disabled={leadStatus.state === "pending"}
              >
                {leadStatus.state === "pending"
                  ? "Sending…"
                  : leadStatus.state === "success"
                    ? "Request received"
                    : "Send message"}
              </button>
              <p
                className="form-status"
                data-state={leadStatus.state}
                role="status"
                aria-live="polite"
              >
                {leadStatus.msg}
              </p>
            </form>
          </div>
        </section>
      </main>
      <SiteFooter isHome />

      <a className="fab" id="fab" href="#assistant">
        <i>✦</i>Ask DarshaAI
      </a>
    </>
  );
}
