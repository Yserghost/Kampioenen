/* ================= FASE 4: Europese bekers met groepsfase (2005/06, 2014/15, 2020/21) ================= */
/* coëfficiënten per seizoen (eigen inschatting van de UEFA-ranglijst van toen, voor de 21 landen in het spel) */
COEF0['2005']={ESP:95,ITA:90,ENG:88,GER:70,FRA:68,POR:56,NED:55,BEL:40,TUR:36,GRE:35,SCO:33,CZE:32,UKR:30,SUI:28,SRB:26,AUT:25,DEN:23,NOR:22,SWE:21,CRO:20,POL:18};
COEF0['2014']={ESP:100,ENG:90,GER:85,ITA:70,POR:62,FRA:60,NED:50,UKR:46,BEL:45,TUR:40,GRE:39,SUI:37,CZE:30,AUT:28,CRO:26,DEN:25,SCO:24,POL:22,SWE:21,NOR:20,SRB:18};
COEF0['2020']={ESP:100,ENG:98,GER:85,ITA:80,FRA:65,POR:56,NED:55,BEL:45,UKR:42,TUR:36,AUT:35,DEN:31,SCO:30,SUI:30,CZE:29,GRE:28,CRO:27,SRB:25,NOR:22,SWE:20,POL:19};
var GS_SLOTS={cl:[4,4,4,3,3,2,2,2,1,1,1,1,1,1,1,1,0,0,0,0,0], el40:[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1], el48:[3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2]};
var CONTC_N={'2005':{na:'CONCACAF Champions Cup'}, '2014':{na:'CONCACAF Champions League'}, '2020':{na:'CONCACAF Champions League'}};
function gsFormat(){ return !!S && ['2005','2014','2020'].indexOf(S.era)>=0 && allCty('EU').length>=14; }
function gsSlots(){ return {cl:GS_SLOTS.cl, el:S.era==='2005'?GS_SLOTS.el40:GS_SLOTS.el48}; }
function gsSorted(c, ids){ var T=c.table; return ids.slice().sort(function(a,b){ var A=T[a], B=T[b]; return B.pts-A.pts || (B.gf-B.ga)-(A.gf-A.ga) || B.gf-A.gf || CL[b].rep-CL[a].rep; }); }
function gsGroupOf(c, id){ for(var i=0;i<c.groups.length;i++) if(c.groups[i].indexOf(id)>=0) return i; return -1; }
function gsQualified(c){ var out=[]; c.groups.forEach(function(g){ out=out.concat(gsSorted(c,g).slice(0,c.adv)); }); return out; }
function clThirds(){ var c=S.eurs.cl; if(!c || c.kind!=='gs') return []; return c.groups.map(function(g){ return gsSorted(c,g)[2]; }).filter(Boolean); }
function gsDraw(teams, ng){ var best=null, bestBad=1e9, ord=teams.slice().sort(function(a,b){ return CL[b].rep-CL[a].rep; }), per=Math.ceil(ord.length/ng);
  for(var t=0;t<200 && bestBad>0;t++){ var g=[]; for(var i=0;i<ng;i++) g.push([]); for(var p=0;p<per;p++){ var pot=shuffle(ord.slice(p*ng,p*ng+ng)); pot.forEach(function(id,i){ g[i].push(id); }); }
    var bad=0; g.forEach(function(gr){ var seen={}; gr.forEach(function(id){ var c=ctyOf(CL[id].lg); if(seen[c]) bad++; seen[c]=1; }); }); if(bad<bestBad){ bestBad=bad; best=g; } }
  return best; }
function newGS(k, teams, ng, dbl){ var groups=gsDraw(teams, ng), gfx=groups.map(function(gr){ var r=fixtures(gr); return dbl?r:r.slice(0, gr.length%2?gr.length:gr.length-1); });
  return {k:k, name:EURN[k], kind:'gs', teams:teams.slice(), groups:groups, gfx:gfx, table:newTbl(teams), gmd:0, nmd:gfx[0].length, adv:(k==='el' && ng===8)?3:2, alive:[], round:0, step:0, log:[], winner:null}; }
