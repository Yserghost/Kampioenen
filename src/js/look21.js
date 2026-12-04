/* ================= Versie 17: gezichtjes die op de echte spelers lijken =================
   LOOK (src/data/look.js): "naam|NAT|geboortejaar" → code van 4 tekens: huid 1-6, haarkleur z d b l r g, kapsel k h c l x s, baard 0 1 2.
   S.look = {pid: code} (zelf aangepast in de editor) wint van LOOK. Spelers zonder code houden hun gezichtje uit de seed. */
AV_SK.push(['#4f2f1d','#331d10']);            /* zesde, donkerste huidskleur (de eerste vijf blijven zoals ze waren) */
AV_HC.push('#9a4a24');                         /* index 6: rood */
AV_HAIR.push(
  'M17 42 C12 36 12 28 16 24 C14 16 22 9 30 10 C34 5 46 5 50 10 C58 9 66 16 64 24 C68 28 68 36 63 42 C62 34 58 29 54 27 C48 24 32 24 26 27 C22 29 18 34 17 42Z',               /* 7: krullen/afro */
  'M20 40 C18 20 33 13 41 13 C55 13 62 22 60 40 L61 58 C60 66 57 70 55 72 L55 46 C54 34 50 28 41 27 C31 27 26 34 25 46 L25 72 C22 70 20 66 19 58Z', /* 8: lang */
  'M22 38 C21 25 30 19 40 19 C50 19 59 25 58 38 C54 31 46 29 40 29 C34 29 26 31 22 38Z M33 17 C33 10 47 10 47 17 C47 21 33 21 33 17Z'  /* 9: staart/knot */
);
var LK_SK={'1':0,'2':1,'3':2,'4':3,'5':4,'6':5}, LK_HC={z:0,d:2,b:3,l:4,r:6,g:5}, LK_HS={k:0,h:4,c:7,l:8,x:6,s:9}, LK_BD={'0':0,'1':3,'2':1};
var LK_RE=/^[1-6][zdblrg][khclxs][012]$/, LK_MEMO={};
function lookYear(){ var y=S && S.season ? S.season : (ERA_() && ERA_().year) || 2026; return y; }
/* de code van LOOK voor een echte speler: naam, nationaliteit en geboortejaar (± 1 jaar) */
function lookData(p){ if(!p || !p.n || typeof LOOK==='undefined') return ''; var y=lookYear()-p.age, k=p.n+'|'+p.nat+'|'+y, m=LK_MEMO[k]; if(m!==undefined) return m;
  m=LOOK[k]||LOOK[p.n+'|'+p.nat+'|'+(y-1)]||LOOK[p.n+'|'+p.nat+'|'+(y+1)]||''; LK_MEMO[k]=m; return m; }
function lookCode(p){ var o=S && S.look && S.look[p.id]; if(o && LK_RE.test(o)) return o; return lookData(p); }
function lookParts(code, p){ var hc=LK_HC[code[1]]; if(hc===5 && p.age<34) hc=2; return {sk:LK_SK[code[0]], hc:hc, hs:LK_HS[code[2]], bd:LK_BD[code[3]]}; }
var AV_PARTS0=avParts;
avParts=(function(old){ return function(p){ var c=lookCode(p); return c ? lookParts(c, p) : old(p); }; })(avParts);
/* stoppels voor echte spelers: zachter dan de oude baardschaduw (die blijft voor gezichtjes uit de seed) */
avatarG=(function(old){ return function(p){ var g=old(p), a=avParts(p); if(a.bd!==3 || g.indexOf('n-stb')>=0) return g; var at='fill="url(#avs'+a.sk+')"/>', i=g.indexOf(at); if(i<0) return g; i+=at.length;
  var col=a.hc===5?'#6a6a6a':AV_HC[a.hc]; g=g.slice(0,i)+'<path class="n-stb" d="M24 50 C25 62 33 68 40 68 C47 68 55 62 56 50 C54 56 50 59 46 59 Q40 56.5 34 59 C30 59 26 56 24 50Z M34 55 Q40 52.5 46 55 Q40 54 34 55Z" fill="'+col+'" opacity=".26"/>'+g.slice(i); AV_CACHE[avSeed(p)]=g; return g; }; })(avatarG);
/* het geheugen van de gezichtjes kent nu ook de code (anders blijft een aangepast gezicht oud) */
avSeed=(function(old){ return function(p){ var h=old(p), c=lookCode(p); return c ? h+'|'+c+'|'+(c[1]==='g'&&p.age<34?'y':'') : h; }; })(avSeed);
/* ---------- de editor: blad met grote voorbeeldkop en keuzeknoppen ---------- */
var LK_OPT={ sk:[['1','Heel licht'],['2','Licht'],['3','Getint'],['4','Bruin'],['5','Donker'],['6','Heel donker']],
  hc:[['z','Zwart'],['d','Donkerbruin'],['b','Bruin'],['l','Blond'],['r','Rood'],['g','Grijs']],
  hs:[['k','Kort'],['h','Heel kort'],['c','Krullen'],['l','Lang'],['x','Kaal'],['s','Knot']], bd:[['0','Geen baard'],['1','Stoppels'],['2','Volle baard']] };
