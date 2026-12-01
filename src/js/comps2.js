/* ================= COMPETITIES: divisies, bekers, Europa, continenten ================= */
var CUPN={BEL:'Beker van Belgi\u00eb', NED:'KNVB-beker', ENG:'FA Cup', ESP:'Copa del Rey', GER:'DFB-Pokal', ITA:'Coppa Italia', FRA:'Coupe de France', POR:'Ta\u00e7a de Portugal', SCO:'Scottish Cup', TUR:'T\u00fcrkiye Kupas\u0131', GRE:'Griekse beker', AUT:'\u00d6FB-Cup', SUI:'Schweizer Cup', DEN:'Landspokal', SWE:'Svenska Cupen', NOR:'NM Cupen', POL:'Puchar Polski', CZE:'MOL Cup', CRO:'Kroatische beker', SRB:'Servische beker', UKR:'Oekra\u00efense beker', BRA:'Copa do Brasil', ARG:'Copa Argentina', USA:'US Open Cup', MEX:'Copa MX', EGY:'Egyptische beker', MAR:'Coupe du Tr\u00f4ne', RSA:'Nedbank Cup'};
var COEF0={live:{ENG:100,ITA:90,ESP:88,GER:80,FRA:70,NED:62,POR:61,BEL:48,TUR:40,CZE:38,GRE:34,NOR:33,POL:31,DEN:30,AUT:30,SUI:29,SCO:29,CRO:25,SRB:24,UKR:23,SWE:20}, '1976':{GER:75,NED:72,ENG:70,ITA:62,ESP:60,BEL:58,FRA:50}, '1990':{ITA:85,GER:75,ESP:72,FRA:65,BEL:62,NED:60,ENG:40}, '1997':{ITA:90,GER:82,ESP:80,FRA:70,ENG:65,NED:62,BEL:45}, '2005':{ESP:95,ENG:90,ITA:88,GER:70,FRA:68,NED:55,BEL:40}, '2014':{ESP:100,ENG:90,GER:85,ITA:70,FRA:60,NED:50,BEL:45}, '2020':{ESP:100,ENG:100,GER:85,ITA:80,FRA:65,NED:55,BEL:45}};
var SLOTS_LP={cl:[5,5,4,4,2,2,2,2,1,1,1,1,1,1,1,1,1,1,0,0,0], el:[2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,2,2,2], ecl:[2,2,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2]};
var SLOTS_KO={cl:[3,3,3,3,2,1,1], el:[2,2,2,2,3,3,2]};
var CL_SLOTS=SLOTS_KO.cl, EL_SLOTS=SLOTS_KO.el;
var CONTC={SA:{k:'sa', n:'Copa Libertadores', q:{BRA:8, ARG:8}}, NA:{k:'na', n:'CONCACAF Champions Cup', q:{USA:8, MEX:8}}, AF:{k:'af', n:'CAF Champions League', q:{EGY:6, MAR:5, RSA:5}}};
var EURN={cl:'Kampioenenbeker', el:'Europabeker', ecl:'Conferentiebeker'};
function eurName(k){ return (S.eurs && S.eurs[k] && S.eurs[k].name) || EURN[k] || k; }
function ctyOf(lg){ var L=S.lg[lg]; return (L&&L.cty)||lg; }
function contOf(lg){ var L=S.lg[lg]; return (L&&L.cont)||'EU'; }
function tierOf(lg){ var L=S.lg[lg]; return (L&&L.tier)||1; }
function tier1Of(cty){ return Object.keys(S.lg).filter(function(k){ return ctyOf(k)===cty && tierOf(k)===1; })[0]; }
function ctyClubs(cty){ var a=[]; Object.keys(S.lg).forEach(function(k){ if(ctyOf(k)===cty) a=a.concat(S.lg[k].clubs); }); return a; }
function allCty(cont){ var seen={}, out=[]; Object.keys(S.lg).forEach(function(k){ var c=ctyOf(k); if(!seen[c] && (!cont || contOf(k)===cont)){ seen[c]=1; out.push(c); } }); return out; }
function landName(cty){ var L=CURDB().filter(function(x){ return (x.cty||x.id)===cty; })[0]; return L?L.land:cty; }
function lpFormat(){ return allCty('EU').length>=14; }
function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function coefRank(){ var C=S.coef; return Object.keys(C).filter(function(k){ return allCty('EU').indexOf(k)>=0; }).sort(function(a,b){ return C[b]-C[a]; }); }
function tblOrder(lgId){ var L=S.lg[lgId]; if(!L) return []; if(S.lastTable && S.lastTable[lgId]) return S.lastTable[lgId].filter(function(id){ return L.clubs.indexOf(id)>=0; }).concat(L.clubs.filter(function(id){ return S.lastTable[lgId].indexOf(id)<0; }).sort(function(a,b){ return CL[b].rep-CL[a].rep; })); return L.clubs.slice().sort(function(a,b){ return CL[b].rep-CL[a].rep; }); }
function newTbl(ids){ var t={}; ids.forEach(function(id){ t[id]={p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0}; }); return t; }
function initComps(){ S.queue=[]; S.cups={}; S.eurs={}; S.seasonCoef={}; S.nEur={};
  var eu=allCty('EU'); if(!S.coef) S.coef={}; var base=COEF0[S.era]||COEF0.live; eu.forEach(function(c){ if(S.coef[c]===undefined) S.coef[c]=base[c]||20; });
  allCty().forEach(function(c){ var all=ctyClubs(c); S.cups[c]={key:c, name:CUPN[c]||('Beker van '+landName(c)), alive:all.slice(), round:0, rounds:Math.ceil(Math.log(all.length)/Math.LN2), log:[], winner:null}; S.seasonCoef[c]=0; });
  var rank=coefRank(), lp=lpFormat(), slots=lp?SLOTS_LP:SLOTS_KO, ks=lp?['cl','el','ecl']:['cl','el'], lists={cl:[],el:[],ecl:[]};
  rank.forEach(function(c,i){ var ord=tblOrder(tier1Of(c)), at=0; ks.forEach(function(k){ var n=(slots[k][i]===undefined?(k==='cl'?0:1):slots[k][i]); lists[k]=lists[k].concat(ord.slice(at,at+n)); at+=n; }); });
  ks.forEach(function(k){ var t=lists[k]; t.forEach(function(id){ var c=ctyOf(CL[id].lg); S.nEur[c]=(S.nEur[c]||0)+1; }); if(lp){ S.eurs[k]={k:k, name:EURN[k], kind:'lp', teams:t, table:newTbl(t), lp:lpDraw(t), lpr:0, step:0, alive:[], round:0, log:[], winner:null}; } else S.eurs[k]={k:k, name:EURN[k], kind:'ko', alive:t, step:0, round:0, log:[], winner:null}; });
  Object.keys(CONTC).forEach(function(ct){ var D=CONTC[ct], t=[]; Object.keys(D.q).forEach(function(c){ var l1=tier1Of(c); if(l1) t=t.concat(tblOrder(l1).slice(0,D.q[c])); }); if(t.length>=4) S.eurs[D.k]={k:D.k, name:D.n, kind:'ko', alive:t, step:0, round:0, log:[], winner:null, cont:ct}; }); }
