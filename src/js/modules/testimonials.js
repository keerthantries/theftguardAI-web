import { $ } from "../lib/dom.js";

/* testimonials marquee */
var TQ = [
  [
    "We stopped guessing where stock was going. The clip arrives while the person is still in the aisle.",
    "Supermarket owner, Bengaluru (sample)",
    "SB",
  ],
  [
    "One screen showed which branch needed attention first. It changed our weekly review.",
    "Operations head, pharmacy chain, Hyderabad (sample)",
    "OH",
  ],
  [
    "The billing alerts paid for themselves in month one. Staff know the counter is covered.",
    "Owner, lifestyle store, Pune (sample)",
    "LP",
  ],
  [
    "Setup used our existing cameras. No downtime, and the team trusted it quickly.",
    "Franchise owner, Vijayawada (sample)",
    "FV",
  ],
  [
    "Table and service-time alerts fixed our slow evenings. The kitchen checks are a bonus.",
    "Café owner, Chennai (sample)",
    "CC",
  ],
  [
    "Asking the assistant what happened last night beats any report we had.",
    "Security manager, warehouse, Visakhapatnam (sample)",
    "SM",
  ],
];
function tc(a) {
  return a
    .map(function (t) {
      return (
        '<figure><div class="av">' +
        t[2] +
        "</div><blockquote>" +
        t[0] +
        "</blockquote><figcaption>" +
        t[1] +
        "</figcaption></figure>"
      );
    })
    .join("");
}
$("tqm").innerHTML =
  '<div class="tr">' +
  tc(TQ.slice(0, 3)) +
  tc(TQ.slice(0, 3)) +
  '</div><div class="tr rev">' +
  tc(TQ.slice(3)) +
  tc(TQ.slice(3)) +
  "</div>";
