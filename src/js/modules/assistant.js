import { $ } from "../lib/dom.js";

/* assistant chat */
var Q = {
  "Which store had the most alerts today?":
    "Bengaluru branch: 11 alerts, 6 near the cosmetics aisle between 4 and 6 pm. I suggest extra floor staff in that window. Clips are linked.",
  "Show intrusion attempts last night":
    "2 events. A person entered the Visakhapatnam loading bay at 1:42 am and left after 3 minutes. A 3:10 am event was an animal and is marked false alarm.",
  "Summarize this week’s incidents":
    "34 incidents across 4 stores, up 12% on last week. Most were suspected concealment (19), then billing gaps (8). Friday evening is the peak. The weekly report is ready to export.",
};
function add(c2, t) {
  var d = document.createElement("div");
  d.className = "m " + c2;
  d.textContent = t;
  $("msgs").appendChild(d);
  $("msgs").scrollTop = 1e9;
  return d;
}
function ask(q) {
  add("u", q);
  var d = add("a", "");
  d.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
  var t = Q[q],
    i = 0;
  setTimeout(function () {
    d.textContent = "";
    var iv = setInterval(function () {
      i += 3;
      d.textContent = t.slice(0, i);
      if (i >= t.length) {
        clearInterval(iv);
        var cl = document.createElement("div");
        cl.className = "clipc";
        cl.innerHTML =
          '<div class="cth"><div class="mv"><u></u></div></div><div><b>Evidence clip</b><span>Linked incident · 0:18</span></div>';
        d.appendChild(cl);
      }
      $("msgs").scrollTop = 1e9;
    }, 16);
  }, 900);
}
Object.keys(Q).forEach(function (q) {
  var b = document.createElement("button");
  b.textContent = q;
  b.onclick = function () {
    ask(q);
  };
  $("chips").appendChild(b);
});