function lpDraw(teams){ var R=[], opp={}; teams.forEach(function(t){ opp[t]={}; });
  for(var r=0;r<8;r++){ var got=null; for(var tr=0;tr<300 && !got;tr++){ var a=shuffle(teams), used={}, pairs=[], fail=false; for(var i=0;i<a.length && !fail;i++){ var x=a[i]; if(used[x]) continue; var y=null; for(var k=i+1;k<a.length;k++){ var z=a[k]; if(used[z] || opp[x][z]) continue; if(tr<200 && ctyOf(CL[x].lg)===ctyOf(CL[z].lg)) continue; y=z; break; } if(!y){ fail=true; break; } used[x]=used[y]=1; pairs.push(Math.random()<0.5?{h:x,a:y}:{h:y,a:x}); } if(!fail) got=pairs; }
    if(!got){ var b=shuffle(teams); got=[]; for(var j=0;j+1<b.length;j+=2) got.push({h:b[j],a:b[j+1]}); }
    got.forEach(function(p){ opp[p.h][p.a]=opp[p.a][p.h]=1; }); R.push(got); }
  return R; }
function linsp(a,b,n){ var o=[]; for(var i=0;i<n;i++) o.push(n===1?(a+b)/2:a+(b-a)*i/(n-1)); return o; }
function compWeeks(c, isCup){ var n=myLeague().fx.length; var f; if(isCup) f=linsp(0.08,0.9,c.rounds||5); else if(c.kind==='lp') f=[0.10,0.16,0.22,0.28,0.34,0.42,0.48,0.54,0.62,0.70,0.78,0.86,0.94]; else f=linsp(0.22,0.86,Math.max(1,Math.ceil(Math.log(Math.max(2,(c.alive.length||2)))/Math.LN2)+(c.step||0))); return f.map(function(x){ return Math.max(1,Math.round(n*x)); }); }
function cupWeeks(){ return compWeeks(S.cups[ctyOf(CL[S.club].lg)], true); }
function eurWeeks(){ return [0.22,0.42,0.62,0.82].map(function(f){ return Math.round(myLeague().fx.length*f); }); }
function roundName(n){ return n<=2?'Finale':(n<=4?'Halve finale':(n<=8?'Kwartfinale':(n<=16?'Achtste finale':(n<=32?'Zestiende finale':(n<=64?'2e ronde':'1e ronde'))))); }
function drawRound(c){ var a=shuffle(c.alive), n=a.length, p=1; while(p*2<=n) p*=2; var pairs=[], byes=[]; if(n>p){ var m=n-p; for(var i=0;i<m;i++) pairs.push({h:a[2*i], a:a[2*i+1]}); byes=a.slice(2*m); } else { for(var j=0;j<n;j+=2) pairs.push({h:a[j], a:a[j+1]}); } return {pairs:pairs, byes:byes, name:roundName(n)}; }
function simPair(pr, ko){ var r=simMatch(pr.h,pr.a), sc=r.sc; pr.r=sc; if(ko!==false){ if(sc[0]!==sc[1]) pr.w=sc[0]>sc[1]?pr.h:pr.a; else { pr.w=Math.random()<0.5+(teamStr(pr.h)-teamStr(pr.a))*0.02?pr.h:pr.a; pr.pen=true; } } (r.gH.concat(r.gA)).forEach(function(g){ if(g.pid && PL[g.pid]) PL[g.pid].goals++; }); return pr; }
function compName(kind,key){ return kind==='cup'?S.cups[key].name:eurName(key); }
function compObj(kind,key){ return kind==='cup'?S.cups[key]:S.eurs[key]; }
function isEU(key){ return key==='cl'||key==='el'||key==='ecl'; }
function startSpecial(kind, key){ var c=compObj(kind,key); if(!c || c.winner) return; var d;
  if(c.kind==='lp' && c.lpr<8){ d={name:'Ligafase, speeldag '+(c.lpr+1), pairs:c.lp[c.lpr].map(function(p){ return {h:p.h, a:p.a}; }), byes:[], lp:true}; }
  else if(c.kind==='lp' && c.lpr===8 && !c.koStarted){ var ord=lpSorted(c); c.koStarted=true; c.top8=ord.slice(0,8); var po=ord.slice(8,24), pairs=[]; for(var i=0;i<8;i++) pairs.push({h:po[i], a:po[15-i]}); d={name:'Tussenronde', pairs:pairs, byes:c.top8.slice()}; }
  else { if(!c.alive || c.alive.length<2) return; d=drawRound(c); }
  c.cur=d; c.round++; c.step=(c.step||0)+1;
  var mine=d.pairs.filter(function(pr){ return pr.h===S.club||pr.a===S.club; })[0];
  if(mine){ S.queue.push({kind:kind, key:key, fx:{h:mine.h, a:mine.a, comp:compName(kind,key), rname:d.name}}); S.inbox.unshift({t:compName(kind,key)+': '+d.name, d:'Je speelt tegen '+CL[mine.h===S.club?mine.a:mine.h].n+'.', w:S.week}); }
  else finishSpecial(kind,key); }
