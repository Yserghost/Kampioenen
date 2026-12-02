# Kampioenen – uitleg voor Claude Code

## Wat dit is
Kampioenen is Jordy's eigen voetbalmanagerspel, in de stijl van World Soccer Champs. Hij speelt het op zijn telefoon (OnePlus, meestal rechtop, soms liggend). Alle wedstrijden worden gesimuleerd; er is geen zelf speelbare wedstrijd meer. Het spel is alleen voor hemzelf.

## Hoe je met Jordy werkt
- Spreek Nederlands, informeel met "je".
- Hij kiest graag uit een korte lijst met opties, en wil bij grote keuzes eerst een voorstel zien.
- Hij wil plezier en overzicht: geen te volle of te zware schermen, geen kleine letters ("ik ben niet blind"), weinig scrollen.
- Uitleg over technische stappen: kleine, genummerde stappen met de exacte knoppen of commando's.
- Wees eerlijk over wat je niet zeker weet, zeker bij echte spelersgegevens.

## Bouwen, testen, publiceren
1. Pas alleen bestanden in `src/` aan, nooit rechtstreeks `index.html`.
2. Bouw: `python build.py` (schrijft `index.html`, kopieert `src/pwa/manifest.json` naar `manifest.json` en schrijft `sw.js` uit `src/pwa/sw.js` met een nieuwe cacheversie, de hash van `index.html`). Commit `index.html`, `manifest.json`, `sw.js` en `icons/` altijd mee.
3. Test: `python tests/smoke_test.py` (vereist `pip install playwright` en `python -m playwright install chromium`). Moet GESLAAGD tonen, zowel rechtop (412x915) als liggend (915x412). De test speelt een seizoen, opent alle schermen, test het formatieslot, het upgradevenster en Trainen, test de biedingen (info-regel, venster vanaf het startscherm, spelerskaart, tabblad Biedingen en Nieuws) en het zoekscherm KOPEN (ook op 393x873: Kane is CA in 2025/26, Wil komen, positiefilter CA, filterblad, eerste rij boven 330 px en minstens 8 rijen zichtbaar rechtop, Buitenkansjes).
   - Balanstest tactiek: `python tests/tactics_balance.py` (per stijlcombinatie 500 wedstrijden, even sterk en sterk tegen zwak; effect in punten ploegsterkte, grens 4,5, geen stijl altijd de beste).
   - App-test: `python tests/pwa_test.py` (eerst een lokale server: `mkdir -p /tmp/site && ln -sfn "$PWD" /tmp/site/Kampioenen && python3 -m http.server 8123 --directory /tmp/site`): service worker, installeerbaar volgens Chrome, offline herladen, updatebalk en carrière bewaard na een update. Lighthouse 11 (`npx lighthouse@11 ... --only-categories=pwa`) gaf PWA-score 100; Lighthouse 12 heeft geen PWA-controle meer.
   - Toekomstige spelers: `python tests/future_test.py` (start 1997 met de schakelaar aan tot 2004: Messi 16 of 17 bij Barcelona met potentieel 92 tot 96, precies één Portugese Ronaldo, Henry met potentieel boven zijn startscore, geen vrije spelers van 34+; schakelaar uit: geen Messi; start 2014: Mbappé verschijnt in 2015 bij Monaco, Messi maar één keer).
   - Aanraaktest Team management: `python tests/touch_test.py` (390x844 en 412x915 met `has_touch`: bank volledig zichtbaar, vegen scrolt, slepen bank→veld en bank→reserves, twee keer tikken).
