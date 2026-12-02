/* ================= verrassingen: willekeurig potentieel, verborgen parels en groeitypes per carrière ================= */
/* Carrières zonder S.sseed (gemaakt vóór Versie 6) houden alles zoals het was. */
var NEW_SURP='norm';
var SURP={off:{n:'Uit', sd:0, p:0, txt:'Potentieel zoals in de database, geen groeitypes.'}, norm:{n:'Normaal', sd:2.5, p:0.03, txt:'Potentieel van jonge spelers wijkt af, ongeveer 3% parels en 3% tegenvallers.'}, veel:{n:'Veel', sd:3.6, p:0.06, txt:'Meer spreiding, ongeveer 6% parels en 6% tegenvallers.'}};
function surpOn(){ return !!(S && S.sseed && S.surp && S.surp!=='off'); }
/* basispotentieel van een echte speler (vast, zoals in de database) */
function potBase(p){ return clamp(p.ovr+(p.age<=20?9:(p.age<=23?5:(p.age<=26?1:0))), p.ovr, 95); }
function gauss(R){ var u=R()||1e-9, v=R(); return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v); }
/* zet p.pot (en p.pr bij een parel); R is een toevalsgenerator (Math.random of seedRng) */
function surpApply(p, base, R){ var M=SURP[(S&&S.sseed&&S.surp)||'off']||SURP.off; delete p.pr;
  if(!M.sd || p.age>23){ p.pot=clamp(base, p.ovr, 99); return; }
  if(p.ovr>=85){ p.pot=clamp(base+Math.floor(R()*3)-1, p.ovr, 99); return; }
  var u=R(), d=Math.round(gauss(R)*M.sd); if(u<M.p){ d+=8+Math.floor(R()*8); p.pr=1; } else if(u<2*M.p){ d=-(5+Math.floor(R()*6)); }
  p.pot=clamp(base+d, p.ovr, 99); if(p.pr && p.pot-p.ovr<8) delete p.pr; }
/* groeitype: vast per speler en carrière, afgeleid uit de carrièreseed (niets extra opgeslagen) */
var GT={v:{n:'Vroegrijp', ag:[[21,2.0],[23,1.6],[99,0.3]], young:22}, n:{n:'Normaal', ag:[[23,1.6],[28,1],[99,0.4]], young:24}, l:{n:'Laatbloeier', ag:[[21,1.1],[27,1.4],[99,0.45]], young:27}};
var GT_DEF={t:'n', da:31, ag:GT.n.ag, young:24, n:'Normaal'};
var GTC={};
function gType(p){ if(!surpOn()) return GT_DEF; var ck=S.sseed+'|'+p.id; if(GTC[ck]) return GTC[ck]; var R=seedRng(S.sseed+'|gt|'+p.id), r=R(), t=r<0.25?'v':(r<0.75?'n':'l'), da=29+Math.floor(R()*5); return (GTC[ck]={t:t, da:da, ag:GT[t].ag, young:GT[t].young, n:GT[t].n}); }
ageGrow=function(p){ var a=gType(p).ag; for(var i=0;i<a.length;i++) if(p.age<=a[i][0]) return a[i][1]; return a[a.length-1][1]; };
/* einde seizoen: verjaardag, groei van jonge spelers en daling vanaf de daalleeftijd */
function seasonAge(p){ var g=gType(p); p.age++; if(p.age>=g.da) p.ovr=Math.max(40, p.ovr-rnd(0,3)); else if(p.age<=g.young && p.ovr<p.pot) p.ovr=Math.min(p.pot, p.ovr+rnd(0,2)+(p.pr && surpOn()?rnd(0,1):0)); }
trExpect=(function(old){ return function(p, f, lvl, weeks){ var x=old(p, f, lvl, weeks), g=gType(p), a1=p.age+1; if(g===GT_DEF) return x;
    /* old() rekent met 24 en 31; corrigeer voor het groeitype */
    var room=Math.max(0,p.pot-p.ovr), r=growRate(p, f, trPlays(p), lvl); weeks=weeks===undefined?trWeeksLeft():weeks; var base=(p.gp||0)+r*weeks, sd=r*0.2887*Math.sqrt(weeks);
    var lo=Math.min(room, Math.floor(Math.max(0, base-1.28*sd))), hi=Math.min(room, Math.floor(base+1.28*sd)), e=Math.min(room, base);
    if(a1>=g.da){ lo-=3; e-=1.5; } else if(a1<=g.young){ var b=p.pr?3:2; hi=Math.min(room, hi+b); e=Math.min(room, e+b/2); }
    return {lo:lo, hi:hi, e:e, r:r}; }; })(trExpect);