function fillTo(list, n, used){ var rank=coefRank(), i=0, g=0; while(list.length<n && g++<500){ var c=rank[i%rank.length], ord=tblOrder(tier1Of(c)).filter(function(id){ return !used[id]; }); if(ord.length){ list.push(ord[0]); used[ord[0]]=1; } i++; } return list; }
initComps=(function(old){ return function(){ if(!gsFormat()) return old(); S.queue=[]; S.cups={}; S.eurs={}; S.seasonCoef={}; S.nEur={};
  var eu=allCty('EU'); if(!S.coef) S.coef={}; var base=COEF0[S.era]||COEF0.live; eu.forEach(function(c){ if(S.coef[c]===undefined) S.coef[c]=base[c]||20; });
  allCty().forEach(function(c){ var all=ctyClubs(c); S.cups[c]={key:c, name:CUPN[c]||('Beker van '+landName(c)), alive:all.slice(), round:0, rounds:Math.ceil(Math.log(all.length)/Math.LN2), log:[], winner:null}; S.seasonCoef[c]=0; });
  var rank=coefRank(), sl=gsSlots(), lists={cl:[],el:[]}, used={}, size={cl:32, el:S.era==='2005'?40:48};
  rank.forEach(function(c,i){ var ord=tblOrder(tier1Of(c)), at=0; ['cl','el'].forEach(function(k){ var n=sl[k][i]||0; ord.slice(at,at+n).forEach(function(id){ lists[k].push(id); used[id]=1; }); at+=n; }); });
  ['cl','el'].forEach(function(k){ lists[k]=fillTo(lists[k].slice(0,size[k]), size[k], used); lists[k].forEach(function(id){ var c=ctyOf(CL[id].lg); S.nEur[c]=(S.nEur[c]||0)+1; }); });
  S.eurs.cl=newGS('cl', lists.cl, 8, true); S.eurs.el=newGS('el', lists.el, S.era==='2005'?8:12, S.era!=='2005');
  var nm=CONTC_N[S.era]||{};
  Object.keys(CONTC).forEach(function(ct){ var D=CONTC[ct], t=[]; Object.keys(D.q).forEach(function(c){ var l1=tier1Of(c); if(l1) t=t.concat(tblOrder(l1).slice(0,D.q[c])); }); if(t.length>=4) S.eurs[D.k]={k:D.k, name:nm[D.k]||D.n, kind:'ko', alive:t, step:0, round:0, log:[], winner:null, cont:ct}; }); }; })(initComps);
compWeeks=(function(old){ return function(c, isCup){ if(isCup || !c || c.kind!=='gs') return old(c, isCup); var n=myLeague().fx.length, g=c.nmd===5?[0.10,0.16,0.22,0.30,0.36]:[0.10,0.16,0.22,0.30,0.36,0.42], ko=c.k==='cl'?[0.55,0.68,0.80,0.93]:[0.48,0.58,0.70,0.82,0.94]; return g.concat(ko).map(function(x){ return Math.max(1,Math.round(n*x)); }); }; })(compWeeks);
startSpecial=(function(old){ return function(kind, key){ var c=compObj(kind,key); if(!c || c.kind!=='gs') return old(kind, key); if(c.winner) return; var d;
  if(c.gmd<c.nmd){ var pairs=[]; c.gfx.forEach(function(gfx,gi){ (gfx[c.gmd]||[]).forEach(function(m){ pairs.push({h:m.h, a:m.a, g:gi}); }); }); d={name:'Groepsfase, speeldag '+(c.gmd+1), pairs:pairs, byes:[], gs:true}; }
  else { if(!c.koStarted){ c.koStarted=true; c.alive=gsQualified(c); if(c.k==='el') c.alive=c.alive.concat(clThirds().filter(function(id){ return c.alive.indexOf(id)<0; })); } if(!c.alive || c.alive.length<2) return; d=drawRound(c); }
  c.cur=d; c.round++; c.step=(c.step||0)+1;
  var mine=d.pairs.filter(function(pr){ return pr.h===S.club||pr.a===S.club; })[0];
  if(mine){ S.queue.push({kind:kind, key:key, fx:{h:mine.h, a:mine.a, comp:compName(kind,key), rname:d.name}}); S.inbox.unshift({t:compName(kind,key)+': '+d.name, d:'Je speelt tegen '+CL[mine.h===S.club?mine.a:mine.h].n+'.', w:S.week}); }
  else finishSpecial(kind,key); }; })(startSpecial);
finishSpecial=(function(old){ return function(kind, key){ var c=compObj(kind,key), d=c&&c.cur; if(!c || c.kind!=='gs' || !d || !d.gs) return old(kind, key); var eco=ERA_().eco;
  d.pairs.forEach(function(pr){ if(!pr.r) simPair(pr,false); var H=c.table[pr.h], A=c.table[pr.a], s=pr.r; H.p++; A.p++; H.gf+=s[0]; H.ga+=s[1]; A.gf+=s[1]; A.ga+=s[0]; if(s[0]>s[1]){ H.w++; A.l++; H.pts+=3; } else if(s[0]<s[1]){ A.w++; H.l++; A.pts+=3; } else { H.d++; A.d++; H.pts++; A.pts++; } pr._k=key; eurPts(pr); });
  c.log.push({name:d.name, pairs:d.pairs.map(function(pr){ return {h:pr.h,a:pr.a,r:pr.r}; })}); c.gmd++; c.cur=null;
  var mp=d.pairs.filter(function(pr){ return pr.h===S.club||pr.a===S.club; })[0]; if(mp){ var won=(mp.h===S.club?mp.r[0]>mp.r[1]:mp.r[1]>mp.r[0]); S.money+=Math.round((key==='cl'?1.8e6:4e5)*(won?1:0.35)*eco); }
  if(c.gmd===c.nmd){ var gi=gsGroupOf(c,S.club); if(gi>=0){ var pos=gsSorted(c,c.groups[gi]).indexOf(S.club)+1, txt=pos<=c.adv?'Je bent door naar de knock-outfase.':(key==='cl' && pos===3?'Je gaat verder in de Europabeker.':'Je bent uitgeschakeld.'); S.inbox.unshift({t:c.name+': groepsfase klaar', d:'Je eindigde '+pos+'e in groep '+'ABCDEFGHIJKL'[gi]+'. '+txt, w:S.week}); } } }; })(finishSpecial);
