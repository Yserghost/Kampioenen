/* ================= Versie 14, deel C: transfers ================= */
var TRF18=['buy','sell','offers','loans','bargain','follow'], KF_OPEN=false;
var BF_POT=[['Elk potentieel',0],['70+',70],['75+',75],['80+',80],['85+',85]]; BF.pot=0;
var OLD_OPEN=openPlayer, OLD_QB=quickBuy;
function trfSent(){ if(!S.sent) S.sent=[]; return S.sent; }
function trfFol(){ if(!S.follow) S.follow={}; return S.follow; }
/* ---- kans: dezelfde formule voor het schuifje en voor het besluit van de club ---- */
function bidChance(p, amt){ if(!p.club) return 1; var base=dealPrice(p), x=amt/Math.max(1,base); if(x>=1) return 1; var c={af:0.85,geld:0.75,neu:0.4,key:0.1}[clubSit(p).k]||0.4; return Math.pow(c, Math.pow((1-x)/0.15, 1.5)); }
function trfAskF(p){ return {1:1, 2:0.85, 3:1.15}[S.listed[p.id]]||1; }
function trfAsk(p){ return Math.round(p.val*trfAskF(p)/10000)*10000; }
offerAmt=(function(old){ return function(p, star){ var a=old(p, star); return S.listed && S.listed[p.id] ? Math.round(a*trfAskF(p)/1000)*1000 : a; }; })(offerAmt);
/* ---- volglijst ---- */
function folPrice(p){ return p.club ? dealPrice(p) : 0; }
function folChanged(pid){ var f=trfFol()[pid], p=PL[pid]; if(!f || !p || p.club===S.club) return ''; if(f.c && !p.club) return 'vrij'; if(p.club && folPrice(p)<f.v*0.97) return 'goedkoper'; return ''; }
function folDots(){ return Object.keys(trfFol()).filter(function(k){ return folChanged(k); }).length; }
function folSeen(pid){ var p=PL[pid]; if(p && trfFol()[pid]) trfFol()[pid]={v:folPrice(p), c:p.club||''}; }
function folToggle(pid){ var F=trfFol(), p=PL[pid]; if(F[pid]) delete F[pid]; else { F[pid]={v:folPrice(p), c:p.club||''}; toast('Je volgt '+p.n); } save(); }
trfCount=function(){ return bidList().length+trfSent().filter(function(b){ return b.st==='y'; }).length+folDots(); };
/* ---- verstuurde biedingen: besluit na de volgende speelronde (op deadlinedag meteen) ---- */
function trfDecide(b){ var p=PL[b.pid], C=CL[b.c], why=''; b.dt=0;
  if(!p || p.club!==b.c){ b.st='n'; why='hij is intussen vertrokken'; } else if(!trOpen()){ b.st='n'; why='de transferperiode is voorbij'; } else b.st=Math.random()<bidChance(p, b.amt)?'y':'n';
  var nm=p?p.n:'de speler', cn=C?C.n:'De club';
  if(b.st==='y'){ S.inbox.unshift({t:cn+' aanvaardt je bod op '+nm, d:'Je bod van '+eur(b.amt)+' is aanvaard. Teken binnen twee weken bij Transfers > Biedingen.', w:S.week}); alert_(cn+' zegt ja op je bod op '+nm, 'Teken het contract bij Transfers > Biedingen.', 'trf', 'bid'); }
  else S.inbox.unshift({t:cn+' weigert je bod op '+nm, d:why?'Het bod gaat niet door: '+why+'.':'Je bod van '+eur(b.amt)+' was te laag.', w:S.week}); }
function trfWeek(){ var L=trfSent(); if(!L.length) return; L.forEach(function(b){ b.t=(b.t||0)+1; if(b.st==='w' && b.t>=1) trfDecide(b); else if(b.st!=='w') b.dt=(b.dt||0)+1; });
  S.sent=L.filter(function(b){ if(b.st==='y'){ var p=PL[b.pid]; if(!p || p.club!==b.c || b.dt>2 || !trOpen()){ b.st='x'; b.dt=0; if(p) S.inbox.unshift({t:'Akkoord voor '+p.n+' verlopen', d:'Je tekende niet op tijd.', w:S.week}); } return true; } if(b.st==='n'||b.st==='x') return b.dt<=4; return true; }); }
incomingOffers=(function(old){ return function(){ old(); try{ trfWeek(); }catch(e){} }; })(incomingOffers);
function trfSend(p, amt){ var L=trfSent().filter(function(b){ return b.pid!==p.id; }), b={pid:p.id, amt:amt, st:'w', w:S.week, c:p.club, t:0}; L.push(b); S.sent=L;
  if(winInfo().deadline){ trfDecide(b); toast(b.st==='y'?CL[b.c].n+' zegt meteen ja!':CL[b.c].n+' weigert meteen'); } else toast('Bod verstuurd: '+CL[p.club].n+' antwoordt na de volgende speelronde');
  save(); nSheetClose(); render(); }
function trfSignSent(b){ var p=PL[b.pid]; if(!p || p.club!==b.c){ toast('Dit akkoord geldt niet meer'); return; } if(S.money<b.amt){ toast('Te weinig geld: je hebt '+eur(S.money)); return; } var I=buyInfo(p);
  S.sent=trfSent().filter(function(x){ return x!==b; }); buyPlayer(b.pid, b.amt, I.wage, 3); render(); }
