/* ================= MANAGEMENT ================= */
var $=function(id){ return document.getElementById(id); };
function NARROW(){ var w=window.innerWidth, h=window.innerHeight; return w<=640 || (h>w && w<=1100); }
function el(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x!==undefined) e.textContent=x; return e; }
function rnd(a,b){ return a+Math.floor(Math.random()*(b-a+1)); }
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function dist(a,b){ return Math.hypot(a.x-b.x,a.y-b.y); }
function eur(v){ v=Math.round(v); var a=Math.abs(v); var s = a>=1e6 ? '\u20ac'+(a/1e6).toFixed(a>=1e7?0:1).replace('.',',')+' mln' : (a>=1e3 ? '\u20ac'+Math.round(a/1e3)+'k' : '\u20ac'+a); return (v<0?'\u2212':'')+s; }
var NAMES={BEL:[['Jens','Lars','Wout','Robbe','Senne','Arne','Tibo','Kobe','Milan','Lucas','Mathis','Nathan'],['Peeters','Janssens','Maes','Claes','Wouters','Mertens','Goossens','Willems','Jacobs','Verbeke','Lambrecht','Coppens']],
 NED:[['Daan','Sem','Thijs','Ruben','Jesse','Bram','Stijn','Niels','Luuk','Joep','Mees','Siem'],['de Jong','Bakker','Visser','Smit','Meijer','de Boer','Mulder','Bos','Vos','Dekker','Kok','Jansen']],
 ENG:[['Jack','Harry','Oliver','George','Charlie','Alfie','Mason','Jacob','Tyler','Lewis','Callum','Josh'],['Smith','Jones','Taylor','Brown','Wilson','Evans','Walker','Wright','Robinson','Hughes','Ward','Turner']],
 ESP:[['Pablo','Hugo','Álvaro','Adrián','Javi','Sergio','Iker','Marcos','Rubén','Unai','Dani','Mario'],['García','López','Martínez','Sánchez','Pérez','Gómez','Ruiz','Díaz','Moreno','Navarro','Romero','Torres']],
 GER:[['Lukas','Leon','Felix','Jonas','Finn','Paul','Niklas','Tim','Jan','Max','Luca','Moritz'],['Müller','Schmidt','Schneider','Fischer','Weber','Wagner','Becker','Hoffmann','Koch','Richter','Klein','Wolf']],
 ITA:[['Luca','Marco','Matteo','Andrea','Davide','Simone','Federico','Lorenzo','Riccardo','Pietro','Gabriele','Tommaso'],['Rossi','Russo','Ferrari','Esposito','Bianchi','Romano','Colombo','Ricci','Marino','Greco','Bruno','Gallo']],
 FRA:[['Lucas','Hugo','Théo','Nathan','Enzo','Louis','Maxime','Antoine','Mathis','Clément','Yanis','Noah'],['Martin','Bernard','Dubois','Thomas','Robert','Richard','Petit','Durand','Leroy','Moreau','Simon','Laurent']]};
var POSN={GK:'Doelman',DF:'Verdediger',MF:'Middenvelder',FW:'Aanvaller'}, POSS={GK:'DM',DF:'VER',MF:'MID',FW:'AAN'};
var FORM={'4-4-2':[['GK',34,101,'DM'],['DF',9,86,'LA'],['DF',26,89,'CV'],['DF',42,89,'CV'],['DF',59,86,'RA'],['MF',9,68,'LV'],['MF',26,71,'VM'],['MF',42,71,'AM'],['MF',59,68,'RV'],['FW',26,56,'CA'],['FW',42,56,'CA']],
 '4-3-3':[['GK',34,101,'DM'],['DF',9,86,'LA'],['DF',26,89,'CV'],['DF',42,89,'CV'],['DF',59,86,'RA'],['MF',20,72,'AM'],['MF',34,75,'VM'],['MF',48,72,'AM'],['FW',10,58,'LV'],['FW',34,55,'CA'],['FW',58,58,'RV']],
 '4-2-3-1':[['GK',34,101,'DM'],['DF',9,86,'LA'],['DF',26,89,'CV'],['DF',42,89,'CV'],['DF',59,86,'RA'],['MF',26,77,'VM'],['MF',42,77,'VM'],['MF',12,64,'LV'],['MF',34,63,'AM'],['MF',56,64,'RV'],['FW',34,54,'CA']],
 '3-5-2':[['GK',34,101,'DM'],['DF',18,88,'CV'],['DF',34,90,'CV'],['DF',50,88,'CV'],['MF',6,70,'LA'],['MF',22,73,'VM'],['MF',34,76,'AM'],['MF',46,73,'VM'],['MF',62,70,'RA'],['FW',26,56,'CA'],['FW',42,56,'CA']],
 '5-3-2':[['GK',34,101,'DM'],['DF',6,82,'LA'],['DF',20,88,'CV'],['DF',34,90,'CV'],['DF',48,88,'CV'],['DF',62,82,'RA'],['MF',20,71,'VM'],['MF',34,74,'AM'],['MF',48,71,'VM'],['FW',26,56,'CA'],['FW',42,56,'CA']]};
