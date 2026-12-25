"use strict";
/* PawLoop OS — Shelter Dispatch. Fictional demo data. All money simulated (DEMO).
   Long-Wait Risk coefficients from train_model.py (SYNTHETIC data, labelled). */
const MODEL={"mu":[0.7300830347415551,0.29777777777777775,0.6163888888888889,0.7091666666666666,0.6876388888888889,0.4637306286436944,0.22972222222222222,0.5644444444444444],"sd":[0.7228660781371128,0.4572812841561594,0.48626497564929544,0.45414678855581,0.4323305482291285,0.28672846317134765,0.4206541606111916,0.4958295206825093],"weights":[0.4137528832169874,0.31601804914502823,-0.22236203051041983,-0.17139953358067897,-0.4158858819185446,-0.10431548324185823,0.32776263349889767,0.10816740798380364],"intercept":-1.486142939123083,"metrics_test":{"auc":0.706,"ap":0.416,"brier":0.149,"brier_baseline":0.166,"base_rate":0.211,"n_test":1200},"calibration":[{"bin":0,"n":226,"pred":0.076,"obs":0.075},{"bin":0.1,"n":476,"pred":0.149,"obs":0.158},{"bin":0.2,"n":246,"pred":0.24,"obs":0.203},{"bin":0.3,"n":138,"pred":0.343,"obs":0.377},{"bin":0.4,"n":61,"pred":0.447,"obs":0.459},{"bin":0.5,"n":34,"pred":0.542,"obs":0.588},{"bin":0.6,"n":15,"pred":0.629,"obs":0.4}],"slices":{"cat":{"n":638,"auc":0.706,"base_rate":0.213},"dog":{"n":562,"auc":0.703,"base_rate":0.206},"senior_age>6":{"n":74,"auc":0.704,"base_rate":0.365},"health_issue":{"n":258,"auc":0.697,"base_rate":0.295}},"model_version":"long-wait-v0-synthetic"};
const IMG=n=>`img/${n}.svg`;
const SEED=()=>({
 animals:[
  {id:"a1",name:"Miso",species:"cat",age:9,size:"small",sex:"female",sterilized:true,vaccinated:true,photos:1,desc:18,health:true,wait:96,status:"shelter",region:"Kuala Lumpur",need:"Foster kit — food, litter, senior check",target:180,raised:65,img:IMG("miso"),story:"Senior cat, gentle, overlooked because her profile has one blurry photo."},
  {id:"a2",name:"Barkley",species:"dog",age:4,size:"large",sex:"male",sterilized:false,vaccinated:true,photos:2,desc:30,health:false,wait:74,status:"shelter",region:"Petaling Jaya",need:"Sterilisation + foster kit",target:240,raised:90,img:IMG("barkley"),story:"Big friendly dog who needs a yard and a routine."},
  {id:"a3",name:"Pipit",species:"cat",age:0.4,size:"small",sex:"female",sterilized:false,vaccinated:false,photos:5,desc:80,health:false,wait:12,status:"foster",region:"Kuala Lumpur",need:"Vaccine course",target:90,raised:70,img:IMG("pipit"),story:"Kitten found near a market, now eating well in foster care."},
  {id:"a4",name:"Rocky",species:"dog",age:7,size:"large",sex:"male",sterilized:true,vaccinated:true,photos:1,desc:12,health:true,wait:121,status:"clinic",region:"Shah Alam",need:"Dental treatment, part 2 of 3",target:420,raised:180,img:IMG("rocky"),story:"Senior dog recovering well; dental bill is split into three milestones."},
  {id:"a5",name:"Luna",species:"cat",age:2,size:"small",sex:"female",sterilized:true,vaccinated:true,photos:6,desc:95,health:false,wait:20,status:"shelter",region:"Subang Jaya",need:"Adoption showcase boost",target:60,raised:45,img:IMG("luna"),story:"Confident young cat, ready for a home with a window seat."},
  {id:"a6",name:"Kopi",species:"dog",age:1.5,size:"medium",sex:"male",sterilized:false,vaccinated:false,photos:0,desc:8,health:false,wait:58,status:"colony",region:"Klang",need:"Neuter voucher + first vaccines",target:150,raised:20,img:IMG("kopi"),story:"Street dog fed by a colony caretaker; no profile photos yet."},
  {id:"a7",name:"Siti",species:"cat",age:5,size:"small",sex:"female",sterilized:false,vaccinated:true,photos:3,desc:40,health:true,wait:67,status:"colony",region:"Klang",need:"TNR voucher + recovery boarding",target:130,raised:55,img:IMG("siti"),story:"Colony mother; sterilising her prevents the next litter."},
  {id:"a8",name:"Milo",species:"dog",age:0.8,size:"medium",sex:"male",sterilized:false,vaccinated:true,photos:4,desc:60,health:false,wait:9,status:"foster",region:"Petaling Jaya",need:"Puppy food for 4 weeks",target:110,raised:95,img:IMG("milo"),story:"Puppy in foster care, learning stairs and people."}
 ],
 fosters:[
  {id:"f1",label:"Aina — apartment, cat-experienced",species:"cat",size:"small",exp:"experienced",weeks:8,other:true},
  {id:"f2",label:"Daniel — house with yard",species:"dog",size:"large",exp:"experienced",weeks:6,other:false},
  {id:"f3",label:"Mei — first-time foster",species:"cat",size:"small",exp:"new",weeks:4,other:false},
  {id:"f4",label:"Arun — house, senior-dog experience",species:"dog",size:"large",exp:"experienced",weeks:10,other:true}
 ],
 colonies:[
  {id:"c1",region:"Klang — riverside blocks (area blurred)",cats:34,dogs:6,unster:11,kittens:9,tnr:14},
  {id:"c2",region:"Shah Alam — market rows (area blurred)",cats:22,dogs:3,unster:6,kittens:4,tnr:19},
  {id:"c3",region:"Subang — industrial edge (area blurred)",cats:17,dogs:9,unster:8,kittens:6,tnr:5}
 ],
 care:[
  {id:"k1",animal:"a4",condition:"Dental disease, eating soft food",procedure:"Dental scale + 2 extractions",low:380,high:520,urgency:"high",stage:"treating"},
  {id:"k2",animal:"a1",condition:"Senior kidney monitoring",procedure:"Blood panel + fluids plan",low:120,high:190,urgency:"medium",stage:"intake"},
  {id:"k3",animal:"a7",condition:"Post-TNR recovery",procedure:"Boarding 3 nights + wound check",low:90,high:140,urgency:"medium",stage:"funding"}
 ],
 ledger:[
  {id:"l1",type:"donation_demo",label:"Miso foster kit — donor match",amount:40,evidence:"Milestone: kit packed",status:"confirmed"},
  {id:"l2",type:"sponsor_pool",label:"Community quest pool → TNR vouchers",amount:120,evidence:"Quest audit passed",status:"confirmed"},
  {id:"l3",type:"milestone_release_demo",label:"Rocky dental part 1",amount:140,evidence:"Awaiting receipt",status:"awaiting"},
  {id:"l4",type:"premium_allocation",label:"Pet Passport allocation → shelter pool",amount:18,evidence:"Passport #demo-104",status:"confirmed"},
  {id:"l5",type:"matching",label:"Matching pool — CareSplit Rocky",amount:60,evidence:"Awaiting receipt",status:"awaiting"}
 ],
 quests:[
  {id:"q1",action:"Share an adoption profile",reward:5,done:false},
  {id:"q2",action:"Watch a rescue story (2 min)",reward:3,done:false},
  {id:"q3",action:"Pass the pet-care quiz",reward:4,done:false},
  {id:"q4",action:"Invite a donor who gives",reward:10,done:false}
 ],
 pool:420, trust:82, overrides:{}, checkins:{a3:"Eating well, litter trained.",a8:"Slept through the night."},
 passport:{pet:"Comel",species:"cat",next:"Vaccine booster in 21 days",allocation:18}
});
let S; try{S=JSON.parse(localStorage.getItem("pawloop"))}catch(e){S=null}
if(!S||!Array.isArray(S.animals)||!S.animals.length||!Array.isArray(S.ledger)||!Array.isArray(S.quests)){S=SEED()}
S.fosters=S.fosters||SEED().fosters;S.colonies=S.colonies||SEED().colonies;S.care=S.care||SEED().care;
S.overrides=S.overrides||{};S.checkins=S.checkins||{};
S.pool=Math.max(0,+S.pool||0);
S.trust=Math.min(100,Math.max(0,Number.isFinite(+S.trust)?+S.trust:50));
S.passport=S.passport||SEED().passport;
let screen="today", selected="a1", role="Shelter", donor={species:"any",budget:50,freq:"once",type:"any"}, lastStamp="";
const save=()=>{try{localStorage.setItem("pawloop",JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rm=v=>`RM${Math.round(v)}`;
/* ---- Long-Wait Risk model (same coefficients as notebook/train script) ---- */
function features(a){return [Math.min(a.age,12)/3,a.size==="large"?1:0,a.sterilized?1:0,a.vaccinated?1:0,a.photos/4,a.desc/100,a.health?1:0,a.species==="cat"?1:0]}
function risk(a){const x=features(a);let z=MODEL.intercept;
 for(let j=0;j<8;j++)z+=MODEL.weights[j]*(x[j]-MODEL.mu[j])/MODEL.sd[j];
 return 1/(1+Math.exp(-z))}
function reasons(a){const r=[];
 if(a.age>=6)r.push("senior"); if(a.photos<=1)r.push("few photos"); if(a.desc<25)r.push("thin profile");
 if(a.health)r.push("health needs"); if(a.size==="large")r.push("large size"); if(!a.sterilized)r.push("not sterilised");
 if(a.wait>=60)r.push(a.wait+" days waiting"); if(!r.length)r.push("profile looks complete");
 return r.slice(0,3).join(", ")}
function priority(a){const base=Math.round(100*(0.62*risk(a)+0.23*Math.min(a.wait,120)/120+0.15*(1-a.raised/Math.max(a.target,1))));
 return S.overrides[a.id]!=null?S.overrides[a.id]:base}
const queue=()=>[...S.animals].sort((x,y)=>priority(y)-priority(x));
const label=p=>p>=70?["Urgent push","urgent"]:p>=50?["Push today","push"]:["Watch","watch"];
const fosterWeeks=a=>Math.max(2,Math.round(2+10*risk(a)));
const kitCost=a=>Math.round(40+22*fosterWeeks(a)+(a.health?45:0));
const leftOf=a=>Math.max(a.target-a.raised,0);
/* Nominal tombol tidak pernah melebihi sisa target: yang dilabeli = yang masuk ledger. */
const capped=(a,amt)=>Math.min(amt,leftOf(a));
const ask=a=>{const left=leftOf(a);if(left<=0)return 0;
 return Math.min(left,Math.max(10,Math.round(left/3/5)*5||10))};
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3200)}
function addLedger(type,labelText,amount,evidence,status){S.ledger.unshift({id:"l"+Date.now()+Math.random().toString(36).slice(2,6),type,label:labelText,amount,evidence:evidence||"Awaiting receipt",status:status||(evidence?"confirmed":"awaiting")});save()}
function fund(id,amount,what){const a=S.animals.find(x=>x.id===id);if(!a)return;
 const left=Math.max(a.target-a.raised,0);
 if(left<=0){toast(a.name+"'s campaign is already fully funded (demo).");return}
 const give=Math.min(amount,left);
 a.raised+=give;addLedger("donation_demo",`${a.name} — ${what}`,give);
 lastStamp=a.id;save();render();
 toast(`${rm(give)} demo funded for ${a.name} — ${what}. Ledger updated.`)}
/* ---- icons (stroke SVG, draw on active) ---- */
const ICONS={
 today:'<path d="M4 12a8 8 0 0 1 16 0"/><path d="M7.5 12a4.5 4.5 0 0 1 9 0"/><circle cx="12" cy="12" r="1.6"/>',
 triage:'<path d="M4 6h16M4 12h11M4 18h7"/><circle cx="19" cy="18" r="2"/>',
 foster:'<path d="M4 11 12 4l8 7"/><path d="M6 10v9h12v-9"/><path d="M12 17s-2.4-1.6-2.4-3.2c0-1 .8-1.8 1.7-1.8.4 0 .7.2.7.2s.3-.2.7-.2c.9 0 1.7.8 1.7 1.8C14.4 15.4 12 17 12 17Z"/>',
 colony:'<path d="M12 21s-6-5.4-6-10a6 6 0 0 1 12 0c0 4.6-6 10-6 10Z"/><circle cx="12" cy="11" r="2.4"/>',
 care:'<path d="M12 4v16M4 12h16"/><rect x="3" y="3" width="18" height="18" rx="4"/>',
 donor:'<path d="M12 20s-7-4.3-7-9.5C5 7.5 7 5.5 9.4 5.5c1.1 0 2 .5 2.6 1.3.6-.8 1.5-1.3 2.6-1.3C17 5.5 19 7.5 19 10.5 19 15.7 12 20 12 20Z"/>',
 quest:'<path d="M5 21V4"/><path d="M5 5h12l-2.5 3.5L17 12H5"/>',
 passport:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8.5 17c1-1.6 6-1.6 7 0"/>',
 ledger:'<path d="M5 4h13a1 1 0 0 1 1 1v15H6a1 1 0 0 1-1-1Z"/><path d="M5 17h14M9 8h6M9 11.5h4"/>',
 evidence:'<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>',
 campaign:'<path d="M4 10v4h3l7 4V6l-7 4Z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
 add:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/>',
 moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/>',
 more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'};
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||""}</svg>`;
const NAV=[["today","Today"],["triage","Triage"],["foster","Foster"],["colony","Colony"],["care","Care"],["donor","Donor"],["quest","Quest"],["passport","Passport"],["ledger","Ledger"],["evidence","Evidence"]];
function renderNav(){
 const groups=[[0,2],[2,5],[5,8],[8,10]];
 $("#rail").innerHTML=groups.map(([a,b])=>`<div class="grp">${NAV.slice(a,b).map(([id,t])=>
  `<button class="nav-btn ${screen===id?"active":""}" data-go="${id}" aria-current="${screen===id}">${icon(id)}<span>${t}</span></button>`).join("")}</div>`).join("")
  +`<div class="grp"><button class="nav-btn ${screen==="add"?"active":""}" data-go="add">${icon("add")}<span>Add</span></button></div>`;
 const tabs=[["today","Today"],["triage","Triage"],["donor","Donor"],["ledger","Ledger"],["more","More"]];
 $("#tabbar").innerHTML=tabs.map(([id,t])=>`<button class="nav-btn ${screen===id?"active":""}" data-go="${id}">${icon(id)}<span>${t}</span></button>`).join("");
 document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{screen=b.dataset.go;render();$("#screen").focus()});
}
function strip(){
 const q=queue(),urgent=q.filter(a=>priority(a)>=70).length;
 const awaiting=S.ledger.filter(l=>l.status==="awaiting").length;
 $("#strip").innerHTML=`<span class="dot" aria-hidden="true"></span><span>${urgent} animal${urgent===1?"":"s"} need${urgent===1?"s":""} a push today · ${rm(S.pool)} demo sponsor pool open · ${awaiting} milestones awaiting receipts</span><span class="stamp-demo">DEMO</span>`;
}
function qrow(a,i){const p=priority(a),[t,c]=label(p);return `<button class="qrow ${selected===a.id?"sel":""}" style="animation-delay:${i*40}ms" data-sel="${a.id}" aria-label="Queue ${i+1}: ${esc(a.name)}, priority ${p}, ${t}">
 <span class="qnum">${i+1}</span><img src="${a.img}" alt="${esc(a.name)}, ${a.status}" loading="lazy">
 <span class="qmeta"><strong>${esc(a.name)} · ${a.species}, ${a.age}y</strong><small>${esc(reasons(a))}</small><small>${esc(a.need)}</small></span>
 <span><span class="score flap">${p}</span><br><span class="tag ${c}">${t}</span></span></button>`}
function queueCol(title){return `<section class="col-queue"><p class="label">${title||"Dispatch queue — Long-Wait Risk priority"}</p><div class="queue">${queue().map(qrow).join("")}</div>
 <p class="small muted">Risk raises promotion priority — vulnerable animals are pushed up, never hidden. Model ${MODEL.model_version} (synthetic data, labelled).</p></section>`}
function subject(a){const p=priority(a),[t,c]=label(p);return `<section class="panel">
 <img class="hero-img" src="${a.img}" alt="${esc(a.name)}, ${a.status} in ${esc(a.region)}">
 <div style="display:flex;justify-content:space-between;align-items:start;gap:12px;margin-top:12px">
  <div><h2 class="disp" style="font-size:28px;margin:0">${esc(a.name)}</h2>
  <div class="muted">${a.species} · ${a.age} years · ${a.size} · ${a.status} · ${esc(a.region)} · waiting ${a.wait} days</div></div>
  <div style="text-align:right"><div class="score flap" style="font-size:30px">${p}</div><span class="tag ${c}">${t}</span></div></div>
 <p>${esc(a.story)}</p>
 <div class="kv"><span>Long-Wait Risk</span><strong class="mono">${Math.round(risk(a)*100)}% — ${esc(reasons(a))}</strong></div>
 <div class="kv"><span>Concrete need</span><strong>${esc(a.need)}</strong></div>
 <div class="kv"><span>Raised (demo)</span><strong class="mono">${rm(a.raised)} / ${rm(a.target)}</strong></div>
 <div class="bar" role="progressbar" aria-valuenow="${Math.round(a.raised/a.target*100)}" aria-valuemin="0" aria-valuemax="100" aria-label="Campaign progress"><i style="width:${Math.min(100,a.raised/a.target*100)}%"></i></div>
 ${lastStamp===a.id?'<p><span class="stamp-demo stamp-fall">DEMO FUNDED</span></p>':""}
</section>`}
function actionCol(a){const matches=donorMatches().slice(0,2);const left=leftOf(a),askAmt=ask(a);
 return `<aside class="panel"><p class="label">Action — money to a concrete need</p>
 <h2>Fund ${esc(a.name)}'s next step</h2>
 <div class="kv"><span>Recommended ask</span><strong class="mono">${left>0?rm(askAmt):"—"}</strong></div>
 <div class="kv"><span>Foster forecast</span><strong>${fosterWeeks(a)} weeks · kit ${rm(kitCost(a))}</strong></div>
 <div class="kv"><span>Alternatives</span><strong class="mono">${left>0?rm(capped(a,Math.max(10,askAmt-15)))+" · "+rm(capped(a,askAmt+25)):"—"}</strong></div>
 <p>${left>0?`<button class="btn primary" data-fund="${a.id}" data-amt="${askAmt}" data-what="${esc(a.need)}">Fund the need — ${rm(askAmt)} (demo)</button>`
  :`<button class="btn primary" disabled>Fully funded (demo)</button>`}</p>
 <p><button class="btn" data-go2="campaign" style="width:100%">Open campaign + Story Studio</button></p>
 <h3>Donor Match</h3>${matches.map(m=>`<div class="kv"><span>${esc(m.a.name)} — ${esc(m.a.need)}</span><strong>${m.score}</strong></div><p class="small muted" style="margin:2px 0 8px">${esc(m.why)}</p>`).join("")}
 <h3>Latest ledger proof</h3>${S.ledger.slice(0,3).map(l=>`<div class="kv"><span>${esc(l.label)}</span><strong class="mono">${rm(l.amount)}</strong></div>`).join("")}
 <p class="small muted">Demo checkout only. Production: licensed provider pays the verified shelter directly per milestone.</p></aside>`}
function donorMatches(){return S.animals.map(a=>{let s=priority(a);const why=[];
  if(donor.species!=="any"&&a.species===donor.species){s+=18;why.push("matches species preference")}
  if(ask(a)<=donor.budget){s+=14;why.push("ask fits "+rm(donor.budget)+" budget")}
  if(a.wait>=60)why.push(a.wait+" days waiting"); if(!why.length)why.push("highest dispatch priority");
  return {a,score:s,why:why.join(" · ")}}).sort((x,y)=>y.score-x.score)}

/* ---- screens ---- */
const sel=()=>S.animals.find(a=>a.id===selected)||queue()[0];
const SCREENS={
 today(){const a=sel();return `<div class="cols">${queueCol()}${subject(a)}${actionCol(a)}</div>
  <section class="panel" style="margin-top:16px"><h2>Today by role — ${esc(role)}</h2><div class="grid3">
  ${[["Shelter","Push queue #1, approve the ask, upload a receipt"],["Donor","Fund a concrete need that fits your budget"],["Foster","Accept a match; the kit is sponsor-funded"],["Judge","Add a fresh animal and watch score, ask and match change"],["Community","Finish a quest to open the sponsor pool"],["Premium","Pet Passport allocation flows to the shelter pool"]].map(([r,t])=>`<div><p class="label">${r}</p><p>${t}</p></div>`).join("")}
  </div></section>`},
 triage(){const a=sel();return `<div class="cols">${queueCol("Registry — every animal, one profile")}${subject(a)}
  <aside class="panel"><h2>Shelter controls</h2>
  <div class="kv"><span>Status</span><strong>${a.status}</strong></div>
  <div class="kv"><span>Override priority</span><strong>${S.overrides[a.id]!=null?S.overrides[a.id]:"none"}</strong></div>
  <p><button class="btn" id="ovUp" style="width:100%">Override: push to top (recorded)</button></p>
  <p><button class="btn" id="ovClear" style="width:100%">Clear override</button></p>
  <p><button class="btn primary" data-go2="campaign">Open campaign</button></p>
  <p class="small muted">Overrides are recorded and visible — the model advises, the shelter decides.</p></aside></div>`},
 campaign(){const a=sel();const better={...a,photos:Math.max(a.photos,5),desc:Math.max(a.desc,90)};
  const needs=[["Food + litter, 4 weeks",70],["Vaccine / vet check",45],["Transport to foster",25],["Showcase boost",20]];
  return `<div class="cols2"><div>${subject(a)}
  <section class="panel" style="margin-top:16px"><h2>Concrete needs</h2>
  ${needs.map(([n,v])=>`<div class="kv"><span>${n}</span><strong class="mono">${rm(v)}</strong></div>`).join("")}
  <h3>Story Studio scenario (model estimate, not a promise)</h3>
  <p>With 5 good photos and a full profile, Long-Wait Risk moves
  <strong class="mono">${Math.round(risk(a)*100)}% → ${Math.round(risk(better)*100)}%</strong>.
  Completeness score: <strong>${Math.min(100,a.photos*12+Math.round(a.desc/2))}/100</strong>.
  ${a.photos<3?"Recommendation: add clear face + home photos first.":"Recommendation: keep check-in photos fresh."}</p></section></div>
  ${actionCol(a)}</div>`},
 foster(){const a=sel();
  const matches=S.fosters.map(f=>{let s=40;const why=[];
   if(f.species===a.species){s+=30;why.push("species fit")} if(f.size===a.size||f.size==="large"){s+=15;why.push("size fit")}
   if(f.exp==="experienced"){s+=10;why.push("experienced")} if(f.weeks>=fosterWeeks(a)){s+=5;why.push("available "+f.weeks+" weeks")}
   return {f,s,why:why.join(" · ")}}).sort((x,y)=>y.s-x.s);
  return `<div class="cols">${queueCol("Animals needing foster")}${subject(a)}
  <aside class="panel"><h2>FosterBridge match</h2>
  <p class="small muted">Compatibility is rule-based (labelled); stay length comes from Long-Wait Risk.</p>
  ${matches.map(m=>`<div class="kv"><span>${esc(m.f.label)}<br><small class="muted">${esc(m.why)}</small></span><strong>${m.s}</strong></div>`).join("")}
  <div class="kv"><span>Forecast stay</span><strong>${fosterWeeks(a)} weeks</strong></div>
  <div class="kv"><span>Kit cost</span><strong class="mono">${rm(kitCost(a))}</strong></div>
  <p>${leftOf(a)>0?`<button class="btn primary" data-fund="${a.id}" data-amt="${capped(a,kitCost(a))}" data-what="foster kit (${fosterWeeks(a)} weeks)">Sponsor the foster kit — ${rm(capped(a,kitCost(a)))} (demo)</button>`
   :`<button class="btn primary" disabled>Fully funded (demo)</button>`}</p>
  <h3>Check-in</h3><p>${esc(S.checkins[a.id]||"No check-in yet — first check-in creates the adoption showcase.")}</p>
  <p><button class="btn" id="checkinBtn" style="width:100%">Add check-in: eating well, settling in</button></p></aside></div>`},
 colony(){return `<div class="cols2"><section class="panel"><h2>ColonyCare Grid — prevention first</h2>
  <p class="notice"><strong>Privacy:</strong> colony locations are blurred to area level only. No exact coordinates, ever.</p>
  ${S.colonies.map(c=>{const surge=Math.min(95,Math.round(18+c.unster*4+c.kittens*3-c.tnr));return `<div class="kv"><span><strong>${esc(c.region)}</strong><br><small class="muted">${c.cats} cats · ${c.dogs} dogs · ${c.unster} unsterilised females · ${c.kittens} kittens seen · TNR history ${c.tnr}</small></span>
   <span style="text-align:right"><span class="score">${surge}</span><br><span class="tag ${surge>=70?"urgent":surge>=50?"push":"watch"}">${surge>=70?"Urgent push":surge>=50?"Push today":"Watch"}</span></span></div>
   <p><button class="btn small" data-voucher="${esc(c.region)}">Fund TNR voucher ${rm(85)} (demo)</button></p>`}).join("")}
  <p class="small muted">Surge risk is a transparent mechanistic score (synthetic labels) — not a field accuracy claim. Prevention is cheaper than the next litter.</p></section>
  <aside class="panel"><h2>Field task board</h2>
  ${["Trap + transport — riverside blocks","Recovery boarding — 3 cats","Release + feeding rota","Vet partner confirms voucher"].map(t=>`<div class="kv"><span>${t}</span><span class="tag watch">Volunteer</span></div>`).join("")}
  <h3>Sponsor pool</h3><div class="big mono">${rm(S.pool)}</div><p class="muted">Demo pool open for vouchers and kits.</p></aside></div>`},
 care(){return `<div class="cols2"><section class="panel"><h2>CareSplit — split the vet bill</h2>
  <p class="notice"><strong>Not a diagnosis.</strong> A vet decides treatment. Cost ranges are synthetic-method estimates, shown as ranges, never certainty.</p>
  ${S.care.map(k=>{const a=S.animals.find(x=>x.id===k.animal);const left=leftOf(a);
   const micro=capped(a,30),matchAmt=Math.min(30,left,S.pool);
   return `<div class="kv"><span><strong>${esc(a.name)}</strong> — ${esc(k.condition)}<br><small class="muted">${esc(k.procedure)} · stage: ${k.stage}</small></span>
   <span style="text-align:right"><strong class="mono">${rm(k.low)}–${rm(k.high)}</strong><br><span class="tag ${k.urgency==="high"?"urgent":"wait"}">${k.urgency} urgency</span></span></div>
   <p>${left>0?`<button class="btn small" data-fund="${a.id}" data-amt="${micro}" data-what="CareSplit micro-share (${esc(k.procedure)})">Give a ${rm(micro)} micro-share (demo)</button>`
    :`<button class="btn small" disabled>Fully funded (demo)</button>`}
   ${left>0&&S.pool>0?`<button class="btn small" data-match="${a.id}">Matching pool doubles it — ${rm(matchAmt)} (demo)</button>`
    :`<button class="btn small" disabled>${left<=0?"Fully funded (demo)":"Matching pool empty (demo)"}</button>`}</p>`}).join("")}</section>
  <aside class="panel"><h2>Milestones</h2>
  ${["Deposit","Treatment","Recovery boarding","Home","Follow-up check"].map((m,i)=>`<div class="kv"><span>${i+1}. ${m}</span><span class="tag ${i<2?"ok":"wait"}">${i<2?"Confirmed":"Awaiting receipt"}</span></div>`).join("")}
  <p class="small muted">Production funds go to the partner clinic per confirmed milestone — never held by PawLoop.</p></aside></div>`},
 donor(){const m=donorMatches();return `<div class="cols2"><section class="panel"><h2>Donor Match + Ask Optimizer</h2>
  <p class="label">Species</p><div class="chips">${["any","cat","dog"].map(s=>`<button class="chip ${donor.species===s?"on":""}" data-dspecies="${s}" aria-pressed="${donor.species===s}">${s}</button>`).join("")}</div>
  <p class="label" style="margin-top:14px">Budget</p><div class="chips">${[25,50,100,200].map(v=>`<button class="chip ${donor.budget===v?"on":""}" data-dbudget="${v}" aria-pressed="${donor.budget===v}">${rm(v)}</button>`).join("")}</div>
  <p class="label" style="margin-top:14px">Frequency</p><div class="chips">${["once","monthly"].map(f=>`<button class="chip ${donor.freq===f?"on":""}" data-dfreq="${f}" aria-pressed="${donor.freq===f}">${f}</button>`).join("")}</div>
  <h3>Matches, explained</h3>
  ${m.slice(0,5).map((x,i)=>{const give=capped(x.a,Math.min(donor.budget,ask(x.a)));
   return `<div class="kv"><span><strong>${i+1}. ${esc(x.a.name)}</strong> — ${esc(x.a.need)}<br><small class="muted">${esc(x.why)} · ${leftOf(x.a)>0?"ask "+rm(ask(x.a))+" "+donor.freq:"fully funded"}</small></span><strong>${x.score}</strong></div>
   <p>${give>0?`<button class="btn small" data-fund="${x.a.id}" data-amt="${give}" data-what="${esc(x.a.need)}">Fund ${rm(give)} (demo)</button>`
    :`<button class="btn small" disabled>Fully funded (demo)</button>`}</p>`}).join("")}</section>
  <aside class="panel"><h2>Checkout (simulated)</h2>
  <div class="kv"><span>Step 1</span><strong>Concrete need chosen</strong></div>
  <div class="kv"><span>Step 2</span><strong>Milestone + receipt label</strong></div>
  <div class="kv"><span>Step 3</span><strong>Ledger proof, labelled DEMO</strong></div>
  <p><span class="stamp-demo">DEMO</span></p>
  <p class="small muted">No card, no account, no real money in this demo. Ask amounts are transparent estimates, not promised outcomes.</p></aside></div>`},
 quest(){const done=S.quests.filter(q=>q.done).length;
  return `<div class="cols2"><section class="panel"><h2>Community Quest + Anti-Abuse</h2>
  <p>Verified engagement opens the sponsor pool — helping does not always mean paying.</p>
  ${S.quests.map(q=>`<div class="kv"><span>${esc(q.action)}<br><small class="muted">Opens ${rm(q.reward)} of sponsor pool</small></span>
   ${q.done?'<span class="tag ok">Passed</span>':`<button class="btn small" data-quest="${q.id}">Complete (demo)</button>`}</div>`).join("")}
  <p><button class="btn" id="botBtn" style="width:100%">Simulate a bot burst (anti-abuse test)</button></p>
  <p class="small muted">Trust scoring is rules/anomaly based, tested on synthetic attacks we generate — labelled, not real community data.</p></section>
  <aside class="panel"><h2>Sponsor pool</h2><div class="big mono flap">${rm(S.pool)}</div>
  <div class="kv"><span>Your trust score</span><strong>${S.trust}/100</strong></div>
  <div class="bar coral"><i style="width:${S.trust}%"></i></div>
  <div class="kv"><span>Quests passed</span><strong>${done}/${S.quests.length}</strong></div>
  <h3>Pool allocation</h3>
  ${[["Foster kits",45],["TNR vouchers",35],["CareSplit matching",20]].map(([n,v])=>`<div class="kv"><span>${n}</span><strong>${v}%</strong></div><div class="bar"><i style="width:${v}%"></i></div>`).join("")}
  </aside></div>`},
 passport(){const a=sel();const better={...a,photos:Math.max(a.photos,5),desc:Math.max(a.desc,90)};
  return `<div class="cols2"><section class="panel"><h2>Premium Pet Passport</h2>
  <div class="kv"><span>Pet</span><strong>${esc(S.passport.pet)} (${S.passport.species})</strong></div>
  <div class="kv"><span>Next reminder</span><strong>${esc(S.passport.next)}</strong></div>
  <div class="kv"><span>Allocated to shelter pool</span><strong class="mono">${rm(S.passport.allocation)}</strong></div>
  <p><button class="btn primary" id="passportBtn">Pay premium ${rm(12)}/month (demo) — ${rm(4)} to shelter pool</button></p>
  <p class="small muted">Reminders are schedule rules, not medical advice or diagnosis.</p>
  <h3>Story Studio — ${esc(a.name)}</h3>
  <div class="poster"><img src="${a.img}" alt="${esc(a.name)} adoption poster">
   <div class="pbody"><div class="pname">${esc(a.name).toUpperCase()}</div>
   <p>${a.wait} DAYS WAITING · ${esc(a.need)}</p>
   <p class="muted">${esc(a.story)}</p>
   <span class="tag push">Long-Wait Risk ${Math.round(risk(a)*100)}% → ${Math.round(risk(better)*100)}% with full profile</span></div></div>
  <p><button class="btn" id="posterBtn" style="width:100%">Download poster PNG (1080×1350, demo)</button></p></section>
  ${actionCol(a)}</div>`},
 ledger(){return `<section class="panel"><h2>Trust Ledger — every demo ringgit, labelled</h2>
  <p><span class="tag ok">Simulation filter always on</span> <span class="muted">Demo entries can never be shown as real money.</span></p>
  <div class="table-wrap"><table><thead><tr><th>Type</th><th>Campaign / milestone</th><th>Amount</th><th>Evidence</th><th>Status</th></tr></thead>
  <tbody>${S.ledger.map(l=>`<tr><td>${esc(l.type)}</td><td>${esc(l.label)}</td><td class="mono">${rm(l.amount)}</td>
   <td>${esc(l.evidence)}</td><td><span class="tag ${l.status==="confirmed"?"ok":"wait"}">${l.status==="confirmed"?"Confirmed":"Awaiting receipt"}</span></td></tr>`).join("")}</tbody></table></div>
  <p class="small muted">Confirmed milestones require a receipt label. Production: licensed provider → verified shelter/clinic per milestone.</p></section>`},
 evidence(){const m=MODEL.metrics_test;return `<div class="cols2"><section class="panel"><h2>Evidence — Long-Wait Risk</h2>
  <p class="notice"><strong>Synthetic data only.</strong> Starter dataset not yet inventoried. Competition joined 25 Dec 2026; final submission is gated on Persona identity verification. These numbers prove the method and pipeline — they are <strong>not</strong> field accuracy.</p>
  <div class="grid3" style="margin-top:14px">
   <div><p class="label">AUC (test)</p><div class="big">${m.auc}</div></div>
   <div><p class="label">Avg precision</p><div class="big">${m.ap}</div></div>
   <div><p class="label">Brier vs baseline</p><div class="big">${m.brier}</div><p class="muted">baseline ${m.brier_baseline} · base rate ${m.base_rate} · n=${m.n_test}</p></div></div>
  <h3>Calibration (predicted vs observed)</h3>
  <div class="table-wrap"><table><thead><tr><th>Bin</th><th>n</th><th>Predicted</th><th>Observed</th></tr></thead>
  <tbody>${MODEL.calibration.map(c=>`<tr><td>${c.bin}</td><td>${c.n}</td><td>${c.pred}</td><td>${c.obs}</td></tr>`).join("")}</tbody></table></div>
  <h3>Slice error analysis</h3>
  <div class="table-wrap"><table><thead><tr><th>Slice</th><th>n</th><th>AUC</th><th>Base rate</th></tr></thead>
  <tbody>${Object.entries(MODEL.slices).map(([k,v])=>`<tr><td>${k}</td><td>${v.n}</td><td>${v.auc}</td><td>${v.base_rate}</td></tr>`).join("")}</tbody></table></div>
  <p class="small muted">Pipeline: preprocessing fit on train fold only, stratified split, test touched once, seed fixed. Same coefficients run in this page (&lt;1 KB, browser inference, no paid API). Notebook will retrain on the official starter data once inventoried.</p></section>
  <aside class="panel"><h2>Cost per 1,000 active users</h2>
  ${[["Static hosting","RM0 (free tier)"],["Browser inference","RM0 marginal"],["Demo database","RM0 (local)"],["Video / writeup","RM0"],["Payment fees (production)","Provider % + fixed, from transactions"],["Support / moderation","Human hours, stated openly"]].map(([k,v])=>`<div class="kv"><span>${k}</span><strong>${v}</strong></div>`).join("")}
  <h3>Conservative scenario (assumptions labelled)</h3>
  <div class="kv"><span>1,000 users → 3% donors × RM40</span><strong class="mono">RM1,200</strong></div>
  <div class="kv"><span>Premium 1% × RM12</span><strong class="mono">RM120</strong></div>
  <div class="kv"><span>Hosting + inference</span><strong class="mono">RM0</strong></div>
  <p class="small muted">Assumptions, not traction. Margin stays positive because the model runs in the browser.</p></aside></div>`},
 add(){return `<div class="cols2"><section class="panel"><h2>Add an animal — fresh input, live score</h2>
  <form id="addForm">
   <div class="field"><label for="fName">Name</label><input id="fName" required maxlength="30" placeholder="e.g. Teh"></div>
   <div class="grid2">
    <div class="field"><label for="fSpecies">Species</label><select id="fSpecies"><option>cat</option><option>dog</option></select></div>
    <div class="field"><label for="fAge">Age (years)</label><input id="fAge" type="number" min="0" max="25" step="0.5" value="3" required></div>
    <div class="field"><label for="fSize">Size</label><select id="fSize"><option>small</option><option>medium</option><option>large</option></select></div>
    <div class="field"><label for="fWait">Days waiting</label><input id="fWait" type="number" min="0" max="999" value="30" required></div>
    <div class="field"><label for="fPhotos">Photos</label><input id="fPhotos" type="number" min="0" max="20" value="2" required></div>
    <div class="field"><label for="fDesc">Profile words</label><input id="fDesc" type="number" min="0" max="500" value="40" required></div></div>
   <div class="chips">
    <label class="chip"><input type="checkbox" id="fSter"> Sterilised</label>
    <label class="chip"><input type="checkbox" id="fVacc" checked> Vaccinated</label>
    <label class="chip"><input type="checkbox" id="fHealth"> Health needs</label></div>
   <p class="err" id="addErr" role="alert"></p>
   <p><button class="btn primary" type="submit">Add to dispatch queue</button></p></form>
  <h3>Import CSV</h3>
  <p class="small muted">Columns: name,species,age,size,wait,photos,desc — bad rows are reported, never crash the app.</p>
  <div class="field"><label for="csvText">Paste CSV</label><textarea id="csvText" rows="4" placeholder="Teh,cat,6,small,80,1,15&#10;Bad,row,here"></textarea></div>
  <p><button class="btn" id="csvBtn" style="width:100%">Import rows</button></p><div id="csvOut" class="small"></div></section>
  <aside class="panel"><h2>Live preview</h2><div id="addPreview"></div>
  <h3>Settings / data</h3>
  <p><button class="btn" id="largerBtn" style="width:100%" aria-pressed="${document.documentElement.classList.contains("larger")}">Toggle larger text</button></p>
  <p><button class="btn" id="exportBtn" style="width:100%">Export demo data (JSON)</button></p>
  <p><button class="btn" id="resetBtn" style="width:100%">Reset to fictional seed</button></p>
  <p class="small muted">Demo data is fictional and stored only in this browser. No personal data, no accounts.</p></aside></div>`},
 more(){return `<section class="panel"><h2>All modules</h2><div class="queue">
  ${NAV.concat([["add","Add / Import + Settings"]]).map(([id,t])=>`<button class="qrow" data-go="${id}"><span class="qnum" style="font-size:22px">${icon(id)}</span><span class="qmeta"><strong>${t}</strong></span></button>`).join("")}
  </div></section>`}
};
function bind(){
 document.querySelectorAll("[data-sel]").forEach(b=>b.onclick=()=>{selected=b.dataset.sel;render()});
 /* Navigasi dari dalam layar (mis. More) diikat di sini, sesudah innerHTML,
    supaya handler rail/tabbar dari renderNav() tidak ditimpa dan fokus pindah ke layar baru. */
 document.querySelectorAll("#screen [data-go]").forEach(b=>b.onclick=()=>{screen=b.dataset.go;render();$("#screen").focus()});
 document.querySelectorAll("[data-go2]").forEach(b=>b.onclick=()=>{screen=b.dataset.go2;render();$("#screen").focus()});
 document.querySelectorAll("[data-fund]").forEach(b=>b.onclick=()=>fund(b.dataset.fund,+b.dataset.amt,b.dataset.what));
 document.querySelectorAll("[data-voucher]").forEach(b=>b.onclick=()=>{
   if(S.pool<85){toast("Sponsor pool is below RM85 — finish a quest to open more (demo).");return}
   S.pool-=85;
   addLedger("voucher","TNR voucher — "+b.dataset.region,85,"Clinic confirmation pending","awaiting");save();render();
   toast("TNR voucher funded (demo). Pool and ledger updated.")});
 document.querySelectorAll("[data-match]").forEach(b=>b.onclick=()=>{
   const a=S.animals.find(x=>x.id===b.dataset.match);if(!a)return;
   const give=Math.min(30,leftOf(a),S.pool);
   if(give<=0){toast(leftOf(a)<=0?a.name+"'s campaign is already fully funded (demo)."
     :"Matching pool is empty — finish a quest to open more (demo).");return}
   S.pool-=give;save();
   fund(a.id,give,"matching pool share")});
 document.querySelectorAll("[data-quest]").forEach(b=>b.onclick=()=>{const q=S.quests.find(x=>x.id===b.dataset.quest);
   q.done=true;S.pool+=q.reward;S.trust=Math.min(100,S.trust+3);
   addLedger("sponsor_pool","Quest passed: "+q.action,q.reward,"Trust audit passed");save();render();
   toast("Quest passed — sponsor pool opened by "+rm(q.reward)+" (demo).")});
 document.querySelectorAll("[data-dspecies]").forEach(b=>b.onclick=()=>{donor.species=b.dataset.dspecies;render()});
 document.querySelectorAll("[data-dbudget]").forEach(b=>b.onclick=()=>{donor.budget=+b.dataset.dbudget;render()});
 document.querySelectorAll("[data-dfreq]").forEach(b=>b.onclick=()=>{donor.freq=b.dataset.dfreq;render()});
 const on=(id,fn)=>{const e=$(id);if(e)e.onclick=fn};
 on("#ovUp",()=>{S.overrides[selected]=99;addLedger("override","Override recorded: "+sel().name+" pushed to top",0,"Shelter override");save();screen="triage";render();toast("Override recorded and visible in the ledger.")});
 on("#ovClear",()=>{delete S.overrides[selected];save();render()});
 on("#checkinBtn",()=>{const a=sel();const first=!S.checkins[selected];S.checkins[selected]="Eating well, settling in, new photos added.";if(first)a.photos=Math.min(8,a.photos+2);save();render();toast(first?"Check-in saved — showcase photos improved, risk rescored.":"Check-in updated.")});
 on("#botBtn",()=>{S.trust=Math.max(5,S.trust-35);addLedger("sponsor_pool","Bot burst held — pool NOT opened",0,"Trust audit: burst held");save();render();toast("Bot burst detected and held. Pool did not open.")});
 on("#passportBtn",()=>{S.passport.allocation+=4;S.pool+=4;addLedger("premium_allocation","Pet Passport premium → shelter pool",4,"Passport #demo-104");save();render();toast("Premium paid (demo). RM4 allocated to the shelter pool.")});
 on("#posterBtn",()=>downloadPoster(sel()));
 on("#largerBtn",e=>{const on2=document.documentElement.classList.toggle("larger");e.currentTarget.setAttribute("aria-pressed",on2);localStorage.setItem("pawloop-larger",on2?"1":"0");toast("Larger text "+(on2?"on":"off")+".")});
 on("#resetBtn",()=>{S=SEED();selected="a1";lastStamp="";save();render();toast("Reset to fictional seed data.")});
 on("#exportBtn",()=>{const blob=new Blob([JSON.stringify(S,null,1)],{type:"application/json"});
   const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="pawloop-demo.json";a.click()});
 const form=$("#addForm");
 if(form){const preview=()=>{const a=readForm();if(!a)return;
   $("#addPreview").innerHTML=`<div class="kv"><span>Long-Wait Risk</span><strong class="mono">${Math.round(risk(a)*100)}%</strong></div>
   <div class="kv"><span>Priority</span><strong>${priority({...a,raised:0,target:150})}</strong></div>
   <div class="kv"><span>Reasons</span><strong>${esc(reasons(a))}</strong></div>
   <div class="kv"><span>Foster forecast</span><strong>${fosterWeeks(a)} weeks · kit ${rm(kitCost(a))}</strong></div>`};
  const readForm=()=>({id:"a"+Date.now(),name:$("#fName").value.trim()||"Unnamed",species:$("#fSpecies").value,
   age:Math.min(25,Math.max(0,+$("#fAge").value||0)),size:$("#fSize").value,sex:"female",sterilized:$("#fSter").checked,
   vaccinated:$("#fVacc").checked,photos:Math.min(20,Math.max(0,+$("#fPhotos").value||0)),desc:Math.min(500,Math.max(0,+$("#fDesc").value||0)),
   health:$("#fHealth").checked,wait:Math.min(999,Math.max(0,+$("#fWait").value||0)),status:"shelter",region:"Kuala Lumpur",
   need:"Foster kit + first vet check",target:150,raised:0,
   img:IMG($("#fSpecies").value==="cat"?"miso":"barkley"),
   story:"Fresh intake — profile built from shelter input."});
  form.addEventListener("input",preview);preview();
  form.onsubmit=e=>{e.preventDefault();const a=readForm();
   if(!$("#fName").value.trim()){$("#addErr").textContent="Name is required.";return}
   if(a.age<0||a.age>25){$("#addErr").textContent="Age must be 0–25 years.";return}
   S.animals.push(a);selected=a.id;save();screen="today";render();
   toast(a.name+" added — queue, ask and donor match rescored.")};}
 on("#csvBtn",()=>{const lines=$("#csvText").value.trim().split(/\n+/).filter(Boolean);let ok=0;const errs=[];
  lines.forEach((ln,i)=>{const p=ln.split(",").map(s=>s.trim());
   if(p.length<7||!p[0]||!["cat","dog"].includes(p[1])||!["small","medium","large"].includes(p[3])||[2,4,5,6].some(j=>isNaN(+p[j])||+p[j]<0)||+p[2]>25){errs.push(`Row ${i+1}: invalid — skipped`);return}
   S.animals.push({id:"a"+Date.now()+i,name:p[0],species:p[1],age:+p[2],size:p[3]||"small",sex:"female",
    sterilized:false,vaccinated:false,photos:Math.min(20,+p[5]||0),desc:Math.min(500,+p[6]||0),health:false,wait:+p[4]||0,
    status:"shelter",region:"Kuala Lumpur",need:"Foster kit + first vet check",target:150,raised:0,
    img:IMG(p[1]==="cat"?"miso":"barkley"),story:"Imported from CSV."});ok++});
  save();$("#csvOut").innerHTML=`Imported ${ok} animals.`+(errs.length?"<br>"+errs.map(esc).join("<br>"):"");
  strip();toast(`CSV import: ${ok} added, ${errs.length} rows skipped.`)});
}

/* ---- Story Studio poster: real PNG via canvas ---- */
function wrapText(ctx,text,x,y,maxW,lh,maxLines){const words=String(text).split(/\s+/);let line="",lines=0;
 for(const w of words){const test=line?line+" "+w:w;
  if(ctx.measureText(test).width>maxW&&line){ctx.fillText(line,x,y);y+=lh;lines++;line=w;if(lines>=maxLines)return y}
  else line=test}
 if(line&&lines<maxLines){ctx.fillText(line,x,y);y+=lh}return y}
function downloadPoster(a){
 const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;
 const x=c.getContext("2d");
 x.fillStyle="#241631";x.fillRect(0,0,W,H);
 x.fillStyle="#EFEAF6";x.fillRect(48,48,W-96,H-96);
 const finish=img=>{
  if(img)x.drawImage(img,48,48,W-96,620);
  x.fillStyle="#E4572E";x.fillRect(48,668,W-96,10);
  x.fillStyle="#241631";x.textAlign="left";
  x.font="700 96px 'Space Grotesk',sans-serif";
  x.fillText(a.name.toUpperCase(),84,800);
  x.font="600 40px 'IBM Plex Sans',sans-serif";x.fillStyle="#E4572E";
  x.fillText(a.wait+" DAYS WAITING · "+a.species.toUpperCase()+", "+a.age+" YEARS",84,858);
  x.fillStyle="#241631";x.font="400 38px 'IBM Plex Sans',sans-serif";
  let y=wrapText(x,a.story,84,922,W-168,50,3);
  x.font="600 38px 'IBM Plex Sans',sans-serif";
  y=wrapText(x,"Need: "+a.need,84,y+16,W-168,50,2);
  x.font="400 32px 'IBM Plex Mono',monospace";
  x.fillText("Raised (demo) "+rm(a.raised)+" / "+rm(a.target),84,y+28);
  x.fillText("Long-Wait Risk "+Math.round(risk(a)*100)+"%",84,y+76);
  x.save();x.translate(W-250,H-150);x.rotate(-0.06);
  x.strokeStyle="#E4572E";x.lineWidth=5;x.strokeRect(-130,-44,260,88);
  x.fillStyle="#E4572E";x.font="700 44px 'Space Grotesk',sans-serif";x.textAlign="center";
  x.fillText("DEMO",0,16);x.restore();
  x.fillStyle="#5c4a6e";x.font="400 28px 'IBM Plex Sans',sans-serif";x.textAlign="left";
  x.fillText("PawLoop OS · Shelter Dispatch · fictional demo data",84,H-84);
  c.toBlob(b=>{if(!b){toast("Poster export failed in this browser.");return}
   const u=URL.createObjectURL(b),l=document.createElement("a");
   l.href=u;l.download="pawloop-poster-"+a.name.toLowerCase()+".png";l.click();
   setTimeout(()=>URL.revokeObjectURL(u),4000);
   toast("Poster PNG downloaded for "+a.name+" (demo).")},"image/png")};
 const img=new Image();
 img.onload=()=>finish(img);img.onerror=()=>finish(null);img.src=a.img;
}
function render(){renderNav();strip();
 const fn=SCREENS[screen]||SCREENS.today;
 $("#screen").innerHTML=fn();bind();
}
/* theme + role + search */
function setTheme(t){document.documentElement.dataset.theme=t;localStorage.setItem("pawloop-theme",t);
 $("#themeBtn").innerHTML=icon(t==="dark"?"sun":"moon");
 $("#themeBtn").setAttribute("aria-pressed",t==="dark")}
(function initTheme(){const saved=localStorage.getItem("pawloop-theme");
 setTheme(saved||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))})();
$("#themeBtn").onclick=()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
role=localStorage.getItem("pawloop-role")||"Shelter";$("#roleSel").value=role;
if(localStorage.getItem("pawloop-larger")==="1")document.documentElement.classList.add("larger");
$("#roleSel").onchange=e=>{role=e.target.value;localStorage.setItem("pawloop-role",role);render();toast("Role: "+role+" — view label only in this demo; controls and data stay the same.")};
function openSearch(){$("#searchOverlay").hidden=false;$("#searchInput").value="";searchRun("");$("#searchInput").focus()}
function closeSearch(){$("#searchOverlay").hidden=true}
function searchRun(q){q=q.toLowerCase();
 const hits=S.animals.filter(a=>(a.name+" "+a.need+" "+a.species).toLowerCase().includes(q))
  .map(a=>`<button class="search-hit" data-hit="${a.id}"><span>${esc(a.name)} — ${esc(a.need)}</span><strong>${priority(a)}</strong></button>`)
  .concat(S.ledger.filter(l=>l.label.toLowerCase().includes(q)).slice(0,4)
  .map(l=>`<button class="search-hit" data-hit-ledger="1"><span>Ledger — ${esc(l.label)}</span><strong class="mono">${rm(l.amount)}</strong></button>`));
 $("#searchResults").innerHTML=hits.join("")||'<p class="muted">No matches in animals, campaigns or ledger.</p>';
 document.querySelectorAll("[data-hit]").forEach(b=>b.onclick=()=>{selected=b.dataset.hit;screen="campaign";closeSearch();render()});
 document.querySelectorAll("[data-hit-ledger]").forEach(b=>b.onclick=()=>{screen="ledger";closeSearch();render()})}
$("#searchBtn").onclick=openSearch;
$("#searchInput").addEventListener("input",e=>searchRun(e.target.value));
$("#searchOverlay").addEventListener("click",e=>{if(e.target.id==="searchOverlay")closeSearch()});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openSearch()}
 if(e.key==="Escape")closeSearch()});
render();
