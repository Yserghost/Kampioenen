#!/usr/bin/env python3
"""Aanraaktest van Team management op een telefoon (has_touch): bank volledig zichtbaar, scrollen, slepen en twee keer tikken.
Gebruik: python tests/touch_test.py"""
import asyncio, os, json
from playwright.async_api import async_playwright
URL = 'file://' + os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'index.html'))

async def center(pg, sel, idx=0):
    return await pg.evaluate("""([s,i])=>{ const e=document.querySelectorAll(s)[i]; e.scrollIntoView({block:'center'}); const r=e.getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; }""", [sel, idx])

async def touch(cdp, kind, x=None, y=None):
    pts = [] if kind == 'touchEnd' else [{'x': x, 'y': y}]
    await cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': pts})

async def drag(pg, cdp, a, b, hold=350, steps=12):
    await touch(cdp, 'touchStart', *a); await pg.wait_for_timeout(hold)
    for i in range(1, steps + 1):
        await touch(cdp, 'touchMove', a[0] + (b[0] - a[0]) * i / steps, a[1] + (b[1] - a[1]) * i / steps); await pg.wait_for_timeout(16)
    await touch(cdp, 'touchEnd'); await pg.wait_for_timeout(500)

async def run(w, h):
    async with async_playwright() as p:
        br = await p.chromium.launch(); pg = await br.new_page(viewport={'width': w, 'height': h}, has_touch=True, is_mobile=True)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate("""()=>{ const K=window.__K; K.newGame('BEL0','live'); document.getElementById('sMenu').classList.add('hidden'); document.getElementById('sGame').classList.remove('hidden'); K.go('team'); const bb=document.querySelector('.n-benchbtn'); if(bb) bb.click(); }""")
        await pg.wait_for_timeout(400); cdp = await pg.context.new_cdp_session(pg); r = {}
        r['zichtbaar'] = await pg.evaluate("""()=>{ const g=[...document.querySelectorAll('.bench .grid')], vw=innerWidth; return g.every(x=>x.scrollWidth<=x.clientWidth+1) && [...document.querySelectorAll('.bench .tok')].every(t=>{ const b=t.getBoundingClientRect(); return b.left>=0 && b.right<=vw; }); }""")
        r['bank'] = await pg.evaluate("()=>document.querySelectorAll('.bench .tok').length")
        lu0 = await pg.evaluate("()=>JSON.stringify(window.__K.CL[window.__K.S.club].lineup||[])")
        # vegen over een spelersbolletje van de bank moet scrollen, niet slepen
        await pg.evaluate("()=>{ document.getElementById('gView').scrollTop=0; window.scrollTo(0,0); }")
        a = await pg.evaluate("()=>{ const r=document.querySelector('.bench .tok').getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; }")
        SC = "()=>document.getElementById('gView').scrollTop+window.scrollY+((document.querySelector('.n-drawer')||{}).scrollTop||0)"
        s0 = await pg.evaluate(SC)
        await touch(cdp, 'touchStart', *a)
        for i in range(1, 11):
            await touch(cdp, 'touchMove', a[0], a[1] - 25 * i); await pg.wait_for_timeout(16)
        await touch(cdp, 'touchEnd'); await pg.wait_for_timeout(500)
        s1 = await pg.evaluate(SC)
        r['scrollen'] = s1 > s0 + 40 and await pg.evaluate("()=>JSON.stringify(window.__K.CL[window.__K.S.club].lineup||[])") == lu0
        # slepen van de bank naar het veld (na een korte druk)
        pid = await pg.evaluate("()=>document.querySelectorAll('.bench .tok')[0].dataset.pid")
        a = await center(pg, '.bench .tok', 0); b = await pg.evaluate("()=>{ const t=[...document.querySelectorAll('.pitch .tok')].sort((x,y)=>x.getBoundingClientRect().top-y.getBoundingClientRect().top)[0], r=t.getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; }")
        if b[1] < 0 or b[1] > h:
            await pg.evaluate("()=>{ document.querySelector('.pitch .tok').scrollIntoView({block:'start'}); }"); a = await pg.evaluate("()=>{ const r=document.querySelectorAll('.bench .tok')[0].getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; }"); b = await pg.evaluate("()=>{ const r=document.querySelectorAll('.pitch .tok')[5].getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; }")
        await drag(pg, cdp, a, b)
        r['bank_naar_veld'] = await pg.evaluate(f"()=>window.__K.CL[window.__K.S.club].lineup.indexOf('{pid}')>=0")
        # slepen tussen bank en reserves
        nb = await pg.evaluate("()=>document.querySelectorAll('.bench .bx').length")
        if nb > 1:
            o0 = await pg.evaluate("()=>[...document.querySelectorAll('.bench .tok')].map(t=>t.dataset.pid).join(',')")
            await pg.evaluate("()=>document.querySelector('.bench').scrollIntoView({block:'start'})"); await pg.wait_for_timeout(100)
            a = await pg.evaluate("()=>{ const r=document.querySelector('.bench .bx:first-child .tok').getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; }"); b = await pg.evaluate("()=>{ const r=document.querySelector('.bench .bx:nth-child(2) .tok').getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; }")
            first = o0.split(',')[0]
            await drag(pg, cdp, a, b)
            r['bank_naar_reserves'] = await pg.evaluate(f"()=>[...document.querySelectorAll('.bench .bx:nth-child(2) .tok')].some(t=>t.dataset.pid==='{first}')")
            # twee keer tikken: reserve en wissel wisselen terug
            a = await center(pg, '.bench .bx:nth-child(2) .tok', 0)
            await pg.touchscreen.tap(*a); await pg.wait_for_timeout(250)
            b = await center(pg, '.bench .bx:first-child .tok', 0)
            await pg.touchscreen.tap(*b); await pg.wait_for_timeout(250)
            r['tikken'] = await pg.evaluate(f"()=>[...document.querySelectorAll('.bench .bx:first-child .tok')].some(t=>t.dataset.pid==='{first}')")
        await br.close()
        return r, errs

async def main():
    ok = True
    for (w, h) in [(390, 844), (412, 915)]:
        r, errs = await run(w, h)
        good = all(v for k, v in r.items() if k != 'bank') and not errs
        print(f'{w}x{h}:', json.dumps(r), 'fouten:', errs[:3]); ok = ok and good
    print('GESLAAGD' if ok else 'MISLUKT'); raise SystemExit(0 if ok else 1)
asyncio.run(main())
