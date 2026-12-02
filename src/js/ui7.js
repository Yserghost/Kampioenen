/* ================= rechtop als kaarten, beste opstelling, eenvoudig kopen ================= */
var _hdr=null;
function isIcon(h){ return /class="pb"|<svg|class="crestc"|class="face"/.test(h) && h.replace(/<[^>]+>/g,'').trim().length<=4; }
trow=(function(old){ return function(cols, tmpl, cls, on){ if(!NARROW()) return old(cols, tmpl, cls, on);
  if(cls && /(^| )hd( |$)/.test(cls)){ _hdr=cols.map(function(c){ return (c[0]||'').replace(/<[^>]+>/g,'').trim(); }); var hd=el('div',''); hd.style.display='none'; return hd; }
  var r=el(on?'button':'div','tr card'+(cls?' '+cls:'')); if(on){ r.type='button'; r.addEventListener('click', on); }
  var nmIdx=[]; cols.forEach(function(c,i){ if((c[1]||'').indexOf('nm')>=0) nmIdx.push(i); });
  var isMatch=false; if(nmIdx.length>=2){ var mt=cols.filter(function(c,i){ return i>nmIdx[0] && i<nmIdx[1] && !isIcon(c[0]); }).map(function(c){ return (c[0]||'').replace(/<[^>]+>/g,''); }).join(' '); isMatch=/\d+\s*-\s*\d+|^\s*-\s*$|VS/.test(mt); }
  if(isMatch){ var a=nmIdx[0], b=nmIdx[1], mid=cols.filter(function(c,i){ return i>a && i<b && !isIcon(c[0]); }).map(function(c){ return c[0]; }).join(' ');
    r.style.cssText='display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center;'; var h=el('span','m1'); h.innerHTML=cols.slice(0,a+1).map(function(c){ return c[0]; }).join(' '); h.style.textAlign='right'; var s=el('b','m2'); s.innerHTML=mid; var w=el('span','m3'); w.innerHTML=cols.slice(b-1>a?b-1:b).filter(function(c,i){ return true; }).map(function(c){ return c[0]; }).join(' '); r.appendChild(h); r.appendChild(s); r.appendChild(w); return r; }
  var left=[], main=null, mainI=-1, right=null, rightI=-1, sub=[];
  for(var i=cols.length-1;i>=0;i--){ if((cols[i][1]||'').indexOf('num')>=0 && cols[i][0]!==''){ right=cols[i][0]; rightI=i; break; } }
  if(nmIdx.length){ mainI=nmIdx[0]; } else { for(var j=0;j<cols.length;j++){ if(j!==rightI && !isIcon(cols[j][0]) && cols[j][0].replace(/<[^>]+>/g,'').trim().length>3){ mainI=j; break; } } }
  cols.forEach(function(c,i){ if(i===mainI||i===rightI) return; var h=c[0]; if(h===''||h==null) return; if(i<mainI && (isIcon(h) || h.replace(/<[^>]+>/g,'').trim().length<=3)) left.push(h); else { var lb=_hdr&&_hdr[i]?_hdr[i]:''; if(lb && !/class="stars"/.test(h) && !isIcon(h) && lb.length<=12) sub.push('<span class="lb">'+lb+'</span> '+h); else sub.push(h); } });
  r.style.cssText='display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:center;';
  var L=el('span','cl'); L.innerHTML=left.join(' '); L.style.cssText='display:flex;gap:4px;align-items:center'; var M=el('span','cm'); M.innerHTML='<b class="cn">'+(mainI>=0?cols[mainI][0]:'')+'</b>'+(sub.length?'<small class="cs">'+sub.join(' \u00b7 ')+'</small>':''); var R=el('b','cr'); R.innerHTML=right||'';
  r.appendChild(L); r.appendChild(M); r.appendChild(R); return r; }; })(trow);
