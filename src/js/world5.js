/* ================= WERELD: 4 tijdperken, 37 landen, divisies met groepen, bekers van 1997/98 ================= */
var SLOTS97=null;
/* ---- verwijderde seizoenen ---- */
var GONE_ERAS=['1976/77','1990/91','2020/21'];
function goneBox(meta){ var w=el('div',''); w.style.display='contents'; w.appendChild(el('h2','','SEIZOEN VERWIJDERD')); w.appendChild(el('p','','De carrière met '+meta.club+' speelt in '+meta.era+'. Dat seizoen zit niet meer in het spel, daarom kan ze niet meer geladen worden.')); w.appendChild(el('p','','Je kunt ze uit de lijst halen met ✖.')); var b=el('button','btnb','OK'); b.type='button'; b.addEventListener('click', closeBox); w.appendChild(b); openBox(w); }
load=(function(old){ return function(id){ var meta=slotList().filter(function(s){ return s.id===id; })[0]; if(meta && GONE_ERAS.indexOf(meta.era)>=0){ goneBox(meta); return false; } return old(id); }; })(load);
renderSlots=(function(old){ return function(){ old(); Array.prototype.forEach.call(document.querySelectorAll('#slotList .slot .info small'), function(sm){ if(GONE_ERAS.some(function(e){ return sm.textContent.indexOf(e)>=0; })){ sm.innerHTML+=' <b style="color:#FF8A7A">(seizoen verwijderd)</b>'; } }); }; })(renderSlots);
/* ---- namen en bekers voor de 9 nieuwe landen ---- */
(function(){ var X={IRL:[['Seán','Conor','Ciarán','Darragh','Cian','Eoin','Niall','Ronan','Padraig','Shane','Aaron','Jack'],['Murphy','Kelly','Byrne','Ryan','O\'Brien','Walsh','O\'Sullivan','McCarthy','Doyle','Kennedy','Lynch','Gallagher']],
 WAL:[['Rhys','Dylan','Gareth','Owain','Iwan','Aled','Gethin','Ieuan','Ryan','Tom','Lewis','Callum'],['Jones','Davies','Williams','Evans','Thomas','Roberts','Hughes','Lewis','Morgan','Griffiths','Price','Rees']],
 NIR:[['Conor','Ryan','Jamie','Paddy','Gavin','Stuart','Jordan','Craig','Aaron','Niall','Mark','Chris'],['McCann','Wilson','Campbell','Stewart','Thompson','Moore','Kerr','McAllister','Graham','Quinn','Boyd','Hamilton']],
 HUN:[['Bence','Dániel','Ádám','Máté','Balázs','Gergő','Dominik','Levente','Zsolt','Tamás','Péter','Krisztián'],['Nagy','Kovács','Tóth','Szabó','Horváth','Varga','Kiss','Molnár','Németh','Farkas','Balogh','Papp']],
 ROU:[['Andrei','Alexandru','Ionuț','Mihai','Florin','Cristian','Răzvan','Bogdan','Adrian','Marius','Gabriel','Vlad'],['Popescu','Ionescu','Popa','Stan','Dumitru','Stoica','Constantin','Munteanu','Dinu','Lungu','Matei','Rusu']],
 BUL:[['Georgi','Ivan','Dimitar','Nikolay','Stoyan','Petar','Martin','Hristo','Todor','Kiril','Vasil','Plamen'],['Ivanov','Georgiev','Dimitrov','Petrov','Nikolov','Stoyanov','Kolev','Hristov','Todorov','Iliev','Marinov','Atanasov']],
 SVK:[['Marek','Tomáš','Peter','Martin','Lukáš','Michal','Ján','Matúš','Dávid','Róbert','Juraj','Patrik'],['Horváth','Kováč','Varga','Tóth','Nagy','Baláž','Szabó','Molnár','Lukáč','Novák','Kučera','Hudák']],
 SVN:[['Luka','Jan','Žan','Nejc','Matic','Rok','Jaka','Tilen','Gregor','Miha','Denis','Aljaž'],['Novak','Horvat','Kovačič','Krajnc','Zupančič','Potočnik','Mlakar','Kos','Vidmar','Golob','Turk','Božič']],
 BIH:[['Edin','Haris','Amar','Emir','Adnan','Kenan','Armin','Dženan','Mirza','Elvir','Senad','Almir'],['Hodžić','Begić','Delić','Hadžić','Mehić','Kovačević','Husić','Alić','Ibrahimović','Salihović','Omerović','Šehić']]};
 Object.keys(X).forEach(function(k){ NAMES[k]=X[k]; }); })();
