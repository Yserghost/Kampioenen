/* ================= rechtop compacter + slepen om te wisselen ================= */
rTeam=(function(old){ return function(v){ old(v); var me=CL[S.club], lu=lineupOf(S.club), F=FORM[me.form||'4-4-2'];
  var pt=v.querySelectorAll('.pitch .tok'); Array.prototype.forEach.call(pt, function(b,i){ if(lu[i]){ b.dataset.k='p'; b.dataset.i=i; b.dataset.pid=lu[i]; } });
  var rest=benchOrder(me, lu), bt=v.querySelectorAll('.bench .tok'); Array.prototype.forEach.call(bt, function(b,i){ if(rest[i]){ b.dataset.k='b'; b.dataset.pid=rest[i]; } });
  Array.prototype.forEach.call(v.querySelectorAll('.tok[data-pid]'), dragify);
  var help=v.querySelector('.teamw p.muted'); if(help) help.textContent= SEL ? 'Tik nu op een tweede speler om te wisselen.' : 'Sleep een speler naar een andere om ze te wisselen, of tik op twee spelers na elkaar. Rode rand: speelt niet op zijn positie.'; }; })(rTeam);
var DRAG=null, NOCLICK=0, DRAG_HOLD=250;
function tokData(b){ return b.dataset.k==='p' ? {k:'p', i:+b.dataset.i, pid:b.dataset.pid} : {k:'b', pid:b.dataset.pid}; }
/* slepen: met een muis na 8 px beweging; met aanraking pas na een korte druk (250 ms) of een duidelijke zijwaartse beweging, zodat verticaal vegen altijd scrolt */
function dragify(b){ b.style.touchAction='pan-y';
  b.addEventListener('click', function(e){ if(Date.now()<NOCLICK){ e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  b.addEventListener('contextmenu', function(e){ e.preventDefault(); });
  b.addEventListener('pointerdown', function(e){ if(e.button!==undefined && e.button!==0) return; dragStop(); var touch=e.pointerType!=='mouse'; DRAG={src:b, x:e.clientX, y:e.clientY, lx:e.clientX, ly:e.clientY, on:false, ghost:null, id:e.pointerId, touch:touch, t:null};
    if(touch){ var d=DRAG; d.t=setTimeout(function(){ if(DRAG===d && !d.on) dragStart(d.lx, d.ly); }, DRAG_HOLD); } }); }
function dragStop(){ if(!DRAG) return; clearTimeout(DRAG.t); if(DRAG.ghost) DRAG.ghost.remove(); DRAG.src.style.opacity=''; Array.prototype.forEach.call(document.querySelectorAll('.tok.dropt'), function(x){ x.classList.remove('dropt'); }); DRAG=null; }
function dragStart(x, y){ var d=DRAG; d.on=true; clearTimeout(d.t); var g=d.src.cloneNode(true); g.className=d.src.className+' ghost'; g.style.cssText='position:fixed;left:0;top:0;transform:none;pointer-events:none;z-index:99;opacity:.9;'; document.body.appendChild(g); d.ghost=g; d.src.style.opacity='.35'; dragMove(x, y); if(typeof buzz==='function') buzz(12); }
function dragMove(x, y){ var g=DRAG.ghost; g.style.left=(x-g.offsetWidth/2)+'px'; g.style.top=(y-g.offsetHeight/2)+'px'; var t=document.elementFromPoint(x,y); t=t&&t.closest?t.closest('.tok[data-pid]'):null; Array.prototype.forEach.call(document.querySelectorAll('.tok.dropt'), function(q){ if(q!==t) q.classList.remove('dropt'); }); if(t && t!==DRAG.src) t.classList.add('dropt'); }
document.addEventListener('pointermove', function(e){ if(!DRAG || e.pointerId!==DRAG.id) return; DRAG.lx=e.clientX; DRAG.ly=e.clientY; var dx=e.clientX-DRAG.x, dy=e.clientY-DRAG.y;
  if(!DRAG.on){ if(DRAG.touch){ if(Math.abs(dx)>14 && Math.abs(dx)>Math.abs(dy)*1.5) dragStart(e.clientX, e.clientY); else if(Math.hypot(dx,dy)>10){ dragStop(); return; } } else if(Math.hypot(dx,dy)>8) dragStart(e.clientX, e.clientY); }
  if(DRAG && DRAG.on){ e.preventDefault(); dragMove(e.clientX, e.clientY); } }, {passive:false});
document.addEventListener('touchmove', function(e){ if(DRAG && DRAG.on) e.preventDefault(); }, {passive:false});
function endDrag(e){ if(!DRAG) return; var d=DRAG; if(e.pointerId!==undefined && e.pointerId!==d.id) return; clearTimeout(d.t); if(!d.on){ DRAG=null; return; } NOCLICK=Date.now()+350; var t=document.elementFromPoint(e.clientX,e.clientY); t=t&&t.closest?t.closest('.tok[data-pid]'):null; dragStop();
  if(t && t!==d.src){ var a=tokData(d.src), b=tokData(t); SEL=a; pickTok(b); } else { SEL=null; render(); } }
document.addEventListener('pointerup', endDrag); document.addEventListener('pointercancel', function(e){ if(DRAG && (e.pointerId===undefined || e.pointerId===DRAG.id)) dragStop(); });