/* ---- beste opstelling ---- */
function bestXI(id, onlyForm){ var C=CL[id], avail=C.pl.filter(function(pid){ return !PL[pid].inj; }), best=null;
  (onlyForm?[onlyForm]:FORMS).forEach(function(fn){ var F=FORM[fn], used={}, lu=new Array(F.length), tot=0, pairs=[];
    F.forEach(function(s,si){ avail.forEach(function(pid){ pairs.push([effOvr(PL[pid],s[0],s[3]), si, pid]); }); }); pairs.sort(function(a,b){ return b[0]-a[0]; });
    var filled=0; pairs.forEach(function(x){ if(filled>=F.length || lu[x[1]] || used[x[2]]) return; lu[x[1]]=x[2]; used[x[2]]=1; tot+=x[0]; filled++; });
    if(filled===F.length && (!best || tot>best.tot)) best={form:fn, lu:lu, tot:tot}; });
  return best; }
function applyBestXI(){ var me=CL[S.club], f0=FORM[me.form]?me.form:'4-4-2', lock=!!S.formLock, b=lock?bestXI(S.club,f0):bestXI(S.club); if(!b){ toast('Te weinig fitte spelers'); return; } var old=Math.round(teamStr(S.club)); me.form=b.form; me.lineup=b.lu; save(); var nw=Math.round(teamStr(S.club)); toast('Beste opstelling in '+b.form+(lock?' (vast)':(b.form!==f0?' (gewijzigd, was '+f0+')':' (behouden)'))+', sterkte '+nw+(nw>old?' (+'+(nw-old)+')':'')); render(); }
rDash=(function(old){ return function(v){ old(v); var d=v.querySelector('.dash'); if(!d) return; var bar=el('div',''); bar.style.cssText='display:flex;justify-content:center;margin:0 0 12px'; var b=el('button','btnb green','\u2605 BESTE OPSTELLING'); b.type='button'; b.addEventListener('click', applyBestXI); bar.appendChild(b); d.parentNode.insertBefore(bar, d); }; })(rDash);
rTeam=(function(old){ return function(v){ old(v); var c=v.querySelector('.tctl'); var b=el('button','btnb green','\u2605 BESTE OPSTELLING'); b.type='button'; b.addEventListener('click', applyBestXI); if(c && NARROW()){ var fs=c.querySelector('.fsel'); var row=el('div','bestrow'); c.parentNode.insertBefore(row, c); if(fs) row.appendChild(fs); row.appendChild(b); c.remove(); } else { b.style.cssText='display:flex;margin:10px auto 0'; if(c && c.parentNode) c.parentNode.insertBefore(b, c.nextSibling); else v.insertBefore(b, v.firstChild); } }; })(rTeam);
/* ---- eenvoudig kopen ---- */
function buyInfo(p){ var free=!p.club, s=clubSit(p), price=free?0:dealPrice(p), ok=wishOk(p), wg=Math.round(wageDemand(p)*(ok?1:1.3)/10)*10, lines=[];
  if(!free){ if(s.k==='key') lines.push('Sleutelspeler: de club vraagt meer.'); else if(s.k==='af') lines.push('Contract loopt af: goedkoper.'); else if(s.k==='geld') lines.push('Club zit krap bij kas: goedkoper.'); }
  lines.push('Wil '+WISH[wishOf(p)]+': '+(ok?'\u2714':'\u2716 daarom vraagt hij meer loon')+'.'); return {price:price, wage:wg, lines:lines, free:free, s:s}; }
