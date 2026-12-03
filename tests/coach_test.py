"""Opdracht 17 (Versie 13): profiel op nul, geen dubbele punten, stunt-vermenigvuldiger, bondscoach vrij, jobaanbiedingen boven het profielniveau."""
import asyncio, json
from playwright.async_api import async_playwright
URL = 'file:///home/claude/Kampioenen/index.html'
async def main():
    ok = True; r = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width': 412, 'height': 915}); pg = await ctx.new_page()
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ localStorage.setItem('kampioenen_profile', JSON.stringify({v:1, name:'Jordy', tp:777, prizes:[{n:'oud'}], goals:[{t:'oud'}], careers:[]})); }")
        await pg.reload(); await pg.wait_for_timeout(800)
        r['reset'] = await pg.evaluate("()=>{ const P=window.__K.prof(); return {v:P.v, tp:P.tp, prizes:P.prizes.length, goals:P.goals.length, name:P.name}; }")
        ok = ok and r['reset']['v'] == 2 and r['reset']['tp'] == 0 and r['reset']['prizes'] == 0 and r['reset']['goals'] == 0
        r['punten'] = await pg.evaluate(r"""()=>{ const K=window.__K; K.newGame('BEL20','2026'); const L=K.S.lg[K.CL[K.S.club].lg], ids=L.clubs.slice().sort((a,b)=>K.CL[b].rep-K.CL[a].rep);
            const lbl=(K.S.season)+'/'+String((K.S.season+1)%100).padStart(2,'0'); K.S.trophies=[{n:'Kampioen Challenger Pro League', season:lbl}]; const t0=K.prof().tp; K.addTP(10,'Promotie met X','Promotie naar de Jupiler Pro League'); const promo=K.prof().tp-t0;
            K.S.club=ids[0]; const strong=K.tpForPrize('Kampioen Challenger Pro League'); K.S.club=ids[ids.length-1]; const weak=K.tpForPrize('Kampioen Challenger Pro League');
            K.S.trophies=[]; K.S.club=ids[ids.length-1]; const t1=K.prof().tp; K.addTP(10,'Promotie met X','Promotie naar de Jupiler Pro League'); const promo2=K.prof().tp-t1;
            return {promoNaTitel:promo, promoZonderTitel:promo2, sterkste:strong.n, zwakste:weak.n, sm:[strong.sm, weak.sm]}; }""")
        ok = ok and r['punten']['promoNaTitel'] == 0 and r['punten']['promoZonderTitel'] > 0 and r['punten']['sterkste'] < r['punten']['zwakste']
        r['jobs'] = await pg.evaluate(r"""()=>{ const K=window.__K; K.profZero(); K.newGame('BEL30','2026'); K.S.crep=95; let above=0, n=0; for(let i=0;i<20;i++){ K.jobOffers(true,true).forEach(o=>{ if(o.k==='club'){ n++; if(!K.clubUnlocked(o.id)) above++; } }); } return {offers:n, boven_niveau:above, level:K.profLevel()}; }""")
        ok = ok and r['jobs']['boven_niveau'] > 0
        await pg.goto(URL); await pg.wait_for_timeout(400)
        await pg.click('.n-mnew'); await pg.wait_for_timeout(300)
        await pg.click('.n-tline button:has-text("2026")'); await pg.wait_for_timeout(200)
        await pg.click('.n-ngo'); await pg.wait_for_timeout(300)
        await pg.click('.n-ct:not(.locked) >> nth=0'); await pg.wait_for_timeout(300)
        r['lvtekst'] = await pg.evaluate("()=>document.querySelector('#stBody .n-nglv').textContent")
        await pg.click('.n-ngh .n-bk'); await pg.wait_for_timeout(300)
        await pg.click('.n-ntb'); await pg.wait_for_timeout(300)
        r['landen'] = await pg.evaluate("()=>({knoppen:document.querySelectorAll('#stBody .pick button').length})")
        ok = ok and r['landen']['knoppen'] >= 50 and '½ ★' in r['lvtekst']
        await b.close()
    print(json.dumps(r, ensure_ascii=False), 'fouten:', errs[:3]); ok = ok and not errs
    print('GESLAAGD' if ok else 'MISLUKT'); raise SystemExit(0 if ok else 1)
asyncio.run(main())
