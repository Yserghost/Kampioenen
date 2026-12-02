/* ================= WEDSTRIJDBELEVING: statistieken, ratings, man van de match, live verslag ================= */
var MYSIM=null, CAPT=null, LIVE=null;
function avgR(p){ return p && p.rn ? p.rs/p.rn/10 : null; }
function rFmt(v){ return v===null||v===undefined ? '–' : v.toFixed(1).replace('.',','); }
function rCls(v){ return v===null||v===undefined ? '' : (v>=7.5?'rg':(v>=6.5?'ry':'rr')); }
function rBadge(v){ return '<b class="rb '+rCls(v)+'">'+rFmt(v)+'</b>'; }
function lastName(n){ return String(n).split(' ').slice(-1)[0]; }
function pickW(ids, wf){ var w=ids.map(wf), t=w.reduce(function(a,b){ return a+b; },0); if(t<=0) return null; var r=Math.random()*t, j=0; while(j<ids.length-1 && r>w[j]){ r-=w[j]; j++; } return ids[j]; }
function enrichMatch(h,a,r){ var sh=teamStr(h)+2.5, sa=teamStr(a), d=sh-sa, sc=r.sc, ids=[h,a];
  var ph=clamp(Math.round(50+d*1.5+tacPosShift(h,a)+rnd(-7,7)),25,75), st={pos:[ph,100-ph], sh:[0,0], on:[0,0], big:[0,0], card:[0,0]};
  [0,1].forEach(function(i){ var g=sc[i], dd=i?-d:d; st.sh[i]=g*2+4+Math.max(0,Math.round(dd*0.35))+rnd(0,6); st.on[i]=Math.min(st.sh[i], g+rnd(1,3)+(dd>3?1:0)); st.big[i]=Math.max(Math.ceil(g*0.6), Math.min(st.on[i], Math.round(g*0.7)+rnd(0,2))); st.card[i]=rnd(0,3); });
  var lu=ids.map(function(id){ return lineupOf(id); }), F=ids.map(function(id){ return FORM[CL[id].form||'4-4-2']; });
  [r.gH, r.gA].forEach(function(gl,i){ (gl||[]).forEach(function(g){ if(Math.random()<0.78){ var c=lu[i].filter(function(k,j){ return k!==g.pid && F[i][j] && F[i][j][0]!=='GK'; }), as=pickW(c, function(k){ var j=lu[i].indexOf(k), ps=F[i][j]?F[i][j][0]:'MF'; return ps==='MF'?3:(ps==='FW'?2:1); }); if(as && PL[as]){ g.as=PL[as].n; g.asid=as; } } }); });
  var rt={}, best=null, bv=-1;
  [0,1].forEach(function(i){ var gf=sc[i], ga=sc[1-i], res=gf>ga?0.6:(gf<ga?-0.5:0), gl=i?r.gA:r.gH, avg=lu[i].reduce(function(s,k){ return s+(PL[k]?PL[k].ovr:70); },0)/11;
    lu[i].forEach(function(k,j){ var p=PL[k]; if(!p || rt[k]!==undefined) return; var ps=F[i][j]?F[i][j][0]:p.pos, v=6.2+res+(p.ovr-avg)*0.04+(Math.random()-0.5)*1.2;
      (gl||[]).forEach(function(g){ if(g.pid===k) v+=1.0; if(g.asid===k) v+=0.55; });
      if(ps==='GK') v+= ga===0?1.0:-ga*0.35; else if(ps==='DF') v+= ga===0?0.6:-ga*0.2; else if(ps==='FW' && gf===0) v-=0.3;
      v=Math.round(clamp(v,3,10)*10)/10; rt[k]=v; p.rs=(p.rs||0)+Math.round(v*10); p.rn=(p.rn||0)+1; var bias=v+(res>0?0.05:0); if(bias>bv){ bv=bias; best=k; } }); });
  r.st=st; r.rt=rt; r.motm=best; }
