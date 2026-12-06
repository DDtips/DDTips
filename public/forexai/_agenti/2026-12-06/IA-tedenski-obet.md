# IA – kritičen pregled tedenskega obeta 7.–11. 12. 2026 (faza 4)

Pripravljeno: 2026-12-06 ≈21:30 CET · independent-analyst · senčni način
Podatki: `data/ohlc/2026-12-06/` (zajem 18:01 UTC, zadnje sveče pet. 4. 12.; CHFJPY izpeljan), `knowledge/topics/centralne-banke/BOJ.md`, `data/novice/2026-12-06.jsonl`. Izračuni: python skripte v `/tmp/ia_obet/` (samo branje). Mentorjeve mape nisem odprl.

## Za Dejana (po domače)
Japonska novica je zaenkrat samo novica iz anonimnih virov in trg nanjo še ni mogel odgovoriti, zato bi z boljšo oceno jena počakali do ponedeljkovega trgovanja. Ideja »frank proti jenu navzdol« je v resnici stava, da bo švicarski frank še naprej šibek: v zadnjih šestih mesecih je par padel skoraj samo zato, ker je frank izgubljal proti dolarju, jen pa proti dolarju ni pridobil nič. Zato o ideji odloča predvsem švicarska banka v četrtek, ne japonska. Glavna ideja ostaja prodaja evra proti dolarju po sredini seji, frank proti jenu pa je druga, šibkejša ideja. Kaj bi naredili: do četrtka nič; jen ocenimo znova v torek zjutraj, ko bomo videli, ali so japonske obresti v ponedeljek res zrasle.

## Povzetek za stran
- **Bias Update JPY (NEJASNO → NEVTRALNO): NE PODPIRAM v nedeljo, PODPIRAM pogojno po tržnem testu 7. 12.** Novica je govorica pri zaprtem trgu. Dvig je bil ≈86 % vračunan. Tečajni motiv ni nov, saj ga je BoJ zapisala že v izjavi 18. 9. (»developments in foreign exchange rates«). »Jen čvrst v križih« je v resnici šibek frank in evro. Pri USD smo 5. 12. spremembo pred dogodkom zavrnili, zato je enako ravnanje tu dosledno.
- **CHFJPY ↓ je stava na SNB, ne na BoJ.** Od 21. 4. je par padel za −7,9 % (log): USDCHF +8,7 %, USDJPY +0,8 %. Od 11. 9. (najnižje zaprtje) je par +0,3 %, USDJPY pa +4,6 %. Korelacija CHFJPY z NDX je ≈0 (60 in 120 dni), z AUDCAD −0,12, z USDCHF −0,60.
- **RC trditev »CHFJPY in AUDCAD sta ena stava na strah« podatki ne podpirajo.** AUDCAD je stava na tveganje (z NDX +0,63), CHFJPY ni. CHFJPY in K1 pa sta rahlo istosmerna (CHFJPY–EURUSD +0,28), kar pomeni, da par ni varovanje K1.
- **Izpeljane cone CHFJPY imajo napako ±10–25 pipov** (urna zgornja meja vrha je v mediani 9, v p90 24 pipov nad izpeljanim vrhom). »Vrh 25. 11. 191,60« je zaprtje. Izpeljani 1H vrh je 191,91, meja pa 192,33.
- Napovedi: zaklenem dve (Kyodo-test USDJPY v ponedeljek, RBNZ pot). FA-T1/SA-P1, FA-T3 in SA-P2 zavračam.

