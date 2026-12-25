import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8801","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8801/"
SCREENS=["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
JS=r"""()=>{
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
   const onPhoto=!!el.closest('.hero-overlay,.donor-hero-text,.orbit-tile,.parcel-face,.care-urgency,.sprint-day,.donor-rank,.donor-score,.nav-btn.active,.score-ring,.sprint-big-ring,.sprint-teaser-ring'); // latar sibling/pseudo (indikator lime, pusat ring gelap) dicek visual screenshot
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
   out.push({text:t.slice(0,50),cls:(el.className.baseVal!==undefined?'':el.className).toString().slice(0,50),
     color:cs.color,bg:'rgb('+bg.map(Math.round).join(',')+')',ratio:+worst.toFixed(2),
     need:large?3:4.5,op:+op.toFixed(2),fs,fw,onPhoto,overImage});}
 return out;}"""
results={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark,full in [("mobile",{"width":390,"height":844},False,True),
                       ("dark",{"width":390,"height":844},True,True),
                       ("desktop",{"width":1440,"height":900},False,False),
                       ("darkdesk",{"width":1440,"height":900},True,False)]:
    ctx=b.new_context(viewport=vp,color_scheme="dark" if dark else "light")
    pg=ctx.new_page();errors=[]
    pg.on("console",lambda m:errors.append(m.text) if m.type=="error" else None)
    pg.on("pageerror",lambda e:errors.append(str(e)))
    pg.goto(BASE,wait_until="domcontentloaded");pg.wait_for_timeout(400)
    pg.evaluate("localStorage.clear()"+(";localStorage.setItem('pawloop-theme','dark')" if dark else ""))
    pg.reload(wait_until="domcontentloaded");pg.wait_for_timeout(700)
    results[name]={}
    for s in SCREENS:
        pg.evaluate(f"location.hash='#/{s}'");pg.wait_for_timeout(650)
        pg.evaluate("window.scrollTo(0,0)");pg.wait_for_timeout(120)
        rows=pg.evaluate(JS)
        ov=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
        solid=[r for r in rows if not r["onPhoto"]]
        flags=[r for r in solid if r["ratio"]<r["need"] or r["op"]<0.99]
        weak=sorted(solid,key=lambda r:r["ratio"])[:6]
        results[name][s]={"flags":flags,"weak":weak,"overflow":ov,"n":len(rows)}
        pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r53-{name}-{s}.png",full_page=full)
    pg.evaluate("location.hash='#/today'");pg.wait_for_timeout(600)
    pg.keyboard.press("Control+k");pg.wait_for_timeout(500)
    rows=pg.evaluate(JS)
    results[name]["_search"]={"flags":[r for r in rows if not r["onPhoto"] and (r["ratio"]<r["need"] or r["op"]<0.99)],
                              "weak":sorted([r for r in rows if not r["onPhoto"]],key=lambda r:r["ratio"])[:6]}
    pg.screenshot(path=f"/home/hatch/workspace/pawloop/audit/r53-{name}-search.png")
    pg.keyboard.press("Escape");pg.wait_for_timeout(250)
    results[name]["_errors"]=errors
    ctx.close()
  b.close()
finally:
 srv.terminate()
for vp in results:
  print("==",vp,"errors",results[vp]["_errors"])
  for s in SCREENS+["_search"]:
    d=results[vp][s]
    print(s,"overflow",d.get("overflow","-"),"flags",len(d["flags"]),"weakest",[(w["ratio"],w["text"][:28],w["cls"][:28]) for w in d["weak"][:3]])
    for x in d["flags"]:print("  FLAG",json.dumps(x))
json.dump(results,open("/home/hatch/workspace/pawloop/audit/r53-text.json","w"),indent=1)
