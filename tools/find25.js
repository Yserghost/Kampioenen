const D=require('./load25.js')(); const all=[];
for(const k of ['DB','DBW','DBX','DBE']) D[k].forEach(L=>L.c.forEach(c=>c[6].split(',').filter(Boolean).forEach(s=>all.push({lg:L.id, club:c[0], s}))));
module.exports=all;
if(require.main===module){ const q=process.argv.slice(2); q.forEach(n=>{ const hits=all.filter(x=>x.s.split('/')[0].toLowerCase().includes(n.toLowerCase())); console.log(n.padEnd(14), hits.slice(0,6).map(x=>x.club+': '+x.s).join(' || ')||'---'); }); }