simMatch=(function(old){ return function(h,a){ var r=old(h,a); try{ enrichMatch(h,a,r); }catch(e){} if(S && (h===S.club||a===S.club)){ MYSIM={h:h, a:a, r:r}; if(CAPT) CAPT.push(MYSIM); } return r; }; })(simMatch);
endSeason=(function(old){ return function(){ old(); Object.keys(PL).forEach(function(k){ var p=PL[k]; if(p.rn){ p.lrs=Math.round(p.rs/p.rn); } delete p.rs; delete p.rn; }); }; })(endSeason);
/* ---- resultaat van eigen wedstrijden aanvullen ---- */
simOne=(function(old){ return function(){ MYSIM=null; var res=old(); if(res && res.fx && !res.fx.intl && !res.bg && MYSIM && MYSIM.h===res.fx.h && MYSIM.a===res.fx.a){ res.st=MYSIM.r.st; res.rt=MYSIM.r.rt; res.motm=MYSIM.r.motm; res.gH=MYSIM.r.gH; res.gA=MYSIM.r.gA; } if(res && res.fx && res.fx.h && !res.fx.intl && !noClub()) afterMyMatch(res); return res; }; })(simOne);
function afterMyMatch(res){ if(typeof clubHistMatch==='function') clubHistMatch(res); }
/* ---- statistiekbalken en uitslagscherm ---- */
function statBars(st, f){ var rows=[['Balbezit',st.pos,'%'],['Schoten',st.sh,''],['Op doel',st.on,''],['Grote kansen',st.big,'']], h='<div class="sbars">';
  rows.forEach(function(r){ var a=r[1][0], b=r[1][1], t=Math.max(1,a+b), pa=Math.round(a/t*100); h+='<div class="sb"><span class="sv">'+a+r[2]+'</span><span class="sl">'+r[0]+'</span><span class="sv">'+b+r[2]+'</span><div class="bar"><i style="width:'+pa+'%;background:'+CL[f.h].c1+'"></i><i style="width:'+(100-pa)+'%;background:'+(lum(CL[f.a].c1)>0.85?'#9aa0c8':CL[f.a].c1)+'"></i></div></div>'; });
  return h+'</div>'; }
function goalLines(res){ var f=res.fx, out=[]; (res.gH||[]).forEach(function(x){ out.push([x.m, '<b>'+x.m+"'</b> ⚽ "+x.n+(x.as?' <small>(assist '+lastName(x.as)+')</small>':'')+' <small>'+CL[f.h].s+'</small>']); }); (res.gA||[]).forEach(function(x){ out.push([x.m, '<b>'+x.m+"'</b> ⚽ "+x.n+(x.as?' <small>(assist '+lastName(x.as)+')</small>':'')+' <small>'+CL[f.a].s+'</small>']); }); return out.sort(function(a,b){ return a[0]-b[0]; }).map(function(x){ return x[1]; }); }
showRes=function(res, pos0, s0){ var f=res.fx, w=el('div','resbox'); w.style.display='contents';
  w.appendChild(el('p','rcomp',(f.comp?f.comp+', '+f.rname:lgName(CL[S.club].lg)))); var vs=el('div','vs'); [f.h,f.a].forEach(function(id,i){ var t=el('div','t'); t.innerHTML='<span class="crestc" style="width:64px;height:64px">'+crest(CL[id],42)+'</span>'+CL[id].n; vs.appendChild(t); if(i===0) vs.appendChild(el('span','res',res.sc[0]+' - '+res.sc[1])); }); w.appendChild(vs);
  var gl=goalLines(res); if(gl.length){ var g=el('div','glist'); g.innerHTML=gl.join('<br>'); w.appendChild(g); }
  if(res.st) { var sb=el('div',''); sb.style.width='100%'; sb.innerHTML=statBars(res.st, f); w.appendChild(sb); }
  if(res.motm && PL[res.motm]){ var m=PL[res.motm], mm=el('div','motm'); mm.innerHTML='⭐ Man van de match: <b>'+m.n+'</b> ('+(CL[m.club]?CL[m.club].s:'')+') '+rBadge(res.rt[res.motm]); w.appendChild(mm); }
  if(res.rt){ var mine=lineupOf(S.club).filter(function(k){ return res.rt[k]!==undefined; }).sort(function(a,b){ return res.rt[b]-res.rt[a]; }); if(mine.length){ var rl=el('div','rlist'); rl.innerHTML='<b class="rh">Ratings van je spelers</b>'+mine.map(function(k){ return '<span>'+rBadge(res.rt[k])+' '+lastName(PL[k].n)+'</span>'; }).join(''); w.appendChild(rl); } }
  if(S.season===s0 && !f.comp){ var p1=posOf(S.club); w.appendChild(el('p','', 'Je staat nu '+p1+'e'+(p1<pos0?' (▲'+(pos0-p1)+')':(p1>pos0?' (▼'+(p1-pos0)+')':''))+'.')); }
  growthAlertBlock(w); var b=el('button','btnb','DOORGAAN ▶'); b.type='button'; b.addEventListener('click', function(){ closeBox(); render(); }); var b2=el('button','btnb grey','Snel doorspelen'); b2.type='button'; b2.addEventListener('click', function(){ closeBox(); openFF(); }); var row=el('div',''); row.style.cssText='display:flex;gap:10px;flex-wrap:wrap;justify-content:center'; row.appendChild(b); row.appendChild(b2); w.appendChild(row); openBox(w); };
