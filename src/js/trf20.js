/* ================= Versie 16, deel 1: zoeken op één regel, alles in het filterblad ================= */
var BF_CT=[['Elk contract',99],['Loopt af (≤ 1 jaar)',1],['≤ 2 jaar',2],['≤ 3 jaar',3]], BF_FT=[['Elke voet',''],['Rechts','R'],['Links','L'],['Beide','B']];
BF.ct=BF.ct||0; BF.ft=BF.ft||0;
/* voorkeursvoet: vast per speler uit zijn id en naam (niets opgeslagen); linkse posities vaker links */
function footOf(p){ var h=hashS(String(p.id)+'|'+p.n+'|v')%100, left=/^(LA|LV)$/.test(p.det)?55:18; return h<left?'L':(h<left+6?'B':'R'); }
var FOOTN={R:'rechts', L:'links', B:'beide'};
kList=(function(old){ return function(mode, F, all){ var loan=mode==='loan', need=loan||F.ct||F.ft; if(!need) return old(mode, F, all); var kw=KWILL; KWILL=false; var r; try{ r=old(loan?'buy':mode, F, true); } finally{ KWILL=kw; }
  var L=r.list, ctMax=BF_CT[F.ct||0][1], ft=BF_FT[F.ft||0][1], memo={};
  if(loan) L=L.filter(function(p){ if(!p.club || p.loanFrom || p.age>30) return false; if(!memo[p.club]) memo[p.club]=lineupOf(p.club); return memo[p.club].indexOf(p.id)<0; }).map(function(p){ p._pr=loanFee(p); return p; });
  if(F.ct) L=L.filter(function(p){ return (p.club?p.ct:0)<=ctMax; });
  if(ft) L=L.filter(function(p){ return footOf(p)===ft; });
  var tot=L.length, will=L.filter(function(p){ return p._ok; }).length; if(KWILL) L=L.filter(function(p){ return p._ok; });
  return {list: all?L:L.slice(0, F.n||30), total:tot, will:will, shown:L.length}; }; })(kList);
