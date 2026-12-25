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
  const groups=[".panel",".qrow",".kv",".chip","tbody tr",".grid2>*",".grid3>*",".notice",".poster",".field",".cal-cell",".dl-row"];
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

/* ===== inspire.js (merged round 10) ===== */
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
/* perf: lamp moves via its own transform (composite only) and the
   loop sleeps once settled — no root CSS-var writes per frame */
let lampRaf=0;
function lampLoop(){
  lx+=(tx-lx)*.08; ly+=(ty-ly)*.08;
  const el=$("#lamp");
  if(el)el.style.transform=`translate(${(lx-260).toFixed(1)}px,${(ly-260).toFixed(1)}px)`;
  if(Math.abs(tx-lx)>.6||Math.abs(ty-ly)>.6)lampRaf=requestAnimationFrame(lampLoop);
  else lampRaf=0;
}
addEventListener("pointermove",()=>{
  if(fine.matches&&!reduce.matches&&!lampRaf&&!document.hidden)
    lampRaf=requestAnimationFrame(lampLoop);
},{passive:true});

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
 const TABS=["today","triage","donor","ledger","more"];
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
   document.addEventListener("pointermove",e=>{
     const b=e.target.closest&&e.target.closest(".btn.primary");
     document.querySelectorAll(".btn.primary").forEach(x=>{if(x!==b)x.style.transform=""});
     if(!b)return;
     const r=b.getBoundingClientRect();
     const dx=(e.clientX-r.left-r.width/2)*0.08,dy=(e.clientY-r.top-r.height/2)*0.18;
     b.style.transform=`translate(${dx}px,${dy}px)`;
   },{passive:true});
 }
})();

/* ===== scene3d (round 14): living 3D loop + depth glare =====
   Canvas 2D with real 3D projection (rotate X/Y/Z + perspective):
   a rotating torus "loop" of shelter-signal dots behind the app,
   mouse parallax, scroll spin, depth-sized points, FPS guard.
   No library, no WebGL context cost, pauses when tab hidden.
   prefers-reduced-motion: one static frame, no loop. */
