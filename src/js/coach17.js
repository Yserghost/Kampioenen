/* Versie 13: startploegen trager vrijspelen (10 niveaus, halve sterren), eerlijkere trainerspunten met vermenigvuldigers,
   profiel op nul (PROF.v = 2) en vrije jobaanbiedingen tijdens een carrière op basis van de carrièrereputatie (S.crep). */

/* ---------- A1. tien niveaus ---------- */
LV_CAP=[0,62,64,67,70,72,75,78,82,86,999];
LV_TP=[0,20,70,100,150,175,210,250,365,730];
var LV_MAX=10;
function lvStars(l){ var h=l/2, w=Math.floor(h); return (w?String(w):'')+(h>w?'½':'')+' ★'; }
function lvName(l){ return 'Niveau '+l+' ('+lvStars(l)+')'; }
needLevel=function(rep, tier, ci){ if(ci && (ci.multi ? tier===ci.max : rep<=LV_CAP[1])) return 1; for(var l=2;l<LV_MAX;l++) if(rep<=LV_CAP[l]) return l; return LV_MAX; };
function lvNeed(l){ return Math.max(0, LV_TP[l-1]-PROF.tp); }
/* clubs die bij het volgende niveau vrijkomen (in het recentste tijdperk, eerst België) */
function nextUnlock(){ var lv=profLevel(); if(lv>=LV_MAX) return null; var E=ERAS.filter(function(e){ return e.latest; })[0]||ERAS[ERAS.length-1], info={}, out=[];
  E.db.forEach(function(L){ var c=L.cty||L.id, t=L.tier||1, i=info[c]||(info[c]={tiers:{}, max:1}); i.tiers[t]=1; if(t>i.max) i.max=t; }); Object.keys(info).forEach(function(c){ info[c].multi=Object.keys(info[c].tiers).length>1; });
  E.db.forEach(function(L){ (L.c||[]).forEach(function(c){ if(needLevel(c[4], L.tier||1, info[L.cty||L.id])===lv+1 && !/( B$| II$|^Jong |Castilla|Amateure|Futures$|NXT$| U2[13]$| B\b)/.test(c[0])) out.push({n:c[0], r:c[4], be:(L.cty||L.id)==='BEL'?1:0, top:(L.tier||1)===1?1:0}); }); });
  out.sort(function(a,b){ return b.be-a.be || b.top-a.top || b.r-a.r; }); return {lv:lv+1, need:lvNeed(lv+1), clubs:out.slice(0,3).map(function(x){ return x.n; })}; }

/* ---------- A3. profiel op nul ---------- */
function profV2(){ var o=PROF; if(o && o.v===2) return false; var nm=o&&o.name, cr=(o&&Array.isArray(o.careers))?o.careers:[]; PROF={v:2, name:nm||'Trainer', tp:0, prizes:[], goals:[], careers:cr, created:Date.now(), reset:Date.now()}; return true; }
if(profV2()){ try{ localStorage.setItem(PKEY, JSON.stringify(PROF)); }catch(e){} }
profNew=(function(old){ return function(){ var p=old(); p.v=2; return p; }; })(profNew);
/* prof.js zette bij het opstarten een oud profiel uit IndexedDB terug als het meer punten had: een profiel van vóór versie 2 telt niet meer */
KV.onReady(function(){ try{ profV2(); var o=JSON.parse(KV.get(PKEY)||'null'); if(o && o.v===2 && typeof o.tp==='number' && o.tp>PROF.tp){ PROF=o; ['prizes','goals','careers'].forEach(function(k){ if(!Array.isArray(PROF[k])) PROF[k]=[]; }); } profSave(); }catch(e){} });
profFromCode=(function(old){ return function(code){ var o=old(code); if(o.v!==2) throw new Error('Deze code is van vóór Versie 13 en telt niet meer: de trainerspunten zijn toen op nul gezet.'); return o; }; })(profFromCode);
/* een oude carrière telt zijn oude punten nooit opnieuw mee */
load=(function(old){ return function(id){ var keep=PROF.tp, kp=PROF.prizes.length, ok=old(id); if(ok && S && S.coach && !S.coach.v13){ PROF.tp=keep; PROF.prizes=PROF.prizes.slice(0,kp); S.coach.profIn=true; S.coach.v13=true; profSave(); } return ok; }; })(load);

