"use strict";
/* PawLoop texture 3D orbit — real photo textures moving in 3D space.
   Tiles are the shelter animals' representative photos (Pexels,
   img/CREDITS.md), never basic shapes. Decorative + labelled; the dispatch
   queue below stays the source of truth. Pauses on hover/focus and fully
   stops under prefers-reduced-motion (CSS). */
(function () {
  var ANIMALS = [
    ["miso", "Miso", "a1"], ["barkley", "Barkley", "a2"], ["pipit", "Pipit", "a3"], ["rocky", "Rocky", "a4"],
    ["luna", "Luna", "a5"], ["kopi", "Kopi", "a6"], ["siti", "Siti", "a7"], ["milo", "Milo", "a8"]
  ];
  function build() {
    var screen = document.getElementById("screen");
    if (!screen || screen.querySelector(".orbit-panel")) return;
    if (screen.dataset.screen !== "today") return; // orbit hanya di Today, tidak dobel di page lain
    var panel = document.createElement("section");
    panel.className = "orbit-panel";
    panel.setAttribute("aria-label", "Dispatch orbit: drag to spin the textured photo ring, tap a tile to open that animal.");
    var tiles = ANIMALS.map(function (a, i) {
      return '<button type="button" class="orbit-tile" data-orbit="' + a[2] + '" style="--i:' + i + '" aria-label="Open ' + a[1] + ' in the dispatch queue"><img src="img/thumb/' + a[0] + '.jpg" alt="" loading="eager" decoding="async" draggable="false"><span class="orbit-name">' + a[1] + "</span></button>";
    }).join("");
    panel.innerHTML =
      '<div class="orbit-head"><div><h2>Dispatch orbit</h2>' +
      "<p>Drag to spin the textured ring — tap a photo tile to open that animal.</p></div>" +
      '<span class="orbit-live"><i aria-hidden="true"></i>LIVE QUEUE</span></div>' +
      '<div class="orbit-stage" aria-hidden="true"><div class="orbit-floor"></div>' +
      '<div class="orbit-ring">' + tiles + "</div>" +
      '<div class="orbit-core"><strong>8</strong><span>animals waiting</span></div></div>';
    screen.appendChild(panel); /* orbit di bawah konten utama */
    /* Drag to spin (velocity + inertia), tap tile selects animal via queue. */
    var ring = panel.querySelector(".orbit-ring"), stage = panel.querySelector(".orbit-stage");
    var angle = 0, vel = 0, dragging = false, lastX = 0, moved = 0, raf = null;
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function apply(){ ring.style.animation = "none";
      ring.style.transform = "rotateX(-9deg) rotateY(" + angle + "deg)"; }
    function inertia(){ if (dragging || reduce) return;
      angle += vel; vel *= 0.94; apply();
      if (Math.abs(vel) > 0.02) raf = requestAnimationFrame(inertia);
      else { ring.style.animation = ""; ring.style.transform = ""; } }
    stage.addEventListener("pointerdown", function(e){ dragging = true; moved = 0;
      lastX = e.clientX; vel = 0; cancelAnimationFrame(raf);
      stage.setPointerCapture(e.pointerId); panel.classList.add("orbit-dragging"); });
    stage.addEventListener("pointermove", function(e){ if (!dragging) return;
      var dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
      angle += dx * 0.45; vel = dx * 0.45; apply(); });
    function endDrag(){ if (!dragging) return; dragging = false;
      panel.classList.remove("orbit-dragging"); inertia(); }
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
    panel.querySelectorAll("[data-orbit]").forEach(function(tile){
      tile.addEventListener("click", function(){ if (moved > 8) return;
        var row = document.querySelector('[data-sel="' + tile.dataset.orbit + '"]');
        if (row) { row.click(); row.scrollIntoView({block:"nearest",behavior:reduce?"auto":"smooth"}); }
      }); });
  }
  var screen = document.getElementById("screen");
  if (!screen) return;
  new MutationObserver(function () { build(); }).observe(screen, { childList: true });
  build();
})();
