import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8797","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8797/"
SCREENS=["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
R={}; FLAGS=[]
def check(n,c,x=""):
    R[n]=("PASS" if c else "FAIL")+(" "+str(x)[:300] if x else "")
    if not c: FLAGS.append(n+" "+str(x)[:200])

PROBE=r"""()=>{
 const out={};
 out.ov=document.documentElement.scrollWidth-document.documentElement.clientWidth;
 const t=document.querySelector('#main').innerText;
 out.len=t.length; out.bad=["undefined","NaN","[object","Infinity","null"].filter(w=>t.includes(w));
 out.demoOutside=[...document.querySelectorAll('body *')].filter(e=>e.children.length===0&&/demo/i.test(e.textContent||'')&&!e.closest('header,.headbar,#headbar')).map(e=>e.textContent.trim().slice(0,60)).slice(0,5);
 out.brokenImgs=[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.getAttribute('src'));
 out.pendingImgs=[...document.images].filter(i=>!i.complete).length;
 const ids={};document.querySelectorAll('[id]').forEach(e=>ids[e.id]=(ids[e.id]||0)+1);
 out.dupIds=Object.entries(ids).filter(([k,v])=>v>1).map(([k])=>k);
 // elements sticking out of viewport horizontally (visible)
 out.outside=[];
 document.querySelectorAll('#main *').forEach(e=>{
   const r=e.getBoundingClientRect(); if(r.width===0||r.height===0)return;
   const cs=getComputedStyle(e); if(cs.visibility==='hidden'||cs.display==='none')return;
   if(r.right>innerWidth+2||r.left<-2){
     // ignore inside horizontally scrollable ancestor or overflow-hidden ancestor
     let p=e.parentElement,ok=false;
     while(p&&p!==document.body){const pcs=getComputedStyle(p);
       if(['auto','scroll','hidden','clip'].includes(pcs.overflowX)){ok=true;break} p=p.parentElement}
     if(!ok)out.outside.push(e.tagName+'.'+(e.className.baseVal!==undefined?'svg':String(e.className).split(' ')[0])+' r='+Math.round(r.right)+' l='+Math.round(r.left));
   }});
 out.outside=out.outside.slice(0,6);
 // tiny touch targets (interactive, visible)
 out.tiny=[];
 document.querySelectorAll('#main button,#main a,#main input,#main select,#main [role=button]').forEach(e=>{
   const r=e.getBoundingClientRect(); if(r.width===0||r.height===0)return;
   if(r.height<24||r.width<24)out.tiny.push((e.textContent||e.getAttribute('aria-label')||e.tagName).trim().slice(0,30)+' '+Math.round(r.width)+'x'+Math.round(r.height));});
 out.tiny=out.tiny.slice(0,8);
 // invisible / near-invisible text
 out.ghost=[];
 document.querySelectorAll('#main *').forEach(e=>{
   if(e.children.length)return; const tx=(e.textContent||'').trim(); if(tx.length<2)return;
   const cs=getComputedStyle(e); const r=e.getBoundingClientRect();
   if(r.width===0||r.height===0)return;
   let op=parseFloat(cs.opacity),p=e.parentElement;
   while(p&&p!==document.body){op*=parseFloat(getComputedStyle(p).opacity);p=p.parentElement}
   if(op<0.55)out.ghost.push(tx.slice(0,40)+' op='+op.toFixed(2));
   if(parseFloat(cs.fontSize)<10)out.ghost.push(tx.slice(0,40)+' fs='+cs.fontSize);
 });
 out.ghost=out.ghost.slice(0,8);
 // contrast on solid backgrounds
 function lum(c){const m=c.match(/[\d.]+/g).map(Number);const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};
   return 0.2126*f(m[0])+0.7152*f(m[1])+0.0722*f(m[2])}
 function alpha(c){const m=c.match(/[\d.]+/g).map(Number);return m.length>3?m[3]:1}
 out.lowContrast=[];
 document.querySelectorAll('#main *').forEach(e=>{
   if(e.children.length)return; const tx=(e.textContent||'').trim(); if(tx.length<2)return;
   const r=e.getBoundingClientRect(); if(r.width===0||r.height===0)return;
   const cs=getComputedStyle(e);
   let bg=null,p=e;
   while(p&&p!==document.documentElement){const b=getComputedStyle(p).backgroundColor;
     if(alpha(b)>=0.92){bg=b;break} if(alpha(b)>0.05){bg=null;break} p=p.parentElement}
   if(!bg)return;
   const L1=lum(cs.color),L2=lum(bg);
   const ratio=(Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);
   const big=parseFloat(cs.fontSize)>=24||(parseFloat(cs.fontSize)>=18.66&&parseInt(cs.fontWeight)>=700);
   if(ratio<(big?3:4.5))out.lowContrast.push(tx.slice(0,35)+' '+ratio.toFixed(2)+' '+cs.color+' on '+bg);
 });
 out.lowContrast=out.lowContrast.slice(0,8);
 out.animations=document.getAnimations().filter(a=>a.playState==='running').length;
 out.infinite=document.getAnimations().filter(a=>a.playState==='running'&&a.effect&&a.effect.getTiming&&a.effect.getTiming().iterations===Infinity).length;
 return out}"""

try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),
                       ("dark",{"width":390,"height":844},True),("darkdesk",{"width":1440,"height":900},True),
                       ("small320",{"width":320,"height":640},False),("tablet",{"width":1024,"height":768},False)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page(); errs=[]
    pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded"); pg.wait_for_timeout(500)
    pg.evaluate("localStorage.clear()"); pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(700)
    if dark: pg.evaluate("document.documentElement.dataset.theme='dark'"); pg.wait_for_timeout(250)
    for s in SCREENS:
        pg.evaluate(f"location.hash='#/{s}'"); pg.wait_for_timeout(600)
        o=pg.evaluate(PROBE)
        ok=o["ov"]==0 and o["len"]>150 and not o["bad"] and not o["brokenImgs"] and not o["dupIds"] and not o["outside"] and not o["ghost"] and not o["lowContrast"] and not o["demoOutside"]
        check(f"{name}:{s}",ok,json.dumps({k:v for k,v in o.items() if v not in (0,[],None) and k not in('len','animations','infinite','pendingImgs')}))
        if name in("mobile","desktop","dark"):
            pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r52-{name}-{s}.png")
    check(f"{name}:console",len(errs)==0,errs[:3])
    ctx.close()
  print(json.dumps(R,indent=1))
  print("FLAGS:",len(FLAGS))
  for f in FLAGS: print(" -",f)
finally:
 srv.terminate()