/* ---- waardegeschiedenis: per seizoen, alleen score 65+, hoogstens 5 seizoenen; één teken per seizoen (log-schaal, stappen van ±13%) ---- */
var VH_A='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
function vhEnc(v){ return VH_A.charAt(clamp(Math.round(Math.log(Math.max(1e5,v)/1e5)*8),0,63)); }
function vhDec(c){ var i=VH_A.indexOf(c); return i<0?0:Math.round(1e5*Math.exp(i/8)/10000)*10000; }
/* S.vh.s = de laatste 4 seizoenen (met de huidige waarde erbij 5 punten in de grafiek), elk één tekenreeks met op plaats n de waarde van speler 'p'+n ('.' = niet bewaard) */
function vhRecord(){ var V=S.vh; if(!V || !Array.isArray(V.s)) V=S.vh={s:[]}; var n=S.nextId||0, arr=new Array(n+1); for(var i=0;i<=n;i++) arr[i]='.';
  Object.keys(PL).forEach(function(k){ var p=PL[k], m=/^p(\d+)$/.exec(k); if(!m || p.ovr<65 || !p.club) return; var j=+m[1]; if(j<=n) arr[j]=vhEnc(p.val); });
  V.s.push(arr.join('').replace(/\.+$/,'')); if(V.s.length>4) V.s.splice(0, V.s.length-4); }
function vhList(pid){ var V=S.vh, m=/^p(\d+)$/.exec(pid); if(!V || !Array.isArray(V.s) || !m) return []; var j=+m[1]; return V.s.map(function(str){ return str.charAt(j)||'.'; }).filter(function(c){ return c!=='.'; }).map(vhDec); }
endSeason=(function(old){ return function(){ try{ if(!noClub()) vhRecord(); }catch(e){} old(); }; })(endSeason);
migrate=(function(old){ return function(){ old(); if(!S.sent) S.sent=[]; if(!S.follow) S.follow={}; if(!S.vh || !Array.isArray(S.vh.s)) S.vh={s:[]}; }; })(migrate);
/* ---- contract tekenen: papier, handtekening, flitsen, nieuwe kaart ---- */
function trfCel(p, kind){ if(!p || document.querySelector('.n-cel')) return; var me=CL[S.club], seas=kind==='loan'?'huur tot het einde van het seizoen':(p.ct||3)+' seizoen'+((p.ct||3)===1?'':'en')+(kind==='free'?' · vrije transfer':'');
  var h=hashS(p.n), d='M8 46', x=8; for(var i=0;i<9;i++){ x+=18+((h>>i)&7); d+=' Q'+(x-9)+' '+(i%2?54:14+((h>>(i+3))&15))+' '+x+' '+(34+((h>>(i*2))&11)); }
  var o=el('div','n-cel'); o.setAttribute('role','dialog'); o.setAttribute('aria-label', p.n+' tekent');
  o.innerHTML='<i class="fl a"></i><i class="fl b"></i><i class="fl c"></i><h2>GETEKEND!</h2><div class="paper"><b>CONTRACT</b><p class="fit">'+esc18(me.n+' & '+p.n)+'</p><p class="fit">'+esc18(p.det+' · '+p.age+' jaar · '+seas)+'</p><svg viewBox="0 0 200 64" class="sig"><path d="'+d+'"/></svg><small>Handtekening speler</small></div><div class="newc">'+fcard(p,124)+'</div><p class="tap">Tik om verder te gaan</p>';
  var done=false, close=function(){ if(done) return; done=true; o.classList.add('out'); setTimeout(function(){ o.remove(); }, 250); }; o.addEventListener('click', close); setTimeout(close, 6500);
  document.body.appendChild(o); fitText(o); if(typeof buzz==='function') buzz([30,40,30]); setTimeout(function(){ if(!done && typeof celebrate==='function') celebrate(lastName(p.n)+' tekent!'); }, 1500); }
function trfUserEv(){ var e=window.event; return !!(e && /click|pointerup|touchend|keydown/.test(e.type)); }
buyPlayer=(function(old){ return function(pid, fee, wage, years){ var u=trfUserEv(); old(pid, fee, wage, years); if(u){ var p=PL[pid]; setTimeout(function(){ trfCel(p, fee?'buy':'free'); }, 60); } }; })(buyPlayer);
loanIn=(function(old){ return function(pid, fee, opt){ var u=trfUserEv(); var r=old(pid, fee, opt); if(u){ var p=PL[pid]; setTimeout(function(){ trfCel(p, 'loan'); }, 60); } return r; }; })(loanIn);
/* ---- opgeslagen zoekopdrachten ---- */
function trfSaved(){ try{ var a=JSON.parse(localStorage.getItem('kampioenen_zoek')||'[]'); return Array.isArray(a)?a.slice(0,6):[]; }catch(e){ return []; } }
function trfSaveList(a){ try{ localStorage.setItem('kampioenen_zoek', JSON.stringify(a.slice(0,6))); }catch(e){} }
function trfCur(){ return {q:BF.q, age:BF.age, rat:BF.rat, price:BF.price, lg:BF.lg, nat:BF.nat, pos:(BF.pos||[]).slice(), pot:BF.pot||0, sort:BF.sort}; }
function trfSaveNow(){ var a=trfSaved(); if(a.length>=6){ toast('Maximaal 6 zoekopdrachten: verwijder er eerst een'); return; } var parts=(BF.pos||[]).slice(0,3).concat(kActive(BF,'buy').map(function(x){ return x[1].replace(/^Score /,'').replace(/^Pot\. /,'pot. '); })); if(BF.q) parts.unshift(BF.q);
  var n=parts.slice(0,3).join(' · ')||({need:'Versterkingen',young:'Talenten',cheap:'Koopjes'}[BUYF]||'Zoekopdracht '+(a.length+1)); a.push({n:n, f:trfCur(), b:BUYF}); trfSaveList(a); toast('Bewaard: '+n); render(); }
