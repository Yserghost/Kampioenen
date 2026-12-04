# Kampioenen – design

Doel: het spel moet eruitzien en aanvoelen als een mobiele game van een topstudio. De werking en de indeling in de stijl van World Soccer Champs blijven hetzelfde. Rechtop is de hoofdzaak, liggend blijft werken.

## 1. Doorlichting (vóór deel C)

Screenshots van elk scherm rechtop (390x844 en 412x915) en liggend (915x412). Per scherm wat er beter kon:

| Scherm | Wat er beter kon |
|---|---|
| Hoofdmenu | Lichte paarse kopbalk die vloekt met de donkere achtergrond. Lichtgrijze knoppen met emoji als icoon. Geen samenhang met het spel. |
| Carrièrekeuze (seizoen, land, club) | Kaartjes zonder diepte. Kleine sterren. Geen duidelijke status (vrij of op slot). |
| Startscherm (Home) | 19 tegels met emoji's in verschillende stijlen, veel scrollen. DOORGAAN staat rechtsboven, buiten bereik van de duim. Labels van 11 tot 13 px. Meldingen als lichte vlakken met emoji. |
| Team management | Badges, energie en namen drummen op het veld. Kleine letters onder de spelers. Uitleg in klein grijs. |
| Transfers en KOPEN | Rode tabbladen lopen buiten beeld. Veel losse keuzelijsten. "0 spelers gevonden" als kale tekst. |
| Lijsten (stand, stats, trainen, enz.) | Lichtgrijze kaarten met donkere tekst op een donkere achtergrond, een harde overgang. Tweede regel in 11 tot 12 px. Schuine linkerrand (clip-path) oogt verouderd. |
| Bekers | Namen en logo's van lange clubnamen botsen met de score. |
| Club en financiën | Twee smalle kolommen op 390 px. De tabbladen voor ticketprijzen vallen buiten het kader. |
| Spelerskaart | Grijze kaart zonder identiteit. Statistieken klein en grijs. |
| Uitslag en waarschuwing | Venster midden in het scherm, ver van de duim. Geen animatie. |
| Live verslag | Goed leesbaar, maar sober. |
| Zijlade (menu) | Alleen tekst, geen iconen. |
| Trofeeën, nieuws en contracten | Lege lijsten tonen alleen een kort zinnetje. |
| Liggend | Werkt, maar de kopbalk neemt veel hoogte in. |

## 2. Designsysteem

**Kleuren** (sinds Versie 14, zie hoofdstuk 8; CSS-variabelen `--n-*` in `src/style18.css`, de oude `--d-*` en `--gold` wijzen nu naar dit palet)
- Basis: achtergrond `#0e1418` met een zachte gloed `#24313a`, kaarten van `#1b242a` naar `#12181c`, randen `#2c3840`.
- Goud: `#f3d27a` (licht), `#c9a24a` (midden), `#8d7639` (donker, randen).
- Tekst: `#f6f1e3`, gedempt `#a9b4ba`.
- Status: groen `#2bd46b`, rood `#ff5a4e` en `#ff8a7a`, oranje `#ffb020`, blauw `#4fb3ff` (alleen in balken).
- De clubkleur staat alleen nog in het logo.

**Typografie**
- Titels, cijfers en knoppen: Barlow Condensed, vaak schuin (italic 800) voor koppen (reserve: Roboto Condensed, Arial Narrow).
- Tekst: Barlow (reserve: Roboto Condensed, Arial).
- Minimaal 14 px, nergens kleiner. Alle kleinere groottes in CSS en code zijn op 14 px gezet.

**Ruimte en vormen**
- 8-punten-raster: `--s1 8px`, `--s2 16px`, `--s3 24px`.
- Afgeronde kaarten: `--r-s 10px`, `--r-m 14px`, `--r-l 20px`.
- Diepte: `--sh1` en `--sh2`.
- Knoppen hebben een "harde" schaduw onderaan en zakken 3 px in als je tikt.

**Iconen**
- Eigen set van ongeveer 45 SVG-iconen (`ICONS` in `src/js/ui13.js`), allemaal lijniconen met dezelfde dikte. Ze vervangen de emoji's in het startscherm, de onderbalk, de zijlade, het hoofdmenu en de meldingen.