/* ---- derby's, toppers en finales ---- */
var DERBIES=[['Club Brugge','Cercle Brugge'],['Antwerp','Beerschot'],['Anderlecht','Standard'],['Club Brugge','Anderlecht'],['Gent','Club Brugge'],['Anderlecht','Union'],['Standard','Genk'],
 ['Ajax','Feyenoord'],['PSV','Ajax'],['PSV','Feyenoord'],['Feyenoord','Sparta'],['Twente','Heracles'],['Groningen','Heerenveen'],['NAC','Willem II'],['Ajax','Utrecht'],
 ['Liverpool','Everton'],['Arsenal','Tottenham'],['Manchester United','Manchester City'],['Manchester United','Liverpool'],['Chelsea','Arsenal'],['Chelsea','Tottenham'],['Newcastle','Sunderland'],['Aston Villa','Birmingham'],['West Ham','Millwall'],['Sheffield United','Sheffield Wednesday'],['Nottingham Forest','Derby County'],['Southampton','Portsmouth'],['Leeds','Manchester United'],['Ipswich','Norwich'],['West Bromwich','Wolverhampton'],['Bristol City','Bristol Rovers'],
 ['Real Madrid','Barcelona'],['Atlético','Real Madrid'],['Sevilla','Betis'],['Athletic','Real Sociedad'],['Valencia','Levante'],['Barcelona','Espanyol'],['Celta','Deportivo'],['Atlético','Barcelona'],['Valencia','Villarreal'],['Real Madrid','Rayo'],
 ['Dortmund','Schalke'],['Bayern','Dortmund'],['Hamburger SV','Werder Bremen'],['Köln','Mönchengladbach'],['Hamburger SV','St. Pauli'],['Bayern','1860'],['Stuttgart','Karlsruhe'],['Köln','Leverkusen'],['Hertha','Union Berlin'],['Nürnberg','Fürth'],
 ['Milan','Inter'],['Roma','Lazio'],['Juventus','Torino'],['Juventus','Inter'],['Genoa','Sampdoria'],['Napoli','Roma'],['Juventus','Milan'],['Fiorentina','Juventus'],
 ['Paris Saint-Germain','Marseille'],['Lyon','Saint-Étienne'],['Lille','Lens'],['Nice','Monaco'],['Rennes','Nantes'],['Marseille','Lyon'],['Bordeaux','Nantes'],
 ['Benfica','Sporting'],['Benfica','Porto'],['Porto','Sporting'],['Porto','Boavista'],['Braga','Vitória'],
 ['Celtic','Rangers'],['Heart','Hibernian'],['Dundee United','Dundee FC'],['Aberdeen','Rangers'],
 ['Galatasaray','Fenerbahçe'],['Fenerbahçe','Beşiktaş'],['Galatasaray','Beşiktaş'],['Trabzonspor','Fenerbahçe'],
 ['Olympiacos','Panathinaikos'],['AEK','Panathinaikos'],['Olympiacos','AEK'],['PAOK','Aris'],['PAOK','Olympiacos'],
 ['Rapid','Austria Wien'],['Sturm Graz','Grazer AK'],['Salzburg','Rapid'],
 ['Basel','Zürich'],['Grasshopper','FC Zürich'],['Basel','Young Boys'],['Servette','Lausanne'],
 ['København','Brøndby'],['AGF','Aalborg'],['Midtjylland','København'],
 ['AIK','Djurgården'],['Djurgården','Hammarby'],['AIK','Hammarby'],['IFK Göteborg','Malmö'],['Malmö','Helsingborg'],
 ['Rosenborg','Molde'],['Brann','Viking'],['Vålerenga','Lillestrøm'],['Bodø','Tromsø'],
 ['Legia','Lech'],['Wisła Kraków','Cracovia'],['Legia','Polonia'],['Widzew','ŁKS'],['Górnik','Ruch'],
 ['Slavia','Sparta'],['Plzeň','Slavia'],['Baník','Sigma'],
 ['Dinamo Zagreb','Hajduk'],['Hajduk','Rijeka'],
 ['Crvena zvezda','Partizan'],['Vojvodina','Partizan'],
 ['Dynamo Kyiv','Sjachtar'],['Dnipro','Dynamo Kyiv'],['Karpaty','Dynamo'],
 ['Flamengo','Fluminense'],['Flamengo','Vasco'],['Corinthians','Palmeiras'],['São Paulo','Corinthians'],['Grêmio','Internacional'],['Cruzeiro','Atlético Mineiro'],['Palmeiras','São Paulo'],['Santos','Corinthians'],['Botafogo','Flamengo'],['Bahia','Vitória'],
 ['Boca','River'],['Racing','Independiente'],['Rosario Central',"Newell's"],['San Lorenzo','Huracán'],['Estudiantes','Gimnasia'],['Boca','San Lorenzo'],
 ['LA Galaxy','LAFC'],['Galaxy','Chivas USA'],['Seattle','Portland'],['New York City','New York Red Bulls'],['Galaxy','San Jose'],['Columbus','Cincinnati'],['Inter Miami','Orlando'],
 ['América','Guadalajara'],['UNAM','América'],['Monterrey','Tigres'],['Guadalajara','Atlas'],['Cruz Azul','América'],
 ['Al Ahly','Zamalek'],['Al Masry','Ismaily'],['Al Ittihad','Smouha'],
 ['Raja','Wydad'],['FAR Rabat','FUS Rabat'],
 ['Kaizer Chiefs','Orlando Pirates'],['Mamelodi Sundowns','Kaizer Chiefs'],['Mamelodi Sundowns','Orlando Pirates']];
