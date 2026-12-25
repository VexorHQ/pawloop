/* ===== perf.js — adaptive quality, offscreen pause, lazy media =====
   Keeps every animation and the 3D loop; scales only their cost.
   Quality tier from measured frame time on THIS device:
   high -> balanced -> lite (blur radius + canvas points/DPR shrink,
   effects stay). Recovers upward when frames are fast again. */
"use strict";
(function(){
const root=document.documentElement;
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
let tier=innerWidth<720?"balanced":"high";
function apply(){
  root.dataset.quality=tier;
  if(window.__paw3d&&window.__paw3d.setQuality)window.__paw3d.setQuality(tier);
}
apply();

/* ---- frame-time monitor: 2.5s windows, hysteresis both ways ---- */
if(!reduce.matches){
  let frames=0,slow=0,last=performance.now(),winStart=last,coolUntil=0;
  (function tick(t){
    requestAnimationFrame(tick);
    if(document.hidden){last=t;winStart=t;frames=0;slow=0;return;}
    const dt=t-last;last=t;
    if(dt>0&&dt<250){frames++;if(dt>26)slow++;}
    if(t-winStart>=2500&&frames>=8){
      const slowRatio=slow/frames;
      if(t>coolUntil){
        if(slowRatio>.45&&tier!=="lite"){
          tier=tier==="high"?"balanced":"lite";apply();coolUntil=t+6000;
        }else if(slowRatio<.08&&tier!=="high"){
          tier=tier==="lite"?"balanced":"high";apply();coolUntil=t+12000;
        }
      }
      frames=0;slow=0;winStart=t;
    }
  })(last);
}

/* ---- pause loops that are offscreen; resume on return ---- */
const io=("IntersectionObserver" in window)?new IntersectionObserver(es=>{
  es.forEach(e=>e.target.classList.toggle("offscreen",!e.isIntersecting));
},{rootMargin:"120px"}):null;
function watchOffscreen(scope){
  if(!io)return;
  scope.querySelectorAll(".panel,.poster,.orbit-stage,.sprint-deck").forEach(el=>{
    if(!el.dataset.perfWatch){el.dataset.perfWatch="1";io.observe(el);}
  });
}
/* ---- lazy images (hero stays eager) ---- */
function lazyImages(scope){
  scope.querySelectorAll("img:not([loading])").forEach(img=>{
    if(img.classList.contains("hero-img")){img.loading="eager";img.decoding="async";}
    else{img.loading="lazy";img.decoding="async";}
  });
}
const screen=document.getElementById("screen");
function enhance(){if(screen){watchOffscreen(screen);lazyImages(screen);}}
if(screen)new MutationObserver(enhance).observe(screen,{childList:true});
enhance();

/* ---- hidden tab: freeze CSS loops too (rAF already stops) ---- */
document.addEventListener("visibilitychange",()=>{
  document.body.classList.toggle("tab-hidden",document.hidden);
});
window.__pawPerf={tier:()=>tier,set:t=>{tier=t;apply();}};
})();