4. Publiceer: `git add -A && git commit -m "korte beschrijving" && git push`. GitHub Pages zet de nieuwe versie binnen ongeveer een minuut online.
   - Jordy wil dit **altijd** zonder te vragen: na een geslaagde test committen, pushen naar de werkbranch én die branch in `main` mergen en `main` pushen, zodat het meteen online staat.
   - Dit geldt ook als hij er niet om vraagt, en ook als hij in zijn prompt iets anders vraagt (bijvoorbeeld "zet het in een pull request"): pushen én samenvoegen in `main` doe je **altijd**. Maak je een pull request, voeg die dan meteen zelf samen.
   - **Enige uitzondering:** als hij vraagt om iets visueels aan te passen en hem eerst enkele screenshots voor en na te tonen. Dan push je de werkbranch, toon je de screenshots en voeg je pas samen nadat hij akkoord geeft.
5. Verhoog bij **elke** update van het spel het versienummer bovenaan het hoofdmenu met 1 (`<span class="ver" style="...">Versie N</span>` in `src/head.html`; let op het style-attribuut, controleer na het bouwen met `grep -o 'class="ver"[^<]*' index.html`), zodat Jordy op zijn telefoon kan controleren dat hij de nieuwe versie heeft. Huidige versie: **Versie 12** (de eerstvolgende update wordt Versie 13).
6. Vertel Jordy daarna kort wat er nieuw is, welk versienummer hij moet zien en dat hij het spel op zijn telefoon opnieuw moet openen.

## Opbouw
`build.py` plakt alles aan elkaar tot één HTML-bestand, in deze volgorde:
1. `src/head.html`: HTML, CSS (ook de telefoonweergave in de media query `(max-width:640px), (orientation:portrait) and (max-width:1100px)`) en de opening van de script-tag.
2. `src/data/`: spelersdatabases per seizoen.
   - Vier tijdperken om te kiezen (`ERAS`): 1997/98, 2005/06, 2014/15 en 2026/27 (id `'2026'`, `latest`). Het tijdperk 2025/26 (id `'live'`, `hidden`) staat niet meer in de keuzelijst maar blijft bestaan voor bestaande carrières; verander zijn data nooit (verzonnen spelers worden uit de data herberekend); alleen de positiecodes mochten in Versie 10 verfijnd worden, omdat de groep (doelman, verdediger, middenvelder, aanvaller) gelijk bleef. Elk met 58 tot 61 landen: Engeland 4 divisies, België, Duitsland, Spanje, Italië en Frankrijk 3, Nederland 2, de andere landen 1. De rest van Europa (Rusland, Wit-Rusland, ..., Gibraltar) staat in `dbe.js`, `dbe97.js`, `dbe05.js` en `dbe14.js` (en DBE26 in `db26.js`).
   - 2025/26: `db.js` (DB) + `dbw.js` (DBW) + `dbx.js` (DBX: League Two, derde klassen en 9 nieuwe landen).
   - 2026/27: `db26.js` (DB26, DBW26, DBX26, DBE26, `FREE26` = vrije spelers bij de start, `CHAMP26` = kampioenen en Europese winnaars 2025/26 en WK 2026). Gemaakt met `node tools/make2026.js` uit de data van 2025/26 (spelers +1 jaar, promotie en degradatie, transfers zomer 2026, opgeruimde dubbels). Pas wijzigingen aan in dat script en draai het opnieuw. België: 18 clubs, 34 speeldagen, laatste 2 degraderen. Derde klassen hebben in 2026/27 minstens 22 spelers per club (`genFill`).
   - 2014/15: `db14.js` + `dbw14.js` + `dbx14.js`. 2005/06: `db05.js` + `dbw05.js` + `dbx05.js`. 1997/98: `db97.js` (7 hoofdcompetities) + `dbw97.js` (al de rest).
   - Detailposities: `PMAP` in `mgmt.js` zet elke code om naar de groep (`pos`), `dataDet` geeft de detailpositie (`p.det`), nooit buiten de groep. Ze komen uit kennisbestanden in `tools/pos/<SET>.txt` (per club één regel `Clubnaam|codes`, één teken per veldspeler in de volgorde van de data: verdedigers l/c/r, middenvelders v/a, aanvallers l/r/c, `?` = onbekend, spaties tellen niet). `node tools/positions.js list <SET> [LIGA]` toont de spelers, `node tools/positions.js apply` schrijft de codes in de data (weigert bij een fout aantal of een code buiten de groep; spelers zonder kennis krijgen een logische keuze). Draai daarna `node tools/make2026.js`, zodat 2026/27 de posities erft. Gedaan met kennis: de 7 hoofdcompetities in alle tijdperken en alle competities van 2025/26 (en dus 2026/27); de overige competities van 1997/98, 2005/06 en 2014/15 hebben een logische keuze.
   - Een niveau met regionale groepen (bv. Segunda B, Serie C, Regionalliga, Derde klasse A/B) bestaat uit aparte competities met dezelfde `tier`, een id met een letter (`ESP3A`) en `grp`.
   - 1976/77, 1990/91 en 2020/21 zijn verwijderd; een opgeslagen carrière daarin toont een melding (`GONE_ERAS`).
   - Formaat van een competitie: `{id, cty, tier, cont, n, land, c:[clubs]}`. Een club: `[naam, afkorting, kleur1, kleur2, sterkte, budget in miljoen, 'Naam/Positie/Leeftijd/Score/NAT,...']`, met een echte detailpositie (DM = doelman, LA/CV/RA = linksachter, centrale verdediger, rechtsachter, VM/AM = verdedigende en aanvallende middenvelder, LV/RV/CA = linker- en rechtervleugel, centrumspits; bv. `Kane/CA/32/90/ENG`) of een oude letter G, D, M of F (dan kiest het spel een willekeurige detailpositie), en NAT een landcode van 3 letters (FIFA-code; het vijfde veld mag ontbreken, dan geldt het land van de competitie). Ontbrekende spelers worden bij de start aangevuld met verzonnen namen (`NAMES` per land); verzonnen spelers krijgen in 90% het land van hun club, in 10% een ander land uit hetzelfde werelddeel.
