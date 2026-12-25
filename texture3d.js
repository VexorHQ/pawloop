"use strict";
/* PawLoop texture 3D orbit — real photo textures moving in 3D space.
   Tiles are the shelter animals' representative demo photos (Pexels,
   img/CREDITS.md), never basic shapes. Decorative + labelled; the dispatch
   queue below stays the source of truth. Pauses on hover/focus and fully
   stops under prefers-reduced-motion (CSS). */
(function () {
  var ANIMALS = [
    ["miso", "Miso"], ["barkley", "Barkley"], ["pipit", "Pipit"], ["rocky", "Rocky"],
    ["luna", "Luna"], ["kopi", "Kopi"], ["siti", "Siti"], ["milo", "Milo"]
  ];
  function build() {
    var screen = document.getElementById("screen");
    if (!screen || screen.querySelector(".orbit-panel")) return;
    if (!screen.querySelector(".cols")) return; // Today/Triage-style screens only
    var panel = document.createElement("section");
    panel.className = "orbit-panel";
    panel.setAttribute("aria-label", "Dispatch orbit: the eight demo animals as textured photo tiles rotating in 3D. Decorative; use the queue below to act.");
    var tiles = ANIMALS.map(function (a, i) {
      return '<figure class="orbit-tile" style="--i:' + i + '"><img src="img/' + a[0] + '.jpg" alt="" loading="lazy"><figcaption>' + a[1] + "</figcaption></figure>";
    }).join("");
    panel.innerHTML =
      '<div class="orbit-head"><div><h2>Dispatch orbit</h2>' +
      "<p>Every animal in the queue, one textured ring — hover to pause, act from the queue below.</p></div>" +
      '<span class="orbit-live"><i aria-hidden="true"></i>LIVE QUEUE</span></div>' +
      '<div class="orbit-stage" aria-hidden="true"><div class="orbit-floor"></div>' +
      '<div class="orbit-ring">' + tiles + "</div>" +
      '<div class="orbit-core"><strong>8</strong><span>animals waiting</span></div></div>';
    screen.insertBefore(panel, screen.firstChild);
  }
  var screen = document.getElementById("screen");
  if (!screen) return;
  new MutationObserver(function () { build(); }).observe(screen, { childList: true });
  build();
})();
