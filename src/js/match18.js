/* ================= Versie 14, deel D: wedstrijd (rechtop) ================= */
var LASTRES=null, MTAB='verslag', PREVPOS=null, LSPD=2;
HTITLE.match='Wedstrijd'; HTITLE.results='Transfers'; NAVGRP.match='table';
function mEv(res){ if(!res._ev) res._ev=liveEvents(res); return res._ev; }
function mMine(res){ var f=res.fx; return f.h===S.club?0:(f.a===S.club?1:0); }
function mBoard(res, clock, kind){ var f=res.fx, H=CL[f.h], A=CL[f.a], k=(kind?kind+' · ':'')+(f.comp?f.comp+(f.rname?' · '+f.rname:''):'Speelronde '+(myLeague().round)), sub=f.h===S.club&&H.cap?'Thuis · '+kNum(homeAtt(H.cap))+' toeschouwers':(f.a===S.club?'Uitwedstrijd':'');
  return '<div class="n-board">'+nEdge(4)+'<div class="k fit">'+esc18(k.toUpperCase())+'</div><div class="row"><span class="t">'+nCrest(H,46)+'<b class="fit">'+esc18(H.n)+'</b></span><span class="sc"><b class="n">'+(clock?'0 – 0':res.sc[0]+' – '+res.sc[1])+'</b><i class="clk">'+(clock||'EINDE')+'</i></span><span class="t">'+nCrest(A,46)+'<b class="fit">'+esc18(A.n)+'</b></span></div>'+(sub?'<div class="sub">'+esc18(sub)+'</div>':'')+'</div>'; }
function mPos(res){ var st=res.st; if(!st || !st.pos) return 50; return st.pos[mMine(res)]; }
function mPress(v, pos, opp){ return '<div class="n-press"><div class="bar"><i class="me" style="width:'+v+'%"></i><i class="op"></i><u style="left:'+v+'%"></u></div><div class="lb"><span>Jouw druk</span><span>Balbezit '+pos+'%</span><span class="fit">Druk '+esc18(opp)+'</span></div></div>'; }
function mEvHTML(e, res){ var mine=e.side===mMine(res), cls='n-ev'+(e.goal?' goal'+(mine?'':' ago'):'')+(e.card?' yel':'')+(e.ht||e.end?' ht':''); return '<div class="'+cls+'"><b>'+e.m+"'</b><span>"+(e.card?'<i class="yc"></i>':'')+esc18(e.t)+'</span></div>'; }
/* ---- live verslag als tekst ---- */
liveShow=(function(old){ return function(res, kind, done){ if(!NARROW()) return old(res, kind, done); LASTRES={res:res, kind:kind};
  var f=res.fx, ev=mEv(res), mine=mMine(res), opp=CL[mine?f.h:f.a], ov=el('div','live n-live'), sc=[0,0], min=0, i=0, tm=null, run=true, ended=false, pr=50, pos=mPos(res);
  ov.innerHTML='<div class="n-lhd"><b>LIVE</b><span class="fit">'+esc18(kind)+'</span></div>'+mBoard(res, "0'", kind)+'<div class="pw">'+mPress(50, pos, opp.n)+'</div><div class="n-lctl"></div><div class="lv-feed n-feed"></div>';
  document.body.appendChild(ov); LIVE=ov; fitText(ov); var feed=ov.querySelector('.lv-feed'), ctl=ov.querySelector('.n-lctl'), num=ov.querySelector('.n-board .n'), clk=ov.querySelector('.n-board .clk'), pw=ov.querySelector('.pw');
  function upd(){ num.textContent=sc[0]+' – '+sc[1]; clk.textContent=ended?'EINDE':(min>=90?'90+':min)+"'"; pw.innerHTML=mPress(Math.round(pr), pos, opp.n); }
  function add(e){ if(e.goal){ sc[e.side]++; if(typeof buzz==='function') buzz(e.side===mine?[80,40,80]:40); } if(e.side!==undefined && !e.ht && !e.end){ var push=e.goal?22:(/kans|paal|redding|houdt|duikt/i.test(e.t)?12:6); pr=clamp(pr+(e.side===mine?push:-push),8,92); } var d=el('div',''); d.innerHTML=mEvHTML(e, res); var n=d.firstChild; n.classList.add('in'); feed.insertBefore(n, feed.firstChild); upd(); }
  function tick(){ if(!run || ended) return; min++; pr=pr+(pos-pr)*0.08; while(i<ev.length && ev[i].m<=min) add(ev[i++]); upd(); if(min>=92 || (i>=ev.length && min>=90)){ finish(); return; } tm=setTimeout(tick, (min===45?1600:820)/LSPD); }
  function close(go_){ if(ov.parentNode) ov.parentNode.removeChild(ov); LIVE=null; if(go_){ MTAB='verslag'; LASTRES.done=true; go('match'); } else done(); }
  function finish(){ if(ended) return; ended=true; clearTimeout(tm); while(i<ev.length) add(ev[i++]); min=90; upd(); ctl.innerHTML=''; var a=el('button','n-obtn','Verslag'); a.type='button'; a.addEventListener('click', function(){ close(true); }); var b=el('button','n-gbtn','Verder ▶'); b.type='button'; b.addEventListener('click', function(){ close(false); }); ctl.appendChild(a); ctl.appendChild(b); ctl.classList.add('end'); }
  function btns(){ ctl.innerHTML=''; var pb_=el('button','n-sbtn o'+(run?'':' on'), run?'Pauze':'Start'); pb_.type='button'; pb_.addEventListener('click', function(){ run=!run; if(run){ clearTimeout(tm); tm=setTimeout(tick, 400/LSPD); } else clearTimeout(tm); btns(); }); ctl.appendChild(pb_);
    [1,2,4].forEach(function(s){ var b=el('button','n-sbtn o'+(LSPD===s?' on':''), s+'×'); b.type='button'; b.addEventListener('click', function(){ LSPD=s; btns(); }); ctl.appendChild(b); });
    var e=el('button','n-sbtn o','Naar einde'); e.type='button'; e.addEventListener('click', finish); ctl.appendChild(e); }
  btns(); add(ev[i++]); tm=setTimeout(tick, 820/LSPD); }; })(liveShow);