3. `src/js/`: de spellogica en schermen, allemaal in één gedeelde globale scope.
   - `mgmt.js`: kern: seizoenen (`ERAS`), nieuwe carrière, wedstrijdsimulatie, speelronde, weekverwerking, transferperiodes (`winInfo`), einde seizoen, opslaan.
   - `store.js`: compact opslaan (LZW-compressie, sleutel `kampioenen_<slot>`), uitgesteld opslaan (`saveSoon`/`saveNow`), `NOSAVE`-vlag bij snel doorspelen.
   - `kv.js`: opslag van carrières en profiel in IndexedDB (`KV.get/set/del`, geheugenbuffer zodat laden synchroon blijft; oude localStorage-carrières worden bij de start overgezet). Kleine instellingen blijven in localStorage.
   - `seed.js`: verzonnen spelers krijgen een vaste seed per club en seizoen (`p.gs`, `genFill`); bij opslaan wordt alleen het verschil met de basis bewaard (`packPL`/`unpackPL`, record `['G', gs, verschil]`).
   - `light.js`: lichte simulatie voor competities zonder jouw club en zonder clubs in een Europese of continentale beker: uitslagen op basis van ploegsterkte (maandelijks bijgewerkt), wedstrijden en goals van spelers één keer per maand (`S.lac`, `flushLight`).
   - `names2.js`: naamlijsten voor de extra landen.
   - `comps2.js`: nationale bekers, Europese bekers met ligafase (Kampioenenbeker, Europabeker, Conferentiebeker), continentale bekers, Wereldbeker voor clubs, supercups, coëfficiënten, promotie en degradatie.
   - `scouts.js`: scouts met opdrachten.
   - `ui3.js` en verder: schermen. Latere bestanden **overschrijven of omwikkelen** functies uit eerdere bestanden (`rDash=(function(old){ return function(v){ old(v); ... }; })(rDash);`). Zoek dus altijd de laatste definitie van een functie op.
   - `ui7.js`: kaartweergave van lijsten rechtop, knop Beste opstelling, eenvoudig kopen.
   - `ui8.js`: slepen om spelers te wisselen (met aanraking pas na 250 ms drukken of een duidelijke zijwaartse beweging; `touch-action: pan-y`, zodat vegen scrolt). De bank en reserves staan rechtop in een raster over meerdere rijen.
   - `ui9.js`: nachtmodus (maanknop, 40% en 60%), twee kolommen rechtop.
   - `ui10.js`: de eerste 15 formaties, overzichtelijk startscherm rechtop.
   - `ui11.js`: zoekfilters in het tabblad KOPEN (ook nationaliteit); het scherm zelf is vervangen door `pos15.js`.
   - `intl.js`: 60 landenploegen (`NTS`, als clubs `NT_XXX` in `CL` met `nt`), wereldranglijst (Elo, startwaarden per seizoen in `NTR`), interlandperiodes (`winRounds`, rond speelronde 6, 11, 16 en 28), kwalificatie, WK/EK/Copa América/Afrika Cup in de zomer, bondscoachjob (`S.job` = club, nt of free; `S.ntc`), trainerspunten en strengheid (`S.coach`), jobaanbiedingen (`S.jobs`). Gebruik `clubIds()` in plaats van `Object.keys(CL)` als je alleen echte clubs wilt. Landen zonder genoeg echte spelers (oude seizoenen) krijgen virtuele internationals (`p.nto`), die nooit bij een club spelen.
   - `comps3.js`: Europese bekers in het formaat van 2005/06, 2014/15 en 2020/21 (Kampioenenbeker met 8 groepen van 4, Europabeker met 8 groepen van 5 of 12 groepen van 4, geen Conferentiebeker), coëfficiënten en plaatsen per seizoen.
   - `match2.js`: wedstrijdstatistieken (balbezit, schoten, op doel, grote kansen), assists, ratings per speler (`p.rs`/`p.rn` = som×10 en aantal, per seizoen), man van de match, uitslagscherm, live verslag bij toppers, derby's (`DERBIES`) en finales, waarschuwing bij geblesseerde of vermoeide spelers.
   - `club2.js`: contracten (automatisch verlengen, scherm Contracten, `S.renew`), clubhistoriek (`S.chist` per club: records, legendes, transferrecords), bouwprojecten met bouwtijd (`S.builds`: stadion, trainings- en jeugdcomplex).
   - `world5.js`: verwijderde seizoenen, namen/bekers/coëfficiënten voor de 9 nieuwe landen, promotie en degradatie over alle niveaus met groepen (`PROMO`, `nMove`, B-ploegen promoveren niet), bekers van 1997/98 (Kampioenenbeker met 6 groepen, Beker der Bekerwinnaars, UEFA-beker, Intercontinentale beker), snelheid (opstellingen en teamsterkte van computerclubs per week in een buffer, geen ratings voor wedstrijden in lagere divisies buiten je eigen competitie) en opslag in blokken (formaat `\u0001Y`, doelpuntenlijsten alleen voor je eigen wedstrijden).
   - `prof.js`: trainersprofiel los van de carrières (`PROF`, eigen opslagsleutel `kampioenen_profile`), trainerspunten per prijs (`prizeTP`, `addTP`), sterrenniveaus (`LV_TP`, `LV_CAP`, `profLevel`), clubs vrijspelen bij een nieuwe carrière (`rowLock`, `clubUnlocked`), scherm Trainersprofiel met export/import-code (`KP1.`), wisselbank met vaste volgorde (`me.bo`, `benchOrder`), terug-gebaar met de History API (`handleBack`).
   - `europe.js`: de 24 extra Europese landen (namen, bekers, coëfficiënten, landenploegen in `NTS_ALL`; `setNTS` kiest per tijdperk welke landenploegen bestaan: Montenegro vanaf 2006, Gibraltar vanaf 2013, Kosovo vanaf 2016; Rusland doet in 2025/26 en 2026/27 niet mee in Europese bekers en toernooien).
   - `ui12.js`: schermen Interlands, Wereldranglijst, Selectie, Profiel en het dashboard als bondscoach.
   - `ui13.js`: mobiele look: eigen SVG-iconen (`ICONS`, `ico()`), onderbalk en DOORGAAN-knop rechtop (`buildNav`), overgangen, optellend geld, feestanimatie (`celebrate`), trillingen (`buzz`, instelling `kampioenen_vib`), lege lijsten (`emptyStates`). Het designsysteem (kleuren, lettertypes, 8-punten-raster) staat in `DESIGN.md` en als CSS-variabelen onderaan `src/head.html`. Tekst is nooit kleiner dan 14 px.
   - `bids.js`: biedingen op je spelers. Info-regel bij elk bod (`bidSnap`, `bidParts`, `bidEl`: naam, positie, score, potentieel via `potRange`, leeftijd, waarde en bedrag, groen boven en rood onder de waarde), venster met Aanvaarden/Meer vragen/Weigeren (`openBidBox`, `bidButtons`), lijst bovenaan het startscherm en op het uitslagscherm (`bidBlock`: max. 3, daarna knop Alle biedingen). Op het startscherm staan alleen nog biedingen als melding; de rest is een bolletje op de knop (`navDots`, `dotHTML`: Transfers bij een open transferperiode, oranje op deadlinedag; Jeugd als je spelers kunt bevorderen; Profiel bij jobaanbiedingen), ook op de onderbalk en liggend op de tegels. Een bericht in Nieuws over een bod bewaart een momentopname (`bid` in `S.inbox`); nieuwe biedingen hebben `o.nw` tot ze op het uitslagscherm getoond zijn; meldingen over biedingen hebben `k:'bid'` in `S.alerts`.
   - `coach5.js`: formatieslot (`S.formLock`, knop `.flock` naast de formatiekeuze; `applyBestXI` in `ui7.js` blijft dan binnen de formatie), trainingsscherm met 5 niveaus per speler (blokjes, voortgang `p.gp` naar het volgende punt, verwachte groei `trExpect`, energie en blessurerisico, uitleg, iedereen in één keer), faciliteiten met cijfers (`facInfo`, `facPanel`, `openFacBox`: nu → na upgrade met prijs en bouwtijd; vervangt `confirmBuild`) en het scherm Club en financiën.
   - `surp6.js`: verrassingen per carrière (instelling `S.surp` = off, norm of veel bij een nieuwe carrière, `NEW_SURP`; `S.sseed` = carrièreseed). `surpApply` geeft spelers van 23 of jonger een afwijkend potentieel (Normaal: σ 2,5 en 3% parels +8 tot +15 (`p.pr`), 3% tegenvallers −5 tot −10; Veel: σ 3,6 en 6%/6%; score ≥ 85: hooguit ±1; nooit onder de score, max. 99). Echte spelers vertrekken van `potBase` (score +9 tot 20 jaar, +5 tot 23, +1 tot 26); verzonnen spelers krijgen het in `genFill` met een seed uit `S.sseed`, zodat er niets extra opgeslagen wordt. Groeitype `gType` (vroegrijp 25%, normaal 50%, laatbloeier 25%, daalleeftijd 29–33) wordt uit de seed afgeleid, niet opgeslagen. Scouting: `potRange` geeft een bereik van ±(12 − 1,5 × (netwerk − 1) − 4 × keer gescout), eigen spelers tellen als 2× gescout; `S.scouted[id]` is nu een teller. "Talenten zoeken" kan parels vinden (`pearlHunt`, `pearlNews`, `S.pearls`). Carrières zonder `S.sseed` (van vóór Versie 6) werken zoals vroeger.
   - `tac7.js`: 9 extra formaties (24 in totaal; keuzevenster per aantal verdedigers, `FNAME` voor lange namen; computer- en landenploegen kiezen in `bestXI` uit de eerste 15 voor de snelheid), tactiek (`S.tac` = {st, m −2..2, t 0..2, s bal/cnt/vle/lan/mix}, standaard Gebalanceerd), tabblad Tactiek (`XSCR.tactic`), effect in `simMatch` via `tacMult`, balbezit via `tacPosShift`, energie via `tacFitCost`, computerploegen via `aiTac` (vast per wedstrijd, ook getoond als verwachte tactiek bij Volgende wedstrijd; zeker na de scoutopdracht Volgende tegenstander), tactiekregel op het uitslagscherm.
   - `era26.js`: start van een carrière in 2026/27 (`seed26`: eindstand met de kampioenen van 2025/26 voor de plaatsing, Europese winnaars voor de historiek, supercups, WK 2026 in de interlandhistoriek, vrije spelers uit `FREE26`).
   - `app9.js`: installeerbare app: registreert `sw.js`, vraagt blijvende opslag aan, toont de balk "Nieuwe versie beschikbaar, tik om bij te werken" (slaat eerst op, activeert dan de nieuwe service worker en herlaadt alleen na die tik) en de knop "Installeer als app" in Instellingen.
   - `pos15.js`: echte detailposities in bestaande carrières (`detMigrate` in `migrate()`, één keer, vlag `S.detV`: echte spelers krijgen de code uit de data via naam en nationaliteit, alleen binnen hun groep; alle opstellingen worden opnieuw berekend, behalve je eigen als het formatieslot aan staat) en het compacte zoekscherm voor KOPEN en Buitenkansjes (`kScreen`, `kList`, `kRow`, filterblad `kSheet`): transferperiode op één regel in de kopbalk, schuivende keuzeknoppen, zoekveld met "Filters · N" en sorteren, positieknoppen (meerdere tegelijk, `BF.pos`), tellijn met de schakelaar Wil komen (`KWILL`, standaard aan, onthouden in `kampioenen_wil`), actieve filters als knoppen met een kruisje, rijen van hooguit 60 px.
   - `fut16.js`: echte toekomstige spelers in 1997/98, 2005/06 en 2014/15 (schakelaar bij de start, `NEW_RF`, per carrière `S.rf`; oude carrières uit). `rfBuild` koppelt spelers over de tijdperken (`RF_SRC`: 1997, 2005, 2014, 2025/26) op land + geboortejaar ±1 + naam: eerst exact, dan `RF_ALIAS`, dan een gedeeltelijke naam (laatste woord gelijk of de ene naam zit in de andere, voornamen of initialen moeten passen) als er precies één kandidaat is; `RF_NOLINK` voor foute koppelingen. Controle: `node tools/future.js` (telling), `fuzzy` (gedeeltelijke namen), `doubts` (twijfelgevallen), `player Naam`. Bij de start: spelers die al in het spel zitten en later hoger scoren krijgen potentieel piek −3 tot piek +1 (`p.rf`), wie 16 tot 21 is en nog niet in de startdata zit verschijnt meteen; elke zomer verschijnt wie 16 wordt (`rfSeason`, `S.rfY` = laatst verwerkt seizoen; de toekomstlijst zelf wordt nooit opgeslagen). Club: `RF_YOUTH` (echte jeugdclub van bekende spelers), anders de club uit zijn eerste tijdperk als hij daar hooguit 21 was, anders een club uit zijn land op een passend niveau (`RF_NEAR` voor landen die niet in het spel zitten). Startscore = eerste bekende score − 3 per jaar (min. 45). Bij computerclubs groeien toekomstige sterren met speelminuten richting hun potentieel (`seasonAge`). Nieuws "Jong talent" bij piekscore 85+. Voor alle carrières: vrije spelers van 33+ stoppen en computerclubs laten spelers van 38+ stoppen zolang ze 18 spelers houden (`rfRetire`), computerclubs verlengen het contract van hun 11 beste spelers (`aiKeepCore`) en `aiSignFree` sorteert de vrije spelers één keer (sneller).
   - `src/pwa/`: `icon.svg` (bron van het icoon; PNG's maken met `python tools/make_icons.py` naar `icons/`), `manifest.json` (start_url en scope `./`, dus `/Kampioenen/`) en `sw.js` (pagina eerst van het netwerk, offline uit de cache; iconen uit de cache; Google-lettertypes uit de cache en op de achtergrond bijgewerkt). De service worker raakt IndexedDB en localStorage nooit aan.
   - `tail3.js`: opstart, menu's, instellingen en `window.__K` (testhaken).

## Training, groei en faciliteiten (formules in `mgmt.js`, ook gebruikt voor alle uitleg)
- Wekelijkse groei (alleen je eigen spelers, één keer per competitiespeelronde): `growRate` = `trainBase` × leeftijd × trainingsniveau × speeltijd, maximaal 0,95. Elke week komt er `growRate × (0,5 tot 1,5)` bij `p.gp`; bij 1 stijgt de score met 1 punt. Geen groei boven het potentieel.
  - `trainBase` = 0,05 + 0,006 × trainingscomplex (niveau 1 tot 20).
  - Leeftijd (`AGEG`, groeitype Normaal): tot 23 jaar ×1,6, 24–28 ×1,0, vanaf 29 ×0,4. Vroegrijp: tot 21 ×2,0, 22–23 ×1,6, daarna ×0,3. Laatbloeier: tot 21 ×1,1, 22–27 ×1,4, daarna ×0,45 (`GT` in `surp6.js`).
  - Speeltijd: gespeeld die week ×1,2, niet gespeeld ×0,85, uitgeleend ×1,3 (week zonder wedstrijd ×1).
  - Einde seizoen (alle spelers, `seasonAge`): na de verjaardag jonge spelers +0 tot +2 (niet boven het potentieel; tot 22/24/27 jaar volgens het groeitype, parels +0 tot +1 extra), vanaf de daalleeftijd (29–33, oude carrières 31) −0 tot −3.
- Trainingsniveaus (`TRL`):

| Niveau | Groei | Energie per week | Blessure op training per week |
|---|---|---|---|
| Rust | ×0,3 (en +1 vorm) | +8 | 0% |
| Licht | ×0,65 | +4 | 0% |
| Normaal | ×1 | 0 | 0% |
| Intensief | ×1,45 | −4 | 1,2% (1 tot 2 weken) |
| Zwaar | ×1,9 | −9 | 3% (1 tot 3 weken) |

- Energie: een wedstrijd kost 8 tot 14% (+4 bij hoge druk); elke week +`fitRecover` = 10 + 2 × medisch centrum; daarna het trainingseffect (tussen 40 en 100%). Oude waarde `extra` wordt in `migrate()` Intensief.
- Medisch centrum (1–5): blessurekans per basisspeler per wedstrijd `matchInjChance` = 0,009 × (1,2 − 0,1 × niveau). Onderhoud +6.000 × eco per week per niveau.
- Jeugdcomplex (1–20): `youthCount` = 5 + niveau/5 (naar beneden) talenten per seizoen, score 46 + 0,9 × niveau (−4 tot +6), potentieel score + 6 tot 16 + niveau/3.
- Scoutingnetwerk (1–5): in nieuwe carrières maakt elk niveau het potentieelbereik 1,5 punt nauwkeuriger (zie `surp6.js`); in oude carrières zie je vanaf niveau 4 het potentieel van alle spelers.
- Stadion: toeschouwers `homeAtt`, tickets `ticketInc` (zelfde formule als `weekly`).

## Tactiek (`tac7.js`)
- Stijlen: Gebalanceerd (m0, normaal, gemengd), Tiki-taka (m+1, normaal, balbezit), Balbezit (m0, rustig, balbezit), Counter (m−1, snel, counter), Vleugelspel (m+1, normaal, vleugel), Lange ballen (m0, snel, lang), Bus parkeren (m−2, rustig, gemengd), Totaalvoetbal (m+2, snel, gemengd).
- Mentaliteit m: eigen kansen én kansen van de tegenstander ×(1 + 0,06 × m). Tempo: beide ×(1 + 0,05 × (tempo − 1)); snel kost 4% extra energie per wedstrijd, rustig 2% minder (zeer aanvallend nog +2%).
- Speelstijl (constanten `TK`): balbezit eigen ×0,89 en tegenstander ×0,91, +18% tegen een diep blok (bus); counter +22% tegen aanvallende ploegen of balbezit, +14% tegen vleugelspel (de grootste bonus telt), −25% tegen verdedigende ploegen; vleugelspel +18% tegen een diep blok, +11% tegen lange ballen; lange ballen +18% tegen druk (m + tempo − 1 ≥ 1), +25% tegen zware druk (≥ 3), −18% tegen balbezit. Spelers: ±14% volgens PAS van de middenvelders (balbezit), SPD voorin (counter), flanken en spitsen.
- Eindfactor per ploeg tussen 0,75 en 1,35. Gemeten (500 wedstrijden per combinatie): grootste effect ongeveer 2,7 punten ploegsterkte.
- Sterk en zwak (gemeten, ≥ 0,8 punt):

| Stijl | Sterk tegen | Zwak tegen |
|---|---|---|
| Gebalanceerd | Counter, Lange ballen | – (veilig) |
| Tiki-taka | Lange ballen, Bus parkeren | Counter |
| Balbezit | Lange ballen, Bus parkeren | Counter |
| Counter | Tiki-taka, Balbezit, Vleugelspel, Totaalvoetbal | Gebalanceerd, Bus parkeren |
| Vleugelspel | Bus parkeren | Counter |
| Lange ballen | Totaalvoetbal | Balbezit, Tiki-taka, Gebalanceerd, Bus parkeren |
| Bus parkeren | Counter, Lange ballen | Tiki-taka, Balbezit, Vleugelspel |
| Totaalvoetbal | – | Counter, Lange ballen |

- Bus parkeren geeft minder goals aan beide kanten; daardoor haalt een zwakke ploeg er meer punten mee tegen een sterke (0,91 → 1,12 punten per wedstrijd in de balanstest).

## Belangrijk
- Breek nooit bestaande opgeslagen carrières. Nieuwe velden krijgen een standaardwaarde in `migrate()`.
- `NARROW()` bepaalt de telefoonweergave. De Claude-app gaf rechtop een breedte van ongeveer 800 px door, daarom telt elk rechtop scherm tot 1100 px als telefoon.
- Snelheid: een speelweek simuleert 78 tot 80 competities en ongeveer 1.300 clubs (ongeveer 30 ms op een pc dankzij de lichte simulatie). Een opgeslagen carrière is ongeveer 460.000 tekens (start 1997: 325.000, na 15 seizoenen 493.000; met echte toekomstige spelers 350.000 en 539.000). Opslaan duurt ongeveer 180 ms en gebeurt daarom uitgesteld.

## Nog te doen (Jordy's plan)
- **Fase 3, carrière:** trainersprofiel, trainerspunten (ook promoties), sterrenniveaus en clubs vrijspelen zijn klaar. Jobaanbiedingen, ontslag volgens de strengheid en bondscoach bestaan ook. Nog te doen: drie startmanieren (kleine club naar keuze, werkloos met aanbiedingen, een al vrijgespeelde club) en trainer en speler van het jaar.
- **Landenploegen:** klaar (tot 60 landen, EK, WK, Copa América, Afrika Cup en bondscoach). Een Gold Cup zit er nog niet in.
- **Wereld:** er komen tijdens een carrière geen nieuwe verzonnen spelers bij in de rest van de wereld; alleen je jeugdacademie en scouts maken nieuwe talenten. In 1997/98, 2005/06 en 2014/15 komen wel de echte toekomstige spelers (tot de spelers van 2025/26 op zijn).
- **Fase 4:** de vier tijdperken (1997/98, 2005/06, 2014/15, 2026/27) hebben de volledige wereld.
- **Wensen:** carrière exporteren en importeren met een code.

