/* ================= tactiek: stijlen, mentaliteit, tempo, speelstijl, effect in de simulatie, meer formaties ================= */
/* ---- 1. meer formaties ---- */
var FORMS_BASE=FORMS.slice();
/* computer- en landenploegen kiezen uit de oorspronkelijke 15 formaties (sneller); Beste opstelling van je eigen ploeg probeert ze allemaal */
bestXI=(function(old){ return function(id, onlyForm){ if(onlyForm || (S && id===S.club)) return old(id, onlyForm); var keep=FORMS; FORMS=FORMS_BASE; try{ return old(id); } finally { FORMS=keep; } }; })(bestXI);
(function(){ var G=[['GK',34,101,'DM']], D4=[['DF',9,86,'LA'],['DF',26,89,'CV'],['DF',42,89,'CV'],['DF',59,86,'RA']], D3=[['DF',18,88,'CV'],['DF',34,90,'CV'],['DF',50,88,'CV']], D5=[['DF',6,82,'LA'],['DF',20,88,'CV'],['DF',34,90,'CV'],['DF',48,88,'CV'],['DF',62,82,'RA']], WB=[['DF',6,76,'LA'],['DF',20,88,'CV'],['DF',34,90,'CV'],['DF',48,88,'CV'],['DF',62,76,'RA']];
  var X={'4-2-4':D4.concat([['MF',26,75,'VM'],['MF',42,75,'VM'],['FW',8,58,'LV'],['FW',26,55,'CA'],['FW',42,55,'CA'],['FW',60,58,'RV']]),
   '4-3-3a':D4.concat([['MF',34,77,'VM'],['MF',22,67,'AM'],['MF',46,67,'AM'],['FW',10,57,'LV'],['FW',34,54,'CA'],['FW',58,57,'RV']]),
   '4-3-3v':D4.concat([['MF',34,81,'VM'],['MF',20,72,'VM'],['MF',48,72,'VM'],['FW',10,58,'LV'],['FW',34,55,'CA'],['FW',58,58,'RV']]),
   '4-6-0':D4.concat([['MF',26,78,'VM'],['MF',42,78,'VM'],['MF',8,65,'LV'],['MF',60,65,'RV'],['MF',34,66,'AM'],['MF',34,57,'AM']]),
   '4-1-3-2':D4.concat([['MF',34,80,'VM'],['MF',12,68,'LV'],['MF',34,68,'AM'],['MF',56,68,'RV'],['FW',26,55,'CA'],['FW',42,55,'CA']]),
   '3-5-1-1':D3.concat([['MF',6,70,'LA'],['MF',22,74,'VM'],['MF',34,77,'VM'],['MF',46,74,'VM'],['MF',62,70,'RA'],['MF',34,62,'AM'],['FW',34,54,'CA']]),
   '3-1-4-2':D3.concat([['MF',34,80,'VM'],['MF',8,68,'LA'],['MF',24,69,'AM'],['MF',44,69,'AM'],['MF',60,68,'RA'],['FW',26,55,'CA'],['FW',42,55,'CA']]),
   '5-2-3':D5.concat([['MF',26,74,'VM'],['MF',42,74,'VM'],['FW',10,57,'LV'],['FW',34,54,'CA'],['FW',58,57,'RV']]),
   '5-3-2v':WB.concat([['MF',20,71,'VM'],['MF',34,74,'AM'],['MF',48,71,'VM'],['FW',26,56,'CA'],['FW',42,56,'CA']])};
  Object.keys(X).forEach(function(k){ FORM[k]=G.concat(X[k]); }); FORMS=Object.keys(FORM); })();