function lpSorted(c){ return c.teams.slice().sort(function(a,b){ var A=c.table[a], B=c.table[b]; return B.pts-A.pts || (B.gf-B.ga)-(A.gf-A.ga) || B.gf-A.gf; }); }
function eurPts(pr){ if(!isEU(pr._k)) return; [[pr.h,0],[pr.a,1]].forEach(function(x){ var c=ctyOf(CL[x[0]].lg), gd=x[1]?pr.r[1]-pr.r[0]:pr.r[0]-pr.r[1]; S.seasonCoef[c]=(S.seasonCoef[c]||0)+(gd>0?2:(gd===0?1:0))+(pr.w===x[0]?1:0); }); }
function finishSpecial(kind, key){ var c=compObj(kind,key), d=c.cur; if(!d) return; var eco=ERA_().eco;
  if(d.lp){ d.pairs.forEach(function(pr){ if(!pr.r) simPair(pr,false); var H=c.table[pr.h], A=c.table[pr.a], s=pr.r; H.p++; A.p++; H.gf+=s[0]; H.ga+=s[1]; A.gf+=s[1]; A.ga+=s[0]; if(s[0]>s[1]){ H.w++; A.l++; H.pts+=3; } else if(s[0]<s[1]){ A.w++; H.l++; A.pts+=3; } else { H.d++; A.d++; H.pts++; A.pts++; } pr._k=key; eurPts(pr); });
    c.log.push({name:d.name, pairs:d.pairs.map(function(pr){ return {h:pr.h,a:pr.a,r:pr.r}; })}); c.lpr++; c.cur=null;
    var mp=d.pairs.filter(function(pr){ return pr.h===S.club||pr.a===S.club; })[0]; if(mp){ var won=(mp.h===S.club?mp.r[0]>mp.r[1]:mp.r[1]>mp.r[0]); var pz=Math.round((key==='cl'?2.1e6:(key==='el'?4.5e5:4e5))*(won?1:0.35)*eco); S.money+=pz; }
    if(c.lpr===8){ var ord=lpSorted(c), pos=ord.indexOf(S.club); if(pos>=0) S.inbox.unshift({t:c.name+': ligafase klaar', d:'Je eindigde '+(pos+1)+'e van 36. '+(pos<8?'Je bent rechtstreeks door naar de achtste finales.':(pos<24?'Je speelt de tussenronde.':'Je bent uitgeschakeld.')), w:S.week}); }
    return; }
  d.pairs.forEach(function(pr){ if(!pr.w){ if(pr.r){ if(pr.r[0]!==pr.r[1]) pr.w=pr.r[0]>pr.r[1]?pr.h:pr.a; else { pr.pen=true; pr.w=Math.random()<0.5?pr.h:pr.a; } } else simPair(pr); } if(kind==='eur'){ pr._k=key; eurPts(pr); } });
  c.log.push({name:d.name, pairs:d.pairs.map(function(pr){ return {h:pr.h,a:pr.a,r:pr.r,w:pr.w,pen:!!pr.pen}; })});
  c.alive=d.pairs.map(function(pr){ return pr.w; }).concat(d.byes); c.cur=null;
  var nm=compName(kind,key), mp2=d.pairs.filter(function(pr){ return pr.h===S.club||pr.a===S.club; })[0];
  if(mp2){ var won2=mp2.w===S.club, prize=Math.round((kind==='eur'?(key==='cl'?2.2e6:(isEU(key)?9e5:6e5)):3e5)*(1+c.round*0.4)*eco); if(won2){ S.money+=prize; S.inbox.unshift({t:nm+': door!', d:'Je bent door'+(mp2.pen?' na strafschoppen':'')+'. Premie: '+eur(prize)+'.', w:S.week}); } else S.inbox.unshift({t:nm+': uitgeschakeld', d:'Je ligt eruit tegen '+CL[mp2.h===S.club?mp2.a:mp2.h].n+(mp2.pen?' na strafschoppen':'')+'.', w:S.week}); }
  if(c.alive.length===1){ c.winner=c.alive[0]; S.news=(S.news||[]); S.news.unshift(CL[c.winner].n+' wint de '+nm+'!'); if(c.winner===S.club){ winTrophy(nm, kind==='eur'?(key==='cl'?1.5e7:(isEU(key)?5e6:3e6)):1.5e6); } } }
