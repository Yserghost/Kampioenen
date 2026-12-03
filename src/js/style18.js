/* ================= Versie 14: nieuwe stijl, deel A: bouwstenen =================
   Vaste kleuren (teal/antraciet en goud, clubkleur alleen in het logo), spelerskaarten als SVG (fcard),
   halfrealistische avatars (avatar), tekst die altijd past (fitText + SHORT), blad, lade, pillen, chips en schakelaar. */

/* ---------- korte namen: alleen als de volle naam niet past ---------- */
var SHORT={'Borussia Mönchengladbach':'Gladbach','Wolverhampton Wanderers':'Wolves','Paris Saint-Germain':'PSG','Manchester United':'Man United','Manchester City':'Man City','Tottenham Hotspur':'Tottenham','Brighton & Hove Albion':'Brighton','Brighton':'Brighton','West Ham United':'West Ham','Newcastle United':'Newcastle','Nottingham Forest':'Forest','Sheffield Wednesday':'Sheff. Wed.','Sheffield United':'Sheff. Utd','Queens Park Rangers':'QPR','West Bromwich Albion':'West Brom','Crystal Palace':'Palace','Leicester City':'Leicester','Borussia Dortmund':'Dortmund','Bayern München':'Bayern','FC Bayern München':'Bayern','Bayer Leverkusen':'Leverkusen','Eintracht Frankfurt':'Frankfurt','VfB Stuttgart':'Stuttgart','RB Leipzig':'Leipzig','TSG Hoffenheim':'Hoffenheim','Atlético Madrid':'Atlético','Athletic Bilbao':'Athletic','Real Sociedad':'Sociedad','Olympique Lyonnais':'Lyon','Olympique de Marseille':'Marseille','Stade Rennais':'Rennes','Girondins de Bordeaux':'Bordeaux','AS Saint-Étienne':'Saint-Étienne','Internazionale':'Inter','Sporting CP':'Sporting','SL Benfica':'Benfica','Union Saint-Gilloise':'Union SG','Royale Union Saint-Gilloise':'Union SG','Sint-Truidense VV':'STVV','Oud-Heverlee Leuven':'OH Leuven','KV Mechelen':'Mechelen','KRC Genk':'Genk','KAA Gent':'Gent','RSC Anderlecht':'Anderlecht','Royal Antwerp FC':'Antwerp','Cercle Brugge':'Cercle','Zulte Waregem':'Zulte W.','Standard Luik':'Standard','Sporting Charleroi':'Charleroi','Galatasaray':'Galatasaray','Fenerbahçe':'Fenerbahçe','Kvaratskhelia':'Kvara','Schweinsteiger':'Schweini','Oxlade-Chamberlain':'Oxlade','Alexander-Arnold':'Trent','Aubameyang':'Auba','Mkhitaryan':'Mkhitaryan','Lewandowski':'Lewandowski','Hojbjerg':'Højbjerg','Gvardiol':'Gvardiol','Ibrahimović':'Ibra','Van Nistelrooy':'Van Nistelr.','Diakhon':'Diakhon'};
var SHORT_PFX=/^(1\. FC|FC|KRC|KAA|KV|KVC|KSV|RSC|RFC|RC|RCD|AS|AC|ACF|SSC|SC|SV|VfL|VfB|TSG|Borussia|Real|Olympique|Royal|Royale|CF|CD|UD|SD|SK|FK|NK|GNK|HNK|AEK|PFC|US|AJ|OGC|Stade|Sporting) +/;
var SHORT_SFX=/ +(FC|CF|AFC|SC|BK|FK|IF|CP|SAD|Calcio)$/;
function shortName(n){ n=String(n||''); if(SHORT[n]) return SHORT[n]; var s=n.replace(SHORT_PFX,'').replace(SHORT_SFX,''); if(s!==n && s.length>=4 && !/^(Madrid|Club|United|City|de .*)$/.test(s)) return s; return n; }
function fitSpan(txt, cls, short){ var s=short===undefined?shortName(txt):short; return '<span class="fit'+(cls?' '+cls:'')+'"'+(s && s!==txt?' data-short="'+esc18(s)+'"':'')+'>'+esc18(txt)+'</span>'; }
function esc18(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }
/* tekst laten krimpen tot 14 px, dan de korte naam, dan twee regels; nooit puntjes */
function fitText(root){ var list=(root||document).querySelectorAll('.fit'); for(var i=0;i<list.length;i++){ var e=list[i]; if(!e.clientWidth) continue; if(e.dataset.full){ e.textContent=e.dataset.full; delete e.dataset.full; } e.style.fontSize=''; e.style.whiteSpace=''; e.style.lineHeight=''; e.style.overflowWrap='';
    var f0=parseFloat(getComputedStyle(e).fontSize), f=f0; if(e.scrollWidth<=e.clientWidth+0.5) continue;
    while(e.scrollWidth>e.clientWidth+0.5 && f>14){ f-=0.5; e.style.fontSize=f+'px'; }
    if(e.scrollWidth>e.clientWidth+0.5 && e.dataset.short && !e.children.length){ e.dataset.full=e.textContent; e.textContent=e.dataset.short; f=f0; e.style.fontSize=''; while(e.scrollWidth>e.clientWidth+0.5 && f>14){ f-=0.5; e.style.fontSize=f+'px'; } }
    if(e.scrollWidth>e.clientWidth+0.5){ e.style.whiteSpace='normal'; e.style.lineHeight='1.08'; e.style.overflowWrap='anywhere'; } } }

