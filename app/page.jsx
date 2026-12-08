"use client";
import Boot from "../components/Boot";
import { useState, useEffect, useRef } from "react";
import { submitLead } from "../src/js/lib/api.js";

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
    text: "Link existing IP cameras and recorders over RTSP or ONVIF.",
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
const HIW_CH = [
  { name: "DVR 57 · Channel 10", sub: "RTSP · 1080p" },
  { name: "DVR 57 · Channel 11", sub: "RTSP · 1080p" },
  { name: "NVR 02 · Channel 04", sub: "ONVIF · 1080p" },
];

const HIW_NAV = [
  {
    key: "alerts",
    label: "Alerts",
    icon: <path d="M15 10l5-3v10l-5-3M3 7h12v10H3z" />,
  },
  {
    key: "thefts",
    label: "Thefts",
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      </>
    ),
  },
  {
    key: "stats",
    label: "Stats",
    icon: <path d="M6 20V11M12 20V4M18 20v-6" />,
  },
  {
    key: "store",
    label: "Store",
    icon: <path d="M4 9l1-5h14l1 5M5 9v11h14V9M9 20v-6h6v6" />,
  },
  {
    key: "account",
    label: "Account",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21c0-4 3-6 7-6s7 2 7 6" />
      </>
    ),
  },
];

