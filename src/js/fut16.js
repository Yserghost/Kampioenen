/* Versie 11: echte toekomstige spelers ("echte regens") in 1997/98, 2005/06 en 2014/15.
   Spelers uit latere tijdperken verschijnen als 16-jarige bij hun echte jeugdclub. De koppeling wordt bij het laden uit de data berekend en nooit opgeslagen. */
var NEW_RF=true, RF_ERAS=['1997','2005','2014'], RF_SRC=['1997','2005','2014','live'];
/* Naamvarianten die het algoritme niet zelf vindt: 'naam|LAND' (genormaliseerd) -> naam in een ander tijdperk */
var RF_ALIAS={'diego ribas|BRA':'diego', 'kike garcia|ESP':'kike', 'delaney|IRL':'d delaney', 'green|ENG':'r green', 'parkin|ENG':'j parkin', 'p brozek|POL':'pawel brozek', 'cook|ENG':'s cook'};
/* Foute koppelingen die het algoritme wel zou maken: 'naam|LAND|naam|LAND' */
var RF_NOLINK={};
/* Echte opleidingsclub van bekende spelers (piekscore 80+): de eerste club die in het spel bestaat telt */
var RF_YOUTH={
 'messi|ARG':['FC Barcelona'], 'cristiano ronaldo|POR':['Sporting CP'], 'hazard|BEL':['LOSC Lille'], 'mbappe|FRA':['AS Monaco'], 'haaland|NOR':['Bryne FK','Molde FK'], 'de bruyne|BEL':['KRC Genk'], 'lukaku|BEL':['RSC Anderlecht'], 'courtois|BEL':['KRC Genk'],
 'kompany|BEL':['RSC Anderlecht'], 'tielemans|BEL':['RSC Anderlecht'], 'doku|BEL':['RSC Anderlecht'], 'witsel|BEL':['Standard Luik'], 'fellaini|BEL':['Standard Luik'], 'vertonghen|BEL':['Ajax'], 'alderweireld|BEL':['Ajax'], 'carrasco|BEL':['AS Monaco'], 'openda|BEL':['Club Brugge'], 'de ketelaere|BEL':['Club Brugge'], 'mertens|BEL':['KAA Gent'], 'onana|BEL':['RSC Anderlecht'], 'trossard|BEL':['KRC Genk'],
 'neymar|BRA':['Santos FC','Santos'], 'rodrygo|BRA':['Santos FC','Santos'], 'vinicius|BRA':['Flamengo'], 'casemiro|BRA':['São Paulo FC','São Paulo'], 'kaka|BRA':['São Paulo FC','São Paulo'], 'ronaldinho|BRA':['Grêmio'], 'alisson|BRA':['Internacional'], 'ederson|BRA':['SL Benfica'], 'marcelo|BRA':['Fluminense'], 'thiago silva|BRA':['Fluminense'], 'endrick|BRA':['Palmeiras'], 'marquinhos|BRA':['Corinthians'], 'gabriel jesus|BRA':['Palmeiras'], 'militao|BRA':['São Paulo FC','São Paulo'],
 'lewandowski|POL':['Lech Poznań','Legia Warszawa'], 'modric|CRO':['GNK Dinamo Zagreb','Dinamo Zagreb'], 'gvardiol|CRO':['GNK Dinamo Zagreb','Dinamo Zagreb'], 'benzema|FRA':['Olympique Lyonnais'], 'griezmann|FRA':['Real Sociedad'], 'pogba|FRA':['Manchester United'], 'kante|FRA':['SM Caen'], 'varane|FRA':['RC Lens'], 'lloris|FRA':['OGC Nice'], 'dembele|FRA':['Stade Rennais'], 'camavinga|FRA':['Stade Rennais'], 'tchouameni|FRA':['Girondins de Bordeaux'], 'saliba|FRA':['AS Saint-Étienne'], 'maignan|FRA':['Paris Saint-Germain'], 'coman|FRA':['Paris Saint-Germain'], 'theo hernandez|FRA':['Atlético Madrid'], 'upamecano|FRA':['Valenciennes FC'], 'kounde|FRA':['Girondins de Bordeaux'], 'hugo ekitike|FRA':['Stade de Reims'], 'ekitike|FRA':['Stade de Reims'],
 'mane|SEN':['FC Metz'], 'van dijk|NED':['FC Groningen'], 'frenkie de jong|NED':['Willem II'], 'de ligt|NED':['Ajax'], 'van persie|NED':['Feyenoord'], 'robben|NED':['FC Groningen'], 'sneijder|NED':['Ajax'], 'van der vaart|NED':['Ajax'], 'huntelaar|NED':['PSV'], 'kuyt|NED':['FC Utrecht'], 'gakpo|NED':['PSV'], 'simons|NED':['Paris Saint-Germain'], 'gravenberch|NED':['Ajax'], 'dumfries|NED':['Sparta Rotterdam'], 'de vrij|NED':['Feyenoord'], 'wijnaldum|NED':['Feyenoord'], 'depay|NED':['PSV'],
 'kane|ENG':['Tottenham Hotspur'], 'bellingham|ENG':['Birmingham City'], 'foden|ENG':['Manchester City'], 'saka|ENG':['Arsenal'], 'rice|ENG':['West Ham United'], 'rashford|ENG':['Manchester United'], 'sterling|ENG':['Queens Park Rangers'], 'rooney|ENG':['Everton'], 'gerrard|ENG':['Liverpool'], 'carragher|ENG':['Liverpool'], 'terry|ENG':['Chelsea'], 'alexander arnold|ENG':['Liverpool'], 'stones|ENG':['Barnsley'], 'walker|ENG':['Sheffield United'], 'pickford|ENG':['Sunderland'], 'mount|ENG':['Chelsea'], 'palmer|ENG':['Manchester City'], 'grealish|ENG':['Aston Villa'], 'trippier|ENG':['Manchester City'], 'henderson|ENG':['Sunderland'], 'hart|ENG':['Shrewsbury Town'], 'milner|ENG':['Leeds United'], 'carrick|ENG':['West Ham United'], 'cole|ENG':['Arsenal'],
 'iniesta|ESP':['FC Barcelona'], 'busquets|ESP':['FC Barcelona'], 'pique|ESP':['FC Barcelona'], 'fabregas|ESP':['Arsenal'], 'pedri|ESP':['UD Las Palmas'], 'yamal|ESP':['FC Barcelona'], 'lamine yamal|ESP':['FC Barcelona'], 'gavi|ESP':['FC Barcelona'], 'rodri|ESP':['Villarreal CF'], 'sergio ramos|ESP':['Sevilla FC'], 'casillas|ESP':['Real Madrid'], 'fernando torres|ESP':['Atlético Madrid'], 'villa|ESP':['Sporting Gijón','Sporting de Gijón'], 'david silva|ESP':['Valencia CF'], 'jordi alba|ESP':['FC Barcelona'], 'alba|ESP':['FC Barcelona'], 'koke|ESP':['Atlético Madrid'], 'carvajal|ESP':['Real Madrid'], 'isco|ESP':['Valencia CF'], 'morata|ESP':['Real Madrid'], 'thiago|ESP':['FC Barcelona'], 'nico williams|ESP':['Athletic Bilbao'], 'williams|ESP':['Athletic Bilbao'], 'cubarsi|ESP':['FC Barcelona'], 'zubimendi|ESP':['Real Sociedad'], 'oyarzabal|ESP':['Real Sociedad'], 'mata|ESP':['Real Madrid'], 'xabi alonso|ESP':['Real Sociedad'],
 'kroos|GER':['FC Bayern München'], 'muller|GER':['FC Bayern München'], 'neuer|GER':['FC Schalke 04'], 'lahm|GER':['FC Bayern München'], 'schweinsteiger|GER':['FC Bayern München'], 'ozil|GER':['FC Schalke 04'], 'gotze|GER':['Borussia Dortmund'], 'reus|GER':['Borussia Dortmund'], 'musiala|GER':['FC Bayern München'], 'wirtz|GER':['Bayer Leverkusen'], 'kimmich|GER':['VfB Stuttgart'], 'gundogan|GER':['VfL Bochum'], 'rudiger|GER':['VfB Stuttgart'], 'havertz|GER':['Bayer Leverkusen'], 'sane|GER':['FC Schalke 04'], 'ter stegen|GER':['Borussia Mönchengladbach'], 'hummels|GER':['FC Bayern München'], 'boateng|GER':['Hertha BSC'], 'khedira|GER':['VfB Stuttgart'], 'gomez|GER':['VfB Stuttgart'],
 'donnarumma|ITA':['AC Milan'], 'barella|ITA':['Cagliari'], 'verratti|ITA':['Pescara'], 'insigne|ITA':['Napoli'], 'chiellini|ITA':['Livorno'], 'bonucci|ITA':['Inter'], 'immobile|ITA':['Juventus'], 'chiesa|ITA':['Fiorentina'], 'bastoni|ITA':['Atalanta'], 'tonali|ITA':['Brescia'], 'de rossi|ITA':['AS Roma'], 'marchisio|ITA':['Juventus'], 'balotelli|ITA':['Inter'],
 'aguero|ARG':['Independiente'], 'di maria|ARG':['Rosario Central'], 'lautaro martinez|ARG':['Racing Club'], 'mascherano|ARG':['River Plate'], 'tevez|ARG':['Boca Juniors'], 'higuain|ARG':['River Plate'], 'enzo fernandez|ARG':['River Plate'], 'julian alvarez|ARG':['River Plate'], 'alvarez|ARG':['River Plate'], 'mac allister|ARG':['Argentinos Juniors'], 'otamendi|ARG':['Vélez Sarsfield'], 'paredes|ARG':['Boca Juniors'], 'de paul|ARG':['Racing Club'],
 'suarez|URU':['FC Groningen'], 'valverde|URU':['Real Madrid'], 'cavani|URU':['Palermo'], 'godin|URU':['Villarreal CF'], 'araujo|URU':['FC Barcelona'],
 'drogba|CIV':['Le Mans UC','Le Mans'], 'yaya toure|CIV':['KSK Beveren'], 'eto o|CMR':['Real Madrid'], 'essien|GHA':['SC Bastia'], 'osimhen|NGA':['VfL Wolfsburg'], 'hakimi|MAR':['Real Madrid'], 'mahrez|ALG':['Le Havre AC'], 'son|KOR':['Hamburger SV'], 'ibrahimovic|SWE':['Malmö FF'], 'bale|WAL':['Southampton'], 'ramsey|WAL':['Cardiff City'], 'odegaard|NOR':['Strømsgodset IF','Strømsgodset'], 'eriksen|DEN':['Ajax'], 'hojlund|DEN':['FC København'], 'vlahovic|SRB':['Partizan'], 'mitrovic|SRB':['Partizan'], 'oblak|SVN':['Olimpija Ljubljana'], 'kvaratskhelia|GEO':['Dinamo Tbilisi'], 'salah|EGY':['Al Ahly'], 'alaba|AUT':['FC Bayern München'], 'xhaka|SUI':['FC Basel'], 'shaqiri|SUI':['FC Basel'], 'sommer|SUI':['FC Basel'], 'rakitic|CRO':['FC Basel'], 'dzeko|BIH':['FK Željezničar'], 'bruno fernandes|POR':['Boavista'], 'bernardo silva|POR':['SL Benfica'], 'joao felix|POR':['SL Benfica'], 'ruben dias|POR':['SL Benfica'], 'joao cancelo|POR':['SL Benfica'], 'leao|POR':['Sporting CP'], 'rafael leao|POR':['Sporting CP'], 'vitinha|POR':['FC Porto'], 'nuno mendes|POR':['Sporting CP'], 'quaresma|POR':['Sporting CP'], 'nani|POR':['Sporting CP'], 'moutinho|POR':['Sporting CP'], 'pepe|POR':['CS Marítimo'], 'diogo jota|POR':['Paços de Ferreira'], 'goncalo ramos|POR':['SL Benfica']
};
function rfNorm(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ø/g,'o').replace(/æ/g,'ae').replace(/ß/g,'ss').replace(/ł/g,'l').replace(/đ/g,'d').replace(/\(.*?\)/g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim(); }
/* Spelers van één tijdperk uit de data */
function rfParse(E){ var out=[]; (E.db||[]).forEach(function(L){ var cc=L.cty||L.id; (L.c||[]).forEach(function(c){ (c[6]||'').split(',').forEach(function(s){ var f=s.split('/'); if(f.length<4) return; var age=+f[2];
    out.push({n:f[0], k:rfNorm(f[0]), nat:f[4]||cc, age:age, by:E.year-age, ovr:+f[3], dc:f[1], cl:c[0], cty:cc, tier:L.tier||1}); }); }); }); return out; }