/* ---- uitslagkaart na een gewone wedstrijd ---- */
function mScorers(res){ var f=res.fx, out=[]; [['gH',0],['gA',1]].forEach(function(x){ (res[x[0]]||[]).forEach(function(g){ out.push({m:g.m, n:g.n, as:g.as, side:x[1]}); }); }); return out.sort(function(a,b){ return a.m-b.m; }); }
showRes=(function(old){ return function(res, pos0, s0){ if(!NARROW() || !res || !res.fx){ old(res, pos0, s0); return; } try{ closeBox(); }catch(e){} LASTRES={res:res, kind:(LASTRES&&LASTRES.res===res)?LASTRES.kind:null, pos0:pos0, s0:s0, prev:PREVPOS};
  var f=res.fx, mine=mMine(res), d=mine?res.sc[1]-res.sc[0]:res.sc[0]-res.sc[1], o=el('div','n-rcard'), bx=el('div','box '+(d>0?'w':d<0?'l':'d'));
  var m=res.motm&&PL[res.motm]?PL[res.motm]:null, gl=mScorers(res);
  bx.innerHTML='<div class="k fit">'+esc18((f.comp?f.comp+(f.rname?' · '+f.rname:''):lgName(CL[S.club].lg)).toUpperCase())+'</div><div class="res">'+(d>0?'GEWONNEN':d<0?'VERLOREN':'GELIJKSPEL')+'</div><div class="row"><span class="t">'+nCrest(CL[f.h],40)+'<b class="fit">'+esc18(CL[f.h].n)+'</b></span><b class="sc">'+res.sc[0]+' – '+res.sc[1]+'</b><span class="t">'+nCrest(CL[f.a],40)+'<b class="fit">'+esc18(CL[f.a].n)+'</b></span></div>'+
   (gl.length?'<div class="gl">'+gl.map(function(g){ return '<span class="'+(g.side?'a':'h')+'">⚽ '+esc18(lastName(g.n))+' '+g.m+"'</span>"; }).join('')+'</div>':'<div class="gl none">Geen doelpunten</div>')+
   (m?'<div class="motm"><span class="c">'+fcard(m,46)+'</span><span><small>Man van de match</small><b class="fit">'+esc18(m.n)+'</b></span><b class="rt">'+rFmt(res.rt&&res.rt[m.id])+'</b></div>':'');
  if(S.season===s0 && !f.comp && pos0){ var p1=posOf(S.club); bx.insertAdjacentHTML('beforeend','<p class="pos">Je staat nu '+p1+'e'+(p1<pos0?' <i class="up">▲'+(pos0-p1)+'</i>':(p1>pos0?' <i class="dn">▼'+(p1-pos0)+'</i>':''))+'</p>'); }
  var extra=el('div','ex'); growthAlertBlock(extra); if(extra.children.length) bx.appendChild(extra);
  var row=el('div','btns'), vb=el('button','n-obtn','Verslag'); vb.type='button'; vb.addEventListener('click', function(e){ e.stopPropagation(); close(); MTAB='verslag'; go('match'); }); var ff=el('button','n-obtn','Snel doorspelen'); ff.type='button'; ff.addEventListener('click', function(e){ e.stopPropagation(); close(); openFF(); }); row.appendChild(vb); row.appendChild(ff); bx.appendChild(row);
  bx.insertAdjacentHTML('beforeend','<p class="tap">Tik om terug te gaan naar Home</p>'); o.appendChild(bx);
  function close(){ if(o.parentNode) o.parentNode.removeChild(o); }
  o.addEventListener('click', function(e){ if(e.target.closest('button, .bidrow, a, input, select')) return; close(); if(SCR!=='dash'){ HIST=[]; SCR='dash'; } render(); });
  document.body.appendChild(o); fitText(o); if(typeof buzz==='function') buzz(d>0?[40,30,40]:20); }; })(showRes);
