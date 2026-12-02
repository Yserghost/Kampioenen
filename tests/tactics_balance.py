#!/usr/bin/env python3
"""Balanstest tactiek: per combinatie van stijlen 500 wedstrijden (helft thuis, helft uit) tussen twee even sterke ploegen
en tussen een sterke en een zwakke ploeg. Meet punten per wedstrijd en het effect omgerekend naar punten ploegsterkte.
Gebruik: python tests/tactics_balance.py"""
import asyncio, os, json, sys
from playwright.async_api import async_playwright
URL = 'file://' + os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'index.html'))
N = int(sys.argv[1]) if len(sys.argv) > 1 else 500
JS = """(N)=>{ const K=window.__K; K.newGame('ENG0','live'); const S=K.S, CL=K.CL, L=S.lg[CL[S.club].lg]; K._dbg.nosave(true);
  const ids=L.clubs.filter(id=>id!==S.club).map(id=>[id,K.teamStr(id)]).sort((a,b)=>b[1]-a[1]);
  let eq=null, sw=null; for(let i=0;i<ids.length-1 && !eq;i++){ if(Math.abs(ids[i][1]-ids[i+1][1])<0.8) eq=[ids[i],ids[i+1]]; }
  for(let i=0;i<ids.length && !sw;i++) for(let j=i+1;j<ids.length;j++){ const d=ids[i][1]-ids[j][1]; if(d>=6 && d<=9){ sw=[ids[i],ids[j]]; break; } }
  const K8=K.TSTK, out={};
  /* stijl a tegen stijl b: de helft van de wedstrijden speelt ploeg A met a, de andere helft ploeg B met a (verschil in spelers valt weg); helft thuis, helft uit */
  function one(X,Y,a,b,n0){ const f={}; f[X[0]]=K.tacFromStyle(a); f[Y[0]]=K.tacFromStyle(b); K.tacForce(f); let pts=0, rat=0, base=0; for(let n=0;n<n0;n++){ const home=n%2===0, h=home?X[0]:Y[0], aw=home?Y[0]:X[0], m=K.tacMult(h,aw), r=K.simMatch(h,aw), g1=home?r.sc[0]:r.sc[1], g2=home?r.sc[1]:r.sc[0]; pts+=g1>g2?3:(g1===g2?1:0); rat+=Math.log(home?m[0]/m[1]:m[1]/m[0]); } return {pts:pts, rat:rat}; }
  function run(A,B){ const res={}; K8.forEach(a=>{ res[a]={}; K8.forEach(b=>{ const x=one(A,B,a,b,N/2), y=one(B,A,a,b,N/2); const ratio=Math.exp((x.rat+y.rat)/N), s=(A[1]+B[1])/2; res[a][b]={ppgA:+(x.pts/(N/2)).toFixed(2), ppgB:+(y.pts/(N/2)).toFixed(2), pts:+(s*(Math.pow(ratio,1/6)-1)).toFixed(2)}; }); }); K.tacForce(null); return res; }
  out.even={teams:[CL[eq[0][0]].n+' '+eq[0][1].toFixed(1), CL[eq[1][0]].n+' '+eq[1][1].toFixed(1)], m:run(eq[0],eq[1])};
  out.sw={teams:[CL[sw[0][0]].n+' '+sw[0][1].toFixed(1), CL[sw[1][0]].n+' '+sw[1][1].toFixed(1)], m:run(sw[0],sw[1])};
  return out; }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        out = await pg.evaluate(JS, N); await b.close()
    K8 = list(out['even']['m'].keys()); ok = not errs
    for sc in ['even', 'sw']:
        M = out[sc]['m']; print('\n==', sc, out[sc]['teams'], '(rij = stijl ploeg A, kolom = stijl ploeg B; effect in punten ploegsterkte voor A)')
        print('        ' + ' '.join(f'{k:>6}' for k in K8))
        mx = 0
        for a in K8:
            print(f'{a:>7} ' + ' '.join(f"{M[a][b]['pts']:>6.2f}" for b in K8)); mx = max(mx, max(abs(M[a][b]['pts']) for b in K8))
        print('punten per wedstrijd van de stijl in de rij (sterke ploeg / zwakke ploeg):', ', '.join(f"{a} {M[a]['gebal']['ppgA']}/{M[a]['gebal']['ppgB']}" for a in K8))
        avg = {a: sum(M[a][b]['pts'] for b in K8) / len(K8) for a in K8}
        worst = {a: min(M[a][b]['pts'] for b in K8) for a in K8}
        print('gemiddeld effect per stijl:', json.dumps({a: round(v, 2) for a, v in avg.items()}))
        print('slechtste matchup per stijl:', json.dumps({a: round(v, 2) for a, v in worst.items()}))
        print('grootste effect:', round(mx, 2))
        dominant = [a for a in K8 if worst[a] >= 0 and a != 'gebal' and all(M[a][b]['pts'] >= M[c][b]['pts'] - 1e-9 for b in K8 for c in K8)]
        ok = ok and mx <= 4.5 and not dominant
        print('altijd de beste stijl:', dominant or 'geen')
    print('\nfouten:', errs[:3]); print('GESLAAGD' if ok else 'MISLUKT'); raise SystemExit(0 if ok else 1)
asyncio.run(main())