inComp=(function(old){ return function(c, id){ if(!c || c.kind!=='gs') return old(c, id); if(c.winner) return c.winner===id; if(c.gmd<c.nmd) return c.teams.indexOf(id)>=0;
  if(!c.koStarted){ return gsQualified(c).indexOf(id)>=0 || (c.k==='el' && clThirds().indexOf(id)>=0); } return c.alive.indexOf(id)>=0 || (c.cur && c.cur.pairs.some(function(p){ return p.h===id||p.a===id; })) || S.queue.some(function(q){ return q.key===c.k && (q.fx.h===id||q.fx.a===id); }); }; })(inComp);
wasIn=(function(old){ return function(c, id){ if(!c || c.kind!=='gs') return old(c, id); return c.teams.indexOf(id)>=0 || c.alive.indexOf(id)>=0 || c.log.some(function(r){ return r.pairs.some(function(p){ return p.h===id||p.a===id; }); }) || inComp(c,id); }; })(wasIn);
compStatus=(function(old){ return function(c, id){ if(c && c.kind==='gs' && !c.winner && c.gmd<c.nmd && c.teams.indexOf(id)>=0){ var gi=gsGroupOf(c,id); return 'Groep '+'ABCDEFGHIJKL'[gi]+': '+(gsSorted(c,c.groups[gi]).indexOf(id)+1)+'e na '+c.gmd+' speeldag'+(c.gmd===1?'':'en'); } return old(c, id); }; })(compStatus);
var WGRP=null;
rWorld=(function(old){ return function(v){ old(v); var c=S.eurs[WTAB]; if(!c || c.kind!=='gs') return; var pn=v.querySelector('.panel'); var box=el('div','panel'); var gi=WGRP!==null && WGRP<c.groups.length ? WGRP : Math.max(0,gsGroupOf(c,S.club));
  var hd=el('div',''); hd.style.cssText='display:flex;align-items:center;gap:10px;flex-wrap:wrap'; hd.appendChild(el('h3','','Groepsfase')); var sel=el('select','bigsel'); c.groups.forEach(function(g,i){ var o=el('option','','Groep '+'ABCDEFGHIJKL'[i]); o.value=i; if(i===gi) o.selected=true; sel.appendChild(o); }); sel.addEventListener('change', function(){ WGRP=+sel.value; render(); }); hd.appendChild(sel); box.appendChild(hd);
  var t=el('div','itbl'); t.innerHTML='<div class="ir hd"><span>#</span><span>CLUB</span><span>GS</span><span>DS</span><span>PTN</span></div>'+gsSorted(c,c.groups[gi]).map(function(id,i){ var T=c.table[id]; return '<div class="ir'+(id===S.club?' me':'')+'"'+(i<c.adv?' style="box-shadow:inset 6px 0 0 #1E9A47"':(c.k==='cl'&&i===2?' style="box-shadow:inset 6px 0 0 #E8B21A"':''))+'><span>'+(i+1)+'</span><span class="nm">'+CL[id].n+'</span><span>'+T.p+'</span><span>'+(T.gf-T.ga>0?'+':'')+(T.gf-T.ga)+'</span><b>'+T.pts+'</b></div>'; }).join(''); box.appendChild(t);
  box.appendChild(el('p','muted', c.k==='cl'?'Groen: door naar de achtste finales. Geel: naar de Europabeker.':(c.adv===3?'Groen: de top 3 gaat door naar de zestiende finales.':'Groen: de top 2 gaat door naar de zestiende finales, samen met de 8 nummers drie uit de Kampioenenbeker.')));
  if(pn && pn.nextSibling) v.insertBefore(box, pn.nextSibling); else v.appendChild(box); }; })(rWorld);
rCoef=(function(old){ return function(v){ if(!gsFormat()) return old(v); var rank=coefRank(), s=gsSlots(), t=el('div','tbl'), tm='40px minmax(0,1fr) 110px 70px 70px'; t.appendChild(trow([['#'],['LAND'],['PUNTEN','num'],['KB','num'],['EB','num']],tm,'hd'));
  rank.forEach(function(c,i){ t.appendChild(trow([[String(i+1)],[landName(c),'nm'],[(S.coef[c]||0).toFixed(1).replace('.',','),'num'],[String(s.cl[i]||0),'num'],[String(s.el[i]||0),'num']],tm,c===ctyOf(CL[S.club].lg)?'me':'')); });
  v.appendChild(t); var p=el('p','muted','De ranglijst bepaalt hoeveel clubs elk land volgend seizoen naar de Kampioenenbeker (KB) en de Europabeker (EB) stuurt. De Conferentiebeker bestond toen nog niet.'); p.style.cssText='text-align:center;margin-top:10px'; v.appendChild(p); }; })(rCoef);
