# Kampioenen: visuele ontwerpkeuzes (stand 4 december 2026)

Gekozen door Jordy in een reeks prototypes (stijl B tot B6, Transfers T1 tot T3, Team T1, Wedstrijd W1, Jeugd en training J1-J2, Faciliteiten F1, Stand S1, Nieuw spel N1), telkens met een cijfer op 10. Het werkende prototype staat in `prototype.html` in deze map (open het in een browser op 412 px breed; knoppen bovenaan wisselen tussen Nieuw spel, Startscherm, Wedstrijd, Team, Transfers, Trainen, Jeugd, Club en Stand, en tussen normale en lange namen). **Bij een verschil tussen het prototype en dit document wint dit document.**

## Waar het prototype afwijkt van de keuzes
- Team: in het prototype staat de bank in twee rijen; gekozen is een **lade** die openklapt (zie Team).
- Team, Tactiek: in het prototype staan schuifbalken; gekozen zijn **knoppen** (zie Team).
- Wedstrijd: in het prototype komt er een gouden GOAL!-banner; gekozen is **geen viering** (zie Wedstrijd).
- Wedstrijd: na een gewone speeldag toont het prototype geen uitslagkaart; gekozen is een **korte uitslagkaart** (zie Wedstrijd).
- Transfers: vergelijken, scoutsterren, waardeverloop, volglijst en de drie knoppen voor de vraagprijs staan niet in het prototype maar zijn wel gekozen.
- Stand: kampioen worden toont in het prototype alleen het gouden scherm; gekozen is **daarna ook de 3 beste spelers** als kaarten.
- Hoofdmenu: in het prototype staan stadion en knoppen; gekozen is **"Verder spelen" als grote kaart** (zie Nieuw spel).
- Tijdperk: in het prototype kaarten onder elkaar; gekozen is een **tijdlijn** (zie Nieuw spel).
- Club kiezen: in het prototype staan vergrendelde clubs gedempt; gekozen is **alleen vrije clubs tonen** (zie Nieuw spel).
- Carrière starten: in het prototype alleen de persconferentie; gekozen is **persconferentie én bestuursdoelen**.
- Minimale lettergrootte: het prototype krimpt tot 13 px; in het spel geldt de bestaande regel van **14 px**.