var FORMS=Object.keys(FORM);
var ROLEG={DM:'GK',LA:'DF',CV:'DF',RA:'DF',VM:'MF',AM:'MF',LV:'FW',RV:'FW',CA:'FW'};
function detPos(g){ return g==='GK'?'DM':pick(g==='DF'?['LA','CV','CV','RA']:(g==='MF'?['VM','AM','AM','VM']:['LV','RV','CA','CA'])); }
function hashS(s){ var h=0; for(var i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0; return h; }
function attrsOf(p){ var h=hashS(p.id+p.n), r=function(k){ return ((h>>(k*3))&15)-7; }, o=p.ovr, g=p.pos;
  var base={GK:[45,55,30,35,60],DF:[66,62,45,82,74],MF:[70,82,66,62,80],FW:[82,66,84,38,72]}[g];
  return ['spd','pas','sch','tkl','sta'].map(function(k,i){ return clamp(Math.round(base[i]+(o-75)*0.9+r(i)),20,99); }); }
var PMAP={G:'GK',D:'DF',M:'MF',F:'FW',DM:'GK',LA:'DF',CV:'DF',RA:'DF',VM:'MF',AM:'MF',LV:'FW',RV:'FW',CA:'FW'};
/* detailpositie uit de data (bv. 'Kane/CA/32/90'); bij een oude letter (G/D/M/F) blijft het willekeurig */
function dataDet(code, pos){ return (code && code.length===2 && PMAP[code]===pos) ? code : detPos(pos); }
var S=null, CL={}, PL={}, KEY='kampioenen_v2', START_ERA='2026';
var ERAS=[{id:'1997', n:'1997/98', year:1997, db:DB97.concat(typeof DBW97!=='undefined'?DBW97:[], typeof DBE97!=='undefined'?DBE97:[]), pw:3, money:0.2, eco:0.4, d:'Ronaldo, Zidane en Bergkamp. Overal drie punten per zege.'},
 {id:'2005', n:'2005/06', year:2005, db:DB05.concat(typeof DBW05!=='undefined'?DBW05:[], typeof DBX05!=='undefined'?DBX05:[], typeof DBE05!=='undefined'?DBE05:[]), pw:3, money:0.45, eco:0.6, d:'Ronaldinho, Henry en een jonge Messi.'},
 {id:'2014', n:'2014/15', year:2014, db:DB14.concat(typeof DBW14!=='undefined'?DBW14:[], typeof DBX14!=='undefined'?DBX14:[], typeof DBE14!=='undefined'?DBE14:[]), pw:3, money:0.7, eco:0.8, d:'Messi tegen Ronaldo, De Bruyne bij Wolfsburg en Mertens bij Napoli.'},
 {id:'live', n:'2025/26', year:2025, hidden:true, db:DB.concat(DBW, typeof DBX!=='undefined'?DBX:[], typeof DBE!=='undefined'?DBE:[]), pw:3, money:1, eco:1, d:'Het seizoen 2025/26 (alleen nog voor bestaande carrières).'},
 {id:'2026', n:'2026/27', year:2026, latest:true, db:DB26.concat(DBW26, DBX26, DBE26), pw:3, money:1, eco:1, d:'Het meest recente seizoen, met de transfers van de zomer van 2026. Spanje is wereldkampioen.'}];
function ptsWin(lg){ var pw=S&&S.pw; if(pw && typeof pw==='object') return pw[lg]||pw.d||3; return pw||3; }
function ERA_(){ var id=(S&&S.era)||START_ERA; return ERAS.filter(function(e){ return e.id===id; })[0]||ERAS[ERAS.length-1]; }
function CURDB(){ return ERA_().db; }
function effOvr(p,slotPos,role){ var o=(p.ovr+(p.form||0))*(0.86+0.14*((p.fit===undefined?100:p.fit)/100)); if(p.pos!==slotPos) return Math.round(o*((p.pos==='GK'||slotPos==='GK')?0.55:0.88)); if(role && p.det && p.det!==role && !((role==='LV'||role==='RV')&&(p.det==='LV'||p.det==='RV'))) return Math.round(o*0.95); return Math.round(o); }
function valueOf(p){ var a=p.age, ag=a<=21?1.5:(a<=24?1.3:(a<=28?1.0:(a<=31?0.65:0.35))), v=1.1e6*Math.pow(1.24,p.ovr-70)*ag*ERA_().money; return v>=1e6 ? Math.round(v/1e5)*1e5 : (v>=2e4 ? Math.round(v/1000)*1000 : Math.max(500, Math.round(v/100)*100)); }
function wageOf(p){ var m=ERA_().money; return Math.max(m<1?60:800, Math.round(3000*Math.pow(1.19,p.ovr-70)*m/10)*10); }
function natCont(c){ var T=(typeof NTS!=='undefined')&&NTS[c]; return T?T[4]:'EU'; }
function genPlayer(cc,pos,ovr,age){ var cty=(S&&S.lg&&S.lg[cc]&&S.lg[cc].cty)||cc.replace(/[0-9]+$/,''), nat=cty; if(Math.random()<0.1 && typeof NTS!=='undefined'){ var ct=natCont(cty), oth=Object.keys(NTS).filter(function(k){ return k!==cty && NTS[k][4]===ct; }); if(oth.length) nat=pick(oth); } var N=NAMES[nat]||NAMES[cty]||NAMES.BEL; return {n:pick(N[0])+' '+pick(N[1]), pos:pos, age:age, ovr:ovr, nat:nat}; }
function clubIds(){ return Object.keys(CL).filter(function(k){ return !CL[k].nt; }); }
function newGame(clubId, eraId){ START_ERA=eraId||START_ERA; S=null; S={v:3, detV:1, slot:SLOT, era:START_ERA, surp:NEW_SURP||'norm', sseed:Math.floor(Math.random()*2e9).toString(36), mental:'neu', press:'norm', trainLvl:8, youthLvl:6, youthPool:[], promos:2, roles:{}, evolved:[], pw:ERA_().pw, season:ERA_().year, week:0, club:clubId, set:{halfMin:2}, lg:{}, inbox:[], offers:[], interest:[], listed:{}, scouted:{}, fac:{train:1, youth:1, med:1, scout:1}, ticket:1, train:{}, hist:[], nextId:1, money:0, board:60, fans:60};
  CL={}; PL={};
  CURDB().forEach(function(L){ var ids=[], cc=L.cty||L.id; L.c.forEach(function(c,i){ var id=L.id+i; ids.push(id); var C={id:id, lg:L.id, n:c[0], s:c[1], c1:c[2], c2:c[3], rep:c[4], budget:c[5]*1e6, form:'4-4-2', pl:[], cap:Math.round((5000+Math.pow(Math.max(0,c[4]-60),2)*85)/500)*500, money:c[5]*1e6*0.35}; CL[id]=C;
    var list=c[6].split(',').filter(function(x){ var k=x?x.split('/').length:0; return k===4||k===5; }).map(function(s){ var f=s.split('/'); return {n:f[0], pos:PMAP[f[1]], dc:f[1], age:+f[2], ovr:+f[3], nat:f[4]||cc}; });
    var need=(L.tier||1)>=3?{GK:2,DF:6,MF:6,FW:4}:{GK:3,DF:8,MF:8,FW:5}, have={GK:0,DF:0,MF:0,FW:0}; list.forEach(function(p){ have[p.pos]++; });
    list=list.concat(genFill(L, i, c, cc, list));
    list.forEach(function(p,j){ var pid='p'+(S.nextId++); p.id=pid; p.club=id; p.nr=j+1; if(!p.gs){ p.det=dataDet(p.dc, p.pos); delete p.dc; surpApply(p, potBase(p), Math.random); p.ct=rnd(1,5); } p.fit=100; p.form=0; p.mor=70; p.goals=0; p.apps=0; p.inj=0; p.val=valueOf(p); p.wage=wageOf(p); PL[pid]=p; C.pl.push(pid); }); });
    S.lg[L.id]={id:L.id, cty:cc, tier:L.tier||1, cont:L.cont||'EU', grp:L.grp||null, clubs:ids, fx:fixtures(ids), round:0, table:{}}; ids.forEach(function(id){ S.lg[L.id].table[id]={p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0}; }); });
  var me=CL[clubId]; S.money=Math.round(me.budget*0.45); me.lineup=null; genYouth(); initComps(); scoutsInit(); S.alerts=[]; Object.keys(PL).forEach(function(k){ PL[k].ovrS=PL[k].ovr; }); try{ var hm=+localStorage.getItem('kampioenen_half'); if(hm) S.set.halfMin=hm; }catch(e){} S.inbox.unshift({t:'Welkom bij '+me.n, d:'Het bestuur verwacht dat je '+boardGoal()+'. Je transferbudget is '+eur(S.money)+'.', w:0}); save(); }
function genYouth(){ var me=CL[S.club]; S.youthPool=[]; var n=5+Math.floor(S.youthLvl/5); for(var i=0;i<n;i++){ var g=pick(['GK','DF','DF','MF','MF','FW','FW']), y=genPlayer(me.lg,g,clamp(46+Math.round(S.youthLvl*0.9)+rnd(-4,6),40,80),rnd(16,19)); y.id='p'+(S.nextId++); y.club=null; y.det=detPos(g); y.fit=100; y.pot=clamp(y.ovr+rnd(6,16)+Math.round(S.youthLvl/3),55,95); surpApply(y, y.pot, Math.random); y.form=0; y.mor=80; y.ct=3; y.goals=0; y.apps=0; y.inj=0; y.val=valueOf(y); y.wage=wageOf(y); S.youthPool.push(y); } }
function promoteYouth(i){ var y=S.youthPool[i], me=CL[S.club]; if(!y || S.promos<=0) return false; S.youthPool.splice(i,1); y.club=S.club; y.nr=nextNr(); PL[y.id]=y; me.pl.push(y.id); S.promos--; save(); return true; }
function boardGoal(){ var me=CL[S.club], L=S.lg[me.lg], rank=L.clubs.slice().sort(function(a,b){ return CL[b].rep-CL[a].rep; }).indexOf(S.club)+1; S.goalPos = rank<=2 ? 1 : (rank<=5 ? 4 : (rank<=9 ? Math.min(8,L.clubs.length-6) : L.clubs.length-3)); return S.goalPos===1 ? 'kampioen wordt' : 'minstens '+S.goalPos+'e eindigt'; }
function fixtures(ids){ var a=ids.slice(); if(a.length%2) a.push(null); var n=a.length, rounds=[];
  for(var r=0;r<n-1;r++){ var rd=[]; for(var i=0;i<n/2;i++){ var h=a[i], w=a[n-1-i]; if(h!==null && w!==null) rd.push(r%2?{h:w,a:h}:{h:h,a:w}); } rounds.push(rd); a.splice(1,0,a.pop()); }
  return rounds.concat(rounds.map(function(rd){ return rd.map(function(m){ return {h:m.a, a:m.h}; }); })); }
var SLOT=null;
function slotList(){ try{ return JSON.parse(localStorage.getItem('kampioenen_slots')||'[]'); }catch(e){ return []; } }
function save(){ if(!S) return; try{ if(!S.slot){ S.slot='s'+Date.now().toString(36); } SLOT=S.slot; localStorage.setItem('kampioenen_'+S.slot, JSON.stringify({S:S, CL:CL, PL:PL})); var L=slotList().filter(function(x){ return x.id!==S.slot; }), me=CL[S.club]; L.unshift({id:S.slot, club:me.n, s:me.s, c1:me.c1, c2:me.c2, era:ERA_().n, season:seasonLbl(), week:S.week}); localStorage.setItem('kampioenen_slots', JSON.stringify(L)); }catch(e){} }
function load(id){ try{ var s=localStorage.getItem('kampioenen_'+id); if(s){ var o=JSON.parse(s); S=o.S; CL=o.CL; PL=o.PL; SLOT=id; START_ERA=S.era; migrate(); return true; } }catch(e){} return false; }
function delSlot(id){ try{ KV.del('kampioenen_'+id); localStorage.setItem('kampioenen_slots', JSON.stringify(slotList().filter(function(x){ return x.id!==id; }))); }catch(e){} }
function migrateOld(){ try{ var s=localStorage.getItem(KEY); if(s && !slotList().length){ var o=JSON.parse(s); S=o.S; CL=o.CL; PL=o.PL; S.slot='s'+Date.now().toString(36); START_ERA=S.era||'live'; migrate(); save(); S=null; } }catch(e){} }
function migrate(){ S.v=3; Object.keys(S.lg).forEach(function(k){ var L=S.lg[k]; if(!L.cty){ L.cty=k; L.tier=1; L.cont='EU'; } }); if(!S.cups){ S.queue=[]; initComps(); } scoutsInit(); if(!S.mental) S.mental='neu'; if(!S.press) S.press='norm'; if(!S.trainLvl) S.trainLvl=8; if(!S.youthLvl) S.youthLvl=6; if(!S.youthPool) S.youthPool=[]; if(S.promos===undefined) S.promos=2; if(!S.roles) S.roles={}; if(!S.evolved) S.evolved=[]; if(!S.interest) S.interest=[]; Object.keys(PL).forEach(function(k){ var p=PL[k]; if(!p.det) p.det=detPos(p.pos); if(p.fit===undefined) p.fit=100; }); clubIds().forEach(function(k){ if(CL[k].form && !FORM[CL[k].form]) CL[k].form='4-4-2'; }); }
/* opstelling */
function lineupOf(id){ var C=CL[id], F=FORM[C.form||'4-4-2']; if(C.lineup && C.lineup.length===11 && C.lineup.every(function(pid){ return PL[pid] && PL[pid].club===id && !PL[pid].inj; })) return C.lineup;
  var avail=C.pl.filter(function(pid){ return !PL[pid].inj; }).sort(function(a,b){ return PL[b].ovr-PL[a].ovr; }), used={}, out=[];
  F.forEach(function(s){ var best=avail.filter(function(pid){ return !used[pid] && PL[pid].pos===s[0] && PL[pid].det===s[3]; })[0] || avail.filter(function(pid){ return !used[pid] && PL[pid].pos===s[0]; })[0] || avail.filter(function(pid){ return !used[pid] && PL[pid].pos!=='GK'; })[0] || avail.filter(function(pid){ return !used[pid]; })[0]; used[best]=1; out.push(best); });
  if(id===S.club) C.lineup=out; return out; }
function teamStr(id){ var C=CL[id], F=FORM[C.form||'4-4-2'], lu=lineupOf(id); return lu.reduce(function(a,pid,i){ return a+effOvr(PL[pid],F[i][0],F[i][3]); },0)/11; }
function lineStr(id){ var C=CL[id], F=FORM[C.form||'4-4-2'], lu=lineupOf(id), g={GK:[],DF:[],MF:[],FW:[]}; lu.forEach(function(pid,i){ g[F[i][0]].push(effOvr(PL[pid],F[i][0],F[i][3])); }); var av=function(a){ return a.length?Math.round(a.reduce(function(x,y){ return x+y; },0)/a.length):0; }; return {def:av(g.DF.concat(g.GK)), mid:av(g.MF), att:av(g.FW.length?g.FW:g.MF)}; }
function pickScorer(id){ var lu=lineupOf(id), F=FORM[CL[id].form||'4-4-2'], w=lu.map(function(pid,i){ var p=PL[pid]; return F[i][0]==='GK'?0:(F[i][0]==='FW'?5:(F[i][0]==='MF'?2:0.6))*p.ovr; }), t=w.reduce(function(a,b){ return a+b; },0), r=Math.random()*t, j=0; while(r>w[j]){ r-=w[j]; j++; } var p=PL[lu[j]]; return {pid:p.id, n:p.n, m:rnd(2,90)}; }
function poisson(l){ var L=Math.exp(-l), k=0, p=1; do{ k++; p*=Math.random(); }while(p>L); return k-1; }
function simMatch(h,a){ var sh=teamStr(h)+2.5, sa=teamStr(a), lh=1.35*Math.pow(sh/sa,3)+0.08, la=1.1*Math.pow(sa/sh,3)+0.05; var TM=tacMult(h,a); lh*=TM[0]; la*=TM[1]; if(S && (h===S.club||a===S.club)){ var mine=h===S.club; var sb=S.oppScout&&(S.oppScout===(mine?a:h))?1.05:1; if(mine){ lh*=sb; la/=sb; } else { la*=sb; lh/=sb; } } var gh=poisson(lh), ga=poisson(la), sH=[], sA=[]; for(var i=0;i<gh;i++) sH.push(pickScorer(h)); for(var j=0;j<ga;j++) sA.push(pickScorer(a)); return {sc:[gh,ga], gH:sH.sort(function(x,y){ return x.m-y.m; }), gA:sA.sort(function(x,y){ return x.m-y.m; })}; }
function applyMatch(L, fx, sc, gH, gA){ var T=L.table, H=T[fx.h], A=T[fx.a]; H.p++; A.p++; H.gf+=sc[0]; H.ga+=sc[1]; A.gf+=sc[1]; A.ga+=sc[0];
  if(sc[0]>sc[1]){ H.w++; A.l++; H.pts+=ptsWin(L.id); } else if(sc[0]<sc[1]){ A.w++; H.l++; A.pts+=ptsWin(L.id); } else { H.d++; A.d++; H.pts++; A.pts++; }
  fx.r=sc; [fx.h,fx.a].forEach(function(id){ lineupOf(id).forEach(function(pid){ var p=PL[pid]; p.apps++; p.fit=Math.max(55,(p.fit===undefined?100:p.fit)-rnd(8,14)-(id===S.club?tacFitCost():0)); }); }); gH.concat(gA).forEach(function(g){ if(g.pid && PL[g.pid]) PL[g.pid].goals++; });
  fx.g=gH.map(function(g){ return g.m+"' "+g.n; }).concat(gA.map(function(g){ return g.m+"' "+g.n+' ('+CL[fx.a].s+')'; })); }
function me0rise(){ var me=CL[S.club], arr=me.pl.map(function(pid){ var p=PL[pid]; return [p, p.ovr-(p.ovrS===undefined?p.ovr:p.ovrS)]; }); var up=arr.filter(function(x){ return x[1]>0; }).sort(function(a,b){ return b[1]-a[1]; }).slice(0,5), dn=arr.filter(function(x){ return x[1]<0; }).sort(function(a,b){ return a[1]-b[1]; }).slice(0,3);
  if(!up.length && !dn.length) return ''; return (up.length?'Grootste stijgers: '+up.map(function(x){ return x[0].n+' +'+x[1]+' ('+x[0].ovr+')'; }).join(', ')+'. ':'')+(dn.length?'Dalers: '+dn.map(function(x){ return x[0].n+' '+x[1]; }).join(', ')+'.':''); }
function seasonLbl(){ return S.season+'/'+String(S.season+1).slice(2); }
function winInfo(){ var L=myLeague(), n=L.fx.length, r=L.round, w=Math.round(n/2), ws=w-1, we=w+2;
  if(r<4) return {open:true, name:'zomer', end:4, deadline:r===3, key:'s'+S.season};
  if(r>=ws && r<we) return {open:true, name:'winter', end:we, deadline:r===we-1, key:'w'+S.season};
  return {open:false, next:r<ws?ws:null}; }
function trOpen(){ return winInfo().open; }
function alert_(t,d,go,k){ S.alerts=S.alerts||[]; var a={t:t, d:d||'', go:go||null}; if(k) a.k=k; S.alerts.push(a); }
function myLeague(){ return S.lg[CL[S.club].lg]; }
function myFixture(){ if(S.queue && S.queue.length) return S.queue[0].fx; var L=myLeague(), rd=L.fx[L.round]; if(!rd) return null; return rd.filter(function(m){ return m.h===S.club||m.a===S.club; })[0]||null; }
function sorted(L){ return L.clubs.slice().sort(function(a,b){ var A=L.table[a], B=L.table[b]; return B.pts-A.pts || (B.gf-B.ga)-(A.gf-A.ga) || B.gf-A.gf; }); }
function posOf(id){ var L=S.lg[CL[id].lg]; return sorted(L).indexOf(id)+1; }
/* week verwerken */
function playRound(myRes){ if(myRes && myRes.fx && myRes.fx.comp){ resolveSpecial(myRes); checkSpecials(); save(); return; } var myL=myLeague();
  Object.keys(S.lg).forEach(function(k){ var L=S.lg[k], ratio=L.fx.length/myL.fx.length, target=Math.min(L.fx.length, Math.round((myL.round+1)*ratio)); while(L.round<target){ L.fx[L.round].forEach(function(fx){ if(fx.r) return; if(L===myL && (fx.h===S.club||fx.a===S.club) && myRes){ applyMatch(L,fx,myRes.sc,myRes.gH,myRes.gA); return; } var r=simMatch(fx.h,fx.a); applyMatch(L,fx,r.sc,r.gH,r.gA); }); L.round++; } });
  var w0=winInfo().open; S.week++; weekly(myRes); scoutWeek(); var W1=winInfo(); if(W1.open && !w0) alert_('De '+W1.name+'transferperiode is open','Ze loopt tot speelronde '+W1.end+'.','trf'); if(W1.open && W1.deadline && S.dlSeen!==W1.key){ S.dlSeen=W1.key; alert_('Deadlinedag!','Laatste kans om te kopen en te verkopen. Er komen last-minute aanbiedingen en sommige clubs zakken in prijs.','trf'); } if(!W1.open && w0) S.inbox.unshift({t:'Transferperiode gesloten', d:'Tot de volgende periode kun je alleen nog vrije spelers aantrekken.', w:S.week}); if(S.oppScout && myRes) S.oppScout=null; if(myL.round>=myL.fx.length) endSeason(); else checkSpecials(); save(); }
/* ---- gedeelde formules: training, groei, energie, blessures, jeugd en stadion (ook gebruikt voor de uitleg in Trainen en Club) ---- */
var TRL={rust:{n:'Rust',g:0.3,e:8,inj:0,d:1,b:1}, licht:{n:'Licht',g:0.65,e:4,inj:0,d:1,b:2}, alg:{n:'Normaal',g:1,e:0,inj:0,d:1,b:3}, int:{n:'Intensief',g:1.45,e:-4,inj:0.012,d:2,b:4}, zwaar:{n:'Zwaar',g:1.9,e:-9,inj:0.03,d:3,b:5}};
var TRK=['rust','licht','alg','int','zwaar'], PLAY_ON=1.2, PLAY_OFF=0.85, LOAN_G=1.3, AGEG=[[23,1.6],[28,1],[99,0.4]];
function trKey(f){ return f==='extra'?'int':(TRL[f]?f:'alg'); }
function trainBase(lvl){ return 0.05+(lvl===undefined?S.trainLvl:lvl)*0.006; }
function ageGrow(p){ for(var i=0;i<AGEG.length;i++) if(p.age<=AGEG[i][0]) return AGEG[i][1]; return AGEG[AGEG.length-1][1]; }
/* groei per week in punten (gemiddeld); speelt: true = speelde die week, false = niet, undefined = geen wedstrijd */
function growRate(p, f, play, lvl){ if(p.ovr>=p.pot) return 0; var pm=p.club!==S.club?LOAN_G:(play===undefined?1:(play?PLAY_ON:PLAY_OFF)); return Math.min(0.95, trainBase(lvl)*ageGrow(p)*TRL[trKey(f)].g*pm); }
function matchInjChance(med){ return 0.009*(1.2-(med===undefined?S.fac.med:med)*0.1); }
function fitRecover(med){ return 10+(med===undefined?S.fac.med:med)*2; }
function homeAtt(cap){ return Math.round(Math.min(cap, cap*(0.55+S.fans/220)*(1.25-S.ticket*0.25))); }
function ticketInc(att){ return att*(10+CL[S.club].rep*0.15)*S.ticket*ERA_().eco; }
function youthCount(lvl){ return 5+Math.floor(lvl/5); }
function youthOvrMid(lvl){ return 46+Math.round(lvl*0.9); }
function upkeepOf(){ return (S.fac.train+S.fac.youth+S.fac.med+S.fac.scout)*6000*ERA_().eco; }
function weekly(myRes){ var me=CL[S.club], wages=me.pl.reduce(function(a,pid){ return a+PL[pid].wage; },0), fx=myRes&&myRes.fx, home=fx&&fx.h===S.club;
  var att=home?homeAtt(me.cap):0, eco=ERA_().eco, tickets=ticketInc(att), tv=Math.round(Math.pow(me.rep-50,2.2)*25*eco*(eco<1?0.2:1)), spons=Math.round(me.budget*0.004), upkeep=upkeepOf();
  var net=tickets+tv+spons-wages-upkeep; S.money+=net; S.last={tickets:tickets, att:att, tv:tv, spons:spons, wages:wages, upkeep:upkeep, net:net};
  var played={}; if(myRes) lineupOf(S.club).forEach(function(pid){ played[pid]=1; });
  if(myRes){ var mine=fx.h===S.club?myRes.sc[0]-myRes.sc[1]:myRes.sc[1]-myRes.sc[0]; S.fans=clamp(S.fans+(mine>0?2:(mine<0?-2:0))-(S.ticket>1.2?1:0),5,100); S.board=clamp(S.board+(mine>0?2:(mine<0?-2:0)),0,100);
    lineupOf(S.club).forEach(function(pid){ var p=PL[pid]; p.form=clamp((p.form||0)+(mine>0?1:(mine<0?-1:0)),-3,3); if(Math.random()<matchInjChance()){ p.inj=rnd(1,4); S.inbox.unshift({t:p.n+' geblesseerd', d:'Hij is '+p.inj+' week'+(p.inj>1?'en':'')+' onbeschikbaar.', w:S.week}); if(p.inj>=3) alert_(p.n+' geblesseerd', 'Hij mist '+p.inj+' weken.', 'team'); } }); }
  Object.keys(PL).forEach(function(pid){ var p=PL[pid]; if(p.inj>0) p.inj--; p.fit=Math.min(100,(p.fit===undefined?100:p.fit)+fitRecover()); });
  S.weekGrowth=[]; me.pl.concat(Object.keys(PL).filter(function(k){ return PL[k].loanFrom===S.club && PL[k].club!==S.club; })).forEach(function(pid){ var p=PL[pid], f=trKey(S.train[pid]), T=TRL[f]; if(f==='rust') p.form=Math.min(3,(p.form||0)+1);
    if(p.club===S.club){ p.fit=clamp((p.fit===undefined?100:p.fit)+T.e, 40, 100); if(T.inj && !p.inj && Math.random()<T.inj){ p.inj=rnd(1,T.d); S.inbox.unshift({t:p.n+' geblesseerd op training', d:'Te zware training ('+T.n.toLowerCase()+'): hij mist '+p.inj+' week'+(p.inj>1?'en':'')+'.', w:S.week}); } }
    var g=growRate(p, f, myRes?!!played[pid]:undefined); if(g>0){ p.gp=(p.gp||0)+g*(0.5+Math.random()); if(p.gp>=1){ p.gp-=1; p.ovr++; p.val=valueOf(p); p.upW=S.week; S.evolved.unshift(p.id); S.weekGrowth.push({pid:p.id, n:p.n, to:p.ovr}); } if(p.ovr>=p.pot) p.gp=0; p.gp=Math.round(p.gp*100)/100; } else if(p.gp) p.gp=0; }); S.evolved=S.evolved.filter(function(x,i,a){ return a.indexOf(x)===i; }).slice(0,8);
  if(S.week===18 || S.week===28){ var exp=me.pl.filter(function(pid){ return PL[pid].ct<=1; }).map(function(pid){ return PL[pid].n; }); if(exp.length) S.inbox.unshift({t:'Aflopende contracten', d:'Deze spelers vertrekken gratis na dit seizoen als je niet verlengt: '+exp.join(', ')+'.', w:S.week}); }
  aiTransfers(); incomingOffers(); S.inbox=S.inbox.slice(0,40); }
function endSeason(){ seasonEndComps(); var L=myLeague(), pos=posOf(S.club), n=L.clubs.length, prize=Math.round((n-pos+1)/n*CL[S.club].rep*CL[S.club].rep*1200*ERA_().eco);
  S.money+=prize; var champ=CL[sorted(L)[0]].n, ok=pos<=S.goalPos; S.board=clamp(S.board+(ok?15:-20),0,100);
  S.hist.push({season:S.season, pos:pos, pts:L.table[S.club].pts, champ:champ, lgn:lgName(L.id), tier:tierOf(L.id)}); if(pos===1) winTrophy('Kampioen '+lgName(L.id), 0);
  S.inbox.unshift({t:'Einde seizoen '+seasonLbl(), d:'Je eindigde '+pos+'e. Kampioen: '+champ+'. Prijzengeld: '+eur(prize)+'. '+(ok?'Het bestuur is tevreden.':'Het bestuur had meer verwacht.'), w:S.week});
  var top=Object.keys(PL).map(function(k){ return PL[k]; }).filter(function(p){ return CL[p.club] && CL[p.club].lg===L.id; }).sort(function(a,b){ return b.goals-a.goals; })[0]; if(top) S.inbox.unshift({t:'Topschutter: '+top.n, d:top.n+' ('+CL[top.club].n+') scoorde '+top.goals+' keer.', w:S.week});
  Object.keys(PL).forEach(function(pid){ var p=PL[pid]; if(p.loanFrom){ var from=CL[p.loanFrom], cur=CL[p.club]; if(cur) cur.pl=cur.pl.filter(function(x){ return x!==pid; }); if(from){ from.pl.push(pid); from.lineup=null; } if(cur) cur.lineup=null; if(p.loanFrom===S.club) S.inbox.unshift({t:p.n+' terug van huur', d:'Hij is terug in je selectie ('+p.ovr+').', w:S.week}); else if(cur && cur.id===S.club) S.inbox.unshift({t:p.n+' vertrekt na zijn huurperiode', d:'Hij keert terug naar '+(from?from.n:'zijn club')+'.', w:S.week}); p.club=p.loanFrom; p.loanFrom=null; p.optPrice=null; } });
  var rise=me0rise(); if(rise) S.inbox.unshift({t:'Seizoensoverzicht ontwikkeling', d:rise, w:S.week});
  Object.keys(PL).forEach(function(pid){ var p=PL[pid]; seasonAge(p); p.goals=0; p.apps=0; p.form=0; p.ct--; p.val=valueOf(p); p.wage=Math.max(p.wage, wageOf(p)*0.8); });
  Object.keys(PL).forEach(function(pid){ var p=PL[pid]; if(p.pre===S.club && p.ct<=0){ var from=CL[p.club]; if(from){ from.pl=from.pl.filter(function(x){ return x!==pid; }); from.lineup=null; } p.club=S.club; p.ct=3; p.wage=p.preWage||p.wage; p.pre=null; p.nr=0; CL[S.club].pl.push(pid); S.inbox.unshift({t:p.n+' komt gratis over', d:'Je voorcontract gaat in: hij tekent voor 3 jaar.', w:S.week}); } });
  var me=CL[S.club]; me.pl.slice().forEach(function(pid){ var p=PL[pid]; if(p.ct<=0){ me.pl=me.pl.filter(function(x){ return x!==pid; }); p.club=null; S.inbox.unshift({t:p.n+' vertrekt', d:'Zijn contract liep af. Hij is nu een vrije speler.', w:S.week}); } });
  clubIds().forEach(function(id){ if(id===S.club) return; var C=CL[id]; C.pl.slice().forEach(function(pid){ var p=PL[pid]; if(p.ct<=0){ if(Math.random()<0.55 || C.pl.length<=18){ p.ct=rnd(1,3); } else { C.pl=C.pl.filter(function(x){ return x!==pid; }); p.club=null; C.lineup=null; } } }); });
  Object.keys(PL).forEach(function(k){ PL[k].ovrS=PL[k].ovr; });
  genYouth(); S.promos=2; S.inbox.unshift({t:'Nieuwe jeugdlichting', d:'Er staan nieuwe talenten klaar in je jeugdacademie. Je mag er dit seizoen twee bevorderen.', w:S.week});
  promoRel(); S.season++; S.week=0; me.lineup=null;
  Object.keys(S.lg).forEach(function(k){ var L2=S.lg[k]; L2.fx=fixtures(L2.clubs); L2.round=0; L2.clubs.forEach(function(id){ L2.table[id]={p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0}; }); });
  initComps(); superCups(); boardGoal(); S.inbox.unshift({t:'Nieuw seizoen', d:'Het bestuur verwacht dat je '+boardGoal()+'.', w:0}); }
/* transfers */
function askPrice(p){ var C=CL[p.club]; if(!C) return 0; var core=lineupOf(p.club).indexOf(p.id)>=0; return Math.round(p.val*(core?1.35:1.05)*(S.listed[p.id]?0.9:1)/10000)*10000; }
function willJoin(p){ var me=CL[S.club]; return p.ovr <= me.rep+10 || (p.age>=31 && p.ovr<=me.rep+14); }
function wageDemand(p){ var me=CL[S.club]; return Math.round(wageOf(p)*(p.ovr>me.rep?1.25:1)*(p.club?1.1:0.9)/100)*100; }
function aiTransfers(){ if(!trOpen()) return; var W=winInfo(); var tries=W.deadline?3:1; for(var t=0;t<tries;t++) aiTransferOne(); aiSignFree(); }
function aiTransferOne(){ if(Math.random()>0.6) return; var ids=clubIds().filter(function(id){ return id!==S.club; }), buyer=CL[pick(ids)], seller=CL[pick(ids)]; if(buyer===seller) return; var cands=seller.pl.filter(function(pid){ var p=PL[pid]; return !p.loanFrom && p.ovr>=buyer.rep-6 && p.ovr<=buyer.rep+4 && p.val<=buyer.money; }); if(!cands.length || seller.pl.length<=18) return; var pid=pick(cands), p=PL[pid]; seller.pl=seller.pl.filter(function(x){ return x!==pid; }); buyer.pl.push(pid); p.club=buyer.id; buyer.money-=p.val; seller.money+=p.val; seller.lineup=null; buyer.lineup=null; S.news=(S.news||[]); S.news.unshift(buyer.n+' haalt '+p.n+' weg bij '+seller.n+' voor '+eur(p.val)+'.'); S.news=S.news.slice(0,20); }
function aiSignFree(){ var free=Object.keys(PL).filter(function(k){ return !PL[k].club && !PL[k].pre && !PL[k].nto; }); if(!free.length) return; clubIds().forEach(function(id){ var C=CL[id]; if(id===S.club || C.pl.length>=20 || Math.random()>0.3) return; var f=free.filter(function(k){ var p=PL[k]; return !p.club && p.ovr<=C.rep+2 && p.ovr>=C.rep-14; }).sort(function(a,b){ return PL[b].ovr-PL[a].ovr; })[0]; if(f){ var p=PL[f]; p.club=id; p.ct=rnd(1,3); C.pl.push(f); C.lineup=null; } }); }
function stars3(){ return CL[S.club].pl.slice().sort(function(a,b){ return PL[b].ovr-PL[a].ovr; }).slice(0,3); }
function pickBidder(p, star, amt){ var myC=contOf(CL[S.club].lg), lo=p.ovr-(star?3:5), hi=p.ovr+(p.age<=21?10:6);
  var pool=clubIds().filter(function(id){ return id!==S.club && CL[id].rep>=lo && CL[id].rep<=hi; });
  if(!pool.length) pool=clubIds().filter(function(id){ return id!==S.club && Math.abs(CL[id].rep-p.ovr)<=10; });
  if(!pool.length) return null; if(amt){ var rich=pool.filter(function(id){ return CL[id].money>=amt*0.7; }); if(rich.length) pool=rich; }
  var same=pool.filter(function(id){ return contOf(CL[id].lg)===myC; }), other=pool.filter(function(id){ return contOf(CL[id].lg)!==myC; });
  var src=(same.length && (Math.random()<0.8 || !other.length)) ? same : (other.length?other:same); return CL[pick(src)]; }
function offerAmt(p, star){ return Math.round(p.val*(star?1.15+Math.random()*0.45:0.8+Math.random()*0.5)/1000)*1000; }
function incomingOffers(){ var me=CL[S.club], W=winInfo(); if(!S.interest) S.interest=[]; S.offers=S.offers.filter(function(o){ return PL[o.pid] && PL[o.pid].club===S.club && W.open; });
  S.interest=S.interest.filter(function(x){ return PL[x.pid] && PL[x.pid].club===S.club && CL[x.club]; });
  var top=stars3();
  if(!W.open){ var news=0; me.pl.forEach(function(pid){ var p=PL[pid]; if(p.loanFrom || news>=1 || S.interest.length>=8) return; var star=top.indexOf(pid)>=0, cnt=S.interest.filter(function(x){ return x.pid===pid; }).length; if(cnt>=2) return;
      var chance=(S.listed[pid]?0.06:0.003)+(star?0.04:0); if(Math.random()<chance){ var b=pickBidder(p, star, 0); if(!b || S.interest.some(function(x){ return x.pid===pid && x.club===b.id; })) return; S.interest.push({pid:pid, club:b.id, w:S.week}); news++; S.inbox.unshift({t:b.n+' volgt je speler '+p.n, d:'Bij de opening van de volgende transferperiode doen ze wellicht een bod.', w:S.week}); } });
    return; }
  if(S.intKey!==W.key){ S.intKey=W.key; var n=0; S.interest.forEach(function(x){ var p=PL[x.pid]; if(p.loanFrom) return; var star=top.indexOf(x.pid)>=0, b=CL[x.club], amt=offerAmt(p, star); var o1={pid:x.pid, club:b.id, amt:amt, w:S.week, last:false, nw:1}; S.offers.push(o1); S.inbox.unshift({t:'Bod op '+p.n, d:b.n+' volgde hem al en biedt nu '+eur(amt)+'.', w:S.week, bid:bidSnap(o1)}); n++; }); S.interest=[]; if(n) alert_(n+(n>1?' clubs bieden':' club biedt')+' op je spelers', 'Ze volgden je spelers al en bieden bij de opening van de transferperiode.', 'trf', 'bid'); }
  me.pl.forEach(function(pid){ var p=PL[pid]; if(p.loanFrom) return; var star=top.indexOf(pid)>=0, chance=(S.listed[pid]?0.4:0.02)+(star?0.18:0)+(W.deadline?0.1:0); if(Math.random()<chance && !S.offers.some(function(o){ return o.pid===pid; })){ var amt=offerAmt(p, star), b=pickBidder(p, star, amt); if(!b) return; var o2={pid:pid, club:b.id, amt:amt, w:S.week, last:!!W.deadline, nw:1}; S.offers.push(o2); S.inbox.unshift({t:(W.deadline?'Last minute: ':'')+'bod op '+p.n, d:b.n+' biedt '+eur(amt)+'.', w:S.week, bid:bidSnap(o2)}); if(star||amt>=S.money*0.2) alert_((W.deadline?'Last minute: ':'')+b.n+' wil '+p.n, 'Bod: '+eur(amt)+'.', 'trf', 'bid'); } }); }
function buyPlayer(pid, fee, wage, years){ var p=PL[pid], from=CL[p.club], me=CL[S.club]; S.money-=fee; if(from){ from.pl=from.pl.filter(function(x){ return x!==pid; }); from.money+=fee; from.lineup=null; } p.club=S.club; p.wage=wage; p.ct=years; p.nr=nextNr(); me.pl.push(pid); me.lineup=null; delete S.listed[pid]; S.inbox.unshift({t:p.n+' is binnen!', d:'Hij tekende voor '+years+' jaar aan '+eur(wage)+' per week'+(fee?', voor '+eur(fee):'')+'.', w:S.week}); save(); }
function nextNr(){ var used={}; CL[S.club].pl.forEach(function(pid){ used[PL[pid].nr]=1; }); for(var i=1;i<99;i++) if(!used[i]) return i; return 99; }
function sellPlayer(pid, club, amt){ var p=PL[pid], me=CL[S.club], to=CL[club]; me.pl=me.pl.filter(function(x){ return x!==pid; }); to.pl.push(pid); p.club=club; S.money+=amt; to.money-=amt; delete S.listed[pid]; me.lineup=null; to.lineup=null; S.offers=S.offers.filter(function(o){ return o.pid!==pid; }); S.inbox.unshift({t:p.n+' verkocht', d:'Hij vertrekt naar '+to.n+' voor '+eur(amt)+'.', w:S.week}); save(); }