var FNAME={'4-3-3a':'4-3-3 aanvallend','4-3-3v':'4-3-3 verdedigend','4-6-0':'4-6-0 (valse 9)','5-3-2v':'5-3-2 vleugelbacks'};
function fName(f){ return FNAME[f]||f; }
function fDefs(f){ return (FORM[f]||[]).filter(function(s){ return s[0]==='DF'; }).length; }
openFormPick=function(){ var me=CL[S.club], cur=me.form||'4-4-2', w=el('div',''); w.style.display='contents'; w.appendChild(el('h2','','KIES EEN FORMATIE'));
  [[4,'4 verdedigers'],[3,'3 verdedigers'],[5,'5 verdedigers']].forEach(function(gp){ var L=FORMS.filter(function(f){ return fDefs(f)===gp[0]; }); if(!L.length) return; w.appendChild(el('h3','fgh',gp[1])); var g=el('div','fgrid');
    L.forEach(function(f){ var b=el('button','btnb'+(cur===f?' green':''),fName(f)); b.type='button'; b.addEventListener('click', function(){ me.form=f; me.lineup=null; SEL=null; closeBox(); save(); render(); }); g.appendChild(b); }); w.appendChild(g); });
  var c=el('button','btnb sm grey','Sluiten'); c.type='button'; c.addEventListener('click', closeBox); w.appendChild(c); openBox(w); };
/* ---- 2. stijlen en instellingen ---- */
ICONS.t_bal='M12 3v18M6 21h12M4 8h16M4 8l-2 6h4zM20 8l-2 6h4z'; ICONS.t_tiki='M6 18L12 6l6 12zM6 18a1.5 1.5 0 1 0 .01 0M12 6a1.5 1.5 0 1 0 .01 0M18 18a1.5 1.5 0 1 0 .01 0'; ICONS.t_cnt='M13 2L4 14h7l-1 8 9-12h-7z'; ICONS.t_vle='M4 12h16M4 12l4-4M4 12l4 4M20 12l-4-4M20 12l-4 4'; ICONS.t_lan='M12 21V3M12 3l-5 5M12 3l5 5'; ICONS.t_bus='M5 4h14v13H5zM5 11h14M8 20v-3M16 20v-3'; ICONS.t_tot='M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4';
var MENT=['Zeer verdedigend','Verdedigend','Gebalanceerd','Aanvallend','Zeer aanvallend'], TEMPO=['Rustig','Normaal','Snel'], SPST={bal:'Balbezit', cnt:'Counter', vle:'Vleugelspel', lan:'Lange ballen', mix:'Gemengd'};
var TST={gebal:{n:'Gebalanceerd', ic:'t_bal', m:0, t:1, s:'mix', d:'Niets bijzonders: past bij elke ploeg en elke tegenstander.'},
  tiki:{n:'Tiki-taka', ic:'t_tiki', m:1, t:1, s:'bal', d:'Korte passes, veel balbezit en geduldig druk zetten. Vraagt goede passers.'},
  bal:{n:'Balbezit', ic:'ball', m:0, t:0, s:'bal', d:'De bal houden en weinig weggeven. Sterk tegen de bus en lange ballen, kwetsbaar voor de counter.'},
  cnt:{n:'Counter', ic:'t_cnt', m:-1, t:2, s:'cnt', d:'Laten komen en snel omschakelen. Vraagt snelle aanvallers, sterk tegen aanvallende ploegen.'},
  vle:{n:'Vleugelspel', ic:'t_vle', m:1, t:1, s:'vle', d:'Via de flanken naar voren. Vraagt sterke backs en vleugelspelers, sterk tegen de bus.'},
  lan:{n:'Lange ballen', ic:'t_lan', m:0, t:2, s:'lan', d:'Snel en lang naar de spitsen. Sterk tegen ploegen die hoog druk zetten, zwak tegen balbezit.'},
  bus:{n:'Bus parkeren', ic:'t_bus', m:-2, t:0, s:'mix', d:'Met tien man verdedigen: minder tegengoals, maar ook weinig eigen kansen.'},
  tot:{n:'Totaalvoetbal', ic:'t_tot', m:2, t:2, s:'mix', d:'Iedereen valt aan en zet druk. Veel kansen aan beide kanten, kost veel energie.'}};