/* ---- lijsten ---- */
kList=(function(old){ return function(mode, F, all){ if(!F.pot) return old(mode, F, all); var kw=KWILL; KWILL=false; var r; try{ r=old(mode, F, true); } finally{ KWILL=kw; }
  var lim=BF_POT[F.pot][1], L=r.list.filter(function(p){ return potLow(p)>=lim; }), tot=L.length, will=L.filter(function(p){ return p._ok; }).length; if(KWILL) L=L.filter(function(p){ return p._ok; });
  return {list: all?L:L.slice(0, F.n||30), total:tot, will:will, shown:L.length}; }; })(kList);
kActive=(function(old){ return function(F, mode){ var a=old(F, mode); if(F.pot) a.push(['pot', 'Pot. '+BF_POT[F.pot][0]]); return a; }; })(kActive);
kReset=(function(old){ return function(F, k){ if(k==='pot') F.pot=0; else old(F, k); }; })(kReset);
function trfRowEl(p, sub, right, small, fn, extra){ var r=el('button','krow n-row'+(extra||'')); r.type='button'; r.innerHTML=pb(p.det)+avatar(p,38)+'<span class="nm"><b class="fit">'+esc18(p.n)+'</b><small class="fit">'+flag20(p.nat,20,14)+' '+esc18(sub)+'</small></span><span class="sc"><b>'+right+'</b><small>'+small+'</small></span>'+(folChanged(p.id)?'<i class="n-fdot" title="Nieuw"></i>':(trfFol()[p.id]?'<i class="n-fol" aria-label="Gevolgd">★</i>':'')); r.addEventListener('click', fn); return r; }
kRow=function(p, mode){ var C=CL[p.club], sub=(C?(mode==='bar'?(p.pre===S.club?'Voorcontract getekend':'Aflopend · '+C.n):C.n):'Vrije speler')+' · '+p.age+' jaar'+(p._ok?'':' · wil niet');
  return trfRowEl(p, sub, p.ovr+upMark(p), mode==='bar'?'gratis':(p._pr?eur(p._pr):'gratis'), function(){ trfSheet(p.id, mode); }, p._ok?'':' no'); };