kActive=(function(old){ return function(F, mode){ var a=old(F, mode); if(F.ct) a.push(['ct', 'Contract '+BF_CT[F.ct][0].replace(/^Loopt af /,'').replace(/[()]/g,'')]); if(F.ft) a.push(['ft', 'Voet: '+BF_FT[F.ft][0].toLowerCase()]); return a; }; })(kActive);
kReset=(function(old){ return function(F, k){ if(k==='ct') F.ct=0; else if(k==='ft') F.ft=0; else if(k==='pos') F.pos=[]; else old(F, k); }; })(kReset);
trfCur=function(){ return {q:BF.q, age:BF.age, rat:BF.rat, price:BF.price, lg:BF.lg, nat:BF.nat, pos:(BF.pos||[]).slice(), pot:BF.pot||0, sort:BF.sort, ct:BF.ct||0, ft:BF.ft||0}; };
function kChips(mode){ var a=kActive(BF, mode).slice(); if((BF.pos||[]).length) a.unshift(['pos', BF.pos.join(', ')]); return a; }
var BUYN={need:'Versterkingen', young:'Talenten', cheap:'Koopjes', all:'Alles'};
/* ---- het filterblad ---- */
function kFilterSheet(mode){ nSheet(function(b){ var redo=function(){ BF.n=30; render(); nSheetRedo(); };
    var r=kList(mode, BF), hd=el('div','n-fsh2'); hd.innerHTML='<h3>Filters</h3><span>'+kNum(r.total)+' speler'+(r.total===1?'':'s')+' · '+kNum(r.will)+' wil'+(r.will===1?'':'len')+' komen</span>'; b.appendChild(hd);
    if(mode==='buy'){ var sv=el('div','n-fsaved'); ['need','young','cheap','all'].forEach(function(k){ var x=el('button','n-sv'+(BUYF===k?' on':''),BUYN[k]); x.type='button'; x.addEventListener('click', function(){ BUYF=k; redo(); }); sv.appendChild(x); });
      var cur=JSON.stringify(trfCur()); trfSaved().forEach(function(s, i){ var on=JSON.stringify(s.f)===cur && s.b===BUYF, x=el('button','n-sv star'+(on?' on':'')); x.type='button'; x.innerHTML='★ '+esc18(s.n)+'<span class="x" role="button" aria-label="Verwijder '+esc18(s.n)+'">✕</span>';
        x.addEventListener('click', function(e){ if(e.target.classList.contains('x')){ var a=trfSaved(); a.splice(i,1); trfSaveList(a); redo(); return; } for(var k in s.f) BF[k]=Array.isArray(s.f[k])?s.f[k].slice():s.f[k]; BUYF=s.b||'all'; redo(); }); sv.appendChild(x); });
      var ob=el('button','n-sv save','★ Opslaan'); ob.type='button'; ob.addEventListener('click', function(){ trfSaveNow(); nSheetRedo(); }); sv.appendChild(ob); b.appendChild(sv); }
    b.appendChild(el('b','n-fl','Positie')); var pc=el('div','n-fpos'), al=el('button',(BF.pos||[]).length?'':'on','Alle'); al.type='button'; al.addEventListener('click', function(){ BF.pos=[]; redo(); }); pc.appendChild(al);
    KPOS.forEach(function(c){ var on=BF.pos.indexOf(c)>=0, x=el('button','kp '+c+(on?' on':''),c); x.type='button'; x.setAttribute('aria-pressed', on?'true':'false'); x.addEventListener('click', function(){ var i=BF.pos.indexOf(c); if(i>=0) BF.pos.splice(i,1); else BF.pos.push(c); redo(); }); pc.appendChild(x); }); b.appendChild(pc);
    var wr=el('div','n-fwill'), sw=nSwitch(KWILL, 'Alleen wie wil komen', function(on){ kSetWill(on); redo(); }); sw.querySelector('.n-sw').classList.add('kwill'); wr.appendChild(sw); b.appendChild(wr);
    b.appendChild(el('b','n-fl','Sorteren')); b.appendChild(nPills(KSORT.map(function(s,i){ return [i, s]; }), BF.sort, function(i){ BF.sort=i; redo(); }, 'n-fsort'));
    var g=el('div','n-filt n-filt2'), set=function(k, num){ return function(x){ BF[k]=num?+x:x; redo(); }; };
    g.appendChild(trfSel('Potentieel', BF_POT.map(function(a,i){ return [a[0],i]; }), BF.pot||0, set('pot',1)));
    g.appendChild(trfSel('Leeftijd', BF_AGE.map(function(a,i){ return [a[0],i]; }), BF.age, set('age',1)));
    g.appendChild(trfSel('Score', BF_RAT.map(function(a,i){ return [a[0],i]; }), BF.rat, set('rat',1)));
    if(mode==='buy') g.appendChild(trfSel('Prijs', BF_PRICE.map(function(a,i){ return [a[0],i]; }), BF.price, set('price',1)));
    g.appendChild(trfSel('Competitie', [['Alle','']].concat(CURDB().filter(function(L){ return S.lg[L.id]; }).map(function(L){ return [lgName(L.id), L.id]; })), BF.lg, set('lg')));
    g.appendChild(trfSel('Nationaliteit', [['Alle','']].concat(natList().map(function(c){ return [natName(c), c]; })), BF.nat, set('nat')));
    g.appendChild(trfSel('Contract', BF_CT.map(function(a,i){ return [a[0],i]; }), BF.ct||0, set('ct',1)));
    g.appendChild(trfSel('Voet', BF_FT.map(function(a,i){ return [a[0],i]; }), BF.ft||0, set('ft',1)));
    b.appendChild(g);
    var ft=el('div','n-fft2'), wb=el('button','n-obtn kwis','Wissen'); wb.type='button'; wb.addEventListener('click', function(){ BF.age=0; BF.rat=0; BF.price=1; BF.lg=''; BF.nat=''; BF.pot=0; BF.ct=0; BF.ft=0; BF.pos=[]; BF.q=''; BF.sort=0; redo(); });
    var r2=kList(mode, BF), sh=el('button','n-gbtn kshow','Toon '+kNum(r2.shown)+' speler'+(r2.shown===1?'':'s')); sh.type='button'; sh.addEventListener('click', function(){ nSheetClose(); render(); }); ft.appendChild(wb); ft.appendChild(sh); b.appendChild(ft); }, 'n-fsheet'); }
