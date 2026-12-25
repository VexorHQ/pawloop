import subprocess,time,sys,json,math,random
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path('/tmp/pawloop-hgb')
srv=subprocess.Popen([sys.executable,'-m','http.server','8797','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1); BASE='http://127.0.0.1:8797/'
orig=json.loads((ROOT/'model/model_official.json').read_text())
def py_risk(x):
    z=orig['baseline_prediction']
    for tree in orig['trees']:
        i=0
        while True:
            n=tree[i]
            if n['leaf']: z+=n['v']; break
            v=x[n['f']]
            i=(n['l'] if n['mgl'] else n['r']) if v is None else (n['l'] if v<=n['t'] else n['r'])
    c=orig['platt_calibration_mean_of_folds']
    return 1/(1+math.exp(-(c['coef']*z+c['intercept'])))
R={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(); ctx=b.new_context(viewport={'width':1440,'height':900})
  pg=ctx.new_page(); errors=[]
  pg.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
  pg.on('pageerror',lambda e: errors.append(str(e)))
  pg.goto(BASE,wait_until='domcontentloaded'); pg.wait_for_timeout(1000)
  pg.evaluate('localStorage.clear()'); pg.reload(wait_until='domcontentloaded'); pg.wait_for_timeout(1000)
  meta=pg.evaluate('''({loaded:!!OFFICIAL_MODEL,trees:OFFICIAL_MODEL?.trees.length,
    nodes:OFFICIAL_MODEL?.trees.reduce((t,x)=>t+x.length,0),
    transformed:OFFICIAL_MODEL?.transformed_features.length,
    animals:S.animals.map(a=>({name:a.name,risk:risk(a),x:officialFeatures(a),
      deltas:explainDeltas(a)}))})''')
  R['model-loaded']=meta['loaded'] and meta['trees']==109 and meta['nodes']==6649 and meta['transformed']==169
  parity=[]
  for a in meta['animals']:
      expected=py_risk(a['x']); parity.append(abs(expected-a['risk']))
      print(a['name'],round(a['risk'],6),'parity_err',f"{abs(expected-a['risk']):.3e}",
            'deltas',[(d['label'],round(d['delta'],4)) for d in a['deltas']])
  R['seed-parity']=max(parity)<1e-12
  R['risk-range']=all(0<a['risk']<1 for a in meta['animals'])
  # random transformed-vector parity, incl. missing values
  rng=random.Random(42); vecs=[]
  for _ in range(25):
      v=[rng.choice([0,1]) if i>=41 else rng.uniform(0,120) for i in range(169)]
      if rng.random()<.5: v[rng.randrange(169)]=None
      vecs.append(v)
  js=pg.evaluate('''vecs=>vecs.map(x=>{let z=OFFICIAL_MODEL.baseline_prediction;
    for(const t of OFFICIAL_MODEL.trees)z+=_hgbTree(t,x);
    const c=OFFICIAL_MODEL.platt_calibration_mean_of_folds;
    return 1/(1+Math.exp(-(c.coef*z+c.intercept)))})''',vecs)
  err=max(abs(py_risk(v)-j) for v,j in zip(vecs,js)); print('random parity max err',err)
  R['random-parity']=err<1e-12
  for scr in ['today','evidence','donor','lab']:
      pg.evaluate(f"location.hash='#/{scr}'"); pg.wait_for_timeout(600)
      ov=pg.evaluate('document.documentElement.scrollWidth-innerWidth')
      R[f'overflow:{scr}']=ov<=0; print(scr,'overflow',ov)
  pg.evaluate("location.hash='#/evidence'"); pg.wait_for_timeout(700)
  txt=pg.evaluate("document.querySelector('#main').innerText")
  R['evidence-exact-label']='exact exported 109 HGB trees' in txt and 'median/mode' in txt
  pg.screenshot(path=str(ROOT/'audit/hgb-desktop-evidence.png'))
  pg.evaluate("location.hash='#/today'"); pg.wait_for_timeout(700)
  pg.screenshot(path=str(ROOT/'audit/hgb-desktop-today.png'))
  m=b.new_context(viewport={'width':390,'height':844}).new_page(); merr=[]
  m.on('pageerror',lambda e:merr.append(str(e)))
  m.goto(BASE+"#/evidence",wait_until='domcontentloaded'); m.wait_for_timeout(1100)
  R['mobile-overflow']=m.evaluate('document.documentElement.scrollWidth-innerWidth')<=0
  R['mobile-model']=m.evaluate('!!OFFICIAL_MODEL && OFFICIAL_MODEL.trees.length===109')
  m.screenshot(path=str(ROOT/'audit/hgb-mobile-evidence.png'))
  R['console-errors']=not [e for e in errors+merr if 'ViewTransition' not in e]
  print(json.dumps(R,indent=1)); print('errors',errors+merr)
  assert all(R.values()), R
finally:
  srv.terminate()
