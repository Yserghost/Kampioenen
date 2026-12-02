// Echte detailposities in de databestanden.
// Gebruik: node tools/positions.js list <SET> <LIGA>   → toont de spelers (zonder keepers) per club om in te vullen
//          node tools/positions.js apply                → schrijft alle databestanden opnieuw met detailcodes
// Kennis staat in tools/pos/<SET>.txt, één regel per club: "Clubnaam|codes", één teken per speler die geen keeper is, in de volgorde van de data:
//   verdedigers l=LA c=CV r=RA, middenvelders v=VM a=AM, aanvallers l=LV r=RV c=CA, ?=onbekend (logische keuze).
const fs=require('fs'), vm=require('vm'), path=require('path');
const D=path.join(__dirname,'..','src','data'), P=path.join(__dirname,'pos');
const GRP={G:'GK',D:'DF',M:'MF',F:'FW',DM:'GK',LA:'DF',CV:'DF',RA:'DF',VM:'MF',AM:'MF',LV:'FW',RV:'FW',CA:'FW'};
const LET={GK:'G',DF:'D',MF:'M',FW:'F'};
const MAP={DF:{l:'LA',c:'CV',r:'RA'}, MF:{v:'VM',a:'AM'}, FW:{l:'LV',r:'RV',c:'CA'}};
const FALL={DF:['CV','CV','RA','LA','CV','RA','LA','CV','RA','LA'], MF:['VM','AM','VM','AM','AM','VM','AM','VM'], FW:['CA','LV','RV','CA','LV','RV','CA']};
function loadFile(f){ const src=fs.readFileSync(path.join(D,f),'utf8'), ctx={}; vm.createContext(ctx); vm.runInContext(src.replace(/^var (\w+)=/mg,'this.$1='), ctx); return ctx; }
function sets(){ const out={}; fs.readdirSync(D).filter(f=>/\.js$/.test(f)).forEach(f=>{ const ctx=loadFile(f); Object.keys(ctx).forEach(k=>{ out[k]={file:f, val:ctx[k]}; }); }); return out; }
function know(set){ const f=path.join(P,set+'.txt'), m={}; if(!fs.existsSync(f)) return m; fs.readFileSync(f,'utf8').split('\n').forEach(l=>{ l=l.trim(); if(!l || l[0]==='#') return; const i=l.lastIndexOf('|'); m[l.slice(0,i)]=l.slice(i+1).replace(/\s/g,''); }); return m; }
const cmd=process.argv[2];
if(cmd==='list'){ const S=sets(), set=process.argv[3], lg=process.argv[4], V=S[set].val; V.filter(L=>!lg || L.id===lg).forEach(L=>{ console.log('## '+L.id+' '+L.n); L.c.forEach(c=>{ const a=(c[6]||'').split(',').filter(Boolean).map(s=>s.split('/')).filter(f=>GRP[f[1]]!=='GK'); console.log(c[0]+'|'+a.map(f=>f[0]+'/'+LET[GRP[f[1]]]).join(', ')); }); }); }
if(cmd==='apply'){ const S=sets(), stats={}, files={}, errs=[];
  Object.keys(S).forEach(set=>{ const V=S[set].val; if(!Array.isArray(V) || !V[0] || !V[0].c) return; const K=know(set), st=stats[set]=stats[set]||{kennis:0, logisch:0, keeper:0};
    V.forEach(L=>L.c.forEach(c=>{ const a=(c[6]||'').split(',').filter(Boolean), codes=K[c[0]]; let j=0; const cnt={DF:0,MF:0,FW:0};
      const nonGK=a.filter(s=>GRP[s.split('/')[1]]!=='GK').length; if(codes && codes.length!==nonGK) errs.push(set+' '+c[0]+': '+codes.length+' codes voor '+nonGK+' spelers');
      c[6]=a.map(s=>{ const f=s.split('/'), g=GRP[f[1]]; if(!g) { errs.push('onbekende positie '+s); return s; } if(g==='GK'){ f[1]='DM'; st.keeper++; return f.join('/'); }
        const ch=codes && codes.length===nonGK ? codes[j] : null; j++; let code=ch && MAP[g][ch];
        if(ch && ch!=='?' && !code) errs.push(set+' '+c[0]+' '+f[0]+': "'+ch+'" past niet bij groep '+g);
        if(code) st.kennis++; else { code=(f[1].length===2 && GRP[f[1]]===g)?f[1]:FALL[g][cnt[g]%FALL[g].length]; st.logisch++; }
        cnt[g]++; f[1]=code; return f.join('/'); }).join(','); }));
    files[S[set].file]=files[S[set].file]||[]; files[S[set].file].push(set); });
  if(errs.length){ console.log(errs.slice(0,40).join('\n')); if(process.argv[3]!=='--force'){ console.log('Niet geschreven ('+errs.length+' fouten).'); process.exit(1); } }
  Object.keys(files).forEach(f=>{ const ctx=loadFile(f), src=fs.readFileSync(path.join(D,f),'utf8'), head=(src.match(/^\/\*[\s\S]*?\*\/\n/)||[''])[0]; let out=head;
    Object.keys(ctx).forEach(k=>{ const v=S[k] && S[k].file===f ? S[k].val : ctx[k]; if(Array.isArray(v) && v[0] && v[0].c){ out+='var '+k+'=[\n'+v.map(L=>{ const h=Object.assign({},L); delete h.c; return JSON.stringify(h).replace(/}$/, ', "c":[\n')+L.c.map(x=>JSON.stringify(x)).join(',\n')+']}'; }).join(',\n')+'];\n'; } else out+='var '+k+'='+JSON.stringify(v)+';\n'; });
    fs.writeFileSync(path.join(D,f), out); });
  console.log(JSON.stringify(stats)); }
