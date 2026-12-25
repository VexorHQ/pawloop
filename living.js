/* ===== living.js — PawLoop living visual motion (26 Dec 2026)
   Ambient paw motes, cursor sparkle trail, screen-change cascade,
   hero parallax. Observes renders; never touches app state.
   All motion stops under prefers-reduced-motion / hidden tab. ===== */
"use strict";
(function(){
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const fine=matchMedia("(hover:hover) and (pointer:fine)");
if(reduce.matches) return;

/* ---- ambient paw motes ---- */
const layer=document.createElement("div");
layer.id="pawMotes"; layer.setAttribute("aria-hidden","true");
const N=innerWidth<640?10:18;
for(let i=0;i<N;i++){
  const m=document.createElement("i");
  const s=5+Math.random()*11;
  m.style.width=m.style.height=s.toFixed(1)+"px";
  m.style.left=(Math.random()*100).toFixed(2)+"vw";
  m.style.setProperty("--sway",((Math.random()*7-3.5)).toFixed(2)+"vw");
  m.style.animationDuration=(15+Math.random()*17).toFixed(1)+"s";
  m.style.animationDelay=(-Math.random()*26).toFixed(1)+"s";
  layer.appendChild(m);
}
document.body.prepend(layer);
document.addEventListener("visibilitychange",()=>{
  document.body.classList.toggle("paused-motion",document.hidden);
});

/* ---- cursor paw sparkle trail (fine pointer, throttled) ---- */
if(fine.matches){
  let last=0;
  addEventListener("pointermove",e=>{
    const now=performance.now();
    if(now-last<70||document.hidden) return;
    last=now;
    const s=document.createElement("span");
    s.className="paw-spark"; s.setAttribute("aria-hidden","true");
    const size=9+Math.random()*9;
    s.style.width=s.style.height=size.toFixed(0)+"px";
    s.style.left=e.clientX+"px"; s.style.top=e.clientY+"px";
    document.body.appendChild(s);
    setTimeout(()=>s.remove(),780);
  },{passive:true});
}

/* ---- screen-change cascade + hero parallax ---- */
const screen=document.getElementById("screen");
let raf=0;
function parallax(){
  raf=0;
  const hero=screen&&screen.querySelector(".hero-wrap");
  if(hero){
    const r=hero.getBoundingClientRect();
    const p=Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/innerHeight));
    hero.style.setProperty("--hero-shift",(p*-10).toFixed(1)+"px");
    const img=hero.querySelector(".hero-img");
    if(img) img.style.translate="0 "+(p*-8).toFixed(1)+"px";
  }
}
addEventListener("scroll",()=>{if(!raf) raf=requestAnimationFrame(parallax);},{passive:true});

if(screen&&"MutationObserver" in window){
  let first=true;
  new MutationObserver(()=>{
    if(first){first=false;}
    screen.classList.remove("living-enter");
    void screen.offsetWidth; /* restart cascade */
    screen.classList.add("living-enter");
    parallax();
  }).observe(screen,{childList:true});
}
parallax();
})();