/* ---- het zoekscherm: zoekveld + Filters · N, chips, telling, lijst ---- */
kScreen=function(v, mode){ var open=trOpen(), chips=kChips(mode);
  var bar=el('div','n-srch'), lab=el('label','n-q'); lab.innerHTML=ico('search',20); var inp=el('input','kq'); inp.type='search'; inp.placeholder='Zoek speler of club'; inp.value=BF.q; inp.setAttribute('aria-label','Zoek speler of club'); var tmo=null;
  inp.addEventListener('input', function(){ clearTimeout(tmo); tmo=setTimeout(function(){ BF.q=inp.value; BF.n=30; render(); var ni=document.querySelector('.kq'); if(ni){ ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); } }, 450); }); lab.appendChild(inp); bar.appendChild(lab);
  var fb=el('button','kfil n-mf'+(chips.length?' on':'')); fb.type='button'; fb.innerHTML='<span>Filters'+(chips.length?' · '+chips.length:'')+'</span>'; fb.setAttribute('aria-label','Filters'+(chips.length?', '+chips.length+' actief':'')); fb.addEventListener('click', function(){ kFilterSheet(mode); }); bar.appendChild(fb); v.appendChild(bar);
  if(chips.length){ var ac=el('div','kact n-chips n-chiprow'); chips.forEach(function(a){ var x=nChipX(a[1], function(){ kReset(BF, a[0]); BF.n=30; render(); }); x.classList.add('kchip'); ac.appendChild(x); }); v.appendChild(ac); }
  var r=kList(mode, BF), cl=el('div','kcnt n-cnt2'); cl.innerHTML='<span>'+(mode==='buy'&&BUYF!=='all'?esc18(BUYN[BUYF])+' · ':'')+kNum(r.total)+' speler'+(r.total===1?'':'s')+' · '+kNum(r.will)+' wil'+(r.will===1?'':'len')+' komen'+(KWILL?'':' · iedereen getoond')+'</span>'; v.appendChild(cl);
  if(mode==='buy' && !open) v.appendChild(el('p','kmsg','De transferperiode is gesloten: je ziet alleen vrije spelers.'));
  if(mode==='loan' && !open){ v.appendChild(el('p','kmsg','Huren kan alleen in een transferperiode. Volgende: '+nextWinTxt()+'.')); }
  var L=el('div','klist n-rows'); if(!r.list.length) L.appendChild(el('p','kmsg', KWILL&&r.total?'Niemand die wil komen. Zet "Alleen wie wil komen" uit in Filters.':'Niets gevonden. Probeer minder filters.'));
  r.list.forEach(function(p){ L.appendChild(kRow(p, mode)); }); v.appendChild(L);
  if(r.shown>r.list.length){ var more=el('button','n-obtn kmore','Meer tonen ('+(r.shown-r.list.length)+')'); more.type='button'; more.addEventListener('click', function(){ BF.n+=30; render(); }); v.appendChild(more); }
  if(mode==='bar') v.appendChild(el('p','kmsg','Vrije spelers teken je meteen. Een speler met een aflopend contract kun je vanaf de winter een voorcontract geven.')); };