function winTrophy(nm, bonus){ S.trophies=(S.trophies||[]); S.trophies.push({n:nm, season:seasonLbl()}); S.money+=Math.round((bonus||0)*ERA_().eco); S.board=clamp(S.board+12,0,100); S.fans=clamp(S.fans+8,0,100); S.inbox.unshift({t:'Je wint de '+nm+'!', d:'Een nieuwe trofee voor de prijzenkast.', w:S.week}); alert_('Trofee: '+nm,'Je club wint de '+nm+'!','trophy'); }
function queued(key){ return S.queue.some(function(q){ return q.key===key; }); }
function checkSpecials(){ var r=myLeague().round;
  Object.keys(S.cups).forEach(function(k){ var c=S.cups[k], w=compWeeks(c,true); var g=0; while(g++<8 && !c.winner && c.round<w.length && r>=w[c.round] && !queued(k) && c.alive.length>1){ startSpecial('cup',k); } });
  Object.keys(S.eurs).forEach(function(k){ var c=S.eurs[k], w=compWeeks(c,false); var g=0; while(g++<14 && !c.winner && (c.step||0)<w.length && r>=w[c.step||0] && !queued(k)){ var s0=c.step; startSpecial('eur',k); if(c.step===s0) break; } }); }
function resolveSpecial(res){ var q=S.queue.shift(); if(!q) return; var c=compObj(q.kind,q.key), d=c.cur; if(!d){ return; } var pr=d.pairs.filter(function(x){ return x.h===q.fx.h && x.a===q.fx.a; })[0]; var sc=res.sc;
  pr.r=sc; res.gH.concat(res.gA).forEach(function(g){ if(g.pid && PL[g.pid]) PL[g.pid].goals++; }); lineupOf(S.club).forEach(function(pid){ var p=PL[pid]; p.apps++; p.fit=Math.max(55,(p.fit||100)-rnd(8,12)); });
  if(q.fx.h===S.club){ var me=CL[S.club], att=Math.round(me.cap*0.8), inc=att*(10+me.rep*0.15)*ERA_().eco*(q.kind==='eur'?1.5:1); S.money+=inc; }
  finishSpecial(q.kind, q.key); S.oppScout=null; save(); }