function rfWords(k){ return k.split(' ').filter(function(w){ return w.length>1; }); }
function rfFirstOk(A, B){ if(A.length<2 || B.length<2) return true; var x=A[0], y=B[0]; if(x===y) return true; if(x.length===1 || y.length===1) return x[0]===y[0]; return false; }
function rfPartial(a, b){ if(a===b) return true; var A=a.split(' '), B=b.split(' '); if(!A.length || !B.length) return false; if(A[A.length-1]===B[B.length-1]) return rfFirstOk(A, B);
  A=rfWords(a); B=rfWords(b); if(!A.length || !B.length) return false; var S=A.length<=B.length?A:B, Lg=A.length<=B.length?B:A; return S.every(function(w){ return Lg.indexOf(w)>=0; }); }
/* Koppel spelers over de tijdperken heen. eras = [{id, year, db}] in volgorde. Geeft {ids, fuzzy, doubts} */
function rfBuild(eras){ var ids=[], byNat={}, fuzzy=[], doubts=[];
  eras.forEach(function(E, ei){ var P=rfParse(E), used={}, rest=[];
    function cands(p){ return (byNat[p.nat]||[]).filter(function(id){ return id.last<ei && !used[id.i] && Math.abs(id.by-p.by)<=1; }); }
    function link(id, p){ used[id.i]=1; id.last=ei; id.apps.push({e:ei, p:p}); id.names[p.k]=1; if(p.ovr>id.peak) id.peak=p.ovr; }
    function make(p){ var id={i:ids.length, nat:p.nat, by:p.by, names:{}, apps:[], peak:0, last:-1}; ids.push(id); (byNat[p.nat]=byNat[p.nat]||[]).push(id); link(id, p); }
    P.forEach(function(p){ var ex=cands(p).filter(function(id){ return id.names[p.k]; }); if(ex.length){ ex.sort(function(a,b){ return Math.abs(a.by-p.by)-Math.abs(b.by-p.by); }); link(ex[0], p); } else rest.push(p); });
    var rest2=[]; rest.forEach(function(p){ var a=RF_ALIAS[p.k+'|'+p.nat]; var m=a?cands(p).filter(function(id){ return id.names[a]; }):[]; if(m.length) link(m[0], p); else rest2.push(p); });
    /* gedeeltelijke naam (bv. 'Ronaldo' en 'Cristiano Ronaldo'): alleen als er precies één kandidaat is en niemand anders in dit tijdperk dezelfde kandidaat wil */
    var want={}; rest2.forEach(function(p){ p._m=cands(p).filter(function(id){ return Object.keys(id.names).some(function(k){ return rfPartial(k, p.k) && !RF_NOLINK[k+'|'+id.nat+'|'+p.k+'|'+p.nat]; }); }); if(p._m.length===1) want[p._m[0].i]=(want[p._m[0].i]||0)+1; });
    rest2.forEach(function(p){ var m=p._m; delete p._m;
      if(m.length===1 && want[m[0].i]===1 && !used[m[0].i]){ fuzzy.push(Object.keys(m[0].names)[0]+' / '+p.n+' ('+p.nat+', '+p.by+', '+E.id+')'); link(m[0], p); }
      else { if(m.length) doubts.push(p.n+' ('+p.nat+', '+p.by+', '+E.id+') ~ '+m.map(function(id){ return Object.keys(id.names).join('/'); }).join(' | ')); make(p); } }); });
  return {ids:ids, fuzzy:fuzzy, doubts:doubts}; }

