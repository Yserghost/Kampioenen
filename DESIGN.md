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

**Kleuren** (CSS-variabelen in `src/head.html`)
- Basis: `--d-bg #0A0F33`, kaarten `--d-card #1B2259` en `--d-card2 #252D72`, randen `--d-line` (wit, 9%).
- Tekst: `--d-ink #FFFFFF`, tweede regel `--d-ink2 #C9CEF2`, gedempt `--d-mute #A3AAD8`.
- Status: positief `--pos #2BD46B`, negatief `--neg #FF5A4E`, waarschuwing `--warn #FFB020`, goud `--gold #FFC93C`.
- Accent: de clubkleur (`--acc`, gezet per club in de kopbalk en het spel).

**Typografie**
- Titels, cijfers en knoppen: Barlow Condensed (reserve: Roboto Condensed, Arial Narrow).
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

## 7. Wat nog beter kan

- Het live verslag kan nog een eigen veldje met de positie van de bal krijgen.