function lookFromParts(p){ var a=avParts(p), inv=function(o, v, d){ for(var k in o) if(o[k]===v) return k; return d; }; return inv(LK_SK,a.sk,'2')+inv(LK_HC,a.hc,'d')+inv(LK_HS,a.hs,'k')+inv(LK_BD,a.bd,'0'); }
function lookEdit(pid){ var p=PL[pid]; if(!p) return; var cur=lookCode(p)||lookFromParts(p);
  var face=function(code){ var q={id:p.id, n:p.n, age:p.age, nat:p.nat}, o=S.look=S.look||{}, keep=o[pid]; o[pid]=code; var s=avatar(q, 132); if(keep===undefined) delete o[pid]; else o[pid]=keep; return s; };
  nSheet(function(b){ var hd=el('div','n-lkh'); hd.innerHTML='<h3>Uiterlijk</h3><p class="fit">'+esc18(p.n)+'</p>'; b.appendChild(hd);
    var pv=el('div','n-lkpv'); pv.innerHTML=face(cur); b.appendChild(pv);
    var upd=function(){ pv.innerHTML=face(cur); };
    [['sk','Huidskleur',0],['hc','Haarkleur',1],['hs','Kapsel',2],['bd','Baard',3]].forEach(function(g){ b.appendChild(el('b','n-fl',g[1]));
      var row=el('div','n-lkrow n-lk'+g[0]); LK_OPT[g[0]].forEach(function(o){ var x=el('button','n-lkb'+(cur[g[2]]===o[0]?' on':'')); x.type='button'; x.setAttribute('aria-pressed', cur[g[2]]===o[0]?'true':'false'); x.dataset.v=o[0];
        x.innerHTML=(g[0]==='sk'?'<i style="background:'+AV_SK[LK_SK[o[0]]][0]+'"></i>':g[0]==='hc'?'<i style="background:'+AV_HC[LK_HC[o[0]]]+'"></i>':'')+'<span>'+o[1]+'</span>';
        x.addEventListener('click', function(){ cur=cur.slice(0,g[2])+o[0]+cur.slice(g[2]+1); [].forEach.call(row.children, function(c){ var on=c.dataset.v===o[0]; c.classList.toggle('on', on); c.setAttribute('aria-pressed', on?'true':'false'); }); upd(); }); row.appendChild(x); }); b.appendChild(row); });
    var ft=el('div','n-fft2'), std=el('button','n-obtn lkstd', lookData(p)?'Echt uiterlijk':'Standaard'); std.type='button'; std.addEventListener('click', function(){ if(S.look) delete S.look[pid]; save(); nSheetClose(true); render(); });
    var ok=el('button','n-gbtn lkok','Opslaan'); ok.type='button'; ok.addEventListener('click', function(){ S.look=S.look||{}; if(cur===lookData(p)) delete S.look[pid]; else S.look[pid]=cur; save(); nSheetClose(true); try{ closeBox(); }catch(e){} render(); toast('Uiterlijk opgeslagen'); });
    ft.appendChild(std); ft.appendChild(ok); b.appendChild(ft); }, 'n-lksheet'); }
/* knop Uiterlijk bij je eigen spelers (spelerskaart) en in Speler aanpassen */
openPlayer=(function(old){ return function(pid){ old(pid); var p=PL[pid]; if(!p || p.club!==S.club) return; var body=document.getElementById('mBody'); if(!body || body.querySelector('.lkbtn')) return;
  var btns=[].slice.call(body.querySelectorAll('button')), last=btns[btns.length-1], x=el('button','btnb lkbtn','Uiterlijk'); x.type='button'; x.addEventListener('click', function(){ lookEdit(pid); });
  if(last && last.parentNode) last.parentNode.insertBefore(x, last); else body.appendChild(x); }; })(openPlayer);
editPlayer=(function(old){ return function(pid){ old(pid); var body=document.getElementById('mBody'); if(!body || body.querySelector('.lkbtn')) return; var sv=[].slice.call(body.querySelectorAll('button')).find(function(b){ return b.textContent==='Opslaan'; });
  var x=el('button','btnb lkbtn','Uiterlijk'); x.type='button'; x.addEventListener('click', function(){ lookEdit(pid); }); if(sv && sv.parentNode) sv.parentNode.insertBefore(x, sv); else body.appendChild(x); }; })(editPlayer);
migrate=(function(old){ return function(){ old(); if(S.look && typeof S.look!=='object') S.look={}; }; })(migrate);