/* ================= in het spel ================= */
var RFC=null, RFF={};
function rfData(){ if(RFC) return RFC; var eras=RF_SRC.map(function(id){ return ERAS.filter(function(e){ return e.id===id; })[0]; }).filter(Boolean); RFC=rfBuild(eras); RFC.eras=eras; return RFC; }
function rfOn(){ return !!(S && S.rf && RF_ERAS.indexOf(S.era)>=0); }
/* toekomstige spelers voor het starttijdperk: niet in de startdata, pas later in de data, bij de start hooguit 21 */
function rfFuture(){ var si=RF_SRC.indexOf(S.era); if(RFF[S.era]) return RFF[S.era]; var D=rfData(), Y=D.eras[si].year;
  return (RFF[S.era]=D.ids.filter(function(id){ return id.apps[0].e>si && Y-id.by<=21; })); }
var RF_GEN={fc:1,cf:1,sc:1,ac:1,as:1,afc:1,cd:1,ud:1,sd:1,rcd:1,rc:1,osc:1,losc:1,sl:1,cp:1,fk:1,sk:1,'if':1,bk:1,kv:1,krc:1,rsc:1,kaa:1,ksc:1,sv:1,vfl:1,vfb:1,tsv:1,ssc:1,us:1,club:1,de:1,cs:1,gnk:1,hnk:1,nk:1,ogc:1,aj:1,ca:1,se:1,ec:1};
function rfClubKey(n){ return rfNorm(n).split(' ').filter(function(w){ return !RF_GEN[w]; }).join(' '); }
var RFCL=null, RF_BTEAM=/( B$| II$|^Jong |Castilla|Amateure|Futures$|NXT$| U2[13]$| B\b)/;
function rfClubMap(){ if(RFCL && RFCL.s===S.slot+S.season) return RFCL; var ex={}, ky={}; clubIds().forEach(function(id){ var n=CL[id].n; if(RF_BTEAM.test(n)) return; ex[n]=ex[n]||id; var k=rfClubKey(n); if(k) ky[k]=ky[k]||id; }); return (RFCL={s:S.slot+S.season, ex:ex, ky:ky}); }
function rfClubByName(n){ if(!n) return null; var M=rfClubMap(); return M.ex[n] || M.ky[rfClubKey(n)] || null; }
var RF_NEAR={URU:'ESP',CHI:'ESP',PAR:'ESP',COL:'ESP',ECU:'ESP',PER:'ESP',VEN:'ESP',BOL:'ESP',CRC:'ESP',HON:'ESP',PAN:'ESP',
  CIV:'FRA',SEN:'FRA',CMR:'FRA',MLI:'FRA',GUI:'FRA',BFA:'FRA',TOG:'FRA',BEN:'FRA',GAB:'FRA',COD:'BEL',CGO:'FRA',ALG:'FRA',TUN:'FRA',GNB:'POR',CPV:'POR',ANG:'POR',MOZ:'POR',
  NGA:'ENG',GHA:'ENG',ZIM:'ENG',ZAM:'ENG',KEN:'ENG',JAM:'ENG',TRI:'ENG',AUS:'ENG',NZL:'ENG',CAN:'USA',
  JPN:'GER',KOR:'GER',CHN:'GER',IRN:'GER',UZB:'RUS',KSA:'EGY',QAT:'EGY',UAE:'EGY',IRQ:'EGY',SYR:'EGY',JOR:'EGY',ISR:'ISR'};