function trfSel(lbl, opts, val, fn){ var g=el('label','n-fsel'), s=el('select',''); g.appendChild(el('span','',lbl)); opts.forEach(function(o){ var op=el('option','',o[0]); op.value=o[1]; if(String(o[1])===String(val)) op.selected=true; s.appendChild(op); }); s.addEventListener('change', function(){ fn(s.value); }); g.appendChild(s); return g; }
kScreen=function(v, mode){ var open=trOpen(), act=kActive(BF, mode);
  var bar=el('div','n-srch'), lab=el('label','n-q'); lab.innerHTML=ico('search',20); var inp=el('input','kq'); inp.type='search'; inp.placeholder='Zoek speler of club'; inp.value=BF.q; inp.setAttribute('aria-label','Zoek speler of club'); var tmo=null;
  inp.addEventListener('input', function(){ clearTimeout(tmo); tmo=setTimeout(function(){ BF.q=inp.value; BF.n=30; render(); var ni=document.querySelector('.kq'); if(ni){ ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); } }, 450); }); lab.appendChild(inp); bar.appendChild(lab);
  var so=el('select','ksort'); so.setAttribute('aria-label','Sorteren'); KSORT.forEach(function(s,i){ var o=el('option','','↕ '+s); o.value=i; if(BF.sort===i) o.selected=true; so.appendChild(o); }); so.addEventListener('change', function(){ BF.sort=+so.value; BF.n=30; render(); }); bar.appendChild(so); v.appendChild(bar); var fbHolder=bar;
  if(mode==='buy'){ var sv=el('div','n-saved'); [['need','Versterkingen'],['young','Talenten'],['cheap','Koopjes'],['all','Alles']].forEach(function(x){ var b=el('button','n-sv kchip'+(BUYF===x[0]?' on':''),x[1]); b.type='button'; b.addEventListener('click', function(){ BUYF=x[0]; BF.n=30; render(); }); sv.appendChild(b); });
    var cur=JSON.stringify(trfCur()); trfSaved().forEach(function(s, i){ var on=JSON.stringify(s.f)===cur && s.b===BUYF, b=el('button','n-sv star'+(on?' on':'')); b.type='button'; b.innerHTML='★ '+esc18(s.n)+'<span class="x" role="button" aria-label="Verwijder '+esc18(s.n)+'">✕</span>';
      b.addEventListener('click', function(e){ if(e.target.classList.contains('x')){ var a=trfSaved(); a.splice(i,1); trfSaveList(a); render(); return; } for(var k in s.f) BF[k]=Array.isArray(s.f[k])?s.f[k].slice():s.f[k]; BUYF=s.b||'all'; BF.n=30; render(); }); sv.appendChild(b); }); v.appendChild(sv); }
  var fb=el('button','kfil n-mf'+(KF_OPEN?' open':'')+(act.length?' on':'')); fb.type='button'; fb.setAttribute('aria-expanded', KF_OPEN?'true':'false'); fb.innerHTML='<span>Filters'+(act.length?' · '+act.length:'')+'</span><i aria-hidden="true">'+(KF_OPEN?'▴':'▾')+'</i>'; fb.setAttribute('aria-label', (KF_OPEN?'Minder filters':'Meer filters')+(act.length?', '+act.length+' actief':'')); fb.addEventListener('click', function(){ KF_OPEN=!KF_OPEN; render(); }); fbHolder.insertBefore(fb, so);
  if(KF_OPEN){ var fp=el('div','n-filt'), set=function(k, num){ return function(x){ BF[k]=num?+x:x; BF.n=30; render(); }; };
    fp.appendChild(trfSel('Leeftijd', BF_AGE.map(function(a,i){ return [a[0],i]; }), BF.age, set('age',1)));
    fp.appendChild(trfSel('Score', BF_RAT.map(function(a,i){ return [a[0],i]; }), BF.rat, set('rat',1)));
    if(mode==='buy') fp.appendChild(trfSel('Prijs', BF_PRICE.map(function(a,i){ return [a[0],i]; }), BF.price, set('price',1)));
    fp.appendChild(trfSel('Potentieel', BF_POT.map(function(a,i){ return [a[0],i]; }), BF.pot||0, set('pot',1)));
    fp.appendChild(trfSel('Competitie', [['Alle','']].concat(CURDB().filter(function(L){ return S.lg[L.id]; }).map(function(L){ return [lgName(L.id), L.id]; })), BF.lg, set('lg')));
    fp.appendChild(trfSel('Nationaliteit', [['Alle','']].concat(natList().map(function(c){ return [natName(c), c]; })), BF.nat, set('nat')));
    var ft=el('div','n-fft'), wb=el('button','n-obtn kwis','Wissen'); wb.type='button'; wb.addEventListener('click', function(){ BF.age=0; BF.rat=0; BF.price=1; BF.lg=''; BF.nat=''; BF.pot=0; BF.pos=[]; BF.q=''; BF.n=30; render(); }); ft.appendChild(wb);
    if(mode==='buy'){ var ob=el('button','n-gbtn sm ksave','★ Opslaan'); ob.type='button'; ob.addEventListener('click', trfSaveNow); ft.appendChild(ob); } fp.appendChild(ft); v.appendChild(fp); }
  var pc=el('div','kchips kposc n-posc'), al=el('button','kchip'+(BF.pos.length?'':' on'),'Alle'); al.type='button'; al.addEventListener('click', function(){ BF.pos=[]; BF.n=30; render(); }); pc.appendChild(al);
  KPOS.forEach(function(c){ var on=BF.pos.indexOf(c)>=0, b=el('button','kchip kp '+c+(on?' on':''),c); b.type='button'; b.setAttribute('aria-pressed', on?'true':'false'); b.addEventListener('click', function(){ var i=BF.pos.indexOf(c); if(i>=0) BF.pos.splice(i,1); else BF.pos.push(c); BF.n=30; render(); }); pc.appendChild(b); }); v.appendChild(pc);
  var r=kList(mode, BF), cl=el('div','kcnt n-willrow'), sw=nSwitch(KWILL, 'Alleen wie wil komen', function(on){ kSetWill(on); BF.n=30; render(); }); sw.querySelector('.n-sw').classList.add('kwill'); cl.appendChild(sw); cl.appendChild(el('span','',kNum(r.total)+' · '+kNum(r.will)+' wil'+(r.will===1?'':'len'))); v.appendChild(cl);
  if(act.length){ var ac=el('div','kact n-chips'); act.forEach(function(a){ var b=nChipX(a[1], function(){ kReset(BF, a[0]); BF.n=30; render(); }); b.classList.add('kchip'); ac.appendChild(b); }); v.appendChild(ac); }
  if(mode==='buy' && !open) v.appendChild(el('p','kmsg','De transferperiode is gesloten: je ziet alleen vrije spelers. Volg spelers om te bieden zodra de markt opengaat.'));
  var L=el('div','klist n-rows'); if(!r.list.length) L.appendChild(el('p','kmsg', KWILL&&r.total?'Niemand die wil komen. Zet "Alleen wie wil komen" uit om iedereen te zien.':'Niets gevonden. Probeer minder filters.'));
  r.list.forEach(function(p){ L.appendChild(kRow(p, mode)); }); v.appendChild(L);
  if(r.shown>r.list.length){ var more=el('button','n-obtn kmore','Meer tonen ('+(r.shown-r.list.length)+')'); more.type='button'; more.addEventListener('click', function(){ BF.n+=30; render(); }); v.appendChild(more); }
  if(mode==='bar') v.appendChild(el('p','kmsg','Vrije spelers teken je meteen, gratis. Een speler met een aflopend contract kun je vanaf de winter een voorcontract geven: hij komt na het seizoen gratis.')); };
/* ---- verkopen ---- */
function trfQuickSell(p){ var best=clubIds().filter(function(id){ return id!==S.club && CL[id].rep>=p.ovr-8; }); var buyer=best.length?CL[pick(best)]:null; if(!buyer){ toast('Geen enkele club wil hem nu'); return; } var amt=Math.round(p.val*(0.78+Math.random()*0.15)/1000)*1000;
  confirmBox('SNEL VERKOPEN?', p.n+' meteen verkopen aan '+buyer.n+' voor '+eur(amt)+'?', function(){ if(CL[S.club].pl.length<=16){ toast('Je kern is te klein om nog te verkopen'); return; } sellPlayer(p.id, buyer.id, amt); render(); }); }
