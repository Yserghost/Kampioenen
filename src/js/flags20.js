/* ================= Versie 16, deel 4: vlaggen voor alle nationaliteiten (eigen tekening, 30x20) ================= */
function F_h(cols, wts){ wts=wts||cols.map(function(){ return 1; }); var t=wts.reduce(function(a,b){ return a+b; },0), y=0; return cols.map(function(c,i){ var h=20*wts[i]/t, s='<rect y="'+y.toFixed(2)+'" width="30" height="'+(h+0.05).toFixed(2)+'" fill="'+c+'"/>'; y+=h; return s; }).join(''); }
function F_v(cols, wts){ wts=wts||cols.map(function(){ return 1; }); var t=wts.reduce(function(a,b){ return a+b; },0), x=0; return cols.map(function(c,i){ var w=30*wts[i]/t, s='<rect x="'+x.toFixed(2)+'" width="'+(w+0.05).toFixed(2)+'" height="20" fill="'+c+'"/>'; x+=w; return s; }).join(''); }
function F_star(cx, cy, r, col, rot){ var p=[]; rot=rot||0; for(var i=0;i<10;i++){ var a=(i*36-90+rot)*Math.PI/180, rr=i%2?r*0.4:r; p.push((cx+rr*Math.cos(a)).toFixed(2)+','+(cy+rr*Math.sin(a)).toFixed(2)); } return '<polygon points="'+p.join(' ')+'" fill="'+col+'"/>'; }
function F_c(cx, cy, r, col){ return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+col+'"/>'; }
function F_cres(cx, cy, r, col, bg, dx){ return F_c(cx,cy,r,col)+F_c(cx+(dx||r*0.3),cy,r*0.8,bg); }
function F_tri(col, w, h){ return '<path d="M0 0 L'+(w||13)+' 10 L0 20Z" fill="'+col+'"/>'; }
function F_nord(bg, cr, inner){ return '<rect width="30" height="20" fill="'+bg+'"/><rect x="8" width="5" height="20" fill="'+cr+'"/><rect y="7.5" width="30" height="5" fill="'+cr+'"/>'+(inner?'<rect x="9.4" width="2.2" height="20" fill="'+inner+'"/><rect y="8.9" width="30" height="2.2" fill="'+inner+'"/>':''); }
function F_strp(n, a, b){ var s='', h=20/n; for(var i=0;i<n;i++) s+='<rect y="'+(i*h).toFixed(2)+'" width="30" height="'+(h+0.05).toFixed(2)+'" fill="'+(i%2?b:a)+'"/>'; return s; }
function F_uj(x, y, w, h){ return '<g transform="translate('+(x||0)+' '+(y||0)+') scale('+((w||15)/30)+' '+((h||10)/20)+')"><rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.6"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#c8102e" stroke-width="3.4"/></g>'; }
function F_bg(c){ return '<rect width="30" height="20" fill="'+c+'"/>'; }
var FL20={
 ALB:function(){ return F_bg('#e41e20')+'<path d="M15 4 L12 7 L9 6 L11 9 L9 12 L12 11 L13 15 L15 13 L17 15 L18 11 L21 12 L19 9 L21 6 L18 7Z" fill="#111"/>'; },
 ALG:function(){ return F_v(['#006233','#fff'])+F_cres(15,10,4.6,'#d21034','#fff',1.6)+F_star(17.6,10,1.8,'#d21034',-18); },
 AND:function(){ return F_v(['#10069f','#fedd00','#d50032'],[1,1.1,1])+'<rect x="13" y="7" width="4" height="5" rx="1" fill="#c7a52a"/>'; },
 ANG:function(){ return F_h(['#cc092f','#111'])+'<path d="M12 7 A4 4 0 1 0 18 12" stroke="#ffcb00" stroke-width="1.4" fill="none"/>'+F_star(15,9.6,1.5,'#ffcb00'); },
 ARG:function(){ return F_h(['#74acdf','#fff','#74acdf'])+F_c(15,10,2.2,'#f6b40e'); },
 ARM:function(){ return F_h(['#d90012','#0033a0','#f2a800']); },
 AUS:function(){ return F_bg('#012169')+F_uj(0,0,15,10)+F_star(7.5,15.5,2.2,'#fff')+F_star(22.5,5,1.1,'#fff')+F_star(20,9.5,1.1,'#fff')+F_star(25,8.5,1.1,'#fff')+F_star(22.5,16,1.1,'#fff'); },
 AUT:function(){ return F_h(['#ed2939','#fff','#ed2939']); },
 AZE:function(){ return F_h(['#0092bc','#e4002b','#00af66'])+F_cres(14,10,2.6,'#fff','#e4002b',0.9)+F_star(16.6,10,1.1,'#fff'); },
 BAR:function(){ return F_v(['#00267f','#ffc726','#00267f'])+'<path d="M15 5 V15 M12.5 6.5 Q12.5 10 15 10 Q17.5 10 17.5 6.5" stroke="#111" stroke-width="1.2" fill="none"/>'; },
 BRB:function(){ return FL20.BAR(); },
 BDI:function(){ return '<path d="M0 0H30L15 10Z" fill="#ce1126"/><path d="M0 20H30L15 10Z" fill="#ce1126"/><path d="M0 0V20L15 10Z" fill="#1eb53a"/><path d="M30 0V20L15 10Z" fill="#1eb53a"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="3"/>'+F_c(15,10,4.5,'#fff')+F_star(15,8.5,1,'#ce1126')+F_star(13.5,11,1,'#ce1126')+F_star(16.5,11,1,'#ce1126'); },
 BEL:function(){ return F_v(['#111','#fdda24','#ef3340']); },
 BEN:function(){ return '<rect x="12" width="18" height="10" fill="#fcd116"/><rect x="12" y="10" width="18" height="10" fill="#e8112d"/><rect width="12" height="20" fill="#008751"/>'; },
 BER:function(){ return F_bg('#c8102e')+F_uj(0,0,15,10)+'<path d="M20 6h6v5c0 3-3 4-3 4s-3-1-3-4z" fill="#fff" stroke="#00247d" stroke-width=".5"/>'; },
 BFA:function(){ return F_h(['#ef2b2d','#009e49'])+F_star(15,10,3,'#fcd116'); },
 BIH:function(){ return F_bg('#002395')+'<path d="M8 0H22V20Z" fill="#fecb00"/>'+[0,1,2,3,4,5,6].map(function(i){ return F_star(6+i*2.3,1.5+i*2.8,1,'#fff'); }).join(''); },
 BLR:function(){ return F_h(['#c8313e','#4aa657'],[2,1])+'<rect width="4.5" height="20" fill="#fff"/>'+[0,1,2,3,4].map(function(i){ return '<path d="M2.25 '+(i*4+0.5)+'l1.6 1.75-1.6 1.75-1.6-1.75z" fill="#c8313e"/>'; }).join(''); },
 BOL:function(){ return F_h(['#d52b1e','#f9e300','#007934']); },
 BRA:function(){ return F_bg('#009c3b')+'<path d="M15 2L28 10L15 18L2 10Z" fill="#ffdf00"/>'+F_c(15,10,4.4,'#002776')+'<path d="M10.8 9.2 Q15 7.8 19.2 10.6" stroke="#fff" stroke-width=".9" fill="none"/>'; },
 BUL:function(){ return F_h(['#fff','#00966e','#d62612']); },
 CAN:function(){ return F_v(['#d80621','#fff','#d80621'],[1,2,1])+'<path d="M15 4 L16 7 L18 6 L17.5 9.5 L20 8.5 L19.3 10.5 L20.5 11.2 L17 13.5 L17.4 14.6 L15.4 14.3 L15.4 17 L14.6 17 L14.6 14.3 L12.6 14.6 L13 13.5 L9.5 11.2 L10.7 10.5 L10 8.5 L12.5 9.5 L12 6 L14 7Z" fill="#d80621"/>'; },
 CGO:function(){ return '<path d="M0 0H20L0 20Z" fill="#009543"/><path d="M30 20H10L30 0Z" fill="#dc241f"/><path d="M20 0H30L10 20H0Z" fill="#fbde4a"/>'; },
 CHI:function(){ return F_h(['#fff','#d52b1e'])+'<rect width="10" height="10" fill="#0039a6"/>'+F_star(5,5,2.4,'#fff'); },
 CHN:function(){ return F_bg('#de2910')+F_star(5,5,3,'#ffde00')+F_star(10,2,1,'#ffde00')+F_star(12,4,1,'#ffde00')+F_star(12,7,1,'#ffde00')+F_star(10,9,1,'#ffde00'); },
 CIV:function(){ return F_v(['#f77f00','#fff','#009e60']); },
 CMR:function(){ return F_v(['#007a5e','#ce1126','#fcd116'])+F_star(15,10,2.4,'#fcd116'); },
 COD:function(){ return F_bg('#007fff')+'<path d="M0 17 L26 0 H30 V3 L4 20 H0Z" fill="#f7d618"/><path d="M0 18.5 L28 0 H30 V1.5 L2 20 H0Z" fill="#ce1021"/>'+F_star(5,4.5,3,'#f7d618'); },
 COL:function(){ return F_h(['#fcd116','#003893','#ce1126'],[2,1,1]); },
 COM:function(){ return F_h(['#ffc61e','#fff','#ce1126','#3a75c4'])+'<path d="M0 0L13 10L0 20Z" fill="#3d8e33"/>'+F_cres(4.5,10,3.2,'#fff','#3d8e33',1.2)+[0,1,2,3].map(function(i){ return F_star(7,6.5+i*2.4,.6,'#fff'); }).join(''); },
 CPV:function(){ return F_bg('#003893')+'<rect y="10.5" width="30" height="4" fill="#fff"/><rect y="11.8" width="30" height="1.4" fill="#cf2027"/>'+[0,1,2,3,4,5,6,7,8,9].map(function(i){ var a=i*36*Math.PI/180; return F_star(11+4.5*Math.cos(a),12.5+4.5*Math.sin(a),.8,'#f7d116'); }).join(''); },
 CRC:function(){ return F_h(['#002b7f','#fff','#ce1126','#fff','#002b7f'],[1,1,2,1,1]); },
 CRO:function(){ return F_h(['#ff0000','#fff','#171796'])+'<rect x="12" y="5.5" width="6" height="7" fill="#fff" stroke="#ff0000" stroke-width=".4"/>'+[0,1,2].map(function(r){ return [0,1,2].map(function(c){ return (r+c)%2?'':'<rect x="'+(12+c*2)+'" y="'+(5.5+r*2.33)+'" width="2" height="2.33" fill="#ff0000"/>'; }).join(''); }).join(''); },
 CTA:function(){ return F_h(['#003082','#fff','#289728','#ffce00'])+'<rect x="13" width="4" height="20" fill="#d21034"/>'+F_star(4,2.5,1.8,'#ffce00'); },
 CUB:function(){ return F_strp(5,'#002a8f','#fff')+F_tri('#cf142b',14)+F_star(4.8,10,2.6,'#fff'); },
 CUW:function(){ return F_bg('#002b7f')+'<rect y="12.5" width="30" height="2.5" fill="#f9e814"/>'+F_star(4,3.5,1.6,'#fff')+F_star(7.5,6.5,2.2,'#fff'); },
 CYP:function(){ return F_bg('#fff')+'<path d="M8 8 Q12 6 17 7 Q21 6 23 7.5 Q20 9.5 15 9.8 Q11 10 8 8Z" fill="#d57800"/><path d="M11 13 Q15 15.5 19 13" stroke="#4e5b31" stroke-width="1.2" fill="none"/>'; },
 CZE:function(){ return F_h(['#fff','#d7141a'])+'<path d="M0 0L15 10L0 20Z" fill="#11457e"/>'; },
 DEN:function(){ return F_nord('#c8102e','#fff'); },
 ECU:function(){ return F_h(['#ffdd00','#034ea2','#ed1c24'],[2,1,1])+F_c(15,10,2.6,'#8c6239'); },
 EGY:function(){ return F_h(['#ce1126','#fff','#111'])+'<path d="M15 7.5 L16.5 9 L16 11.5 L14 11.5 L13.5 9Z" fill="#c09300"/>'; },
 ENG:function(){ return F_bg('#fff')+'<rect x="12.5" width="5" height="20" fill="#ce1124"/><rect y="7.5" width="30" height="5" fill="#ce1124"/>'; },
 EQG:function(){ return F_h(['#3e9a00','#fff','#e32118'])+F_tri('#0073ce',8)+F_c(15,10,1.6,'#7f7f7f'); },
 ESP:function(){ return F_h(['#aa151b','#f1bf00','#aa151b'],[1,2,1])+'<rect x="7" y="7.5" width="3.4" height="5" rx=".8" fill="#ad1519"/>'; },
 EST:function(){ return F_h(['#0072ce','#111','#fff']); },
 FIN:function(){ return F_nord('#fff','#002f6c'); },
 FRA:function(){ return F_v(['#0055a4','#fff','#ef4135']); },
 FRO:function(){ return F_nord('#fff','#005eb8','#ef303e'); },
 GAB:function(){ return F_h(['#009e60','#fcd116','#3a75c4']); },
 GAM:function(){ return F_h(['#ce1126','#fff','#0c1c8c','#fff','#3a7728'],[6,1,4,1,6]); },
 GEO:function(){ return F_bg('#fff')+'<rect x="13" width="4" height="20" fill="#ff0000"/><rect y="8" width="30" height="4" fill="#ff0000"/>'+[[6.5,4],[23.5,4],[6.5,16],[23.5,16]].map(function(q){ return '<rect x="'+(q[0]-.5)+'" y="'+(q[1]-2)+'" width="1" height="4" fill="#ff0000"/><rect x="'+(q[0]-2)+'" y="'+(q[1]-.5)+'" width="4" height="1" fill="#ff0000"/>'; }).join(''); },
 GER:function(){ return F_h(['#111','#dd0000','#ffce00']); },
 GHA:function(){ return F_h(['#ce1126','#fcd116','#006b3f'])+F_star(15,10,2.6,'#111'); },
 GIB:function(){ return F_h(['#fff','#da000c'],[2,1])+'<rect x="11.5" y="5" width="7" height="6" fill="#da000c"/><rect x="13.8" y="3" width="2.4" height="2.5" fill="#da000c"/><rect x="14.4" y="15" width="1.2" height="3" fill="#f8d80f"/>'; },
 GNB:function(){ return '<rect x="10" width="20" height="10" fill="#fcd116"/><rect x="10" y="10" width="20" height="10" fill="#009e49"/><rect width="10" height="20" fill="#ce1126"/>'+F_star(5,10,2.6,'#111'); },
 GRE:function(){ return F_bg('#0d5eaf')+[1,3,5,7].map(function(i){ return '<rect y="'+(i*2.22)+'" width="30" height="2.22" fill="#fff"/>'; }).join('')+'<rect width="11.1" height="11.1" fill="#0d5eaf"/><rect x="4.44" width="2.22" height="11.1" fill="#fff"/><rect y="4.44" width="11.1" height="2.22" fill="#fff"/>'; },
 GRN:function(){ return F_bg('#ce1126')+'<rect x="2.5" y="2.5" width="25" height="15" fill="#007a5e"/><path d="M2.5 2.5H27.5L15 10Z" fill="#fcd116"/><path d="M2.5 17.5H27.5L15 10Z" fill="#fcd116"/>'+F_c(15,10,2,'#ce1126')+F_star(15,10,1.4,'#fcd116'); },
 GUA:function(){ return F_v(['#4997d0','#fff','#4997d0'])+F_c(15,10,2.5,'#6c9a3e')+F_c(15,10,1.4,'#fff'); },
 GUI:function(){ return F_v(['#ce1126','#fcd116','#009460']); },
 HAI:function(){ return F_h(['#00209f','#d21034'])+'<rect x="11.5" y="7" width="7" height="6" fill="#fff"/><rect x="14.5" y="8" width="1" height="4" fill="#016a16"/>'; },
 HON:function(){ return F_h(['#0073cf','#fff','#0073cf'])+F_star(15,10,1.1,'#0073cf')+F_star(11,8.3,1.1,'#0073cf')+F_star(19,8.3,1.1,'#0073cf')+F_star(11,11.7,1.1,'#0073cf')+F_star(19,11.7,1.1,'#0073cf'); },
 HUN:function(){ return F_h(['#ce2939','#fff','#477050']); },
 IDN:function(){ return F_h(['#ce1126','#fff']); },
 IRL:function(){ return F_v(['#169b62','#fff','#ff883e']); },
 IRN:function(){ return F_h(['#239f40','#fff','#da0000'])+'<path d="M15 7.6 C13.5 8.6 13.5 11 15 12.4 C16.5 11 16.5 8.6 15 7.6Z" fill="#da0000"/>'; },
 IRQ:function(){ return F_h(['#ce1126','#fff','#111'])+'<path d="M10.5 10.6 H19.5 M12 9.2 V10.6 M15 8.8 V10.6 M18 9.2 V10.6" stroke="#007a3d" stroke-width=".9"/>'; },
 ISL:function(){ return F_nord('#02529c','#fff','#dc1e35'); },
 ISR:function(){ return F_bg('#fff')+'<rect y="2" width="30" height="2.4" fill="#0038b8"/><rect y="15.6" width="30" height="2.4" fill="#0038b8"/><path d="M15 6 L18 11.2 H12Z M15 14 L12 8.8 H18Z" fill="none" stroke="#0038b8" stroke-width=".9"/>'; },
 ITA:function(){ return F_v(['#009246','#fff','#ce2b37']); },
 JAM:function(){ return F_bg('#009b3a')+'<path d="M0 0L13 10L0 20Z M30 0L17 10L30 20Z" fill="#111"/><path d="M0 0L30 20M30 0L0 20" stroke="#fed100" stroke-width="3"/>'; },
 JPN:function(){ return F_bg('#fff')+F_c(15,10,6,'#bc002d'); },
 KAZ:function(){ return F_bg('#00afca')+F_c(15,8.5,3,'#fec50c')+'<path d="M10 13 Q15 11 20 13 Q15 15.5 10 13Z" fill="#fec50c"/><rect x="1.5" width="1.6" height="20" fill="#fec50c" opacity=".8"/>'; },
 KEN:function(){ return F_h(['#111','#fff','#bb0000','#fff','#006600'],[6,1,6,1,6])+'<path d="M15 4 C18 7 18 13 15 16 C12 13 12 7 15 4Z" fill="#bb0000" stroke="#111" stroke-width=".7"/><rect x="14.5" y="6" width="1" height="8" fill="#fff"/>'; },
 KOR:function(){ return F_bg('#fff')+'<path d="M11 10 A4 4 0 0 1 19 10 A2 2 0 0 1 15 10 A2 2 0 0 0 11 10Z" fill="#cd2e3a"/><path d="M11 10 A4 4 0 0 0 19 10 A2 2 0 0 0 15 10 A2 2 0 0 1 11 10Z" fill="#0047a0"/><path d="M4 4 L7 6.5 M5 3 L8 5.5 M23 13.5 L26 16 M22 14.5 L25 17 M23 6.5 L26 4 M22 5.5 L25 3 M4 16 L7 13.5 M5 17 L8 14.5" stroke="#111" stroke-width=".8"/>'; },
 KOS:function(){ return F_bg('#244aa5')+'<path d="M11 7 L17 6 L20 8 L19 12 L15 14 L12 12Z" fill="#d0a650"/>'+[0,1,2,3,4,5].map(function(i){ return F_star(9.5+i*2.2,4.2-Math.sin(i/5*Math.PI)*1.2,.8,'#fff'); }).join(''); },
 KSA:function(){ return F_bg('#006c35')+'<path d="M8 8.5 H22 M9 7 Q15 5.5 21 7" stroke="#fff" stroke-width=".9" fill="none"/><path d="M8 13 H21 L22 12.3" stroke="#fff" stroke-width=".9" fill="none"/>'; },
 LBN:function(){ return F_h(['#ed1c24','#fff','#ed1c24'],[1,2,1])+'<path d="M15 6 L18.5 11 H16 L18.5 13 H11.5 L14 11 H11.5Z" fill="#00a651"/><rect x="14.5" y="13" width="1" height="1.5" fill="#00a651"/>'; },
 LBR:function(){ return F_strp(11,'#bf0a30','#fff')+'<rect width="9.1" height="9.1" fill="#002868"/>'+F_star(4.55,4.55,2.6,'#fff'); },
 LBY:function(){ return F_h(['#e70013','#111','#239e46'],[1,2,1])+F_cres(14,10,3,'#fff','#111',1.1)+F_star(16.8,10,1.2,'#fff'); },
 LIE:function(){ return F_h(['#002b7f','#ce1126'])+'<path d="M5 6 L5.6 3.5 L7 5 L8 3 L9 5 L10.4 3.5 L11 6Z" fill="#ffd83d"/>'; },
 LTU:function(){ return F_h(['#fdb913','#006a44','#c1272d']); },
 LUX:function(){ return F_h(['#ed2939','#fff','#00a1de']); },
 LVA:function(){ return F_h(['#9e3039','#fff','#9e3039'],[2,1,2]); },
 MAD:function(){ return '<rect x="10" width="20" height="10" fill="#fc3d32"/><rect x="10" y="10" width="20" height="10" fill="#007e3a"/><rect width="10" height="20" fill="#fff"/>'; },
 MAR:function(){ return F_bg('#c1272d')+'<polygon points="15,5.8 16.2,9.4 19.9,9.4 16.9,11.6 18,15.2 15,13 12,15.2 13.1,11.6 10.1,9.4 13.8,9.4" fill="none" stroke="#006233" stroke-width=".9"/>'; },
 MDA:function(){ return F_v(['#0046ae','#ffd200','#cc092f'])+'<path d="M13.5 7 H16.5 V11 C16.5 12.5 15 13.2 15 13.2 C15 13.2 13.5 12.5 13.5 11Z" fill="#b07e57"/>'; },
 MEX:function(){ return F_v(['#006847','#fff','#ce1126'])+F_c(15,10,2.2,'#8c5a2b')+'<path d="M12.6 11.6 Q15 13.5 17.4 11.6" stroke="#006847" stroke-width=".8" fill="none"/>'; },
 MKD:function(){ return F_bg('#d20000')+'<path d="M0 0L30 20M30 0L0 20M15 0V20M0 10H30" stroke="#ffe600" stroke-width="2.2"/>'+F_c(15,10,3,'#ffe600')+F_c(15,10,2.2,'#d20000')+F_c(15,10,1.9,'#ffe600'); },
 MLI:function(){ return F_v(['#14b53a','#fcd116','#ce1126']); },
 MLT:function(){ return F_v(['#fff','#cf142b'])+'<rect x="2.6" y="1.8" width="3.4" height="3.4" fill="#a7a7a7"/><rect x="3.9" y="1.8" width=".8" height="3.4" fill="#d9d9d9"/><rect x="2.6" y="3.1" width="3.4" height=".8" fill="#d9d9d9"/>'; },
 MNE:function(){ return F_bg('#c40308')+'<rect x="1.2" y="1.2" width="27.6" height="17.6" fill="none" stroke="#d4af3a" stroke-width="1.2"/><path d="M15 5 L11 7 L12 10 L10 12 L13 12 L15 15 L17 12 L20 12 L18 10 L19 7Z" fill="#d4af3a"/>'; },
 MOZ:function(){ return F_h(['#007168','#fff','#111','#fff','#fce100'],[6,1,6,1,6])+F_tri('#d21034',12)+F_star(4.8,10,2.6,'#fce100'); },
 NED:function(){ return F_h(['#ae1c28','#fff','#21468b']); },
 NGA:function(){ return F_v(['#008751','#fff','#008751']); },
 NIG:function(){ return F_h(['#e05206','#fff','#0db02b'])+F_c(15,10,2.2,'#e05206'); },
 NIR:function(){ return F_bg('#fff')+'<rect x="12.5" width="5" height="20" fill="#cf142b"/><rect y="7.5" width="30" height="5" fill="#cf142b"/>'+F_star(15,10,1.8,'#fff'); },
 NOR:function(){ return F_nord('#ba0c2f','#fff','#00205b'); },
 NZL:function(){ return F_bg('#012169')+F_uj(0,0,15,10)+F_star(22,15.5,1.5,'#cc142b')+F_star(19.5,9,1.3,'#cc142b')+F_star(24.5,8,1.3,'#cc142b')+F_star(22,4,1.2,'#cc142b'); },
 OMA:function(){ return F_h(['#fff','#db161b','#008000'])+'<rect width="8" height="20" fill="#db161b"/><path d="M2 2.5 L6 6.5 M6 2.5 L2 6.5" stroke="#fff" stroke-width=".9"/>'; },
 PAN:function(){ return '<rect width="15" height="10" fill="#fff"/><rect x="15" width="15" height="10" fill="#da121a"/><rect y="10" width="15" height="10" fill="#072357"/><rect x="15" y="10" width="15" height="10" fill="#fff"/>'+F_star(7.5,5,2.4,'#072357')+F_star(22.5,15,2.4,'#da121a'); },
 PAR:function(){ return F_h(['#d52b1e','#fff','#0038a8'])+F_c(15,10,2.2,'#fff')+'<circle cx="15" cy="10" r="2" fill="none" stroke="#0038a8" stroke-width=".5"/>'+F_star(15,10,1,'#fedf00'); },
 PER:function(){ return F_v(['#d91023','#fff','#d91023']); },
 POL:function(){ return F_h(['#fff','#dc143c']); },
 POR:function(){ return F_bg('#ff0000')+'<rect width="12" height="20" fill="#006600"/>'+F_c(12,10,3.6,'#ffcc00')+'<rect x="10.4" y="8" width="3.2" height="4" rx=".6" fill="#fff" stroke="#ff0000" stroke-width=".6"/>'; },
 ROU:function(){ return F_v(['#002b7f','#fcd116','#ce1126']); },
 RSA:function(){ return F_bg('#002395')+'<rect width="30" height="10" fill="#e03c31"/><path d="M0 0 L13 10 L0 20Z" fill="#fff"/><path d="M0 2.5 L10 10 L0 17.5Z" fill="#ffb612"/><path d="M0 4 L8 10 L0 16Z" fill="#111"/><path d="M0 0 L13 10 L0 20 M13 10 H30" stroke="#fff" stroke-width="4" fill="none"/><path d="M0 0 L13 10 L0 20 M13 10 H30" stroke="#007749" stroke-width="2.4" fill="none"/>'+'<path d="M0 3.6 L8.2 10 L0 16.4Z" fill="#111"/>'; },
 RUS:function(){ return F_h(['#fff','#0039a6','#d52b1e']); },
 SCO:function(){ return F_bg('#005eb8')+'<path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="3.2"/>'; },
 SEN:function(){ return F_v(['#00853f','#fdef42','#e31b23'])+F_star(15,10,2.6,'#00853f'); },
 SKN:function(){ return '<path d="M0 0H30L0 20Z" fill="#009e49"/><path d="M30 20H0L30 0Z" fill="#ce1126"/><path d="M-1 19 L29 -1 M1 21 L31 1" stroke="#fcd116" stroke-width="2"/><path d="M0 20 L30 0" stroke="#111" stroke-width="5"/>'+F_star(11,12.5,1.5,'#fff',-34)+F_star(19,7.5,1.5,'#fff',-34); },
 SLE:function(){ return F_h(['#1eb53a','#fff','#0072c6']); },
 SLV:function(){ return F_h(['#0047ab','#fff','#0047ab'])+F_c(15,10,1.8,'#e2c400')+F_c(15,10,1.1,'#fff'); },
 SMR:function(){ return F_h(['#fff','#5eb6e4'])+'<path d="M13 8 H17 V11.5 C17 13 15 13.8 15 13.8 C15 13.8 13 13 13 11.5Z" fill="#7fbe5e" stroke="#e2c400" stroke-width=".5"/>'; },
 SRB:function(){ return F_h(['#c6363c','#0c4076','#fff'])+'<path d="M9 5 H13 V9.5 C13 11 11 12 11 12 C11 12 9 11 9 9.5Z" fill="#c6363c" stroke="#edb92e" stroke-width=".6"/>'; },
 SUI:function(){ return F_bg('#da291c')+'<rect x="13" y="4" width="4" height="12" fill="#fff"/><rect x="9" y="8" width="12" height="4" fill="#fff"/>'; },
 SUR:function(){ return F_h(['#377e3f','#fff','#b40a2d','#fff','#377e3f'],[2,1,4,1,2])+F_star(15,10,2.4,'#ecc81d'); },
 SVK:function(){ return F_h(['#fff','#0b4ea2','#ee1c25'])+'<path d="M7.5 5 H13 V10.5 C13 13 10.25 14.5 10.25 14.5 C10.25 14.5 7.5 13 7.5 10.5Z" fill="#ee1c25" stroke="#fff" stroke-width=".6"/><path d="M10.25 6.5 V12 M8.8 8 H11.7 M9.2 9.6 H11.3" stroke="#fff" stroke-width=".7"/>'; },
 SVN:function(){ return F_h(['#fff','#0000ff','#ff0000'])+'<path d="M7 4 H12 V8.5 C12 10.5 9.5 11.5 9.5 11.5 C9.5 11.5 7 10.5 7 8.5Z" fill="#0000ff" stroke="#ff0000" stroke-width=".5"/><path d="M7.5 9 L8.8 7.5 L9.5 8.3 L10.2 7.5 L11.5 9" stroke="#fff" stroke-width=".6" fill="none"/>'; },
 SWE:function(){ return F_nord('#006aa7','#fecc00'); },
 TOG:function(){ return F_strp(5,'#006a4e','#ffce00')+'<rect width="12" height="12" fill="#d21034"/>'+F_star(6,6,3,'#fff'); },
 TRI:function(){ return F_bg('#ce1126')+'<path d="M-2 -1 L22 21 M8 -1 L32 21" stroke="#fff" stroke-width="1.4"/><path d="M2 -2 L28 22" stroke="#111" stroke-width="6"/>'; },
 TUN:function(){ return F_bg('#e70013')+F_c(15,10,5,'#fff')+F_cres(14.2,10,3.4,'#e70013','#fff',1)+F_star(16,10,1.6,'#e70013'); },
 TUR:function(){ return F_bg('#e30a17')+F_cres(11,10,5,'#fff','#e30a17',1.4)+F_star(17.5,10,1.8,'#fff',-18); },
 UGA:function(){ return F_strp(6,'#111','#fcdc04').replace(/(<rect y="6\.67"[^>]*fill=")[^"]*/,'$1#d90000').replace(/(<rect y="16\.67"[^>]*fill=")[^"]*/,'$1#d90000')+F_c(15,10,3.4,'#fff')+'<path d="M14 8 L16 7.5 L15.5 11 L16.5 12.5" stroke="#111" stroke-width=".9" fill="none"/>'; },
 UKR:function(){ return F_h(['#0057b7','#ffd700']); },
 URU:function(){ return F_strp(9,'#fff','#0038a8')+'<rect width="11" height="11.1" fill="#fff"/>'+F_c(5.5,5.5,2.6,'#fcd116'); },
 USA:function(){ return F_strp(13,'#b22234','#fff')+'<rect width="13" height="10.8" fill="#3c3b6e"/>'+[0,1,2,3].map(function(r){ return [0,1,2,3,4].map(function(c){ return F_c(1.5+c*2.5,1.5+r*2.6,.45,'#fff'); }).join(''); }).join(''); },
 UZB:function(){ return F_h(['#0099b5','#ce1126','#fff','#ce1126','#1eb53a'],[6,.5,6,.5,6])+F_cres(4,3.2,2.2,'#fff','#0099b5',.9)+[0,1,2].map(function(i){ return F_c(8+i*1.6,2,.4,'#fff')+F_c(8+i*1.6,3.6,.4,'#fff'); }).join(''); },
 VEN:function(){ return F_h(['#ffcc00','#00247d','#cf142b'])+[0,1,2,3,4,5,6,7].map(function(i){ var a=(200+i*20)*Math.PI/180; return F_star(15+5*Math.cos(a),12.5+5*Math.sin(a),.65,'#fff'); }).join(''); },
 WAL:function(){ return F_h(['#fff','#00b140'])+'<path d="M8 12 Q9 7 13 8 L15 6 L17 8 Q21 7 23 10 L20 10 Q18 13 21 15 L16 14 L13 15 L14 12Z" fill="#d30731"/>'; },
 ZAM:function(){ return F_bg('#198a00')+'<rect x="19" y="8" width="3.6" height="12" fill="#de2010"/><rect x="22.6" y="8" width="3.6" height="12" fill="#111"/><rect x="26.2" y="8" width="3.8" height="12" fill="#ef7d00"/><path d="M20 5.5 Q23 3 26 5.5 Q23 4.5 23 6.5 Q23 4.5 20 5.5Z" fill="#ef7d00"/>'; },
 ZIM:function(){ return F_h(['#006400','#ffd200','#d40000','#111','#d40000','#ffd200','#006400'])+'<path d="M0 0 L11 10 L0 20Z" fill="#fff" stroke="#111" stroke-width=".5"/>'+F_star(4,10,2.2,'#d40000'); },
 QAT:function(){ return F_bg('#8a1538')+'<path d="M0 0H9 L12 1.1 L9 2.2 L12 3.3 L9 4.4 L12 5.5 L9 6.6 L12 7.7 L9 8.8 L12 9.9 L9 11 L12 12.1 L9 13.2 L12 14.3 L9 15.4 L12 16.5 L9 17.6 L12 18.7 L9 20 H0Z" fill="#fff"/>'; },
 UAE:function(){ return F_h(['#00732f','#fff','#111'])+'<rect width="8" height="20" fill="#ff0000"/>'; },
 GHA2:null
};
delete FL20.GHA2;
var FL20_CACHE={};
function flag20(c, w, h){ w=w||20; h=h||Math.round(w*0.7); var k=c+'|'+w+'|'+h; if(FL20_CACHE[k]) return FL20_CACHE[k]; var f=FL20[c], inner;
  if(f){ try{ inner=f(); }catch(e){ inner=null; } }
  if(!inner) inner='<rect width="30" height="20" fill="#5b6a74"/><text x="15" y="13.5" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="9" fill="#e6ebee">'+esc18(String(c||'?').slice(0,3))+'</text>';
  var s='<svg class="n-flag" viewBox="0 0 30 20" width="'+w+'" height="'+h+'" preserveAspectRatio="none" aria-hidden="true">'+inner+'<rect width="30" height="20" fill="none" stroke="rgba(0,0,0,.35)" stroke-width=".7"/></svg>'; FL20_CACHE[k]=s; return s; }
