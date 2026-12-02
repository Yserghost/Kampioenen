/* ================= formatieslot, trainingsniveaus en faciliteiten met cijfers ================= */
ICONS.unlock='M6 11h12v10H6zM8 11V8a4 4 0 0 1 7.6-1.7';
function nl1(x, d){ d=d===undefined?1:d; var m=Math.pow(10,d); return (Math.round(x*m)/m).toString().replace('.',','); }
function pctS(x, d){ return nl1(x*100, d===undefined?1:d)+'%'; }
function sgn(x, d){ return (x>=0?'+':'−')+nl1(Math.abs(x), d); }
function numS(n){ return Math.round(n).toLocaleString('nl-BE'); }
/* ---- 1. formatie vastzetten ---- */
function toggleFormLock(){ S.formLock=!S.formLock; save(); toast(S.formLock?'Formatie vastgezet: '+(CL[S.club].form||'4-4-2')+'. Beste opstelling houdt deze formatie.':'Formatie los: Beste opstelling probeert alle formaties.'); render(); }
function lockBtn(){ var b=el('button','flock'+(S.formLock?' on':'')); b.type='button'; b.setAttribute('aria-pressed', S.formLock?'true':'false'); b.setAttribute('aria-label', S.formLock?'Formatie vast, tik om los te maken':'Formatie los, tik om vast te zetten'); b.innerHTML=ico(S.formLock?'lock':'unlock', 24); b.addEventListener('click', function(e){ e.stopPropagation(); toggleFormLock(); }); return b; }
rTeam=(function(old){ return function(v){ old(v); var fs=v.querySelector('.fsel'); if(fs && !v.querySelector('.flock')) fs.parentNode.insertBefore(lockBtn(), fs.nextSibling); var bb=v.querySelector('.bestrow .btnb.green'); if(bb){ bb.innerHTML='★ BESTE<br>OPSTELLING'; bb.classList.add('two'); } }; })(rTeam);
/* ---- 3. training ---- */
function trWeeksLeft(){ var L=myLeague(); return L?Math.max(0, L.fx.length-L.round):0; }
function trWeeksSeason(){ var L=myLeague(); return L?L.fx.length:30; }
function trPlays(p){ return lineupOf(S.club).indexOf(p.id)>=0; }
/* verwachte groei: wekelijkse groei voor de resterende weken plus de verandering aan het einde van het seizoen (zelfde formules als weekly en endSeason) */
function trExpect(p, f, lvl, weeks){ weeks=weeks===undefined?trWeeksLeft():weeks; var room=Math.max(0,p.pot-p.ovr), r=growRate(p, f, trPlays(p), lvl), base=(p.gp||0)+r*weeks, sd=r*0.2887*Math.sqrt(weeks);
  var lo=Math.min(room, Math.floor(Math.max(0, base-1.28*sd))), hi=Math.min(room, Math.floor(base+1.28*sd)), e=Math.min(room, base), a1=p.age+1;
  if(a1<=24){ hi=Math.min(room, hi+2); e=Math.min(room, e+1); } else if(a1>=31){ lo-=3; e-=1.5; }
  return {lo:lo, hi:hi, e:e, r:r}; }
function rangeS(x){ var a=sgn(x.lo,0), b=sgn(x.hi,0); return x.lo===x.hi?a:a+' tot '+b; }
function trCost(f){ var T=TRL[trKey(f)], out=[]; out.push(T.e>0?'energie +'+T.e+' per week':(T.e<0?'energie −'+(-T.e)+' per week':'energie gewoon')); out.push(T.inj?'blessurekans '+pctS(T.inj)+' per week (≈ '+nl1(T.inj*trWeeksSeason())+' per seizoen)':'geen extra blessurerisico'); return out.join(' · '); }
function trBlocks(p){ var cur=trKey(S.train[p.id]), ci=TRK.indexOf(cur), w=el('div','trlv'); TRK.forEach(function(f,i){ var b=el('button','trb'+(i<=ci?' fill':'')+(i===ci?' cur':'')+' l'+(i+1), TRL[f].n); b.type='button'; b.setAttribute('aria-pressed', i===ci?'true':'false'); b.addEventListener('click', function(){ S.train[p.id]=f; save(); render(); }); w.appendChild(b); }); return w; }
function trCard(p){ var f=trKey(S.train[p.id]), x=trExpect(p, f), c=el('div','trc'), room=p.pot-p.ovr;
  var h=el('div','trh'); h.innerHTML=pb(p.det)+'<span class="trf">'+face(p,40)+'</span><button type="button" class="trn">'+bidEsc(p.n)+'</button><span class="tra">'+p.age+' j.</span><b class="tro">'+p.ovr+'</b>'; h.querySelector('.trn').addEventListener('click', function(){ openPlayer(p.id); }); c.appendChild(h);
  c.appendChild(trBlocks(p));
  var pg=el('div','trpg'), pc=Math.round(Math.min(1,p.gp||0)*100); pg.innerHTML=room>0?'<span>'+p.ovr+' → '+(p.ovr+1)+'</span><span class="pbar"><i style="width:'+pc+'%"></i></span><b>'+pc+'%</b>':'<span>Op zijn potentieel: groeit niet meer door training</span>'; c.appendChild(pg);
  var tx=el('div','trx'); tx.innerHTML='<b>Verwacht '+rangeS(x)+'</b> dit seizoen<br>'+trCost(f); c.appendChild(tx); return c; }
