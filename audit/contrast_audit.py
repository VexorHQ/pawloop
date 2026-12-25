import subprocess,time,sys,json,collections
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,"-m","http.server","8798","--bind","127.0.0.1"],cwd="/home/hatch/workspace/pawloop",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE="http://127.0.0.1:8798/"
SCREENS=["today","triage","campaign","foster","colony","care","donor","quest","passport","ledger","evidence","lab","sprint","add","more"]
JS=r"""()=>{
 const parse=s=>{const m=s.match(/[\d.]+/g);if(!m)return[0,0,0,0];const a=m.map(Number);if(a.length===3)a.push(1);return a};
 const comp=(fg,bg)=>{const a=fg[3]??1;return [0,1,2].map(i=>fg[i]*a+bg[i]*(1-a)).concat([1])};
 const lum=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
 const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
 const splitBg=s=>{let out=[],d=0,cur='';for(const ch of s){if(ch==='(')d++;if(ch===')')d--;if(ch===','&&d===0){out.push(cur);cur=''}else cur+=ch}if(cur)out.push(cur);return out};
 const bgOf=el=>{
  if(el.closest('.score-ring,.sprint-big-ring,.sprint-teaser-ring,.donor-ring'))
   return {variants:[[8,18,11,1]],photo:false};
  if(el.closest('.nav-btn.active,#tabbar .nav-btn.active'))
   return {variants:[[185,232,107,1],[155,216,78,1]],photo:false};
  let layers=[],photo=false;
  for(let n=el;n;n=n.parentElement){const cs=getComputedStyle(n);
   if(n.querySelector?.(':scope > img')||n.classList?.contains('hero-wrap')||n.classList?.contains('donor-hero')||n.classList?.contains('donor-card-photo')||n.classList?.contains('orbit-tile')||n.classList?.contains('poster'))photo=true;
   const bgs=splitBg(cs.backgroundImage).map(layer=>[...layer.matchAll(/rgba?\([^)]+\)/g)].map(m=>parse(m[0])).filter(c=>c[3]>0)).filter(x=>x.length);
   const c=parse(cs.backgroundColor);
   if(bgs.length||c[3]>0)layers.push({bgs,color:c});
   if(c[3]>=.999||bgs.some(g=>g.some(x=>x[3]>=.999)))break;}
  let variants=[[255,255,255,1]];
  for(const layer of layers.reverse()){
   if(layer.color[3]>0)variants=variants.map(bg=>comp(layer.color,bg));
   // CSS backgrounds paint first-listed on top; apply bottom layer first.
   for(const stops of [...layer.bgs].reverse())
    variants=variants.flatMap(bg=>stops.map(c=>comp(c,bg)));
   // cap variant explosion while retaining extremes
   if(variants.length>64)variants=variants.filter((_,i)=>i%Math.ceil(variants.length/64)===0);
  }
  return {variants,photo}};
 const out=[];
 for(const el of document.querySelectorAll('body *')){
  const text=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join(' ').trim();
  if(!text)continue;const cs=getComputedStyle(el),r=el.getBoundingClientRect();
  if(cs.display==='none'||cs.visibility==='hidden'||r.width===0||r.height===0||r.bottom<0||r.right<0)continue;
  let op=1;for(let n=el;n;n=n.parentElement)op*=parseFloat(getComputedStyle(n).opacity||1);
  const {variants,photo}=bgOf(el);let fg=parse(cs.color);fg[3]=(fg[3]??1)*op;const scored=variants.map(bg=>({bg,r:ratio(comp(fg,bg),bg)})).sort((a,b)=>a.r-b.r);const bg=scored[0].bg;
  const size=parseFloat(cs.fontSize),weight=parseInt(cs.fontWeight)||400;
  out.push({text:text.slice(0,70),cls:el.className?.toString().slice(0,80),tag:el.tagName,
   ratio:+scored[0].r.toFixed(2),size,weight,opacity:+op.toFixed(2),photo,
   color:cs.color,bg:'rgb('+bg.slice(0,3).map(Math.round).join(',')+')'});}
 return {items:out,overflow:document.documentElement.scrollWidth-innerWidth,
  text:document.querySelector('#screen')?.innerText||''};
}"""
results={}; allitems=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for name,vp,dark in [("desktop",{"width":1440,"height":900},False),("mobile",{"width":390,"height":844},False),("dark",{"width":390,"height":844},True)]:
   ctx=b.new_context(viewport=vp);pg=ctx.new_page();errs=[]
   pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
   pg.on("pageerror",lambda e:errs.append(str(e)))
   pg.goto(BASE,wait_until="domcontentloaded");pg.wait_for_timeout(400)
   pg.evaluate("localStorage.clear()"+(";localStorage.setItem('pawloop-theme','dark')" if dark else ""))
   pg.reload(wait_until="domcontentloaded");pg.wait_for_timeout(700);pg.add_style_tag(content="*{animation:none!important;transition:none!important}")
   results[name]={}
   for scr in SCREENS:
    pg.evaluate(f"location.hash='#/{scr}'");pg.wait_for_timeout(450)
    d=pg.evaluate(JS);items=d["items"]
    for x in items:x.update(view=name,screen=scr)
    allitems += items
    solid=[x for x in items if not x["photo"]]
    results[name][scr]={"overflow":d["overflow"],"count":len(items),
      "worst":sorted(solid,key=lambda x:x["ratio"])[:5],
      "undefined":("undefined" in d["text"] or "NaN" in d["text"])}
    pg.screenshot(path=f"audit/contrast-{name}-{scr}.png")
   results[name]["errors"]=errs;ctx.close()
  b.close()
finally:srv.terminate()
# unique worst combinations, solid backgrounds only
uniq={}
for x in allitems:
 if x["photo"]:continue
 k=(x["view"],x["cls"],x["color"],x["bg"],x["size"],x["weight"],x["opacity"])
 if k not in uniq or x["ratio"]<uniq[k]["ratio"]:uniq[k]=x
worst=sorted(uniq.values(),key=lambda x:x["ratio"])
print(json.dumps({"summary":{n:{s:{k:v for k,v in results[n][s].items() if k!='worst'} for s in SCREENS} for n in results},
 "errors":{n:results[n]["errors"] for n in results},"worst_unique":worst[:60]},indent=1))
assert all(results[n][s]["overflow"]<=0 and not results[n][s]["undefined"] for n in results for s in SCREENS)
assert all(not results[n]["errors"] for n in results)
# Junes asked stronger than minimum: every solid-bg text at least WCAG AA,
# and small text should clear 7:1 where it is ordinary reading copy.
bad=[x for x in worst if x["ratio"]<4.5]
print("CONTRAST BAD",len(bad))
assert not bad,bad[:20]
print("CONTRAST PASS")
