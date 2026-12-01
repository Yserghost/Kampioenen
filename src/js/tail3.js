/* ================= KOPPELING ================= */
$('mPlay').addEventListener('click', renderSlots);
$('mMuseum').addEventListener('click', function(){ var L=slotList(), h='<h3>Museum</h3>'; if(!L.length) h+='<p class="muted">Nog geen carri\u00e8res.</p>'; L.forEach(function(s){ var o=null; try{ o=JSON.parse(localStorage.getItem('kampioenen_'+s.id)); }catch(e){} var hs=o&&o.S&&o.S.hist||[]; h+='<p><b>'+s.club+'</b> ('+s.era+'): '+hs.length+' seizoenen, '+hs.filter(function(x){ return x.pos===1; }).length+' titels</p>'; }); showInfo('MUSEUM', h); });
$('mSet').addEventListener('click', function(){ showInfo('INSTELLINGEN','<h3>Volledig scherm</h3><p class="muted">Verbergt de balken van de browser. Werkt het best als je het spel op een eigen pagina opent in plaats van in de chat.</p><div class="ttabs" id="setFs"></div>'); var b=el('button','','Volledig scherm aan/uit'); b.type='button'; b.setAttribute('aria-pressed','true'); b.addEventListener('click', function(){ var d=document, e=d.documentElement; try{ if(d.fullscreenElement){ d.exitFullscreen(); } else if(e.requestFullscreen){ e.requestFullscreen().catch(function(){ toast('Volledig scherm is hier niet toegestaan'); }); } else toast('Volledig scherm wordt niet ondersteund'); }catch(x){ toast('Volledig scherm is hier niet toegestaan'); } }); $('setFs').appendChild(b); });
$('mAbout').addEventListener('click', function(){ showInfo('OVER','<h3>Kampioenen</h3><p>Een voetbalmanager voor eigen gebruik, met echte clubs en spelers van verschillende seizoenen. Kies een seizoen, neem een club over en leid ze naar de titel. Wedstrijden speel je zelf of laat je simuleren.</p>'); });
Array.prototype.forEach.call(document.querySelectorAll('[data-back]'), function(b){ b.addEventListener('click', function(){ showScr(b.getAttribute('data-back')); }); });
$('gBack').addEventListener('click', back);
$('gGo').addEventListener('click', function(){ if(SCR==='search'){ PAGE=0; FILT._ok=1; go('results'); } else doNext(); });
function openDrawer(){ var d=$('drawer'); d.innerHTML=''; var x=el('button','x','\u2716'); x.type='button'; x.setAttribute('aria-label','Sluiten'); x.addEventListener('click', closeDrawer); d.appendChild(x);
  [['dash','Dashboard'],['team','Team management'],['roles','Spelersrollen'],['train','Trainen'],['youth','Jeugdacademie'],['trf','Transfermarkt'],['search','Spelers zoeken'],['sched','Schema'],['table','Competitie'],['stats','Spelersstats'],['world','Wereldcompetities'],['coef','Co\u00ebffici\u00ebnten'],['scouts','Scouts'],['editor','Editor'],['club','Club en financi\u00ebn'],['trophy','Trofee\u00ebnkamer'],['inbox','Nieuws en berichten'],['_menu','Naar het hoofdmenu']].forEach(function(r){ var b=el('button','',r[1]); b.type='button'; b.addEventListener('click', function(){ closeDrawer(); if(r[0]==='_menu'){ save(); showScr('sMenu'); return; } HIST=[]; SCR=r[0]; render(); }); d.appendChild(b); });
  d.classList.remove('hidden'); $('scrim').classList.remove('hidden'); }
function closeDrawer(){ $('drawer').classList.add('hidden'); $('scrim').classList.add('hidden'); }
$('gMenu').addEventListener('click', openDrawer); $('scrim').addEventListener('click', closeDrawer);
$('mBox').addEventListener('click', function(e){ if(e.target===$('mBox')) closeBox(); });
window.__K={get S(){ return S; }, get CL(){ return CL; }, get PL(){ return PL; }, newGame:newGame, simMatch:simMatch, playRound:playRound, myFixture:myFixture, render:render, go:go, teamStr:teamStr, openPlayer:openPlayer, openBid:openBid, openMatch:openMatch, renderSlots:renderSlots, load:load, slotList:slotList, doNext:doNext, simUntil:simUntil, winInfo:winInfo, loanIn:loanIn, loanOut:loanOut, bigDeal:bigDeal, editPlayer:editPlayer, simOne:simOne, _dbg:{save:function(){ saveNow(); }, ai:function(){ aiTransfers(); }, off:function(){ incomingOffers(); }, chk:function(){ checkSpecials(); }, wk:function(){ weekly(null); }, nosave:function(b){ NOSAVE=b; }}};
var _rz=null; window.addEventListener('resize', function(){ clearTimeout(_rz); _rz=setTimeout(function(){ if(S && !document.getElementById('sGame').classList.contains('hidden')) render(); }, 250); });
migrateOld(); showScr('sMenu');
})();
</script>
</body>
</html>