function ageTxt(){ var a=[], lo=0; AGEG.forEach(function(g){ a.push((g[0]>=99?'vanaf '+lo:(lo?lo+'–'+g[0]:'tot '+g[0]))+' jaar ×'+nl1(g[1])); lo=g[0]+1; }); return a.join(', '); }
function trHelp(){ var d=el('div','panel trhelp'); d.innerHTML='<h3>Waar hangt groei van af?</h3>'+
  '<p><b>Trainingscomplex</b> (niveau '+S.trainLvl+'): basis '+pctS(trainBase())+' van een punt per week, +0,6% per niveau.</p>'+
  '<p><b>Leeftijd:</b> '+ageTxt()+'. Einde seizoen: tot 24 jaar +0 tot +2, vanaf 31 jaar −0 tot −3.</p>'+
  '<p><b>Trainingsniveau:</b> '+TRK.map(function(f){ return TRL[f].n+' ×'+nl1(TRL[f].g,2); }).join(', ')+'.</p>'+
  '<p><b>Speeltijd:</b> gespeeld die week ×'+nl1(PLAY_ON,2)+', niet gespeeld ×'+nl1(PLAY_OFF,2)+', uitgeleend ×'+nl1(LOAN_G,2)+'.</p>'+
  '<p><b>Potentieel:</b> een speler groeit nooit boven zijn potentieel.</p>';
  return d; }
var TRGRP='all', TRG={all:['Iedereen',function(){ return true; }], young:['Jongeren (≤23)',function(p){ return p.age<=23; }], start:['Basis',function(p){ return trPlays(p); }], bench:['Bank',function(p){ return !trPlays(p); }], tired:['Vermoeid (<70%)',function(p){ return (p.fit===undefined?100:p.fit)<70; }]};
function trMass(){ var d=el('div','panel trmass'); d.appendChild(el('h3','','Iedereen in één keer'));
  var g=el('div','ttabs'); Object.keys(TRG).forEach(function(k){ var b=el('button','',TRG[k][0]); b.type='button'; b.setAttribute('aria-pressed', TRGRP===k?'true':'false'); b.addEventListener('click', function(){ TRGRP=k; render(); }); g.appendChild(b); }); d.appendChild(g);
  var r=el('div','trset'); TRK.forEach(function(f){ var b=el('button','btnb sm', TRL[f].n); b.type='button'; b.addEventListener('click', function(){ var n=0; CL[S.club].pl.forEach(function(pid){ var p=PL[pid]; if(p && !p.loanFrom && TRG[TRGRP][1](p)){ S.train[pid]=f; n++; } }); save(); toast(TRG[TRGRP][0]+': '+n+' speler'+(n===1?'':'s')+' op '+TRL[f].n); render(); }); r.appendChild(b); }); d.appendChild(r); return d; }
rTrain=function(v){ if(noClub()){ v.appendChild(el('p','muted','Trainen kan alleen bij een club.')); return; }
  v.appendChild(facPanel('train', true)); v.appendChild(trHelp()); v.appendChild(trMass());
  var list=CL[S.club].pl.map(function(pid){ return PL[pid]; }).filter(function(p){ return p && !p.loanFrom; }).sort(function(a,b){ return (b.pot-b.ovr)-(a.pot-a.ovr) || a.age-b.age; }), g=el('div','trlist');
  list.forEach(function(p){ g.appendChild(trCard(p)); }); v.appendChild(g); };
