/* ================= installeerbare app: service worker, updatebalk, installatieknop ================= */
var APP_PROMPT=null, APP_UPD=false;
function appStandalone(){ try{ return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone===true; }catch(e){ return false; } }
window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); APP_PROMPT=e; });
window.addEventListener('appinstalled', function(){ APP_PROMPT=null; toast('Kampioenen is geïnstalleerd als app'); });
function showUpdBar(reg){ var b=$('updBar'); if(!b){ b=el('button',''); b.id='updBar'; b.type='button'; document.body.appendChild(b); }
  b.textContent='Nieuwe versie beschikbaar, tik om bij te werken'; b.classList.remove('hidden');
  b.onclick=function(){ b.textContent='Bijwerken…'; try{ if(S && typeof saveNow==='function'){ clearTimeout(_saveT); _saveT=null; saveNow(); } }catch(e){} APP_UPD=true; var w=reg.waiting; if(w) w.postMessage('skipWaiting'); else location.reload(); }; }
(function(){ if(!('serviceWorker' in navigator) || location.protocol==='file:') return; try{ if(navigator.storage && navigator.storage.persist) navigator.storage.persist(); }catch(e){}
  var reloading=false; navigator.serviceWorker.addEventListener('controllerchange', function(){ if(reloading || !APP_UPD) return; reloading=true; location.reload(); });
  window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js', {scope:'./'}).then(function(reg){
      if(reg.waiting && navigator.serviceWorker.controller) showUpdBar(reg);
      reg.addEventListener('updatefound', function(){ var nw=reg.installing; if(!nw) return; nw.addEventListener('statechange', function(){ if(nw.state==='installed' && navigator.serviceWorker.controller) showUpdBar(reg); }); });
      document.addEventListener('visibilitychange', function(){ if(document.visibilityState==='visible') reg.update().catch(function(){}); });
      setInterval(function(){ reg.update().catch(function(){}); }, 30*60*1000); }).catch(function(){}); }); })();
/* Instellingen: installeren als app */
$('mSet').addEventListener('click', function(){ setTimeout(function(){ var body=$('infoBody'); if(!body) return; body.appendChild(el('h3','','App'));
  if(appStandalone()){ body.appendChild(el('p','muted','Je gebruikt Kampioenen al als app. Je carrières en je trainersprofiel blijven bewaard bij elke update.')); return; }
  if(APP_PROMPT){ var b=el('button','btnb green','Installeer als app'); b.type='button'; b.addEventListener('click', function(){ var pr=APP_PROMPT; APP_PROMPT=null; pr.prompt(); pr.userChoice.then(function(c){ if(c && c.outcome==='accepted') toast('Kampioenen wordt geïnstalleerd'); }).catch(function(){}); }); body.appendChild(b); }
  var p=el('p','muted instx'); p.innerHTML=(APP_PROMPT?'Gaat het niet automatisch? ':'')+'In Chrome: tik op de <b>drie puntjes</b> rechtsboven en kies <b>App installeren</b> (of <b>Toevoegen aan startscherm</b>). Daarna start het spel als een eigen app, ook zonder internet.'; body.appendChild(p); }, 0); });
