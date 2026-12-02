// Laadt de data van 2025/26 (DB, DBW, DBX, DBE) in een object
const fs=require('fs'), vm=require('vm'), path=require('path');
module.exports=function(){ const d=path.join(__dirname,'..','src','data'), ctx={}; vm.createContext(ctx);
  ['db.js','dbw.js','dbx.js','dbe.js'].forEach(f=>{ vm.runInContext(fs.readFileSync(path.join(d,f),'utf8').replace(/^var (\w+)=/m,'this.$1='), ctx); });
  return {DB:ctx.DB, DBW:ctx.DBW, DBX:ctx.DBX, DBE:ctx.DBE}; };