function isDerby(h,a){ var H=CL[h], A=CL[a]; if(!H || !A || H.nt || A.nt || ctyOf(H.lg)!==ctyOf(A.lg)) return false; var hn=H.n, an=A.n; return DERBIES.some(function(d){ return (hn.indexOf(d[0])>=0 && an.indexOf(d[1])>=0 && an.indexOf(d[0])<0) || (hn.indexOf(d[1])>=0 && an.indexOf(d[0])>=0 && an.indexOf(d[1])<0); }); }
function isTopper(h,a){ var H=CL[h], A=CL[a]; if(!H || !A || H.nt || H.lg!==A.lg) return false; var L=S.lg[H.lg]; if(!L) return false; if(L.round>=4){ var top=sorted(L).slice(0,5); if(top.indexOf(h)>=0 && top.indexOf(a)>=0) return true; } var strong=L.clubs.slice().sort(function(x,y){ return CL[y].rep-CL[x].rep; }).slice(0,3); return strong.indexOf(h)>=0 && strong.indexOf(a)>=0; }
function bigKind(fx){ if(!fx || fx.intl || fx.bg || !fx.h) return null; if(fx.comp && /^Finale$/.test(fx.rname||'')) return 'Finale'; if(isDerby(fx.h,fx.a)) return fx.comp?'Derby':'Derby'; if(!fx.comp && isTopper(fx.h,fx.a)) return 'Topper'; return null; }
/* ---- live verslag ---- */
function liveEvents(res){ var f=res.fx, st=res.st||{sh:[8,8],on:[3,3],big:[1,1],card:[1,1]}, ids=[f.h,f.a], ev=[], used={};
  function mn(){ var m; for(var t=0;t<20;t++){ m=rnd(2,89); if(!used[m]) break; } used[m]=1; return m; }
  function pl(i, posW){ var lu=lineupOf(ids[i]), Fm=FORM[CL[ids[i]].form||'4-4-2'], k=pickW(lu, function(x){ var j=lu.indexOf(x), ps=Fm[j]?Fm[j][0]:'MF'; return posW[ps]||0; }); return k&&PL[k]?lastName(PL[k].n):'een speler'; }
  function keeper(i){ var lu=lineupOf(ids[i]), Fm=FORM[CL[ids[i]].form||'4-4-2'], j=Fm.findIndex(function(s){ return s[0]==='GK'; }); return lu[j]&&PL[lu[j]]?lastName(PL[lu[j]].n):'de doelman'; }
  var ATT={FW:5,MF:3,DF:1}, ANY={FW:2,MF:3,DF:3};
  [0,1].forEach(function(i){ var gl=i?res.gA:res.gH, club=CL[ids[i]].n, opp=1-i;
    (gl||[]).forEach(function(g){ used[g.m]=1; ev.push({m:g.m, side:i, goal:true, t:pick(['GOAL! '+g.n+' scoort voor '+club+'!','GOAL! '+g.n+' werkt de bal binnen!','GOAL! Wat een afwerking van '+g.n+'!'])+(g.as?' Assist: '+lastName(g.as)+'.':'')}); });
    var miss=Math.max(0,(st.big[i]||0)-(gl||[]).length); for(var b=0;b<miss;b++){ var p=pl(i,ATT); ev.push({m:mn(), side:i, t:pick(['Grote kans voor '+club+'! '+p+' mikt net naast.','Wat een kans! '+p+' staat oog in oog met '+keeper(opp)+', maar die redt.','De paal! '+p+' heeft pech.'])}); }
    var saves=Math.max(0,Math.min(4,(st.on[i]||0)-(gl||[]).length-miss)); for(var s=0;s<saves;s++) ev.push({m:mn(), side:i, t:pick([keeper(opp)+' houdt een schot van '+pl(i,ATT)+' tegen.','Mooie redding van '+keeper(opp)+'!','Schot van '+pl(i,ATT)+', '+keeper(opp)+' duikt goed.'])});
    var off=Math.max(0,Math.min(3,(st.sh[i]||0)-(st.on[i]||0)-1)); for(var o=0;o<off;o++) ev.push({m:mn(), side:i, t:pick(['Afstandsschot van '+pl(i,ANY)+' gaat over.','Kopbal van '+pl(i,ANY)+' naast.','Vrije trap van '+pl(i,ANY)+' in de muur.'])});
    for(var c=0;c<(st.card[i]||0);c++) ev.push({m:mn(), side:i, card:'y', t:'Gele kaart voor '+pl(i,ANY)+' ('+club+').'}); });
  var dom=(st.pos&&st.pos[0]>=st.pos[1])?0:1, fl=['Hoekschop voor {c}, maar de bal wordt weggewerkt.','{c} houdt de bal lang in de ploeg.','Het publiek zingt luid voor {c}.','Vrije trap voor {c} op de middellijn.','{c} zet hoog druk.','Even een blessurebehandeling, het spel ligt stil.','Een snelle tegenaanval van {c} strandt op de laatste lijn.','{c} wisselt het spel van flank.','Hoekschop voor {c}. Kopbal net te hoog.','De trainer van {c} geeft aanwijzingen langs de lijn.'];
  for(var q=0;q<9;q++){ var sd=Math.random()<0.65?dom:1-dom; ev.push({m:mn(), side:sd, t:pick(fl).replace('{c}', CL[ids[sd]].n)}); }
  ev.push({m:0, t:'De scheidsrechter fluit. De wedstrijd is begonnen!'}); ev.push({m:45, t:'Rust.', ht:true}); ev.push({m:90, t:'Einde van de wedstrijd!', end:true});
  return ev.sort(function(a,b){ return a.m-b.m || (a.ht?1:0)-(b.ht?1:0) || (a.end?1:0)-(b.end?1:0); }); }
