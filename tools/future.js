// Echte toekomstige spelers: koppeling over de tijdperken controleren.
// Gebruik: node tools/future.js [fuzzy|doubts|player Naam]
const fs=require('fs'),vm=require('vm'); const c={console};
for(const f of fs.readdirSync('src/data').sort()) vm.runInNewContext(fs.readFileSync('src/data/'+f,'utf8').replace(/^(var|const|let) /gm,'this.'),c);
vm.runInNewContext(fs.readFileSync('src/js/fut16.js','utf8').replace(/^(var|const|let) /gm,'this.'),c);
const cat=(...s)=>[].concat(...s.map(x=>c[x]||[]));
const eras=[{id:'1997',year:1997,db:cat('DB97','DBW97','DBE97')},{id:'2005',year:2005,db:cat('DB05','DBW05','DBX05','DBE05')},{id:'2014',year:2014,db:cat('DB14','DBW14','DBX14','DBE14')},{id:'live',year:2025,db:cat('DB','DBW','DBX','DBE')}];
const R=c.rfBuild(eras), mode=process.argv[2]||'stats';
if(mode==='fuzzy') R.fuzzy.forEach(x=>console.log(x));
else if(mode==='doubts') R.doubts.forEach(x=>console.log(x));
else if(mode==='player'){ const q=c.rfNorm(process.argv[3]); R.ids.filter(id=>Object.keys(id.names).some(k=>k===q||k.endsWith(' '+q))).forEach(id=>console.log(JSON.stringify({nat:id.nat,by:id.by,peak:id.peak,apps:id.apps.map(a=>eras[a.e].id+':'+a.p.n+'/'+a.p.dc+'/'+a.p.age+'/'+a.p.ovr+'@'+a.p.cl)}))); }
else { const multi=R.ids.filter(i=>i.apps.length>1).length; console.log('identiteiten',R.ids.length,'in meer tijdperken',multi,'gedeeltelijke namen',R.fuzzy.length,'twijfel',R.doubts.length);
  eras.slice(0,3).forEach((E,si)=>{ const fut=R.ids.filter(id=>!id.apps.some(a=>a.e===si) && id.apps[0].e>si && E.year-id.by<=21); console.log('start',E.id,'toekomstig',fut.length,'waarvan 85+',fut.filter(i=>i.peak>=85).length, 'meteen', fut.filter(i=>E.year-i.by>=16).length); }); }