/* club in een land, op een niveau dat bij de piekscore past */
function rfClubIn(cty, peak, R){ var lg=Object.keys(S.lg).filter(function(k){ return S.lg[k].cty===cty; }); if(!lg.length) return null;
  var want=peak>=80?1:(peak>=72?2:3), best=null;
  for(var t=want; t>=1 && !best; t--){ var L=lg.filter(function(k){ return S.lg[k].tier===t; }); if(L.length) best=L; } if(!best) best=lg;
  var ids=[]; best.forEach(function(k){ ids=ids.concat(S.lg[k].clubs); }); ids=ids.filter(function(id){ return CL[id] && !RF_BTEAM.test(CL[id].n); }); if(!ids.length) return null;
  if(peak>=85){ ids.sort(function(a,b){ return CL[b].rep-CL[a].rep; }); ids=ids.slice(0, Math.max(1, Math.ceil(ids.length/2))); }
  return ids[Math.floor(R()*ids.length)]; }
function rfYouthClub(id, R){ var names=Object.keys(id.names);
  for(var i=0;i<names.length;i++){ var Y=RF_YOUTH[names[i]+'|'+id.nat]; if(Y) for(var j=0;j<Y.length;j++){ var c=rfClubByName(Y[j]); if(c) return c; } }
  var f=id.apps[0].p; if(f.age<=21){ var c1=rfClubByName(f.cl); if(c1) return c1; }
  return rfClubIn(id.nat, id.peak, R) || rfClubIn(RF_NEAR[id.nat]||'ENG', id.peak, R) || rfClubIn('ENG', id.peak, R); }
