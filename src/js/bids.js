/* ================= biedingen op je spelers: info bij elk bod, venster op het startscherm, bolletjes op knoppen ================= */
function bidEsc(t){ return String(t==null?'':t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
/* potentieel zoals op de spelerskaart (bereik of exacte waarde, volgens potRange) */
function bidPot(p){ return String(potRange(p)).replace(/\s*-\s*/,'-'); }
/* momentopname van een bod: ook bewaard bij het bericht in Nieuws */
function bidSnap(o){ var p=PL[o.pid], C=CL[o.club]; if(!p) return null; return {pid:o.pid, c:o.club, cn:C?C.n:'', a:o.amt, n:p.n, d:p.det||p.pos, o:p.ovr, pt:bidPot(p), g:p.age, v:Math.round(p.val||0), l:o.last?1:0}; }
function bidValid(o){ var p=o && PL[o.pid]; return !!(p && p.club===S.club && CL[o.club]); }
function bidList(){ return (S.offers||[]).filter(bidValid).slice().reverse(); }
function bidCls(s){ return s.a>=s.v?'up':'down'; }
function bidName(s, nameBtn){ return (nameBtn && PL[s.pid])?'<button type="button" class="bname" data-pid="'+bidEsc(s.pid)+'">'+bidEsc(s.n)+'</button>':'<b>'+bidEsc(s.n)+'</b>'; }
function bidParts(s, nameBtn){ var nm=bidName(s, nameBtn);
  return { l1:(s.l?'Last minute: ':'')+'<b>'+bidEsc(s.cn)+'</b> biedt <b class="bamt '+bidCls(s)+'">'+eur(s.a)+'</b> voor '+nm,
    l2:[bidEsc(s.d), s.o, 'pot. '+bidEsc(s.pt), s.g+' jaar', 'waarde '+eur(s.v)].join(' · ') }; }
function bidText(s){ var x=bidParts(s.amt!==undefined?bidSnap(s):s, false); return (x.l1+' · '+x.l2).replace(/<[^>]+>/g,''); }
function bidWire(root){ Array.prototype.forEach.call(root.querySelectorAll('.bname'), function(b){ b.addEventListener('click', function(e){ e.stopPropagation(); openPlayer(b.getAttribute('data-pid')); }); }); }
/* x is een bod uit S.offers of een momentopname */
function bidEl(x, nameBtn, tag){ var s=x.amt!==undefined?bidSnap(x):x, e=el(tag||'div','bidln '+bidCls(s)), q=bidParts(s, nameBtn); e.innerHTML='<span class="bl1">'+q.l1+'</span><span class="bl2">'+q.l2+'</span>'; if(nameBtn) bidWire(e); return e; }
/* dezelfde werking als vroeger in het tabblad Biedingen */
function bidAccept(o){ sellPlayer(o.pid, o.club, o.amt); return 'sold'; }
function bidAsk(o){ if(Math.random()<0.45){ o.amt=Math.round(o.amt*1.25/1000)*1000; toast(CL[o.club].n+' verhoogt naar '+eur(o.amt)); save(); return 'raised'; } S.offers=S.offers.filter(function(x){ return x!==o; }); toast(CL[o.club].n+' haakt af'); save(); return 'gone'; }
function bidRefuse(o){ S.offers=S.offers.filter(function(y){ return y!==o; }); if(Math.random()<0.35){ S.reoffer=S.reoffer||[]; S.reoffer.push({pid:o.pid, club:o.club, amt:Math.round(o.amt*1.2/1000)*1000}); } save(); return 'refused'; }
function bidButtons(box, o, after){ [['Aanvaarden','green',bidAccept],['Meer vragen (+25%)','',bidAsk],['Weigeren','red',bidRefuse]].forEach(function(x){ var b=el('button','btnb sm '+x[1],x[0]); b.type='button'; b.addEventListener('click', function(){ if(!bidValid(o)){ closeBox(); render(); return; } after(x[2](o), o); }); box.appendChild(b); }); }
/* klein venster met één bod */
function openBidBox(o){ if(!bidValid(o)){ closeBox(); render(); return; } var p=PL[o.pid], C=CL[o.club], s=bidSnap(o), q=bidParts(s, true), w=el('div','bidbox'); w.style.display='contents';
  w.appendChild(el('h2','', o.last?'LAST MINUTE BOD':'BOD OP JE SPELER'));
  var hd=el('div','bidhd'); hd.innerHTML='<span class="crestc" style="width:56px;height:56px">'+crest(C,38)+'</span><span><b>'+bidEsc(C.n)+'</b> biedt<br><b class="bamt big '+bidCls(s)+'">'+eur(o.amt)+'</b></span>'; w.appendChild(hd);
  var pr=el('div','bidpl'); pr.innerHTML='<span class="bpface">'+face(p,56)+'</span><span class="bptx">'+bidName(s, true)+'<span>'+q.l2+'</span></span>'; bidWire(pr); w.appendChild(pr);
  var df=o.amt-(p.val||0), pct=p.val>0?Math.round(Math.abs(df)/p.val*100):0; w.appendChild(el('p','bidcmp '+bidCls(s), (df>=0?'+':'−')+eur(Math.abs(df))+' ('+pct+'% '+(df>=0?'boven':'onder')+' de waarde)'));
  var bt=el('div','bidbtns'); bidButtons(bt, o, function(r){ if(r==='raised'){ render(); openBidBox(o); return; } if(r==='sold') toast(p.n+' vertrekt naar '+C.n); closeBox(); render(); }); w.appendChild(bt);
  var x=el('button','btnb sm grey','Sluiten'); x.type='button'; x.addEventListener('click', closeBox); w.appendChild(x); openBox(w); }
/* lijst met biedingen: 'dash' (rechtop), 'land' (liggend), 'res' (uitslagscherm, alleen nieuwe biedingen) */
function bidBlock(kind){ if(!S || noClub()) return null; var all=bidList(), L=kind==='res'?all.filter(function(o){ return o.nw; }):all; if(!L.length) return null;
  var box=el('div','bids '+kind); if(kind==='res') box.appendChild(el('b','bidh', L.length>1?'Nieuwe biedingen':'Nieuw bod'));
  var show=L.slice(0,3); show.forEach(function(o){ var b=bidEl(o, false, 'button'); b.type='button'; b.classList.add('bidrow'); b.addEventListener('click', function(){ if(typeof buzz==='function') buzz(8); openBidBox(o); }); box.appendChild(b); });
  if(all.length>show.length){ var a=el('button','btnb sm bidall','Alle biedingen ('+all.length+')'); a.type='button'; a.addEventListener('click', function(){ closeBox(); TRTAB='offers'; go('trf'); }); box.appendChild(a); }
  return box; }
/* bolletjes op knoppen in plaats van meldingen op het startscherm */
var DOT_LBL={ok:'nieuw', warn:'dringend', acc:'nieuw'};
function navDots(){ var d={}; if(!S) return d; if((S.jobs||[]).length) d.profile='acc'; if(noClub()) return d; var W=winInfo(); if(W.open) d.trf=W.deadline?'warn':'ok'; if(S.promos>0 && (S.youthPool||[]).length) d.youth='ok'; return d; }
function dotHTML(k, D){ var c=(D||navDots())[k]; return c?'<b class="hm-dot '+c+'" role="img" aria-label="'+DOT_LBL[c]+'"></b>':''; }
tile=(function(old){ return function(t, go_, body, cls){ var b=old(t, go_, body, cls); if(typeof go_==='string') b.setAttribute('data-go', go_); return b; }; })(tile);
/* liggend: biedingen bovenaan en bolletjes op de tegels */
rDash=(function(old){ return function(v){ old(v); if(!S || noClub() || NARROW()) return; var bk=bidBlock('land'); if(bk) v.insertBefore(bk, v.firstChild); var D=navDots(), seen={};
  Array.prototype.forEach.call(v.querySelectorAll('.tile[data-go]'), function(t){ var k=t.getAttribute('data-go'), d=dotHTML(k, D), th=t.querySelector('.th'); if(seen[k]) return; seen[k]=1; if(d && th && !th.querySelector('.hm-dot')) th.innerHTML='<span class="thl">'+th.innerHTML+d+'</span>'; }); }; })(rDash);
/* onderbalk rechtop */
buildNav=(function(old){ return function(){ old(); var nav=$('bnav'); if(!nav || !S || !NARROW()) return; var tabs=navTabs(), D=navDots(); Array.prototype.forEach.call(nav.children, function(b, i){ var t=tabs[i]; if(t && D[t[0]] && !b.querySelector('.hm-dot')) b.insertAdjacentHTML('beforeend', dotHTML(t[0], D).replace('hm-dot ','hm-dot nv ')); }); }; })(buildNav);
/* uitslagscherm: biedingen met info in plaats van de korte meldingen */
growthAlertBlock=(function(old){ return function(w){ var A=S.alerts; S.alerts=(A||[]).filter(function(a){ return a.k!=='bid'; }); try{ old(w); } finally { S.alerts=A; }
  var bk=bidBlock('res'); if(bk) w.appendChild(bk); var had=false; (S.offers||[]).forEach(function(o){ if(o.nw){ delete o.nw; had=true; } }); if(had) save(); }; })(growthAlertBlock);
/* Nieuws: biedingen met dezelfde info (momentopname van toen het bod kwam) */
rInbox=function(v){ var pn=el('div','panel'); if(!S.inbox.length) pn.appendChild(el('p','muted','Geen berichten.'));
  S.inbox.forEach(function(m){ pn.appendChild(el('b','',m.t)); if(m.bid && m.bid.n){ var sn={}; Object.keys(m.bid).forEach(function(k){ sn[k]=m.bid[k]; }); if(/^Last minute/i.test(m.t)) sn.l=0; var e=bidEl(sn, true); e.classList.add('innews'); pn.appendChild(e); } else pn.appendChild(el('p','muted',m.d)); }); v.appendChild(pn);
  if((S.news||[]).length){ var nw=el('div','panel'); nw.appendChild(el('h3','','Transfernieuws')); S.news.forEach(function(t){ nw.appendChild(el('p','',t)); }); v.appendChild(nw); } };
migrate=(function(old){ return function(){ old(); if(!Array.isArray(S.offers)) S.offers=[]; if(!Array.isArray(S.inbox)) S.inbox=[]; }; })(migrate);