kRow=(function(old){ return function(p, mode){ if(mode!=='loan') return old(p, mode); var C=CL[p.club]; return trfRowEl(p, (C?C.n:'')+' · '+p.age+' jaar'+(p._ok?'':' · wil niet'), p.ovr+upMark(p), 'huur '+eur(loanFee(p)), function(){ trfSheet(p.id, 'loan'); }, p._ok?'':' no'); }; })(kRow);
/* Huren: zelfde zoekscherm, daaronder wie je huurt en uitleent */
trLoans18=(function(old){ return function(v){ if(trOpen()) kScreen(v, 'loan'); else v.appendChild(el('p','kmsg','Huren kan alleen in een transferperiode. Volgende: '+nextWinTxt()+'.'));
  var me=CL[S.club], inn=me.pl.filter(function(pid){ return PL[pid].loanFrom; }), out=Object.keys(PL).filter(function(k){ return PL[k].loanFrom===S.club && PL[k].club!==S.club; });
  if(inn.length){ v.appendChild(nHead('Gehuurd', inn.length+' speler'+(inn.length>1?'s':''))); inn.forEach(function(pid){ var p=PL[pid]; v.appendChild(trfRowEl(p, 'van '+CL[p.loanFrom].n, String(p.ovr), p.optPrice?'optie '+eur(p.optPrice):'tot einde seizoen', function(){ OLD_OPEN(pid); })); }); }
  if(out.length){ v.appendChild(nHead('Uitgeleend', out.length+' speler'+(out.length>1?'s':''))); out.forEach(function(pid){ var p=PL[pid]; v.appendChild(trfRowEl(p, 'bij '+CL[p.club].n, p.ovr+upMark(p), 'terug na het seizoen', function(){ OLD_OPEN(pid); })); }); } }; })(trLoans18);
/* ================= Versie 16, deel 2: transfers meteen afronden ================= */
/* onderhandelingen per transferperiode: S.neg = {k: sleutel van de periode, p: {pid: {n: aantal biedingen, co: tegenbod of 0, rej: geweigerde tegenbiedingen}}} */
var TRF_MSG={};
function negOf(pid){ var W=winInfo(), k=W.open?W.key:(S.neg&&S.neg.k); if(!S.neg || (W.open && S.neg.k!==W.key)){ S.neg={k:W.key||'', p:{}}; TRF_MSG={}; S.sent=(S.sent||[]).filter(function(b){ return !b.k; }); } return S.neg.p[pid]||(S.neg.p[pid]={n:0, co:0, rej:0}); }
function trfHist(){ var k=S.neg&&S.neg.k; return (S.sent||[]).filter(function(b){ return b.k ? b.k===k : (b.st==='y'||b.st==='w'); }); }
function trfLog(p, amt, st){ negOf(p.id); (S.sent||(S.sent=[])).push({pid:p.id, amt:amt, st:st, c:p.club, k:S.neg.k, w:S.week}); }
function trfCounterAmt(p, amt, rej){ var key=clubSit(p).k==='key', base=dealPrice(p)*(0.97+Math.random()*0.08)*(key?1.1:1)*Math.pow(1.05, rej||0); return Math.round(Math.max(amt*1.02, base)/10000)*10000; }
function trfDone(p, amt, st){ var I=buyInfo(p), C=CL[p.club]; trfLog(p, amt, st); delete TRF_MSG[p.id]; nSheetClose(true); buyPlayer(p.id, amt, I.wage, 3); try{ if(C) S.inbox.unshift({t:p.n+' komt over van '+C.n, d:'Transfersom '+eur(amt)+'.', w:S.week}); }catch(e){} render(); }
function trfBid(p, amt){ var N=negOf(p.id), C=CL[p.club]; if(!trOpen() || !willJoin(p) || amt>S.money) return; if(N.n>=3){ nSheetRedo(); return; } N.n++;
  if(Math.random()<bidChance(p, amt)){ trfDone(p, amt, 'ok'); return; }
  if(Math.random()<0.5){ N.co=trfCounterAmt(p, amt, N.rej); TRF_MSG[p.id]=null; }
  else { trfLog(p, amt, 'n'); TRF_MSG[p.id]={t:N.n>=3?C.n+' weigert en praat niet meer over deze speler':C.n+' weigert je bod van '+eur(amt), k:'no'}; }
  save(); nSheetRedo(); }