function rfName(id){ var best=id.apps[0].p.n; id.apps.forEach(function(a){ if(a.p.n.split(' ').length>=best.split(' ').length && a.p.n.indexOf('.')<0) best=a.p.n; }); return best; }
function rfKey(id){ return Object.keys(id.names)[0]+'|'+id.nat+'|'+id.by; }
/* één toekomstige speler aanmaken in het huidige seizoen */
function rfMake(id, news){ var R=seedRng((S.sseed||'')+'|rf|'+rfKey(id)), a=S.season-id.by, f=id.apps[0].p, cid=rfYouthClub(id, R); if(!cid || !CL[cid]) return null;
  var ovr=clamp(Math.round(f.ovr-3*Math.max(0, f.age-a)), 45, f.ovr), pot=clamp(id.peak-3+Math.floor(R()*5), ovr, 99), g=PMAP[f.dc]||'MF', det=(f.dc && f.dc.length===2 && PMAP[f.dc]===g)?f.dc:detPos(g);
  var C=CL[cid], nr=1, used={}; C.pl.forEach(function(k){ if(PL[k]) used[PL[k].nr]=1; }); while(used[nr]) nr++;
  var p={id:'p'+(S.nextId++), n:rfName(id), nat:id.nat, age:a, pos:g, det:det, ovr:ovr, pot:pot, club:cid, nr:nr, fit:100, form:0, mor:70, goals:0, apps:0, inj:0, ct:rnd(2,4), rf:1};
  p.val=valueOf(p); p.wage=wageOf(p); p.ovrS=p.ovr; PL[p.id]=p; C.pl.push(p.id); C.lineup=null;
  if(cid!==S.club && C.pl.length>30){ var rel=C.pl.filter(function(k){ var q=PL[k]; return q && !q.rf && !q.loanFrom; }).sort(function(x,y){ return (PL[x].ovr-PL[x].age)-(PL[y].ovr-PL[y].age); })[0]; if(rel){ C.pl=C.pl.filter(function(k){ return k!==rel; }); PL[rel].club=null; } }
  if(news && id.peak>=85) S.inbox.unshift({t:'Jong talent: '+p.n+' ('+a+')', d:p.n+' ('+a+') zit in de jeugd van '+(cid===S.club?'je eigen club':C.n)+'.', w:S.week});
  return p; }