/* ---- 4. faciliteiten ---- */
function squadGrow(lvl){ var L=CL[S.club].pl.map(function(k){ return PL[k]; }).filter(function(p){ return p && !p.loanFrom; }), w=trWeeksSeason(); if(!L.length) return 0; return L.reduce(function(a,p){ return a+Math.min(Math.max(0,p.pot-p.ovr), growRate(p, S.train[p.id], trPlays(p), lvl)*w); },0)/L.length; }
function youthTxt(lvl){ var m=youthOvrMid(lvl), o0=clamp(m-4,40,80), o1=clamp(m+6,40,80), p0=clamp(o0+6+Math.round(lvl/3),55,95), p1=clamp(o1+16+Math.round(lvl/3),55,95); return [youthCount(lvl)+' talenten per seizoen', 'score '+o0+' tot '+o1, 'potentieel '+p0+' tot '+p1]; }
function scoutTxt(lvl){ return lvl>=4?['Potentieel van alle spelers zichtbaar (bereik van 10 punten)']:['Potentieel alleen zichtbaar bij je eigen spelers en bij spelers die je scout', 'Vanaf niveau 4 zie je het potentieel van alle spelers']; }
function medTxt(lvl){ var c=matchInjChance(lvl), w=trWeeksSeason(); return ['Blessurekans per basisspeler per wedstrijd: '+pctS(c,2), '≈ '+nl1(c*11*w)+' blessures per seizoen bij je basisspelers', 'Energieherstel: +'+fitRecover(lvl)+'% per week']; }
function facInfo(k){ var me=CL[S.club], eco=ERA_().eco, r=me.rep/70, I, lv, nx;
  if(k==='stad'){ I=bldInfo('stad'); var a0=homeAtt(me.cap), a1=homeAtt(me.cap+5000); return {k:k, n:'Stadion', lv:numS(me.cap)+' plaatsen', now:['Gemiddeld '+numS(a0)+' toeschouwers per thuiswedstrijd', 'Tickets: ≈ '+eur(ticketInc(a0))+' per thuiswedstrijd in de competitie'], next:['Capaciteit '+numS(me.cap+5000), 'Gemiddeld '+numS(a1)+' toeschouwers', 'Tickets: ≈ '+eur(ticketInc(a1))+' per thuiswedstrijd ('+sgn((ticketInc(a1)-ticketInc(a0))/1000,0)+'k)'], nxt:'na uitbreiding (+5.000)', cost:I.cost, weeks:I.weeks, max:false, build:true}; }
  if(k==='train'){ I=bldInfo('train'); lv=S.trainLvl; var g0=squadGrow(lv), g1=squadGrow(lv+1); return {k:k, n:'Trainingscomplex', lv:'niveau '+lv+'/20', now:['Basisgroei: '+pctS(trainBase(lv))+' van een punt per week', 'Je kern groeit ≈ +'+nl1(g0)+' punt per speler per seizoen (door training)'], next:['Basisgroei: '+pctS(trainBase(lv+1))+' per week ('+pctS(trainBase(lv+1)/trainBase(lv)-1,0)+' sneller)', '≈ +'+nl1(g1)+' punt per speler per seizoen ('+sgn(g1-g0,2)+')'], nxt:'niveau '+(lv+1), cost:I.cost, weeks:I.weeks, max:I.max, build:true}; }
  if(k==='youth'){ I=bldInfo('youth'); lv=S.youthLvl; return {k:k, n:'Jeugdcomplex', lv:'niveau '+lv+'/20', now:youthTxt(lv), next:youthTxt(Math.min(20,lv+1)), nxt:'niveau '+(lv+1), cost:I.cost, weeks:I.weeks, max:I.max, build:true}; }
  lv=S.fac[k]; var cost=Math.round(800000*lv*r*eco/1000)*1000;
  if(k==='med'){ var c0=matchInjChance(lv), c1=matchInjChance(lv+1); var nt=medTxt(lv+1); nt[0]+=' ('+pctS(1-c1/c0,0)+' minder blessures)'; nt[2]+=' ('+sgn(fitRecover(lv+1)-fitRecover(lv),0)+')'; return {k:k, n:'Medisch centrum', lv:'niveau '+lv+'/5', now:medTxt(lv), next:nt, nxt:'niveau '+(lv+1), cost:cost, weeks:0, max:lv>=5, upk:6000*eco}; }
  return {k:k, n:'Scoutingnetwerk', lv:'niveau '+lv+'/5', now:scoutTxt(lv), next:(lv+1>=4)!==(lv>=4)?scoutTxt(lv+1):['Je ziet niet meer dan nu'].concat(lv+1<4?['Pas vanaf niveau 4 zie je het potentieel van alle spelers']:[]), nxt:'niveau '+(lv+1), cost:cost, weeks:0, max:lv>=5, upk:6000*eco}; }