function trSell18(v){ var L=CL[S.club].pl.map(function(k){ return PL[k]; }).filter(function(p){ return p && !p.loanFrom; }).sort(function(a,b){ return b.val-a.val; }), nl=L.filter(function(p){ return S.listed[p.id]; }).length, nb=bidList().length;
  if(nb){ var bb=el('button','n-obtn n-bidsum','Biedingen op je spelers ('+nb+')'); bb.type='button'; bb.addEventListener('click', function(){ TRTAB='offers'; render(); }); v.appendChild(bb); }
  v.appendChild(nHead('Je selectie', nl+' te koop · tik de schakelaar'));
  L.forEach(function(p){ var on=!!S.listed[p.id], r=el('div','n-srow'+(on?' on':'')), t=el('div','t'), nm=el('button','nm'); nm.type='button'; nm.innerHTML='<b class="fit">'+esc18(lastName(p.n))+' · '+p.ovr+'</b><small class="fit">Waarde '+eur(p.val)+(p.ct<=1?' · contract loopt af':'')+'</small>'; nm.addEventListener('click', function(){ OLD_OPEN(p.id); });
    t.insertAdjacentHTML('beforeend', pb(p.det)); t.appendChild(nm); if(on) t.insertAdjacentHTML('beforeend','<b class="ask">'+eur(trfAsk(p))+'</b>');
    var sw=nSwitch(on, '', function(x){ if(x) S.listed[p.id]=1; else delete S.listed[p.id]; save(); render(); }); sw.querySelector('.n-sw').setAttribute('aria-label', 'Te koop: '+p.n); t.appendChild(sw); r.appendChild(t);
    if(on){ var a=el('div','n-ask'); [[2,'Laag'],[1,'Marktwaarde'],[3,'Hoog']].forEach(function(x){ var b=el('button',S.listed[p.id]===x[0]?'on':'',x[1]); b.type='button'; b.addEventListener('click', function(){ S.listed[p.id]=x[0]; save(); render(); }); a.appendChild(b); });
      var q=el('button','qs','Snel verkopen'); q.type='button'; q.addEventListener('click', function(){ trfQuickSell(p); }); a.appendChild(q); r.appendChild(a); r.appendChild(el('p','n-hint',{2:'Lage vraagprijs: meer en snellere biedingen, maar lager.',1:'Rond de marktwaarde: gewone kans op biedingen.',3:'Hoge vraagprijs: hogere biedingen, maar minder vaak.'}[S.listed[p.id]]||'')); }
    v.appendChild(r); }); }
/* ---- biedingen ---- */
var TRF_ST={w:['wacht','w'], y:['ja! tekenen','y'], n:['geweigerd','n'], x:['verlopen','n'], ok:['aanvaard','ok'], cy:['tegenbod aanvaard','ok'], cr:['tegenbod geweigerd','n']};
function trOffers18(v){ var L=bidList(), open=trOpen(); v.appendChild(nHead('Ontvangen','op jouw spelers'));
  if(!L.length) v.appendChild(el('p','kmsg', open?'Geen biedingen op dit moment. Zet spelers te koop bij Verkopen om interesse te wekken.':'Buiten een transferperiode komen er geen biedingen. Volgende periode: '+nextWinTxt()+'.'));
  L.forEach(function(o){ var p=PL[o.pid], s=bidSnap(o), C=CL[o.club], r=el('button','n-orow bidtab'); r.type='button'; r.innerHTML=pb(p.det)+'<span class="nm"><b class="fit">'+esc18((o.last?'Last minute: ':'')+C.n+' wil '+lastName(p.n))+'</b><small class="fit">'+esc18('pot. '+s.pt+' · '+s.g+' jaar · waarde '+eur(s.v))+'</small></span><b class="amt '+bidCls(s)+'">'+eur(o.amt)+'</b>'; r.addEventListener('click', function(){ openBidBox(o); }); v.appendChild(r); });
  if(!open && (S.interest||[]).length){ v.appendChild(nHead('Interesse','bieden bij de opening')); S.interest.forEach(function(x){ var p=PL[x.pid], C=CL[x.club]; if(!p||!C) return; var r=el('div','n-orow'); r.innerHTML=pb(p.det)+'<span class="nm"><b class="fit">'+esc18(C.n+' volgt '+lastName(p.n))+'</b><small>score '+p.ovr+'</small></span>'; v.appendChild(r); }); }
  v.appendChild(nHead('Verstuurd','jouw biedingen')); var M=trfHist().slice().reverse(); if(!M.length) v.appendChild(el('p','kmsg','Je hebt deze transferperiode nog niet geboden. Tik bij Kopen op een speler om te bieden.'));
  M.forEach(function(b){ var p=PL[b.pid]; if(!p) return; var C=CL[b.c], st=TRF_ST[b.st]||TRF_ST.w, r=el('div','n-orow sent'), nm=el('button','nm'); nm.type='button'; nm.innerHTML='<b class="fit">'+esc18(p.n)+'</b><small class="fit">'+esc18((C?C.n:'')+' · '+eur(b.amt))+'</small>'; nm.addEventListener('click', function(){ trfSheet(p.id,'buy'); });
    r.insertAdjacentHTML('beforeend', pb(p.det)); r.appendChild(nm); var lb=el(b.st==='y'?'button':'span','n-st '+st[1],st[0]); if(b.st==='y'){ lb.type='button'; lb.addEventListener('click', function(){ trfSignSent(b); }); } r.appendChild(lb); v.appendChild(r); }); }
