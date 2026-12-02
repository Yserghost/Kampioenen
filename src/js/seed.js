/* ---- verzonnen spelers met een vaste seed per club en seizoen: opslaan als verschil met de basis ---- */
function seedRng(str){ var h=1779033703^str.length; for(var i=0;i<str.length;i++){ h=Math.imul(h^str.charCodeAt(i),3432918353); h=h<<13|h>>>19; } var a=h>>>0; return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function genFill(L, ci, c, cc, list){ var R=seedRng((S&&S.era||START_ERA)+'|'+L.id+'|'+ci), ri=function(a,b){ return a+Math.floor(R()*(b-a+1)); }, rp=function(a){ return a[Math.floor(R()*a.length)]; };
  var need=(L.tier||1)>=3?((S&&S.era||START_ERA)==='2026'?{GK:2,DF:7,MF:8,FW:5}:{GK:2,DF:6,MF:6,FW:4}):{GK:3,DF:8,MF:8,FW:5}, have={GK:0,DF:0,MF:0,FW:0}; list.forEach(function(p){ have[p.pos]++; }); var realN=list.length, out=[];
  Object.keys(need).forEach(function(k){ while(have[k]<need[k]){ var avg=c[4]-(realN>=10?ri(8,14):(realN>=5?ri(4,9):ri(1,6))), ovr=clamp(avg,40,80), age=ri(19,31), nat=cc;
    if(R()<0.1 && typeof NTS!=='undefined'){ var ct=natCont(cc), oth=Object.keys(NTS).filter(function(x){ return x!==cc && NTS[x][4]===ct; }); if(oth.length) nat=rp(oth); }
    var N=NAMES[nat]||NAMES[cc]||NAMES.BEL, p={n:rp(N[0])+' '+rp(N[1]), pos:k, age:age, ovr:ovr, nat:nat};
    p.det=k==='GK'?'DM':rp(k==='DF'?['LA','CV','CV','RA']:(k==='MF'?['VM','AM','AM','VM']:['LV','RV','CA','CA'])); p.pot=clamp(ovr+(age<=20?ri(5,14):(age<=23?ri(2,8):(age<=26?ri(0,3):0))),ovr,95); p.ct=ri(1,5); if(S && S.sseed) surpApply(p, p.pot, seedRng(S.sseed+'|'+L.id+'|'+ci+'|'+out.length)); p.gs=[L.id, ci, out.length]; out.push(p); have[k]++; } });
  return out; }
var BASEC={};
function baseOf(gs){ var key=(S.era)+'|'+(S.sseed||'')+'|'+gs[0]+'|'+gs[1], arr=BASEC[key]; if(!arr){ var L=CURDB().filter(function(x){ return x.id===gs[0]; })[0]; if(!L) return null; var c=L.c[gs[1]], cc=L.cty||L.id; if(!c) return null;
    var list=(c[6]||'').split(',').filter(function(x){ var k=x?x.split('/').length:0; return k===4||k===5; }).map(function(s){ var f=s.split('/'); return {pos:PMAP[f[1]]}; }), realN=list.length;
    arr=genFill(L, gs[1], c, cc, list).map(function(p,gi){ p.club=L.id+gs[1]; p.nr=realN+gi+1; p.fit=100; p.form=0; p.mor=70; p.goals=0; p.apps=0; p.inj=0; p.val=valueOf(p); p.wage=wageOf(p); p.ovrS=p.ovr; return p; }); BASEC[key]=arr; }
  return arr[gs[2]]||null; }
var _packPL0=packPL, _unpackPL0=unpackPL;
packPL=function(P){ var out=[]; Object.keys(P).forEach(function(k){ var p=P[k]; if(!p.gs){ out.push(_packPL0({x:p})[0]); return; } var b=baseOf(p.gs); if(!b){ out.push(_packPL0({x:p})[0]); return; } var d={id:p.id};
    Object.keys(p).forEach(function(f){ if(f==='gs'||f==='id') return; var v=p[f]; if(typeof v==='number' && (f==='val'||f==='wage'||f==='preWage'||f==='optPrice')) v=Math.round(v); if(v!==b[f] && JSON.stringify(v)!==JSON.stringify(b[f])) d[f]=v; });
    var gone=Object.keys(b).filter(function(f){ return f!=='gs' && !(f in p); }); if(gone.length) d.$x=gone; out.push(['G', p.gs, d]); }); return out; };
unpackPL=function(A){ var P={}, rest=[]; A.forEach(function(a){ if(a && a[0]==='G'){ var b=baseOf(a[1]), p={}; if(b) Object.keys(b).forEach(function(f){ p[f]=b[f]; }); p.gs=a[1]; Object.keys(a[2]).forEach(function(f){ if(f==='$x') return; p[f]=a[2][f]; }); (a[2].$x||[]).forEach(function(f){ delete p[f]; }); P[p.id]=p; } else rest.push(a); }); var Q=_unpackPL0(rest); Object.keys(Q).forEach(function(k){ P[k]=Q[k]; }); return P; };
