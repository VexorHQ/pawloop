/* PawLoop shaped 3D object — builds one textured care-parcel cube.
   Motion is pure CSS transform (compositor), so this file runs once:
   no canvas, no rAF loop, no per-frame work. Replaces the old torus
   point-cloud ("bintik-bintik yang disusun") Junes rejected. */
(function () {
  "use strict";
  if (document.querySelector(".parcel3d-scene")) return;
  var scene = document.createElement("div");
  scene.className = "parcel3d-scene";
  scene.setAttribute("aria-hidden", "true");
  scene.innerHTML =
    '<div class="parcel3d-float"><div class="parcel3d">' +
    '<div class="parcel-face photo parcel-front"><span class="parcel-tag">CARE KIT · DEMO</span></div>' +
    '<div class="parcel-face photo parcel-back"><span class="parcel-tag">FOSTER KIT</span></div>' +
    '<div class="parcel-face photo parcel-right"><span class="parcel-tag">VET CARE</span></div>' +
    '<div class="parcel-face photo parcel-left"><span class="parcel-tag">SHELTER</span></div>' +
    '<div class="parcel-face parcel-top">PAWLOOP</div>' +
    '<div class="parcel-face parcel-bottom"></div>' +
    '</div></div><div class="parcel-shadow"></div>';
  document.body.appendChild(scene);
  /* kubus tinggal di panel orbit, tidak menimpa konten */
  function dock(){var p=document.querySelector(".orbit-panel");
    if(p&&scene.parentNode!==p)p.appendChild(scene);}
  new MutationObserver(dock).observe(document.getElementById("screen"),{childList:true});
  dock();
  /* Pause compositor work while the tab is hidden (event-only, no loop). */
  document.addEventListener("visibilitychange", function () {
    scene.style.animationPlayState = document.hidden ? "paused" : "";
    var els = scene.querySelectorAll(".parcel3d,.parcel3d-float,.parcel-shadow");
    for (var i = 0; i < els.length; i++)
      els[i].style.animationPlayState = document.hidden ? "paused" : "";
  });
  window.__parcel3d = { faces: 6, canvas: false, rafLoop: false };
})();
