"use strict";
/* PawLoop motion layer — stagger, reveal, count-up, tilt/ripple,
   sliding nav indicator, headbar shrink, icon stroke-draw.
   Observes app.js renders; never touches app state. */
(function(){
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const fine=matchMedia("(hover:hover) and (pointer:fine)");
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---- sliding nav indicator ---- */
function indicator(nav){
  if(!nav) return;
  let ind=$(".nav-indicator",nav);
  if(!ind){ind=document.createElement("span");ind.className="nav-indicator";ind.setAttribute("aria-hidden","true");nav.prepend(ind);}
  const btn=$(".nav-btn.active",nav);
  if(!btn){ind.classList.remove("on");return;}
  const nr=nav.getBoundingClientRect(), br=btn.getBoundingClientRect();
  const x=br.left-nr.left+nav.scrollLeft, y=br.top-nr.top+nav.scrollTop;
  ind.style.width=br.width+"px"; ind.style.height=br.height+"px";
  ind.style.transform=`translate(${x}px,${y}px)`;
  ind.classList.add("on");
}
function indicators(){indicator($("#rail"));indicator($("#tabbar"));}

/* ---- count-up (final text exact, aria-label preserved) ---- */
function countUp(el){
  if(el.dataset.counted) return; el.dataset.counted="1";
  const raw=el.textContent.trim();
  const m=raw.match(/^(RM\s?|)([\d,]+(?:\.\d+)?)(.*)$/);
  if(!m) return;
  const target=parseFloat(m[2].replace(/,/g,""));
  if(!isFinite(target)||target===0) return;
  el.setAttribute("aria-label",raw); el.classList.add("counting");
  if(reduce.matches) return;
  const dec=(m[2].split(".")[1]||"").length, t0=performance.now(), dur=750;
  const fmt=v=>m[1]+v.toLocaleString("en-MY",{minimumFractionDigits:dec,maximumFractionDigits:dec})+m[3];
  (function tick(t){
    const p=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-p,3);
    el.textContent=fmt(target*e);
    if(p<1) requestAnimationFrame(tick); else el.textContent=raw;
  })(t0);
}

/* ---- stagger + reveal + count-up per render ---- */
const io=("IntersectionObserver" in window&&!reduce.matches)?new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("revealed");io.unobserve(e.target);}});
},{threshold:.08,rootMargin:"0px 0px -4% 0px"}):null;

function enhance(root){
  if(!root) return;
  const groups=[".panel",".qrow",".kv",".chip","tbody tr",".grid2>*",".grid3>*",".notice",".poster",".field"];
  let i=0;
  $$(groups.join(","),root).forEach(el=>{
    if(el.dataset.motion) return; el.dataset.motion="1";
    el.style.setProperty("--i",Math.min(i++,10));
    const r=el.getBoundingClientRect();
    if(io&&r.top>innerHeight*.92){el.classList.add("reveal");io.observe(el);}
    else if(!reduce.matches) el.classList.add("motion-in");
  });
  $$(".big,.score",root).forEach(countUp);
  bindPointer(root);
}

/* ---- tilt + ripple (fine pointer only for tilt) ---- */
function bindPointer(root){
  $$(".panel,.poster",root).forEach(el=>{
    if(el.dataset.tilt) return; el.dataset.tilt="1";
    el.addEventListener("pointermove",e=>{
      if(!fine.matches||reduce.matches) return;
      const r=el.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      el.classList.add("tilting"); el.classList.remove("tilt-reset");
      el.style.transform=`perspective(900px) rotateX(${(-y*2.4).toFixed(2)}deg) rotateY(${(x*2.4).toFixed(2)}deg) translateY(-2px)`;
    });
    el.addEventListener("pointerleave",()=>{
      el.classList.remove("tilting"); el.classList.add("tilt-reset"); el.style.transform="";
    });
  });
}
document.addEventListener("pointerdown",e=>{
  const b=e.target.closest(".btn,.chip,.nav-btn");
  if(!b||reduce.matches) return;
  const r=b.getBoundingClientRect(), d=Math.max(r.width,r.height)*2.2;
  const s=document.createElement("span"); s.className="ripple";
  s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left}px;top:${e.clientY-r.top}px`;
  b.appendChild(s); setTimeout(()=>s.remove(),650);
  const svg=b.querySelector("svg");
  if(svg){svg.classList.remove("draw-now");void svg.getBoundingClientRect();svg.classList.add("draw-now");}
});
document.addEventListener("pointerover",e=>{
  const b=e.target.closest&&e.target.closest(".nav-btn,.icon-btn");
  if(!b||!fine.matches||reduce.matches) return;
  const svg=b.querySelector("svg");
  if(svg&&!svg.classList.contains("draw-now")){svg.classList.add("draw-now");setTimeout(()=>svg.classList.remove("draw-now"),550);}
});

/* ---- headbar shrink ---- */
let ticking=false;
addEventListener("scroll",()=>{
  if(ticking) return; ticking=true;
  requestAnimationFrame(()=>{ticking=false;
    const h=$("#headbar"); if(h) h.classList.toggle("shrunk",scrollY>48);
  });
},{passive:true});

/* ---- observe renders ---- */
function onRender(){
  const scr=$("#screen");
  if(scr&&!reduce.matches){scr.classList.remove("screen-enter");void scr.offsetWidth;scr.classList.add("screen-enter");}
  enhance(scr); enhance($("#strip"));
  requestAnimationFrame(indicators);
}
const mo=new MutationObserver(ms=>{
  if(ms.some(m=>["screen","rail","tabbar","strip"].includes(m.target.id))) onRender();
});
["screen","rail","tabbar","strip"].forEach(id=>{const el=document.getElementById(id);if(el)mo.observe(el,{childList:true});});
addEventListener("resize",()=>requestAnimationFrame(indicators));
document.addEventListener("DOMContentLoaded",onRender);
onRender();
/* expose for audit */
window.__pawMotion={indicators,enhance,reduce:()=>reduce.matches};
})();