CUPN.IRL='FAI Cup'; CUPN.WAL='Welsh Cup'; CUPN.NIR='Irish Cup'; CUPN.HUN='Magyar Kupa'; CUPN.ROU='Cupa României'; CUPN.BUL='Bulgaarse beker'; CUPN.SVK='Slowaakse beker'; CUPN.SVN='Sloveense beker'; CUPN.BIH='Bosnische beker';
/* ---- coëfficiënten en plaatsen voor 30 Europese landen (eigen inschatting per seizoen) ---- */
(function(){ var add={live:{ROU:22,HUN:18,SVK:14,SVN:14,BUL:12,BIH:9,IRL:9,NIR:5,WAL:5}, '2014':{ROU:30,BUL:15,SVK:14,SVN:13,BIH:12,HUN:10,IRL:8,WAL:4,NIR:4}, '2005':{ROU:30,BUL:25,SVK:16,HUN:12,SVN:12,BIH:10,IRL:8,WAL:4,NIR:4}};
 Object.keys(add).forEach(function(e){ COEF0[e]=COEF0[e]||{}; Object.keys(add[e]).forEach(function(c){ COEF0[e][c]=add[e][c]; }); });
 COEF0['1997']={ITA:90,GER:82,ESP:80,FRA:70,NED:62,ENG:60,POR:55,BEL:45,CZE:42,ROU:36,AUT:35,TUR:34,GRE:34,NOR:32,DEN:30,SUI:30,UKR:28,SCO:28,SWE:28,BUL:22,SVK:22,CRO:24,POL:22,HUN:20,SRB:20,SVN:12,IRL:10,NIR:6,WAL:6,BIH:5};
 function fit(a, len, n){ a=a.slice(0,len); while(a.length<len) a.push(0); var s=a.reduce(function(x,y){ return x+y; },0), i=len-1; while(s>n && i>=0){ if(a[i]>0){ a[i]--; s--; } else i--; if(i<0) i=len-1; } var j=0; while(s<n){ a[j%len]++; s++; j++; } return a; }
 SLOTS_LP.cl=fit(SLOTS_LP.cl,30,36); SLOTS_LP.el=fit(SLOTS_LP.el,30,36); SLOTS_LP.ecl=fit([2,2,1,1,1,1,1,1,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],30,36);
 GS_SLOTS.cl=fit(GS_SLOTS.cl,30,32); GS_SLOTS.el40=fit([2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],30,40); GS_SLOTS.el48=fit([3,3,3,3,3,3,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],30,48);
 SLOTS97={cl:fit([2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],30,24), el:fit([4,3,3,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1],30,32)}; })();
