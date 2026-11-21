import { $ } from "../lib/dom.js";

/* industry bars */
var IB = {
  Supermarkets: [
    ["Concealment in aisles", 72],
    ["Billing and self-checkout gaps", 51],
    ["Stock room access", 34],
  ],
  Pharmacies: [
    ["High-value shelf theft", 68],
    ["Counter disputes", 37],
    ["After-hours entry", 29],
  ],
  "Fashion and lifestyle": [
    ["Concealment near racks", 74],
    ["Tag removal", 46],
    ["Fitting-room approach", 31],
  ],
  "Restaurants and cafés": [
    ["Order-to-bill gaps", 58],
    ["Slow table service", 49],
    ["Hygiene lapses", 41],
  ],
  Warehouses: [
    ["After-hours entry", 63],
    ["Unverified loading", 52],
    ["Stock room access", 44],
  ],
  "Banks and hospitals": [
    ["Tailgating", 57],
    ["Restricted-zone entry", 48],
    ["Loitering near cash points", 39],
  ],
};
function bars(k) {
  $("ib").innerHTML =
    "<h3>Typical loss points (sample)</h3>" +
    IB[k]
      .map(function (x) {
        return (
          '<div class="br"><span>' +
          x[0] +
          "</span><b>" +
          x[1] +
          '%</b><div><i data-w="' +
          x[1] +
          '"></i></div></div>'
        );
      })
      .join("");
  setTimeout(function () {
    [].forEach.call($("ib").querySelectorAll("i"), function (i) {
      i.style.width = i.dataset.w + "%";
    });
  }, 40);
}

export { bars };