function liveShow(res, kind, done){ var f=res.fx, ev=liveEvents(res), ov=el('div','live'), sc=[0,0], min=0, speed=1, i=0, tm=null, stop=false;
  ov.innerHTML='<div class="lv-top"><span class="lv-kind">'+kind+(f.comp?' · '+f.comp:'')+'</span><div class="lv-score"><span class="lv-t">'+crest(CL[f.h],40)+'<b>'+CL[f.h].n+'</b></span><span class="lv-sc"><b class="lv-n">0 - 0</b><span class="lv-min">0\'</span></span><span class="lv-t">'+crest(CL[f.a],40)+'<b>'+CL[f.a].n+'</b></span></div><div class="lv-ctl"></div></div><div class="lv-feed"></div>';
  document.body.appendChild(ov); LIVE=ov; var feed=ov.querySelector('.lv-feed'), ctl=ov.querySelector('.lv-ctl');
  [['Normaal',1],['Snel (2x)',2],['Naar de uitslag',0]].forEach(function(o){ var b=el('button','btnb sm'+(o[1]===1?' green':' grey'),o[0]); b.type='button'; b.addEventListener('click', function(){ Array.prototype.forEach.call(ctl.children, function(x){ x.classList.remove('green'); x.classList.add('grey'); }); b.classList.remove('grey'); b.classList.add('green'); if(o[1]===0){ finish(); return; } speed=o[1]; }); ctl.appendChild(b); });
  function upd(){ ov.querySelector('.lv-n').textContent=sc[0]+' - '+sc[1]; ov.querySelector('.lv-min').textContent=(min>=90?'90+':min)+"'"; }
  function add(e){ if(e.goal) sc[e.side]++; var d=el('div','lv-ev'+(e.goal?' goal':'')+(e.card?' card':'')+(e.ht||e.end?' ht':'')); d.innerHTML='<b>'+e.m+"'</b> "+e.t; feed.insertBefore(d, feed.firstChild); upd(); if(e.goal){ ov.classList.add('flash'); setTimeout(function(){ ov.classList.remove('flash'); }, 700); } }
  function tick(){ if(stop) return; min++; while(i<ev.length && ev[i].m<=min) add(ev[i++]); upd(); if(min>=92 || (i>=ev.length && min>=90)){ finish(); return; } tm=setTimeout(tick, (min===45?2000:820)/speed); }
  function finish(){ if(stop) return; stop=true; clearTimeout(tm); while(i<ev.length) add(ev[i++]); min=90; upd(); setTimeout(function(){ if(ov.parentNode) ov.parentNode.removeChild(ov); LIVE=null; done(); }, 900); }
  add(ev[i++]); tm=setTimeout(tick, 820); }