/* bij de start: echte groeicurve voor spelers die al in het spel zitten, en wie 16 tot 21 is maar nog niet in de data zit */
function rfStart(){ var si=RF_SRC.indexOf(S.era), D=rfData(), map={};
  Object.keys(PL).forEach(function(k){ var p=PL[k]; if(p.gs || p.nto) return; var key=p.n+'|'+p.nat+'|'+p.age; (map[key]=map[key]||[]).push(p); });
  D.ids.forEach(function(id){ var here=id.apps.filter(function(a){ return a.e===si; })[0]; if(!here) return; var later=id.apps.filter(function(a){ return a.e>si; }); if(!later.length) return;
    var pk=Math.max.apply(null, later.map(function(a){ return a.p.ovr; })), L=map[here.p.n+'|'+here.p.nat+'|'+here.p.age]; if(!L || !L.length) return; var p=L.shift(); if(pk<=p.ovr) return;
    var R=seedRng((S.sseed||'')+'|rfx|'+rfKey(id)); p.pot=clamp(pk-3+Math.floor(R()*5), p.ovr, 99); p.rf=1; });
  var Y=S.season; rfFuture().forEach(function(id){ var a=Y-id.by; if(a>=16 && a<=21) rfMake(id, false); }); S.rfY=Y; }