function simCompOut(kind,k){ var c=compObj(kind,k), g=0; while(!c.winner && g++<20){ var s0=c.step, r0=c.round; if(S.queue.some(function(q){ return q.key===k; })){ var q=S.queue.filter(function(x){ return x.key===k; })[0]; S.queue=S.queue.filter(function(x){ return x!==q; }); finishSpecial(kind,k); continue; } if(c.cur){ finishSpecial(kind,k); continue; } if(kind==='cup' && c.alive.length<2) break; startSpecial(kind,k); if(c.step===s0 && c.round===r0 && !c.cur) break; } }
function playOne(h,a){ var pr={h:h,a:a}; simPair(pr); return pr; }
function seasonEndComps(){ Object.keys(S.cups).forEach(function(k){ simCompOut('cup',k); }); Object.keys(S.eurs).forEach(function(k){ simCompOut('eur',k); }); S.queue=[];
  var CWCN=S.era==='1997'?'Intercontinentale beker':'Wereldbeker voor clubs', cwcT=(S.era==='1997'?['cl','sa']:['cl','sa','na','af']).map(function(k){ return S.eurs[k] && S.eurs[k].winner; }).filter(Boolean), cwc=null;
  if(cwcT.length>=2){ var a=shuffle(cwcT), fin=[], log=[]; for(var i=0;i+1<a.length;i+=2){ var p=playOne(a[i],a[i+1]); log.push(p); fin.push(p.w); } if(a.length%2) fin.push(a[a.length-1]); var w=fin[0]; if(fin.length>1){ var f=playOne(fin[0],fin[1]); log.push(f); w=f.w; } cwc={winner:w, log:log}; S.news=(S.news||[]); S.news.unshift(CL[w].n+' wint de '+CWCN+'!'); if(cwcT.indexOf(S.club)>=0){ if(w===S.club) winTrophy(CWCN, 8e6); else S.inbox.unshift({t:CWCN, d:'Je club greep naast de wereldtitel. Winnaar: '+CL[w].n+'.', w:S.week}); } }
  S.compHist=(S.compHist||[]); S.compHist.unshift({season:seasonLbl(), cups:Object.keys(S.cups).map(function(k){ return [S.cups[k].name, S.cups[k].winner, k]; }), eur:Object.keys(S.eurs).map(function(k){ return [S.eurs[k].name, S.eurs[k].winner, k]; }), cl:S.eurs.cl&&S.eurs.cl.winner, el:(S.eurs.cwc&&S.eurs.cwc.winner)||(S.eurs.el&&S.eurs.el.winner), cwc:cwc&&cwc.winner, cwcn:CWCN}); S.compHist=S.compHist.slice(0,40);
  Object.keys(S.coef).forEach(function(k){ var avg=(S.seasonCoef[k]||0)/Math.max(1,S.nEur[k]||1); S.coef[k]=Math.round((S.coef[k]*0.8+avg*2.5)*10)/10; });
  S.lastTable={}; Object.keys(S.lg).forEach(function(k){ S.lastTable[k]=sorted(S.lg[k]); }); }
