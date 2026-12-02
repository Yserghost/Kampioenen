#!/usr/bin/env python3
"""Test van de installeerbare app (PWA). Start eerst een lokale server die de map van het spel onder /Kampioenen/ aanbiedt:
  mkdir -p /tmp/site && ln -sfn "$PWD" /tmp/site/Kampioenen && python3 -m http.server 8123 --directory /tmp/site
Gebruik: python tests/pwa_test.py [url]"""
import asyncio, sys, json, os, re
from playwright.async_api import async_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8123/Kampioenen/'
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
async def main():
    r = {}; ok = True
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width': 412, 'height': 915}); pg = await ctx.new_page()
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.evaluate("()=>navigator.serviceWorker.ready.then(()=>true)"); await pg.wait_for_timeout(1500); await pg.reload(); await pg.wait_for_timeout(800)
        r['beheerd'] = await pg.evaluate("()=>!!navigator.serviceWorker.controller")
        cdp = await ctx.new_cdp_session(pg)
        inst = await cdp.send('Page.getInstallabilityErrors'); r['installeerbaar'] = not inst.get('installabilityErrors'); r['fouten_installatie'] = inst.get('installabilityErrors')
        man = await cdp.send('Page.getAppManifest'); m = json.loads(man.get('data') or '{}'); r['manifest'] = {k: m.get(k) for k in ['name', 'short_name', 'display', 'orientation', 'start_url', 'scope']}
        # carrière opslaan, daarna offline herladen
        slot = await pg.evaluate("()=>{ const K=window.__K; K.newGame('BEL0','2026'); K._dbg.save(); return K.S.slot; }")
        await pg.wait_for_timeout(500); await ctx.set_offline(True); await pg.reload(); await pg.wait_for_timeout(800)
        r['offline'] = await pg.evaluate("""(slot)=>{ const K=window.__K; if(!K) return false; const menu=!document.getElementById('sMenu').classList.contains('hidden'); const ok=K.load(slot); return menu && ok && !!K.S; }""", slot)
        await ctx.set_offline(False)
        # nieuwe versie: andere cacheversie in sw.js → updatebalk → tikken → nieuwe versie actief, carrière nog aanwezig
        swp = os.path.join(ROOT, 'sw.js'); orig = open(swp, encoding='utf-8').read()
        open(swp, 'w', encoding='utf-8').write(re.sub(r"kampioenen-[0-9a-z]+'", "kampioenen-testupdate'", orig, count=1))
        try:
            await pg.evaluate("()=>navigator.serviceWorker.getRegistration().then(r=>r.update())"); await pg.wait_for_timeout(2500)
            r['updatebalk'] = await pg.evaluate("()=>{ const b=document.getElementById('updBar'); return !!b && !b.classList.contains('hidden'); }")
            if r['updatebalk']:
                async with pg.expect_navigation(): await pg.click('#updBar')
                await pg.wait_for_timeout(800)
            r['nieuwe_cache'] = await pg.evaluate("()=>caches.keys().then(k=>k.join(','))")
            r['carriere_bewaard'] = await pg.evaluate("(slot)=>window.__K.slotList().some(x=>x.id===slot) && window.__K.load(slot)", slot)
        finally:
            open(swp, 'w', encoding='utf-8').write(orig)
        await b.close()
    ok = r['beheerd'] and r['installeerbaar'] and r['offline'] and r['updatebalk'] and 'testupdate' in r['nieuwe_cache'] and r['carriere_bewaard'] and not errs
    print(json.dumps(r, ensure_ascii=False, indent=1)); print('fouten:', errs[:3]); print('GESLAAGD' if ok else 'MISLUKT'); raise SystemExit(0 if ok else 1)
asyncio.run(main())
