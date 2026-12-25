import subprocess,time,sys,json,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8801","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8801/"
SCREENS=["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
JS=r"""()=>{
 const vw=innerWidth, vh=innerHeight, out={overflowX:document.documentElement.scrollWidth-document.documentElement.clientWidth,
  beyond:[],trunc:[],tiny:[],brokenImg:[],distort:[],overlap:[],empty:[],clippedY:[],fixedCover:[]};
 const vis=el=>{const cs=getComputedStyle(el),r=el.getBoundingClientRect();
   return cs.display!=='none'&&cs.visibility!=='hidden'&&parseFloat(cs.opacity)>0.05&&r.width>0&&r.height>0};
 const name=el=>el.tagName.toLowerCase()+(el.className&&typeof el.className==='string'?'.'+el.className.trim().split(/\s+/).slice(0,3).join('.'):'')+' "'+(el.innerText||el.alt||'').trim().replace(/\s+/g,' ').slice(0,40)+'"';
 document.querySelectorAll('body *').forEach(el=>{
   if(!vis(el))return; const r=el.getBoundingClientRect(),cs=getComputedStyle(el);
   if(el.closest('.sr'))return;
   // beyond viewport horizontally (not inside a scrollable ancestor)
   if((r.right>vw+2||r.left<-2)&&r.width<vw*2){
     let sc=false,n=el.parentElement;
     while(n){const c=getComputedStyle(n);if(/(auto|scroll)/.test(c.overflowX)){sc=true;break}n=n.parentElement}
     if(!sc&&cs.position!=='fixed')out.beyond.push({el:name(el),l:Math.round(r.left),r:Math.round(r.right),vw});
   }
   if(el.scrollWidth>el.clientWidth+3&&cs.overflowX==='hidden'&&(el.innerText||'').trim())
     out.trunc.push({el:name(el),sw:el.scrollWidth,cw:el.clientWidth});
   if(el.scrollHeight>el.clientHeight+3&&cs.overflowY==='hidden'&&(el.innerText||'').trim()&&el.clientHeight>0)
     out.clippedY.push({el:name(el),sh:el.scrollHeight,ch:el.clientHeight});
   if(el.tagName==='IMG'){if(!el.complete||el.naturalWidth===0)out.brokenImg.push(name(el));
     else{const nat=el.naturalWidth/el.naturalHeight,disp=r.width/r.height;
       if(Math.abs(nat-disp)/nat>0.25&&cs.objectFit==='fill')out.distort.push({el:name(el),nat:+nat.toFixed(2),disp:+disp.toFixed(2)})}}
   if((el.tagName==='BUTTON'||el.tagName==='A'||el.getAttribute('role')==='button')&&r.height>0&&(r.height<36||r.width<36))
     out.tiny.push({el:name(el),w:Math.round(r.width),h:Math.round(r.height)});
 });
 // sibling text overlap: leaf-ish elements with direct text
 const leaves=[...document.querySelectorAll('#screen *')].slice(0,400).filter(el=>{
   if(!vis(el))return false;
   const t=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
   return t;});
 for(let i=0;i<leaves.length;i++)for(let j=i+1;j<leaves.length;j++){
   const a=leaves[i],b=leaves[j];
   if(a.contains(b)||b.contains(a))continue;
   const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
   const ox=Math.min(ra.right,rb.right)-Math.max(ra.left,rb.left);
   const oy=Math.min(ra.bottom,rb.bottom)-Math.max(ra.top,rb.top);
   if(ox>8&&oy>8){
     // ignore intentional overlays on photos / rings / badges
     if(a.closest('.hero,.donor-hero,.score-ring,.orbit,.parcel,.photo-wrap,.card-photo,.match-photo')||
        b.closest('.hero,.donor-hero,.score-ring,.orbit,.parcel,.photo-wrap,.card-photo,.match-photo'))continue;
     out.overlap.push({a:name(a),b:name(b),ox:Math.round(ox),oy:Math.round(oy)});
     if(out.overlap.length>25)break;
   }
   if(out.overlap.length>25)break;
 }
 // fixed elements covering center content
 document.querySelectorAll('body *').forEach(el=>{
   const cs=getComputedStyle(el); if(cs.position!=='fixed'||!vis(el))return;
   const r=el.getBoundingClientRect();
   if(r.width>vw*0.5&&r.height>vh*0.5&&!el.closest('.search-overlay,.tour,.toast'))out.fixedCover.push(name(el));
 });
 // dedupe
 for(const k of['beyond','trunc','tiny','clippedY','overlap']){
   const seen=new Set();out[k]=out[k].filter(x=>{const s=JSON.stringify(x);if(seen.has(s))return false;seen.add(s);return true}).slice(0,20);}
 return out;}"""
results={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),
                       ("mobile",{"width":390,"height":844},False),
                       ("dark",{"width":390,"height":844},True),
                       ("darkdesk",{"width":1440,"height":900},True),
                       ("small320",{"width":320,"height":640},False),
                       ("tablet",{"width":768,"height":1024},False)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light",device_scale_factor=1)
    pg=ctx.new_page(); errors=[]
    pg.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e: errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(400)
    pg.evaluate("localStorage.clear()"+(";localStorage.setItem('pawloop-theme','dark')" if dark else ""))
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(220)
    results[name]={}
    for s in SCREENS:
        pg.evaluate(f"location.hash='#/{s}'"); pg.wait_for_timeout(220)
        pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(80)
        res=pg.evaluate(JS)
        # bottom-of-page obscured check: scroll to bottom, is last content above dock?
        pg.evaluate("window.scrollTo(0,document.body.scrollHeight)"); pg.wait_for_timeout(220)
        res["bottom"]=pg.evaluate(r"""()=>{
          const dock=document.querySelector('.dock,.tabbar,nav.mobile-nav');
          const foot=document.querySelector('footer');
          let o={};
          if(foot){const r=foot.getBoundingClientRect();o.footerBottom=Math.round(r.bottom);o.vh=innerHeight}
          if(dock&&getComputedStyle(dock).display!=='none'){const r=dock.getBoundingClientRect();o.dockTop=Math.round(r.top)}
          return o}""")
        pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(60)
        results[name][s]=res
        if name in("mobile","desktop","dark"):
            pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r41-{name}-{s}.png")
    results[name]["_errors"]=errors
    ctx.close()
  b.close()
finally:
 srv.terminate()
json.dump(results,open("/home/hatch/workspace/pawloop/audit/r41-visual.json","w"),indent=1)
for vp in results:
  print("==",vp,"errors",results[vp]["_errors"][:3])
  for s in SCREENS:
    r=results[vp][s]
    parts=[]
    if r["overflowX"]:parts.append(f"ovX={r['overflowX']}")
    for k in["beyond","trunc","clippedY","tiny","brokenImg","distort","overlap","fixedCover"]:
        if r[k]:parts.append(f"{k}={len(r[k])}")
    bt=r.get("bottom",{})
    if bt.get("dockTop") is not None and bt.get("footerBottom") is not None and bt["footerBottom"]>bt["dockTop"]+2:
        parts.append(f"footerUnderDock({bt['footerBottom']}>{bt['dockTop']})")
    if parts:print(" ",s," ".join(parts))
