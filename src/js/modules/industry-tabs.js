import { $ } from "../lib/dom.js";

/* Industry Interactive Console Switcher */
export function initIndustries() {
  const DATA = {
    supermarket: {
      tag: "HIGH-FOOTFALL RETAIL",
      cam: "CAM-02 · AISLE 04 OVERHEAD",
      title: "Supermarkets & Grocery Hypermarkets",
      desc: "Dense aisles and busy cashiers create peak shrinkage risks. DarshaAI automates cart pushout detection, catches concealed pocketing, and audits skipped register scans in real time.",
      loss: "Concealment & Cart Walkout",
      dispatch: "< 3 Seconds to Staff",
      accuracy: "98.7% Verified",
      pills: [
        "Cart Pushout Alarm",
        "Sweethearting Guard",
        "Pocketing Detector",
        "Queue Spillover",
      ],
    },
    fashion: {
      tag: "PREMIUM APPAREL & LUXURY",
      cam: "CAM-05 · FITTING ROOM CORRIDOR",
      title: "Fashion, Lifestyle & Designer Apparel",
      desc: "High-value apparel faces fitting-room concealment and magnetic tag removal. DarshaAI spots bulk rack sweeps, abnormal fitting room dwell, and bag stashing before exit.",
      loss: "Fitting Room Stashing & De-Tagging",
      dispatch: "Instant Floor Alert",
      accuracy: "99.1% Verified",
      pills: [
        "Tag Tampering Alert",
        "Fitting Room Dwell",
        "Bulk Rack Clearing",
        "Bag Occlusion Watch",
      ],
    },
    pharmacy: {
      tag: "HEALTHCARE & DISPENSARIES",
      cam: "CAM-03 · HIGH-VALUE OTC RACK",
      title: "Pharmacies, Health & Cosmetics Stores",
      desc: "Compact cosmetic units and OTC products are frequent targets of bulk sweeps. DarshaAI guards cosmetics racks and enforces zero-trust boundaries around medicine vaults.",
      loss: "Shelf Sweeping & Vault Trespass",
      dispatch: "< 2.5s Real-Time Trigger",
      accuracy: "99.4% Verified",
      pills: [
        "Shelf Sweep Watch",
        "Vault Geofence Alarm",
        "Cosmetics Anti-Tuck",
        "Night Loiter Alert",
      ],
    },
    luxury: {
      tag: "HIGH-VALUE VITRINES",
      cam: "CAM-01 · SHOWCASE COUNTER 2",
      title: "Jewellery, Watches & High-Value Vitrines",
      desc: "High unit prices require second-by-second vigilance. DarshaAI tracks reach-overs, tray exchange deception tricks, and unusual distraction tactics near open vitrines.",
      loss: "Tray Distraction & Reach-Over",
      dispatch: "Silent Control Desk Alert",
      accuracy: "99.8% Verified",
      pills: [
        "Reach-Over Detection",
        "Tray Item Audit",
        "Loitering Threshold",
        "Glass Tap Detection",
      ],
    },
    warehouse: {
      tag: "SUPPLY CHAIN & LOGISTICS",
      cam: "CAM-08 · LOADING BAY DOCK 03",
      title: "Warehouses, Depots & Fulfillment Centers",
      desc: "Large facility footprints make physical patrols ineffective. DarshaAI automates loading dock access verification, tracks perimeter boundaries, and alerts on safety violations.",
      loss: "Dock Trespass & Cargo Diversion",
      dispatch: "Instant Security Dispatch",
      accuracy: "99.6% Verified",
      pills: [
        "Loading Bay Perimeter",
        "Forklift Zone Hazard",
        "Night Loiter Alarm",
        "Pallet Staging Breach",
      ],
    },
    dining: {
      tag: "HOSPITALITY & DINING",
      cam: "CAM-04 · MAIN DINING HALL",
      title: "Restaurants, Cafés & Quick-Service Dining",
      desc: "Bustling dining rooms risk unbilled walkouts and slow table turnover. DarshaAI tracks guest exit trajectories, alerts on unbilled departures, and audits hygiene compliance.",
      loss: "Unsettled Walkouts & Cash Gaps",
      dispatch: "Host Tablet & POS Alert",
      accuracy: "98.5% Verified",
      pills: [
        "Walkout Prevention",
        "Hygiene & Mask Audit",
        "Unattended Table Alert",
        "Kitchen Flow Map",
      ],
    },
  };

  const consoleEl = document.getElementById("indConsole");
  if (!consoleEl) return;

  const buttons = consoleEl.querySelectorAll(".rail-btn");
  const tagText = document.getElementById("indTagText");
  const camFeed = document.getElementById("indCamFeed");
  const title = document.getElementById("indTitle");
  const desc = document.getElementById("indDesc");
  const loss = document.getElementById("indLoss");
  const dispatch = document.getElementById("indDispatch");
  const accuracy = document.getElementById("indAccuracy");
  const pills = document.getElementById("indPills");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-ind");
      const data = DATA[key];
      if (!data) return;

      buttons.forEach((b) => {
        b.classList.remove("on");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("on");
      btn.setAttribute("aria-selected", "true");

      if (tagText) tagText.textContent = data.tag;
      if (camFeed) camFeed.innerHTML = `<i class="cctv-rec"></i> ${data.cam}`;
      if (title) title.textContent = data.title;
      if (desc) desc.textContent = data.desc;
      if (loss) loss.textContent = data.loss;
      if (dispatch) dispatch.textContent = data.dispatch;
      if (accuracy) accuracy.textContent = data.accuracy;

      if (pills) {
        pills.innerHTML = data.pills
          .map((p) => `<span>${p}</span>`)
          .join("");
      }
    });
  });
}

if (typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initIndustries);
  } else {
    initIndustries();
  }
}