## Algemene stijl (startscherm 8/10)
- Vaste kleuren, nooit clubkleuren: donkere teal/antraciet achtergrond (#0e1418, radiale gloed #24313a bovenaan), kaarten en vlakken #1b242a → #12181c, randen #2c3840, goud #f3d27a als accent (donker goud #c9a24a voor randen, #8d7639 voor lijnen), wit (#f6f1e3) voor tekst, gedempt #a9b4ba. Status: groen #2bd46b, rood #ff5a4e / #ff8a7a, oranje #ffb020, blauw #4fb3ff (alleen in balken). Clubkleur alleen in het logo.
- Lettertype: Barlow Condensed (cursief 800 voor titels in game-stijl, 800 voor cijfers) en Barlow voor gewone tekst.
- Game-gevoel: **schuine vormen** (afgesneden hoeken via clip-path, diagonale randen) en **dingen die overlappen** (kaart steekt uit een banner of strook).
- Glans en beweging: weinig. Alleen kaarten van 80 of meer krijgen een glansstreep.
- Stadionsilhouet met lichtmasten zacht op de achtergrond, achter de bovenkant van het startscherm; kopbalk en banner licht doorzichtig.
- Onderbalk: grote iconen (26 px), gouden streep met gloed boven de actieve knop, teller op Transfers.
- Tekst past altijd in zijn vak: krimpen tot minimaal 14 px, anders een korte naam of twee regels, **nooit afkappen met puntjes**.
- Korte namen (Gladbach, Wolves, PSG, Kvara) alleen waar de volle naam niet past (kopbalk, kaarten, tegels, smalle kolommen). In lijsten en de stand de volle naam als die past.

## Spelerskaarten
- FC-achtige kaartvorm (SVG) met schuine schouders, diagonaal patroon in het metaal, binnenrand, vlag, clublogo, score, positie, naam en zes statistieken.
- Soorten: brons (< 70), zilver (70-79), goud (80+), paarse kaart voor toptalent en witgouden voor legendes.
- Avatars: halfrealistisch getekend (zachte schaduw en licht op het gezicht, glans op het haar, plooi in het shirt), geen foto's. Echte spelers die zeker gekend zijn, krijgen hun echte huidskleur, haarkleur, kapsel en baard (Versie 17, in elk tijdperk hetzelfde); de rest volgt uit een vaste seed per speler. Bij je eigen spelers kan je het uiterlijk zelf aanpassen.

## Startscherm (8/10)
- Dunne, strakke kopbalk: klein logo, clubnaam, geld en nachtknop.
- Wedstrijdbanner: donker met gouden rand, schuine linkeronderhoek, kaart van de speler in vorm steekt erbovenuit met label IN VORM.
- DOORGAAN-knop onder de banner (schuin, goud).
- Bod op een speler: strook met mini-kaart die uitsteekt, positie, score, potentieel, leeftijd, waarde, bedrag en de knoppen Aanvaarden en Weigeren.
- Stand, punten en vorm als drie grote cijfers. Bestuur, fans en energie als balken.
- 9 tegels in 3 kolommen (Team, Transfers, Jeugd, Trainen, Bekers, Club, Scouts, Statistieken, Nieuws) met schuin afgesneden hoek. Beeld rechtsboven, naam linksonder. Mix: spelerskaart bij Team (beste speler) en Jeugd (grootste talent), glanzend voorwerp bij de rest (contract, fluitje, beker, stadion, verrekijker, grafiek, krant).
- Niets weghalen: scrollen is oké.

## Transfers (9/10)
- Tabbladen als pillen: Kopen, Verkopen, Huren, Vrije spelers, Biedingen (met teller).
- Transfervenster en budget op één regel.
- Kopen (Versie 16): boven de lijst alleen tabbladen, venster en budget, het zoekveld met "Filters · N", een rij chips als er filters aan staan en de teller "N spelers · M willen komen"; alle andere keuzes in een **filterblad van onderen** (opgeslagen zoekopdrachten, posities, Alleen wie wil komen, sorteren, alle filters, Wissen en een gouden "Toon N spelers"). Eerste rij boven 230 px. Vroeger: zoekveld met sorteerknop, opgeslagen zoekopdrachten als gouden knoppen (+ Nieuw), filters die bovenaan openklappen ("Meer filters": leeftijd, score, prijs, potentieel, competitie, nationaliteit, contract, voet, met Wissen en ★ Opslaan). Actieve filters als chips met kruisje. Positie-chips voor alle 9 posities. Schakelaar "Alleen wie wil komen" standaard aan, met telling.
- Lijst: compacte rijen met positie, rond halfrealistisch gezichtje, naam, club en leeftijd, score met groeipijl en prijs. Ongeveer 10 spelers per scherm.
- Tik op een speler: blad schuift van onderen met grote kaart, info, statistieken en het bod.
- In dat spelersblad ook: vergelijken met de eigen speler op die positie (per statistiek groen beter, rood slechter), scoutrapport met potentieel als sterren (grijze sterren = nog niet gescout, ruwe schatting), klein grafiekje van het waardeverloop over de laatste seizoenen, en een ster om de speler te volgen.
- Volglijst: gevolgde spelers met een stipje als de prijs zakt of de speler vrij komt.
- Bod: schuifbalk van 50% tot 160% van de waarde, met de kans op ja die meekleurt (rood, goud, groen). Boven het budget kan je niet versturen.
- Bieden gaat **meteen** (Versie 16): ja of nee op de plek, soms een tegenbod met Aanvaarden en Nee, maximaal 3 biedingen per speler per transferperiode. Wie niet wil komen, kan je niet bieden; het blad zegt waarom.
- Clubwapens: **eigen ontwerp, nooit echte logo's**: vaste vorm en patroon per club in de clubkleuren, rand en lichte glans, geen symbool of tekst. Landenploegen: vlag in een schild.
- Vlaggen bij elke speler: op de kaart, in rijen (20x14) naast club en leeftijd, in het blad met de landnaam.
- Verkopen: lijst van de eigen selectie met per speler een schakelaar "te koop". Vraagprijs met drie knoppen: laag (snel verkocht), marktwaarde, hoog (minder biedingen).
- Biedingen: twee lijsten, Ontvangen (op jouw spelers) en Verstuurd (wat je deze transferperiode bood), met statuslabels (aanvaard, geweigerd, tegenbod aanvaard, tegenbod geweigerd).
- Contract met de speler: helemaal automatisch. Vrije spelers en huur zonder transfersom.
- Viering bij elke geslaagde transfer (ook huur en vrije spelers): contract-tekenen (papier met handtekening die zichzelf schrijft, fotografenflitsen, daarna de kaart van de nieuwe speler; tik om meteen verder te gaan).

## Team (9/10)
- Tabbladen: Opstelling, Selectie, Tactiek.
- Opstelling: formatieknop, gouden knop "Beste opstelling" (geblesseerden blijven eruit) en een slotje om de opstelling vast te zetten (dan is de knop uitgeschakeld). Daaronder sterkte, energie en gekozen tactiek.
- Veld met mini-kaarten (score, positie, naam, avatar). Speler buiten zijn positie: zijn echte positie in rood boven de kaart.
- Wisselen: tik op een speler (licht goud op), tik op een tweede. Werkt tussen veld en bank én tussen bankspelers. Slepen blijft ook werken.
- Energie: balkje onder elke kaart (groen, goud, rood), oranje ! bij vermoeid, rood kruis bij blessure.
- Bank: lade die openklapt over het veld met een knop "Bank (7)"; het veld blijft groot.
- Selectie: lijst van alle spelers gegroepeerd per linie, met positie, gezichtje, naam, leeftijd, basis/bank/blessure, energiebalk en score.
- Tactiek: bovenaan de stijlen als snelle keuze die de rijen invullen. Daaronder drie rijen eenvoudige knoppen, geen schuifbalken: mentaliteit (verdedigend / normaal / aanvallend), tempo (rustig / normaal / snel), speelstijl of pressing. Het effect op de simulatie in cijfers eronder.

## Wedstrijd (9/10)
- Tabbladen: Live, Verslag, Speelronde.
- Live (bij toppers, derby's en finales) als tekstverslag: scorebord met gouden rand en klok, drukbalk (goud = jij, paars = tegenstander), knoppen Start/Pauze, 1×, 2×, 4× en Naar einde, momenten schuiven binnen. Goals in goud in de lijst; geen banner of andere viering bij een goal.
- Na een gewone gesimuleerde speeldag: korte uitslagkaart over het scherm met score, doelpuntenmakers en man van de match. Tik en je bent terug op Home.
- Verslag: tijdlijn met goals, kaarten en wissels per ploeg, statistieken als balken, man van de match met kaart en cijfer.
- Cijfers: lijst van hoog naar laag met gekleurde bolletjes (groen 8+, goud 6,5+, rood lager), met goals, assists en kaarten erbij.
- Speelronde: alle uitslagen en de stand met pijltjes omhoog en omlaag.
- DOORGAAN op Home gaat naar de wedstrijd (live bij een topper, anders de uitslagkaart), DOORGAAN na de wedstrijd gaat terug naar Home.

## Jeugd en training (8/10)
- Trainen en Jeugd blijven twee aparte tegels/schermen.
- Trainen: tabbladen Training en Groei. Bovenaan een strook met het trainingscomplex (niveau en basisgroei per week, link naar Club). Knoppen "Iedereen: Rust / Licht / Normaal / Intensief / Zwaar".
- Elke speler één regel: positie, groene ring rond het gezichtje (loopt vol naar het volgende punt, p.gp), naam, leeftijd, score → potentieel, een gekleurd label met zijn trainingsniveau, en rechts groot de verwachte groei dit seizoen (+4,6). Tik op de rij en ze klapt open: 5 knoppen Rust (blauw), Licht, Normaal (goud), Intensief (oranje), Zwaar (rood), energie per week en blessurerisico, en een link "Grafiek en uitleg".
- Grafiek en uitleg (blad van onderen): kaart, score per seizoen als lijn met het potentieel als stippellijn, groei sinds aankomst en dit seizoen, en de opbouw van zijn groei: trainingscomplex (basis %/week), leeftijd ×, trainingsniveau ×, speeltijd × en het verwachte totaal voor de rest van het seizoen (echte formules uit mgmt.js).
- Groei-tab: balken met wie het meest groeide dit seizoen en sinds aankomst.
- Jeugd: strook met het jeugdcomplex (niveau, talenten per seizoen). Talenten als lijst: positie, ring met gezichtje, naam met TALENT-label (toptalent) en een groen label "klaar voor A-kern", leeftijd, score → potentieel, sterren (grijs zolang niet gescout), en drie knoppen: A-kern, Uitlenen (één seizoen, groeit ×1,3) en ✕ (laten gaan).
- Nieuwe jeugdlichting: een strook "6 nieuwe talenten in je academie" en een bolletje op Jeugd. Alleen als er een toptalent bij zit, draait zijn paarse kaart om in beeld ("TOPTALENT!"), tik om verder te gaan.

## Faciliteiten / Club (9/10)
- Tegel Club op Home, tabbladen Faciliteiten en Financiën.
- Bovenaan een getekend clubterrein (SVG): stadion, trainingsveld, jeugdacademie, medisch centrum, scoutingkantoor. Gebouwen worden groter met hun niveau. Tik op een gebouw opent het upgrade-blad.
- Daaronder een kaart per faciliteit (2 kolommen, stadion over de volle breedte): icoon, naam, niveau (bv. 8/20), gouden balk, belangrijkste effect.
- Upgrade-blad: per effect een balk; grijs = nu, groen stuk = wat de upgrade erbij brengt, met de waarden "nu → na" (echte formules: trainBase, youthCount en startscore/potentieel, matchInjChance en fitRecover, potRange, homeAtt/ticketInc). Prijs, bouwtijd, onderhoud, knoppen Bouwen en Later.
- In aanbouw: een kraan op het gebouw in het terrein en op de kaart "In aanbouw: nog 5 van 8 weken" met een balk; gestreept stuk op de niveaubalk.
- Klaar: groene strook bovenaan Club ("Jeugdcomplex klaar: nu niveau 7 …") en een bericht in Nieuws.
- Financiën: budget en resultaat dit seizoen als grote cijfers, inkomsten (groen) en uitgaven (rood) als balken.

## Stand en bekers (9/10)
- Tegel/onderbalk Stand, tabbladen als pillen: Competitie, Beker, Europa, Prijzenkast.
- Competitie: keuze van de competitie bovenaan. Volledige stand: #, clublogo, naam, gespeeld, laatste 5 uitslagen als bolletjes (groen W, grijs G, rood V), punten. Eigen club in goud. Gekleurd randje links per zone (groen Kampioenenbeker, blauw Europa, paars play-off, rood degradatie) met legende. Daaronder topschutters met gezichtje.
- Beker: schema als boom (kwartfinale → halve finale → finale met de beker getekend), winnaars in wit, verliezers gedempt, jouw duel met gouden rand. Daaronder "Volgende bekerduel".
- Europa: ligafase of groepen in dezelfde tabelstijl met de zones (1-8 naar de 1/8 finale, 9-24 play-off), plus de volgende Europese wedstrijd.
- Prijzenkast: kast met houten planken, per soort prijs een getekende beker (goud, zilver, brons-kleur) met het aantal. Daaronder per seizoen wat je won.
- Kampioen worden: gouden scherm "KAMPIOEN!" met de beker die in beeld springt, confetti en de trainerspunten; daarna je 3 beste spelers van het seizoen als kaarten. Tik om verder te gaan.

## Hoofdmenu en nieuw spel (9/10)
- Hoofdmenu: titel KAMPIOENEN in cursief goud met stadionsfeer. Bovenaan groot "Verder spelen": je laatste carrière als kaart met gouden rand (clublogo, clubnaam, seizoen, plaats, speelronde en de kaart van je beste speler) en een gouden knop SPEEL. Daaronder kleiner: Nieuw spel (goud), Carrières (aantal opgeslagen), Trainersprofiel (niveau in sterren), Instellingen. Onderaan je trainersniveau met een balk naar het volgende niveau en "nog X punten". Versienummer blijft zichtbaar.
- Nieuw spel in 4 stappen met bolletjes bovenaan en een terugknop: tijdperk, land, club, bevestigen.
- Tijdperk: een tijdlijn van 1997 tot nu met vier punten (1997/98, 2005/06, 2014/15, 2026/27). Tik een jaar: eronder verschijnt één zin en drie kaarten van sterren uit die tijd, met een knop Kiezen.
- Land: raster van vlaggen met naam en aantal divisies, filter per werelddeel.
- Club: per divisie alleen de clubs die vrij zijn (sterkte erbij). Bovenaan je niveau en punten, en een kaart "Volgende ontgrendeling: … · nog X punten". Onderaan "nog N clubs op slot".
- Bevestigen: je club groot (logo, competitie, sterkte, tijdperk, budget), keuzeknoppen voor moeilijkheid, verrassingen (Uit/Normaal/Veel) en echte toekomstige spelers (Uit/Aan, alleen bij 1997/98, 2005/06 en 2014/15), het doel van het bestuur en een gouden START CARRIÈRE.
- Start: eerst een korte persconferentie ("Nieuwe trainer voor …", microfoons, flitsen, één zin), daarna een scherm met de bestuursdoelen voor het seizoen, dan Home. Tik om door te gaan.

## Nog te ontwerpen
Scouts, Statistieken, Nieuws, Interlands/bondscoach, zijlade Meer, Instellingen, liggende weergave: zelfde stijl toepassen (kaarten, schuine vormen, goud, tekst past), geen aparte keuzes.