/* ---- huren ---- */
function loanCands(){ var ts=teamStr(S.club), memo={}; return Object.keys(PL).map(function(k){ return PL[k]; }).filter(function(p){ if(!p.club || p.club===S.club || p.loanFrom || p.nto || p.age>30 || p.ovr<ts-6 || !willJoin(p)) return false; var C=CL[p.club]; if(!C) return false; if(!memo[p.club]) memo[p.club]=lineupOf(p.club); return memo[p.club].indexOf(p.id)<0; }).sort(function(a,b){ return b.ovr-a.ovr; }).slice(0,30); }
function loanFee(p){ return Math.round(p.val*0.08/1000)*1000; }
function trLoans18(v){ var me=CL[S.club], open=trOpen(); v.appendChild(nHead('Huurspelers','voor één seizoen'));
  if(!open) v.appendChild(el('p','kmsg','Huren kan alleen in een transferperiode. Volgende: '+nextWinTxt()+'.')); else { var L=loanCands(); if(!L.length) v.appendChild(el('p','kmsg','Geen geschikte huurspelers gevonden.')); var box=el('div','n-rows'); L.forEach(function(p){ box.appendChild(trfRowEl(p, CL[p.club].n+' · '+p.age+' jaar', p.ovr+upMark(p), 'huur '+eur(loanFee(p)), function(){ trfSheet(p.id,'loan'); })); }); v.appendChild(box); }
  var inn=me.pl.filter(function(pid){ return PL[pid].loanFrom; }), out=Object.keys(PL).filter(function(k){ return PL[k].loanFrom===S.club && PL[k].club!==S.club; });
  v.appendChild(nHead('Gehuurd', inn.length?inn.length+' speler'+(inn.length>1?'s':''):'niemand')); inn.forEach(function(pid){ var p=PL[pid]; v.appendChild(trfRowEl(p, 'van '+CL[p.loanFrom].n, String(p.ovr), p.optPrice?'optie '+eur(p.optPrice):'tot einde seizoen', function(){ OLD_OPEN(pid); })); });
  v.appendChild(nHead('Uitgeleend', out.length?out.length+' speler'+(out.length>1?'s':''):'niemand')); out.forEach(function(pid){ var p=PL[pid]; v.appendChild(trfRowEl(p, 'bij '+CL[p.club].n, p.ovr+upMark(p), 'terug na het seizoen', function(){ OLD_OPEN(pid); })); });
  v.appendChild(el('p','kmsg','Uitlenen doe je via de kaart van je eigen speler. Uitgeleende spelers groeien sneller door speeltijd.')); }
/* ---- volglijst ---- */
function trFollow(v){ var F=trfFol(), ids=Object.keys(F).filter(function(k){ return PL[k] && PL[k].club!==S.club; }); v.appendChild(nHead('Volglijst', ids.length+' speler'+(ids.length===1?'':'s')));
  if(!ids.length) v.appendChild(el('p','kmsg','Je volgt nog niemand. Tik in een spelersblad op Volgen: een stip verschijnt als zijn prijs zakt of als hij transfervrij wordt.'));
  ids.sort(function(a,b){ return (folChanged(b)?1:0)-(folChanged(a)?1:0) || PL[b].ovr-PL[a].ovr; }).forEach(function(k){ var p=PL[k], ch=folChanged(k), C=CL[p.club]; v.appendChild(trfRowEl(p, (C?C.n:'Vrije speler')+' · '+p.age+' jaar'+(ch?' · '+(ch==='vrij'?'nu transfervrij!':'prijs gezakt'):''), String(p.ovr), p.club?eur(dealPrice(p)):'gratis', function(){ trfSheet(k, p.club?'buy':'bar'); }, ch?' new':'')); }); }
/* ---- hoofdscherm ---- */
function trfWinTxt(){ var W=winInfo(); if(!W.open) return 'Markt dicht · volgende: '+nextWinTxt(); return (W.name.charAt(0).toUpperCase()+W.name.slice(1))+' open'+(W.deadline?' · DEADLINEDAG!':' · tot speelronde '+W.end); }
rTrf=function(v){ if(TRF18.indexOf(TRTAB)<0) TRTAB='buy'; var nb=bidList().length+trfSent().filter(function(b){ return b.st==='y'; }).length, nf=folDots(), w=el('div','n-trf');
  w.appendChild(nPills([['buy','Kopen'],['sell','Verkopen'],['offers','Biedingen',nb||''],['loans','Huren'],['bargain','Vrije spelers'],['follow','Volglijst',nf||'']], TRTAB, function(k){ TRTAB=k; KF_OPEN=false; render(); }, 'n-trtabs'));
  var ws=el('div','n-win'+(trOpen()?' open':'')); ws.innerHTML='<span class="fit">'+esc18(trfWinTxt())+'</span><b>Budget '+eur(S.money)+'</b>'; w.appendChild(ws);
  ({buy:trBuy, sell:trSell18, offers:trOffers18, loans:trLoans18, bargain:trBargain, follow:trFollow})[TRTAB](w); v.appendChild(w);
  var cur=w.querySelector('.n-trtabs .on'); if(cur && cur.scrollIntoView) try{ cur.scrollIntoView({block:'nearest', inline:'center'}); }catch(e){} };
/* ---- spelersblad ---- */
function trfOwnAt(p){ var me=CL[S.club].pl.map(function(k){ return PL[k]; }).filter(Boolean), s=me.filter(function(q){ return q.det===p.det; }); if(!s.length) s=me.filter(function(q){ return q.pos===p.pos; }); return s.sort(function(a,b){ return b.ovr-a.ovr; })[0]||null; }
function trfStars(p){ var known=p.club===S.club || !!S.scouted[p.id] || S.fac.scout>=4, r=String(potRange(p)).split(' - '), mid=r.length>1?(+r[0]+ +r[1])/2:+r[0]||p.pot, n=mid>=88?5:mid>=82?4:mid>=75?3:mid>=68?2:1, h='';
  for(var i=0;i<5;i++) h+='<i class="'+(known&&i<n?'on':'')+'">★</i>'; return {h:h, known:known, txt:known?'potentieel '+potRange(p):'nog niet gescout'}; }
