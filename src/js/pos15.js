/* Versie 10: echte detailposities uit de data (LA/CV/RA, VM/AM, LV/RV/CA) voor bestaande carrières + compact KOPEN-zoekscherm. */

/* Kaart naam|nationaliteit -> [{code, club}] uit de data van het huidige tijdperk */
function detMap(){ var M={}; function add(s, cn, cc){ var f=s.split('/'); if(f.length<4 || !f[1] || f[1].length!==2) return; var k=f[0]+'|'+(f[4]||cc); (M[k]=M[k]||[]).push({c:f[1], cl:cn}); }
  (CURDB()||[]).forEach(function(L){ var cc=L.cty||L.id; (L.c||[]).forEach(function(c){ (c[6]||'').split(',').forEach(function(s){ if(s) add(s, c[0], cc); }); }); });
  if(S && S.era==='2026' && typeof FREE26!=='undefined') (FREE26||[]).forEach(function(s){ add(s, '', 'EGY'); });
  return M; }
/* Detailpositie uit de data voor één speler, of null als onbekend/dubbelzinnig of buiten zijn groep */
function realDet(p, M){ if(!p || p.gs || !p.n) return null; var L=M[p.n+'|'+p.nat]; if(!L || !L.length) return null; var cn=CL[p.club]?CL[p.club].n:null, hit=L.filter(function(x){ return x.cl===cn; })[0];
  if(!hit){ var same=L.every(function(x){ return x.c===L[0].c; }); if(!same) return null; hit=L[0]; }
  return PMAP[hit.c]===p.pos ? hit.c : null; }
/* Eén keer per carrière: echte posities zetten, opstellingen opnieuw laten berekenen (behalve een vastgezette eigen opstelling) */
function detMigrate(){ if(S.detV>=1) return 0; var M=detMap(), n=0; Object.keys(PL).forEach(function(k){ var p=PL[k], d=realDet(p, M); if(d && p.det!==d){ p.det=d; n++; } });
  clubIds().forEach(function(k){ var C=CL[k]; if(!C) return; if(k===S.club && S.formLock) return; C.lineup=null; });
  S.detV=1; return n; }
migrate=(function(old){ return function(){ old(); try{ detMigrate(); }catch(e){ S.detV=1; } }; })(migrate);