/* ---------- avatar: halfrealistisch, vaste seed per speler, niets extra in de save ---------- */
var AV_SK=[['#f3cfb3','#d9a988'],['#e9b48f','#c98f6a'],['#c98a5c','#a2683f'],['#a86b45','#7e4b2c'],['#6e4229','#4f2e1a']];
var AV_HC=['#141414','#2a1c12','#4a2f1a','#7a5230','#c9a25a','#8c8c8c'];
var AV_HAIR=['M21 40 C19 20 34 14 42 15 C54 15 61 24 59 40 C57 32 52 27 44 26 C35 26 26 30 21 40Z','M20 42 C17 24 26 13 40 13 C55 13 63 24 60 42 L57 34 C52 26 30 26 23 34Z','M22 36 C24 24 34 19 41 19 C50 19 57 25 58 36 C50 31 30 31 22 36Z','M20 44 C14 30 20 14 34 13 C38 8 50 9 54 14 C64 17 66 32 60 44 C60 34 54 26 40 26 C28 26 21 34 20 44Z','M22 38 C21 27 30 21 40 21 C50 21 59 27 58 38 C54 31 46 29 40 29 C34 29 26 31 22 38Z','M19 46 C15 26 24 12 40 12 C56 12 65 26 61 46 C60 40 58 34 56 31 C50 27 30 27 24 31 C22 34 20 40 19 46Z',''];
var AV_CACHE={}, AV_DEFS={};
function avSeed(p){ return hashS(String(p.id||'')+'|'+String(p.n||'')); }
function avParts(p){ var h=avSeed(p), sk=h%5, hc=(h>>>3)%5, hs=(h>>>6)%7, bd=(h>>>9)%4; if(p.age>=34 && ((h>>>12)%3===0)) hc=5; if(hs===6 && p.age<27) hs=4; return {sk:sk, hc:hc, hs:hs, bd:bd===3?0:bd}; }
/* het gezicht als groep in een vak van 160 x 230 (zelfde als de kaart), defs met vaste id's per combinatie */
function avatarG(p){ var k=avSeed(p), c=AV_CACHE[k]; if(c) return c; var a=avParts(p), sk=AV_SK[a.sk], hc=AV_HC[a.hc], hair=AV_HAIR[a.hs], fid='avs'+a.sk, hid='avh'+a.hc;
  var head='M23 40 C22 24 30 19 40 19 C50 19 58 24 57 40 L56 52 C54 62 47 68 40 68 C33 68 26 62 24 52Z';
  var defs='<defs><radialGradient id="'+fid+'" cx=".38" cy=".42" r=".7"><stop offset="0" stop-color="'+sk[0]+'"/><stop offset=".72" stop-color="'+sk[1]+'"/><stop offset="1" stop-color="'+sk[1]+'"/></radialGradient><linearGradient id="'+hid+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+hc+'" stop-opacity=".78"/><stop offset=".5" stop-color="'+hc+'"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="avshirt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3f8bff"/><stop offset=".6" stop-color="#0a5bd6"/><stop offset="1" stop-color="#05337f"/></linearGradient></defs>';
  var g='<g transform="translate(40 14)">'+defs+'<path d="M4 106 C6 84 24 76 40 76 C56 76 74 84 76 106Z" fill="url(#avshirt)"/><path d="M47 80 C60 84 70 92 74 106 L66 106 C63 96 56 88 47 84Z" fill="#000" opacity=".18"/><path d="M31 75 L40 86 L49 75" fill="none" stroke="#fff" stroke-width="3"/>'+
    '<path d="M33 60 L47 60 L47 78 Q40 82 33 78Z" fill="'+sk[1]+'"/><path d="M33 66 Q40 72 47 66 L47 70 Q40 76 33 70Z" fill="#000" opacity=".15"/><ellipse cx="23" cy="46" rx="4" ry="6" fill="'+sk[0]+'"/><ellipse cx="57" cy="46" rx="4" ry="6" fill="'+sk[1]+'"/><path d="'+head+'" fill="url(#'+fid+')"/>'+
    (a.bd===1?'<path d="M24 50 C26 64 34 68 40 68 C46 68 54 64 56 50 C52 58 46 60 40 60 C34 60 28 58 24 50Z" fill="'+hc+'" opacity=".82"/>':'')+(a.bd===2?'<path d="M25 52 C28 64 35 68 40 68 C45 68 52 64 55 52" fill="'+hc+'" opacity=".28"/>':'')+
    (hair?'<path d="'+hair+'" fill="url(#'+hid+')"/><path d="M28 24 Q36 19 46 21" stroke="#fff" stroke-opacity=".2" stroke-width="2" fill="none"/>':'<ellipse cx="40" cy="25" rx="13" ry="5" fill="#fff" opacity=".14"/>')+
    '<path d="M28 37 Q32 35 37 37" stroke="'+(a.hc===5?'#5a5a5a':hc)+'" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M43 37 Q48 35 52 37" stroke="'+(a.hc===5?'#5a5a5a':hc)+'" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="32.5" cy="42.5" rx="3.2" ry="2.2" fill="#fff"/><ellipse cx="47.5" cy="42.5" rx="3.2" ry="2.2" fill="#fff"/><circle cx="33" cy="42.6" r="1.7" fill="#2a1a10"/><circle cx="48" cy="42.6" r="1.7" fill="#2a1a10"/><path d="M40 44 L38 52 Q40 54 43 52" fill="none" stroke="'+sk[1]+'" stroke-width="1.8" stroke-linecap="round"/><path d="M35 58 Q40 60.5 45 58" stroke="#6b3a2a" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="30" rx="6" ry="3" fill="#fff" opacity=".18"/></g>';
  AV_CACHE[k]=g; return g; }