/* ---- DOORGAAN: live verslag, waarschuwing bij blessures of vermoeidheid ---- */
var LU_OK=false;
function restXI(){ var me=CL[S.club], tired=me.pl.filter(function(k){ var p=PL[k]; return p && !p.inj && (p.fit===undefined?100:p.fit)<65; }), fit=me.pl.filter(function(k){ var p=PL[k]; return p && !p.inj && (p.fit===undefined?100:p.fit)>=65; }); if(fit.length<13){ applyBestXI(); return; } tired.forEach(function(k){ PL[k].inj=0.01; }); try{ applyBestXI(); } finally { tired.forEach(function(k){ PL[k].inj=0; }); } }
lineupOf=(function(old){ return function(id){ var C=CL[id]; if(S && id===S.club && C && C.lineup && !C.nt){ var inj=C.lineup.filter(function(k){ return PL[k] && PL[k].inj && PL[k].club===id; }); if(inj.length) S.injOut=inj.map(function(k){ return PL[k].n+' ('+PL[k].inj+' w.)'; }); } return old(id); }; })(lineupOf);
function lineupIssues(){ var lu=lineupOf(S.club), out=[]; (S.injOut||[]).forEach(function(t){ out.push(t+' is geblesseerd en werd uit je opstelling gehaald'); }); S.injOut=null; S.fwarn=S.fwarn||{}; Object.keys(S.fwarn).forEach(function(k){ if(!PL[k] || (PL[k].fit===undefined?100:PL[k].fit)>=70) delete S.fwarn[k]; }); lu.forEach(function(k){ var p=PL[k]; if(p && !p.inj && (p.fit===undefined?100:p.fit)<65 && !S.fwarn[k]){ S.fwarn[k]=1; out.push(p.n+' is erg vermoeid ('+Math.round(p.fit)+'%)'); } }); return out; }
function warnBox(list, go_){ var w=el('div',''); w.style.display='contents'; w.appendChild(el('h2','','LET OP JE OPSTELLING')); var bx=el('div','ibox'); bx.innerHTML=list.map(function(t){ return '<div>⚠️ '+t+'</div>'; }).join(''); w.appendChild(bx); w.appendChild(el('p','','Vermoeide spelers spelen slechter en raken sneller geblesseerd.'));
  var row=el('div',''); row.style.cssText='display:flex;gap:10px;flex-wrap:wrap;justify-content:center'; [['Beste opstelling','green',function(){ closeBox(); restXI(); LU_OK=true; go_(); }],['Opstelling wijzigen','',function(){ closeBox(); go('team'); }],['Toch spelen','grey',function(){ closeBox(); LU_OK=true; go_(); }]].forEach(function(x){ var b=el('button','btnb '+x[1],x[0]); b.type='button'; b.addEventListener('click', x[2]); row.appendChild(b); }); w.appendChild(row); openBox(w); }