**Tikvlakken en veilige zones**
- Alle knoppen en tabbladen zijn minstens 44 px hoog.
- De kopbalk, de onderbalk en de DOORGAAN-knop houden rekening met `env(safe-area-inset-*)`.

## 3. Navigatie rechtop

- **Vaste onderbalk** met vijf plekken: Home, Team, Transfers, Competitie en Meer. Meer opent de zijlade. Als bondscoach worden dat Home, Selectie, Team, Interlands en Meer.
- **Grote groene DOORGAAN-knop** onderaan op Home, binnen bereik van de duim. Op de andere schermen staat alleen de onderbalk. In het zoekscherm heet de knop bovenaan ZOEKEN.
- **Liggend:** de oude kopbalk met DOORGAAN blijft.

## 4. Schermen

- **Home:** donkere kaarten met diepte, iconen in goud, meldingen met een gekleurd icoonvak (rood, groen, oranje, blauw).
- **Lijsten:** donkere kaarten in plaats van lichtgrijs, jouw club met een gouden rand, tabbladen als pillen (actief in goud).
- **Spelerskaart:** in de stijl van een kaart uit een voetbalgame.
  - Goud vanaf 80, zilver vanaf 70, anders brons.
  - Grote score en positie, landcode en clublogo links, groot gezicht.
  - Naam in een band, zes statistieken in twee rijen.
- **Vensters:** donker, zoals de rest van het spel, en ze schuiven rechtop als een blad van onderen in beeld.
- **Lijsten op telefoons:** in één kolom, zodat namen en waarden niet worden afgekapt.
- **Start- en keuzeschermen:** donkere balken en kaartjes, met een gouden knop voor een nieuwe carrière.
- **Team management:** minder drukte op het veld (het energiepercentage staat alleen nog op de bank en de spelerskaart), duidelijke icoontjes voor blessures en vermoeidheid.
- **Club en Scouts:** op smalle telefoons in één kolom.

## 5. Beleving

- **Overgangen:** het scherm schuift zacht in beeld (200 ms) als je van scherm wisselt.
- **Optellende bedragen:** het geld in de kopbalk telt op of af, met een groene of rode kleur.
- **Feestanimatie:** confetti en een grote titel bij een prijs en bij een nieuw sterrenniveau.
- **Trillingen:** korte trillingen bij een goal van je club in het live verslag, bij een prijs en bij een nieuw sterrenniveau. Je zet ze uit in Instellingen of in de zijlade ("Trillingen: aan/uit").
- **Lege lijsten:** een icoon met een korte uitleg, bijvoorbeeld geen nieuws, geen biedingen, geen aflopende contracten of geen spelers gevonden.
- **Licht gehouden:** geen bibliotheken, alleen CSS en een paar regels JavaScript. Met "minder beweging" aan op de telefoon vallen de animaties weg.

## 6. Voor en na (rechtop, 390x844)

| Scherm | Voor | Na |
|---|---|---|
| Hoofdmenu | ![](docs/design/before_menu.jpg) | ![](docs/design/after_menu.jpg) |
| Home | ![](docs/design/before_dash.jpg) | ![](docs/design/after_dash.jpg) |
| Team management | ![](docs/design/before_team.jpg) | ![](docs/design/after_team.jpg) |
| Stand | ![](docs/design/before_table.jpg) | ![](docs/design/after_table.jpg) |
| Transfers / KOPEN | ![](docs/design/before_trf.jpg) | ![](docs/design/after_trf.jpg) |
| Bekers | ![](docs/design/before_world.jpg) | ![](docs/design/after_world.jpg) |
| Club en financiën | ![](docs/design/before_club.jpg) | ![](docs/design/after_club.jpg) |
| Spelerskaart | ![](docs/design/before_playercard.jpg) | ![](docs/design/after_playercard.jpg) |
| Na DOORGAAN | ![](docs/design/before_result.jpg) | ![](docs/design/after_result.jpg) |
| Zijlade | ![](docs/design/before_drawer.jpg) | ![](docs/design/after_drawer.jpg) |
| Trainersprofiel | ![](docs/design/before_profile.jpg) | ![](docs/design/after_profile.jpg) |
| Interlands | ![](docs/design/before_intl.jpg) | ![](docs/design/after_intl.jpg) |
| Home liggend (915x412) | ![](docs/design/before_landscape_dash.jpg) | ![](docs/design/after_landscape_dash.jpg) |