/* ---------- A2. trainerspunten ---------- */
var TP_BASE={super:1, t1:20, t2:8, t3:5, promo:5, cup:8, cl:50, cwc:40, el:30, ecl:20, cont:25};
function lgAvg(ids){ var a=ids.filter(function(id){ return CL[id]; }).map(function(id){ return CL[id].rep; }); return a.length?a.reduce(function(x,y){ return x+y; },0)/a.length:65; }
function lgMult(avg){ return clamp(0.35+(avg-58)*0.055, 0.35, 2.0); }
function topRef(ids, me){ var r=ids.filter(function(id){ return id!==me && CL[id]; }).map(function(id){ return CL[id].rep; }).sort(function(a,b){ return b-a; }).slice(0,3); return r.length?r.reduce(function(x,y){ return x+y; },0)/r.length:CL[me].rep; }
function stuntMult(ref, mine){ return clamp(Math.pow(2, (ref-mine)/6), 0.5, 2.0); }
function ctyTop(cty){ var k=Object.keys(S.lg).filter(function(x){ return S.lg[x].cty===cty && S.lg[x].tier===1; })[0]; return k?S.lg[k].clubs:[]; }
function ctyAll(cty){ var a=[]; Object.keys(S.lg).forEach(function(x){ if(S.lg[x].cty===cty) a=a.concat(S.lg[x].clubs); }); return a; }
function contTop(ct){ var a=[]; Object.keys(S.lg).forEach(function(x){ var L=S.lg[x]; if(L.tier===1 && (L.cont||'EU')===ct) a=a.concat(L.clubs); }); return a; }
var CONT_LM={EU:1, SA:0.8, NA:0.6, AF:0.5, AS:0.5, OC:0.4};
/* waarde van een prijs met de twee vermenigvuldigers; kind: league | cup | europe */
function tpValue(base, kind){ if(noClub() || !CL[S.club]) return {n:base, lm:1, sm:1}; var me=S.club, L=S.lg[CL[me].lg], cty=L?L.cty:'', lm=1, sm=1;
  if(kind==='league'){ lm=lgMult(lgAvg(L.clubs)); sm=stuntMult(topRef(L.clubs, me), CL[me].rep); }
  else if(kind==='cup'){ lm=lgMult(lgAvg(ctyTop(cty))); sm=stuntMult(topRef(ctyAll(cty), me), CL[me].rep); }
  else if(kind==='europe'){ var ct=(L&&L.cont)||'EU'; lm=CONT_LM[ct]||0.5; sm=stuntMult(topRef(contTop(ct), me), CL[me].rep); }
  return {n:Math.max(1, Math.round(base*lm*sm)), lm:lm, sm:sm}; }
function tpWhy(nm, x){ var p=[]; if(Math.abs(x.lm-1)>=0.05) p.push('competitie x'+tpNum(x.lm)); if(Math.abs(x.sm-1)>=0.05) p.push('stunt x'+tpNum(x.sm)); return nm+(p.length?' ('+p.join(', ')+')':''); }
function tpNum(x){ return (Math.round(x*10)/10).toFixed(1).replace('.',','); }
function titleThisSeason(){ var lbl=seasonLbl(); return (S.trophies||[]).some(function(t){ return t.season===lbl && /^Kampioen /.test(t.n); }); }
function tpForPrize(nm){ if(isNT()) return null; var t=CL[S.club]?tierOf(CL[S.club].lg):1;
  if(/Supercup/.test(nm)) return tpValue(TP_BASE.super, 'league');
  if(/^Kampioen /.test(nm)) return tpValue(t===1?TP_BASE.t1:(t===2?TP_BASE.t2:TP_BASE.t3), 'league');
  if(/Libertadores|CAF |CONCACAF|AFC |Copa Sudamericana/.test(nm)) return tpValue(TP_BASE.cont, 'europe');
  if(/Kampioenenbeker|Champions League/.test(nm)) return tpValue(TP_BASE.cl, 'europe');
  if(/Wereldbeker voor clubs|Intercontinentale/.test(nm)) return tpValue(TP_BASE.cwc, 'europe');
  if(/Europabeker|UEFA-beker|Beker der Bekerwinnaars/.test(nm)) return tpValue(TP_BASE.el, 'europe');
  if(/Conferentiebeker/.test(nm)) return tpValue(TP_BASE.ecl, 'europe');
  return tpValue(TP_BASE.cup, 'cup'); }
