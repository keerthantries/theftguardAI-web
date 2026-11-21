import { $, createTabs as tabs } from "../lib/dom.js";
import { bars } from "./industry-bars.js";

var IND = {
  Supermarkets: [
    "Reduce repeat theft in busy aisles",
    "Spot risky gestures in exposed areas and step in before the shopper reaches the exit.",
    [
      "Aisle-level alerts",
      "Self-checkout and counter watch",
      "Peak-hour heatmaps",
    ],
  ],
  Pharmacies: [
    "Protect small, high-value items",
    "Targeted alerts around medicines and cosmetics, with privacy blur on.",
    [
      "Counter and shelf zones",
      "After-hours entry alerts",
      "Evidence clips",
    ],
  ],
  "Fashion and lifestyle": [
    "Guard items that are easy to hide",
    "Concealment near racks and fitting-room approaches.",
    ["Rack zones", "Tag-removal gestures", "Staff-assist prompts"],
  ],
  "Restaurants and cafés": [
    "Fix service gaps and leaks",
    "Table turnover, hygiene and order-to-bill matching.",
    ["Table status", "Service delays", "Hygiene checks"],
  ],
  Warehouses: [
    "Know who is where and what left",
    "Control bays and stock rooms day and night.",
    ["Zone rules", "Vehicle and person tracking", "Evidence packs"],
  ],
  "Banks and hospitals": [
    "Secure sensitive areas",
    "Monitor restricted zones, ATMs and entrances respectfully.",
    ["Restricted areas", "Tailgating alerts", "Audit-ready recordings"],
  ],
};
tabs($("itabs"), Object.keys(IND), function (k) {
  var v = IND[k];
  $("it").textContent = v[0];
  $("ix").textContent = v[1];
  $("il").innerHTML = v[2]
    .map(function (x) {
      return "<li>" + x + "</li>";
    })
    .join("");
  bars(k);
});