var TSTK=['gebal','tiki','bal','cnt','vle','lan','bus','tot'];
function tacDefault(){ return {st:'gebal', m:0, t:1, s:'mix'}; }
function tacFromStyle(k){ var T=TST[k]; return {st:k, m:T.m, t:T.t, s:T.s}; }
function tacCustom(t){ var T=TST[t.st]; return !T || T.m!==t.m || T.t!==t.t || T.s!==t.s; }
function tacLabel(t){ t=t||S.tac; var T=TST[t.st]||TST.gebal; return T.n+(tacCustom(t)?' (aangepast)':''); }
/* stijl die het best past bij losse instellingen (voor computerploegen en weergave) */
function tacNearest(t){ var best='gebal', bd=99; TSTK.forEach(function(k){ var T=TST[k], d=Math.abs(T.m-t.m)+Math.abs(T.t-t.t)+(T.s===t.s?0:2); if(d<bd){ bd=d; best=k; } }); return best; }
/* ---- 3. effect in de simulatie ---- */
var TPC={_w:null};
function tacProf(id){ var wk=S.season+'|'+S.week; if(TPC._w!==wk) TPC={_w:wk}; if(TPC[id]) return TPC[id]; var C=CL[id], F=FORM[C.form]||FORM['4-4-2'], lu=lineupOf(id), pas=[], spd=[], wide=[], fw=[], all=[];
  lu.forEach(function(pid,i){ var p=PL[pid], s=F[i]; if(!p || !s) return; var a=attrsOf(p); all.push(p.ovr); if(s[0]==='MF') pas.push(a[1]); if(s[0]==='FW' || s[3]==='LV' || s[3]==='RV') spd.push(a[0]); if(['LA','RA','LV','RV'].indexOf(s[3])>=0) wide.push(p.ovr); if(s[0]==='FW' || s[3]==='CA') fw.push(p.ovr); });
  var av=function(x, d){ return x.length?x.reduce(function(q,y){ return q+y; },0)/x.length:d; }, A=av(all,70), exp=82+(A-75)*0.9;
  return (TPC[id]={str:teamStr(id), avg:A, pas:av(pas,exp), spd:av(spd,exp), wide:av(wide,A), fw:av(fw,A), fit:{bal:clamp((av(pas,exp)-exp)/6,-1,1), cnt:clamp((av(spd,exp)-exp)/6,-1,1), vle:clamp((av(wide,A)-A)/4,-1,1), lan:clamp((av(fw,A)-A)/4,-1,1), mix:0}}); }
function tacPress(t){ return t.m+t.t-1; }
var TAC_FORCE=null;
function tacOf(id, opp){ if(TAC_FORCE && TAC_FORCE[id]) return TAC_FORCE[id]; if(S && id===S.club && S.tac) return S.tac; return aiTac(id, opp).t; }
/* computerploegen: kiezen volgens het sterkteverschil en hun spelers; vast per wedstrijd (zelfde keuze bij Volgende wedstrijd en in de simulatie) */
function aiWeights(id, opp){ var d=tacProf(id).str-tacProf(opp).str, w;
  if(d<=-7) w={bus:40, cnt:40, lan:15, gebal:5}; else if(d<=-3) w={cnt:35, gebal:25, lan:20, bus:10, vle:10}; else if(d<3) w={gebal:30, vle:15, bal:15, cnt:15, lan:10, tiki:10, tot:5}; else if(d<7) w={bal:25, vle:25, gebal:20, tiki:20, tot:10}; else w={tiki:30, bal:25, tot:20, vle:20, gebal:5};
  var P=tacProf(id).fit; ['tiki','bal'].forEach(function(k){ if(w[k]) w[k]*=1+0.5*P.bal; }); if(w.cnt) w.cnt*=1+0.5*P.cnt; if(w.vle) w.vle*=1+0.5*P.vle; if(w.lan) w.lan*=1+0.5*P.lan; return w; }
function aiTac(id, opp){ var w=aiWeights(id, opp), ks=Object.keys(w), tot=ks.reduce(function(a,k){ return a+w[k]; },0), R=seedRng(((S&&S.sseed)||'k')+'|'+S.season+'|'+S.week+'|'+id+'|'+opp)(), r=R*tot, pick_=ks[ks.length-1], likely=ks[0];
  for(var i=0;i<ks.length;i++){ if(w[ks[i]]>w[likely]) likely=ks[i]; } for(var j=0;j<ks.length;j++){ r-=w[ks[j]]; if(r<=0){ pick_=ks[j]; break; } }
  return {t:tacFromStyle(pick_), likely:likely}; }