### Zoekscherm KOPEN (Versie 10, rechtop 412x915)

Compact: de transferperiode staat op één regel in de kopbalk naast het budget, daaronder de keuzes (Zelf zoeken, Versterkingen, Talenten, Koopjes) als schuivende knoppen, een zoekveld met "Filters · N" en sorteren, positieknoppen (meerdere tegelijk), een tellijn ("312 spelers · 280 willen komen") met de schakelaar Wil komen (standaard aan, onthouden) en rijen van hooguit 60 px. Het filterblad schuift onderaan omhoog (Toon X spelers, Wissen); actieve filters staan als knoppen met een kruisje boven de lijst. Buitenkansjes gebruikt dezelfde rijen en filters.

| Voor (Versie 9) | Na (Versie 10) | Filterblad | Buitenkansjes |
|---|---|---|---|
| ![](docs/design/kopen_voor.jpg) | ![](docs/design/kopen_na.jpg) | ![](docs/design/kopen_filterblad.jpg) | ![](docs/design/buitenkansjes_na.jpg) |

## 7. Versie 14: nieuwe stijl (Home, Transfers, Team, Wedstrijd)

Gebaseerd op `docs/ontwerp/prototype.html` en de keuzes in `docs/ontwerp/ontwerpkeuzes.md` (bij verschil winnen de keuzes). Code: `src/style18.css` (alle CSS), `src/js/style18.js` (bouwstenen), `home18.js`, `trf18.js`, `team18.js` en `match18.js`. Rechtop is de hoofdzaak; liggend houden Team, Tactiek en Wedstrijd de oude schermen in het nieuwe palet.

**Bouwstenen** (`style18.js`)
- Schuine vormen met `clip-path`, paneel met gouden rand (`nEdge`), pillen (`nPills`), chips met kruisje (`nChipX`), schakelaar (`nSwitch`), kop met onderschrift (`nHead`), blad van onderen (`nSheet`, `nSheetRedo`, `nSheetClose`; sluit ook met het terug-gebaar) en een lade (banklade in Team).
- **Spelerskaart** `fcard(p, breedte, {pos})`: een SVG-kaart (niet te verwarren met de oude `pcard`). Brons onder 70, zilver 70 tot 79, goud vanaf 80, paars voor een toptalent (21 of jonger, potentieel 82+, score onder 80), wit-goud voor een legende (32+ en 86+). Alleen kaarten van 80+ glanzen. Zes cijfers: SNE, DRI, SCH, PAS, VER, FYS. Gebufferd in het geheugen.
- **Gezichtje** `avatar(p, grootte)`: halfrealistisch, uit een seed per speler (huidskleur, haar, baard), gebufferd in het geheugen, niets wordt opgeslagen. `face()` geeft nu ook dit gezichtje.
- **Tekst die past** (`fitText`, klasse `fit`): eerst kleiner tot 14 px, dan een korte naam uit de tabel `SHORT` of de voorvoegsel-regel (`data-short`), anders op twee regels. Nooit puntjes.
- **Kopbalk:** schermtitel in hoofdletters, clublogo, geld als gouden pil, terugknop rechtop als pijl, altijd op één regel. **Onderbalk:** iconen van 26 px, gouden gloeilijn bij het actieve tabblad, teller op Transfers (biedingen + akkoorden om te tekenen + volglijst met nieuws).

**Home** (`home18.js`): stadionsilhouet, donkere wedstrijdbanner met gouden rand en de kaart van de speler in vorm die eruit steekt (tik = voorbeschouwing), gouden schuine DOORGAAN-knop, biedingsstroken met minikaart en Aanvaarden/Weigeren (max. 3, daarna Alle biedingen), Stand, Punten en Vorm als grote cijfers, Bestuur, Fans en Energie als balken, opstelling met knop Beste opstelling, 9 tegels (kaart op Team en Jeugd, glanzend SVG-voorwerp op de rest) met bolletjes, de andere schermen als pillen, mini-stand en nieuws. De zwevende DOORGAAN-knop is op Home verborgen.

