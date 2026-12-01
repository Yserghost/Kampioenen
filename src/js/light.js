/* ---- lichte simulatie: competities zonder jouw club en zonder clubs in een Europese of continentale beker ---- */
var LGM=false, LASTLIGHT=false, LST={}, EURC={k:null, s:{}};
function eurClubs(){ var key=S.season+'|'+Object.keys(S.eurs||{}).join(','); if(EURC.k===key) return EURC.s; var s={}; Object.keys(S.eurs||{}).forEach(function(k){ var c=S.eurs[k]; (c.teams||[]).concat(c.alive||[]).forEach(function(id){ s[id]=1; }); (c.log||[]).forEach(function(r){ (r.pairs||[]).forEach(function(p){ s[p.h]=1; s[p.a]=1; }); }); }); EURC={k:key, s:s}; return s; }
function isLight(h,a){ if(!LGM || !S || h===S.club || a===S.club) return false; var H=CL[h], A=CL[a]; if(!H || !A || H.nt || A.nt) return false; var my=CL[S.club]&&CL[S.club].lg; if(H.lg===my || A.lg===my) return false; var e=eurClubs(); return !e[h] && !e[a]; }
function lightStr(id){ var m=Math.floor(S.week/4)+S.season*100, e=LST[id]; if(e && e.m===m) return e.v; var v=teamStr(id); LST[id]={m:m, v:v}; return v; }
playRound=(function(old){ return function(myRes){ LGM=true; try{ old(myRes); } finally { LGM=false; } }; })(playRound);
checkSpecials=(function(old){ return function(){ var g=LGM; LGM=false; try{ old(); } finally { LGM=g; } }; })(checkSpecials);
weekly=(function(old){ return function(r){ var g=LGM; LGM=false; try{ old(r); if(S.week%4===0) flushLight(); } finally { LGM=g; } }; })(weekly);
endSeason=(function(old){ return function(){ var g=LGM; LGM=false; try{ flushLight(); old(); } finally { LGM=g; } }; })(endSeason);
simMatch=(function(old){ return function(h,a){ if(!isLight(h,a)) return old(h,a); var sh=lightStr(h)+2.5, sa=lightStr(a), lh=1.35*Math.pow(sh/sa,3)+0.08, la=1.1*Math.pow(sa/sh,3)+0.05; LASTLIGHT=true; return {sc:[poisson(lh), poisson(la)], gH:[], gA:[], light:true}; }; })(simMatch);
applyMatch=(function(old){ return function(L, fx, sc, gH, gA){ if(!LASTLIGHT) return old(L, fx, sc, gH, gA); LASTLIGHT=false; var T=L.table, H=T[fx.h], A=T[fx.a]; H.p++; A.p++; H.gf+=sc[0]; H.ga+=sc[1]; A.gf+=sc[1]; A.ga+=sc[0];
  if(sc[0]>sc[1]){ H.w++; A.l++; H.pts+=ptsWin(L.id); } else if(sc[0]<sc[1]){ A.w++; H.l++; A.pts+=ptsWin(L.id); } else { H.d++; A.d++; H.pts++; A.pts++; } fx.r=sc;
  S.lac=S.lac||{}; [[fx.h,sc[0]],[fx.a,sc[1]]].forEach(function(x){ var e=S.lac[x[0]]||(S.lac[x[0]]=[0,0]); e[0]++; e[1]+=x[1]; }); }; })(applyMatch);
function flushLight(){ var lac=S.lac||{}; Object.keys(lac).forEach(function(id){ if(!CL[id]) return; var e=lac[id], lu=lineupOf(id); lu.forEach(function(pid){ if(PL[pid]) PL[pid].apps+=e[0]; }); for(var i=0;i<e[1];i++){ var g=pickScorer(id); if(g.pid && PL[g.pid]) PL[g.pid].goals++; } }); S.lac={}; }
