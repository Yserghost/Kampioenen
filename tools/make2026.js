// Maakt src/data/db26.js (seizoen 2026/27) uit de data van 2025/26.
// Gebruik: node tools/make2026.js
const fs=require('fs'), path=require('path'); const D=JSON.parse(JSON.stringify(require('./load25.js')()));
const SETS={DB:'DB26', DBW:'DBW26', DBX:'DBX26', DBE:'DBE26'}, LOG=[], WARN=[];
const leagues=()=>[].concat(D.DB, D.DBW, D.DBX, D.DBE);
const lg=id=>{ const L=leagues().find(x=>x.id===id); if(!L) throw new Error('competitie '+id); return L; };
const club=n=>{ for(const L of leagues()) for(const c of L.c) if(c[0]===n) return c; throw new Error('club '+n); };
const pl=c=>c[6]?c[6].split(',').filter(Boolean):[]; const setPl=(c,a)=>{ c[6]=a.join(','); };
// 1. alle spelers een jaar ouder
leagues().forEach(L=>L.c.forEach(c=>setPl(c, pl(c).map(s=>{ const f=s.split('/'); f[2]=String(+f[2]+1); return f.join('/'); }))));
// 2. promotie en degradatie
function moveClub(n, from, to){ const A=lg(from), B=lg(to), i=A.c.findIndex(c=>c[0]===n); if(i<0) throw new Error(n+' niet in '+from); B.c.push(A.c.splice(i,1)[0]); LOG.push(n+': '+from+' → '+to); }
[['Coventry City','ENG2','ENG'],['Ipswich Town','ENG2','ENG'],['Hull City','ENG2','ENG'],['West Ham United','ENG','ENG2'],['Burnley','ENG','ENG2'],['Wolverhampton','ENG','ENG2'],
 ['Oxford United','ENG2','ENG3'],['Leicester City','ENG2','ENG3'],['Sheffield Wednesday','ENG2','ENG3'],['Lincoln City','ENG3','ENG2'],['Cardiff City','ENG3','ENG2'],['Bolton Wanderers','ENG3','ENG2'],
 ['Racing Santander','ESP2','ESP'],['Deportivo La Coruña','ESP2','ESP'],['Málaga CF','ESP2','ESP'],['Real Oviedo','ESP','ESP2'],['Girona','ESP','ESP2'],['Mallorca','ESP','ESP2'],
 ['CD Mirandés','ESP2','ESP3A'],['Cultural Leonesa','ESP2','ESP3A'],['SD Huesca','ESP2','ESP3B'],['Real Zaragoza','ESP2','ESP3B'],['CD Tenerife','ESP3A','ESP2'],['Celta B','ESP3A','ESP2'],['CD Eldense','ESP3B','ESP2'],['CE Sabadell','ESP3B','ESP2'],
 ['FC Schalke 04','GER2','GER'],['SV Elversberg','GER2','GER'],['SC Paderborn 07','GER2','GER'],['VfL Wolfsburg','GER','GER2'],['FC St. Pauli','GER','GER2'],['1. FC Heidenheim','GER','GER2'],
 ['Venezia','ITA2','ITA'],['Frosinone','ITA2','ITA'],['Monza','ITA2','ITA'],['Pisa','ITA','ITA2'],['Hellas Verona','ITA','ITA2'],['Cremonese','ITA','ITA2'],
 ['Le Mans FC','FRA2','FRA'],['ES Troyes AC','FRA2','FRA'],['FC Metz','FRA','FRA2'],['FC Nantes','FRA','FRA2'],
 ['SC Cambuur','NED2','NED'],['Willem II','NED2','NED'],['NAC Breda','NED','NED2'],['Heracles Almelo','NED','NED2'],
 ['SK Beveren','BEL2','BEL'],['KV Kortrijk','BEL2','BEL'],['Lommel SK','BEL2','BEL'],['FCV Dender','BEL','BEL2']].forEach(m=>moveClub(...m));
