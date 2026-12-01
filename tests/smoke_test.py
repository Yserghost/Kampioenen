#!/usr/bin/env python3
"""Rooktest: laadt index.html, start een carrière, speelt een volledig seizoen en opent alle schermen.
Vereist: pip install playwright && python -m playwright install chromium
Gebruik: python tests/smoke_test.py"""
import asyncio, os, json
from playwright.async_api import async_playwright
URL = 'file://' + os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'index.html'))
SCREENS = ['dash','team','roles','train','youth','search','results','trf','sched','table','stats','world','coef','scouts','club','trophy','inbox','editor','intl','rank','profile','contracts','history']
async def run(w, h):
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': w, 'height': h})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        r = await pg.evaluate("""()=>{ const K=window.__K; K.newGame('BEL0','live'); const s=K.S.season; let n=0;
            K._dbg.nosave(true); while(n<90){ if(!K.myFixture()) break; K.simOne(); n++; if(K.S.season!==s) break; } K._dbg.nosave(false);
            document.getElementById('sMenu').classList.add('hidden'); document.getElementById('sGame').classList.remove('hidden');
            return {matches:n, season:K.S.season}; }""")
        for v in SCREENS:
            await pg.evaluate(f"window.__K.go('{v}')")
        r['nt'] = await pg.evaluate("""()=>{ const K=window.__K; K._dbg.nosave(true); K.takeNT('BEL'); let n=0, intl=0; while(n<40){ const f=K.myFixture(); if(!f) break; if(f.intl) intl++; K.simOne(); n++; } K._dbg.nosave(false); return {weeks:n, intl:intl, job:K.S.job}; }""")
        for v in ['dash','squad','team','intl','rank','profile','inbox']:
            await pg.evaluate(f"window.__K.go('{v}')")
        await b.close()
        return r, errs
async def main():
    ok = True
    for (w, h) in [(412, 915), (915, 412)]:
        r, errs = await run(w, h)
        print(f'{w}x{h}:', json.dumps(r), 'fouten:', errs[:3]); ok = ok and not errs and r['matches'] > 30 and r['nt']['intl'] > 0
    print('GESLAAGD' if ok else 'MISLUKT'); raise SystemExit(0 if ok else 1)
asyncio.run(main())
