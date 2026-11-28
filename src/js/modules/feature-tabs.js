import { $, createTabs as tabs } from "../lib/dom.js";
import { setFloorMode } from "./floor-map.js";

var CAP = {
  Retail: [
    [
      "Concealment Watch",
      "Pocketing, bag concealment and trolley tricks flagged as they happen.",
    ],
    ["Billing Guard", "Skipped scans and items pocketed at the counter."],
    [
      "Staff Activity Map",
      "Idle zones, misallocation and uncovered areas.",
    ],
    [
      "Queue and Flow Insights",
      "Live queue length, wait times and footfall.",
    ],
    [
      "Shelf and Shrink Tracker",
      "Empty shelves, stock movement and shrinkage hot spots.",
    ],
    [
      "Behaviour and Safety Alerts",
      "Loitering, fights and unattended children.",
    ],
  ],
  "Restaurants and cafés": [
    [
      "Table Status Tracker",
      "Occupied, waiting and uncleared tables at a glance.",
    ],
    ["Service Time Tracker", "Delays between order, kitchen and table."],
    ["Floor Heatmaps", "Where guests linger, queue or walk away."],
    ["Cash and Order Match", "Compare orders with billing to spot gaps."],
    [
      "Kitchen Hygiene Check",
      "Gloves, masks, handwashing and waste handling.",
    ],
    [
      "Guest and Staff Incident Alerts",
      "Conflicts and service breakdowns raised early.",
    ],
  ],
  "Coming next": [
    ["Warehouses", "Bay control, vehicle and person tracking."],
    ["Banks and ATMs", "Tailgating and loitering near cash points."],
    ["Hospitals", "Restricted-zone alerts for wards and pharmacies."],
    ["Jewellery", "High-value counter and display monitoring."],
    ["Education", "Campus gates and after-hours areas."],
    ["Industrial", "PPE and hazard-zone compliance."],
  ],
};
tabs($("ctabs"), Object.keys(CAP), function (k) {
  const mode = k === "Restaurants and cafés" ? 1 : 0;
  setFloorMode(mode);
  $("hml").textContent = mode
    ? "Live floor map: table status and guest flow. One table flagged as unattended."
    : "Live floor map: footfall heat, billing counter and an idle staff zone flagged.";
  $("cgrid").innerHTML = CAP[k]
    .map(function (x, i) {
      return (
        '<div class="card"><svg class="ic"><use href="#i' +
        ((mode ? 6 : 0) + i) +
        '"/></svg><h3>' +
        x[0] +
        "</h3><p>" +
        x[1] +
        "</p></div>"
      );
    })
    .join("");
});
