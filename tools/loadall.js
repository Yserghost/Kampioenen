// Laadt alle databestanden (alle tijdperken) in een object {VAR: [...]}
const fs=require('fs'), vm=require('vm'), path=require('path');
module.exports=function(){ const d=path.join(__dirname,'..','src','data'), ctx={}; vm.createContext(ctx); const files=fs.readdirSync(d).filter(f=>/\.js$/.test(f));
  files.forEach(f=>{ vm.runInContext(fs.readFileSync(path.join(d,f),'utf8').replace(/^var (\w+)=/mg,'this.$1='), ctx); });
  const out={}; Object.keys(ctx).forEach(k=>{ if(Array.isArray(ctx[k]) && ctx[k][0] && ctx[k][0].c) out[k]=ctx[k]; }); return {sets:out, files}; };