/* aanvalsfactor voor ploeg id (A) en voor de tegenstander (D) */
var TK={fit:0.144, balA:0.892, balD:0.91, balDef:1.18, cntOff:1.216, cntBal:1.216, cntVle:1.144, cntDef:0.748, vleDef:1.18, vleLan:1.108, lanPr1:1.18, lanPr3:1.25, lanBal:0.82};
function tacDeep(ot){ return ot.m<=-2 || (ot.m<=-1 && ot.s!=='cnt'); }
function tacSide(id, t, o, ot){ var A=1+0.06*t.m, D=1+0.06*t.m, P=tacProf(id).fit, s=t.s, sp=1+0.05*(t.t-1); A*=sp; D*=sp;
  if(s==='bal'){ A*=TK.balA+TK.fit*P.bal; D*=TK.balD; if(tacDeep(ot)) A*=TK.balDef; }
  else if(s==='cnt'){ var cb=1; if(ot.m>=1) cb=Math.max(cb,TK.cntOff); if(ot.s==='bal') cb=Math.max(cb,TK.cntBal); if(ot.s==='vle') cb=Math.max(cb,TK.cntVle); A*=(1+TK.fit*P.cnt)*cb; if(ot.m<=-1) A*=TK.cntDef; }
  else if(s==='vle'){ A*=1+TK.fit*P.vle; if(tacDeep(ot)) A*=TK.vleDef; if(ot.s==='lan') A*=TK.vleLan; }
  else if(s==='lan'){ A*=1+TK.fit*P.lan; var pr=tacPress(ot); A*=pr>=3?TK.lanPr3:(pr>=1?TK.lanPr1:1); if(ot.s==='bal') A*=TK.lanBal; }
  return {A:A, D:D}; }
var LASTTAC=null;
function tacMult(h, a){ if(!S || !CL[h] || !CL[a]) return [1,1]; var th=tacOf(h,a), ta=tacOf(a,h), H=tacSide(h,th,a,ta), Aw=tacSide(a,ta,h,th);
  var lh=clamp(H.A*Aw.D, 0.75, 1.35), la=clamp(Aw.A*H.D, 0.75, 1.35); LASTTAC={h:h, a:a, th:th, ta:ta}; return [lh, la]; }
