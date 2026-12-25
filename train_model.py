#!/usr/bin/env python3
"""Long-Wait Risk v0 — SYNTHETIC data only (starter dataset not yet inventoried).
Trains logistic regression by gradient descent, exports coefficients + honest
validation metrics to model.json. The web demo uses the same coefficients."""
import json, math, random
random.seed(42)
# features: age_years, size_large, sterilized, vaccinated, photo_count, desc_words_100, health_issue, cat
def gen(n):
    rows=[]
    for _ in range(n):
        age=random.expovariate(1/2.2); cat=random.random()<0.55
        large=random.random()<(0.18 if cat else 0.45)
        ster=random.random()<0.62; vacc=random.random()<0.7
        photos=max(0,min(8,int(random.gauss(3.2,1.8))))
        desc=max(0,random.gauss(45,30))/100
        health=random.random()<0.22
        z=(-0.9+0.55*min(age,10)/3+0.65*large-0.45*ster-0.3*vacc-0.28*photos
           -0.5*desc+0.85*health+0.25*cat)
        p=1/(1+math.exp(-z)); y=1 if random.random()<p else 0
        rows.append(([min(age,12)/3,large,ster,vacc,photos/4,desc,health,cat],y))
    return rows
data=gen(6000); random.shuffle(data)
tr,va,te=data[:3600],data[3600:4800],data[4800:]
# standardize on train only (anti-leakage)
mu=[sum(r[0][j] for r in tr)/len(tr) for j in range(8)]
sd=[(sum((r[0][j]-mu[j])**2 for r in tr)/len(tr))**0.5 or 1 for j in range(8)]
def X(r): return [(r[0][j]-mu[j])/sd[j] for j in range(8)]
w=[0.0]*8; b=0.0
for epoch in range(300):
    gw=[0.0]*8; gb=0.0
    for r in tr:
        x=X(r); z=b+sum(w[j]*x[j] for j in range(8)); p=1/(1+math.exp(-z)); e=p-r[1]
        for j in range(8): gw[j]+=e*x[j]
        gb+=e
    lr=0.5/len(tr)
    for j in range(8): w[j]-=lr*(gw[j]+2.0*w[j])
    b-=lr*gb
def pred(r):
    x=X(r); return 1/(1+math.exp(-(b+sum(w[j]*x[j] for j in range(8)))))
def auc(rows):
    pos=[pred(r) for r in rows if r[1]==1]; neg=[pred(r) for r in rows if r[1]==0]
    wins=sum(1 for p in pos for q in neg if p>q)+0.5*sum(1 for p in pos for q in neg if p==q)
    return wins/(len(pos)*len(neg))
def ap(rows):
    s=sorted(rows,key=pred,reverse=True); tp=0; tot=sum(r[1] for r in rows); acc=0
    for i,r in enumerate(s,1):
        if r[1]: tp+=1; acc+=tp/i
    return acc/tot
def brier(rows): return sum((pred(r)-r[1])**2 for r in rows)/len(rows)
base=sum(r[1] for r in tr)/len(tr)
def brier_base(rows): return sum((base-r[1])**2 for r in rows)/len(rows)
cal=[]
for lo in [i/10 for i in range(10)]:
    seg=[r for r in te if lo<=pred(r)<lo+0.1]
    if seg: cal.append({"bin":round(lo,1),"n":len(seg),"pred":round(sum(pred(r) for r in seg)/len(seg),3),
                        "obs":round(sum(r[1] for r in seg)/len(seg),3)})
slices={}
for name,idx,val in [("cat",7,1),("dog",7,0),("senior_age>6",0,None),("health_issue",6,1)]:
    seg=[r for r in te if (r[0][0]*3>6 if val is None else r[0][idx]==val)]
    if seg and 0<sum(r[1] for r in seg)<len(seg):
        slices[name]={"n":len(seg),"auc":round(auc(seg),3),"base_rate":round(sum(r[1] for r in seg)/len(seg),3)}
out={"model_version":"long-wait-v0-synthetic","data":"SYNTHETIC ONLY — starter dataset not yet inventoried; not a field accuracy claim",
 "features":["age_years/3","size_large","sterilized","vaccinated","photo_count/4","desc_words/100","health_issue","is_cat"],
 "mu":mu,"sd":sd,"weights":w,"intercept":b,
 "metrics_test":{"auc":round(auc(te),3),"ap":round(ap(te),3),"brier":round(brier(te),3),
   "brier_baseline":round(brier_base(te),3),"base_rate":round(base,3),"n_test":len(te)},
 "calibration":cal,"slices":slices}
json.dump(out,open("model.json","w"),indent=1)
print(json.dumps(out["metrics_test"]), slices)