function rcardOpen(){ return !!document.querySelector('.n-rcard'); }
var _hb18=handleBack; handleBack=function(){ var c=document.querySelector('.n-rcard'); if(c){ c.remove(); render(); return true; } return _hb18(); };
/* stand vóór de speelronde onthouden voor de pijltjes */
doNext=(function(old){ return function(){ try{ if(S && !noClub()){ var L=myLeague(); PREVPOS={lg:L.id||CL[S.club].lg, round:L.round, ord:sorted(L).slice()}; } }catch(e){} return old(); }; })(doNext);
/* ---- scherm Wedstrijd: Live, Verslag, Speelronde ---- */
function mTimeline(res){ var f=res.fx, ev=mEv(res).filter(function(e){ return e.goal || e.card; }); if(!ev.length) return '<p class="kmsg">Geen doelpunten of kaarten.</p>';
  return '<div class="n-tl2">'+ev.map(function(e){ var t=e.goal?'⚽ '+esc18((e.t.match(/GOAL! (?:Wat een afwerking van )?([^!]+?)(?: scoort| werkt|!)/)||[0,''])[1]||'Goal'):'<i class="yc"></i>'+esc18((e.t.match(/voor (.+?) \(/)||[0,''])[1]||'Gele kaart'), side=e.side===1; return '<div class="te"><span class="l">'+(side?'':t)+'</span><b>'+e.m+"'</b><span class=\"r\">"+(side?t:'')+'</span></div>'; }).join('')+'</div>'; }
function mStats(res){ var st=res.st; if(!st) return ''; var rows=[['Balbezit',st.pos,'%'],['Schoten',st.sh,''],['Op doel',st.on,''],['Grote kansen',st.big,''],['Gele kaarten',st.card,'']];
  return '<div class="n-stt">'+rows.filter(function(r){ return r[1]; }).map(function(r){ var a=r[1][0]||0, b=r[1][1]||0, t=Math.max(1,a+b); return '<div class="s"><div class="lb"><b>'+a+r[2]+'</b><span>'+r[0]+'</span><b>'+b+r[2]+'</b></div><div class="bar"><i class="h" style="width:'+Math.round(a/t*100)+'%"></i><i class="a"></i></div></div>'; }).join('')+'</div>'; }
function mRatings(res){ if(!res.rt) return ''; var mine=lineupOf(S.club).concat(CL[S.club].pl).filter(function(k,i,a){ return a.indexOf(k)===i && res.rt[k]!==undefined && PL[k]; }).sort(function(a,b){ return res.rt[b]-res.rt[a]; }); if(!mine.length) return '';
  var gl=mScorers(res), cnt=function(nm, key){ return gl.filter(function(g){ return g[key]===nm; }).length; };
  return '<div class="n-rts">'+mine.map(function(k){ var p=PL[k], v=res.rt[k], g=cnt(p.n,'n'), a=cnt(p.n,'as'); return '<div class="r">'+pb(p.det)+'<b class="nm fit">'+esc18(p.n)+'</b><span class="ic">'+(g?'⚽'+(g>1?g:''):'')+(a?' <small>A'+(a>1?a:'')+'</small>':'')+'</span><b class="dot '+(v>=8?'hi':v>=6.5?'mid':'lo')+'">'+rFmt(v)+'</b></div>'; }).join('')+'</div>'; }
function mVerslag(w){ var L=LASTRES, res=L.res, m=res.motm&&PL[res.motm]?PL[res.motm]:null; var top=el('div',''); top.innerHTML=mBoard(res, null, L.kind); w.appendChild(top);
  w.appendChild(nHead('Tijdlijn', esc18(CL[res.fx.h].s+' · '+CL[res.fx.a].s))); var tl=el('div',''); tl.innerHTML=mTimeline(res); w.appendChild(tl);
  if(res.st){ w.appendChild(nHead('Statistieken','')); var st=el('div',''); st.innerHTML=mStats(res); w.appendChild(st); }
  var th=typeof tacResHTML==='function'?tacResHTML(res):''; if(th){ var t=el('div','n-tacres'); t.innerHTML=th; w.appendChild(t); }
  if(m){ var gl=mScorers(res), g=gl.filter(function(x){ return x.n===m.n; }).length, a=gl.filter(function(x){ return x.as===m.n; }).length, mm=el('div','n-motm'); mm.innerHTML='<span class="c">'+fcard(m,84)+'</span><div><small>MAN VAN DE MATCH</small><b class="fit">'+esc18(m.n)+'</b><span>'+esc18((CL[m.club]?CL[m.club].n:'')+(g?' · '+g+' goal'+(g>1?'s':''):'')+(a?' · '+a+' assist'+(a>1?'s':''):''))+'</span></div><b class="rt">'+rFmt(res.rt&&res.rt[m.id])+'</b>'; w.appendChild(mm); }
  var rt=mRatings(res); if(rt){ w.appendChild(nHead('Cijfers', esc18(CL[S.club].n))); var r=el('div',''); r.innerHTML=rt; w.appendChild(r); }
  var bk=bidBlock('res'); if(bk) w.appendChild(bk); }
function mRound(w){ var L=myLeague(), r=L.round-1, me=CL[S.club]; if(r<0){ w.appendChild(el('p','kmsg','Er is nog geen speelronde gespeeld.')); return; }
  w.appendChild(nHead('Speelronde '+(r+1), esc18(lgName(me.lg)))); var box=el('div','n-res'); (L.fx[r]||[]).forEach(function(m){ if(!m.r) return; var my=m.h===S.club||m.a===S.club, b=el('button','rr'+(my?' me':'')); b.type='button'; b.innerHTML='<span class="h fit">'+esc18(CL[m.h].n)+'</span><b>'+m.r[0]+' – '+m.r[1]+'</b><span class="a fit">'+esc18(CL[m.a].n)+'</span>'; box.appendChild(b); }); w.appendChild(box);
  var ord=sorted(L), P=PREVPOS&&PREVPOS.round===r&&PREVPOS.ord?PREVPOS.ord:null; w.appendChild(nHead('Stand', 'na speelronde '+(r+1)));
  var t=el('button','n-tbl'); t.type='button'; t.innerHTML=ord.map(function(id,i){ var T=L.table[id], was=P?P.indexOf(id):-1, mv=was<0?'':(was>i?'<i class="up">↑'+(was-i)+'</i>':(was<i?'<i class="dn">↓'+(i-was)+'</i>':'<i class="eq">=</i>')); return '<span class="tr2'+(id===S.club?' me':'')+'"><em>'+(i+1)+'</em><span class="fit">'+esc18(CL[id].n)+'</span><small>'+(T.w+T.d+T.l)+'</small><b>'+T.pts+'</b>'+mv+'</span>'; }).join(''); t.addEventListener('click', function(){ COMPLG=me.lg; go('table'); }); w.appendChild(t); }
function mLiveTab(w){ var L=LASTRES; if(!L.kind){ var nf=myFixture(), k=nf?bigKind(nf):null; w.appendChild(el('p','kmsg','Een live verslag krijg je bij toppers, derby\'s en finales.'+(k?' De volgende wedstrijd is er een: '+k.toLowerCase()+'!':''))); return; }
  var res=L.res, mine=mMine(res), opp=CL[mine?res.fx.h:res.fx.a], d=el('div',''); d.innerHTML=mBoard(res, null, L.kind)+mPress(mPos(res), mPos(res), opp.n)+'<div class="n-feed">'+mEv(res).slice().reverse().map(function(e){ return mEvHTML(e, res); }).join('')+'</div>'; w.appendChild(d); }
XSCR.match=function(v){ if(!LASTRES || !LASTRES.res || !CL[LASTRES.res.fx.h]){ v.appendChild(el('p','kmsg','Speel eerst een wedstrijd: daarna vind je hier het verslag, de cijfers en de speelronde.')); return; }
  var w=el('div','n-match'); w.appendChild(nPills([['live','Live'],['verslag','Verslag'],['ronde','Speelronde']], MTAB, function(k){ MTAB=k; render(); }, 'n-mtabs'));
  ({live:mLiveTab, verslag:mVerslag, ronde:mRound})[MTAB](w);
  var g=el('button','n-gbtn n-go','▶ DOORGAAN'); g.type='button'; g.addEventListener('click', function(){ if(typeof buzz==='function') buzz(15); HIST=[]; SCR='dash'; render(); doNext(); }); w.appendChild(g); v.appendChild(w); };