/* elke zomer: wie dit jaar 16 wordt */
function rfSeason(){ if(!rfOn()) return; var Y=S.season; if(S.rfY===undefined) S.rfY=Y-1; var n=0;
  for(var y=S.rfY+1; y<=Y; y++){ rfFuture().forEach(function(id){ if(y-id.by===16){ if(rfMake(id, true)) n++; } }); } S.rfY=Y; return n; }
/* gestopte spelers verdwijnen uit het spel, zodat de opslag niet blijft groeien */
function rfRetire(){ var gone={}, n=0; Object.keys(PL).forEach(function(k){ var p=PL[k]; if(p.nto || p.pre || p.club===S.club || p.loanFrom===S.club) return; if(!p.club && p.age>=33){ gone[k]=1; n++; } });
  clubIds().forEach(function(id){ var C=CL[id]; if(id===S.club || !C.pl) return; var old=C.pl.filter(function(k){ var p=PL[k]; return p && p.age>=38 && !p.loanFrom && !p.pre; }).sort(function(x,y){ return PL[y].age-PL[x].age; }), room=C.pl.length-18; old.slice(0, Math.max(0, room)).forEach(function(k){ gone[k]=1; n++; }); }); if(!n) return 0;
  Object.keys(CL).forEach(function(id){ var C=CL[id]; if(!C.pl) return; var had=false; C.pl=C.pl.filter(function(k){ if(gone[k]){ had=true; return false; } return true; }); if(had || (C.lineup && C.lineup.some(function(k){ return gone[k]; }))) C.lineup=null; });
  S.offers=(S.offers||[]).filter(function(o){ return !gone[o.pid]; }); S.interest=(S.interest||[]).filter(function(x){ return !gone[x.pid]; });
  ['scouted','listed','train','renew','pearls'].forEach(function(f){ if(S[f]) Object.keys(gone).forEach(function(k){ delete S[f][k]; }); });
  (S.scouts||[]).forEach(function(sc){ if(sc.task && sc.task.pid && gone[sc.task.pid]) sc.task=null; });
  Object.keys(gone).forEach(function(k){ delete PL[k]; }); return n; }
