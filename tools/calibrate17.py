"""Kalibratie Opdracht 17: lange carrières automatisch spelen vanaf de laagste Belgische divisie.
Gebruik: python tools/calibrate17.py [aantal carrières] [seizoenen]. Elke zomer wordt de beste jobaanbieding aanvaard als die club sterker is."""
import asyncio, json, sys
from playwright.async_api import async_playwright
N=int(sys.argv[1]) if len(sys.argv)>1 else 4; SEAS=int(sys.argv[2]) if len(sys.argv)>2 else 30
JS=r"""async ([idx, seas])=>{ const K=window.__K; K.profZero(); K.setRF(false); K.newGame('BEL3'+idx,'2026'); K._dbg.nosave(true); const log=[];
  for(let s=0;s<seas;s++){ const s0=K.S.season, club=K.S.club; let n=0, bought=0; while(K.S.season===s0 && n<400){ if(K.S.job==='club' && K.winInfo().open && bought<4 && (n%3===0)) bought+=K.botBuy(2); K.simOne(); n++; }
    const lbl=(s0)+'/'+String((s0+1)%100).padStart(2,'0'), tr=(K.S.trophies||[]).filter(t=>t.season===lbl).map(t=>t.n);
    const C=K.CL[club]; let took=null; const J=(K.S.jobs||[]).filter(o=>o.k==='club' && K.CL[o.id]).sort((a,b)=>K.CL[b.id].rep-K.CL[a.id].rep);
    if(J.length && K.CL[J[0].id].rep>=K.CL[K.S.club].rep+2 && K.S.job==='club'){ took=K.CL[J[0].id].n+' ('+K.CL[J[0].id].rep+')'; K.takeClub(J[0].id); }
    log.push({s:s+1, club:C?C.n:'?', rep:C?C.rep:0, lg:C?K.CL[club].lg:'', tp:K.prof().tp, lv:K.profLevel(), crep:Math.round(K.S.crep), tr:tr, offers:J.map(o=>K.CL[o.id].n+' '+K.CL[o.id].rep), took:took}); }
  return log; }"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); out=[]
        idxs=[0,5,10,15,3,8,12,1][:N]
        for i in idxs:
            pg=await b.new_page(); await pg.goto('file:///home/claude/Kampioenen/index.html'); await pg.wait_for_timeout(300)
            log=await pg.evaluate(JS, [i, SEAS]); out.append(log); await pg.close()
            print(json.dumps(log, ensure_ascii=False)); sys.stdout.flush()
        json.dump(out, open('/tmp/calib17.json','w'), ensure_ascii=False)
        await b.close()
asyncio.run(main())