function flagCount(codes){ return codes.filter(function(c){ return !!FL20[c]; }).length; }
flag19=function(c, w){ return flag20(c, w||48, Math.round((w||48)*0.66)); };
function flag20Inner(c){ var f=FL20[c], inner=null; if(f){ try{ inner=f(); }catch(e){} } return inner||'<rect width="30" height="20" fill="#5b6a74"/><text x="15" y="13.5" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="9" fill="#e6ebee">'+esc18(String(c||'?').slice(0,3))+'</text>'; }
/* ================= Versie 16, deel 3: clubwapens (eigen ontwerp, geen echte logo's) ================= */
var CR_SH=['M4 4h40v22c0 13-9 21-20 25C13 47 4 39 4 26z', 'M24 6a21 21 0 1 0 0.01 0z', 'M7 4H41L44 9V30L24 50L4 30V9Z', 'M4 13h40v17c0 11-9 17-20 21C13 47 4 41 4 30z'], CR_CACHE={};
function crColors(C){ var a=C.c1||'#3a4a54', b=C.c2||'#f6f1e3', la=lum(a), lb=lum(b); if(Math.abs(la-lb)<0.12) b=la>0.5?'#1b242a':'#f6f1e3'; var avg=(la+lum(b))/2, edge=avg<0.62?'#f6f1e3':'#1b242a'; return {a:a, b:b, e:edge}; }
function crestInner(C){ if(!C) return ''; var key=(C.nt?'NT'+C.nt:(C.n||C.s||''))+'|'+C.c1+'|'+C.c2; if(CR_CACHE[key]) return CR_CACHE[key];
  var h=hashS(C.nt?('nt'+C.nt):(C.n||((C.s||'')+C.c1))), shp=C.nt?0:h%4, pat=(h>>3)%5, K=crColors(C), d=CR_SH[shp], fill='';
  if(C.nt) fill='<svg x="4" y="4" width="40" height="47" viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice">'+flag20Inner(C.nt)+'</svg>';
  else if(pat===0) fill='<rect width="48" height="54" fill="'+K.a+'"/>'+[1,3,5].map(function(i){ return '<rect x="'+(4+i*40/7).toFixed(1)+'" width="'+(40/7).toFixed(1)+'" height="54" fill="'+K.b+'"/>'; }).join('');
  else if(pat===1) fill='<rect width="48" height="54" fill="'+K.a+'"/><rect y="20" width="48" height="12" fill="'+K.b+'"/>';
  else if(pat===2) fill='<rect width="24" height="54" fill="'+K.a+'"/><rect x="24" width="24" height="54" fill="'+K.b+'"/>';
  else if(pat===3) fill='<rect width="48" height="54" fill="'+K.a+'"/><path d="M-4 40 L40 -4 L54 6 L8 52Z" fill="'+K.b+'"/>';
  else fill='<rect width="48" height="54" fill="'+K.a+'"/><path d="'+d+'" fill="none" stroke="'+K.b+'" stroke-width="4" transform="translate(24 27) scale(.74) translate(-24 -27)"/>';
  var crown=shp===3?'<path d="M12 11 L13.5 3.5 L18.5 8 L24 2 L29.5 8 L34.5 3.5 L36 11Z" fill="#e9c25a" stroke="#1b242a" stroke-width="1"/>':'';
  var s='<defs><clipPath id="crc"><path d="'+d+'"/></clipPath><linearGradient id="crg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#crc)">'+fill+'<rect width="48" height="30" fill="url(#crg)"/></g><path d="'+d+'" fill="none" stroke="'+K.e+'" stroke-width="3"/>'+crown;
  CR_CACHE[key]=s; return s; }
function crest20(C, sz){ if(typeof C==='string') C=CL[C]; sz=sz||40; if(!C) return ''; return svgUniq('<svg class="n-cr" width="'+sz+'" height="'+Math.round(sz*1.12)+'" viewBox="0 0 48 54" aria-hidden="true">'+crestInner(C)+'</svg>'); }
crest=function(C, sz){ return crest20(C, sz); };
/* vlag bij landcodes (Interlands, Wereldranglijst en andere lijsten) */
natChip=(function(old){ return function(c){ if(!c) return ''; return '<span class="n-natc">'+flag20(c,20,14)+old(c)+'</span>'; }; })(natChip);