**Transfers** (`trf18.js`)
- Pillen: Kopen, Verkopen, Biedingen (teller), Huren, Vrije spelers, Volglijst (teller). Transfervenster en budget op één regel.
- Kopen: zoekveld, knop Filters (klapt bovenaan open: leeftijd, score, prijs, potentieel, competitie, nationaliteit, met Wissen en ★ Opslaan), sorteren, gouden knoppen voor Versterkingen/Talenten/Koopjes/Alles en tot 6 opgeslagen zoekopdrachten (`localStorage` `kampioenen_zoek`, kruisje om te wissen), positiechips, schakelaar Alleen wie wil komen met telling, actieve filters als chips. Rijen van 54 px met gezichtje; eerste rij boven 330 px.
- Spelersblad: grote kaart, scoutsterren (grijs tot gescout, uit `potRange`), vergelijking met je beste speler op die positie (groen beter, rood slechter, wit streepje = jouw speler), waardeverloop, bod met schuif van 50% tot 160% van de waarde. De kans komt uit `bidChance`, dezelfde formule waarmee de club beslist: vanaf de vraagprijs (`dealPrice`) 100%, daaronder `c^(((1−x)/0,15)^1,5)` met c = 0,85 (aflopend contract), 0,75 (krap bij kas), 0,4 (gewoon), 0,1 (sleutelspeler). Boven je budget kan je niet versturen. Knoppen Volgen, Voorcontract (aflopend contract, vanaf de winter) en Volledige spelerskaart.
- Verstuurde biedingen (`S.sent`): de club antwoordt na de volgende speelronde (op deadlinedag meteen). Bij ja tik je op "ja! tekenen" (binnen 2 weken), anders vervalt het akkoord.
- Contract tekenen: bij elke geslaagde transfer die je zelf doet (ook huur en vrije spelers) papier met een handtekening die zichzelf schrijft, flitsen en de nieuwe kaart; één tik slaat over.
- Verkopen: je selectie met een schakelaar "te koop" en drie vraagprijzen: laag (meer en snellere biedingen, ×0,85), marktwaarde, hoog (minder biedingen, ×1,15), plus Snel verkopen.
- Volglijst (`S.follow`): een stip als de prijs zakt of de speler transfervrij wordt.
- Waardeverloop (`S.vh`): elk seizoen de waarde van alle spelers met score 65+ bij een club, de laatste 4 seizoenen (met de huidige waarde 5 punten in de grafiek), één teken per speler per seizoen op een log-schaal. Opslag na 6 seizoenen +3,9%.

**Team** (`team18.js`, rechtop): pillen Opstelling, Selectie, Tactiek, Rollen. Formatieknop, gouden Beste opstelling, slotje. Sterkte, energie en tactiek op één regel. Veld met minikaarten (op de kaart de positie van het vak; de echte positie in rood erboven als hij er niet hoort), energiebalkje, oranje ! onder 70%, rood kruis bij blessure. Wisselen met twee tikken of slepen, ook tussen bankspelers. De bank is een lade over het onderste deel van het veld ("Bank (N)"), met Wissels en Reserves. Selectie: per linie met gezichtje, rol (basis/bank/reserve/geblesseerd), energie en score. Tactiek: 8 stijlen als snelle keuze, daaronder knoppen voor mentaliteit, tempo en speelstijl en het effect in cijfers.