function tacPosOne(t){ return (t.s==='bal'?9:(t.s==='cnt'?-8:(t.s==='lan'?-6:0)))+t.m*2-(t.t===2?2:0); }
function tacPosShift(h, a){ if(!LASTTAC || LASTTAC.h!==h || LASTTAC.a!==a) return 0; return tacPosOne(LASTTAC.th)-tacPosOne(LASTTAC.ta); }
function tacFitCost(){ var t=S.tac||tacDefault(); return (t.t===2?4:(t.t===0?-2:0))+(t.m>=2?2:0); }
/* tips: wat werkt tegen elke stijl */
var TTIP={gebal:'kies wat bij je spelers past; counter werkt hier slecht.', tiki:'counter.', bal:'counter.', cnt:'niet zelf aanvallen: gebalanceerd of de bus parkeren.', vle:'counter.', lan:'balbezit of tiki-taka.', bus:'geduldig balbezit, tiki-taka of vleugelspel.', tot:'counter of lange ballen.'};
/* ---- 4. tegenstander inschatten ---- */
function oppTacInfo(fx){ if(!fx || fx.intl) return null; var opp=fx.h===S.club?fx.a:fx.h; if(!CL[opp]) return null; var A=aiTac(opp, S.club), sure=S.oppScout===opp, k=sure?A.t.st:A.likely; return {opp:opp, k:k, sure:sure}; }
function oppTacHTML(fx){ var o=oppTacInfo(fx); if(!o) return ''; var T=TST[o.k]; return '<div class="opptac">'+ico(T.ic,22)+'<span><b>'+(o.sure?'Zeker (gescout): ':'Verwacht: ')+T.n+'.</b> Tip: '+TTIP[o.k]+'</span></div>'; }
openMatch=(function(old){ return function(){ old(); var fx=myFixture(); if(!fx || fx.intl || noClub()) return; var b=$('mBody'), vs=b.querySelector('.vs'); if(!vs) return; var d=el('div','tacnext'); d.innerHTML='<div class="mytac">'+ico((TST[S.tac.st]||TST.gebal).ic,22)+'<span>Jouw tactiek: <b>'+tacLabel()+'</b> <button type="button" class="tacgo">wijzigen</button></span></div>'+oppTacHTML(fx); d.querySelector('.tacgo').addEventListener('click', function(){ closeBox(); go('tactic'); }); vs.parentNode.insertBefore(d, vs.nextSibling); }; })(openMatch);
/* uitslag: hoe pakten de tactieken uit */
simOne=(function(old){ return function(){ LASTTAC=null; var res=old(); if(res && res.fx && LASTTAC && LASTTAC.h===res.fx.h && LASTTAC.a===res.fx.a) res.tac={th:LASTTAC.th, ta:LASTTAC.ta}; return res; }; })(simOne);
function tacResHTML(res){ if(!res || !res.tac || !res.st) return ''; var f=res.fx, mineH=f.h===S.club, my=mineH?res.tac.th:res.tac.ta, op=mineH?res.tac.ta:res.tac.th, pos=res.st.pos[mineH?0:1], sh=res.st.sh[mineH?0:1], osh=res.st.sh[mineH?1:0], k=tacNearest(op), mk=my.st;
  var P=tacProf(S.club).fit, fitTxt=my.s==='mix'?'':(P[my.s]>0.3?' Je spelers passen goed bij je speelstijl.':(P[my.s]<-0.3?' Je spelers passen niet goed bij je speelstijl.':''));
  return '<div class="tacres"><b>Tactiek:</b> '+tacLabel(my)+' tegen '+TST[k].n+'. Balbezit '+pos+'%, schoten '+sh+' tegen '+osh+'.'+fitTxt+'</div>'; }