CONTC_N['1997']={na:'CONCACAF Champions’ Cup'}; CONTC_N['2005']={na:'CONCACAF Champions’ Cup'};
/* ---- B-ploegen herkennen ---- */
isBteam=function(id){ var n=CL[id]?CL[id].n:''; return /^Jong |Futures|Club NXT| (B|II|U23|U21)$|Castilla$|^Bilbao Athletic|Sevilla Atlético|Next Gen$/.test(n); };
/* ---- promotie en degradatie over alle niveaus, ook met groepen ---- */
var PROMO={ENG:[3,3,4], ESP:[3,4], GER:[3,4], ITA:[3,4], FRA:[3,3], BEL:[2,2], NED:[2]};
function nMove(c, t, g){ var b=(PROMO[c]&&PROMO[c][t])||DOWN[c]||2; return Math.max(b, g||1); }
function ctyTiers(c){ var tiers={}; Object.keys(S.lg).forEach(function(k){ if(ctyOf(k)!==c) return; var t=tierOf(k); (tiers[t]=tiers[t]||[]).push(k); }); return tiers; }
promoRel=function(){ var msgs=[], ord={}; Object.keys(S.lg).forEach(function(k){ ord[k]=sorted(S.lg[k]); });
  allCty().forEach(function(c){ var tiers=ctyTiers(c), ts=Object.keys(tiers).map(Number).sort(function(a,b){ return a-b; });
    for(var i=0;i+1<ts.length;i++){ var U=tiers[ts[i]], D=tiers[ts[i+1]].slice().sort(); if(U.length!==1) continue; var up=S.lg[U[0]], g=D.length, n=nMove(c,i,g), per=Math.ceil(n/g), pro=[];
      for(var r=0;r<per;r++) D.forEach(function(k){ if(pro.length>=n) return; var cand=ord[k].filter(function(id){ return !isBteam(id) && !pro.some(function(x){ return x.id===id; }); })[0]; if(cand) pro.push({id:cand, k:k}); });
      var ou=ord[U[0]], rel=ou.slice(Math.max(0,ou.length-pro.length));
      rel.forEach(function(id,j){ var dk=pro[j].k, dn=S.lg[dk]; up.clubs=up.clubs.filter(function(x){ return x!==id; }); dn.clubs.push(id); CL[id].lg=dk; CL[id].rep=Math.max(45,CL[id].rep-2); if(id===S.club) msgs.push(['Gedegradeerd','Je club degradeert naar de '+lgName(dk)+'.']); });
      pro.forEach(function(x){ var dn=S.lg[x.k]; dn.clubs=dn.clubs.filter(function(y){ return y!==x.id; }); up.clubs.push(x.id); CL[x.id].lg=up.id; CL[x.id].rep=CL[x.id].rep+2; if(x.id===S.club) msgs.push(['Gepromoveerd!','Je club promoveert naar de '+lgName(up.id)+'.']); });
      if(pro.length){ S.news=(S.news||[]); S.news.unshift(lgName(up.id)+': '+pro.map(function(x){ return CL[x.id].n; }).join(', ')+' promoveren; '+rel.map(function(id){ return CL[id].n; }).join(', ')+' degraderen.'); } } });
  S.news=(S.news||[]).slice(0,30); msgs.forEach(function(m){ S.inbox.unshift({t:m[0], d:m[1], w:S.week}); alert_(m[0], m[1], 'table'); }); };
/* markeringen in de stand */
rTable=(function(old){ return function(v){ old(v); var lid=COMPLG||CL[S.club].lg; if(!S.lg[lid]) lid=CL[S.club].lg; var c=ctyOf(lid), tiers=ctyTiers(c), ts=Object.keys(tiers).map(Number).sort(function(a,b){ return a-b; }), t=tierOf(lid), ti=ts.indexOf(t), L=S.lg[lid], n=L.clubs.length;
  var nUp=ti>0 && tiers[ts[ti-1]].length===1 ? Math.ceil(nMove(c,ti-1,tiers[t].length)/tiers[t].length) : 0, nDn=ti<ts.length-1 && tiers[t].length===1 ? nMove(c,ti,tiers[ts[ti+1]].length) : 0;
  var rows=v.querySelectorAll('.tbl .tr:not(.hd)'); Array.prototype.forEach.call(rows, function(r,i){ r.style.boxShadow=''; if(i<nUp) r.style.boxShadow='inset 6px 0 0 #1E9A47'; if(nDn && i>=n-nDn) r.style.boxShadow='inset 6px 0 0 #D33'; });
  Array.prototype.forEach.call(v.querySelectorAll('p.muted'), function(p){ if(/promotie|degradatie/.test(p.textContent)) p.textContent=(nUp?'Groen: promotie (B-ploegen promoveren niet). ':'')+(nDn?'Rood: degradatie.':''); }); }; })(rTable);