function facRun(k){ return (k==='stad'||k==='train'||k==='youth')?bldOf(k):null; }
function ulH(a){ return '<ul>'+a.map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ul>'; }
function facPanel(k, compact){ var F=facInfo(k), run=facRun(k), d=el('div','panel fac'); d.innerHTML='<div class="fach"><h3>'+F.n+'</h3><span>'+F.lv+'</span></div>'+ulH(F.now)+(F.max||compact?'':'<div class="facnx"><b>Na upgrade ('+F.nxt+'):</b>'+ulH(F.next)+'</div>');
  if(run){ var bb=el('div',''); bb.innerHTML=bldBar(run); d.appendChild(bb); }
  else if(F.max) d.appendChild(el('p','muted','Maximum bereikt.'));
  else { var b=el('button','btnb sm', (F.build?'Bouwen':'Upgraden')+' – '+eur(F.cost)+(F.weeks?', '+F.weeks+' weken':', meteen')); b.type='button'; b.addEventListener('click', function(){ openFacBox(k); }); d.appendChild(b); }
  return d; }
function openFacBox(k){ var F=facInfo(k); if(F.max){ toast('Al op het hoogste niveau'); return; } if(facRun(k)){ toast('Dit project is al in aanbouw'); return; }
  var w=el('div','facbox'); w.style.display='contents'; w.appendChild(el('h2','',(F.build?'BOUWEN: ':'UPGRADE: ')+F.n.toUpperCase()));
  var t=el('div','faccmp'); t.innerHTML='<div><b>Nu ('+F.lv+')</b>'+ulH(F.now)+'</div><div class="na"><b>Na upgrade ('+F.nxt+')</b>'+ulH(F.next)+'</div>'; w.appendChild(t);
  w.appendChild(el('p','facprice','Prijs: '+eur(F.cost)+' · bouwtijd: '+(F.weeks?F.weeks+' weken':'meteen klaar')+(F.upk?' · onderhoud +'+eur(F.upk)+' per week':'')+' · je budget: '+eur(S.money)));
  var row=el('div','yn2'), y=el('button','btnb green', F.build?'Bouwen':'Kopen'); y.type='button'; y.addEventListener('click', function(){ closeBox(); if(F.build){ startBuild(k); return; } if(S.money<F.cost){ toast('Te weinig geld'); return; } S.money-=F.cost; S.fac[k]++; save(); toast(F.n+': niveau '+S.fac[k]); render(); });
  var n=el('button','btnb grey','Annuleren'); n.type='button'; n.addEventListener('click', closeBox); row.appendChild(y); row.appendChild(n); w.appendChild(row); openBox(w); }
confirmBuild=function(k){ openFacBox(k); };
rClub=function(v){ var me=CL[S.club], pn=el('div','panel'); pn.appendChild(el('h3','','Financiën: '+eur(S.money)));
  if(S.last){ [['Tickets ('+numS(S.last.att)+' toeschouwers)',S.last.tickets],['Tv-geld',S.last.tv],['Sponsors',S.last.spons],['Lonen',-S.last.wages],['Onderhoud faciliteiten',-S.last.upkeep],['Saldo vorige week',S.last.net]].forEach(function(r){ pn.appendChild(el('p','',r[0]+': '+eur(r[1]))); }); } else pn.appendChild(el('p','muted','Na je eerste speelronde zie je hier je inkomsten en uitgaven.'));
  var tp=el('div','ttabs'); [[0.8,'Tickets laag'],[1,'Normaal'],[1.3,'Hoog']].forEach(function(o){ var b=el('button','',o[1]); b.type='button'; b.setAttribute('aria-pressed',S.ticket===o[0]?'true':'false'); b.addEventListener('click', function(){ S.ticket=o[0]; save(); render(); }); tp.appendChild(b); }); pn.appendChild(tp); v.appendChild(pn);
  var bo=el('div','panel'); bo.appendChild(el('h3','','Bestuur')); bo.appendChild(el('p','','Doel: '+(S.goalPos===1?'kampioen worden':'minstens '+S.goalPos+'e eindigen')+'. Je staat '+posOf(S.club)+'e. Vertrouwen: '+Math.round(S.board)+'%, supporters: '+Math.round(S.fans)+'%.')); v.appendChild(bo);
  ['stad','train','youth','med','scout'].forEach(function(k){ v.appendChild(facPanel(k)); }); if(typeof twoCol==='function') twoCol(v); };
rScouts=(function(old){ return function(v){ old(v); Array.prototype.forEach.call(v.querySelectorAll('button'), function(b){ if(/^UPGRADE/.test(b.textContent)){ var nb=b.cloneNode(true); nb.addEventListener('click', function(){ openFacBox('scout'); }); b.parentNode.replaceChild(nb, b); var p=el('p','muted', scoutTxt(S.fac.scout).join('. ')+'.'); nb.parentNode.insertBefore(p, nb); } }); }; })(rScouts);
rYouth=(function(old){ return function(v){ old(v); var first=v.querySelector('.panel'); if(first){ var p=el('p','muted','Jeugdcomplex niveau '+S.youthLvl+': '+youthTxt(S.youthLvl).join(', ')+'.'); first.appendChild(p); } }; })(rYouth);
migrate=(function(old){ return function(){ old(); if(S.formLock===undefined) S.formLock=false; if(S.train) Object.keys(S.train).forEach(function(k){ if(S.train[k]==='extra') S.train[k]='int'; }); }; })(migrate);
