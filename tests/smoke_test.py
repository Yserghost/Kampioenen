#!/usr/bin/env python3
"""Rooktest: laadt index.html, start een carrière, speelt een volledig seizoen en opent alle schermen.
Vereist: pip install playwright && python -m playwright install chromium
Gebruik: python tests/smoke_test.py"""
import asyncio, os, json
from playwright.async_api import async_playwright
URL = 'file://' + os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'index.html'))
SCREENS = ['dash','team','roles','train','youth','search','results','trf','sched','table','stats','world','coef','scouts','club','trophy','inbox','editor','intl','rank','profile','contracts','history','tactic']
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
        r['slot'] = await pg.evaluate("""()=>{ const K=window.__K, me=K.CL[K.S.club]; K.go('team'); const btn=document.querySelector('.flock'); me.form='5-4-1'; K.S.formLock=false; btn.click(); const locked=K.S.formLock; K.applyBestXI(); const kept=me.form==='5-4-1'; K.S.formLock=false; K.applyBestXI();
            K.go('club'); K.openFacBox('train'); const box=!!document.querySelector('#mBody .faccmp'); document.getElementById('mBox').classList.add('hidden'); K.go('train');
            return locked && kept && box && document.querySelectorAll('.trc').length>10; }""")
        r['tactiek'] = await pg.evaluate("""()=>{ const K=window.__K; K.go('tactic'); const n=document.querySelectorAll('.tacst').length; document.querySelectorAll('.tacst')[3].click(); const ok1=K.S.tac.st==='cnt'; K.openFormPick(); const groups=document.querySelectorAll('#mBody .fgh').length, forms=document.querySelectorAll('#mBody .fgrid .btnb').length; document.getElementById('mBox').classList.add('hidden'); K.go('dash'); K.go('team'); return n===8 && ok1 && groups===3 && forms>=23; }""")
        r['nt'] = await pg.evaluate("""()=>{ const K=window.__K; K._dbg.nosave(true); K.takeNT('BEL'); let n=0, intl=0; while(n<40){ const f=K.myFixture(); if(!f) break; if(f.intl) intl++; K.simOne(); n++; } K._dbg.nosave(false); return {weeks:n, intl:intl, job:K.S.job}; }""")
        for v in ['dash','squad','team','intl','rank','profile','inbox']:
            await pg.evaluate(f"window.__K.go('{v}')")
        await b.close()
        return r, errs
async def run_bids(w, h):
    """Biedingen: info-regel, venster vanaf het startscherm, spelerskaart, tabblad Biedingen en Nieuws."""
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': w, 'height': h})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        r = await pg.evaluate(r"""()=>{ const K=window.__K; K.newGame('BEL0','live'); K._dbg.nosave(true); let n=0; while(n<40 && !K.S.offers.length){ K.simOne(); n++; } K._dbg.nosave(false);
            document.getElementById('sMenu').classList.add('hidden'); document.getElementById('sGame').classList.remove('hidden'); K.go('dash');
            const L=K.bidList(), rows=document.querySelectorAll('.bidrow').length, re=/^(Last minute: )?.+ biedt \u20ac[\d,]+( mln|k)? voor .+ \u00b7 [A-Z]{2} \u00b7 \d+ \u00b7 pot\. [\d?-]+ \u00b7 \d+ jaar \u00b7 waarde \u20ac/;
            return {offers:L.length, rows:rows, all:!!document.querySelector('.bidall'), alerts:document.querySelectorAll('#gView .hm-al').length, text:L.length?K.bidText(L[0]):'', fmt:L.every(o=>re.test(K.bidText(o)))}; }""")
        ok = r['offers'] > 0 and r['rows'] == min(3, r['offers']) and r['all'] == (r['offers'] > 3) and r['alerts'] == 0 and r['fmt']
        if r['offers']:
            await pg.click('.bidrow'); await pg.wait_for_timeout(150)
            r['venster'] = await pg.evaluate("()=>Array.from(document.querySelectorAll('#mBody .bidbtns button')).map(b=>b.textContent)")
            await pg.click('#mBody .bname'); await pg.wait_for_timeout(150)
            r['kaart'] = await pg.evaluate("()=>!!document.querySelector('#mBody .pcard')")
            await pg.evaluate("()=>{ document.getElementById('mBox').classList.add('hidden'); const K=window.__K; K.go('dash'); }")
            await pg.click('.bidrow'); await pg.wait_for_timeout(150); n0 = await pg.evaluate("()=>window.__K.bidList().length")
            await pg.click('#mBody .bidbtns .red'); await pg.wait_for_timeout(150)
            r['weigeren'] = await pg.evaluate(f"()=>window.__K.bidList().length==={n0}-1")
            r['tab'] = await pg.evaluate("()=>{ const K=window.__K; K.go('trf'); document.querySelector('.ttabs button:nth-child(2)').click(); return document.querySelectorAll('.bidtab').length===K.bidList().length; }")
            r['nieuws'] = await pg.evaluate("()=>{ window.__K.go('inbox'); return document.querySelectorAll('#gView .innews').length>0; }")
            r['bolletje'] = await pg.evaluate("()=>{ window.__K.go('dash'); return document.querySelectorAll('.hm-dot').length>0; }")
            ok = ok and r['venster'] == ['Aanvaarden', 'Meer vragen (+25%)', 'Weigeren'] and r['kaart'] and r['weigeren'] and r['tab'] and r['nieuws'] and r['bolletje']
        await b.close()
        return ok, r, errs
async def main():
    ok = True
    for (w, h) in [(412, 915), (915, 412)]:
        r, errs = await run(w, h)
        print(f'{w}x{h}:', json.dumps(r), 'fouten:', errs[:3]); ok = ok and not errs and r['matches'] > 30 and r['nt']['intl'] > 0 and r['slot'] and r['tactiek']
        bok, br, berrs = await run_bids(w, h)
        print(f'{w}x{h} biedingen:', json.dumps(br, ensure_ascii=False), 'fouten:', berrs[:3]); ok = ok and bok and not berrs
    print('GESLAAGD' if ok else 'MISLUKT'); raise SystemExit(0 if ok else 1)
asyncio.run(main())
