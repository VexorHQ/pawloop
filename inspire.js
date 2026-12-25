"use strict";
/* PawLoop inspiration layer JS — cursor lamp (inspora), panel edge-light
   vars (bencho), kinetic heading split (uxpilot), score ring value (60fps).
   Observes renders; never touches app state. */
(function(){
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const fine=matchMedia("(hover:hover) and (pointer:fine)");
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

/* ambient layers */
["halftone","bloom","lamp"].forEach(id=>{
  if(!document.getElementById(id)){
    const d=document.createElement("div"); d.id=id; d.setAttribute("aria-hidden","true");
    document.body.prepend(d);
  }
});

/* inspora lamp follows cursor, lerped for smoothness */
let tx=innerWidth/2, ty=innerHeight/3, lx=tx, ly=ty, lampOn=false;
addEventListener("pointermove",e=>{
  if(!fine.matches||reduce.matches) return;
  tx=e.clientX; ty=e.clientY;
  if(!lampOn){lampOn=true; $("#lamp").classList.add("on");}
  /* bencho edge-light vars on hovered panel */
  const p=e.target.closest&&e.target.closest(".panel");
  if(p){const r=p.getBoundingClientRect();
    p.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
    p.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");}
},{passive:true});
(function lampLoop(){
  lx+=(tx-lx)*.08; ly+=(ty-ly)*.08;
  document.documentElement.style.setProperty("--lamp-x",lx+"px");
  document.documentElement.style.setProperty("--lamp-y",ly+"px");
  requestAnimationFrame(lampLoop);
})();

/* uxpilot kinetic type: split screen headings into rising words.
   aria-label keeps the full text for screen readers. */
function kinetic(root){
  if(reduce.matches) return;
  $$("h1,h2",root).forEach(h=>{
    if(h.dataset.kin||h.children.length) return;
    const text=h.textContent.trim();
    if(!text||text.split(/\s+/).length>9) return;
    h.dataset.kin="1"; h.setAttribute("aria-label",text);
    h.innerHTML=text.split(/\s+/).map((w,i)=>
      `<span class="kin-word" style="--w:${i}" aria-hidden="true">${w}</span>`).join(" ");
  });
}
/* 60fps score ring: read "67/100" or "67" into --ring percent */
function rings(root){
  $$(".score",root).forEach(el=>{
    const m=(el.getAttribute("aria-label")||el.textContent).match(/(\d+(?:\.\d+)?)/);
    if(m) requestAnimationFrame(()=>el.style.setProperty("--ring",Math.min(100,parseFloat(m[1]))));
  });
}
function enhance(){const s=$("#screen"); if(s){kinetic(s); rings(s);}}
const mo=new MutationObserver(ms=>{
  if(ms.some(m=>m.target.id==="screen")) enhance();
});
const scr=document.getElementById("screen");
if(scr) mo.observe(scr,{childList:true});
document.addEventListener("DOMContentLoaded",enhance);
enhance();
window.__pawInspire={enhance};
})();