function quickBuy(pid){ var p=PL[pid]; if(p.club && !trOpen()){ toast('De transferperiode is gesloten'); return; } if(!willJoin(p)){ toast(p.n+' wil niet naar je club: ze is nog te klein'); return; }
  var I=buyInfo(p), w=el('div',''); w.style.display='contents'; w.appendChild(el('h2','',I.free?'VRIJE SPELER':'KOPEN')); w.appendChild(pcard(p));
  var box=el('div',''); box.style.cssText='width:100%;display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:17px'; box.innerHTML=(I.free?'':'<b>Prijs</b><span>'+eur(I.price)+'</span>')+'<b>Loon</b><span>'+eur(I.wage)+' per week, 3 jaar</span><b>Budget</b><span>'+eur(S.money)+'</span>'; w.appendChild(box);
  w.appendChild(el('p','muted',I.lines.join(' '))).style.margin='0';
  var row=el('div',''); row.style.cssText='display:flex;gap:10px;flex-wrap:wrap;justify-content:center;width:100%';
  var y=el('button','btnb green',I.free?'TEKENEN':'KOPEN ('+eur(I.price)+')'); y.type='button'; y.addEventListener('click', function(){ if(S.money<I.price){ toast('Te weinig geld'); return; } buyPlayer(pid, I.price, I.wage, 3); closeBox(); toast(p.n+' tekent!'); render(); }); row.appendChild(y);
  if(!I.free){ var low=Math.round(I.price*0.85/1000)*1000, lb=el('button','btnb','LAGER BOD ('+eur(low)+')'); lb.type='button'; lb.addEventListener('click', function(){ if(S.money<low){ toast('Te weinig geld'); return; } var ch={af:0.85,geld:0.75,neu:0.4,key:0.1}[I.s.k]||0.4; if(Math.random()<ch){ buyPlayer(pid, low, I.wage, 3); closeBox(); toast(CL[p.club]?CL[p.club].n+' gaat akkoord!':'Akkoord!'); render(); } else { lb.disabled=true; lb.textContent='BOD GEWEIGERD'; } }); row.appendChild(lb); }
  var c=el('button','btnb grey','Annuleren'); c.type='button'; c.addEventListener('click', closeBox); row.appendChild(c); w.appendChild(row); openBox(w); }
openBid=function(pid){ quickBuy(pid); };
openPlayer=(function(old){ return function(pid){ old(pid); var p=PL[pid]; if(p.club===S.club) return; var act=document.querySelector('#mBody .btnb.sm') && document.querySelector('#mBody .btnb.sm').parentNode; if(!act) return; Array.prototype.forEach.call(act.querySelectorAll('button'), function(b){ if(/Bod uitbrengen|Contract aanbieden/.test(b.textContent)){ var I=buyInfo(p); b.textContent=I.free?'Tekenen (gratis)':'Kopen ('+eur(I.price)+')'; } }); }; })(openPlayer);
/* ---- transfermarkt: kopen-tab ---- */
var BUYF='need', BUYP='ALL'; TRTAB='buy';
function myWeakest(pos){ var lu=lineupOf(S.club), F=FORM[CL[S.club].form||'4-4-2'], v=99; F.forEach(function(s,i){ if(s[0]===pos && PL[lu[i]]) v=Math.min(v, PL[lu[i]].ovr); }); return v===99?0:v; }
function buyList(){ var me=CL[S.club], open=trOpen(), money=S.money, ts=teamStr(S.club), out=Object.keys(PL).map(function(k){ return PL[k]; }).filter(function(p){ if(p.club===S.club || p.loanFrom) return false; if(p.club && !open) return false; if(BUYP!=='ALL' && p.pos!==BUYP) return false; if(!willJoin(p)) return false; var pr=p.club?dealPrice(p):0; if(pr>money) return false; p._pr=pr; return true; });
  if(BUYF==='need') out=out.filter(function(p){ return p.ovr>myWeakest(p.pos); }).sort(function(a,b){ return b.ovr-a.ovr || a._pr-b._pr; });
  else if(BUYF==='young') out=out.filter(function(p){ return p.age<=21 && p.pot>=ts+2; }).sort(function(a,b){ return b.pot-a.pot || a._pr-b._pr; });
  else out=out.filter(function(p){ return !p.club || p.ct<=1 || p._pr<=p.val*0.75; }).sort(function(a,b){ return (b.ovr-b._pr/Math.max(1,S.money)*10)-(a.ovr-a._pr/Math.max(1,S.money)*10); });
  return out.slice(0,30); }