| Ideja | Ocena IA | Končni ugovor |
|---|---|---|
| K1 EURUSD ↓ (👀) | PODPIRAM Z ZADRŽKI | Nič novega od 5. 12.: cona 1,0900–1,0926 je dosegljiva predvsem v golobjem scenariju, ko pogoj SOFR ≥ 4,65 % ne velja (skupna izvedljivost ≈0,13). Edina pot do obeh pogojev je golobji FOMC in nato vroče jedro CPI. |
| CHFJPY ↓ (💡) | PODPIRAM Z ZADRŽKI kot 💡, **NE** kot »najčistejši izraz BoJ« | To je stava na šibek frank (USDCHF), ki jo odloči SNB 10. 12. (N3: višja napoved inflacije p 0,65 = rahlo jastrebje za CHF). Brez potrjenega JPY NEVTRALNO po §3 → ⏸️. Cone so na izpeljanih podatkih, pred vstopom jih je treba preveriti na TradingView CHFJPY. |
| K5 AUDCAD ↓ (💡) | PODPIRAM Z ZADRŽKI (ne predstaviti) | Dva binarna dogodka (RBA, BoC), rekordni kratki AUD in beta na delnice 0,63. Par je raztegnjen (2,7 ATR). Ostane v ozadju. |

---

## 1. Moj predhodni pogled (pred branjem ekipe)
Iz cen sem ugotovil naslednje. USDJPY je pri 160,68 blizu vrha razpona. USDCHF je pri 0,8519 skoraj na letnem vrhu (+2,5 % v 7 dneh), EURCHF je zrasel z 0,9124 na 0,9227. Padec CHFJPY je zato v celoti padec franka, jen pa proti dolarju slabi. **Predhodni pogled:** JPY je v sredini razvrstitve in ne močan. Kyodo je govorica o vračunanem dogodku. CHFJPY ↓ je smiseln samo kot CHF ↓, odločata pa SNB in dolar. Negotovost je velika, ker JP 2Y/OIS ni v zajemu. **Po branju ekipe** se pogled ni spremenil, okrepil se je pri razlagi korelacij.

## 2. Bias Update JPY – ocena: NE PODPIRAM zdaj / PODPIRAM POGOJNO
**Kaj sem preveril:**
- BOJ.md: odločitev 18. 9. 2026 (7–2) je v izjavi že vsebovala »developments in foreign exchange rates« [U BoJ 18. 9.]. Tečajni motiv torej **ni nov**. Nov je kvečjemu poudarek, in to v naslovu Kyodo FOCUS, ki ga nihče ni prebral v celoti (FA §13).
- Razčlenitev CHFJPY (log, Twelve Data D1):

| Od | CHFJPY | USDJPY | USDCHF |
|---|---|---|---|
| 21. 4. (vrh 204,14) | −7,9 % | +0,8 % | +8,7 % |
| 4. 6. | −7,2 % | +0,4 % | +7,6 % |
| 11. 9. (dno 188,04) | +0,3 % | +4,6 % | +4,3 % |
| 9. 11. (20 dni) | −2,1 % | +1,9 % | +3,9 % |

  »Jen na vrhu moči proti franku« (SA, Research) je zato napačno branje. Jen ni pridobil proti ničemur, frank in evro pa sta izgubila več. Proti CAD in GBP jen ni na vrhu (CADJPY je blizu 20-dnevnega vrha, GBPJPY v spodnjem delu, ne na dnu). Slika ustreza ravni NEVTRALNO ali NEJASNO v sredini razvrstitve, ne »čvrstemu jenu«.
- V tednu risk-offa (NDX v petek −2,6 %, BTC −25 %, VIX 21,7) je USDJPY zrasel za +0,69 %. Jen se ni obnašal kot zatočišče.