doNext=(function(old){ return function(){ if(!S || noClub()) return old(); if(LIVE) return;
  if(S.pendLive){ var pl=S.pendLive; S.pendLive=null; save(); if(pl.res && CL[pl.res.fx.h] && CL[pl.res.fx.a]){ liveShow(pl.res, 'Finale', function(){ var w=el('div',''); w.style.display='contents'; openBox(w); showRes(pl.res, 0, -1); }); return; } }
  var fx=myFixture(); if(!fx || fx.intl) return old();
  if(!LU_OK){ var iss=lineupIssues(); if(iss.length){ warnBox(iss, function(){ doNext(); }); return; } } LU_OK=false;
  var kind=bigKind(fx); if(!kind) return old();
  S.alerts=[]; var pos0=posOf(S.club), s0=S.season; var res=simOne(); render(); if(!res) return; liveShow(res, kind, function(){ showRes(res, pos0, s0); }); }; })(doNext);
/* supercups van je club: live verslag bij de volgende DOORGAAN */
superCups=(function(old){ return function(){ CAPT=[]; try{ old(); } finally { var c=CAPT; CAPT=null; var sup=(S.supers||[]).filter(function(x){ return x.h===S.club||x.a===S.club; })[0]; if(sup && c.length && !noClub()){ var m=c[c.length-1]; S.pendLive={res:{fx:{h:m.h, a:m.a, comp:sup.n, rname:'Finale'}, sc:m.r.sc, gH:m.r.gH, gA:m.r.gA, st:m.r.st, rt:m.r.rt, motm:m.r.motm}}; } } }; })(superCups);
/* ---- snel doorspelen: man van de match per wedstrijd ---- */
var FFM=null;
simUntil=(function(old){ return function(stop){ FFM=[]; S.pendLive=null; try{ old(stop); } finally { var list=FFM; FFM=null; if(list.length){ var box=document.querySelector('#mBody'); if(box){ var d=el('div','ibox'); d.innerHTML='<b>Man van de match</b>'+list.slice(-12).map(function(x){ return '<div>'+x+'</div>'; }).join(''); var btn=box.querySelector('.btnb'); box.insertBefore(d, btn||null); } } } }; })(simUntil);
afterMyMatch=(function(old){ return function(res){ old(res); if(FFM && res.motm && PL[res.motm]){ var f=res.fx; FFM.push(CL[f.h].s+' '+res.sc[0]+'-'+res.sc[1]+' '+CL[f.a].s+': '+PL[res.motm].n+' '+rBadge(res.rt[res.motm])); } }; })(afterMyMatch);
/* ---- spelerskaart, veld, lijsten en spelersstats ---- */
function fitCol(f){ return f>=80?'#2DDC4A':(f>=65?'#F29A2E':'#E03A2E'); }
function enBar(p){ var f=Math.round(p.fit===undefined?100:p.fit); return '<span class="enb"><i style="width:'+f+'%;background:'+fitCol(f)+'"></i></span><em class="enp" style="color:'+fitCol(f)+'">'+f+'%</em>'; }
function stIcons(p){ var f=p.fit===undefined?100:p.fit; return (p.inj?'<em class="ico inj" title="Geblesseerd">✚ '+p.inj+'w</em>':'')+(!p.inj && f<70?'<em class="ico tir" title="Vermoeid">🥵</em>':''); }
tokHTML=function(p, role){ var fit=Math.round(p.fit===undefined?100:p.fit), eo=role?effOvr(p,ROLEG[role],role):p.ovr, ar=avgR(p); return '<span class="r">'+eo+pb(role||p.det,true)+'</span>'+(ar!==null?'<em class="trt '+rCls(ar)+'">'+rFmt(ar)+'</em>':'')+stIcons(p)+'<span class="en"><i style="width:'+fit+'%;background:'+fitCol(fit)+'"></i></span><em class="tfit" style="color:'+fitCol(fit)+'">'+fit+'%</em><span class="n">'+lastName(p.n)+'</span>'; };
pcard=(function(old){ return function(p){ var c=old(p), ar=avgR(p), x=el('div','pextra'); x.innerHTML='<span>Gem. rating '+rBadge(ar)+(p.rn?' <small>('+p.rn+' wedstr.)</small>':'')+'</span><span>Energie '+enBar(p)+'</span>'+(p.inj?'<span class="ico inj">✚ Geblesseerd: nog '+p.inj+' w.</span>':''); c.appendChild(x); return c; }; })(pcard);
rTeam=(function(old){ return function(v){ old(v); if(noClub()) return; var p=el('p','enhelp'); p.innerHTML='<b>Energie:</b> een wedstrijd kost 8 tot 14%. Elke week komt er '+(10+S.fac.med*2)+'% bij (beter met een groter medisch centrum). Onder 70% (🥵) spelen spelers slechter en raken ze sneller geblesseerd.'; v.appendChild(p); }; })(rTeam);
rTrain=(function(old){ return function(v){ old(v); var rows=v.querySelectorAll('.tbl .tr:not(.hd)'), list=CL[S.club].pl.map(function(pid){ return PL[pid]; }).sort(function(a,b){ return (b.pot-b.ovr)-(a.pot-a.ovr); }); Array.prototype.forEach.call(rows, function(r,i){ var p=list[i]; if(!p) return; var nm=r.classList.contains('card') ? (r.querySelector('.cs')||(function(){ var c=el('small','cs'); (r.querySelector('.cm')||r).appendChild(c); return c; })()) : (r.querySelector('.nm')||r.children[2]); if(nm){ var s=el('span','lxtra'); s.innerHTML=' '+rBadge(avgR(p))+' '+enBar(p)+stIcons(p); nm.appendChild(s); } }); }; })(rTrain);
var STAB='goals';
rStats=(function(old){ return function(v){ var tb=el('div','ttabs'); tb.style.margin='0'; [['goals','TOPSCHUTTERS'],['rating','BESTE RATINGS']].forEach(function(x){ var b=el('button','',x[1]); b.type='button'; b.setAttribute('aria-pressed',STAB===x[0]?'true':'false'); b.addEventListener('click', function(){ STAB=x[0]; render(); }); tb.appendChild(b); }); $('gSubL').appendChild(tb); if(STAB==='goals'){ old(v); return; } var lid=CL[S.club].lg, L=S.lg[lid], min=Math.max(3, Math.round((L?L.round:9)/3)); var h=el('p','muted',''); h.textContent='Gemiddelde rating in de '+lgName(lid)+', minstens '+min+' wedstrijden.'; h.style.cssText='margin:0 auto 6px;width:min(100%,1100px);text-align:center'; v.appendChild(h);
  var t=el('div','tbl'), tm='40px 34px minmax(0,1fr) 34px minmax(0,1fr) 60px 70px'; t.appendChild(trow([['#'],[''],['SPELER'],[''],['TEAM'],['W','num'],['RATING','num']],tm,'hd'));
  Object.keys(PL).map(function(k){ return PL[k]; }).filter(function(p){ return p.rn>=min && CL[p.club] && CL[p.club].lg===lid; }).sort(function(a,b){ return avgR(b)-avgR(a); }).slice(0,15).forEach(function(p,i){ t.appendChild(trow([[String(i+1)],[face(p)],[p.n,'nm'],[crest(CL[p.club],24)],[CL[p.club].n,'nm'],[String(p.rn),'num'],[rBadge(avgR(p)),'num']],tm,p.club===S.club?'me':'',function(){ openPlayer(p.id); })); }); v.appendChild(t); }; })(rStats);