/* ---- 1997/98: Kampioenenbeker (6 groepen van 4), Beker der Bekerwinnaars, UEFA-beker, Intercontinentale beker ---- */
EURN.cwc='Beker der Bekerwinnaars';
isEU=function(key){ return key==='cl'||key==='el'||key==='ecl'||key==='cwc'; };
function fmt97(){ return !!S && S.era==='1997' && allCty('EU').length>=14; }
gsQualified=(function(old){ return function(c){ if(c.fmt!=='24') return old(c); var win=[], sec=[]; c.groups.forEach(function(g){ var o=gsSorted(c,g); win.push(o[0]); sec.push(o[1]); }); sec.sort(function(a,b){ var A=c.table[a], B=c.table[b]; return B.pts-A.pts || (B.gf-B.ga)-(A.gf-A.ga) || B.gf-A.gf; }); return win.concat(sec.slice(0,2)); }; })(gsQualified);
initComps=(function(old){ return function(){ if(!fmt97()){ old(); if(S.eurs && S.eurs.el && (S.era==='2005')) S.eurs.el.name='UEFA-beker'; return; }
  S.queue=[]; S.cups={}; S.eurs={}; S.seasonCoef={}; S.nEur={};
  var eu=allCty('EU'); if(!S.coef) S.coef={}; var base=COEF0['1997']; eu.forEach(function(c){ if(S.coef[c]===undefined) S.coef[c]=base[c]||10; });
  allCty().forEach(function(c){ var all=ctyClubs(c); S.cups[c]={key:c, name:CUPN[c]||('Beker van '+landName(c)), alive:all.slice(), round:0, rounds:Math.ceil(Math.log(all.length)/Math.LN2), log:[], winner:null}; S.seasonCoef[c]=0; });
  var rank=coefRank(), used={}, cl=[], cw=[], uefa=[], last=S.compHist&&S.compHist[0];
  rank.forEach(function(c,i){ tblOrder(tier1Of(c)).slice(0,SLOTS97.cl[i]||0).forEach(function(id){ cl.push(id); used[id]=1; }); });
  rank.forEach(function(c){ var w=last&&(last.cups.filter(function(x){ return x[2]===c; })[0]||[])[1]; if(!w || used[w] || !CL[w] || CL[w].nt) w=tblOrder(tier1Of(c)).filter(function(id){ return !used[id]; })[0]; if(w){ cw.push(w); used[w]=1; } });
  rank.forEach(function(c,i){ tblOrder(tier1Of(c)).filter(function(id){ return !used[id]; }).slice(0,SLOTS97.el[i]||0).forEach(function(id){ uefa.push(id); used[id]=1; }); });
  cl=fillTo(cl.slice(0,24),24,used); uefa=fillTo(uefa.slice(0,32),32,used);
  cl.concat(cw,uefa).forEach(function(id){ var c=ctyOf(CL[id].lg); S.nEur[c]=(S.nEur[c]||0)+1; });
  S.eurs.cl=newGS('cl', cl, 6, true); S.eurs.cl.fmt='24'; S.eurs.cl.adv=2;
  S.eurs.cwc={k:'cwc', name:EURN.cwc, kind:'ko', alive:cw, step:0, round:0, log:[], winner:null};
  S.eurs.el={k:'el', name:'UEFA-beker', kind:'ko', alive:uefa, step:0, round:0, log:[], winner:null};
  var nm=CONTC_N['1997']; Object.keys(CONTC).forEach(function(ct){ var D=CONTC[ct], t=[]; Object.keys(D.q).forEach(function(c){ var l1=tier1Of(c); if(l1) t=t.concat(tblOrder(l1).slice(0,D.q[c])); }); if(t.length>=4) S.eurs[D.k]={k:D.k, name:nm[D.k]||D.n, kind:'ko', alive:t, step:0, round:0, log:[], winner:null, cont:ct}; }); }; })(initComps);