function trfCounterYes(p){ var N=negOf(p.id); if(!N.co || S.money<N.co) return; var a=N.co; N.co=0; trfDone(p, a, 'cy'); }
function trfCounterNo(p){ var N=negOf(p.id), C=CL[p.club]; if(!N.co) return; trfLog(p, N.co, 'cr'); N.rej++; N.co=0; TRF_MSG[p.id]={t:N.n>=3?C.n+' praat niet meer over deze speler':'Je weigert het tegenbod. Een volgend tegenbod ligt hoger.', k:'no'}; save(); }
/* oude carrières: een wachtend bod wordt bij het laden meteen beslist; een aanvaard bod houdt zijn knop Tekenen tot het verloopt */
migrate=(function(old){ return function(){ old(); if(!S.neg) S.neg={k:'', p:{}}; (S.sent||[]).forEach(function(b){ if(b.st==='w') try{ trfDecide(b); }catch(e){ b.st='n'; } }); }; })(migrate);
trfWeek=(function(old){ return function(){ var L=S.sent||[]; S.sent=L.filter(function(b){ return !b.k; }); try{ old(); } finally{ S.sent=(S.sent||[]).concat(L.filter(function(b){ return b.k; })); } }; })(trfWeek);
trfCount=function(){ return bidList().length+(S.sent||[]).filter(function(b){ return b.st==='y' && !b.k; }).length+folDots(); };
/* ================= Versie 16, deel 5: "Wil komen" realistischer =================
   Basis: score <= sterkte van je club + 4 (31+: +4, vrije speler: +2, uit een duidelijk sterkere competitie: -2).
   Basisspeler bij een club die minstens 5 sterker is: komt alleen als hij 31+ is. Alles per week in een geheugen, niets in de save. */
var WJ={k:'', ts:{}, lu:{}, lm:{}}, WJ_BASE=4, WJ_OLD=4, WJ_FREE=2, WJ_LG=2, WJ_LGR=1.25, WJ_STRONG=5;
function wjMemo(){ var k=S.season+'|'+S.week+'|'+S.club+'|'+(S.money>0); if(WJ.k!==k) WJ={k:k, ts:{}, lu:{}, lm:{}}; return WJ; }
function wjStr(id){ var M=wjMemo(); if(M.ts[id]===undefined) M.ts[id]=Math.round(teamStr(id)); return M.ts[id]; }
function wjLm(lg){ var M=wjMemo(); if(M.lm[lg]===undefined){ var L=S.lg[lg]; M.lm[lg]=L&&L.clubs.length?lgMult(L.clubs.reduce(function(a,id){ return a+(CL[id]?CL[id].rep:0); },0)/L.clubs.length):1; } return M.lm[lg]; }
function wjStarter(p){ var M=wjMemo(); if(!M.lu[p.club]){ var o={}; (lineupOf(p.club)||[]).forEach(function(x){ o[x]=1; }); M.lu[p.club]=o; } return !!M.lu[p.club][p.id]; }
function joinInfo(p){ var me=CL[S.club]; if(!me || p.club===S.club) return {ok:true, why:''};
  var C=CL[p.club]; if(C && C.nt) C=null; var my=wjStr(S.club), lim=my+WJ_BASE, strongLg=false;
  if(p.age>=31) lim+=WJ_OLD; if(!C) lim+=WJ_FREE;
  if(C && C.lg && me.lg && C.lg!==me.lg && wjLm(C.lg)>=wjLm(me.lg)*WJ_LGR){ lim-=WJ_LG; strongLg=true; }
  if(C && p.age<31 && wjStr(p.club)>=my+WJ_STRONG && wjStarter(p)) return {ok:false, why:'basisspeler bij een sterkere club'};
  if(p.ovr>lim) return {ok:false, why:strongLg?'te goed voor je club en speelt in een sterkere competitie':'te goed voor je club'};
  return {ok:true, why:''}; }
willJoin=function(p){ return joinInfo(p).ok; };
function wjSet(o){ if(o.b!==undefined) WJ_BASE=o.b; if(o.o!==undefined) WJ_OLD=o.o; if(o.f!==undefined) WJ_FREE=o.f; if(o.l!==undefined) WJ_LG=o.l; if(o.r!==undefined) WJ_LGR=o.r; if(o.s!==undefined) WJ_STRONG=o.s; WJ.k=''; }