// 3. transfers zomer 2026: [naam in de data, van, naar, opmerking]
function take(name, from){ const c=club(from), a=pl(c), i=a.findIndex(s=>s.split('/')[0]===name); if(i<0) throw new Error(name+' niet bij '+from); const s=a.splice(i,1)[0]; setPl(c,a); return s; }
function put(s, to){ const c=club(to); setPl(c, pl(c).concat([s])); }
const TR=[['Enzo Fernández','Chelsea','Manchester City'],['Barcola','Paris Saint-Germain','Liverpool'],['Rogers','Aston Villa','Chelsea'],['Anderson','Nottingham Forest','Manchester City'],['Diomande','RB Leipzig','Real Madrid'],
 ['Tonali','Newcastle United','Tottenham Hotspur'],['Fernandes','West Ham United','Tottenham Hotspur'],['Savinho','Manchester City','Tottenham Hotspur'],['Bouaddi','LOSC Lille','Manchester City'],['Bruno Guimarães','Newcastle United','Arsenal'],
 ['Gordon','Newcastle United','FC Barcelona'],['Baleba','Brighton','Manchester United'],['Rodri','Manchester City','FC Barcelona'],['Jackson','Bayern München','Aston Villa','gehuurd van Chelsea in 2025/26'],['Gonçalo Ramos','Paris Saint-Germain','AC Milan'],
 ['Ndiaye','Everton','Manchester City'],['Jacquet','Stade Rennais','Liverpool'],['Martínez','Aston Villa','Chelsea'],['Marmoush','Manchester City','Tottenham Hotspur','huur'],['Delap','Chelsea','Nottingham Forest'],
 ['González','Manchester City','Newcastle United'],['Jones','Liverpool','Inter'],['Konsa','Aston Villa','Arsenal'],['Ferran Torres','FC Barcelona','Paris Saint-Germain'],['Romero','Tottenham Hotspur','Atlético Madrid'],
 ['Godts','Ajax','Paris Saint-Germain'],['Spence','Tottenham Hotspur','Inter'],['Chavarría','Rayo Vallecano','Chelsea'],['Araujo','FC Barcelona','Liverpool','huur'],['Chalobah','Chelsea','Como'],
 ['Tielemans','Aston Villa','Manchester United'],['Senesi','AFC Bournemouth','Tottenham Hotspur'],['Van Hecke','Brighton','Tottenham Hotspur'],['Dúbravka','Burnley','Tottenham Hotspur'],['Digne','Aston Villa','Paris Saint-Germain'],
 ['Lacroix','Crystal Palace','Chelsea'],['Suzuki','Parma','Aston Villa'],['Reitz','Borussia Mönchengladbach','RB Leipzig'],['Molina','Atlético Madrid','Roma'],['Abline','FC Nantes','AS Monaco'],['Akliouche','AS Monaco','Paris Saint-Germain'],
 ['Bernardo Silva','Manchester City','Real Madrid','transfervrij'],['Konaté','Liverpool','Real Madrid','transfervrij'],['Dumfries','Inter','Real Madrid','transfervrij'],['Cucurella','Chelsea','Real Madrid','transfervrij'],
 ['Robertson','Liverpool','Tottenham Hotspur','transfervrij'],['Stones','Manchester City','Inter','transfervrij'],['Lewandowski','FC Barcelona','Chicago Fire','transfervrij']];