/* ================= Compact KOPEN-zoekscherm (ook Buitenkansjes) ================= */
var KPOS=['DM','LA','CV','RA','VM','AM','LV','RV','CA'], KSORT=['Score','Potentieel','Prijs','Leeftijd'];
if(!BF.pos) BF.pos=[];
var KWILL=(function(){ try{ return localStorage.getItem('kampioenen_wil')!=='0'; }catch(e){ return true; } })();
function kSetWill(on){ KWILL=!!on; try{ localStorage.setItem('kampioenen_wil', on?'1':'0'); }catch(e){} }
function kBF0(){ return {q:'', age:0, rat:0, price:1, lg:'', nat:'', sort:0, n:30, pos:[]}; }
/* aantal actieve filters in het filterblad (positie en zoeken staan apart op het scherm) */
function kActive(F, mode){ var a=[]; if(F.age) a.push(['age', BF_AGE[F.age][0]]); if(F.rat) a.push(['rat', 'Score '+BF_RAT[F.rat][0]]); if(mode==='buy' && F.price!==1) a.push(['price', BF_PRICE[F.price][0]]); if(F.lg) a.push(['lg', lgName(F.lg)]); if(F.nat) a.push(['nat', natName(F.nat)]); return a; }
function kReset(F, k){ if(k==='price') F.price=1; else if(k==='lg'||k==='nat') F[k]=''; else F[k]=0; }
/* lijst voor KOPEN (mode 'buy') of Buitenkansjes ('bar'); geeft {list, total, will} */
function kList(mode, F, all){ var open=trOpen(), money=S.money, A=BF_AGE[F.age], q=(F.q||'').trim().toLowerCase(), ts=teamStr(S.club), pos=F.pos||[];
  var out=Object.keys(PL).map(function(k){ return PL[k]; }).filter(function(p){ if(p.club===S.club || p.loanFrom || p.nto) return false;
    if(mode==='bar'){ if(p.club && p.ct>1) return false; } else if(p.club && !open) return false;
    if(pos.length && pos.indexOf(p.det)<0) return false; if(F.nat && p.nat!==F.nat) return false; if(p.age<A[1] || p.age>A[2]) return false; if(p.ovr<BF_RAT[F.rat][1]) return false;
    if(F.lg && (!p.club || CL[p.club].lg!==F.lg)) return false; if(q && p.n.toLowerCase().indexOf(q)<0 && !(p.club && CL[p.club].n.toLowerCase().indexOf(q)>=0)) return false;
    var pr=(mode==='buy' && p.club)?dealPrice(p):0; if(mode==='buy'){ var lim=BF_PRICE[F.price][1]; if(lim===-1 && pr>0) return false; if(lim>0 && pr>money*lim) return false; }
    p._pr=pr; p._ok=willJoin(p); return true; });
  if(mode==='buy'){ if(BUYF==='need') out=out.filter(function(p){ return p.ovr>myWeakest(p.pos); }); else if(BUYF==='young') out=out.filter(function(p){ return p.age<=21 && p.pot>=ts+2; }); else if(BUYF==='cheap') out=out.filter(function(p){ return !p.club || p.ct<=1 || p._pr<=p.val*0.75; }); }
  var total=out.length, will=out.filter(function(p){ return p._ok; }).length; if(KWILL) out=out.filter(function(p){ return p._ok; });
  var s=F.sort; if(mode==='buy' && BUYF==='young' && s===0) s=1;
  out.sort(s===1?function(a,b){ return b.pot-a.pot || b.ovr-a.ovr; }:(s===2?function(a,b){ return a._pr-b._pr || b.ovr-a.ovr; }:(s===3?function(a,b){ return a.age-b.age || b.ovr-a.ovr; }:function(a,b){ return b.ovr-a.ovr || a._pr-b._pr; })));
  return {list: all?out:out.slice(0, F.n||30), total: total, will: will, shown: out.length}; }
