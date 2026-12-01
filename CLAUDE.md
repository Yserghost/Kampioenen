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
2. Bouw: `python build.py` (schrijft `index.html`).
3. Test: `python tests/smoke_test.py` (vereist `pip install playwright` en `python -m playwright install chromium`). Moet GESLAAGD tonen, zowel rechtop (412x915) als liggend (915x412).
4. Publiceer: `git add -A && git commit -m "korte beschrijving" && git push`. GitHub Pages zet de nieuwe versie binnen ongeveer een minuut online.
   - Jordy wil dit **altijd** zonder te vragen: na een geslaagde test committen, pushen naar de werkbranch én die branch in `main` mergen en `main` pushen, zodat het meteen online staat.
5. Vertel Jordy daarna kort wat er nieuw is en dat hij het spel op zijn telefoon opnieuw moet openen.

## Opbouw
`build.py` plakt alles aan elkaar tot één HTML-bestand, in deze volgorde:
1. `src/head.html`: HTML, CSS (ook de telefoonweergave in de media query `(max-width:640px), (orientation:portrait) and (max-width:1100px)`) en de opening van de script-tag.
2. `src/data/`: spelersdatabases per seizoen.
   - `db.js` (DB) en `dbw.js` (DBW) vormen samen 2025/26: 7 hoofdcompetities plus 29 extra competities (tweede klassen, 14 extra Europese landen, Brazilië, Argentinië, MLS, Mexico, Egypte, Marokko, Zuid-Afrika).
   - `db05.js` + `dbw05.js` (2005/06), `db14.js` + `dbw14.js` (2014/15), `db20.js` + `dbw20.js` (2020/21): dezelfde wereld als 2025/26 (36 competities, 28 landen), met de clubs van toen.
   - `db76.js`, `db90.js`, `db97.js`: oudere seizoenen met 7 competities.
   - Formaat van een competitie: `{id, cty, tier, cont, n, land, c:[clubs]}`. Een club: `[naam, afkorting, kleur1, kleur2, sterkte, budget in miljoen, 'Naam/Positie/Leeftijd/Score/NAT,...']`, met positie G, D, M of F en NAT een landcode van 3 letters (FIFA-code; het vijfde veld mag ontbreken, dan geldt het land van de competitie). Ontbrekende spelers worden bij de start aangevuld met verzonnen namen (`NAMES` per land); verzonnen spelers krijgen in 90% het land van hun club, in 10% een ander land uit hetzelfde werelddeel.
3. `src/js/`: de spellogica en schermen, allemaal in één gedeelde globale scope.
   - `mgmt.js`: kern: seizoenen (`ERAS`), nieuwe carrière, wedstrijdsimulatie, speelronde, weekverwerking, transferperiodes (`winInfo`), einde seizoen, opslaan.
   - `store.js`: compact opslaan (LZW-compressie, sleutel `kampioenen_<slot>`), uitgesteld opslaan (`saveSoon`/`saveNow`), `NOSAVE`-vlag bij snel doorspelen.
   - `names2.js`: naamlijsten voor de extra landen.
   - `comps2.js`: nationale bekers, Europese bekers met ligafase (Kampioenenbeker, Europabeker, Conferentiebeker), continentale bekers, Wereldbeker voor clubs, supercups, coëfficiënten, promotie en degradatie.
   - `scouts.js`: scouts met opdrachten.
   - `ui3.js` en verder: schermen. Latere bestanden **overschrijven of omwikkelen** functies uit eerdere bestanden (`rDash=(function(old){ return function(v){ old(v); ... }; })(rDash);`). Zoek dus altijd de laatste definitie van een functie op.
   - `ui7.js`: kaartweergave van lijsten rechtop, knop Beste opstelling, eenvoudig kopen.
   - `ui8.js`: slepen om spelers te wisselen.
   - `ui9.js`: nachtmodus (maanknop, 40% en 60%), twee kolommen rechtop.
   - `ui10.js`: 15 formaties, formatiekeuze, overzichtelijk startscherm rechtop.
   - `ui11.js`: zoekfilters in het tabblad KOPEN (ook nationaliteit).
   - `intl.js`: 28 landenploegen (`NTS`, als clubs `NT_XXX` in `CL` met `nt`), wereldranglijst (Elo, startwaarden per seizoen in `NTR`), interlandperiodes (`winRounds`, rond speelronde 6, 11, 16 en 28), kwalificatie, WK/EK/Copa América/Afrika Cup in de zomer, bondscoachjob (`S.job` = club, nt of free; `S.ntc`), trainerspunten en strengheid (`S.coach`), jobaanbiedingen (`S.jobs`). Gebruik `clubIds()` in plaats van `Object.keys(CL)` als je alleen echte clubs wilt. Landen zonder genoeg echte spelers (oude seizoenen) krijgen virtuele internationals (`p.nto`), die nooit bij een club spelen.
   - `comps3.js`: Europese bekers in het formaat van 2005/06, 2014/15 en 2020/21 (Kampioenenbeker met 8 groepen van 4, Europabeker met 8 groepen van 5 of 12 groepen van 4, geen Conferentiebeker), coëfficiënten en plaatsen per seizoen.
   - `match2.js`: wedstrijdstatistieken (balbezit, schoten, op doel, grote kansen), assists, ratings per speler (`p.rs`/`p.rn` = som×10 en aantal, per seizoen), man van de match, uitslagscherm, live verslag bij toppers, derby's (`DERBIES`) en finales, waarschuwing bij geblesseerde of vermoeide spelers.
   - `club2.js`: contracten (automatisch verlengen, scherm Contracten, `S.renew`), clubhistoriek (`S.chist` per club: records, legendes, transferrecords), bouwprojecten met bouwtijd (`S.builds`: stadion, trainings- en jeugdcomplex).
   - `ui12.js`: schermen Interlands, Wereldranglijst, Selectie, Profiel en het dashboard als bondscoach.
   - `tail3.js`: opstart, menu's, instellingen en `window.__K` (testhaken).

## Belangrijk
- Breek nooit bestaande opgeslagen carrières. Nieuwe velden krijgen een standaardwaarde in `migrate()`.
- `NARROW()` bepaalt de telefoonweergave. De Claude-app gaf rechtop een breedte van ongeveer 800 px door, daarom telt elk rechtop scherm tot 1100 px als telefoon.
- Snelheid: een speelweek simuleert ongeveer 36 competities (ongeveer 75 ms op een pc). Opslaan duurt ongeveer 160 ms en gebeurt daarom uitgesteld.

## Nog te doen (Jordy's plan)
- **Fase 3, carrière:** trainerspunten bestaan al in een voorlopige vorm (titels, bekers, Europese prijzen en toernooien als bondscoach), nog niet voor promoties; clubs vrijspelen per sterrenniveau (5 niveaus, de eerste carrière start in de laagste divisies), drie startmanieren (kleine club naar keuze, werkloos met aanbiedingen, een al vrijgespeelde club), jobaanbiedingen, ontslag volgens de strengheid per carrière (ontspannen, normaal, realistisch), bondscoach als aparte job, trainer en speler van het jaar.
- **Landenploegen:** klaar (28 landen, EK, WK, Copa América, Afrika Cup en bondscoach). Een Gold Cup zit er nog niet in.
- **Fase 4:** 2020/21, 2014/15 en 2005/06 zijn klaar. Nog te doen: de oudere seizoenen, en een live seizoen 2026/27 met de transfers van die zomer.
- **Wensen:** carrière exporteren en importeren met een code, en een offline app-versie (manifest en service worker) met eigen icoon.