function trfValChart(p){ var a=vhList(p.id).concat([p.val]); if(a.length<2) return '<p class="n-vnone">Waarde '+eur(p.val)+' · nog geen eerdere seizoenen</p>';
  var mx=Math.max.apply(null,a), mn=Math.min.apply(null,a), W=300, H=64, pts=a.map(function(v,i){ return [Math.round(12+i*(W-24)/(a.length-1)), Math.round(H-10-(mx===mn?0.5:(v-mn)/(mx-mn))*(H-22))]; }), up=a[a.length-1]>=a[0];
  return '<svg viewBox="0 0 '+W+' '+H+'" class="n-vch" role="img" aria-label="Waardeverloop"><polyline points="'+pts.map(function(q){ return q.join(','); }).join(' ')+'" fill="none" stroke="'+(up?'#2bd46b':'#ff8a7a')+'" stroke-width="3" stroke-linejoin="round"/>'+pts.map(function(q,i){ return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(i===pts.length-1?5:3.5)+'" fill="'+(i===pts.length-1?'#f3d27a':'#a9b4ba')+'"/>'; }).join('')+'</svg><div class="n-vlb"><span>'+(S.season-a.length+1)+': '+eur(a[0])+'</span><span>nu: '+eur(p.val)+'</span></div>'; }