var DOWN={ENG:3, ESP:3, GER:2, ITA:3, FRA:2, NED:2, BEL:2};
function isBteam(id){ var n=CL[id].n; return /^Jong |Futures|Club NXT| B$/.test(n); }
function promoRel(){ var msgs=[], ord={}; Object.keys(S.lg).forEach(function(k){ ord[k]=sorted(S.lg[k]); }); allCty().forEach(function(c){ var ls=Object.keys(S.lg).filter(function(k){ return ctyOf(k)===c; }).sort(function(a,b){ return tierOf(a)-tierOf(b); }); for(var i=0;i+1<ls.length;i++){ var up=S.lg[ls[i]], dn=S.lg[ls[i+1]], n=DOWN[c]||2, ou=ord[ls[i]], od=ord[ls[i+1]].filter(function(id){ return !isBteam(id); }); var rel=ou.slice(ou.length-n), pro=od.slice(0,n);
    rel.forEach(function(id){ up.clubs=up.clubs.filter(function(x){ return x!==id; }); dn.clubs.push(id); CL[id].lg=dn.id; CL[id].rep=Math.max(55,CL[id].rep-2); });
    pro.forEach(function(id){ dn.clubs=dn.clubs.filter(function(x){ return x!==id; }); up.clubs.push(id); CL[id].lg=up.id; CL[id].rep=CL[id].rep+2; });
    if(rel.indexOf(S.club)>=0){ msgs.push(['Gedegradeerd', 'Je club degradeert naar de '+lgName(dn.id)+'.']); }
    if(pro.indexOf(S.club)>=0){ msgs.push(['Gepromoveerd!', 'Je club promoveert naar de '+lgName(up.id)+'.']); }
    S.news=(S.news||[]); S.news.unshift(lgName(up.id)+': '+pro.map(function(id){ return CL[id].n; }).join(', ')+' promoveren; '+rel.map(function(id){ return CL[id].n; }).join(', ')+' degraderen.'); } });
  msgs.forEach(function(m){ S.inbox.unshift({t:m[0], d:m[1], w:S.week}); alert_(m[0], m[1], 'table'); }); }
function superCups(){ var h=S.compHist&&S.compHist[0]; if(!h) return; S.supers=[]; allCty().forEach(function(c){ var l1=tier1Of(c), champ=S.lastTable&&S.lastTable[l1]&&S.lastTable[l1][0]; if(!champ) return; var cw=(h.cups.filter(function(x){ return x[2]===c; })[0]||[])[1]; var opp=(cw && cw!==champ)?cw:S.lastTable[l1][1]; if(!opp || !CL[opp] || !CL[champ]) return; var p=playOne(champ,opp), nm='Supercup van '+landName(c); S.supers.push({n:nm, h:champ, a:opp, r:p.r, w:p.w, pen:!!p.pen}); if(champ===S.club||opp===S.club){ if(p.w===S.club) winTrophy(nm, 5e5); else S.inbox.unshift({t:nm, d:'Verloren van '+CL[p.w].n+' ('+p.r[0]+'-'+p.r[1]+(p.pen?', strafschoppen':'')+').', w:S.week}); } });
  if(h.cl && h.el && CL[h.cl] && CL[h.el]){ var q=playOne(h.cl,h.el); S.supers.push({n:'Europese Supercup', h:h.cl, a:h.el, r:q.r, w:q.w, pen:!!q.pen}); if(h.cl===S.club||h.el===S.club){ if(q.w===S.club) winTrophy('Europese Supercup', 3e6); else S.inbox.unshift({t:'Europese Supercup', d:'Verloren van '+CL[q.w].n+'.', w:S.week}); } } }