function kNum(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.'); }
function kCount(r){ return kNum(r.total)+' speler'+(r.total===1?'':'s')+' \u00B7 '+kNum(r.will)+' wil'+(r.will===1?'':'len')+' komen'; }
function kRow(p, mode){ var r=el('button','krow'+(p._ok?'':' no')); r.type='button'; var C=CL[p.club], sub;
  if(mode==='bar') sub=C?(p.pre===S.club?'<b class="kpre">Voorcontract getekend</b>':'Aflopend · '+C.n):'Vrije speler';
  else sub=(C?C.n:'Vrije speler');
  sub+=' · '+p.age+' j'+(p._ok?'':' · <b class="kno">wil niet</b>');
  var pr=mode==='bar'?'gratis':(p._pr?eur(p._pr):'gratis');
  r.innerHTML=pb(p.det)+'<span class="kf">'+face(p,34)+'</span><span class="kn"><b>'+bidEsc(p.n)+upMark(p)+'</b><small>'+sub+'</small></span><span class="kr"><b>'+p.ovr+'</b><small>'+pr+'</small></span>';
  r.addEventListener('click', function(){ if(mode==='bar') openPlayer(p.id); else quickBuy(p.id); }); return r; }
/* het filterblad dat onderaan omhoog schuift */
function kSheet(mode){ var D=JSON.parse(JSON.stringify(BF)), old=document.querySelector('.ksheetbg'); if(old) old.remove();
  var bg=el('div','ksheetbg'), sh=el('div','ksheet'); bg.appendChild(sh); sh.addEventListener('click', function(e){ e.stopPropagation(); });
  function close(){ bg.classList.remove('on'); setTimeout(function(){ bg.remove(); }, 220); }
  bg.addEventListener('click', close);
  function chipGrp(lbl, opts, key){ var g=el('div','kgrp'); g.appendChild(el('h4','',lbl)); var w=el('div','kchips wrap'); opts.forEach(function(o,i){ var b=el('button','kchip'+(D[key]===i?' on':''),o[0]); b.type='button'; b.addEventListener('click', function(){ D[key]=i; draw(); }); w.appendChild(b); }); g.appendChild(w); return g; }
  function selGrp(lbl, opts, key){ var g=el('div','kgrp'); g.appendChild(el('h4','',lbl)); var s=el('select','bigsel'); opts.forEach(function(o){ var op=el('option','',o[0]); op.value=o[1]; if(String(o[1])===String(D[key])) op.selected=true; s.appendChild(op); }); s.addEventListener('change', function(){ D[key]=s.value; draw(); }); g.appendChild(s); return g; }
  function draw(){ sh.innerHTML=''; var hd=el('div','ksh'); hd.appendChild(el('h3','','Filters')); var x=el('button','kx','✕'); x.type='button'; x.setAttribute('aria-label','Sluiten'); x.addEventListener('click', close); hd.appendChild(x); sh.appendChild(hd);
    var body=el('div','ksbody');
    body.appendChild(chipGrp('Leeftijd', BF_AGE, 'age'));
    body.appendChild(chipGrp('Score', BF_RAT, 'rat'));
    if(mode==='buy') body.appendChild(chipGrp('Prijs', BF_PRICE, 'price'));
    body.appendChild(selGrp('Competitie', [['Alle competities','']].concat(CURDB().filter(function(L){ return S.lg[L.id]; }).map(function(L){ return [lgName(L.id), L.id]; })), 'lg'));
    body.appendChild(selGrp('Nationaliteit', [['Alle landen','']].concat(natList().map(function(c){ return [natName(c)+' ('+c+')', c]; })), 'nat'));
    sh.appendChild(body);
    var r=kList(mode, D), ft=el('div','ksft'); var w=el('button','btnb grey','Wissen'); w.type='button'; w.addEventListener('click', function(){ D.age=0; D.rat=0; D.price=1; D.lg=''; D.nat=''; draw(); });
    var t=el('button','btnb green','Toon '+r.shown+' speler'+(r.shown===1?'':'s')); t.type='button'; t.className+=' kshow'; t.addEventListener('click', function(){ BF.age=D.age; BF.rat=D.rat; BF.price=D.price; BF.lg=D.lg; BF.nat=D.nat; BF.n=30; close(); render(); });
    ft.appendChild(w); ft.appendChild(t); sh.appendChild(ft); }
  draw(); document.body.appendChild(bg); requestAnimationFrame(function(){ bg.classList.add('on'); }); }
/* het volledige zoekscherm */
function kScreen(v, mode){ var prev=v.lastElementChild; if(prev && prev.classList.contains('panel')) v.removeChild(prev);
  var open=trOpen(), tt=$('gTitle'); if(tt){ var wt=mode==='bar'?(open?'Markt open \u00B7 ook vrije spelers':'Vrije spelers: altijd'):winTxt().replace(/^Transferperiode \((\w+)\) /, function(m,a){ return a.charAt(0).toUpperCase()+a.slice(1)+': '; });
    tt.innerHTML='<span class="kwin'+(open?' open':'')+'"><span class="kdot"></span><span class="kwt">'+bidEsc(wt)+'</span></span>'; }
  if(mode==='buy'){ var pills=el('div','kchips kpills'); [['all','Zelf zoeken'],['need','Versterkingen'],['young','Talenten'],['cheap','Koopjes']].forEach(function(x){ var b=el('button','kchip'+(BUYF===x[0]?' on':''),x[1]); b.type='button'; b.addEventListener('click', function(){ BUYF=x[0]; BF.n=30; render(); }); pills.appendChild(b); }); v.appendChild(pills); }
  var act=kActive(BF, mode), bar=el('div','kbar');
  var inp=el('input','kq'); inp.type='search'; inp.placeholder='Naam of club'; inp.value=BF.q; var tmo=null;
  inp.addEventListener('input', function(){ clearTimeout(tmo); tmo=setTimeout(function(){ BF.q=inp.value; BF.n=30; render(); var ni=document.querySelector('.kq'); if(ni){ ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); } }, 450); }); bar.appendChild(inp);
  var fb=el('button','kfil'+(act.length?' on':''),'Filters'+(act.length?' · '+act.length:'')); fb.type='button'; fb.addEventListener('click', function(){ kSheet(mode); }); bar.appendChild(fb);
  var so=el('select','ksort'); so.setAttribute('aria-label','Sorteren'); KSORT.forEach(function(s,i){ var o=el('option','','↕ '+s); o.value=i; if(BF.sort===i) o.selected=true; so.appendChild(o); }); so.addEventListener('change', function(){ BF.sort=+so.value; BF.n=30; render(); }); bar.appendChild(so); v.appendChild(bar);
  var pc=el('div','kchips kposc'); var al=el('button','kchip'+(BF.pos.length?'':' on'),'Alle'); al.type='button'; al.addEventListener('click', function(){ BF.pos=[]; BF.n=30; render(); }); pc.appendChild(al);
  KPOS.forEach(function(c){ var on=BF.pos.indexOf(c)>=0, b=el('button','kchip kp '+c+(on?' on':''),c); b.type='button'; b.setAttribute('aria-pressed', on?'true':'false'); b.addEventListener('click', function(){ var i=BF.pos.indexOf(c); if(i>=0) BF.pos.splice(i,1); else BF.pos.push(c); BF.n=30; render(); }); pc.appendChild(b); }); v.appendChild(pc);
  if(act.length){ var ac=el('div','kchips kact'); act.forEach(function(a){ var b=el('button','kchip on',bidEsc(a[1])+' ✕'); b.type='button'; b.setAttribute('aria-label','Filter weghalen: '+a[1]); b.addEventListener('click', function(){ kReset(BF, a[0]); BF.n=30; render(); }); ac.appendChild(b); }); v.appendChild(ac); }
  var r=kList(mode, BF), cl=el('div','kcnt'); cl.appendChild(el('span','',kCount(r)));
  var tg=el('button','kwill'+(KWILL?' on':''),(KWILL?'✔ ':'')+'Wil komen'); tg.type='button'; tg.setAttribute('aria-pressed', KWILL?'true':'false'); tg.addEventListener('click', function(){ kSetWill(!KWILL); BF.n=30; render(); }); cl.appendChild(tg); v.appendChild(cl);
  if(mode==='buy' && !open) v.appendChild(el('p','kmsg','De transferperiode is gesloten: je ziet alleen vrije spelers.'));
  var L=el('div','klist'); if(!r.list.length) L.appendChild(el('p','kmsg', KWILL&&r.total?'Niemand die wil komen. Zet "Wil komen" uit om iedereen te zien.':'Niets gevonden. Probeer minder filters.'));
  r.list.forEach(function(p){ L.appendChild(kRow(p, mode)); }); v.appendChild(L);
  if(r.shown>r.list.length){ var more=el('button','btnb kmore','Meer tonen ('+(r.shown-r.list.length)+')'); more.type='button'; more.addEventListener('click', function(){ BF.n+=30; render(); }); v.appendChild(more); }
  if(mode==='bar') v.appendChild(el('p','kmsg','Vrije spelers teken je meteen, gratis. Een speler met een aflopend contract kun je vanaf de winter een voorcontract geven: hij komt na het seizoen gratis.')); }
trBuy=function(v){ kScreen(v, 'buy'); };
trBargain=function(v){ kScreen(v, 'bar'); };