function avatar(p, sz){ sz=sz||36; return '<span class="n-av" style="width:'+sz+'px;height:'+sz+'px"><svg viewBox="50 24 60 60" width="'+sz+'" height="'+sz+'" aria-hidden="true">'+svgUniq(avatarG(p))+'</svg></span>'; }
/* alle bestaande lijsten krijgen het nieuwe gezichtje */
face=function(p, sz){ return avatar(p, sz||34); };

/* ---------- spelerskaart als SVG ---------- */
var FC_T={gold:['#fff4c8','#ebc35e','#b8862a','#f7dc8f','#3a2a06'], silver:['#f6f8fa','#c9cfd6','#8d959e','#e8ecf0','#22272d'], bronze:['#f6d7bb','#cf9264','#8a5531','#e8b893','#2e1a0c'], talent:['#4a2bb0','#21115e','#0b0626','#6e4df0','#ffffff'], legend:['#ffffff','#f6efd8','#d8c58e','#fffaf0','#3a2a06']};
var FC_SH='M22 8 Q80 -2 138 8 L152 20 L152 184 Q152 198 138 204 L80 226 L22 204 Q8 198 8 184 L8 20 Z';
var FC_CACHE={}, FC_SIZE=0;
function potLow(p){ try{ var r=String(potRange(p)).split(' - '); return +r[0]; }catch(e){ return p.pot||p.ovr; } }
function cardType(p){ if(p.age>=32 && p.ovr>=86) return 'legend'; if(p.age<=21 && potLow(p)>=82 && p.ovr<80) return 'talent'; return p.ovr>=80?'gold':(p.ovr>=70?'silver':'bronze'); }
function cardStats(p){ var a=attrsOf(p), h=hashS(String(p.id)+'d'), dri=clamp(Math.round((a[0]+a[1])/2+((h>>2)&7)-3), 20, 99); return [['SNE',a[0]],['DRI',dri],['SCH',a[2]],['PAS',a[1]],['VER',a[3]],['FYS',a[4]]]; }
function cardName(p){ var n=lastName(p.n); n=SHORT[n]||n; return n.toUpperCase(); }
/* fcard(p, breedte, {pos, tag}): kaart als SVG-tekst, in het geheugen bewaard zodat lange lijsten vlot blijven */
var SVGU=0; function svgUniq(s){ var u='_'+(++SVGU).toString(36); return s.replace(/id="([^"]+)"/g,'id="$1'+u+'"').replace(/url\(#([^)]+)\)/g,'url(#$1'+u+')'); }
function fcard(p, w, o){ return svgUniq(fcard0(p, w, o)); }
function fcard0(p, w, o){ o=o||{}; var t=o.t||cardType(p), pos=o.pos||p.det||p.pos, C=CL[p.club], key=[p.id,p.ovr,pos,t,w,o.tag||'',p.club||'',p.nat].join('|'); var c=FC_CACHE[key]; if(c) return c;
  if(FC_SIZE>600){ FC_CACHE={}; FC_SIZE=0; } var T=FC_T[t], ink=T[4], sp=t==='talent', id='fc'+t, nm=cardName(p), st=cardStats(p), N=NTS&&NTS[p.nat], f1=N?N[2]:'#3a4a54', f2=N?N[3]:'#ffffff', cc1=C&&!C.nt?C.c1:'#3a4a54', cc2=C&&!C.nt?C.c2:'#ffffff', F="Barlow Condensed,Arial Narrow,sans-serif";
  var s='<svg class="fcard" viewBox="0 0 160 230" width="'+w+'" height="'+Math.round(w*230/160)+'" aria-hidden="true"><defs><linearGradient id="g'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+T[0]+'"/><stop offset=".42" stop-color="'+T[1]+'"/><stop offset=".75" stop-color="'+T[2]+'"/><stop offset="1" stop-color="'+T[3]+'"/></linearGradient><pattern id="p'+id+'" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="3" height="8" fill="'+(sp?'#7fd8ff':'#fff')+'" opacity="'+(sp?.1:.16)+'"/></pattern><clipPath id="k'+id+'"><path d="'+FC_SH+'"/></clipPath><linearGradient id="fcshine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'+
    '<path d="'+FC_SH+'" fill="url(#g'+id+')" stroke="'+(sp?'#7fe3ff':'rgba(255,255,255,.7)')+'" stroke-width="2"/><path d="'+FC_SH+'" fill="url(#p'+id+')"/><path d="'+FC_SH+'" transform="translate(80 113) scale(.9) translate(-80 -113)" fill="none" stroke="'+(sp?'#7fe3ff':ink)+'" stroke-opacity="'+(sp?.8:.35)+'" stroke-width="1.5"/>'+avatarG(p)+
    '<text x="30" y="50" text-anchor="middle" font-family="'+F+'" font-weight="800" font-size="36" fill="'+ink+'">'+p.ovr+'</text><text x="30" y="66" text-anchor="middle" font-family="'+F+'" font-weight="800" font-size="14" fill="'+ink+'">'+pos+'</text>'+
    '<g transform="translate(20 74)"><rect width="20" height="13" rx="2" fill="'+f1+'"/><rect y="6.5" width="20" height="6.5" rx="1" fill="'+f2+'"/><rect width="20" height="13" rx="2" fill="none" stroke="rgba(0,0,0,.25)"/></g><path d="M20 92 L40 98 L40 110 Q40 118 30 122 Q20 118 20 110Z" fill="'+cc1+'" stroke="'+cc2+'" stroke-width="1.6"/>'+
    '<path d="M22 142 L138 142" stroke="'+ink+'" stroke-opacity=".35"/><text x="80" y="160" text-anchor="middle" font-family="'+F+'" font-weight="800" font-size="19" fill="'+ink+'" letter-spacing=".5"'+(nm.length>9?' textLength="118" lengthAdjust="spacingAndGlyphs"':'')+'>'+esc18(nm)+'</text><path d="M30 166 L130 166" stroke="'+ink+'" stroke-opacity=".25"/>'+
    st.map(function(x,i){ return '<text x="'+(i%3===0?40:(i%3===1?80:120))+'" y="'+(i<3?183:201)+'" text-anchor="middle" font-family="'+F+'" font-weight="700" font-size="11" fill="'+ink+'"><tspan font-weight="800" font-size="14">'+x[1]+'</tspan> '+x[0]+'</text>'; }).join('')+
    (o.tag?'<rect x="40" y="208" width="80" height="15" rx="7" fill="'+(sp?'#7fe3ff':'#3a2a06')+'"/><text x="80" y="219.5" text-anchor="middle" font-family="'+F+'" font-weight="800" font-size="11" fill="'+(sp?'#0b0626':'#f7dc8f')+'">'+esc18(o.tag)+'</text>':'')+
    (p.ovr>=80?'<g clip-path="url(#k'+id+')"><rect class="shine" x="-60" y="-20" width="50" height="280" fill="url(#fcshine)" transform="rotate(18)"/></g>':'')+'</svg>';
  FC_CACHE[key]=s; FC_SIZE++; return s; }
