/* ===== motion.js (merged round 10) ===== */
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
  let ind=$(".nav-indicator",nav),fresh=false;
  if(!ind){ind=document.createElement("span");ind.className="nav-indicator";ind.setAttribute("aria-hidden","true");
    /* renderNav recreates the nav each render: a fresh indicator must
       appear at the active button, not slide in from the top-left corner */
    ind.style.transition="none";nav.prepend(ind);fresh=true;}
  const btn=$(".nav-btn.active",nav);
  if(!btn||btn.classList.contains("nav-center")){ind.classList.remove("on");return;}
  const nr=nav.getBoundingClientRect(), br=btn.getBoundingClientRect();
  const x=br.left-nr.left-nav.clientLeft+nav.scrollLeft, y=br.top-nr.top-nav.clientTop+nav.scrollTop;
  ind.style.width=br.width+"px"; ind.style.height=br.height+"px";
  ind.style.transform=`translate(${x}px,${y}px)`;
  ind.classList.add("on");
  if(fresh)requestAnimationFrame(()=>requestAnimationFrame(()=>{ind.style.transition="";}));
}
function indicators(){indicator($("#rail"));indicator($("#tabbar"));}

/* ---- count-up (final text exact, aria-label preserved) ----
   r43: satu loop rAF bersama untuk semua angka (sebelumnya satu loop
   per elemen, semua menulis textContent tiap frame = layout berulang
   saat navigasi). Maks 8 elemen, durasi 600ms. */
const _countQueue=[];let _countRaf=0;
function _countTick(t){
  _countRaf=0;
  for(let i=_countQueue.length-1;i>=0;i--){
    const c=_countQueue[i];if(!c.el.isConnected){_countQueue.splice(i,1);continue}const p=Math.max(0,Math.min(1,(t-c.t0)/600)),e=1-Math.pow(1-p,3);
    c.el.textContent=c.fmt(c.target*e);
    if(p>=1){c.el.textContent=c.raw;_countQueue.splice(i,1);}
  }
  if(_countQueue.length)_countRaf=requestAnimationFrame(_countTick);
}
function countUp(el){
  if(el.dataset.counted) return; el.dataset.counted="1";
  const raw=el.textContent.trim();
  const m=raw.match(/^(RM\s?|)([\d,]+(?:\.\d+)?)(.*)$/);
  if(!m) return;
  const target=parseFloat(m[2].replace(/,/g,""));
  if(!isFinite(target)||target===0) return;
  el.setAttribute("aria-label",raw); el.classList.add("counting");
  if(reduce.matches||_countQueue.length>=8) return;
  const dec=(m[2].split(".")[1]||"").length;
  const fmt=v=>m[1]+v.toLocaleString("en-MY",{minimumFractionDigits:dec,maximumFractionDigits:dec})+m[3];
  _countQueue.push({el,raw,target,fmt,t0:performance.now()});
  if(!_countRaf)_countRaf=requestAnimationFrame(_countTick);
}

/* ---- stagger + reveal + count-up per render ---- */
const io=("IntersectionObserver" in window&&!reduce.matches)?new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("revealed");io.unobserve(e.target);}});
},{threshold:0,rootMargin:"0px 0px 12% 0px"}):null;

const offIO=("IntersectionObserver" in window)?new IntersectionObserver(es=>{
  es.forEach(e=>e.target.classList.toggle("offscreen",!e.isIntersecting));
},{rootMargin:"80px"}):null;
function enhance(root){
  if(!root) return;
  const groups=[".panel",".qrow",".grid2>*",".grid3>*",".notice",".poster",".cal-cell",".dl-row"];
  let i=0;
  /* r43: tanpa getBoundingClientRect per elemen (layout-thrash tiap
     render). 12 elemen pertama stagger masuk, sisanya reveal via
     IntersectionObserver yang memang tugasnya itu. */
  $$(groups.join(","),root).forEach(el=>{
    if(el.dataset.motion) return; el.dataset.motion="1";
    el.style.setProperty("--i",Math.min(i,6));
    if(reduce.matches){i++;return;}
    if(i<12) el.classList.add("motion-in");
    else if(io){el.classList.add("reveal");io.observe(el);}
    i++;
  });
  /* bars: inline width% (layout) -> scaleX (composite-only) */
  $$(".bar i,.signal-bar i,.dist-bar i,.alloc-bar i",root).forEach(el=>{
    if(el.dataset.sx) return; el.dataset.sx="1";
    const p=parseFloat(el.style.width); if(!isFinite(p)) return;
    el.style.width="100%";
    if(reduce.matches){el.style.transform=`scaleX(${p/100})`;return;}
    el.style.transform="scaleX(0)";
    requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.transform=`scaleX(${p/100})`;}));
  });
  /* pause infinite loops (orbit/parcel/kenburns) while offscreen */
  if(offIO)$$(".orbit-panel,.hero-wrap,.parcel3d-scene",root).forEach(el=>offIO.observe(el));
  $$(".big,.score",root).forEach(countUp);
  bindPointer(root);
}

