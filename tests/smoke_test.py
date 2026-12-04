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
            K.go('club'); K.openFacBox('train'); const box=!!document.querySelector('#mBody .faccmp') || !!document.querySelector('.n-sheet .n-fxr'); document.getElementById('mBox').classList.add('hidden'); K.sheetClose(); K.go('train');
            return locked && kept && box && document.querySelectorAll('.trc, .n-trr').length>10; }""")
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
        r = await pg.evaluate(r"""()=>{ const K=window.__K; K.newGame('BEL0','2026'); K._dbg.nosave(true); let n=0; while(n<40 && !K.S.offers.length){ K.simOne(); n++; } K._dbg.nosave(false);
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
            r['tab'] = await pg.evaluate("()=>{ const K=window.__K; K.go('trf'); [...document.querySelectorAll('.n-trtabs button')].find(x=>x.textContent.startsWith('Biedingen')).click(); return document.querySelectorAll('.bidtab').length===K.bidList().length; }")
            r['nieuws'] = await pg.evaluate("()=>{ window.__K.go('inbox'); return document.querySelectorAll('#gView .innews').length>0; }")
            r['bolletje'] = await pg.evaluate("()=>{ window.__K.go('dash'); return document.querySelectorAll('.hm-dot').length>0; }")
            ok = ok and r['venster'] == ['Aanvaarden', 'Meer vragen (+25%)', 'Weigeren'] and r['kaart'] and r['weigeren'] and r['tab'] and r['nieuws'] and r['bolletje']
        await b.close()
        return ok, r, errs
AUDIT = r"""(name)=>{ const out={name:name, small:[], cut:[]}; const vis=e=>{ const r=e.getBoundingClientRect(); return r.width>0 && r.height>0 && r.bottom>0 && r.top<innerHeight && r.right>0 && r.left<innerWidth; };
  document.querySelectorAll('body *').forEach(e=>{ if(e.closest('svg') || ['SCRIPT','STYLE','INPUT','SELECT','OPTION','TEXTAREA','svg'].includes(e.tagName) || e.closest('.hidden')) return; if(!vis(e)) return; const cs=getComputedStyle(e); if(cs.visibility==='hidden' || cs.display==='none' || +cs.opacity===0) return;
    const txt=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join('');
    if(txt && parseFloat(cs.fontSize)<14) out.small.push(e.className+': '+txt.slice(0,24)+' '+cs.fontSize);
    if(txt && (cs.overflowX==='hidden' || cs.overflow==='hidden' || cs.textOverflow==='ellipsis') && e.scrollWidth>e.clientWidth+1) out.cut.push(e.className+': '+txt.slice(0,24)); });
  out.cards=document.querySelectorAll('svg.fcard').length; out.avs=document.querySelectorAll('.n-av svg').length; return out; }"""
async def run_kopen(w, h):
    """KOPEN-zoekscherm: echte detailposities, Wil komen, positiefilter CA, filters bovenaan, compacte rijen, Vrije spelers."""
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': w, 'height': h})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        r0 = await pg.evaluate(r"""()=>{ const K=window.__K; localStorage.setItem('kampioenen_wil','1');
            K.newGame('ENG0','live'); const kane=Object.values(K.PL).find(x=>x.n==='Kane' && x.nat==='ENG');
            K.newGame('ENG40','2026'); K._dbg.nosave(true); document.getElementById('sMenu').classList.add('hidden'); document.getElementById('sGame').classList.remove('hidden'); K.go('trf'); return kane?kane.det:null; }""")
        await pg.wait_for_timeout(400)
        r = await pg.evaluate(r"""()=>{ const rows=[...document.querySelectorAll('.krow')], f=rows[0].getBoundingClientRect(), m=document.querySelector('.kcnt > span').textContent.match(/([\d.]+) spelers? · ([\d.]+) wil/);
            return {first:Math.round(f.top), maxh:Math.max(...rows.map(e=>e.getBoundingClientRect().height)), vis:rows.filter(e=>{ const q=e.getBoundingClientRect(); return q.bottom<=innerHeight-70; }).length,
              allWill:rows.every(e=>!e.classList.contains('no')), tot:m?+m[1].replace(/\./g,''):0, will:m?+m[2].replace(/\./g,''):0}; }""")
        r['kane'] = r0
        async def sheet(): 
            await pg.click('.kfil'); await pg.wait_for_timeout(250)
        await sheet(); await pg.click('.n-sheet .kwill'); await pg.wait_for_timeout(200)
        r['nietWil'] = await pg.evaluate("()=>document.querySelectorAll('.krow.no').length>0 && localStorage.getItem('kampioenen_wil')==='0'")
        await pg.click('.n-sheet .kwill'); await pg.wait_for_timeout(200)
        await pg.click('.n-sheet .n-fpos .kp.CA'); await pg.wait_for_timeout(200)
        await pg.click('.n-sheet .kshow'); await pg.wait_for_timeout(300)
        r['CA'] = await pg.evaluate("()=>{ const b=[...document.querySelectorAll('.krow .pb')].map(e=>e.textContent); return b.length>0 && b.every(x=>x==='CA') && document.querySelectorAll('.kact .kchip').length===1; }")
        await pg.click('.kact .kchip'); await pg.wait_for_timeout(200)
        await sheet(); r['open'] = await pg.evaluate("()=>!!document.querySelector('.n-sheet .kwis') && !!document.querySelector('.n-sheet .n-sv.save') && document.querySelectorAll('.n-sheet .n-fsel').length>=8")
        await pg.select_option('.n-sheet .n-fsel:nth-child(2) select', '2'); await pg.wait_for_timeout(300)
        await pg.click('.n-sheet .kshow'); await pg.wait_for_timeout(300)
        r['blad'] = await pg.evaluate("()=>{ const a=[...document.querySelectorAll('.krow .nm small')].map(e=>+(e.textContent.match(/(\\d+) j/)||[0,99])[1]); return document.querySelector('.kfil').textContent.indexOf('\u00b7 1')>0 && document.querySelectorAll('.kact .kchip').length===1 && a.length>0 && a.every(x=>x<=21); }")
        await sheet(); await pg.click('.n-sheet .n-sv.save'); await pg.wait_for_timeout(250)
        r['bewaard'] = await pg.evaluate("()=>{ const a=JSON.parse(localStorage.getItem('kampioenen_zoek')||'[]'); return a.length>=1 && document.querySelectorAll('.n-sheet .n-sv.star').length===a.length && document.querySelector('.n-sheet .n-sv.star.on')!==null; }")
        await pg.evaluate("()=>{ localStorage.removeItem('kampioenen_zoek'); window.__K.sheetClose(); }"); await pg.wait_for_timeout(200)
        await pg.click('.kact .kchip'); await pg.wait_for_timeout(200)
        r['weg'] = await pg.evaluate("()=>document.querySelector('.kfil').textContent.indexOf('\u00b7')<0 && !document.querySelector('.kact')")
        r['buitenk'] = await pg.evaluate("()=>{ [...document.querySelectorAll('.n-trtabs button')].find(x=>x.textContent==='Vrije spelers').click(); const rows=[...document.querySelectorAll('.krow')]; return rows.length>0 && rows.every(e=>e.getBoundingClientRect().height<=60) && !!document.querySelector('.kfil'); }")
        ok = r['kane'] == 'CA' and r['maxh'] <= 60 and r['allWill'] and 0 < r['will'] <= r['tot'] and r['nietWil'] and r['CA'] and r['open'] and r['blad'] and r['bewaard'] and r['weg'] and r['buitenk']
        if w < 500: ok = ok and r['first'] < 230 and r['vis'] >= 8
        await b.close()
        return ok, r, errs
async def run_v14(w, h):
    """Nieuwe stijl (Versie 14) rechtop: Home, Transfers, Team en Wedstrijd. Geen afgekapte tekst, niets onder 14 px, kaarten en gezichtjes getekend."""
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': w, 'height': h})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300); A = []
        async def audit(name):
            await pg.wait_for_timeout(250); A.append(await pg.evaluate(AUDIT, name))
        async def playthrough():
            if await pg.evaluate("()=>!document.getElementById('mBox').classList.contains('hidden')"):
                bt = await pg.query_selector('#mBody button:has-text("Toch spelen")')
                if bt: await bt.click(); await pg.wait_for_timeout(200)
        await pg.evaluate("""()=>{ const K=window.__K; K.newGame('BEL0','2026'); const id=Object.keys(K.CL).find(k=>K.CL[k].n==='Club Brugge'); K.newGame(id,'2026'); K._dbg.nosave(true);
            document.getElementById('sMenu').classList.add('hidden'); document.getElementById('sGame').classList.remove('hidden'); for(let i=0;i<3;i++) K.simOne(); K.go('dash'); }""")
        r = {}
        await audit('home'); r['home'] = await pg.evaluate("()=>!!document.querySelector('.n-ban') && document.querySelectorAll('.n-tl').length===9 && !!document.querySelector('.n-go') && !!document.querySelector('.n-strip') && document.querySelectorAll('.n-bars button').length===3")
        await pg.evaluate("()=>window.__K.go('trf')"); await audit('kopen')
        for t in ['Verkopen', 'Biedingen', 'Huren', 'Volglijst']:
            await pg.evaluate(f"()=>[...document.querySelectorAll('.n-trtabs button')].find(x=>x.textContent.startsWith('{t}')).click()"); await audit(t.lower())
        r['blad'] = await pg.evaluate(r"""()=>{ const K=window.__K, S=K.S; const p=Object.values(K.PL).filter(x=>x.club && x.club!==S.club && !x.nto && x.ovr>70 && x.ovr<78 && K.CL[x.club] && !K.CL[x.club].nt)[0]; K.trfSheet(p.id,'buy');
            const rng=document.querySelector('.n-bidb .n-rng'); if(!rng) return {err:'geen schuif'}; rng.value=85; rng.dispatchEvent(new Event('input')); const amt=Math.round(p.val*0.85/10000)*10000, want=Math.round(K.bidChance(p,amt)*100), shown=+(document.querySelector('.n-bidb .ch').textContent.match(/\d+/)||[-1])[0];
            rng.value=160; rng.dispatchEvent(new Event('input')); const over=Math.round(p.val*1.6/10000)*10000>S.money, dis=document.querySelector('.n-brow .n-gbtn').disabled;
            return {kans:want===shown, budget:over?dis:true, vergelijk:document.querySelectorAll('.n-cmp .r').length===6, sterren:document.querySelectorAll('.n-scout .st i').length===5, waarde:!!document.querySelector('.n-val'), volg:!!document.querySelector('.n-brow .n-obtn')}; }""")
        await audit('spelersblad'); await pg.evaluate("()=>window.__K.sheetClose()")
        r['contract'] = await pg.evaluate("""()=>{ const K=window.__K, p=K.PL[K.CL[K.S.club].pl[0]]; K.trfCel(p,'buy'); const ok=!!document.querySelector('.n-cel .paper .sig path') && !!document.querySelector('.n-cel svg.fcard'); document.querySelector('.n-cel').click(); return ok; }""")
        await pg.wait_for_timeout(400); r['contract'] = r['contract'] and await pg.evaluate("()=>!document.querySelector('.n-cel')")
        r['waarde'] = await pg.evaluate("""()=>{ const K=window.__K; for(let i=0;i<7;i++) K.vhRecord(); const V=K.S.vh, ps=Object.values(K.PL), hi=ps.find(p=>p.ovr>=70 && p.club), lo=ps.find(p=>p.ovr<60 && p.club); const n=x=>+x.id.slice(1); return V.s.length===4 && V.s.every(s=>s.charAt(n(hi))!=='.' && (s.charAt(n(lo))||'.')==='.'); }""")
        await pg.evaluate("()=>{ window.__K.S.vh={s:[]}; window.__K.go('team'); }"); await audit('team')
        await pg.click('.n-benchbtn'); await audit('bank')
        r['team'] = await pg.evaluate("()=>document.querySelectorAll('.n-pitch .tok svg.fcard').length===11 && document.querySelectorAll('.n-drawer .bench .tok').length>5 && document.querySelectorAll('.n-pitch .en').length===11")
        await pg.evaluate("()=>window.__K.go('selectie')"); await audit('selectie')
        await pg.evaluate("()=>window.__K.go('tactic')"); await audit('tactiek')
        r['tactiek'] = await pg.evaluate("()=>{ const K=window.__K; const n=document.querySelectorAll('.n-tsty .tacst').length, rows=document.querySelectorAll('.n-trow').length; [...document.querySelectorAll('.n-trow')][1].querySelectorAll('button')[2].click(); return n===8 && rows===3 && K.S.tac.t===2 && /\\+\\d+% kansen/.test(document.querySelector('.n-eff').textContent); }")
        await pg.evaluate("""()=>{ const K=window.__K; K.go('dash'); let n=0; while(K.bigKind(K.myFixture()) && n<6){ K.simOne(); n++; } K.doNext(); }"""); await playthrough(); await pg.wait_for_timeout(300)
        r['kaart'] = await pg.evaluate("()=>!!document.querySelector('.n-rcard .sc') && !!document.querySelector('.n-rcard .motm')")
        await audit('uitslag')
        await pg.click('.n-rcard .btns button'); await audit('verslag')
        r['verslag'] = await pg.evaluate("()=>!!document.querySelector('.n-board') && !!document.querySelector('.n-stt') && !!document.querySelector('.n-motm svg.fcard') && document.querySelectorAll('.n-rts .r').length>=11")
        await pg.evaluate("()=>[...document.querySelectorAll('.n-mtabs button')].find(x=>x.textContent==='Speelronde').click()"); await audit('speelronde')
        r['ronde'] = await pg.evaluate("()=>document.querySelectorAll('.n-res .rr').length>3 && document.querySelectorAll('.n-tbl .tr2').length>10")
        await pg.evaluate("""()=>{ const K=window.__K; K.go('dash'); let n=0; while(!K.bigKind(K.myFixture()) && n<40){ K.simOne(); n++; } K.doNext(); }"""); await playthrough(); await pg.wait_for_timeout(1500)
        r['live'] = await pg.evaluate("()=>!!document.querySelector('.n-live .n-board') && !!document.querySelector('.n-live .n-press') && document.querySelectorAll('.n-lctl button').length===5")
        await audit('live')
        await pg.click('.n-lctl button:has-text("Naar einde")'); await pg.wait_for_timeout(300)
        await pg.click('.n-lctl button:has-text("Verder")'); await pg.wait_for_timeout(400)
        r['live'] = r['live'] and await pg.evaluate("()=>!document.querySelector('.n-live') && !!document.querySelector('.n-rcard')")
        bad = {a['name']: {'klein': a['small'][:3], 'afgekapt': a['cut'][:3]} for a in A if a['small'] or a['cut']}
        r['tekst'] = bad or 'ok'
        r['kaarten'] = all(a['cards'] > 0 for a in A if a['name'] in ('home', 'spelersblad', 'team', 'bank', 'uitslag', 'verslag'))
        r['gezichten'] = all(a['avs'] > 3 for a in A if a['name'] in ('kopen', 'huren', 'selectie'))
        ok = not bad and r['kaarten'] and r['gezichten'] and r['home'] and all(r['blad'].values()) if isinstance(r['blad'], dict) else False
        ok = ok and r['contract'] and r['waarde'] and r['team'] and r['tactiek'] and r['kaart'] and r['verslag'] and r['ronde'] and r['live']
        await b.close()
        return ok, r, errs
async def run_v15(w, h):
    """Versie 15 rechtop: hoofdmenu, nieuw spel, Trainen, Jeugd, Club, Stand en de rest, ook open bladen en lades. Geen afgekapte tekst, niets onder 14 px, geen fouten."""
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': w, 'height': h})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(400); A = []; r = {}
        async def audit(name):
            await pg.wait_for_timeout(250); A.append(await pg.evaluate(AUDIT, name))
        async def ev(js): return await pg.evaluate("()=>{"+js+"}")
        await ev("const K=window.__K; K.newGame('BEL0','2026'); const id=Object.keys(K.CL).find(k=>K.CL[k].n==='Club Brugge'); K.newGame(id,'2026'); for(let i=0;i<3;i++) K.simOne(); K._dbg.save(); document.getElementById('sGame').classList.add('hidden'); document.getElementById('sMenu').classList.remove('hidden'); K.menu19();")
        await audit('menu'); r['menu'] = await ev("return !!document.querySelector('.n-cont svg.fcard') && !!document.querySelector('.n-mlv') && /Versie \\d+/.test(document.querySelector('.n-menu .ttl').textContent);")
        await pg.click('.n-mnew'); await audit('tijdperk'); r['stap1'] = await ev("return document.querySelectorAll('.n-tline button').length===4 && document.querySelectorAll('.n-era svg.fcard').length===3;")
        await pg.click('.n-ngo'); await audit('land'); r['stap2'] = await ev("return document.querySelectorAll('.n-ct .n-flag').length>5;")
        await pg.click('.n-ct:not(.locked) >> nth=0'); await audit('club'); r['stap3'] = await ev("return document.querySelectorAll('.n-clr').length>0 && !!document.querySelector('.n-nxu') && document.querySelectorAll('.n-clr .ok').length===document.querySelectorAll('.n-clr').length;")
        await pg.click('.n-clr >> nth=0'); await audit('bevestigen'); r['stap4'] = await ev("return document.querySelectorAll('.n-opt').length>=2 && !!document.querySelector('.n-ngstart');")
        await pg.click('.n-ngstart'); await pg.wait_for_timeout(600); await audit('persconferentie'); r['pers'] = await ev("return !!document.querySelector('.n-pc');")
        await pg.click('.n-ngov'); await pg.wait_for_timeout(400); await audit('bestuursdoelen'); r['doelen'] = await ev("return !!document.querySelector('.n-bd');")
        await pg.click('.n-ngov'); await pg.wait_for_timeout(400)
        await ev("const K=window.__K; K._dbg.nosave(true); for(let i=0;i<12;i++) K.simOne(); K.go('train');")
        await audit('trainen'); await ev("document.querySelectorAll('.n-trr .t')[0].click();"); await audit('trainen_open')
        r['trainen'] = await ev("return document.querySelectorAll('.n-trlv button').length===5 && document.querySelectorAll('.n-trr .n-ring svg').length>10;")
        await ev("document.querySelector('.n-link.r').click();"); await audit('grafiek'); r['grafiek'] = await ev("return !!document.querySelector('.n-trch polyline, .n-trch circle') && document.querySelectorAll('.n-trb .r').length>=5;")
        await ev("window.__K.sheetClose(); [...document.querySelectorAll('.n-half button')][1].click();"); await audit('groei'); r['groei'] = await ev("return document.querySelectorAll('.n-gbars').length===2;")
        await ev("const K=window.__K; const y=K.S.youthPool[0]; y.pot=93; y.ovr=63; K.S.youthNew=1; K.go('youth');"); await pg.wait_for_timeout(700); await audit('jeugd_toptalent')
        r['jeugd'] = await ev("const ok=!!document.querySelector('.n-flip') && !!document.querySelector('.n-gstrip') && document.querySelectorAll('.n-ytr .b button').length>=3; document.querySelectorAll('.n-ngov').forEach(x=>x.click()); return ok;")
        await pg.wait_for_timeout(300); await audit('jeugd')
        await ev("window.__K.go('club');"); await audit('club_fac'); r['club'] = await ev("return document.querySelectorAll('.n-cmap .b').length===5 && document.querySelectorAll('.n-fcd').length===5;")
        await ev("window.__K.S.money=9e7; window.__K.clubSheet('youth');"); await audit('club_blad'); r['blad'] = await ev("return document.querySelectorAll('.n-fxr').length>=2 && !!document.querySelector('.n-fxr .add');")
        await ev("document.querySelector('.n-sheet .n-gbtn').click();"); await pg.wait_for_timeout(300); r['kraan'] = await ev("window.__K.go('club'); return !!document.querySelector('.n-cmap .crane') && !!document.querySelector('.n-fcd.run');")
        await ev("const K=window.__K; K.go('dash');"); r['bouwtegel'] = await ev("return /Bouw: nog \\d+/.test(document.querySelector('.n-tiles').textContent);")
        await ev("window.__K.go('club'); [...document.querySelectorAll('.n-half button')][1].click();"); await audit('financien'); r['fin'] = await ev("return document.querySelectorAll('.n-finb').length===2;")
        await ev("window.__K.go('table');"); await audit('stand'); r['stand'] = await ev("return document.querySelectorAll('.n-stbl .r .fm').length>10 && !!document.querySelector('.n-leg');")
        for i, n in [(1, 'beker'), (2, 'europa'), (3, 'prijzenkast')]:
            await ev(f"[...document.querySelectorAll('.n-sttabs button')][{i}].click();"); await audit(n)
        r['kast'] = await ev("return !!document.querySelector('.n-cab');")
        await ev("const K=window.__K; K.champShow({club:K.CL[K.S.club],lg:'Jupiler Pro League',best:K.CL[K.S.club].pl.slice(0,3)},20);"); await audit('kampioen')
        await ev("document.querySelector('.n-champ').click();"); await pg.wait_for_timeout(300); await audit('kampioen_spelers'); r['kampioen'] = await ev("const n=document.querySelectorAll('.n-champ svg.fcard').length; document.querySelector('.n-champ').click(); return n===3;")
        await pg.wait_for_timeout(300)
        for s_ in ['scouts', 'stats', 'inbox', 'intl', 'rank']:
            await ev(f"window.__K.go('{s_}');"); await audit(s_)
        await ev("window.__K.go('dash'); document.getElementById('gMenu').click();"); await audit('lade'); r['lade'] = await ev("return !!document.querySelector('.drawer.n-drw .n-drh');")
        await ev("document.getElementById('drawer').classList.add('hidden'); document.getElementById('scrim').classList.add('hidden'); document.getElementById('sGame').classList.add('hidden'); document.getElementById('sMenu').classList.remove('hidden'); document.getElementById('mSet').click();"); await audit('instellingen')
        bad = {a['name']: {'klein': a['small'][:3], 'afgekapt': a['cut'][:3]} for a in A if a['small'] or a['cut']}
        r['tekst'] = bad or 'ok'
        ok = not bad and all(v for k, v in r.items() if k != 'tekst')
        await b.close()
        return ok, r, errs
async def run_v16(w, h):
    """Versie 16: meteen bieden (100%-bod, tegenbod, max. 3 biedingen, 5% hoger), oude biedingen in een save, eigen wapens en vlaggen overal getekend,
    realistischer "Wil komen" (Club Brugge, Beveren, Manchester City) en de bladen zonder afgekapte of te kleine tekst."""
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': w, 'height': h})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(400); A = []; r = {}
        async def audit(name):
            await pg.wait_for_timeout(250); A.append(await pg.evaluate(AUDIT, name))
        async def ev(js): return await pg.evaluate("()=>{"+js+"}")
        await ev("""const K=window.__K; K.newGame('BEL0','2026'); const id=Object.keys(K.CL).find(k=>K.CL[k].n==='Club Brugge'); K.newGame(id,'2026'); K._dbg.nosave(true);
            document.getElementById('sMenu').classList.add('hidden'); document.getElementById('sGame').classList.remove('hidden'); K.S.money=5e8; K.go('trf');""")
        await audit('kopen'); await pg.click('.kfil'); await audit('filterblad')
        r['filterblad'] = await ev("return !!document.querySelector('.n-sheet .n-fpos') && !!document.querySelector('.n-sheet .kwill') && !!document.querySelector('.n-sheet .kshow');")
        await ev("window.__K.sheetClose(true);")
        r['bieden'] = await ev(r"""const K=window.__K, R=Math.random, n0=K.CL[K.S.club].pl.length, o={}, rnd=x=>Math.round(x/10000)*10000;
            const pool=Object.values(K.PL).filter(p=>p.club && p.club!==K.S.club && !p.nto && p.ovr>=70 && p.ovr<76 && K.willJoin(p) && !K.CL[p.club].nt);
            let p=pool[0]; K.trfSheet(p.id,'buy'); K.trfBid(p, rnd(K.dealPrice(p)*1.01)); o.vol=p.club===K.S.club && K.bidChance(p, rnd(K.dealPrice(p)*1.01))>=1;
            p=pool[1]; K.trfSheet(p.id,'buy'); let seq=[0.999,0.1]; Math.random=()=>seq.length?seq.shift():R(); K.trfBid(p, rnd(p.val*0.5)); Math.random=R;
            o.tegenbod=K.negOf(p.id).co>=rnd(p.val*0.5) && !!document.querySelector('.n-sheet .cq'); K.trfCounterYes(p); o.tegenbodGetekend=p.club===K.S.club;
            p=pool[2]; K.trfSheet(p.id,'buy'); Math.random=()=>0.999; for(let i=0;i<4;i++) K.trfBid(p, rnd(p.val*0.5)); Math.random=R;
            o.drie=K.negOf(p.id).n===3 && p.club!==K.S.club && /praat niet meer/.test(document.querySelector('.n-sheet').textContent);
            p=pool[3]; K.trfSheet(p.id,'buy'); seq=[0.999,0.1,0.5]; Math.random=()=>seq.length?seq.shift():0.5; K.trfBid(p, rnd(p.val*0.5)); const c1=K.negOf(p.id).co; K.trfCounterNo(p);
            seq=[0.999,0.1,0.5]; K.trfBid(p, rnd(p.val*0.5)); o.hoger=K.negOf(p.id).co>c1; Math.random=R;
            const nw=Object.values(K.PL).find(x=>x.club && x.club!==K.S.club && !x.nto && !K.CL[x.club].nt && x.ovr>=86 && x.age<31 && K.CL[x.club].rep>=86 && !K.willJoin(x));
            K.trfSheet(nw.id,'buy'); o.wilNiet=/Wil niet komen/.test(document.querySelector('.n-sheet').textContent); K.trfBid(nw, 9e7); o.geenBod=nw.club!==K.S.club && K.negOf(nw.id).n===0;
            o.nieuw=K.CL[K.S.club].pl.length-n0===2; return o;""")
        await ev("const K=window.__K; const p=Object.values(K.PL).filter(x=>x.club && x.club!==K.S.club && !x.nto && x.ovr>=70 && x.ovr<76 && K.willJoin(x) && !K.CL[x.club].nt)[9]; K.trfSheet(p.id,'buy'); Math.random=(s=>()=>s.length?s.shift():0.5)([0.999,0.1]); K.trfBid(p, Math.round(p.val*0.5/10000)*10000);")
        await audit('tegenbod'); await ev("window.__K.sheetClose(true); window.__K.go('trf'); [...document.querySelectorAll('.n-trtabs button')].find(b=>b.textContent.startsWith('Biedingen')).click();"); await audit('verstuurd')
        r['verstuurd'] = await ev("return document.querySelectorAll('.n-orow.sent').length>=4;")
        r['oudeBod'] = await ev(r"""const K=window.__K, S=K.S; K._dbg.nosave(false); const ps=Object.values(K.PL).filter(x=>x.club && x.club!==S.club && !x.nto && x.ovr<70 && !K.CL[x.club].nt);
            S.sent.push({pid:ps[0].id, amt:ps[0].val*3, st:'w', c:ps[0].club, w:S.week, t:0}, {pid:ps[1].id, amt:ps[1].val, st:'y', c:ps[1].club, w:S.week, t:1, dt:0});
            K._dbg.save(); K.load(S.slot); const a=K.S.sent.find(b=>b.pid===ps[0].id), y=K.S.sent.find(b=>b.pid===ps[1].id); K._dbg.nosave(true);
            return a && a.st!=='w' && y && y.st==='y';""")
        r['wapensVlaggen'] = await ev(r"""const K=window.__K; const cs=Object.keys(K.CL).map(id=>K.crest20(id,40)); const codes=[...new Set(Object.values(K.PL).map(p=>p.nat).filter(Boolean))];
            const fl=codes.map(c=>K.flagSvg(c)); return cs.every(s=>/<path|<rect|<circle/.test(s)) && !cs.some(s=>/<text/.test(s)) && fl.every(s=>/<(rect|path|circle|polygon)/.test(s) && !/#5b6a74/.test(s)) && codes.length>=100;""")
        await ev("window.__K.go('table');"); await audit('stand'); r['standWapens'] = await ev("return document.querySelectorAll('.n-stbl .r svg').length>10;")
        r['rijVlag'] = await ev("window.__K.go('selectie'); return document.querySelectorAll('.n-flag').length>10;")
        r['wilKomen'] = await ev(r"""const K=window.__K, top=['ENG','ESP','GER','ITA','FRA'], o={}; const pick=n=>{ K.newGame('BEL0','2026'); const id=Object.keys(K.CL).find(k=>K.CL[k].n===n); K.newGame(id,'2026'); };
            const all=()=>Object.values(K.PL).filter(p=>p.club && p.club!==K.S.club && !p.nto && !K.CL[p.club].nt), lgOf=p=>K.S.lg[K.CL[p.club].lg]||{};
            pick('Club Brugge'); let L=all(); const ster=L.filter(p=>p.ovr>=85 && K.lineupOf(p.club).includes(p.id) && p.age<31 && K.teamStr(p.club)>=K.teamStr(K.S.club)+5);
            o.brugge=L.filter(K.willJoin).length/L.length>=0.66 && ster.length>20 && ster.filter(K.willJoin).length===0;
            pick('SK Beveren'); L=all(); const low=L.filter(p=>(lgOf(p).cty==='BEL'||lgOf(p).cty==='NED') && (lgOf(p).tier||1)>=2), t5=L.filter(p=>top.includes(lgOf(p).cty) && (lgOf(p).tier||1)===1);
            o.beveren=low.filter(K.willJoin).length/low.length>0.9 && (()=>{ const st=t5.filter(p=>K.lineupOf(p.club).includes(p.id)), sw=st.filter(K.willJoin); const my=K.teamStr(K.S.club); return sw.length/st.length<0.1 && sw.every(p=>p.age>=31 || K.teamStr(p.club)<my+5); })() && t5.filter(K.willJoin).length/t5.length<0.35;
            pick('Manchester City'); L=all(); o.city=L.filter(K.willJoin).length/L.length>0.99;
            const r=K.kList('buy',null,true); o.teller=r.will===r.list.filter(p=>p._ok).length; return o;""")
        bad = {a['name']: {'klein': a['small'][:3], 'afgekapt': a['cut'][:3]} for a in A if a['small'] or a['cut']}
        r['tekst'] = bad or 'ok'
        ok = not bad and all((all(v.values()) if isinstance(v, dict) else v) for k, v in r.items() if k != 'tekst')
        await b.close()
        return ok, r, errs
async def run_v17(w, h):
    """Versie 17: gezichtjes van echte spelers (LOOK), gelijk over de tijdperken, grijs pas vanaf 34, zelf aanpassen (S.look) blijft na herladen,
    spelers zonder LOOK houden hun gezichtje uit de seed, en het blad Uiterlijk kapt niets af."""
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': w, 'height': h})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(400); A = []; r = {}
        async def ev(js): return await pg.evaluate("()=>{"+js+"}")
        r['gekend'] = await ev(r"""const K=window.__K, o={}; K.newGame('BEL0','2026'); const f=n=>Object.values(K.PL).find(p=>p.n===n && p.club);
            o.messi=K.lookCode(f('Messi'))==='2dk2'; o.haaland=K.lookCode(f('Haaland'))==='1ll0'; o.kdb=K.avParts(f('De Bruyne')).hc===6; o.mbappe=K.avParts(f('Mbappé')).hs===6; return o;""")
        r['tijdperken'] = await ev(r"""const K=window.__K, seen={}; const get=(era, n, nat)=>{ K.newGame('BEL0', era); const p=Object.values(K.PL).find(x=>x.n===n && x.nat===nat); return p?K.lookCode(p):'?'; };
            const a=[get('1997','Zidane','FRA'), get('2005','Zidane','FRA')], m=[get('2005','Messi','ARG'), get('2014','Messi','ARG'), get('2026','Messi','ARG')], t=[get('1997','Totti','ITA'), get('2005','Totti','ITA'), get('2014','Totti','ITA')];
            return a.every(x=>x==='2dx0') && m.every(x=>x==='2dk2') && t.every(x=>x==='2bk1');""")
        r['grijs'] = await ev(r"""const K=window.__K; K.newGame('BEL0','2026'); K._dbg.nosave(true); const p=Object.values(K.PL).find(x=>x.club && !K.lookData(x) && x.age<30), q=Object.values(K.PL).find(x=>x.club && !K.lookData(x) && x.age>=35);
            K.S.look={}; K.S.look[p.id]='2gk0'; K.S.look[q.id]='2gk0'; return K.avParts(p).hc===2 && K.avParts(q).hc===5;""")
        r['zonder'] = await ev(r"""const K=window.__K; K.newGame('BEL0','2026'); const L=Object.values(K.PL).filter(x=>!K.lookCode(x)).slice(0,400); return L.length===400 && L.every(p=>JSON.stringify(K.avParts(p))===JSON.stringify(K.avParts0(p)));""")
        await ev("""const K=window.__K; K.newGame('BEL0','2026'); const id=Object.keys(K.CL).find(k=>K.CL[k].n==='Club Brugge'); K.newGame(id,'2026'); document.getElementById('sMenu').classList.add('hidden'); document.getElementById('sGame').classList.remove('hidden'); K.go('team');""")
        pid = await ev("const K=window.__K; const p=K.CL[K.S.club].pl.map(i=>K.PL[i]).find(x=>!K.lookData(x)); K.openPlayer(p.id); return p.id;")
        await pg.wait_for_timeout(300); r['knop'] = await ev("return !!document.querySelector('#mBody .lkbtn');")
        await pg.click('#mBody .lkbtn'); await pg.wait_for_timeout(300)
        r['blad'] = await ev("return document.querySelectorAll('.n-lksheet .n-lkb').length===21 && !!document.querySelector('.n-lksheet .n-lkpv svg');")
        A.append(await pg.evaluate(AUDIT, 'uiterlijk'))
        await pg.click('.n-lksheet .n-lksk .n-lkb[data-v="6"]'); await pg.click('.n-lksheet .n-lkhc .n-lkb[data-v="r"]'); await pg.click('.n-lksheet .n-lkhs .n-lkb[data-v="l"]'); await pg.click('.n-lksheet .n-lkbd .n-lkb[data-v="2"]')
        await pg.click('.n-lksheet .lkok'); await pg.wait_for_timeout(400)
        r['bewaard'] = await ev("const K=window.__K; K._dbg.save(); const id='"+pid+"', slot=K.S.slot; K.load(slot); return K.S.look && K.S.look[id]==='6rl2' && K.lookCode(K.PL[id])==='6rl2';")
        await ev("const K=window.__K; K.editPlayer(K.CL[K.S.club].pl[0]);"); await pg.wait_for_timeout(300)
        r['editPlayer'] = await ev("return !!document.querySelector('#mBody .lkbtn');")
        bad = {a['name']: {'klein': a['small'][:3], 'afgekapt': a['cut'][:3]} for a in A if a['small'] or a['cut']}
        r['tekst'] = bad or 'ok'
        ok = not bad and all((all(v.values()) if isinstance(v, dict) else v) for k, v in r.items() if k != 'tekst')
        await b.close()
        return ok, r, errs
async def main():
    ok = True
    for (w, h) in [(412, 915), (393, 873), (915, 412)]:
        kok, kr, kerrs = await run_kopen(w, h)
        print(f'{w}x{h} kopen:', json.dumps(kr, ensure_ascii=False), 'fouten:', kerrs[:3]); ok = ok and kok and not kerrs
        if w < 500:
            vok, vr, verrs = await run_v14(w, h)
            print(f'{w}x{h} nieuwe stijl:', json.dumps(vr, ensure_ascii=False), 'fouten:', verrs[:3]); ok = ok and vok and not verrs
            wok, wr, werrs = await run_v15(w, h)
            print(f'{w}x{h} versie 15:', json.dumps(wr, ensure_ascii=False), 'fouten:', werrs[:3]); ok = ok and wok and not werrs
            xok, xr, xerrs = await run_v16(w, h)
            print(f'{w}x{h} versie 16:', json.dumps(xr, ensure_ascii=False), 'fouten:', xerrs[:3]); ok = ok and xok and not xerrs
            yok, yr, yerrs = await run_v17(w, h)
            print(f'{w}x{h} versie 17:', json.dumps(yr, ensure_ascii=False), 'fouten:', yerrs[:3]); ok = ok and yok and not yerrs
        if (w, h) == (393, 873): continue
        r, errs = await run(w, h)
        print(f'{w}x{h}:', json.dumps(r), 'fouten:', errs[:3]); ok = ok and not errs and r['matches'] > 30 and r['nt']['intl'] > 0 and r['slot'] and r['tactiek']
        bok, br, berrs = await run_bids(w, h)
        print(f'{w}x{h} biedingen:', json.dumps(br, ensure_ascii=False), 'fouten:', berrs[:3]); ok = ok and bok and not berrs
    print('GESLAAGD' if ok else 'MISLUKT'); raise SystemExit(0 if ok else 1)
asyncio.run(main())