/* kleurtjes voor balken en cijfers */
function enCol(f){ return f>=80?'#2bd46b':(f>=60?'#f3d27a':'#ff8a7a'); }
function rtCol(r){ return r>=8?'#2bd46b':(r>=6.5?'#f3d27a':'#ff8a7a'); }
function fitOf(p){ return Math.round(p.fit===undefined?100:p.fit); }

/* ---------- bouwstenen ---------- */
function nPills(list, cur, fn, cls){ var w=el('div','n-pills'+(cls?' '+cls:'')); list.forEach(function(x){ var b=el('button',''+(x[0]===cur?' on':'')); b.type='button'; b.innerHTML=x[1]+(x[2]?' <i class="n-cnt">'+x[2]+'</i>':''); b.setAttribute('aria-pressed', x[0]===cur?'true':'false'); b.addEventListener('click', function(){ fn(x[0]); }); w.appendChild(b); }); return w; }
function nChipX(label, onX){ var b=el('button','n-chipx'); b.type='button'; b.innerHTML=esc18(label)+' <span aria-hidden="true">✕</span>'; b.setAttribute('aria-label','Weghalen: '+label); b.addEventListener('click', onX); return b; }
function nSwitch(on, label, fn){ var w=el('label','n-swl'), b=el('button','n-sw'+(on?' on':'')); b.type='button'; b.setAttribute('role','switch'); b.setAttribute('aria-checked', on?'true':'false'); b.setAttribute('aria-label', label); b.addEventListener('click', function(e){ e.preventDefault(); fn(!on); }); w.appendChild(b); if(label) w.appendChild(el('span','',label)); return w; }
function nEdge(cut){ return '<svg class="n-edge" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="0.6,1 99.4,1 99.4,99 '+(cut||5.3)+',99" fill="none" stroke="#c9a24a" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>'; }
function nHead(t, sub){ var h=el('div','n-lh'); h.innerHTML='<b>'+t+'</b>'+(sub?'<span>'+sub+'</span>':''); return h; }
function nCrest(C, sz){ return '<span class="n-crest">'+crest(C, sz||26)+'</span>'; }
/* blad dat van onderen schuift */
var SHEET=null;
function nSheet(build, cls){ nSheetClose(true); var sh=el('div','n-shade'), bx=el('div','n-sheet'+(cls?' '+cls:'')); bx.setAttribute('role','dialog'); bx.innerHTML='<div class="n-grab"></div>'; var x=el('button','n-x'); x.type='button'; x.setAttribute('aria-label','Sluiten'); x.innerHTML=ico('back',20).replace('M15 5l-7 7 7 7','M6 6l12 12M18 6L6 18'); x.addEventListener('click', function(){ nSheetClose(); }); bx.appendChild(x); var body=el('div','n-shb'); bx.appendChild(body);
  sh.addEventListener('click', function(){ nSheetClose(); }); document.body.appendChild(sh); document.body.appendChild(bx); SHEET={sh:sh, bx:bx, body:body, build:build}; build(body); requestAnimationFrame(function(){ sh.classList.add('open'); bx.classList.add('open'); fitText(bx); }); return SHEET; }