/* één plek voor alle punten: profiel, carrièrereputatie, melding met uitleg */
addTP=function(n, why, prize){ var x=null, txt=why;
  if(/^Promotie met /.test(why||'')){ if(titleThisSeason()) return; x=tpValue(TP_BASE.promo, 'league'); txt=tpWhy(prize||why, x); }
  else if(prize && / gewonnen$/.test(why||'') && !isNT()){ x=tpForPrize(prize); if(x) txt=tpWhy(prize, x); }
  else if(prize && isNT()){ x={n:Math.max(1, Math.round(n*0.6)), lm:1, sm:1}; txt=prize; }
  if(x) n=x.n; if(!n) return; var lv0=profLevel(); PROF.tp+=n; if(S && S.coach) S.coach.tp=(S.coach.tp||0)+n;
  if(prize) PROF.prizes.push({n:prize, tp:n, season:S?seasonLbl():'', era:S?ERA_().n:'', club:S&&CL[S.club]?CL[S.club].n:''}); profSave();
  if(S){ crepAdd(n*0.3); if(!S.intl || !S.intl.quiet){ S.inbox.unshift({t:'+'+n+' trainerspunten', d:'+'+n+' trainerspunten: '+txt+'. Je hebt nu '+PROF.tp+' trainerspunten.', w:S.week}); alert_('+'+n+' trainerspunten', txt+'.', 'profile'); try{ toast('+'+n+' trainerspunten'); }catch(e){} } }
  var lv=profLevel(); if(lv>lv0){ if(S) alert_('Nieuw niveau: '+lvName(lv), lv>=LV_MAX?'Je kunt nu elke club kiezen bij een nieuw spel.':'Bij een nieuw spel kun je nu clubs tot sterkte '+LV_CAP[lv]+' kiezen.', 'profile'); if(typeof celebrate==='function') celebrate(lvName(lv)+'!'); } };

/* ---------- A1. schermen bij een nieuw spel ---------- */
lockBox=function(lv, need){ var w=el('div',''); w.style.display='contents'; w.appendChild(el('h2','','🔒 NOG OP SLOT'));
  w.appendChild(el('p','','Deze club vraagt '+lvName(lv)+'. Je hebt nog '+need+' trainerspunten nodig.'));
  w.appendChild(el('p','','Je niveau bepaalt alleen welke startploeg je kunt kiezen bij een nieuw spel. Je verdient trainerspunten met prijzen: titel in de 3e klasse of lager 5, in de 2e klasse 8, in de hoogste klasse 20, promotie 5, beker 8, Europese bekers 20 tot 50. Een sterke competitie en een stunt met een kleine club leveren meer op (tot het dubbele), winnen met de sterkste club minder (tot de helft). Tijdens een carrière kan elke club je een job aanbieden als je reputatie hoog genoeg is.'));
  var b=el('button','btnb','OK'); b.type='button'; b.addEventListener('click', closeBox); w.appendChild(b); openBox(w); };
pickLeague=(function(old){ return function(){ old(); var pi=document.querySelector('#stBody .stlv'); if(pi) pi.innerHTML='Jouw niveau: <b>'+lvName(profLevel())+'</b>, '+PROF.tp+' trainerspunten. Landen met een '+LOCKTAG+' hebben nog geen startploeg voor jou. Als bondscoach is elk land vrij.'; }; })(pickLeague);
pickClub=function(L){ $('stBack').onclick=pickLeague; var box=$('stBody'); box.innerHTML=''; box.appendChild(el('h2','','KIES JE CLUB')); var ci=eraCtyInfo(), g=el('div','pick');
  L.c.map(function(c,i){ return [c,i]; }).sort(function(a,b){ return b[0][4]-a[0][4]; }).forEach(function(x){ var c=x[0], C={c1:c[2], c2:c[3], s:c[1]}, r=rowLock(L,c,ci), b=el('button',r.ok?'':'locked'); b.type='button';
    b.innerHTML=crest(C,40)+'<span>'+(r.ok?'':LOCKTAG)+c[0]+'<small>'+(r.ok?starsH(c[4]-2,16)+' &nbsp;'+eur(c[5]*1e6*0.45):'Niveau '+r.lv+' ('+lvStars(r.lv)+') · nog '+r.need+' punten')+'</small></span>';
    b.addEventListener('click', function(){ if(!r.ok){ lockBox(r.lv, r.need); return; } SLOT=null; newGame(L.id+x[1], START_ERA); showScr('sGame'); HIST=[]; SCR='dash'; render(); }); g.appendChild(b); }); box.appendChild(g); };
