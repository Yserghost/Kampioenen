/* ================= rechtop compacter + slepen om te wisselen ================= */
rTeam=(function(old){ return function(v){ old(v); var me=CL[S.club], lu=lineupOf(S.club), F=FORM[me.form||'4-4-2'];
  var pt=v.querySelectorAll('.pitch .tok'); Array.prototype.forEach.call(pt, function(b,i){ if(lu[i]){ b.dataset.k='p'; b.dataset.i=i; b.dataset.pid=lu[i]; } });
  var rest=me.pl.filter(function(pid){ return lu.indexOf(pid)<0; }).sort(function(a,b){ return PL[b].ovr-PL[a].ovr; }), bt=v.querySelectorAll('.bench .tok'); Array.prototype.forEach.call(bt, function(b,i){ if(rest[i]){ b.dataset.k='b'; b.dataset.pid=rest[i]; } });
  Array.prototype.forEach.call(v.querySelectorAll('.tok[data-pid]'), dragify);
  var help=v.querySelector('.teamw p.muted'); if(help) help.textContent= SEL ? 'Tik nu op een tweede speler om te wisselen.' : 'Sleep een speler naar een andere om ze te wisselen, of tik op twee spelers na elkaar. Rode rand: speelt niet op zijn positie.'; }; })(rTeam);
var DRAG=null, NOCLICK=0;
function tokData(b){ return b.dataset.k==='p' ? {k:'p', i:+b.dataset.i, pid:b.dataset.pid} : {k:'b', pid:b.dataset.pid}; }
function dragify(b){ b.style.touchAction='none';
  b.addEventListener('click', function(e){ if(Date.now()<NOCLICK){ e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  b.addEventListener('pointerdown', function(e){ if(e.button!==undefined && e.button!==0) return; DRAG={src:b, x:e.clientX, y:e.clientY, on:false, ghost:null, id:e.pointerId}; });
}
document.addEventListener('pointermove', function(e){ if(!DRAG) return; var dx=e.clientX-DRAG.x, dy=e.clientY-DRAG.y; if(!DRAG.on && Math.hypot(dx,dy)>8){ DRAG.on=true; var g=DRAG.src.cloneNode(true); g.className=DRAG.src.className+' ghost'; g.style.cssText='position:fixed;left:0;top:0;transform:none;pointer-events:none;z-index:99;opacity:.9;'; document.body.appendChild(g); DRAG.ghost=g; DRAG.src.style.opacity='.35'; }
  if(DRAG.on){ e.preventDefault(); var g=DRAG.ghost; g.style.left=(e.clientX-g.offsetWidth/2)+'px'; g.style.top=(e.clientY-g.offsetHeight/2)+'px'; var t=document.elementFromPoint(e.clientX,e.clientY); t=t&&t.closest?t.closest('.tok[data-pid]'):null; Array.prototype.forEach.call(document.querySelectorAll('.tok.dropt'), function(x){ if(x!==t) x.classList.remove('dropt'); }); if(t && t!==DRAG.src) t.classList.add('dropt'); } }, {passive:false});
function endDrag(e){ if(!DRAG) return; var d=DRAG; DRAG=null; if(!d.on) return; NOCLICK=Date.now()+350; if(d.ghost) d.ghost.remove(); d.src.style.opacity=''; var t=document.elementFromPoint(e.clientX,e.clientY); t=t&&t.closest?t.closest('.tok[data-pid]'):null; Array.prototype.forEach.call(document.querySelectorAll('.tok.dropt'), function(x){ x.classList.remove('dropt'); });
  if(t && t!==d.src){ var a=tokData(d.src), b=tokData(t); SEL=null; SEL=a; pickTok(b); } else { SEL=null; render(); } }
document.addEventListener('pointerup', endDrag); document.addEventListener('pointercancel', function(){ if(DRAG){ if(DRAG.ghost) DRAG.ghost.remove(); DRAG.src.style.opacity=''; DRAG=null; } });