function nSheetRedo(){ if(!SHEET) return; SHEET.body.innerHTML=''; SHEET.build(SHEET.body); fitText(SHEET.bx); }
function nSheetClose(now){ if(!SHEET) return; var s=SHEET; SHEET=null; s.sh.classList.remove('open'); s.bx.classList.remove('open'); if(now){ s.sh.remove(); s.bx.remove(); return; } setTimeout(function(){ s.sh.remove(); s.bx.remove(); }, 260); }
handleBack=(function(old){ return function(){ if(SHEET){ nSheetClose(); return true; } return old.apply(this, arguments); }; })(handleBack);

/* ---------- kopbalk en onderbalk ---------- */
var HTITLE={dash:null, team:'Team', tactic:'Team', squad:'Team', roles:'Team', trf:'Transfers', search:'Transfers', results:'Transfers', match:'Wedstrijd', table:'Stand', train:'Trainen', youth:'Jeugd', inbox:'Nieuws', club:'Club', world:'Bekers', scouts:'Scouts', stats:'Statistieken', sched:'Schema', trophy:'Trofeeën', profile:'Profiel', intl:'Interlands', rank:'Ranglijst', contracts:'Contracten', history:'Historiek', coef:'Coëfficiënten', editor:'Editor'};
function trfCount(){ var n=0; try{ n=(typeof bidList==='function'?bidList().length:0)+(S.sent||[]).filter(function(b){ return b.st==='y'; }).length; }catch(e){} return n; }
render=(function(old){ return function(){ old(); if(!S) return; var top=$('gTop'), me=CL[S.club]; if(!top) return; document.body.classList.add('n18');
  var mc=document.querySelector('.gsub .chipm'); if(mc && mc.parentNode && !top.querySelector('.chipm')){ var rt=top.querySelector('.rt'); top.insertBefore(mc, rt); }
  var nm=$('gName'); if(nm){ var t=HTITLE[SCR]; nm.textContent=(t===undefined?(TITLES[SCR]||me.n):(t||me.n)).toUpperCase(); nm.classList.add('fit'); nm.dataset.short=shortName(me.n).toUpperCase(); }
  var gc=$('gCrest'); if(gc) gc.innerHTML=crest(me, 26);
  fitText(document.getElementById('sGame')); }; })(render);
buildNav=(function(old){ return function(){ old(); var nav=$('bnav'); if(!nav || !S || !NARROW()) return; var tabs=navTabs(); Array.prototype.forEach.call(nav.children, function(b, i){ var t=tabs[i]; if(!t) return; if(t[0]==='table'){ var sp=b.querySelector('span'); if(sp) sp.textContent='Stand'; } if(t[0]==='trf'){ var n=trfCount(); if(n) b.insertAdjacentHTML('beforeend','<i class="n-ncnt">'+n+'</i>'); } }); }; })(buildNav);
window.addEventListener('resize', function(){ if(S) setTimeout(function(){ fitText(document.getElementById('sGame')); }, 60); });
