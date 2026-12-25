import subprocess,time,sys,json,os
from playwright.sync_api import sync_playwright
ROOT="/home/hatch/workspace/pawloop-r57"
srv=subprocess.Popen([sys.executable,"-m","http.server","8817","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8817/"
SCREENS=["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]

CONTRAST_JS=r"""()=>{
 const parse=c=>{const m=c.match(/rgba?\(([^)]+)\)/);if(!m)return null;const p=m[1].split(',').map(Number);return[[p[0],p[1],p[2]],p.length>3?p[3]:1]};
 const lum=c=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
 const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
 function composite(layers){let acc=[255,255,255],aAcc=0;
   for(const [c,a] of layers){if(a<=0)continue;
     if(aAcc===0){acc=c.slice();aAcc=a;}
     else{const na=aAcc+(1-aAcc)*a;acc=acc.map((v,i)=>(v*aAcc+c[i]*(1-aAcc)*a)/na);aAcc=na;}
     if(aAcc>=0.999)break;}
   return acc;}
 function bgOf(el){const layers=[];let node=el,overImage=false;
   const bodyBg=parse(getComputedStyle(document.body).backgroundColor)||[[255,255,255],1];
   while(node&&node!==document.documentElement){const cs=getComputedStyle(node);
     if(cs.backgroundImage&&cs.backgroundImage!=='none'){
       if(/url\(/.test(cs.backgroundImage))overImage=true;
       let stops=[...cs.backgroundImage.matchAll(/rgba?\([^)]+\)/g)].map(m=>parse(m[0])).filter(Boolean);
       if(stops.some(x=>x[1]>=0.99))stops=stops.filter(x=>x[1]>=0.5);
       if(stops.length){const own=parse(cs.backgroundColor);
         return{cands:stops.map(st=>composite([...layers,st,...(own&&own[1]>0?[own]:[]),bodyBg])),overImage};}}
     const bc=parse(cs.backgroundColor);
     if(bc&&bc[1]>0)layers.push(bc);
     if(layers.reduce((s,l)=>s+(1-s)*l[1],0)>=0.999)break;
     node=node.parentElement;}
   return{cands:[composite([...layers,bodyBg])],overImage};}
 const out=[];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while(n=walker.nextNode()){const t=n.textContent.trim();if(!t)continue;
   const el=n.parentElement;if(!el)continue;
   if(el.closest('.sr')||el.closest('script,style,svg'))continue;
   const onPhoto=!!el.closest('.hero-overlay,.donor-hero-text,.orbit-tile,.parcel-face,.care-urgency,.sprint-day,.donor-rank,.donor-score,.nav-btn.active,.score-ring,.sprint-big-ring,.sprint-teaser-ring,.hero-tag,.care-photo-tag,.sprint-photo-tag');
   const cs=getComputedStyle(el);
   if(cs.display==='none'||cs.visibility==='hidden')continue;
   const r=el.getBoundingClientRect();if(r.width===0||r.height===0)continue;
   let op=1,node=el;
   while(node&&node!==document.documentElement){op*=parseFloat(getComputedStyle(node).opacity);node=node.parentElement;}
   const col=parse(cs.color);if(!col)continue;
   const{cands,overImage}=bgOf(el);const a=col[1]*op;
   let worst=99,bg=cands[0];
   for(const c of cands){const e=col[0].map((v,i)=>v*a+c[i]*(1-a));const rr=ratio(e,c);
     if(rr<worst){worst=rr;bg=c;}}
   const fs=parseFloat(cs.fontSize),fw=parseInt(cs.fontWeight)||400;
   const large=fs>=24||(fs>=18.66&&fw>=700);
   out.push({text:t.slice(0,60),cls:(el.className.baseVal!==undefined?'':el.className).toString().slice(0,60),
     color:cs.color,bg:'rgb('+bg.map(Math.round).join(',')+')',ratio:+worst.toFixed(2),
     need:large?3:4.5,op:+op.toFixed(2),fs,fw,onPhoto,overImage});}
 return out;}"""

LAYOUT_JS=r"""()=>{
 const vw=document.documentElement.clientWidth;
 const vis=el=>{const cs=getComputedStyle(el);const r=el.getBoundingClientRect();
   return cs.display!=='none'&&cs.visibility!=='hidden'&&r.width>0&&r.height>0;};
 const inScrollX=el=>{let n=el.parentElement;while(n){const cs=getComputedStyle(n);
   if(/(auto|scroll)/.test(cs.overflowX)&&n.scrollWidth>n.clientWidth+2)return true;n=n.parentElement;}return false;};
 const clipped=el=>{let n=el.parentElement;while(n){const cs=getComputedStyle(n);
   if(/(hidden|clip)/.test(cs.overflowX))return true;n=n.parentElement;}return false;};
 const out={overflow:document.documentElement.scrollWidth-vw,outside:[],truncated:[],tiny:[],smallTargets:[],brokenImgs:[],dupIds:[],noLabel:[],hScroll:[]};
 const ids={};
 document.querySelectorAll('[id]').forEach(e=>{ids[e.id]=(ids[e.id]||0)+1});
 out.dupIds=Object.keys(ids).filter(k=>ids[k]>1);
 document.querySelectorAll('body *').forEach(el=>{
   if(!vis(el))return;
   const r=el.getBoundingClientRect();const cs=getComputedStyle(el);
   const cls=(el.className.baseVal!==undefined?'':el.className).toString().slice(0,50);
   if((r.right>vw+2||r.left<-2)&&!inScrollX(el)&&!clipped(el)&&el.children.length<3)
     out.outside.push({tag:el.tagName,cls,text:(el.textContent||'').trim().slice(0,40),left:Math.round(r.left),right:Math.round(r.right),vw});
   if(el.children.length===0&&(el.textContent||'').trim()){
     if(el.scrollWidth>el.clientWidth+2&&/(hidden|clip)/.test(cs.overflowX))
       out.truncated.push({cls,text:el.textContent.trim().slice(0,50),sw:el.scrollWidth,cw:el.clientWidth});
     const fs=parseFloat(cs.fontSize);
     if(fs<11)out.tiny.push({cls,text:el.textContent.trim().slice(0,40),fs});
   }
   if(el.matches('button,a,[role=button],input,select,textarea')&&(r.width<36||r.height<36))
     out.smallTargets.push({tag:el.tagName,cls,text:(el.textContent||el.getAttribute('aria-label')||'').trim().slice(0,30),w:Math.round(r.width),h:Math.round(r.height)});
   if(el.matches('button')&&!(el.textContent||'').trim()&&!el.getAttribute('aria-label')&&!el.title)
     out.noLabel.push({cls});
   if(el.scrollWidth>el.clientWidth+8&&/(auto|scroll)/.test(cs.overflowX))
     out.hScroll.push({cls,sw:el.scrollWidth,cw:el.clientWidth});
 });
 document.querySelectorAll('img').forEach(im=>{
   if(im.complete&&im.naturalWidth===0)out.brokenImgs.push(im.getAttribute('src'));
   else if(!im.complete)out.brokenImgs.push('pending:'+im.getAttribute('src'));
 });
 // overlap antar elemen teks daun (bukan ancestor-descendant)
 const leaves=[...document.querySelectorAll('body *')].filter(el=>vis(el)&&el.children.length===0&&(el.textContent||'').trim().length>1);
 out.overlaps=[];
 for(let i=0;i<leaves.length;i++){const a=leaves[i],ra=a.getBoundingClientRect();
   for(let j=i+1;j<leaves.length;j++){const b=leaves[j],rb=b.getBoundingClientRect();
     const ox=Math.min(ra.right,rb.right)-Math.max(ra.left,rb.left);
     const oy=Math.min(ra.bottom,rb.bottom)-Math.max(ra.top,rb.top);
     if(ox>6&&oy>6&&ox*oy>0.35*Math.min(ra.width*ra.height,rb.width*rb.height))
       out.overlaps.push({a:a.textContent.trim().slice(0,35),b:b.textContent.trim().slice(0,35),
         aCls:(a.className||'').toString().slice(0,40),bCls:(b.className||'').toString().slice(0,40),
         ox:Math.round(ox),oy:Math.round(oy)});}}
 out.bodyText=document.body.innerText;
 return out;}"""

results={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark,full in [("mobile",{"width":390,"height":844},False,True),
                       ("dark",{"width":390,"height":844},True,True),
                       ("desktop",{"width":1440,"height":900},False,False),
                       ("darkdesk",{"width":1440,"height":900},True,False),
                       ("small320",{"width":320,"height":700},False,True),
                       ("tablet",{"width":768,"height":1024},False,True)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page();errors=[]
    pg.on("console",lambda m:errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e:errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded");pg.wait_for_timeout(400)
    pg.evaluate("localStorage.clear()"+(";localStorage.setItem('pawloop-theme','dark')" if dark else ""))
    pg.reload(wait_until="domcontentloaded");pg.wait_for_timeout(700)
    results[name]={}
    for s in SCREENS:
        pg.evaluate(f"location.hash='#/{s}'");pg.wait_for_timeout(420)
        pg.evaluate("window.scrollTo(0,0)");pg.wait_for_timeout(150)
        # paksa lazy img termuat untuk cek broken
        pg.evaluate("document.querySelectorAll('img').forEach(i=>{i.loading='eager'})")
        pg.wait_for_timeout(350)
        rows=pg.evaluate(CONTRAST_JS)
        lay=pg.evaluate(LAYOUT_JS)
        solid=[r for r in rows if not r["onPhoto"]]
        flags=[r for r in solid if r["ratio"]<r["need"] or r["op"]<0.99]
        weak=sorted(solid,key=lambda r:r["ratio"])[:5]
        body=lay.pop("bodyText")
        results[name][s]={"contrastFlags":flags,"weak":weak,"layout":lay,
          "badText":[w for w in ["undefined","NaN","[object"] if w in body],
          "demoOutsideHeadbar":body.count("DEMO")+body.count("Demo"),
          "textLen":len(body)}
        pg.screenshot(path=f"{ROOT}/audit/r57-{name}-{s}.png",full_page=full)
    results[name]["_errors"]=errors
    json.dump(results,open(f"{ROOT}/audit/r57-visual.json","w"),indent=1)
    ctx.close()
  b.close()
finally:
 srv.terminate()
json.dump(results,open(f"{ROOT}/audit/r57-visual.json","w"),indent=1)
for name in results:
  print("==",name,"errors",results[name]["_errors"][:3])
  for s in SCREENS:
    r=results[name][s];lay=r["layout"]
    probs=[]
    if r["contrastFlags"]:probs.append(f"contrast{len(r['contrastFlags'])}:{[(f['text'][:25],f['ratio']) for f in r['contrastFlags'][:4]]}")
    if lay["overflow"]>0:probs.append(f"overflow{lay['overflow']}")
    if lay["outside"]:probs.append(f"outside{len(lay['outside'])}:{lay['outside'][:3]}")
    if lay["truncated"]:probs.append(f"trunc{len(lay['truncated'])}:{lay['truncated'][:3]}")
    if lay["brokenImgs"]:probs.append(f"imgs{lay['brokenImgs'][:4]}")
    if lay["overlaps"]:probs.append(f"overlap{len(lay['overlaps'])}:{lay['overlaps'][:3]}")
    if lay["tiny"]:probs.append(f"tiny{len(lay['tiny'])}:{lay['tiny'][:3]}")
    if lay["smallTargets"]:probs.append(f"smallT{len(lay['smallTargets'])}:{lay['smallTargets'][:3]}")
    if lay["dupIds"]:probs.append(f"dupIds{lay['dupIds']}")
    if lay["noLabel"]:probs.append(f"noLabel{len(lay['noLabel'])}")
    if r["badText"]:probs.append(f"bad{r['badText']}")
    print(s,"OK" if not probs else " | ".join(probs),"weak",[(w['text'][:20],w['ratio']) for w in r['weak'][:2]])