/* scouting: hoe vaak gescout (eigen spelers tellen als 2) en hoe goed het netwerk is bepaalt het bereik */
function scoutTimes(p){ return (+S.scouted[p.id]||0)+(p.club===S.club||p.loanFrom===S.club?2:0); }
function potHalf(lvl, times){ return Math.max(0, Math.round(12-1.5*(lvl-1)-4*times)); }
function potW(p){ return potHalf(S.fac.scout, scoutTimes(p)); }
var _potRange0=potRange;
potRange=function(p){ if(!S || !S.sseed) return _potRange0(p); var w=potW(p); if(!w) return String(p.pot); var a=Math.floor(seedRng(S.sseed+'|r|'+p.id)()*(2*w+1)), lo=clamp(p.pot-a, p.ovr, 99), hi=clamp(p.pot+(2*w-a), p.ovr, 99); return lo===hi?String(lo):lo+' - '+hi; };
function canScout(p){ return S.sseed ? potW(p)>0 : !(S.scouted[p.id]||S.fac.scout>=4); }
function scoutOne(pid){ S.scouted[pid]=Math.min(5,(+S.scouted[pid]||0)+1); }
function gtKnown(p){ return S.sseed && surpOn() && (p.club===S.club || p.loanFrom===S.club || S.scouted[p.id]); }
function pearlNews(list){ if(!surpOn()) return; list.forEach(function(p){ if(!p.pr || S.pearls && S.pearls[p.id]) return; S.pearls=S.pearls||{}; S.pearls[p.id]=1; var C=CL[p.club]; S.inbox.unshift({t:'Verborgen parel ontdekt: '+p.n, d:p.n+' ('+(C?C.n:'zonder club')+', '+p.age+' jaar, score '+p.ovr+', potentieel '+potRange(p)+'). Nog niemand heeft hem opgemerkt: hij kost '+eur(p.val)+'.', w:S.week}); alert_('Verborgen parel ontdekt: '+p.n, p.age+' jaar, potentieel '+potRange(p), 'search'); }); }
/* "Talenten zoeken": zoekt ook in de hele wereld naar parels */
function pearlHunt(sc){ if(!surpOn()) return ''; var cand=Object.keys(PL).map(function(k){ return PL[k]; }).filter(function(p){ return p.pr && p.age<=21 && p.club && p.club!==S.club && CL[p.club] && !CL[p.club].nt && !(S.pearls||{})[p.id]; });
  if(!cand.length || Math.random()>0.35+0.1*(sc.yth||2)) return ' Geen verborgen parels gevonden in de rest van de wereld.'; var p=pick(cand); S.scouted[p.id]=Math.max(+S.scouted[p.id]||0, 2); pearlNews([p]); return ' Bovendien vond hij een verborgen parel: '+p.n+' ('+CL[p.club].n+', '+p.age+' jaar, potentieel '+potRange(p)+').'; }
scoutTxt=function(lvl){ if(!S.sseed) return lvl>=4?['Potentieel van alle spelers zichtbaar (bereik van 10 punten)']:['Potentieel alleen zichtbaar bij je eigen spelers en bij spelers die je scout', 'Vanaf niveau 4 zie je het potentieel van alle spelers'];
  var a=potHalf(lvl,0), b=potHalf(lvl,1), c=potHalf(lvl,2); return ['Ongescoute speler: potentieel tot ±'+a+' punten nauwkeurig', 'Na 1× scouten ±'+b+(c===0?', na 2× exact':', na 2× ±'+c), 'Groeitype zichtbaar bij gescoute spelers']; };
/* spelerskaart: groeitype als het bekend is */
openPlayer=(function(old){ return function(pid){ old(pid); var p=PL[pid]; if(!p || !gtKnown(p) || noClub()) return; var info=[].slice.call(document.querySelectorAll('#mBody p')).filter(function(x){ return /Potentieel:/.test(x.textContent); })[0]; if(!info) return; var g=gType(p); info.innerHTML+='<br>Groeitype: <b>'+g.n+'</b>'+(p.club===S.club?' · daalt vanaf ongeveer '+g.da+' jaar':''); }; })(openPlayer);
/* instelling bij een nieuwe carrière */
pickLeague=(function(old){ return function(){ old(); var box=$('stBody'); if(!box) return; var w=el('div','surpset'); w.appendChild(el('p','','Verrassingen:')); var t=iTabs(Object.keys(SURP).map(function(k){ return [k, SURP[k].n]; }), NEW_SURP, function(k){ NEW_SURP=k; pickLeague(); }, 1); w.appendChild(t); w.appendChild(el('p','muted', SURP[NEW_SURP].txt)); box.insertBefore(w, box.children[1]||null); }; })(pickLeague);
function gtAgeTxt(g){ var lo=0; return g.ag.map(function(x){ var t=(x[0]>=99?'daarna':(lo?lo+'\u2013'+x[0]:'tot '+x[0]))+' \u00d7'+nl1(x[1]); lo=x[0]+1; return t; }).join(', '); }
ageTxt=(function(old){ return function(){ if(!surpOn()) return old(); return 'hangt af van het groeitype, dat je pas ziet als de speler gescout is (je eigen spelers ken je). '+['v','n','l'].map(function(k){ return GT[k].n+': '+gtAgeTxt(GT[k]); }).join('; '); }; })(ageTxt);
trHelp=(function(old){ return function(){ var d=old(); if(surpOn()){ var ps=d.querySelectorAll('p'); if(ps[1]) ps[1].innerHTML=ps[1].innerHTML.replace(/Einde seizoen:[^<]*/, 'Einde seizoen: jonge spelers +0 tot +2 (vroegrijp tot 22, normaal tot 24, laatbloeier tot 27 jaar; parels iets meer); dalen (\u22120 tot \u22123) begint per speler tussen 29 en 33 jaar.'); } return d; }; })(trHelp);
migrate=(function(old){ return function(){ old(); if(S.sseed===undefined) S.sseed=null; if(!S.surp) S.surp=S.sseed?'norm':'off'; }; })(migrate);
