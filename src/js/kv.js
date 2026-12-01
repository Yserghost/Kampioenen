/* ---- opslag in IndexedDB (veel meer ruimte), met geheugenbuffer zodat laden synchroon blijft ---- */
var KV=(function(){ var cache={}, db=null, ready=false, waits=[], DBN='kampioenen', ST='kv';
  function big(k){ return (k.indexOf('kampioenen_s')===0 && k!=='kampioenen_slots') || k==='kampioenen_profile'; }
  function lsGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function lsSet(k,v){ try{ localStorage.setItem(k,v); return true; }catch(e){ return false; } }
  function lsDel(k){ try{ localStorage.removeItem(k); }catch(e){} }
  function put(k,v,ok){ if(!db){ lsSet(k,v); return; } try{ var tx=db.transaction(ST,'readwrite'); tx.objectStore(ST).put(v,k); tx.oncomplete=function(){ if(ok) ok(); }; tx.onerror=function(){ lsSet(k,v); }; }catch(e){ lsSet(k,v); } }
  function finish(){ ready=true; var w=waits; waits=[]; w.forEach(function(f){ try{ f(); }catch(e){} }); }
  function migrate(){ var keys=[]; try{ for(var i=0;i<localStorage.length;i++) keys.push(localStorage.key(i)); }catch(e){} keys.forEach(function(k){ if(!k || !big(k)) return; var v=lsGet(k); if(v===null) return; if(!(k in cache) || k==='kampioenen_profile'){ if(k==='kampioenen_profile' && (k in cache)) return; cache[k]=v; } put(k, cache[k], function(){ if(k!=='kampioenen_profile') lsDel(k); }); }); }
  function init(done){ if(done) waits.push(done); if(typeof indexedDB==='undefined'){ finish(); return; } try{ var r=indexedDB.open(DBN,1); r.onupgradeneeded=function(){ try{ r.result.createObjectStore(ST); }catch(e){} }; r.onerror=function(){ finish(); };
      r.onsuccess=function(){ db=r.result; try{ var tx=db.transaction(ST,'readonly'), req=tx.objectStore(ST).openCursor(); req.onsuccess=function(){ var c=req.result; if(c){ if(!(c.key in cache)) cache[c.key]=c.value; c.continue(); } else { migrate(); finish(); } }; req.onerror=function(){ finish(); }; }catch(e){ finish(); } }; }catch(e){ finish(); } }
  return { get:function(k){ return (k in cache) ? cache[k] : lsGet(k); }, set:function(k,v){ if(big(k)){ cache[k]=v; put(k,v); } else lsSet(k,v); }, del:function(k){ delete cache[k]; if(db){ try{ var tx=db.transaction(ST,'readwrite'); tx.objectStore(ST).delete(k); }catch(e){} } lsDel(k); }, init:init, isReady:function(){ return ready; }, onReady:function(f){ if(ready) f(); else waits.push(f); }, usesIDB:function(){ return !!db; } };
})();