function HiwSvg({ children, size = 14, sw = 2 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function HiwScene({ box = false, zones = false, still = false, scan = false }) {
  return (
    <div className={`sc${still ? " still" : ""}`}>
      <div className="sc-floor" />
      <div className="sc-wall l" />
      <div className="sc-wall r" />
      <div className="sc-w">
        <div className="sc-p">
          <i className="h" />
          <i className="b" />
          <i className="l l1" />
          <i className="l l2" />
        </div>
        {box && (
          <div className="sc-box">
            <b>{still ? "SUSPECT" : "Concealment · 98%"}</b>
            {still && <span className="sc-pocket" />}
          </div>
        )}
      </div>
      {scan && <div className="sc-scan" />}
      {zones && (
        <>
          <span className="sc-z z1">
            <b>SHELF</b>
          </span>
          <span className="sc-z z2">
            <b>COUNTER</b>
          </span>
          <span className="sc-z z3">
            <b>STAFF ONLY</b>
          </span>
        </>
      )}
      <span className="sc-cam">Camera 10</span>
    </div>
  );
}

function HiwStatus() {
  return (
    <div className="ph-status">
      <span>3:46</span>
      <span className="ph-sig">
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}

function HiwTop() {
  return (
    <div className="ph-top">
      <HiwStatus />
      <div className="ph-brand">
        <span className="ph-logo2">
          <HiwSvg size={15}>
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
          </HiwSvg>
        </span>
        <span className="ph-livechip">
          <i />
          LIVE
        </span>
        <span className="ph-role">STORE MGR</span>
        <span className="ph-bell">
          <HiwSvg size={13}>
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
          </HiwSvg>
          <i />
        </span>
        <span className="ph-ava">SM</span>
      </div>
    </div>
  );
}

function HiwNav({ active }) {
  return (
    <div className="ph-nav">
      {HIW_NAV.map((n) => (
        <span key={n.key} className={n.key === active ? "on" : ""}>
          <HiwSvg size={15}>{n.icon}</HiwSvg>
          {n.label}
        </span>
      ))}
    </div>
  );
}

function HiwSeg({ animate }) {
  return (
    <div className="ph-seg">
      <span className="on">
        Active Incidents
        <em className="ph-count">
          <i className={animate ? "o" : "o gone"}>41</i>
          <i className="n">42</i>
        </em>
      </span>
      <span>Reviewed Log</span>
    </div>
  );
}

function HiwIncident() {
  return (
    <div className="ph-card">
      <div className="ph-card-top">
        <b>
          <i />
          Item Concealment
        </b>
        <em>NEW</em>
      </div>
      <div className="ph-card-sub">
        <HiwSvg size={10}>
          <path d="M15 10l5-3v10l-5-3M3 7h12v10H3z" />
        </HiwSvg>
        DVR 57 - Channel 10 <u>•</u> 5:58 pm
      </div>
      <p className="ph-card-desc">
        Stolen item from rack: Item concealed in left pant pocket
      </p>
      <div className="ph-clip">
        <HiwScene box />
        <span className="ph-rec">
          <i />
          LIVE REC
        </span>
        <span className="ph-play">
          <HiwSvg size={12} sw={0}>
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </HiwSvg>
        </span>
        <div className="ph-clip-foot">
          <span className="ph-ai">AI 98% MATCH</span>
          <span className="ph-t">5:58 pm</span>
          <span className="ph-mp4">MP4 CLIP</span>
        </div>
      </div>
      <div className="ph-row2">
        <span className="ph-gest">
          GESTURE: <b>Item C…</b>
        </span>
        <span className="ph-insp">Inspect Incident ›</span>
      </div>
      <div className="ph-btns">
        <span className="ph-no">✕ False Alarm</span>
        <span className="ph-ok">✓ Reviewed</span>
      </div>
    </div>
  );
}

function HiwPhone({ step }) {
  return (
    <div className="ph">
      <div className="ph-isl" />
      <div className="ph-screen" key={step}>
        {/* 1 — Connect */}
        {step === 0 && (
          <div className="ph-app">
            <HiwTop />
            <div className="ph-body">
              <div className="ph-title">
                <b>Channels</b>
                <span className="ph-pill">3 connected</span>
              </div>
              <div className="ph-chs">
                {HIW_CH.map((c, i) => (
                  <div key={c.name} className="ph-ch" style={{ "--i": i }}>
                    <span className="ph-thumb" />
                    <span className="ph-cht">
                      <b>{c.name}</b>
                      <small>{c.sub}</small>
                      <span className="ph-prog">
                        <i />
                      </span>
                    </span>
                    <span className="ph-chlive">
                      <i />
                      LIVE
                    </span>
                  </div>
                ))}
              </div>
              <div className="ph-ok-note">
                <HiwSvg size={12}>
                  <path d="M5 12l5 5L20 7" />
                </HiwSvg>
                All feeds healthy
              </div>
            </div>
            <HiwNav active="store" />
          </div>
        )}

        {/* 2 — Calibrate */}
        {step === 1 && (
          <div className="ph-app">
            <HiwTop />
            <div className="ph-body">
              <div className="ph-title">
                <b>Camera 10 · Aisle 2</b>
                <span className="ph-pill red">Live</span>
              </div>
              <div className="ph-view">
                <HiwScene zones />
              </div>
              <div className="ph-zonechips">
                <span style={{ "--i": 0 }}>Shelf</span>
                <span style={{ "--i": 1 }}>Counter</span>
                <span style={{ "--i": 2 }}>Staff only</span>
              </div>
              <div className="ph-save">✓ Zones saved</div>
            </div>
            <HiwNav active="store" />
          </div>
        )}

        {/* 3 — Alert */}
        {step === 2 && (
          <>
            <div className="ph-lock">
              <div className="ph-status dark">
                <span>3:46</span>
                <span className="ph-sig">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <p className="ph-date">Saturday, November 28</p>
              <p className="ph-time">3:46</p>
              <div className="ph-notif">
                <span className="ph-nlogo">
                  <HiwSvg size={13}>
                    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                  </HiwSvg>
                </span>
                <span className="ph-nt">
                  <b>Suspicious alert</b>
                  <small>Item Concealment · Channel 10</small>
                </span>
                <em>now</em>
              </div>
              <p className="ph-swipe">Swipe up to open</p>
            </div>
            <div className="ph-in">
              <div className="ph-app">
                <HiwTop />
                <div className="ph-body">
                  <HiwSeg animate />
                  <div className="ph-lh">
                    <b>Active Incident Log</b>
                    <span>Filters</span>
                  </div>
                  <div className="ph-fresh">
                    <HiwIncident />
                  </div>
                </div>
                <HiwNav active="alerts" />
              </div>
            </div>
          </>
        )}

        {/* 4 — Improve */}
        {step === 3 && (
          <div className="ph-app ph-tele">
            <div className="ph-thead">
              <HiwStatus />
              <div className="ph-trow">
                <span className="ph-back">‹</span>
                <span className="ph-tt">
                  <b>Incident Telemetry</b>
                  <small>CASE #A7F21C</small>
                </span>
                <span className="ph-state">
                  <em className="pend">PENDING</em>
                  <em className="done">REVIEWED</em>
                </span>
              </div>
            </div>
            <div className="ph-body">
              <div className="ph-player">
                <div className="ph-pv">
                  <HiwScene box />
                  <span className="ph-pause">
                    <i />
                    <i />
                  </span>
                </div>
                <div className="ph-ctrl">
                  <span>‹‹</span>
                  <span>❚❚</span>
                  <span>››</span>
                  <span className="ph-bar">
                    <i />
                  </span>
                  <small>00:05</small>
                </div>
              </div>

              <div className="ph-sh">
                <b>SUSPECT SNAPSHOT ANALYSIS</b>
                <em>AI SNAPSHOT</em>
              </div>
              <div className="ph-snap">
                <span className="ph-alertbar">
                  [ALERT] STOLEN ITEM FROM RACK · DVR 57 · Channel 10
                </span>
                <HiwScene box still scan />
              </div>

              <div className="ph-audit">
                <div className="ph-audit-top">
                  <b>AUDIT NOTES</b>
                  <em>REQUIRED *</em>
                </div>
                <div className="ph-type">
                  <span>Confirmed. Item concealed in pocket.</span>
                </div>
              </div>
            </div>
            <div className="ph-foot">
              <span className="ph-no">✕ Mark as False Alarm</span>
              <span className="ph-ok tap">✓ Reviewed</span>
            </div>
            <div className="ph-toast">
              <i>✓</i>
              <span>
                <b>Marked relevant</b>
                <small>Accuracy for your store: 98%</small>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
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
    text: "Connects over RTSP or ONVIF. Nothing to replace.",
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

function CapScene({ k }) {
  if (k === "theft") {
    return (
      <svg className="cs" viewBox="0 0 400 280" aria-hidden="true">
        <path className="cs-floor" d="M64 262L146 150M336 262L254 150" />
        <g className="cs-shelf">
          <rect x="0" y="24" width="64" height="238" rx="4" />
          <path d="M0 84H64M0 144H64M0 204H64" />
          <rect x="284" y="24" width="116" height="238" rx="4" />
          <path d="M284 84H400M284 144H400M284 204H400" />
        </g>
        <g className="cs-prods">
          <rect x="304" y="66" width="14" height="18" rx="3" />
          <rect x="328" y="66" width="14" height="18" rx="3" />
          <rect x="352" y="126" width="14" height="18" rx="3" />
          <rect x="10" y="126" width="14" height="18" rx="3" />
        </g>
        <rect
          className="cs-item"
          x="281"
          y="108"
          width="14"
          height="16"
          rx="3"
        />
        <g className="cs-person">
          <circle className="head" cx="200" cy="78" r="14" />
          <path d="M200 92V170M200 170L180 246M200 170L220 246M200 108L176 150L180 174" />
          <g className="cs-arm">
            <path d="M200 108L228 148L216 172" />
            <circle className="cs-j" cx="228" cy="148" r="3.5" />
          </g>
          <circle className="cs-j" cx="200" cy="108" r="3.5" />
          <circle className="cs-j" cx="176" cy="150" r="3.5" />
          <circle className="cs-j" cx="200" cy="170" r="3.5" />
        </g>
        <circle className="cs-hit" cx="216" cy="172" r="11" />
        <g className="cs-box">
          <rect x="148" y="54" width="104" height="204" rx="8" />
          <rect
            className="cs-tag"
            x="148"
            y="34"
            width="104"
            height="18"
            rx="4"
          />
          <text x="200" y="46.5" textAnchor="middle">
            POCKETING · 98%
          </text>
        </g>
      </svg>
    );
  }

  if (k === "pos") {
    return (
      <svg className="cs" viewBox="0 0 400 280" aria-hidden="true">
        <rect
          className="cs-belt"
          x="16"
          y="196"
          width="368"
          height="30"
          rx="8"
        />
        <path className="cs-ticks" d="M24 211H376" />
        <path
          className="cs-arch"
          d="M174 196V92Q174 66 200 66Q226 66 226 92V196"
        />
        <rect className="cs-beam" x="198" y="90" width="4" height="106" />
        <g className="cs-it a">
          <rect x="-18" y="166" width="36" height="30" rx="6" />
          <text className="ok" x="0" y="156" textAnchor="middle">
            ✓ SCANNED
          </text>
        </g>
        <g className="cs-it b">
          <rect x="-18" y="166" width="36" height="30" rx="6" />
          <text className="ok" x="0" y="156" textAnchor="middle">
            ✓ SCANNED
          </text>
        </g>
        <g className="cs-it c">
          <rect x="-18" y="166" width="36" height="30" rx="6" />
          <text className="bad" x="0" y="156" textAnchor="middle">
            ✕ NO SCAN
          </text>
        </g>
        <g className="cs-badge">
          <rect x="136" y="26" width="128" height="22" rx="6" />
          <text x="200" y="40.5" textAnchor="middle">
            SCAN BYPASSED
          </text>
        </g>
      </svg>
    );
  }

  if (k === "zone") {
    return (
      <svg className="cs" viewBox="0 0 400 280" aria-hidden="true">
        <rect
          className="cs-plan"
          x="20"
          y="20"
          width="360"
          height="240"
          rx="10"
        />
        <path className="cs-plan" d="M20 180H210M210 180V260" />
        <rect
          className="cs-zone"
          x="240"
          y="44"
          width="124"
          height="112"
          rx="8"
        />
        <rect
          className="cs-zonefill"
          x="240"
          y="44"
          width="124"
          height="112"
          rx="8"
        />
        <text className="cs-zl" x="302" y="70" textAnchor="middle">
          RESTRICTED
        </text>
        <text className="cs-zl" x="302" y="82" textAnchor="middle">
          GEOFENCE
        </text>
        <path className="cs-route" d="M50 222H200V110H272" />
        <g className="cs-walker">
          <circle className="cs-ring" cx="50" cy="222" r="9" />
          <circle className="cs-dot" cx="50" cy="222" r="7" />
        </g>
        <g className="cs-alertchip">
          <rect x="34" y="34" width="150" height="22" rx="6" />
          <text x="109" y="48.5" textAnchor="middle">
            ⚠ UNAUTHORIZED INTRUSION
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg className="cs" viewBox="0 0 400 280" aria-hidden="true">
      <rect
        className="cs-counter"
        x="150"
        y="26"
        width="100"
        height="30"
        rx="8"
      />
      <text x="200" y="45" textAnchor="middle">
        CHECKOUT
      </text>
      {Array.from({ length: 11 }).map((_, i) => (
        <circle
          key={i}
          className={`cs-q${i >= 8 ? " over" : ""}`}
          cx="200"
          cy={80 + i * 14}
          r="6"
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
      <text className="cs-qtxt" x="200" y="242" textAnchor="middle">
        QUEUE SPILLOVER &gt; 8 PERSONS
      </text>
      <rect className="cs-track" x="60" y="252" width="280" height="8" rx="4" />
      <rect className="cs-meter" x="60" y="252" width="280" height="8" rx="4" />
      <g className="cs-dispatch">
        <circle className="cs-dring" cx="330" cy="120" r="8" />
        <circle cx="330" cy="120" r="5" />
        <text x="330" y="144" textAnchor="middle">
          STAFF DISPATCHED
        </text>
      </g>
    </svg>
  );
}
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

    const fail = (id, msg) => {
      setLeadStatus({ state: "error", msg });
      document.getElementById(id)?.focus();
    };

    if (!firstName) return fail("first-name", "Please enter your first name.");
    if (!email) return fail("email", "Please enter your email.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      return fail(
        "email",
        "Enter a valid email address, e.g. name@company.com.",
      );
    if (!digits) return fail("phone", "Please enter your phone number.");
    if (digits.length !== phoneLen)
      return fail("phone", `Enter a ${phoneLen}-digit phone number.`);
    if (!location) return fail("location", "Please enter your store location.");
    if (data.get("consent") !== "on")
      return fail(
        "consent",
        "Please confirm we can contact you about DarshaAI.",
      );

    setLeadStatus({ state: "pending", msg: "Sending…" });
    try {
      await submitLead({
        firstName: data.get("firstName"),
        email: data.get("email"),
        phone: `+${PHONE_CODES[phoneCountry] || ""} ${digits}`.trim(),
        businessType: data.get("businessType"),
        location: data.get("location"),
        message: data.get("message"),
        consent: data.get("consent") === "on",
        plan: data.get("plan"),
        aiModules: data.get("aiModules"),
        company_website: data.get("company_website"),
      });
      setPhoneDigits("");
      formEl.reset();
      setLeadStatus({
        state: "success",
        msg: "Thanks — we've received your request and will reply within 48 hours.",
      });
    } catch (error) {
      console.error("[lead-form]", error);
      setLeadStatus({
        state: "error",
        msg: /timed out/i.test(error?.message || "")
          ? "The request timed out. Please try again, or email info@vsaastechnologies.com."
          : "Something went wrong. Please try again, or email info@vsaastechnologies.com.",
      });
    }
  }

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
          <symbol id="i0" viewBox="0 0 24 24">
            <path d="M5 7h14v9a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
            <path d="M5 7l2-3h10l2 3" />
            <path d="M9 12h6" />
          </symbol>
          <symbol id="i1" viewBox="0 0 24 24">
            <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
            <path d="M9 8h6M9 12h6" />
          </symbol>
          <symbol id="i2" viewBox="0 0 24 24">
            <circle cx="9" cy="8" r="3" />
            <path d="M3 20c0-4 3-6 6-6s6 2 6 6" />
            <circle cx="17" cy="9" r="2.5" />
            <path d="M16 14c3 0 5 2 5 5" />
          </symbol>
          <symbol id="i3" viewBox="0 0 24 24">
            <circle cx="5" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="19" cy="12" r="2" />
            <path d="M3 19h18" />
          </symbol>
          <symbol id="i4" viewBox="0 0 24 24">
            <path d="M4 4v16M20 4v16M4 9h16M4 15h16" />
            <rect x="7" y="5" width="3" height="4" />
            <rect x="13" y="11" width="4" height="4" />
          </symbol>
          <symbol id="i5" viewBox="0 0 24 24">
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
            <path d="M12 8v5M12 16v.5" />
          </symbol>
          <symbol id="i6" viewBox="0 0 24 24">
            <ellipse cx="12" cy="9" rx="9" ry="3" />
            <path d="M12 12v8M8 20h8" />
          </symbol>
          <symbol id="i7" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </symbol>
          <symbol id="i8" viewBox="0 0 24 24">
            <circle cx="9" cy="10" r="5" />
            <circle cx="16" cy="14" r="4" />
          </symbol>
          <symbol id="i9" viewBox="0 0 24 24">
            <rect x="3" y="7" width="18" height="10" rx="2" />
            <circle cx="12" cy="12" r="2.5" />
          </symbol>
          <symbol id="i10" viewBox="0 0 24 24">
            <path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" />
          </symbol>
          <symbol id="i11" viewBox="0 0 24 24">
            <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" />
            <path d="M10 21h4" />
          </symbol>
          <symbol id="i12" viewBox="0 0 24 24">
            <rect x="3" y="7" width="14" height="10" rx="2" />
            <path d="M17 11l4-2v6l-4-2" />
          </symbol>
          <symbol id="i13" viewBox="0 0 24 24">
            <rect x="7" y="7" width="10" height="10" rx="1" />
            <path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" />
          </symbol>
          <symbol id="i14" viewBox="0 0 24 24">
            <rect x="7" y="3" width="10" height="18" rx="2" />
            <path d="M11 18h2" />
          </symbol>
        </defs>
      </svg>
      <header id="hd">
        <div className="w">
          <div className="navbar">
            <a className="logo" href="#top" aria-label="DarshaAI home">
              <img
                src="/darsha-logo.png"
                alt="DarshaAI"
                width="146"
                height="34"
              />
            </a>
            <nav className="navlinks" id="nl" aria-label="Main">
              <span className="nbg" id="nbg"></span>
              <a href="#how">How it works</a>
              <a href="#about">About</a>
              <a href="#features">AI capabilities</a>
              <a href="#industries">Industries</a>
              <a href="#faq">FAQ</a>
              <a href="#pricing">Pricing</a>
            </nav>
            <div className="nright">
              <a className="btn nbtn" href="#contact">
                Book a demo{" "}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <button
                className="burger"
                id="bgr"
                aria-controls="mm"
                aria-label="Open menu"
                aria-expanded="false"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
          <div className="mmenu" id="mm">
            <a href="#how">How it works</a>
            <a href="#about">About</a>
            <a href="#features">AI capabilities</a>
            <a href="#industries">Industries</a>
            <a href="#faq">FAQ</a>
            <a href="#pricing">Pricing</a>
            <a className="mbtn" href="#contact">
              Book a demo{" "}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </header>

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
                See the Risk. Stop the Loss. Protect Your Business.
                <em>Before it slips away.</em>
              </h1>
              <p className="hero-sub">
                Turn your existing security cameras into intelligent eyes. Theft
                Guard AI detects suspicious activities, identifies potential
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
                    className="hx-video"
                    src="https://res.cloudinary.com/doqbjnliq/video/upload/v1795766512/herovideo_tfqys3.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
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
                    <i>1</i>Detect
                  </li>
                  <li className="s2">
                    <i>2</i>Verify
                  </li>
                  <li className="s3">
                    <i>3</i>Alert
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
              <HiwPhone step={hiwStep} />
              <p className="hiw-cap" key={hiwStep}>
                {HIW_STEPS[hiwStep].cap}
              </p>
            </div>
          </div>
        </section>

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
                  <CapScene key={capCur.key} k={capCur.key} />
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

                <div className="ind-hud bottom">
                  <span>
                    <span className="brand">
                      Darsha<sup>AI</sup>
                    </span>{" "}
                    · LIVE ANALYSIS
                  </span>
                  <span>ZONES ARMED</span>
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
                  One unified vision engine connecting via RTSP/ONVIF streams.
                  No sensor rewiring needed.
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
                  </defs>
                  <line className="gl" x1="40" x2="500" y1="40" y2="40" />
                  <line className="gl" x1="40" x2="500" y1="100" y2="100" />
                  <line className="gl" x1="40" x2="500" y1="160" y2="160" />
                  <line className="gl" x1="40" x2="500" y1="220" y2="220" />
                  <path id="la" />
                  <path id="lc" />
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
              <div className="row h">
                <span>Store</span>
                <span>Cameras online</span>
                <span>Alerts today</span>
                <span>Risk</span>
              </div>
              <div className="row">
                <span>Hyderabad flagship</span>
                <span data-label="Cameras">18 / 18</span>
                <span data-label="Alerts">7</span>
                <span data-label="Risk">
                  <i className="d a"></i>Elevated
                </span>
              </div>
              <div className="row">
                <span>Bengaluru branch</span>
                <span data-label="Cameras">12 / 12</span>
                <span data-label="Alerts">11</span>
                <span data-label="Risk">
                  <i className="d r"></i>High
                </span>
              </div>
              <div className="row">
                <span>Visakhapatnam outlet</span>
                <span data-label="Cameras">9 / 10</span>
                <span data-label="Alerts">2</span>
                <span data-label="Risk">
                  <i className="d"></i>Normal
                </span>
              </div>
              <div className="row">
                <span>Chennai kiosks</span>
                <span data-label="Cameras">7 / 8</span>
                <span data-label="Alerts">1</span>
                <span data-label="Risk">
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
                    No. DarshaAI connects to existing IP cameras and recorders.
                    Image quality and angle affect accuracy, and we check them
                    during setup.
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
            <form className="cform rv" onSubmit={handleLeadSubmit} noValidate>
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
                className="selected-plan-badge"
                id="selected-plan-badge"
                style={{
                  marginBottom: "12px",
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                Selected plan:{" "}
                <b id="selected-plan-name" style={{ color: "#fff" }}>
                  Please select a plan
                </b>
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
                  style={{ marginTop: "6px" }}
                >
                  Please select a plan and AI modules
                </div>
              </div>
              <div className="fg2">
                <label>
                  <span>
                    First name{" "}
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
                  />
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
                  />
                </label>
                <label>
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
                      onChange={(e) =>
                        setPhoneDigits(
                          e.target.value.replace(/\D/g, "").slice(0, phoneLen),
                        )
                      }
                    />
                  </div>
                </label>
                <label>
                  Business type
                  <select id="business-type" name="businessType">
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
              </div>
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
                />
              </label>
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
                <input id="consent" name="consent" type="checkbox" required />
                <span>
                  I give permission to contact me about DarshaAI.{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </span>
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
      <footer>
        <div className="w">
          <div className="fc4">
            <div>
              <a href="#top" aria-label="DarshaAI home">
                <img
                  className="flogo"
                  src="/darsha-logo-dark.png"
                  alt="DarshaAI"
                  width="131"
                  height="46"
                />
              </a>
              <p>Intelligence in Every Frame.</p>
            </div>
            <div>
              <h2 className="fcol-title">Product</h2>
              <a href="#features">AI features</a>
              <a href="#platform">Dashboard</a>
              <a href="#assistant">AI assistant</a>
              <a href="#pricing">Pricing</a>
            </div>
            <div>
              <h2 className="fcol-title">Company</h2>
              <a href="#about">About</a>
              <a href="#industries">Industries</a>
              <a href="#faq">FAQ</a>
            </div>
            <div>
              <h2 className="fcol-title">Contact</h2>
              <a href="#contact">Request a demo</a>
              <a href="mailto:info@vsaastechnologies.com?subject=DarshaAI%20enquiry">
                info@vsaastechnologies.com
              </a>
            </div>
          </div>
          <div className="fbot">
            <span>
              © 2026{" "}
              <span className="brand">
                Darsha<sup>AI</sup>
              </span>
              . All rights reserved.
            </span>
            <span>Works on existing CCTV</span>
          </div>
        </div>
      </footer>

      <a className="fab" id="fab" href="#assistant">
        <i>✦</i>Ask DarshaAI
      </a>
    </>
  );
}