/* bondscoach bij een nieuw spel: elk land vrij */
ntStart=function(){ $('stBack').onclick=pickLeague; var box=$('stBody'); box.innerHTML=''; box.appendChild(el('h2','','BONDSCOACH ('+ERA_().n+')'));
  box.appendChild(el('p','','Kies hoe streng de bond is:')).style.cssText='color:#fff;font-size:18px;text-align:center'; box.appendChild(iTabs(Object.keys(STRICT).map(function(k){ return [k,STRICT[k]]; }), NEW_STRICT, function(k){ NEW_STRICT=k; ntStart(); }, 1));
  var base=NTR[ERA_().id]||NTR.live, ord=Object.keys(NTS).sort(function(a,b){ return (base[b]||0)-(base[a]||0); });
  box.appendChild(el('p','','Elk land is vrij. Hoe hoger op de wereldranglijst, hoe hoger de verwachtingen.')).style.cssText='color:#fff;font-size:17px;text-align:center;max-width:640px';
  var g=el('div','pick'); ord.forEach(function(c){ var T=NTS[c], b=el('button',''); b.type='button'; var nm=(NTOLD[ERA_().id]&&NTOLD[ERA_().id][c])||T[0]; b.innerHTML=crest({c1:T[2], c2:T[3], s:T[1]},40)+'<span>'+nm+'<small>Wereldranglijst: '+(ord.indexOf(c)+1)+'e · '+eraNtStars(c)+' ★</small></span>'; b.addEventListener('click', function(){ ntBegin(c); }); g.appendChild(b); }); box.appendChild(g); };

/* ---------- trainersprofiel: halve sterren en volgende ontgrendeling ---------- */
renderProfile=(function(old){ return function(v){ old(v); var top=v.querySelector('.panel.prof'); if(!top) return; var lv=profLevel(), st=top.querySelector('.profst'); if(st) st.innerHTML=lv+'<small>niv.</small>';
  var rows=top.querySelectorAll('.irow'); var bar=rows[0], rep=rows[1]; var next=lv<LV_MAX?LV_TP[lv]:null, prev=LV_TP[lv-1], pc=next?Math.round((PROF.tp-prev)/(next-prev)*100):100;
  if(bar) bar.innerHTML='<b>'+PROF.tp+' trainerspunten</b> · '+lvName(lv)+'<div class="pbar"><i style="width:'+pc+'%"></i></div>'+(next?'<span class="muted">Nog '+(next-PROF.tp)+' punten tot niveau '+(lv+1)+'</span>':'<span class="muted">Hoogste niveau: elke startploeg is vrij.</span>');
  if(rep){ var nu=nextUnlock(); rep.innerHTML=nu?'Volgende ontgrendeling: <b>'+nu.clubs.join(', ')+'</b> (nog '+nu.need+' punten)':'Alle startploegen zijn vrij.'; }
  var ex=el('p','muted','Je niveau bepaalt alleen welke startploeg je kiest bij een nieuw spel. Jobaanbiedingen tijdens een carrière hangen af van je reputatie in die carrière.'); top.appendChild(ex); }; })(renderProfile);