(function(){
"use strict";
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const fine=matchMedia("(hover:hover) and (pointer:fine)");

const style=document.createElement("style");
style.textContent=`
#paw3d{position:fixed;inset:0;z-index:0;pointer-events:none;opacity:.6}
[data-theme="dark"] #paw3d{opacity:.75}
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

const cv=document.createElement("canvas");
cv.id="paw3d"; cv.setAttribute("aria-hidden","true");
document.body.prepend(cv);
const ctx=cv.getContext("2d");
let W=0,H=0,DPR=1,dprCap=innerWidth<720?1.25:1.5;
function resize(){
  DPR=Math.min(devicePixelRatio||1,dprCap);
  W=innerWidth; H=innerHeight;
  cv.width=W*DPR; cv.height=H*DPR;
  cv.style.width=W+"px"; cv.style.height=H+"px";
}
resize(); addEventListener("resize",resize,{passive:true});

/* torus point cloud: the PawLoop loop in 3D */
const mobile=innerWidth<720;
let NU=mobile?64:96, NV=mobile?14:20;
let pts=[];
function build(){
  pts=[];
  const R=1,r=.36;
  for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){
    const u=i/NU*Math.PI*2, v=j/NV*Math.PI*2;
    pts.push({x:(R+r*Math.cos(v))*Math.cos(u),y:(R+r*Math.cos(v))*Math.sin(u),z:r*Math.sin(v),u});
  }
}
build();

let mx=0,my=0,tx=0,ty=0,scrollSpin=0,lastScroll=scrollY;
if(fine.matches)addEventListener("pointermove",e=>{
  tx=(e.clientX/innerWidth-.5)*.9; ty=(e.clientY/innerHeight-.5)*.7;
},{passive:true});
addEventListener("scroll",()=>{
  scrollSpin+=(scrollY-lastScroll)*.00045; lastScroll=scrollY;
},{passive:true});

const COLS=["228,87,46","36,22,49","46,160,113","228,87,46"];
function frame(t){
  ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.clearRect(0,0,W,H);
  mx+=(tx-mx)*.045; my+=(ty-my)*.045;
  const ay=t*.00016+mx+scrollSpin, ax=.62+my+Math.sin(t*.00011)*.14, az=.18;
  const cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax),cz=Math.cos(az),sz=Math.sin(az);
  const cxp=W*(mobile?.5:.72), cyp=H*(mobile?.30:.42);
  const scale=Math.min(W,H)*(mobile?.34:.40);
  const dark=document.documentElement.dataset.theme==="dark";
  const proj=new Array(pts.length);
  for(let k=0;k<pts.length;k++){
    const p=pts[k];
    let x=p.x*cy+p.z*sy, z=-p.x*sy+p.z*cy, y=p.y;
    let y2=y*cx-z*sx, z2=y*sx+z*cx;
    let x2=x*cz-y2*sz, y3=x*sz+y2*cz;
    const persp=2.6/(2.6+z2);
    proj[k]={sx:cxp+x2*scale*persp,sy:cyp+y3*scale*persp,z:z2,persp,u:p.u};
  }
  /* ring wires along u */
  ctx.lineWidth=1;
  for(let j=0;j<NV;j+=4){
    ctx.beginPath();
    for(let i=0;i<=NU;i++){
      const q=proj[(i%NU)*NV+j];
      i?ctx.lineTo(q.sx,q.sy):ctx.moveTo(q.sx,q.sy);
    }
    ctx.strokeStyle=dark?"rgba(239,234,246,.10)":"rgba(36,22,49,.10)";
    ctx.stroke();
  }
  /* perf: no per-frame sort, no per-point path — batch arcs into
     4 colours x 4 depth-alpha buckets = 16 fills per frame total.
     Depth still reads via size+alpha; draw order among soft dots
     is invisible. */
  const buckets=new Map();
  for(const q of proj){
    const depth=(1.4-q.z)/2.8;               /* 0 far .. 1 near */
    const seg=Math.floor(q.u/(Math.PI*2)*COLS.length)%COLS.length;
    const col=dark&&seg===1?"196,181,232":COLS[seg];
    const aBand=Math.min(3,Math.floor(depth*4));
    const key=col+"|"+aBand;
    let b=buckets.get(key);
    if(!b){b={col,alpha:.18+aBand*.17,pts:[]};buckets.set(key,b);}
    b.pts.push(q.sx,q.sy,.7+depth*2.5);
  }
  for(const b of buckets.values()){
    ctx.beginPath();
    for(let i=0;i<b.pts.length;i+=3){
      const x=b.pts[i],y=b.pts[i+1],r=b.pts[i+2];
      ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,6.2832);
    }
    ctx.fillStyle=`rgba(${b.col},${b.alpha.toFixed(2)})`;
    ctx.fill();
  }
}

let raf=0,last=0,frameMs=33; /* ambient torus: 30fps cap, still fluid */
function loop(t){
  raf=requestAnimationFrame(loop);
  if(document.hidden)return;
  if(t-last<frameMs)return;
  last=t;
  frame(t);
}
function setQuality(tier){
  if(tier==="lite"){NU=mobile?40:56;NV=10;dprCap=1;frameMs=42;}
  else if(tier==="balanced"){NU=mobile?56:80;NV=mobile?12:16;dprCap=1.25;frameMs=33;}
  else{NU=mobile?64:96;NV=mobile?14:20;dprCap=mobile?1.25:1.5;frameMs=33;}
  build();resize();
  if(reduce.matches)frame(1200);
}
if(reduce.matches){ frame(1200); }
else raf=requestAnimationFrame(loop);
document.addEventListener("visibilitychange",()=>{last=0;});

/* depth glare following the pointer on panels (fine pointer only) */
if(fine.matches&&!reduce.matches){
  document.addEventListener("pointermove",e=>{
    const p=e.target.closest&&e.target.closest(".panel");
    if(!p)return;
    let g=p.querySelector(":scope > .glare3d");
    if(!g){g=document.createElement("span");g.className="glare3d";g.setAttribute("aria-hidden","true");p.appendChild(g);}
    const r=p.getBoundingClientRect();
    g.style.setProperty("--gx",((e.clientX-r.left)/r.width*100)+"%");
    g.style.setProperty("--gy",((e.clientY-r.top)/r.height*100)+"%");
  },{passive:true});
}
window.__paw3d={points:()=>pts.length,canvas:()=>!!document.getElementById("paw3d"),setQuality};
})();