function trBuy(v){ var ch=el('div','ttabs'); ch.style.cssText='flex-wrap:wrap;justify-content:center'; [['need','Versterkingen'],['young','Talenten'],['cheap','Koopjes']].forEach(function(x){ var b=el('button','',x[1]); b.type='button'; b.setAttribute('aria-pressed',BUYF===x[0]?'true':'false'); b.addEventListener('click', function(){ BUYF=x[0]; render(); }); ch.appendChild(b); }); v.appendChild(ch);
  var pc=el('div','ttabs'); pc.style.cssText='flex-wrap:wrap;justify-content:center'; [['ALL','Alle'],['GK','Doelman'],['DF','Verdediger'],['MF','Middenvelder'],['FW','Aanvaller']].forEach(function(x){ var b=el('button','',x[1]); b.type='button'; b.setAttribute('aria-pressed',BUYP===x[0]?'true':'false'); b.addEventListener('click', function(){ BUYP=x[0]; render(); }); pc.appendChild(b); }); v.appendChild(pc);
  var info=el('p','muted', BUYF==='need'?'Spelers die beter zijn dan je zwakste basisspeler op die positie, die je kunt betalen en die naar je club willen komen.':(BUYF==='young'?'Jonge spelers met een groot potentieel binnen je budget.':'Vrije spelers, aflopende contracten en spelers onder hun waarde.')); info.style.textAlign='center'; v.appendChild(info);
  if(!trOpen()) v.appendChild(el('p','','De transferperiode is gesloten: je ziet alleen vrije spelers.')).style.textAlign='center';
  var list=buyList(), t=el('div','tbl'), tm='54px 34px minmax(0,1fr) minmax(0,1fr) 46px 46px 110px'; t.appendChild(trow([[''],[''],['SPELER'],['CLUB'],['LFTD','num'],['SCORE','num'],['PRIJS','num']],tm,'hd'));
  if(!list.length) t.appendChild(el('p','muted','Niets gevonden binnen je budget.'));
  list.forEach(function(p){ t.appendChild(trow([[pb(p.det)],[face(p)],[p.n+upMark(p),'nm'],[p.club?CL[p.club].s:'vrij'],[String(p.age),'num'],[String(p.ovr),'num'],[p._pr?eur(p._pr):'gratis','num']],tm,'',function(){ quickBuy(p.id); })); });
  v.appendChild(t); }
rTrf=(function(old){ return function(v){ if(['buy','offers','bargain','loans','sell'].indexOf(TRTAB)<0) TRTAB='buy'; if(TRTAB!=='buy'){ old(v); addBuyTab(); return; }
  var tabs=el('div','ttabs'); tabs.style.margin='0'; [['buy','KOPEN'],['offers','BIEDINGEN'],['bargain','BUITENKANSJES'],['loans','HUUR'],['sell','VERKOPEN']].forEach(function(x){ var b=el('button','',x[1]); b.type='button'; b.setAttribute('aria-pressed',TRTAB===x[0]?'true':'false'); b.addEventListener('click', function(){ TRTAB=x[0]; render(); }); tabs.appendChild(b); }); $('gSubL').appendChild(tabs);
  var st=el('div','panel'); st.innerHTML='<h3 style="color:'+(trOpen()?'#5BE07A':'#FF9A8A')+'">'+winTxt()+'</h3><span>Budget: <b>'+eur(S.money)+'</b></span>'; v.appendChild(st); trBuy(v); }; })(rTrf);
function addBuyTab(){ var tb=$('gSubL').querySelector('.ttabs'); if(!tb || tb.querySelector('[data-buy]')) return; var b=el('button','','KOPEN'); b.type='button'; b.setAttribute('data-buy','1'); b.setAttribute('aria-pressed','false'); b.addEventListener('click', function(){ TRTAB='buy'; render(); }); tb.insertBefore(b, tb.firstChild); }