/* ---------- B. carrièrereputatie en jobaanbiedingen ---------- */
function crepBase(rep){ return clamp(Math.round((rep-55)*1.2), 2, 45); }
function crepAdd(x){ if(!S) return; if(typeof S.crep!=='number') S.crep=crepStart(); S.crep=clamp(Math.round((S.crep+x)*10)/10, 0, 100); }
function crepStart(){ return (S && CL[S.club] && !CL[S.club].nt) ? crepBase(CL[S.club].rep) : 10; }
function crepLabel(r){ return r>=80?'Wereldtop':(r>=60?'Internationaal gerespecteerd':(r>=40?'Nationaal bekend':(r>=20?'Regionaal bekend':'Onbekend'))); }
function repCap(r){ return 60+r*0.33; }
function ntCap(r){ return r<35?2:(r<50?3:(r<70?4:5)); }
coachStars=function(){ var r=(S&&typeof S.crep==='number')?S.crep:crepStart(); return r<20?1:(r<40?2:(r<60?3:(r<80?4:5))); };
var JOB_RX=/( B$| II$|^Jong |Castilla|Amateure|Futures$|NXT$| U2[13]$| B\b)/, GO_MUTE=false;
/* aanbiedingen volgens de carrièrereputatie; strong = sterk seizoen; force = zonder job */
function jobOffers(strong, force){ var r=(typeof S.crep==='number')?S.crep:crepStart(), cap=repCap(r), out=[], myRep=(!noClub()&&CL[S.club])?CL[S.club].rep:Math.min(cap-4, 66), myCty=(!noClub()&&S.lg[CL[S.club].lg])?S.lg[CL[S.club].lg].cty:null;
  var lo=force?Math.max(55, cap-10):(strong?myRep+1:myRep-3), hi=force?cap:(strong?Math.min(cap, myRep+7):Math.min(cap, myRep+3));
  var cand=clubIds().filter(function(id){ var C=CL[id]; return id!==S.club && C && S.lg[C.lg] && C.rep>=lo && C.rep<=hi && !JOB_RX.test(C.n); });
  var n=force?3:(strong?rnd(1,3):1), w=cand.map(function(id){ var C=CL[id]; return (S.lg[C.lg].cty===myCty?3:1)*(1+(C.rep-lo)/5); });
  for(var k=0;k<n && cand.length;k++){ var tot=w.reduce(function(a,b){ return a+b; },0), x=Math.random()*tot, i=0; for(;i<w.length-1;i++){ x-=w[i]; if(x<=0) break; } out.push({k:'club', id:cand[i], nw:1}); cand.splice(i,1); w.splice(i,1); }
  var m=myNT(), nc=ntCap(r); if(force || (r>=25 && Math.random()<(strong?0.3:0.12))){ var nts=Object.keys(NTS).filter(function(c){ var s=ntStars(c); return c!==m && s<=nc && s>=nc-2; }); shuffle(nts).slice(0, force?2:1).forEach(function(c){ out.push({k:'nt', c:c, nw:1}); }); }
  return out; }
genOffers=function(force){ if(GO_MUTE) return []; return jobOffers(false, !!force); };
intlNewSeason=(function(old){ return function(){ GO_MUTE=true; try{ old(); } finally{ GO_MUTE=false; } }; })(intlNewSeason);
function jobNews(o){ if(!o.length) return; var names=o.map(function(x){ return x.k==='nt'?'bondscoach van '+ntName(x.c):CL[x.id].n; });
  S.inbox.unshift({t:o.length>1?'Jobaanbiedingen':'Jobaanbieding', d:'Interesse in jou: '+names.join(', ')+'. Bekijk het in je profiel. Niet beantwoorde aanbiedingen vervallen bij de eerste speelronde.', w:0}); }
/* einde seizoen: reputatie bijwerken en (misschien) aanbiedingen */
endSeason=(function(old){ return function(){ var info=null;
  if(!noClub() && CL[S.club]){ if(typeof S.crep!=='number') S.crep=crepStart(); var me=S.club, L=S.lg[CL[me].lg], pos=posOf(me), exp=L.clubs.slice().sort(function(a,b){ return CL[b].rep-CL[a].rep; }).indexOf(me)+1, t0=tierOf(CL[me].lg), lm=lgMult(lgAvg(L.clubs)), lbl=seasonLbl(), ok=S.goalPos && pos<=S.goalPos;
    info={d:exp-pos, ok:ok, t0:t0, lbl:lbl, lm:lm, n:L.clubs.length, pos:pos, goal:S.goalPos}; }
  old();
  if(info){ var me2=S.club, t1=CL[me2]?tierOf(CL[me2].lg):info.t0, prizes=(S.trophies||[]).filter(function(t){ return t.season===info.lbl; }).length, promo=t1<info.t0, rel=t1>info.t0;
    var g=info.d*0.6*info.lm+(info.ok?1.5:-2.5)*info.lm+(rel?-4:0); g+=(crepBase(CL[me2].rep)-S.crep)*0.08; crepAdd(g);
    if(info.ok){ var gb=info.goal===1?3:(info.goal<=4?2:1); addTP(Math.max(1, Math.round(gb*info.lm)), 'Doel van het bestuur gehaald ('+(info.goal===1?'kampioen':'top '+info.goal)+')', null); }
    var strong=prizes>0 || promo || info.d>=3; if(!isNT() && Math.random()<(strong?0.85:0.25)){ var o=jobOffers(strong, false).filter(function(x){ return x.k!=='club' || CL[x.id].rep>CL[me2].rep-4; }); if(o.length){ S.jobs=o; S.jobsExp=1; jobNews(o); } } }
  else if(isNT() && Math.random()<0.3){ var o2=jobOffers(false, false); if(o2.length){ S.jobs=o2; S.jobsExp=1; jobNews(o2); } }
  }; })(endSeason);
