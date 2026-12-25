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
     bar.style.width=(max>0?(h.scrollTop/max)*100:0)+"%";
     if(!reduce.matches){
       const hero=document.querySelector(".col-subject .hero-img");
       if(hero){const r=hero.getBoundingClientRect();
         const off=Math.max(-14,Math.min(14,(r.top+r.height/2-innerHeight/2)*-0.03));
         hero.style.transform=`translateY(${off}px) scale(1.04)`;}
     }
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
 clock();setInterval(clock,1000);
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