TR.forEach(t=>{ put(take(t[0],t[1]), t[2]); LOG.push(t[0]+': '+t[1]+' → '+t[2]+(t[3]?' ('+t[3]+')':'')); });
// spelers die niet in de data stonden
[['Awoniyi/CA/29/74/NGA','Coventry City','van Nottingham Forest'],['Palestra/RA/21/78/ITA','Chelsea','van Atalanta']].forEach(x=>{ put(x[0],x[1]); LOG.push('Toegevoegd: '+x[0]+' bij '+x[1]+' ('+x[2]+')'); });
// 4. vertrokken naar competities buiten het spel en vrije spelers
const FREE=[]; [['Martinelli','Arsenal','Al-Hilal'],['Summerville','West Ham United','Al-Hilal'],['Watkins','Aston Villa','Al-Hilal'],['Reijnders','Manchester City','Al-Qadsiah']].forEach(x=>{ take(x[0],x[1]); LOG.push(x[0]+': '+x[1]+' → '+x[2]+' (uit het spel)'); });
FREE.push(take('Salah','Liverpool')); LOG.push('Salah: Liverpool → vrije speler');
// 4b. dubbels uit de data van 2025/26 (speler vertrok in de zomer van 2025 maar stond nog bij zijn oude club)
[['Ndoye','Bologna','Nottingham Forest'],['Estupiñán','Brighton','AC Milan'],['Badé','Sevilla','Bayer Leverkusen'],['Echeverri','Bayer Leverkusen','Girona'],['Truffert','Stade Rennais','AFC Bournemouth'],
 ['Roefs','NEC Nijmegen','Sunderland'],['Bednarek','Southampton','FC Porto'],['Dendoncker','RSC Anderlecht','Real Oviedo'],['Watanabe','KAA Gent','Feyenoord'],['Raskin','KV Mechelen','Rangers']].forEach(x=>{ take(x[0],x[1]); LOG.push('Dubbel opgeruimd: '+x[0]+' (weg bij '+x[1]+', blijft bij '+x[2]+')'); });
// 5. jonge spelers met een duidelijke doorbraak (eigen inschatting, met mate)
const BUMP={'Diomande|Real Madrid':81, 'Bouaddi|Manchester City':79, 'Jacquet|Liverpool':78, 'Godts|Paris Saint-Germain':79, 'Abline|AS Monaco':77};
Object.keys(BUMP).forEach(k=>{ const [n,cn]=k.split('|'), c=club(cn); setPl(c, pl(c).map(s=>{ const f=s.split('/'); if(f[0]===n){ LOG.push('Doorbraak: '+n+' '+f[3]+' → '+BUMP[k]); f[3]=String(BUMP[k]); } return f.join('/'); })); });
// 6. controle: dubbele spelers en aantal spelers
const seen={}; leagues().forEach(L=>L.c.forEach(c=>pl(c).forEach(s=>{ const f=s.split('/'), k=f[0]+'|'+f[2]+'|'+(f[4]||L.cty||L.id); (seen[k]=seen[k]||[]).push(c[0]); })));
Object.keys(seen).forEach(k=>{ if(seen[k].length>1) WARN.push('Dubbel? '+k+': '+seen[k].join(', ')); });
['BEL','NED','ENG','ESP','GER','ITA','FRA','ENG2','ENG3','ESP2','ESP3A','ESP3B','BEL2'].forEach(id=>LOG.push('Grootte '+id+': '+lg(id).c.length+' clubs'));
// 7. wegschrijven
const ser=(name, arr)=>'var '+name+'=[\n'+arr.map(L=>{ const h=Object.assign({}, L); delete h.c; return JSON.stringify(h).replace(/}$/, ', "c":[\n')+L.c.map(c=>JSON.stringify(c)).join(',\n')+']}'; }).join(',\n')+'];\n';
let out='/* Seizoen 2026/27: gemaakt met tools/make2026.js uit de data van 2025/26 (spelers 1 jaar ouder, promotie en degradatie, transfers zomer 2026). */\n';
Object.keys(SETS).forEach(k=>{ out+=ser(SETS[k], D[k]); });
out+='var FREE26='+JSON.stringify(FREE)+';\n';
out+='var CHAMP26={lg:{ENG:"Arsenal", ESP:"FC Barcelona", GER:"Bayern München", ITA:"Inter", FRA:"Paris Saint-Germain", NED:"PSV"}, cl:"Paris Saint-Germain", el:"Aston Villa", ecl:"Crystal Palace", wk:["ESP","ARG"]};\n';
fs.writeFileSync(path.join(__dirname,'..','src','data','db26.js'), out);
console.log(LOG.join('\n')); console.log(WARN.length?WARN.join('\n'):'Geen dubbele spelers.'); console.log('db26.js:', out.length, 'tekens');