function trfSheet(pid, mode){ var p=PL[pid]; if(!p) return; if(p.club===S.club){ OLD_OPEN(pid); return; } if(trfFol()[pid]) folSeen(pid); var pct=null;
  nSheet(function(b){ var C=CL[p.club], I=buyInfo(p), ok=willJoin(p), st=trfStars(p), own=trfOwnAt(p), open=trOpen();
    var hd=el('div','n-ph'); hd.innerHTML='<span class="c">'+fcard(p,104)+'</span><div class="i"><h3 class="fit">'+esc18(p.n)+'</h3><p class="fit">'+esc18(C?C.n:'Vrije speler')+'</p><p class="fit n-natl">'+flag20(p.nat,24,16)+' '+esc18(natName(p.nat))+'</p><p class="fit">'+p.age+' jaar · '+p.det+' · pot. '+esc18(String(potRange(p)))+'</p><p class="fit">Waarde '+eur(p.val)+(C?' · contract '+p.ct+' jaar':'')+'</p><p class="'+(ok?'ok':'no')+'">'+(ok?'✓ Wil naar je club komen':'✖ Wil niet: je club is nog te klein')+'</p></div>'; b.appendChild(hd);
    var sc=el('div','n-scout'); sc.innerHTML='<span class="l">Scoutrapport</span><span class="st'+(st.known?'':' grey')+'" aria-label="'+esc18(st.txt)+'">'+st.h+'</span><small>'+esc18(st.txt)+'</small>';
    if(typeof canScout==='function' && canScout(p)){ var scc=Math.round(25000*ERA_().eco), sb=el('button','n-sbtn o',(S.scouted[pid]?'Opnieuw scouten':'Scouten')+' · '+eur(scc)); sb.type='button'; sb.addEventListener('click', function(){ if(S.money<scc){ toast('Te weinig geld'); return; } S.money-=scc; if(typeof scoutOne==='function') scoutOne(pid); else S.scouted[pid]=1; save(); nSheetRedo(); }); sc.appendChild(sb); } b.appendChild(sc);
    var A=attrsOf(p), O=own?attrsOf(own):null, cmp=el('div','n-cmp'); cmp.innerHTML='<div class="h"><b>Vergelijking</b><span class="fit">'+(own?'met '+esc18(lastName(own.n))+' ('+own.det+' · '+own.ovr+')':'geen eigen speler op '+p.det)+'</span></div>'+[['Score',p.ovr,own&&own.ovr],['Snelheid',A[0],O&&O[0]],['Passing',A[1],O&&O[1]],['Schieten',A[2],O&&O[2]],['Tackelen',A[3],O&&O[3]],['Uithouding',A[4],O&&O[4]]].map(function(r){ var d=r[2]==null?null:r[1]-r[2]; return '<div class="r"><span>'+r[0]+'</span><i><em style="width:'+clamp(r[1],0,99)+'%"></em>'+(r[2]!=null?'<u style="left:'+clamp(r[2],0,99)+'%"></u>':'')+'</i><b>'+r[1]+'</b><small class="'+(d==null?'':d>0?'up':d<0?'dn':'eq')+'">'+(d==null?'':(d>0?'+':'')+d)+'</small></div>'; }).join(''); b.appendChild(cmp);
    var vc=el('div','n-val'); vc.innerHTML='<div class="h"><b>Waardeverloop</b></div>'+trfValChart(p); b.appendChild(vc);
    var box=el('div','n-bidb'), row=el('div','n-brow'), fol=el('button','n-obtn',trfFol()[pid]?'★ Gevolgd':'☆ Volgen'); fol.type='button'; fol.setAttribute('aria-pressed', trfFol()[pid]?'true':'false'); fol.addEventListener('click', function(){ folToggle(pid); nSheetRedo(); render(); });
    var sent=trfSent().filter(function(x){ return x.pid===pid; })[0], half=myLeague().round>=Math.round(myLeague().fx.length/2)-1;
    var gb=function(txt, fn, dis){ var q=el('button','n-gbtn',txt); q.type='button'; if(dis) q.disabled=true; q.addEventListener('click', fn); return q; };
    if(!C){ box.innerHTML='<b class="amt">Gratis</b><p>Loon '+eur(I.wage)+' per week, 3 jaar · budget '+eur(S.money)+'</p>'; row.appendChild(gb('Tekenen', function(){ if(!ok){ toast(p.n+' wil niet naar je club'); return; } nSheetClose(); buyPlayer(pid, 0, I.wage, 3); render(); }, !ok)); }
    else if(mode==='loan' && open){ var fee=loanFee(p); box.innerHTML='<b class="amt">Huur '+eur(fee)+'</b><p>Tot het einde van het seizoen · loon betaalt '+esc18(C.n)+' deels · budget '+eur(S.money)+'</p>'; row.appendChild(gb('Huren', function(){ if(S.money<fee){ toast('Te weinig geld'); return; } if(!ok){ toast(p.n+' heeft geen interesse'); return; } nSheetClose(); loanIn(pid, fee, null); render(); }, S.money<fee||!ok)); }
    else if(sent && (sent.st==='w'||sent.st==='y')){ box.innerHTML='<b class="amt">'+eur(sent.amt)+'</b><p>'+(sent.st==='w'?'Bod verstuurd: '+esc18(C.n)+' antwoordt na de volgende speelronde.':'Akkoord! Teken voor het verloopt.')+'</p>'; if(sent.st==='y') row.appendChild(gb('Tekenen', function(){ nSheetClose(); trfSignSent(sent); }, S.money<sent.amt)); }
    else if(!open){ box.innerHTML='<b class="amt">Markt dicht</b><p>Bieden kan in de volgende transferperiode ('+esc18(nextWinTxt())+'). Volg hem, dan zie je meteen of zijn prijs zakt.</p>';
      if(p.ct<=1 && half && p.pre!==S.club){ row.appendChild(gb('Voorcontract', function(){ if(!ok){ toast(p.n+' heeft geen interesse'); return; } p.pre=S.club; p.preWage=I.wage; S.inbox.unshift({t:'Voorcontract met '+p.n, d:'Hij komt na het seizoen gratis over.', w:S.week}); save(); toast(p.n+' komt na het seizoen'); nSheetRedo(); render(); }, !ok)); } }
    else if(negOf(pid).co){ var N=negOf(pid); box.innerHTML='<div class="t"><b class="amt">'+eur(N.co)+'</b><b class="ch md">tegenbod</b></div><p class="cq">'+esc18(C.n)+': “Voor '+eur(N.co)+' is hij van jou.”</p><p>Budget '+eur(S.money)+' · bod '+N.n+' van 3</p>'+(S.money<N.co?'<p class="n-warn">Te weinig budget voor dit tegenbod.</p>':''); row.appendChild(gb('Aanvaarden', function(){ trfCounterYes(p); }, S.money<N.co||!ok)); var no=el('button','n-obtn n-cno','Nee'); no.type='button'; no.addEventListener('click', function(){ trfCounterNo(p); nSheetRedo(); }); row.appendChild(no); }
    else if(negOf(pid).n>=3){ box.innerHTML='<b class="amt">Gesprek voorbij</b><p>'+esc18(C.n)+' praat niet meer over deze speler. Volgende transferperiode kan je opnieuw bieden.</p>'; }
    else { var dp=dealPrice(p); if(pct===null) pct=clamp(Math.round(dp/p.val*100),50,160); var amtOf=function(){ return Math.round(p.val*pct/100/10000)*10000; };
      box.innerHTML='<div class="t"><b class="amt"></b><b class="ch"></b></div><p>Vraagprijs '+eur(dp)+' · budget '+eur(S.money)+'</p>'; var rng=el('input','n-rng'); rng.type='range'; rng.min=50; rng.max=160; rng.step=1; rng.value=pct; rng.setAttribute('aria-label','Bod'); box.appendChild(rng);
      var lb=el('div','n-rngl'); lb.innerHTML='<span>'+eur(Math.round(p.val*0.5/10000)*10000)+'</span><span>'+eur(Math.round(p.val*1.6/10000)*10000)+'</span>'; box.appendChild(lb); if(TRF_MSG[pid]) box.appendChild(el('p','n-bmsg '+(TRF_MSG[pid].k||''), esc18(TRF_MSG[pid].t))); if(negOf(pid).n) box.appendChild(el('p','n-bcnt','Bod '+(negOf(pid).n+1)+' van 3')); var warn=el('p','n-warn',''); box.appendChild(warn);
      var send=gb('Bod versturen', function(){ var a=amtOf(); if(a>S.money || !ok) return; trfBid(p, a); });
      var upd=function(){ var a=amtOf(), c=Math.round(bidChance(p,a)*100); box.querySelector('.amt').textContent=eur(a); var ch=box.querySelector('.ch'); ch.textContent=c+'% kans'; ch.className='ch '+(c>=70?'hi':c>=35?'md':'lo'); send.disabled=a>S.money||!ok; warn.textContent=!ok?p.n+' wil niet naar je club.':(a>S.money?'Te weinig budget voor dit bod.':''); };
      rng.addEventListener('input', function(){ pct=+rng.value; upd(); }); upd(); row.appendChild(send);
      if(p.ct<=1 && half && p.pre!==S.club && !p.loanFrom){ var pc=el('button','n-obtn','Voorcontract'); pc.type='button'; pc.addEventListener('click', function(){ if(!ok){ toast(p.n+' heeft geen interesse'); return; } p.pre=S.club; p.preWage=I.wage; S.inbox.unshift({t:'Voorcontract met '+p.n, d:'Hij komt na het seizoen gratis over.', w:S.week}); save(); toast(p.n+' komt na het seizoen'); nSheetRedo(); }); row.appendChild(pc); } }
    row.appendChild(fol); box.appendChild(row); b.appendChild(box);
    var mi=el('button','n-link','Volledige spelerskaart'); mi.type='button'; mi.addEventListener('click', function(){ nSheetClose(true); OLD_OPEN(pid); }); b.appendChild(mi); }, 'n-psheet'); }
openPlayer=function(pid){ var p=PL[pid]; if(p && p.club!==S.club && !p.nto){ try{ closeBox(); }catch(e){} trfSheet(pid, p.club?'buy':'bar'); return; } OLD_OPEN(pid); };
quickBuy=function(pid){ try{ closeBox(); }catch(e){} trfSheet(pid, PL[pid]&&PL[pid].club?'buy':'bar'); };