/* ontslag als bondscoach kost reputatie */
judgeFail=(function(old){ return function(why, sev){ var was=S.job; old(why, sev); if(was==='nt' && S.job==='free') crepAdd(-10); }; })(judgeFail);
/* aanbiedingen vervallen bij de eerste speelronde (behalve zonder job) */
weekly=(function(old){ return function(myRes){ old(myRes); if(S && S.jobsExp && !isFree() && S.week>=1){ if((S.jobs||[]).length) S.inbox.unshift({t:'Jobaanbiedingen vervallen', d:'De competitie is begonnen: de clubs zoeken iemand anders.', w:S.week}); S.jobs=[]; S.jobsExp=0; } }; })(weekly);
takeClub=(function(old){ return function(id){ old(id); S.jobsExp=0; }; })(takeClub);
takeNT=(function(old){ return function(c){ old(c); S.jobsExp=0; }; })(takeNT);
newGame=(function(old){ return function(c,e){ old(c,e); S.crep=crepStart(); S.coach.v13=true; save(); }; })(newGame);
migrate=(function(old){ return function(){ old(); if(typeof S.crep!=='number') S.crep=crepStart(); if(S.coach) S.coach.v13=true; }; })(migrate);
/* reputatie in het profiel van de carrière */
XSCR.profile=(function(old){ return function(v){ old(v); var r=(typeof S.crep==='number')?S.crep:crepStart(), p=el('div','panel'); p.appendChild(el('h3','','Reputatie in deze carrière'));
  var d=el('div','irow'); d.innerHTML='<b>'+Math.round(r)+'/100</b> · '+crepLabel(r)+'<div class="pbar"><i style="width:'+Math.round(r)+'%"></i></div><span class="muted">Clubs tot ongeveer sterkte '+Math.round(repCap(r))+' kunnen je een job aanbieden. Titels, bekers, promoties, Europese resultaten en beter eindigen dan verwacht doen je reputatie stijgen; slechte seizoenen en ontslag doen ze dalen.</span>'; p.appendChild(d);
  var ps=v.querySelectorAll('.panel'); v.insertBefore(p, ps[1]||null); }; })(XSCR.profile);
/* alleen voor de kalibratie (tools/calibrate17.py): een eenvoudige 'goede' trainer koopt in de transferperiode spelers die beter zijn dan zijn zwakste basisspeler */
function botBuy(max){ if(noClub() || !trOpen()) return 0; var me=CL[S.club], n=0; for(var t=0;t<(max||3);t++){ var best=null, bs=0;
  Object.keys(PL).forEach(function(k){ var p=PL[k]; if(p.club===S.club || p.loanFrom || p.nto || p.pre || p.age>31 || !willJoin(p)) return; var w=myWeakest(p.pos), gain=p.ovr-w; if(gain<2) return; var pr=p.club?dealPrice(p):0; if(pr>S.money*0.7) return; var sc=gain/(1+pr/Math.max(1,S.money)); if(sc>bs){ bs=sc; best=p; } });
  if(!best) break; var I=buyInfo(best); if(S.money<I.price) break; buyPlayer(best.id, I.price, I.wage, 3); n++; }
  if(me.pl.length>30){ me.pl.slice().map(function(k){ return PL[k]; }).filter(function(p){ return p && !p.loanFrom; }).sort(function(a,b){ return a.ovr-b.ovr; }).slice(0, me.pl.length-28).forEach(function(p){ me.pl=me.pl.filter(function(x){ return x!==p.id; }); p.club=null; }); me.lineup=null; }
  return n; }