/* AI-clubs: toekomstige sterren groeien met speelminuten richting hun potentieel (bij jou beslist je training) */
seasonAge=(function(old){ return function(p){ var ap=p.apps||0, o0=p.ovr; old(p);
  if(p.rf && p.club && p.club!==S.club && p.ovr<p.pot && p.age<=26){ var need=(p.pot-p.ovr)/Math.max(1, 27-p.age), f=ap>=15?1:(ap>=5?0.7:(p.age<=19?0.5:0.25)), add=Math.round(need*f+Math.random()-0.5)-(p.ovr-o0); if(add>0) p.ovr=Math.min(p.pot, p.ovr+add); } }; })(seasonAge);
newGame=(function(old){ return function(clubId, eraId){ old(clubId, eraId); S.rf=RF_ERAS.indexOf(S.era)>=0 ? !!NEW_RF : false; if(S.rf){ rfStart(); Object.keys(PL).forEach(function(k){ if(PL[k].ovrS===undefined) PL[k].ovrS=PL[k].ovr; }); save(); } }; })(newGame);
/* computerclubs verlengen het contract van hun basisspelers (vroeger liet een club soms zijn beste speler gratis gaan) */
function aiKeepCore(){ clubIds().forEach(function(id){ if(id===S.club) return; var C=CL[id]; if(!C || !C.pl || C.pl.length<11) return; var lu=C.pl.filter(function(k){ return PL[k]; }).sort(function(x,y){ return PL[y].ovr-PL[x].ovr; }).slice(0,11); lu.forEach(function(k){ var p=PL[k]; if(p && p.club===id && p.ct<=1 && p.age<34 && !p.pre) p.ct+=rnd(2,3); }); }); }
endSeason=(function(old){ return function(){ try{ if(!noClub()) aiKeepCore(); }catch(e){} old(); try{ rfRetire(); rfSeason(); }catch(e){} }; })(endSeason);
migrate=(function(old){ return function(){ old(); if(S.rf===undefined) S.rf=false; }; })(migrate);
/* schakelaar bij de start van een carrière in 1997/98, 2005/06 en 2014/15 */
pickLeague=(function(old){ return function(){ old(); var box=$('stBody'); if(!box || RF_ERAS.indexOf(START_ERA)<0) return; var w=el('div','surpset'); w.appendChild(el('p','','Echte toekomstige spelers:'));
  w.appendChild(iTabs([['on','Aan'],['off','Uit']], NEW_RF?'on':'off', function(k){ NEW_RF=k==='on'; pickLeague(); }, 1));
  w.appendChild(el('p','muted', NEW_RF?'Spelers uit latere seizoenen (zoals Messi, Mbappé of Haaland) duiken op het juiste moment op als 16-jarige bij hun echte jeugdclub.':'Alleen verzonnen jeugd, zoals vroeger.')); var ss=box.querySelector('.surpset'); box.insertBefore(w, ss?ss.nextSibling:(box.children[1]||null)); }; })(pickLeague);
/* sneller: vrije spelers één keer sorteren in plaats van per club opnieuw te filteren (zelfde keuze: de beste vrije speler die past) */
aiSignFree=function(){ var free=Object.keys(PL).filter(function(k){ var p=PL[k]; return !p.club && !p.pre && !p.nto; }); if(!free.length) return; free.sort(function(a,b){ return PL[b].ovr-PL[a].ovr; });
  clubIds().forEach(function(id){ var C=CL[id]; if(id===S.club || C.pl.length>=20 || Math.random()>0.3) return; var f=null;
    for(var i=0;i<free.length;i++){ var p=PL[free[i]]; if(p.club) continue; if(p.ovr>C.rep+2) continue; if(p.ovr>=C.rep-14) f=free[i]; break; }
    if(f){ var q=PL[f]; q.club=id; q.ct=rnd(1,3); C.pl.push(f); C.lineup=null; } }); };