compWeeks=(function(old){ return function(c, isCup){ if(!isCup && c && c.fmt==='24'){ var n=myLeague().fx.length; return [0.10,0.16,0.22,0.30,0.36,0.42,0.62,0.78,0.93].map(function(x){ return Math.max(1,Math.round(n*x)); }); } return old(c, isCup); }; })(compWeeks);
rWorld=(function(old){ return function(v){ old(v); var c=S.eurs[WTAB]; if(!c || c.fmt!=='24') return; Array.prototype.forEach.call(v.querySelectorAll('p.muted'), function(p){ if(/achtste finales/.test(p.textContent)) p.textContent='Groen: de groepswinnaars en de 2 beste nummers twee gaan naar de kwartfinales.'; }); }; })(rWorld);
gsFormat=(function(old){ return function(){ return old() || fmt97(); }; })(gsFormat);
gsSlots=(function(old){ return function(){ return fmt97() ? SLOTS97 : old(); }; })(gsSlots);
/* ---- snelheid: opstellingen van computerclubs per week bewaren ---- */
var LUC={};
lineupOf=(function(old){ return function(id){ var C=CL[id]; if(!C || C.nt || !S || id===S.club) return old(id); var key=S.season*1000+S.week*4+((S.intl&&S.intl.md)||0), e=LUC[id];
  if(e && e.k===key && e.lu.length===11 && e.lu.every(function(pid){ var p=PL[pid]; return p && p.club===id && !p.inj; })) return e.lu; var lu=old(id); LUC[id]={k:key, lu:lu}; return lu; }; })(lineupOf);
var TSC={};
teamStr=(function(old){ return function(id){ var C=CL[id]; if(!C || C.nt || !S || id===S.club) return old(id); var lu=lineupOf(id), e=TSC[id]; if(e && e.lu===lu && e.f===C.form) return e.v; var v=old(id); TSC[id]={lu:lu, f:C.form, v:v}; return v; }; })(teamStr);
/* ratings en statistieken alleen voor de wedstrijden die je ziet: niet voor lagere divisies buiten je eigen competitie */
enrichMatch=(function(old){ return function(h,a,r){ var H=CL[h], A=CL[a]; if(S && H && A && !H.nt && h!==S.club && a!==S.club){ var my=CL[S.club]&&CL[S.club].lg; if(tierOf(H.lg)>=3 && tierOf(A.lg)>=3 && H.lg!==my && A.lg!==my) return; } old(h,a,r); }; })(enrichMatch);
/* ---- opslag: in blokken comprimeren (het LZW-woordenboek raakt anders vol) en minder bewaren ---- */
var ZCH=120000;
function zPack(str){ var out=[]; for(var i=0;i<str.length;i+=ZCH) out.push(lzwC(str.slice(i,i+ZCH))); return out.join('￿'); }
function zUnpack(z){ return z.split('￿').map(lzwD).join(''); }
applyMatch=(function(old){ return function(L, fx, sc, gH, gA){ old(L, fx, sc, gH, gA); if(S && fx.h!==S.club && fx.a!==S.club) delete fx.g; }; })(applyMatch);
saveNow=function(){ if(!S) return; try{ if(!S.slot){ S.slot='s'+Date.now().toString(36); } SLOT=S.slot; var data='\u0001Y'+zPack(asciiJSON({S:S, CL:CL, P:packPL(PL)})); localStorage.setItem('kampioenen_'+S.slot, data); var L=slotList().filter(function(x){ return x.id!==S.slot; }), me=CL[S.club]; L.unshift({id:S.slot, club:me.n, s:me.s, c1:me.c1, c2:me.c2, era:ERA_().n, season:seasonLbl(), week:S.week}); localStorage.setItem('kampioenen_slots', JSON.stringify(L)); }catch(e){ try{ if(!saveNow._warned){ saveNow._warned=1; toast('Opslaan mislukt: de opslag is vol. Verwijder een oude carrière.'); } }catch(x){} } };
load=(function(old){ return function(id){ var s=null; try{ s=localStorage.getItem('kampioenen_'+id); }catch(e){} if(s && s.charCodeAt(0)===1 && s[1]==='Y'){ var meta=slotList().filter(function(x){ return x.id===id; })[0]; if(meta && GONE_ERAS.indexOf(meta.era)>=0){ goneBox(meta); return false; } try{ var o=JSON.parse(zUnpack(s.slice(2))); S=o.S; CL=o.CL; PL=unpackPL(o.P); SLOT=id; START_ERA=S.era; migrate(); return true; }catch(e){ try{ console.error(e); }catch(x){} return false; } } return old(id); }; })(load);
