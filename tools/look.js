// Uiterlijk van echte spelers (LOOK) in src/data/look.js.
// Gebruik: node tools/look.js list <SET> [LIGA] [minScore]  → spelers per club om in te vullen (met wat al gekend is)
//          node tools/look.js todo                          → hoeveel spelers van de doelgroep nog leeg zijn, per set
//          node tools/look.js apply                         → schrijft src/data/look.js uit tools/look/<SET>.txt
// Kennis: tools/look/<SET>.txt, één regel per club: "Clubnaam|Naam=code;Naam=code" (alleen spelers die je echt kent).
// Code van 4 tekens: huid 1-6 (licht → donker), haarkleur z=zwart d=donkerbruin b=bruin l=blond r=rood g=grijs,
//   kapsel k=kort h=heel kort/gemillimeterd c=krullen/afro l=lang x=kaal s=staart/knot, baard 0=geen 1=stoppels 2=vol.
// Sleutel in LOOK: "naam|NAT|geboortejaar" (geboortejaar = jaar van het tijdperk − leeftijd), naam als in de data.
const fs=require('fs'), vm=require('vm'), path=require('path');
const D=path.join(__dirname,'..','src','data'), P=path.join(__dirname,'look');
const YEAR={DB97:1997,DBW97:1997,DB05:2005,DBW05:2005,DBX05:2005,DB14:2014,DBW14:2014,DBX14:2014,DB:2025,DBW:2025,DBX:2025,DBE:2025,DBE97:1997,DBE05:2005,DBE14:2014,DB26:2026,DBW26:2026,DBX26:2026,DBE26:2026};
const RE=/^[1-6][zdblrg][khclxs][012]$/;
function loadFile(f){ const src=fs.readFileSync(path.join(D,f),'utf8'), ctx={}; vm.createContext(ctx); vm.runInContext(src.replace(/^var (\w+)=/mg,'this.$1='), ctx); return ctx; }
function sets(){ const out={}; fs.readdirSync(D).filter(f=>/\.js$/.test(f) && f!=='look.js').forEach(f=>{ const ctx=loadFile(f); Object.keys(ctx).forEach(k=>{ const v=ctx[k]; if(Array.isArray(v) && v[0] && v[0].c && YEAR[k]) out[k]={file:f, val:v}; }); }); return out; }
function ctyOf(L){ return L.cty||L.id.slice(0,3); } function tierOf(L){ return L.tier||(/\d/.test(L.id)?+L.id.match(/\d/)[0]:1); }
function players(c, L){ return (c[6]||'').split(',').filter(Boolean).map(s=>{ const f=s.split('/'); return {n:f[0], pos:f[1], age:+f[2], ovr:+f[3], nat:f[4]||ctyOf(L)}; }); }
function know(set){ const f=path.join(P,set+'.txt'), m={}; if(!fs.existsSync(f)) return m; fs.readFileSync(f,'utf8').split('\n').forEach((l,i)=>{ l=l.trim(); if(!l || l[0]==='#') return; const j=l.indexOf('|'); if(j<0) return; const club=l.slice(0,j); m[club]=m[club]||{}; l.slice(j+1).split(';').forEach(e=>{ e=e.trim(); if(!e) return; const k=e.lastIndexOf('='); m[club][e.slice(0,k).trim()]=e.slice(k+1).trim(); }); }); return m; }
function target(set, L, p){ const main=['ENG','ESP','GER','ITA','FRA','BEL','NED']; if(p.ovr>=75) return true; const cy=ctyOf(L), t=tierOf(L); if((cy==='BEL'||cy==='NED') && t===1) return true; if(YEAR[set]>=2025 && main.includes(cy) && t===1) return true; return false; }
function lookFile(){ const f=path.join(D,'look.js'); if(!fs.existsSync(f)) return {}; const ctx={}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(f,'utf8').replace(/^var (\w+)=/mg,'this.$1='), ctx); return ctx.LOOK||{}; }
function keyOf(set, L, p){ return p.n+'|'+p.nat+'|'+(YEAR[set]-p.age); }
function findLook(LK, set, L, p){ const y=YEAR[set]-p.age; for(const d of [0,-1,1]){ const k=p.n+'|'+p.nat+'|'+(y+d); if(LK[k]) return LK[k]; } return ''; }
const cmd=process.argv[2];
if(cmd==='list'){ const S=sets(), set=process.argv[3], lg=process.argv[4], min=+(process.argv[5]||0), LK=lookFile(); S[set].val.filter(L=>!lg || L.id===lg).forEach(L=>{ console.log('## '+L.id+' '+L.n); L.c.forEach(c=>{ const a=players(c,L).filter(p=>p.ovr>=min); if(!a.length) return; console.log(c[0]+'|'+a.map(p=>p.n+' '+p.nat+' '+p.age+' '+p.ovr+(findLook(LK,set,L,p)?'='+findLook(LK,set,L,p):'')).join('; ')); }); }); }
if(cmd==='todo'){ const S=sets(), LK=lookFile(), out={}; Object.keys(S).forEach(set=>{ let t=0, k=0; S[set].val.forEach(L=>L.c.forEach(c=>players(c,L).forEach(p=>{ if(!target(set,L,p)) return; t++; if(findLook(LK,set,L,p)) k++; }))); out[set]={doelgroep:t, gekend:k}; }); console.log(JSON.stringify(out,null,0)); }
if(cmd==='apply'){ const S=sets(), LK={}, errs=[], stats={}; Object.keys(S).forEach(set=>{ const K=know(set), st=stats[set]={gekend:0, doelgroep:0, leeg:0}; const seen={};
    S[set].val.forEach(L=>L.c.forEach(c=>{ const kc=K[c[0]]||{}; seen[c[0]]=1; players(c,L).forEach(p=>{ const code=kc[p.n], tg=target(set,L,p); if(tg) st.doelgroep++;
      if(code){ if(!RE.test(code)){ errs.push(set+' '+c[0]+' '+p.n+': foute code "'+code+'"'); return; } const k=keyOf(set,L,p); if(LK[k] && LK[k]!==code) errs.push(set+' '+p.n+': '+LK[k]+' ≠ '+code); LK[k]=code; st.gekend++; } else if(tg) st.leeg++; }); 
      Object.keys(kc).forEach(n=>{ if(!players(c,L).some(p=>p.n===n)) errs.push(set+' '+c[0]+': speler "'+n+'" niet gevonden'); }); }));
    Object.keys(K).forEach(cn=>{ if(!seen[cn]) errs.push(set+': club "'+cn+'" niet gevonden'); }); });
  if(errs.length){ console.log(errs.slice(0,60).join('\n')); if(process.argv[3]!=='--force'){ console.log('Niet geschreven ('+errs.length+' fouten).'); process.exit(1); } }
  const keys=Object.keys(LK).sort(); let out='/* Uiterlijk van echte spelers, gemaakt met node tools/look.js apply uit tools/look/<SET>.txt. Sleutel naam|NAT|geboortejaar, code huid(1-6) haarkleur(z d b l r g) kapsel(k h c l x s) baard(0 1 2). */\nvar LOOK={';
  out+=keys.map(k=>JSON.stringify(k)+':"'+LK[k]+'"').join(',\n')+'};\n'; fs.writeFileSync(path.join(D,'look.js'), out); console.log(JSON.stringify(stats)); console.log('LOOK: '+keys.length+' spelers'); }