/* ---- tilt + ripple (fine pointer only for tilt) ---- */
function bindPointer(root){
  $$(".panel,.poster",root).forEach(el=>{
    if(el.dataset.tilt) return; el.dataset.tilt="1";
    let tiltRaf=0,lastEv=null;
    el.addEventListener("pointermove",e=>{
      if(!fine.matches||reduce.matches) return;
      lastEv=e; if(tiltRaf) return;
      tiltRaf=requestAnimationFrame(()=>{tiltRaf=0;const e=lastEv;if(!e)return;
      const r=el.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      el.classList.add("tilting"); el.classList.remove("tilt-reset");
      el.style.transform=`perspective(900px) rotateX(${(-y*2.4).toFixed(2)}deg) rotateY(${(x*2.4).toFixed(2)}deg) translateY(-2px)`;
      });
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

/* ---- headbar: shrink, hide on scroll down, reveal on scroll up ----
   Junes 26 Dec 2026: the sticky headbar must not cover content while
   reading. Transform/opacity only (compositor), CSS transition so a
   direction change mid-flight retargets smoothly instead of restarting.
   It stays put near the top, while focus is inside it, or while the
   search/tour overlay is open. */
(function headbarAutoHide(){
  const h=$("#headbar"); if(!h) return;
  const style=document.createElement("style");
  style.textContent=
    "#headbar{transition:transform .32s cubic-bezier(.23,1,.32,1),opacity .22s ease-out,"+
    "visibility 0s linear 0s;will-change:transform}"+
    "#headbar.head-hidden{transform:translateY(calc(-100% - 28px));opacity:0;"+
    "pointer-events:none;visibility:hidden;transition:transform .32s cubic-bezier(.23,1,.32,1),"+
    "opacity .22s ease-out,visibility 0s linear .32s}"+
    "@media (prefers-reduced-motion: reduce){#headbar,#headbar.head-hidden{"+
    "transition:opacity .15s ease-out,visibility 0s linear 0s}"+
    "#headbar.head-hidden{transform:none;transition:opacity .15s ease-out,visibility 0s linear .15s}}";
  document.head.appendChild(style);

  let lastY=Math.max(0,scrollY), acc=0, ticking=false;
  const overlayOpen=()=>{const s=$("#searchOverlay"),t=$("#tourOverlay");
    return (s&&!s.hidden)||(t&&!t.hidden);};
  const pinned=()=>h.contains(document.activeElement)||overlayOpen();
  function show(){h.classList.remove("head-hidden");}
  function update(){
    ticking=false;
    const y=Math.max(0,scrollY), dy=y-lastY; lastY=y;
    if(y<80||pinned()){acc=0;show();return;}
    if((dy>0&&acc<0)||(dy<0&&acc>0)) acc=0; /* direction change resets */
    acc+=dy;
    if(acc>24&&y>140){h.classList.add("head-hidden");acc=0;}
    else if(acc<-12){show();acc=0;}
  }
  addEventListener("scroll",()=>{
    if(ticking) return; ticking=true; requestAnimationFrame(update);
  },{passive:true});
  h.addEventListener("focusin",show);
  /* programmatic jumps (nav switch, deep link) start with chrome visible */
  addEventListener("hashchange",()=>{acc=0;lastY=Math.max(0,scrollY);show();});
})();

/* ---- observe renders ---- */
function onRender(){
  const scr=$("#screen");
  enhance(scr); enhance($("#strip"));
  requestAnimationFrame(indicators);
}
const mo=new MutationObserver(ms=>{
  if(ms.some(m=>["screen","rail","tabbar","strip"].includes(m.target.id))) onRender();
});
["screen","rail","tabbar","strip"].forEach(id=>{const el=document.getElementById(id);if(el)mo.observe(el,{childList:true});});
addEventListener("resize",()=>requestAnimationFrame(indicators));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>indicators());
document.addEventListener("DOMContentLoaded",onRender);
onRender();
/* expose for audit */
window.__pawMotion={indicators,enhance,reduce:()=>reduce.matches};
})();

/* ===== inspire.js (merged round 10) ===== */
"use strict";
/* PawLoop inspiration layer JS — cursor lamp (inspora), panel edge-light
   vars (bencho), kinetic heading split (uxpilot), score ring value (60fps).
   Observes renders; never touches app state. */
(function(){
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const fine=matchMedia("(hover:hover) and (pointer:fine)");
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

/* uxpilot kinetic type: split screen headings into rising words.
   aria-label keeps the full text for screen readers. */
function kinetic(root){
  if(reduce.matches) return;
  $$("h1",root).forEach(h=>{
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

/* ===== leap.js (merged round 10) ===== */
"use strict";
/* PawLoop round 9 leap layer — living motion, observes app renders.
   Keyboard shortcuts, mobile swipe, scroll progress, hero parallax,
   magnetic primary buttons, live dispatch clock. Reduced-motion safe. */
(function(){
 const reduce=matchMedia("(prefers-reduced-motion: reduce)");
 const fine=matchMedia("(pointer: fine)");
 window.__pawLeap={reduce:()=>reduce.matches};
 /* scroll progress */
 const bar=document.createElement("div");bar.id="scrollProgress";bar.setAttribute("aria-hidden","true");
 document.body.appendChild(bar);
 let ticking=false;
 function onScroll(){
   if(ticking)return;ticking=true;
   requestAnimationFrame(()=>{
     const h=document.documentElement;
     const max=h.scrollHeight-h.clientHeight;
     /* perf: scaleX (composite) instead of width (layout); hero
        parallax lives in living.js only — one writer, no fight */
     bar.style.transform=`scaleX(${max>0?h.scrollTop/max:0})`;
     ticking=false;});
 }
 addEventListener("scroll",onScroll,{passive:true});onScroll();
 /* live dispatch clock in strip (re-added after each render) */
 function clock(){
   const strip=document.querySelector("#strip");if(!strip)return;
   let el=strip.querySelector(".dispatch-clock");
   if(!el){el=document.createElement("span");el.className="dispatch-clock";
     el.setAttribute("aria-hidden","true");strip.appendChild(el);}
   const d=new Date();
   el.textContent="DISPATCH "+String(d.getHours()).padStart(2,"0")+":"+
     String(d.getMinutes()).padStart(2,"0")+":"+String(d.getSeconds()).padStart(2,"0");
 }
 new MutationObserver(()=>clock()).observe(document.querySelector("#strip"),{childList:true});
 clock();setInterval(()=>{if(!document.hidden)clock();},1000);
 /* keyboard shortcuts 1..9,0 -> screens (not while typing) */
 const KEYS=["today","triage","foster","colony","care","donor","quest","passport","ledger","evidence"];
 addEventListener("keydown",e=>{
   if(e.metaKey||e.ctrlKey||e.altKey)return;
   const t=e.target;
   if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))return;
   const i=e.key==="0"?9:parseInt(e.key,10)-1;
   if(i>=0&&i<KEYS.length){
     const b=document.querySelector(`#rail [data-go="${KEYS[i]}"]`)||
             document.querySelector(`[data-go="${KEYS[i]}"]`);
     if(b)b.click();
   }
 });
 /* mobile swipe between tabs */
 const TABS=["today","triage","add","donor","more"];
 let sx=0,sy=0;
 addEventListener("touchstart",e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 addEventListener("touchend",e=>{
   if(innerWidth>=768||reduce.matches)return;
   const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
   if(Math.abs(dx)<70||Math.abs(dy)>50)return;
   const cur=document.querySelector("#tabbar .nav-btn.active");
   const id=cur&&cur.dataset.go;const i=TABS.indexOf(id);
   if(i<0)return;
   const next=TABS[dx<0?Math.min(i+1,TABS.length-1):Math.max(i-1,0)];
   if(next!==id){const b=document.querySelector(`#tabbar [data-go="${next}"]`);if(b)b.click();}
 },{passive:true});
 /* magnetic primary buttons (fine pointer) */
 if(fine.matches&&!reduce.matches){
   let magBtn=null,magRaf=0,magEv=null;
   document.addEventListener("pointermove",e=>{
     magEv=e; if(magRaf) return;
     magRaf=requestAnimationFrame(()=>{magRaf=0;const e=magEv;if(!e)return;
       const b=e.target.closest&&e.target.closest(".btn.primary");
       if(magBtn&&magBtn!==b)magBtn.style.transform="";
       magBtn=b; if(!b)return;
       const r=b.getBoundingClientRect();
       const dx=(e.clientX-r.left-r.width/2)*0.08,dy=(e.clientY-r.top-r.height/2)*0.18;
       b.style.transform=`translate(${dx}px,${dy}px)`;
     });
   },{passive:true});
 }
})();

/* ===== shaped 3D (Junes 26 Dec): textured object, not dots =====
   The old torus point-cloud canvas ("bintik-bintik yang disusun") is
   removed. The shaped, textured care-parcel cube lives in
   shaped3d.css/js and animates with CSS transform only (compositor),
   like the light award-site objects Junes pointed at — no canvas,
   no rAF loop, no per-frame main-thread work. Panel depth glare and
   hero layering below are kept. */
(function(){
"use strict";
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const fine=matchMedia("(hover:hover) and (pointer:fine)");

const style=document.createElement("style");
style.textContent=`
.panel{transform-style:preserve-3d}
.glare3d{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:3;
 background:radial-gradient(420px circle at var(--gx,50%) var(--gy,50%),rgba(255,255,255,.20),transparent 55%);
 opacity:0;transition:opacity .35s ease}
.panel:hover .glare3d{opacity:1}
.hero-wrap{transform-style:preserve-3d}
.hero-img{will-change:transform}
.hero-overlay{transform:translateZ(34px)}
.hero-tag{transform:translateZ(46px)}
@media(prefers-reduced-motion:reduce){.glare3d{display:none}.hero-overlay,.hero-tag{transform:none}}`;
document.head.appendChild(style);

/* depth glare following the pointer on panels (fine pointer only) */
if(fine.matches&&!reduce.matches){
  let glareRaf=0,glareEv=null,glarePanel=null,glareRect=null;
  document.addEventListener("pointermove",e=>{
    glareEv=e; if(glareRaf) return;
    glareRaf=requestAnimationFrame(()=>{glareRaf=0;const e=glareEv;if(!e)return;
      const p=e.target.closest&&e.target.closest(".panel");
      if(!p){glarePanel=null;return;}
      if(p!==glarePanel){glarePanel=p;glareRect=p.getBoundingClientRect();}
      let g=p.querySelector(":scope > .glare3d");
      if(!g){g=document.createElement("span");g.className="glare3d";g.setAttribute("aria-hidden","true");p.appendChild(g);}
      g.style.setProperty("--gx",((e.clientX-glareRect.left)/glareRect.width*100)+"%");
      g.style.setProperty("--gy",((e.clientY-glareRect.top)/glareRect.height*100)+"%");
    });
  },{passive:true});
  addEventListener("scroll",()=>{glarePanel=null;},{passive:true});
}
window.__paw3d={points:()=>0,canvas:()=>false,setQuality:()=>{}}; /* dot canvas removed; shaped object in shaped3d.js */
})();

/* ===== r43 smooth: tandai scroll + tab tersembunyi =====
   CSS memakai .is-scrolling untuk melepas backdrop-blur chrome selama
   scroll (blur di atas konten bergerak = repaint termahal di HP) dan
   .tab-hidden untuk mempause semua loop. Animasi/3D tidak dihapus. */
(function(){
  let scrollTimer=0;
  addEventListener("scroll",()=>{
    document.documentElement.classList.add("is-scrolling");
    clearTimeout(scrollTimer);
    scrollTimer=setTimeout(()=>document.documentElement.classList.remove("is-scrolling"),140);
  },{passive:true});
  document.addEventListener("visibilitychange",()=>{
    document.documentElement.classList.toggle("tab-hidden",document.hidden);
  });
})();

/* r43: decode foto saat idle (bukan saat navigasi/animasi masuk) */
(function(){
  const decode=()=>{
    ["miso","barkley","pipit","rocky","luna","kopi","siti","milo"].forEach(n=>{
      const i=new Image(); i.decoding="async"; i.src="img/thumb/"+n+".jpg";
      if(i.decode)i.decode().catch(()=>{});
    });
  };
  if("requestIdleCallback" in window)requestIdleCallback(decode,{timeout:3000});
  else setTimeout(decode,1200);
})();