**Wedstrijd** (`match18.js`, rechtop): het live verslag (toppers, derby's, finales) als tekst met gouden scorebord en klok, drukbalk (goud = jij, paars = tegenstander), Start/Pauze, 1×, 2×, 4× en Naar einde, momenten die binnenschuiven, goals in goud, geen banner. Na een gewone wedstrijd een korte uitslagkaart (score, doelpuntenmakers, man van de match, plaats in de stand, biedingen en groei); tik en je bent op Home. Scherm Wedstrijd (`XSCR.match`, ook via "Laatste wedstrijd" op Home): Live, Verslag (tijdlijn per ploeg, statistieken als balken, man van de match met kaart en cijfer, alle cijfers met bolletjes: groen 8+, goud 6,5+, rood lager) en Speelronde (alle uitslagen en de stand met pijltjes).

| Scherm | Voor (Versie 13) | Na (Versie 14) |
|---|---|---|
| Home | ![](docs/design/v14_voor_home.jpg) | ![](docs/design/v14_na_home.jpg) |
| Transfers | ![](docs/design/v14_voor_trf.jpg) | ![](docs/design/v14_na_trf.jpg) |
| Team | ![](docs/design/v14_voor_team.jpg) | ![](docs/design/v14_na_team.jpg) |
| Uitslag | ![](docs/design/v14_voor_uitslag.jpg) | ![](docs/design/v14_na_uitslag.jpg) |

## 8. Versie 15: de rest van het spel

Zelfde bouwstenen als Versie 14. Code: `menu19.js`, `train19.js`, `club19.js`, `stand19.js`, `rest19.js` en onderaan `src/style18.css`. Rechtop is de hoofdzaak; liggend houden Trainen, Jeugd, Club, Stand en Scouts de oude schermen in het nieuwe palet. Hoofdmenu en nieuw spel zijn in beide richtingen nieuw.

- **Hoofdmenu:** titel KAMPIOENEN met stadionsfeer en het versienummer, "Verder spelen" als kaart met clublogo, seizoen, plaats, speelronde en de kaart van je beste speler (gegevens staan in de lijst van carrières, `slotList`), Nieuw spel, Carrières, Trainersprofiel, Instellingen, Museum, Over het spel en je trainersniveau met een balk.
- **Nieuw spel in 4 stappen** (bolletjes en terugknop): tijdperk op een tijdlijn met één zin en drie sterren van toen als kaart; land als raster van vlaggen per werelddeel (op slot gedempt, Bondscoach worden blijft onderaan); club: per divisie alleen de vrije clubs, je niveau, de kaart "Volgende ontgrendeling" (`nextUnlock`) en "nog N clubs op slot"; bevestigen met keuzeknoppen voor moeilijkheid (strengheid van het bestuur, `NEW_STRICT`), verrassingen (`NEW_SURP`) en echte toekomstige spelers (`NEW_RF`, alleen 1997/98, 2005/06 en 2014/15), het doel van het bestuur en START CARRIÈRE. Daarna een persconferentie, de bestuursdoelen en Home.
- **Trainen:** tabbladen Training en Groei, strook met het trainingscomplex, knoppen voor iedereen (of een groep) in één keer, per speler één regel met een groeiring rond het gezichtje (`p.gp`), zijn niveau als gekleurd label en de verwachte groei. Tik en de rij klapt open: 5 knoppen, energie per week, blessurerisico en "Grafiek en uitleg" (blad met score per seizoen, potentieel als stippellijn, groei sinds aankomst en dit seizoen, en de opbouw van de groei uit de formules van `mgmt.js`). Groei: balken voor dit seizoen (`p.ovrS`) en sinds aankomst.
- **Jeugd:** strook met het jeugdcomplex, talenten met ring, TALENT, "klaar voor A-kern", sterren uit `potRange`, en knoppen A-kern, Uitlenen (promotie + bestaande `loanOut`, alleen in een transferperiode) en ✕. Nieuwe lichting: groene strook en bolletje; alleen bij een toptalent draait zijn paarse kaart om.
- **Club:** getekend clubterrein waarin stadion, trainingsveld, jeugdacademie, medisch centrum en scoutingtoren meegroeien met hun niveau, met een kraan bij een bouwproject. Kaarten per faciliteit en een upgradeblad met balken (grijs nu, groen wat erbij komt), prijs, bouwtijd, onderhoud en Bouwen/Later. Groene strook als een bouw klaar is, "Bouw: nog N w." op de tegel Club. Financiën: budget en resultaat dit seizoen, inkomsten en uitgaven als balken, ticketprijs en bestuur.
- **Stand en bekers:** pillen Competitie, Beker, Europa, Prijzenkast. Stand met vormbolletjes, gekleurd randje per zone (Kampioenenbeker, Europa, promotie, degradatie) en legende, topschutters met gezichtje. Beker als schema vanaf de kwartfinale (daarvoor je route), Europa in dezelfde tabelstijl, Prijzenkast met bekers op houten planken en een lijst per seizoen. Kampioen: gouden scherm met beker, confetti en trainerspunten, daarna je 3 beste spelers als kaarten.
- **De rest:** Scouts als kaarten, Nieuws als kaarten met een icoon, zijlade Meer met je club bovenaan, Instellingen, Carrières, meldingen en vensters in het donkere palet; oude tabellen kappen niets meer af.

## 9. Versie 16: zoeken, meteen bieden, wapens, vlaggen en "Wil komen"

Code: `trf20.js` (zoeken, bieden, Wil komen), `flags20.js` (vlaggen en wapens) en onderaan `src/style18.css`.

- **Kopen op één regel:** boven de lijst staan alleen de tabbladen, de regel met venster en budget, het zoekveld met "Filters · N", een schuivende rij chips (alleen als er filters aan staan) en een kleine teller "N spelers · M willen komen". Alles anders zit in een filterblad dat van onderen schuift: opgeslagen zoekopdrachten (Versterkingen, Talenten, Koopjes, Alles en ★ Opslaan), posities, de schakelaar "Alleen wie wil komen", sorteren, potentieel, leeftijd, score, prijs, competitie, nationaliteit, contract en voet, met Wissen en een gouden "Toon N spelers". De eerste rij staat op 207 px (412x915 en 393x873). Vrije spelers en Huren werken hetzelfde.
- **Meteen bieden:** een bod krijgt meteen antwoord met dezelfde kans als op de schuif (`bidChance`). Ja geeft de contractviering. Nee geeft een bericht in het blad; in ongeveer de helft van de weigeringen komt er een tegenbod rond de vraagprijs (hoger voor een sleutelspeler, nooit onder je bod) met Aanvaarden en Nee. Na een geweigerd tegenbod ligt het volgende 5% hoger. Per speler en per transferperiode maximaal 3 biedingen ("Bod N van 3"), daarna praat de club niet meer. Verstuurd toont alleen wat je deze periode deed. Huren en vrije spelers gaan ook meteen. Oude saves: wachtende biedingen worden bij het laden beslist, aanvaarde houden hun knop Tekenen tot ze verlopen. Gegevens: `S.neg = {k: periode, p: {pid: {n, co, rej}}}`.
- **Eigen clubwapens:** nooit echte logo's. Vorm (klassiek schild, rond, modern, kroon) en patroon (verticale strepen, horizontale band, helften, diagonaal, effen) liggen per club vast via een getal uit de clubnaam, in de twee clubkleuren, met een witte of donkere rand en een lichte glans, zonder symbool of tekst. Landenploegen krijgen hun vlag in een schild. Eén functie `crest20` met een geheugen; niets in de save.
- **Vlaggen:** alle 132 nationaliteiten uit de gegevens zijn getekend (een onbekende code wordt een grijze vlag met de code). Ze staan op de spelerskaart, in spelersrijen (20x14) naast club en leeftijd, in het spelersblad met de landnaam, bij Interlands en op de Wereldranglijst.
- **Wil komen:** komt als zijn score ≤ sterkte van je club + 4 (31 jaar of ouder +4, vrije speler +2, uit een duidelijk sterkere competitie −2). Een basisspeler van een club die minstens 5 sterker is, komt alleen als hij 31 of ouder is. Dezelfde regel voor de teller, de schakelaar, het blad (✓ of ✗ met de reden) en het bieden.

## 10. Versie 17: gezichtjes van echte spelers

Echte spelers krijgen hun echte huidskleur, haarkleur, kapsel en baard (tabel `LOOK`, 526 spelers bij de start), in elk tijdperk hetzelfde. Wie niet zeker gekend is, houdt zijn gezichtje uit de seed: liever geen uiterlijk dan een fout. Bij je eigen spelers kan je het gezicht zelf aanpassen (knop Uiterlijk op de spelerskaart en in Speler aanpassen): blad met een grote voorbeeldkop en knoppen voor huidskleur (6), haarkleur (6), kapsel (6) en baard (3), met "Echt uiterlijk"/"Standaard" en Opslaan.

## 11. Wat nog beter kan

- Het live verslag kan nog een eigen veldje met de positie van de bal krijgen.
- De liggende weergave heeft nog geen eigen ontwerp: ze gebruikt de oude schermen in het nieuwe palet.