showRes=(function(old){ return function(res, pos0, s0){ old(res, pos0, s0); var h=tacResHTML(res); if(!h) return; var b=$('mBody'), sb=b.querySelector('.sbars'); var d=el('div',''); d.innerHTML=h; if(sb) sb.parentNode.insertBefore(d.firstChild, sb.nextSibling); }; })(showRes);
/* ---- tabblad Tactiek ---- */
TITLES.tactic='Tactiek'; NAVGRP.tactic='team';
function teamTabs(cur){ var tabs=el('div','ttabs'); tabs.style.margin='0'; [['team','MIJN TEAM'],['tactic','TACTIEK'],['roles','ROLLEN']].forEach(function(x){ var b=el('button','',x[1]); b.type='button'; b.setAttribute('aria-pressed',x[0]===cur?'true':'false'); b.addEventListener('click', function(){ if(x[0]!==cur) go(x[0]); }); tabs.appendChild(b); }); return tabs; }
function swapTabs(cur){ var g=$('gSubL'); if(!g) return; var old=g.querySelector('.ttabs'); var t=teamTabs(cur); if(old) g.replaceChild(t, old); else g.appendChild(t); }
rTeam=(function(old){ return function(v){ old(v); if(noClub() && !isNT()) return; swapTabs('team'); var tc=v.querySelector('.tctl'); if(tc){ Array.prototype.forEach.call(tc.querySelectorAll('.opt'), function(b,i){ if(i===0){ b.innerHTML='Tactiek<small>'+tacLabel()+'</small>'; var nb=b.cloneNode(true); nb.addEventListener('click', function(){ go('tactic'); }); b.parentNode.replaceChild(nb,b); } else b.remove(); }); } }; })(rTeam);
rRoles=(function(old){ return function(v){ old(v); swapTabs('roles'); }; })(rRoles);
function pills(list, cur, fn){ var t=el('div','ttabs tpills'); list.forEach(function(x){ var b=el('button','',x[1]); b.type='button'; b.setAttribute('aria-pressed', x[0]===cur?'true':'false'); b.addEventListener('click', function(){ fn(x[0]); }); t.appendChild(b); }); return t; }
XSCR.tactic=function(v){ if(!S.tac) S.tac=tacDefault(); swapTabs('tactic'); var t=S.tac, T=TST[t.st]||TST.gebal;
  var hd=el('div','panel tachd'); hd.innerHTML='<div class="tacnow">'+ico(T.ic,40)+'<div><small>Gekozen stijl</small><b>'+tacLabel()+'</b><span>'+MENT[t.m+2]+' · tempo '+TEMPO[t.t].toLowerCase()+' · '+SPST[t.s].toLowerCase()+'</span></div></div>'; v.appendChild(hd);
  var g=el('div','tacgrid'); TSTK.forEach(function(k){ var X=TST[k], b=el('button','tacst'+(t.st===k?' on':'')); b.type='button'; b.innerHTML=ico(X.ic,28)+'<b>'+X.n+'</b><span>'+X.d+'</span>'; b.addEventListener('click', function(){ S.tac=tacFromStyle(k); save(); toast('Tactiek: '+X.n); render(); }); g.appendChild(b); }); v.appendChild(g);
  var adj=el('div','panel tacadj'); adj.appendChild(el('h3','','Bijstellen'));
  adj.appendChild(el('b','','Mentaliteit')); adj.appendChild(pills(MENT.map(function(n,i){ return [i-2, n]; }), t.m, function(x){ S.tac.m=x; save(); render(); }));
  adj.appendChild(el('b','','Tempo')); adj.appendChild(pills(TEMPO.map(function(n,i){ return [i, n]; }), t.t, function(x){ S.tac.t=x; save(); render(); }));
  adj.appendChild(el('b','','Speelstijl')); adj.appendChild(pills(Object.keys(SPST).map(function(k){ return [k, SPST[k]]; }), t.s, function(x){ S.tac.s=x; save(); render(); }));
  var P=tacProf(S.club), F=P.fit, fitRow=function(n,v,f){ return '<li>'+n+': <b>'+Math.round(v)+'</b> <span class="'+(f>0.3?'pos':(f<-0.3?'neg':''))+'">'+(f>0.3?'past goed':(f<-0.3?'past minder':'gemiddeld'))+'</span></li>'; };
  adj.appendChild(el('p','muted','Aanvallender geeft meer kansen voor jou én de tegenstander. Snel tempo geeft meer kansen aan beide kanten en kost '+(tacFitCost()>0?tacFitCost()+'% extra':'meer')+' energie per wedstrijd.'));
  var fp=el('div','tacfit'); fp.innerHTML='<b>Past bij je spelers?</b><ul>'+fitRow('Passers op het middenveld (PAS, balbezit)',P.pas,F.bal)+fitRow('Snelheid voorin (SPD, counter)',P.spd,F.cnt)+fitRow('Flanken (vleugelspel)',P.wide,F.vle)+fitRow('Spitsen (lange ballen)',P.fw,F.lan)+'</ul>'; adj.appendChild(fp); v.appendChild(adj);
  var fx=myFixture(), oh=fx?oppTacHTML(fx):''; if(oh){ var op=el('div','panel'); op.innerHTML='<h3>Volgende tegenstander</h3>'+oh; v.appendChild(op); } };
/* startscherm */
rDash=(function(old){ return function(v){ old(v); if(noClub() || !S.tac) return; var k=v.querySelector('.hm-best .hm-k'); if(k) k.textContent+=' · '+tacLabel(); Array.prototype.forEach.call(v.querySelectorAll('.tile'), function(t){ var th=t.querySelector('.th'); if(th && /volgende wedstrijd/i.test(th.textContent)){ var tb=t.querySelector('.tb'); if(tb) tb.appendChild(el('span','','Tactiek: '+tacLabel())); } }); var nx=v.querySelector('.hm-next .hm-k'); if(nx && myFixture() && !myFixture().intl) nx.textContent+=' · tactiek: '+(TST[S.tac.st]||TST.gebal).n; }; })(rDash);
migrate=(function(old){ return function(){ old(); if(!S.tac || !TST[S.tac.st]) S.tac=tacDefault(); }; })(migrate);
newGame=(function(old){ return function(c,e){ old(c,e); S.tac=tacDefault(); }; })(newGame);
