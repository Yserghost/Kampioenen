"""Echte toekomstige spelers (Versie 12): start 1997 aan/uit tot 2004, start 2014, gestopte spelers verdwijnen."""
import asyncio, json
from playwright.async_api import async_playwright
URL = 'file:///home/claude/Kampioenen/index.html'
async def run(era, rf, until):
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 412, 'height': 915})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        r = await pg.evaluate(r"""([era, rf, until])=>{ const K=window.__K; K.setRF(rf); K.newGame('ENG0', era);
            const P0=Object.values(K.PL), h=P0.find(x=>x.n==='Henry' && x.nat==='FRA'), start={rf:K.S.rf, henry:h?[h.ovr,h.pot]:null, mbappe:P0.filter(x=>x.n==='Mbappé').map(x=>x.age+' '+(x.club&&K.CL[x.club].n)), messi:P0.filter(x=>x.n==='Messi').length};
            K._dbg.nosave(true); let n=0; while(K.S.season<until && n<5000){ K.simOne(); n++; } K._dbg.nosave(false);
            const P=Object.values(K.PL), m=P.filter(x=>x.n==='Messi' && x.nat==='ARG');
            return {start:start, season:K.S.season, messi:m.map(x=>({age:x.age, pot:x.pot, ovr:x.ovr, club:x.club&&K.CL[x.club].n})), cr:P.filter(x=>x.nat==='POR' && /Ronaldo$/.test(x.n) && Math.abs((K.S.season-x.age)-1985)<=1).length,
              mbappe:P.filter(x=>x.n==='Mbappé' && x.nat==='FRA').map(x=>x.age+' '+(x.club&&K.CL[x.club].n)), oldFree:P.filter(x=>!x.club && !x.nto && !x.pre && x.age>=34).length}; }""", [era, rf, until])
        await b.close(); return r, errs
async def main():
    ok = True
    r, e = await run('1997', True, 2004); print('1997 aan:', json.dumps(r, ensure_ascii=False), e[:2])
    m = r['messi']; ok = ok and not e and len(m) == 1 and m[0]['age'] in (16, 17) and m[0]['club'] == 'FC Barcelona' and 92 <= m[0]['pot'] <= 96 and r['cr'] == 1 and r['start']['henry'][1] > r['start']['henry'][0] and r['oldFree'] == 0
    r, e = await run('1997', False, 2004); print('1997 uit:', json.dumps(r, ensure_ascii=False), e[:2])
    ok = ok and not e and not r['messi'] and r['start']['rf'] is False
    r, e = await run('2014', True, 2016); print('2014 aan:', json.dumps(r, ensure_ascii=False), e[:2])
    ok = ok and not e and not r['start']['mbappe'] and len(r['mbappe']) == 1 and r['start']['messi'] == 1 and len(r['messi']) == 1
    print('GESLAAGD' if ok else 'MISLUKT'); raise SystemExit(0 if ok else 1)
asyncio.run(main())