**Doslednost s 5. 12.:** pri USD smo spremembo zavrnili, ker je informacija prišla pred dogodkom, ki jo bo preveril. Tu je enako: govorica, trg zaprt, test čez 24 ur. Spremembo **nosi nova ideja** (brez JPY NEVTRALNO je CHFJPY po §3 ⏸️ in #5 ne šteje). Zato obstaja tveganje motiviranega sklepanja: bias bi se spremenil, da odklene idejo.

**Predlagana formulacija za BIAS.md (stolpec Tedenski):**
`NEJASNO (predlog → NEVTRALNO; odloči tržni test 7. 12.)`. Zadnja sprememba ostane 2026-11-30, v opozorila pa se doda test:
- **Test prestan** (oba pogoja): (a) MoF JGB 2Y 7. 12. ≥ +3 bp proti 4. 12. (mof.go.jp `jgbcme.csv`; preveri stolpec 2Y, ne 8Y, glej napako 30. 11.) **in** (b) USDJPY Twelve Data 1H sveča 21:00 UTC (22:00 CET) 7. 12. zapre ≤ 160,19 (pod dnom 3.–4. 12.). → Tedenski NEVTRALNO od torkovega jutranjega poročila.
- **Test padel:** JGB 2Y < +1 bp ali USDJPY > 160,68 → ostane NEJASNO, CHFJPY → ⏸️.
- **Vmes** (samo eden od pogojev ali JGB ❓) → ostane NEJASNO do drugega testa: po FOMC USDJPY ne zapre D1 nad 161,50 (FA). Če JGB ni dostopen, (b) sam ne zadošča, ker ponedeljkov risk-off (SA S2) okrepi jen tudi brez Kyodo.

**Najmočnejši argument za FA:** serija znakov v isti smeri (Ueda 19. 11. in 30. 11., Katayama–Bessent, Kyodo). To ni en podatek. Trditev je smiselna, a vsi znaki so besede in nobeden ni tržna meritev. Zato je ustrezna rešitev pogojna sprememba, ne zavrnitev.

## 3. Ideje

### 3.1 CHFJPY ↓ – PODPIRAM Z ZADRŽKI (💡 je pravilen status; ⏸️, dokler JPY ni potrjen)
- **Je CHFJPY »najčistejši«?** FA ima prav, da se strah v paru izniči (korelacija z NDX ≈0, z VIX ≈0). Ne drži pa, da par meri BoJ. Meri USDCHF (korelacija −0,60). Ideja je **stava na SNB in na nadaljnjo šibkost franka**, BoJ je drugotna. To ni napaka, ampak mora biti tako predstavljena.
- **Steelman proti:** (1) SNB 10. 12. bo po naši zaklenjeni N3 (p 0,65) verjetno dvignila napoved inflacije. To je rahlo jastrebje za CHF, ekipa pa za idejo računa na scenarij B/C (85 %) kot ugoden. FA-jev zapis »B: rahlo ↑, nato ↓« ni utemeljen z ničemer. (2) Par 13 tednov stoji v razponu, dno so trikrat branili. Od 11. 9. se ni premaknil kljub dvigu BoJ 18. 9. in kljub šibkemu franku proti dolarju. (3) Precedens »dovish hike« 18. 9. (USDJPY 153,5 → 156,9 v tednu). (4) Horizont ideje vključuje BoJ 18. 12. ponoči in tanko likvidnost pred prazniki.
- **»Frank je novi jen« (valuta financiranja):** podatki tega ne podpirajo. Valuta financiranja se v risk-offu krepi (zapiranje carryja), frank pa je oslabel prav v tednu risk-offa. COT CHF je majhen (−8,3 tis.). Šibkost franka bolje razložita politika SNB (0 %, pripravljenost za posege) in moč dolarja. To je hipoteza, ne dejstvo, kar je treba v naslovu in v »Za Dejana« izrecno povedati.
- **Alternativa (za razmislek, ne predlog):** če je teza »CHF šibek«, je po lastni razvrstitvi ekipe (CAD BULLISH tedensko proti CHF BEARISH) večja razlika v **CADCHF ↑**. Ta je ⏸️ zaradi BoC in SNB ter bete na nafto in tveganje. Omenjam jo, ker kaže, da je izbira JPY nasprotja motivirana z zgodbo BoJ.
- **Zanesljivost izpeljanih con:** odprtje in zaprtje sta točna, vrh in dno nista. Na 1H je resnični vrh do 9 pipov (mediana) oziroma 24 pipov (p90) nad izpeljanim. Pri dvojnem vrhu 1. 12. 07:00 UTC je zgornja meja 190,72, zato je **4H razveljavitev 190,60 lahko znotraj resničnega repa**. »Vrh 25. 11. 191,60« je najvišje zaprtje, izpeljani 1H vrh je 191,91 (meja 192,33). Razlika med TF je 30 pipov (D1 dno 4. 12. 188,37, 4H 188,27, 1H 188,15). **Popravek TA:** D1 razveljavitev označi kot »zaprtje nad najvišjim zaprtjem 191,60«. Nižji vrhovi »194,04 → 191,60 → 190,50« mešajo zaprtja in približke. Plitva cona 189,25–189,50 (25 pipov) je ožja od napake podatkov. Pred vsakim vstopom ravni preveri na TradingView CHFJPY.
- **Kaj bi ovrglo:** SNB odpre vrata dvigu ali dvigne napoved čez 1,0 % za 2027; USDCHF D1 pod 0,8380 (obrat franka); JPY test 7. 12. pade; D1 zaprtje nad 191,60.

### 3.2 K1 EURUSD ↓ – PODPIRAM Z ZADRŽKI (👀)
Nič novega od 5. 12. Pomislek o izvedljivosti ostaja (cona po FOMC ≈ golobji scenarij, ko SOFR ≥ 4,65 ne velja, ≈0,13). SA je dodal edino skladno pot (golobji FOMC, nato vroče jedro CPI). Ta je smiselna, a ima verjetnost ≈0,30 × 0,25. Zaupanje NIZKA–SREDNJA je pošteno.

### 3.3 K5 AUDCAD ↓ – PODPIRAM Z ZADRŽKI, ne predstaviti
Beta na delnice 0,63 (60 in 120 dni). Rekordni kratki AUD in kitajski uvoz +41,6 % sta tveganje odboja. Odboj je za cono »ugoden« samo, če po njem BoC ne razočara. Gre za dve binarni točki zapored.

### 3.4 Korelacije (popravek RC)
| Par | 60 dni | 120 dni |
|---|---|---|
| CHFJPY–NDX | −0,03 | −0,05 |
| AUDCAD–NDX | +0,63 | +0,63 |
| CHFJPY–AUDCAD | −0,12 | −0,15 |
| CHFJPY–EURUSD | +0,28 | +0,20 |
| CHFJPY–USDCHF | −0,60 | −0,39 |
RC (»ena stava na strah«, »K1 in CHFJPY nasprotna pogleda na Fed«) ima obe trditvi v nasprotju s podatki. Kratki CHFJPY in kratki EURUSD sta rahlo istosmerna (oba dobita ob močnem dolarju in šibki Evropi). Procesni nasvet RC (vnaprej izberi prednost, ne odpri treh v 30 urah) pa ostane pravilen.

### 3.5 Kaj predstaviti Dejanu
1. **K1 EURUSD ↓ (👀)**, glavna, po FOMC, z odkritim pomislekom o izvedljivosti.
2. **CHFJPY ↓ (💡)**, druga, predstavljena kot »stava na šibek frank, odloči SNB 10. 12.«, pogojno na JPY test.
K5 ostane v ozadju (ACTIVE.md). Ker sta K1 in CHFJPY rahlo istosmerna, naj Dejan ve, da dve odprti ideji pomenita večjo izpostavljenost na isti dolarski scenarij.

## 4. Napovedi – izbor
| ID | Napoved (0/1) | p | p0 | Merilo | Horizont | Opomba |
|---|---|---|---|---|---|---|
| **IA-J1** (nova, test Kyodo) | USDJPY Twelve Data **1H sveča 7. 12. 21:00 UTC (22:00 CET) zapre < 160,68** (zaprtje 4. 12.) | 0,62 | 0,45 | `data/ohlc/<7.–8. 12.>/usdjpy_1h.json`, zaprtje sveče s časom 21:00 UTC | 7. 12. 22:00 CET | p0: delež dni navzgor 2 leti = 0,555. Edina napoved na Kyodo. Ni podvojena z N1–N4. |
| **FA-T4** (popravljen p0) | RBNZ MPS 9. 12.: projekcija OCR za **četrtletje dec. 2027 < 3,75 %** | 0,68 | 0,60 | rbnz.govt.nz, MPS tabela OCR (četrtletno povprečje). Če tabela ne seže do Q4 2027 → razveljavljeno. | 9. 12. 02:00 CET | FA p0 0,50 je napačen: če OIS daje le ≈40 % za ≥3,75 (TD, PRIBLIŽEK), je tržni p0 za »< 3,75« ≈0,60. Scenarija A+C (60 %) in »≈ trg« dajo ≈0,68. |
| rezerva: FA-T2 | USDJPY brez D1 zaprtja nad 162,00 (7.–11. 12.) | 0,78 | 0,68 | Twelve Data D1 | 11. 12. | p0 FA 0,78 je previsok: empirično (3 leta, 5-dnevna okna) 0,65, Brown z diskretnim popravkom 0,72–0,79, teden FOMC proti spodnji meji. »Strop 162–163« ni absoluten: jun.–jul. 2026 je bilo 19 D1 zaprtij nad 162. Gonilnik je pretežno Fed (N1), zato ga ne zaklenem. |

**Zavrnjene:**
- **FA-T1 = SA-P1** (CHFJPY pet. < 188,61): v nasprotju z lastno projekcijo TA (pullback v 189,25–190,45 čet–pet po SNB). Delno deli gonilnik z N3 (SNB). Upravičen p ≈ p0 ≈0,50.
- **FA-T3** (SOFR ≥ 4,65): isti gonilnik kot N1 (dot). 5. 12. je bila enaka napoved že zavrnjena (»SOFR po FOMC«).
- **SA-P2** (HYG ≥ 76,12): p0 je napačen. Terminalni p0 je 0,69 (σ 0,28 %/dan), empirično 0,705, SA p pa 0,62 < p0, kar je skrita stava proti lastni tezi. 20-dnevno dno zaprtij je 76,24, ne 76,12.

## 5. Senčni preizkus #3–#5
- **#3 EURUSD:** cona je narisana vnaprej (ned. 20:00), smer je v skladu z biasom (tedensko USD BULLISH, EUR BEARISH; dnevni USD NEVTRALNO do FOMC). SL 1,0856 je po pravilu (vrh cone + 5), a 0,8 pipa pod vrhom NFP 1,08568, torej v znanem repu. Pred izidom zapiši, ali šteje **mehanski izid** (pravilo 6: limit tor–čet) ali izid s filtrom ekipe. Če ne, bo vzorec meril dve stvari hkrati. Predlagam: šteje mehanski izid, filter v ločenem stolpcu.
- **#4 AUDCAD:** skladno (vnaprej, smer AUD BEARISH proti CAD BULLISH). Zadnja 1H cena 0,9372 je le 8 pipov pod cono. Velja enaka opomba o mehanskem izidu (RBA ob 04:30 je v oknu).
- **#5 CHFJPY (pogojno):** pogoj »JPY NEVTRALNO v BIAS.md do 8. 12. 00:00 CET« je glede na moj predlog nedosegljiv (test 7. 12. se oceni v torkovem jutranjem poročilu ob 08:00). Ker se še nič ni zgodilo, je zdaj (pred odprtjem trga) pošten popravek: aktivno samo čet. 10. 12. 10:15–24:00 CET, pogoj »JPY NEVTRALNO v BIAS.md pred 10. 12. 09:30«. Odstop od pravila 6 je treba zapisati. SL 17 pipov je manjši od napake izpeljanih vrhov (do 24 pipov), zato izpolnitve in SL ne moremo oceniti iz `chfjpy_1h.json`. Potrebna je TradingView CHFJPY, sicer izid »ni ocenljiv«. Plitva cona je po TA »šibkejša«. Bolj reprezentativen primer bi bil 189,90–190,45.

## 6. Popravki osnutkov
**FX News & Fundamentals (`reports/fx/2026-12-06-tedenski-obet/_vir/fx-news-fundamentals.html`):**
1. **Naslov:** »Japonska napovedala, da bo branila jen« → »Po poročanju Kyodo (anonimni viri) bo japonska centralna banka 18. 12. dvignila obresti, tudi zaradi jena«. Gre za govorico in interpretacijo Kyodo, ne za napoved Japonske.
2. **Za Dejana:** »kar štiri centralne banke« in nato naštetih pet → **pet**. »Predvsem zato, da ubrani jen« → »po pisanju Kyodo tudi zato«.
3. **Za Dejana in seznam »Kaj se je spremenilo«:** »jen ocenjujemo močneje / NEJASNO → NEVTRALNO« → pogojno: »predlog, odloči ponedeljkov test japonskih obresti« (če glavni Claude sprejme §2).
4. **Lagarde:** »prevzame vodenje WEF« kot DEJSTVO → »WEF ji je po poročanju NewsNation ponudil vodenje; datum odhoda ❓« (FA ima »ponudil«).
5. **De Cos:** pustiti brez oznake »naslednik« (SA tako trdi brez vira; v novicah zadetka ni). Stolpec »ton za ECB 17. 12.« → »❓ vloga govornika«.
6. **Povezava pri Kyodo FOCUS:** vodi na Reutersov članek 03:03 ET, ne na analizo. Dodaj »prebran samo naslov«.
7. **Brent/WTI teden −4,0 % / 0,0 %:** razkorak 4 o. t. v enem tednu je sumljiv. BZ=F 1H ima 2. in 4. 12. skoke ±3 % brez para v WTI, WTI pa 30. 11. → 1. 12. +4,9 %. Verjetno gre za artefakt zamenjave pogodbe. »Premija Hormuza se izčrpava« ne gradi na tem, ali pa označi PRIBLIŽEK.
8. Tabela CB, vrstica BoJ: »+25 bp na 1,50 % (Kyodo)« → dodaj »GOVORICA«.

**FX Research (`reports/fx/2026-12-06-research/_vir/fx-research.html`):**
1. **Naslov in tema »frank je postal novi jen«** → vprašanje »Ali frank postaja novi jen?«. Podatki (frank je oslabel v tednu risk-offa, korelacija CHFJPY–NDX ≈0, COT CHF −8,3 tis.) vlogi valute financiranja ne pritrjujejo.
2. **Za Dejana:** »Zato je frank proti jenu v pol leta padel z 204 na 188,6« predstavlja hipotezo kot vzrok. Vrh 204,14 je bil 21. 4. (7,5 meseca). Celoten padec je USDCHF +8,7 % ob USDJPY +0,8 %: **padel je frank, jen proti dolarju ni pridobil**. To povej po domače.
3. **»CHFJPY pada šest mesecev zapored« (mehanizem 4) je NAPAČNO.** Mesečna zaprtja: maj 203,9 → jun. 201,1 → jul. 195,0 → **avg. 197,6 ↑** → sep. 188,3 → **okt. 191,1 ↑** → nov. 189,5. Od 11. 9. je par +0,3 %.
4. **Tabela, CHFJPY »jen na vrhu moči leta«** → »par 0,3 % nad najnižjim zaprtjem leta; razlog je šibek frank (USDCHF letni vrh), ne močan jen«.
5. **Precedens:** »dvig na 1,25 % (24. 9. 2026)« → odločitev **18. 9.** (velja od 24. 9.; BOJ.md). Tudi navpična črta »dvig BoJ 24. 9.« na grafu 01 → 18. 9. Lahko dodaš USDJPY 153,5 → 156,9 v tednu (BOJ.md RAZVOJ-BOJ-6).
6. **»Nova je reakcijska funkcija«** → BoJ je tečaj omenila že 18. 9. (»developments in foreign exchange rates«). Nov je kvečjemu poudarek, ki ga poznamo samo iz naslova Kyodo.
7. **»Fed v sredo dvigne«** (mehanizem 3) → »po pričakovanju trga (94,6 %) dvigne«.
8. **Scenarij A »nizkoobrestne valute (CHF, EUR, NZD)«:** NZD 3,00 % po 9. 12. je nad BoJ 1,50 %. → »valute, katerih CB zaostaja«.
9. »Edina ničelna mera v G10« → »edina ničelna med osmimi valutami, ki jih spremljamo« (SEK/NOK nismo preverili).
10. AUDJPY: 104,11 (najnižja raven 2026, 1. 1.) je pravilna. Opomba za SA: 103,92 je dno **23. 12. 2025**, ki ni ne letno ne 12-mesečno dno. 12-mesečno dno od 6. 12. 2025 je **102,35 (17. 12. 2025)**, ne 102,13 (ta je 4. 12. 2025, dva dni zunaj okna).
11. Avgust 2024 (BoJ 31. 7., NFP 2. 8., Nikkei ≈−12 % 5. 8., VIX med dnem > 60, USDJPY ≈162 → ≈142): skladno z mojim znanjem. ✓

**Delovni zapisi (za evidenco):** FA »JPY čvrst v križih« (glej §2). SA »jen je proti EUR, CHF, NZD in AUD na enoletnih vrhovih moči«: AUDJPY je 3,3 % nad 12-mesečnim dnom, kar ne drži. FA/SA »NZD 17-letno dno« ni preverljivo iz zajema (D1 sega v 2021), zato ❓ vir.

## 6a. Preverba teze in dometa po novici (Kyodo)
- **Domet »premalo podatkov«:** podpiram, ocena je poštena. Manjka tržni kos (JGB 2Y in OIS nista v zajemu), zato je ta ocena edina skladna s §»Od novice do teze«.
- **Najmočnejši argument za nasprotno oceno:** novica ni »potrditev«, ampak »sell the rumour«. Ob vračunanem dvigu se je jen 18. 9. oslabil, zato bi ponedeljkov rahlo močnejši jen in nato šibkejši jen ponovil september.
- **Ali teza lovi reakcijo?** Ne, vse tri ekipe pravijo »ne na trenutni ceni«. Teza pa **instrumentalno pripiše novico BoJ paru, ki ga poganja frank**. Zato je teza o CHFJPY ↓ v resnici teza o SNB in bi morala pod »Od novice do teze« stati pod SNB (10. 12.), ne pod Kyodo.

## 7. Zaupanje tedna: NIZKA
Razlogi: pet CB in CPI v štirih dneh, ključni merili (JP 2Y, OIS za SNB/RBA/BoC/RBNZ) manjkata, izpeljane cone CHFJPY imajo napako, ki je primerljiva s širino cone, K1 pa ima strukturno nizko izvedljivost.

## Mnenje neodvisnega analitika (za tedenski obet)
Novica o japonskem dvigu je verjetno resnična, a večinoma že v ceni. Tečajni motiv ni nov, ker ga je BoJ omenila že septembra, zato bi oceno jena spremenili šele po ponedeljkovem odzivu japonskih obresti in ne na podlagi naslova. Ideja »frank proti jenu navzdol« je v resnici stava na šibek frank. Ves padec para v zadnjih šestih mesecih je prišel od franka (proti dolarju), jen pa ni pridobil, zato o njej odloča švicarska banka v četrtek in ne japonska. Ta teden je najpametneje čakati do četrtka in nato izbrati največ eno idejo. Prednost ima evro proti dolarju, a samo, če se po Fedovi seji hkrati izpolnita cena v coni in pogoj obrestnih pričakovanj.
