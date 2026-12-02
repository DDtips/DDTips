# IA – kritični pregled jutra 2. 12. 2026 (faza 4, senčni način)

Pripravljeno: 2026-12-02 ≈12:45 CET · agent independent-analyst
Pregledano: FA-jutro, SA-jutro, TA-jutro, RC-jutro, osnutek `reports/fx/2026-12-02/_vir/fx-news-fundamentals.html`.
Cene: `data/ohlc/2026-12-02/` (Twelve Data FX do 10:30 UTC, Yahoo do 10:25 UTC). Vsi izračuni so narejeni z Bash/python iz teh datotek.

## Za Dejana (po domače)
Dolar je močan, ker trg pričakuje, da bo ameriška centralna banka obresti držala visoko dlje. Prodaja evra proti dolarju zato ostaja naša glavna zgodba, vendar je evro že veliko padel. Danes ga zato ne lovimo, ampak čakamo, da se vrne navzgor na območje 1,0900–1,0926. Pazi na številke o nafti: v osnutku je pisalo, da se je podražila za 9 %, v resnici pa je zrasla za 5–6 %. Preostanek skoka je napaka v podatkih, ker se je zamenjala pogodba. Ameriške obrestne pričakovanja so zdaj nekoliko nižje kot sredi novembra, evro pa je od takrat padel za 160 pipov, zato padca ne pojasnjuje samo dolar. Preden prodaš, preveri tudi evropsko stran.

## Povzetek za stran
- **Zaključek:** bias USD ↑ / EUR ↓ je skladen s podatki, nobena ideja nima blokirajoče logične napake. Popraviti je treba štiri številke, sicer jih ne objavimo: nafta »+9 %«, »vrh 1,0926 pred HICP«, »10Y štirikrat bolj kot Fed« in stolpec »5 dni«.
- **Ključni nasprotni argument:** SR3 jun. 27 je 4,755 % (13. 11.: 4,77 %), dec. 27 4,74 % (4,80 %), jun. 28 4,615 % (4,73 %). Celotna pot Feda je pod ravnmi s sredine novembra, EURUSD pa je od 13. 11. padel s 1,1025 na 1,0865 (−160 pipov). Zato dodatni padec ne izvira iz ameriških obrestnih pričakovanj. EA stran (ECB, nafta, tokovi) ni izmerjena po 30. 11.
- **Napovedi:** od sedmih predlaganih jih ohranim pet. FA-J01 izpade, ker je p0 precenjen in se prekriva s TA-1. TA-2 izpade, ker napoveduje status quo in je p0 precenjen.
- **Kaj bi spremenilo pogled:** vrnitev EURUSD v cono hkrati s SR3 jun. 27 pod ≈4,65 % (to bi bila fundamentalna sprememba, ne tehnični pullback), EA terminska mera ≥3,25 % po skoku nafte ali intervencija MoF.

| Ideja | Ocena IA | Končni ugovor |
|---|---|---|
| K1 EURUSD ↓ swing (👀) | PODPIRAM Z ZADRŽKI | 👀 je formalno upravičen (bias jasen, cona znana), zaupanje NIZKA. Pod coni sta v resnici ena (1,0900–1,0990). Vstop samo, če pullback ni fundamentalen (SR3 jun. 27 ≥ ≈4,65 %) in po osvežitvi EA strani. |
| K1 intraday NY | PODPIRAM Z ZADRŽKI (cona A) / NE PODPIRAM (cona B) | Cona A je jasna. Cona B pomeni prodajo na 20-mesečnem dnu po štirih padajočih dneh, s ciljem 45 pipov, dva dni pred NFP. Bolje »ni setupa«. |
| K2 AUDUSD 💡→⏸️ | PODPIRAM | Dnevni AUD predlagam NEJASNO z ⚠️. »COT rekord« je najnižje v seriji od jan. 2025, ne zgodovinski rekord. |
| K3 USDCAD umik | PODPIRAM Z ZADRŽKI | Razlog naj bo »pogoji niso izpolnjeni«, ne »ovržena«. CAD se je na nafto odzval šibko (USDCAD −0,1 % ob WTI +6 %). |
| Zlato ⏸️ | PODPIRAM | »Realne mere na vrhu« ni izmerjeno. Realni donos je izračun iz dveh sekundarnih številk z dvoumnim virom. |
| USDJPY ⏸️ (JPY NEJASNO ⚠️) | PODPIRAM | FA (»MoF je stopnjeval besede«) in SA (»istovrstno opozorilo, ne stopnjevanje«) si nasprotujeta. Uskladiti. |

---

## 1. Moj predhodni pogled (pred branjem ekipe)
- USD je močan zaradi obrestnih pričakovanj (DXY 104,74, ZT −0,17 točke ≈ +8–9 bt v 2Y od 30. 11.). EURUSD je v trendu navzdol, raztegnjen (4 zaporedna padajoča zaprtja, danes ravno), ATR10 66 pipov.
- Nafta: WTI je čist (82,40 → 87,60 = +6,3 %), Brent iz Yahoo ima prelom serije. Prva hipoteza je bila zamenjava pogodbe.
- Glavna negotovost: koliko padca EUR je vračunanega in kaj ga poganja.
- **Po branju ekipe:** smer se ni spremenila. Okrepil se je zadržek glede vzroka padca EURUSD (primerjava s 13. 11., spodaj), ki ga ekipa ni opazila.

## 2. Odgovori na posebna vprašanja

### 2.1 Nafta – »Brent +9 % (88,0 → 96,2)« NE zdrži
- **DEJSTVO (izračun iz `brent_1h`/`wti_1h`):** ob 08:00 UTC 2. 12. Brent skoči z 92,97 na 96,12 (+3,4 % v eni uri), WTI ostane pri 87,40 → 87,45. Neodvisnega šoka, ki bi zadel samo Brent, v novicah ni. Gre za prelom serije oziroma zamenjavo pogodbe.
- **Dokaz za prelom:** dnevna serija BZ=F ima zaprtje 1. 12. 94,79, urna pa 92,00 (isti dan, razlika ≈2,8 USD). Reuters »95,85 (+1,1 %)« implicira prejšnje zaprtje ≈94,8, kar se ujema z dnevno serijo. Urna serija je bila do 08:00 UTC na drugi pogodbi kot Reuters.
- **Kaj drži:** WTI od zaprtja 30. 11. +6,3 % (82,40 → 87,60). Brent po Reutersu ≈95,9 USD, danes +1,1 %, 1. 12. »+4 USD« oziroma »skoraj 5 %« (Dow Jones). Skupaj to da ≈ +5–6 % v 1,5 dneva.
- **Kaj smemo zapisati:** »Nafta se je v dveh dneh podražila za približno 5–6 % (WTI 87,6 USD, Brent ≈95,9 USD po Reutersu).« Pri FA je to **BLOKADA za številko**: »skoraj 9 %« v razdelku Za Dejana, »+9 %« v tabeli 1.3, v točki 3 (EUR) in v razdelku »Kaj se lahko naučimo«. FA v §8 sam opozori na zamenjavo pogodbe, številko pa kljub temu uporabi (notranje protislovje). HTML uporablja ≈95,85 in ima opozorilo, zato je tam pravilno.

### 2.2 US donosi
- 10Y: Yahoo ^TNX 5,054 % (+13,1 bt; 4,923 → 5,054) in Reuters 5,048 % (+12,2) se razlikujeta za 0,6 bt zaradi različnega časa zaprtja. Obe vrednosti sta sprejemljivi, vendar ju ne mešaj v isti vrstici. Predlog: »≈5,05 % (+12–13 bt)« ali samo Reuters z virom. HTML ima Yahoo vrednost in Reutersov komentar v isti vrstici, kar naj se uskladi.
- 2Y 4,835 % (+10, Reuters) je skladen z mojim izračunom iz ZT (−0,168 točke ≈ +8–9 bt od 30. 11. 21:00 UTC do zdaj). Danes se 2Y skoraj ni premaknil (ZT 101,72 → 101,74). Za 2. 12. ni ^TNX sveč, zato je oznaka »danes ❓« pravilna.
- **Realni ≈2,87 %:** oznaka PRIBLIŽEK je ustrezna, a premalo natančna. Bolje: »IZRAČUN iz dveh sekundarnih številk (Reuters), ne TIPS«. Dva zadržka:
  1. V SA je 2,174 % hkrati 10Y breakeven in prejšnja vrednost 5Y breakevena (»5Y BE 2,209 % (s 2,174 %)«). Gre lahko za zamenjavo pri prepisu. Brez preverbe izvirnika (Reuters 1. 12. ≈22:45) je številka 2,87 % negotova. Spletno iskanje članka ni našlo.
  2. Puščica »↑« v HTML ni podprta, ker sprememba 10Y breakevena ni znana. Odstrani jo.
- **Napaka v sintezi (SA, HTML):** »10Y je zrasel štirikrat bolj kot pričakovanja za Fed« primerja 10Y (+12 bt, 1. 12.) s SR3 jun. 27 +3,5 bt, ki je merjen v drugem oknu (1. 12. 05:00 → 2. 12. 10:24). V istem oknu kot 10Y (30. 11. 21:00 → 1. 12. 20:00 UTC) so SR3 jun. 27 +5,5 bt, dec. 27 +10 bt in jun. 28 +13,5 bt. Dolgi del poti Feda se je torej premaknil skoraj toliko kot 10Y. Trditev »del premika ni Fed, ampak tokovi in nafta« je zato šibka. Nafta je vplivala pred ISM (jun. 28 +5 bt med 21:00 in 13:00 UTC, brez podatkov). Popravek: »10Y je sledil dolgemu delu poti Feda (2028 +13,5 bt). Del premika je prišel že pred ISM skupaj z nafto.«

### 2.3 K1 EURUSD swing – 👀 ali 💡?
**Ocena: 👀 ostane (PODPIRAM Z ZADRŽKI), zaupanje NIZKA.** Po §6 je 👀 upravičen, ker je bias jasen na treh ravneh in je znano tehnično območje. 💡 bi bil pravi, če bi cone ne bilo. Plitva cona je 35–61 pipov nad ceno, kar je ≈0,5–0,9 ATR10, zato je dosegljiva.

Zadržki:
1. **Najmočnejši nasprotni argument (ekipa ga ni navedla):** SR3 13. 11. → zdaj: jun. 27 4,77 → 4,755, dec. 27 4,80 → 4,74, jun. 28 4,73 → 4,615 %. EURUSD 13. 11. → zdaj: 1,1025 → 1,0865. Ameriška pot je nižja kot sredi novembra, EUR pa 160 pipov nižje. »Relativna razlika se je povečala« (FA) velja samo glede na 24. 11. Glede na 13. 11. padca ne pojasni ameriška stran. Možni vzroki so EA stran (HICP, ECB), nafta in tokovi, vendar EA stran po 30. 11. ni izmerjena (ECB AAA krivulja, PRIBLIŽEK). Ideja zato **ni merjena na obeh straneh**. Pred vstopom je treba osvežiti DE 2Y oziroma €STR OIS po skoku nafte.
2. **»Pet dni padca«** je netočno. Padajočih dnevnih zaprtij je bilo štiri (26., 27., 30. 11., 1. 12.), 2. 12. je zaenkrat rahlo navzgor (1,08607 → 1,08659). Sporočilo o raztegnjenosti vseeno drži.
3. **COT:** pokrivanje kratkih EUR (+19,8 tis.) je bilo izmerjeno 24. 11., pred zadnjim padcem. Je argument za ostrejše odboje, ne proti smeri.
4. **Nafta – ECB:** učinek na EUR je dvoumen. Pogoji menjave delujejo proti EUR, višja headline inflacija pa bi ECB lahko dala jastrebji ton. FA to pravilno navede kot »PROTI«. Merila še ni (EA terminska po 30. 11. ❓).
5. **Pod cone:** razveljavitev plitve cone (4H > 1,0935) je spodnji rob glavne cone. Če plitva cona pade, je cena že v glavni coni. Dejansko je to ena široka cona 1,0900–1,0990 z razveljavitvijo nad 1,1010. Dejanu je treba to povedati jasno, da »druga cona« ne postane povod za dodajanje k izgubljajoči poziciji (to je Dejanova odločitev, tu le opozorilo).
6. **Dodaten pogoj, ki ga predlagam (DIAGNOZA pullbacka):** če EURUSD pride v cono **in** je SR3 jun. 27 pod ≈4,65 % (−10 bt od zdaj, ≈1,4 σ dnevne spremembe), pullback ni tehničen, ampak sprememba pričakovanj (tip 4 v §14 B). Takrat ne prodajamo.
7. **Proces:** TA navaja »raziskovalni SL/TP in R:R«. CLAUDE.md §13.3 pravi, da ekipa SL/TP ne računa. To naj ostane samo v delovnem zapisu, ne na strani.
8. **Manjše:** »konsolidacija 17.–27. 11. (1,0932–1,1010)« ni čista, ker je 23. 11. dno 1,08816 (TA ga sam navaja kot prebito dno). Padec 1. 12. se je začel ob 12:00 UTC, pred ISM (1,0921 → 1,0886 do 14:00 UTC, skupaj z nafto in 10Y), ne šele »ob ISM/JOLTS«.

### 2.4 Intraday NY
- **Cona A (1,0882–1,0900, šibek ADP):** pogoji so jasni (po 14:30, rep ali zaprtje pod 1,0891, 5M nižji vrh in preboj dna; pade ob 15M nad 1,0905). PODPIRAM Z ZADRŽKI. Prag ADP »≤40k / ≥130k« je ocena, ki ni izpeljana iz raztrosa napovedi. Bolje je soditi po reakciji SR3/ZT kot po številki. TA-3 izračun: v zadnjih 37 delovnih dneh je EURUSD v oknu 13–15 UTC dosegel +17 pipov nad ceno ob 11:15 UTC v 8 primerih (0,22). Cona A je torej nizko verjeten scenarij, kar je v redu.
- **Cona B (retest 1,0851–1,0860 ob močnem ADP):** v smeri biasa in formalno ni lov, ker zahteva preboj, vrnitev in zavrnitev. NE PODPIRAM je kot enakovredne možnosti:
  1. prodaja na 20-mesečnem dnu po štirih padajočih dneh in pred NFP (4. 12.);
  2. do naslednje preverjene ravni 1,0806 je samo 45–54 pipov, vmes ni ravni (❓, TA);
  3. prvi sunek po ADP je pogosto lažen, zato bi preboj in retest prišla sredi okna, ko je razlika med »retest« in »lov« najtanjša;
  4. TA sam pravi, da 1,0851–1,0874 ni prodajna cona (razpon). Senčni #2 pa za 3. 12. uporablja prav 1,0851–1,0874 z limitom 1,0863. To je pogojno (aktivira se šele ob 1H zaprtju pod 1,0851), vendar je treba to v tekstu jasno ločiti.
  Predlog: ob močnem ADP »ni setupa danes«. Cona B naj ostane le kot opazovanje za učenje (ali se retest zgodi), ne kot ideja.

### 2.5 Napovedi – izračun p0 in končni nabor
Metoda: (a) empirično iz Twelve Data 1H/1D (prekrivajoča se okna od maja 2026 oziroma od 2021), (b) dotik po Brownovem gibanju brez trenda, σ iz dnevnih zaprtij (EURUSD 60 dni 35 pipov, 20 dni 42 pipov; USDJPY 0,61 JPY; AUDUSD 30 pipov; SR3 jun. 27 7,1 bt).

| ID | p0 ekipe | Moj p0 (emp. / model) | Ocena |
|---|---|---|---|
| FA-J01 EURUSD ≥1,0935 do 4. 12. 14:25 | 0,33 | **0,11** (16/146) / 0,17–0,25 | p0 precenjen. Pri p 0,22 ≈ p0 napoved ne trdi ničesar, ekipa pa je mislila »manj verjetno od naključja«. Prekriva se s TA-1 in TA-3. **IZLOČI.** |
| FA-J02 SR3 jun. 27 ≥4,70 % pred NFP | 0,70 | – / 0,71 | p0 je dober. Ocenljivo 0/1 (zaprtje 1H sveče SR3M27 13:00 UTC 4. 12.). **OHRANI** 0,78 / 0,70. |
| FA-J03 USDJPY ≤159,00 do 9. 12. 00:00 | 0,10 | **0,09** (13/144) / 0,07–0,17 | p0 je dober. p 0,25 je 2,5-kratnik osnove in sloni na »stopnjevanju« MoF, ki ga SA izrecno zanika. Predlagam **p 0,20**. **OHRANI** 0,20 / 0,10. |
| FA-J04 AUDUSD 1H zaprtje <0,6600 do 4. 12. 22:00 | 0,45 | **0,42** (61/146) / 0,48 | p0 je razumen. **OHRANI** 0,40 / 0,45. |
| TA-1 EURUSD 1,0806 pred 1,0926 do 16. 12. | 0,51 | **0,52** (od 2021) / 0,51 | p0 je pravilen. Določi pravilo: dotik obeh v isti 15M sveči ali noben dotik do 16. 12. 23:59 CET = 0. **OHRANI** 0,60 / 0,51. |
| TA-2 ni D1 zaprtja nad 1,1010 do 16. 12. | 0,87 | **0,78** (od 2021) / 0,69–0,81 | Napoved status quo, ki napihne uspešnost. p0 je precenjen in napoved je odvisna od TA-1. **IZLOČI.** |
| TA-3 NY 2. 12. 14–16 EURUSD ≥1,0882 | 0,20 | **0,22** (8/37) | p0 je dober. Zakleni pred 14:00 CET. Vir je Twelve Data 15M high za sveče 13:00–14:45 UTC. **OHRANI** 0,25 / 0,20. |

**Končni nabor (5):** TA-1 0,60/0,51 · TA-3 0,25/0,20 · FA-J02 0,78/0,70 · FA-J03 0,20/0,10 · FA-J04 0,40/0,45.
Odvisnost: TA-1, TA-3 in FA-J02 so vse stave na USD. Pri Brierju jih ne štej kot tri neodvisne vprašanja (efektivni n ≈ 3).

### 2.6 Predlogi sprememb biasa in idej
- **K2 AUDUSD 💡→⏸️:** PODPIRAM. Dodatno predlagam, da je dnevni AUD **NEJASNO** namesto BEARISH. Dva dni zapored cena ni sledila podatkom in sentiment je v ⚠️ NEUJEMANJU. Srednjeročni ostane BEARISH. Popravek besedila: FA »COT rekord« → »najnižje od začetka serije v zajemu (jan. 2025)« (SA ima pravilno).
- **K3 USDCAD umik:** PODPIRAM Z ZADRŽKI. Formulacija: »umik, ker pogoja (šibek LFS in padec nafte) nista izpolnjena«. Nafta je po SA in Dow Jonesu krhka (presežek 2027), zato se ob deeskalaciji teza lahko vrne. CAD se ni odzval »močno«: WTI je zrasel +6,3 %, USDCAD pa samo −0,1 % (1,4277 → 1,4257). FA trditev »CAD druga najmočnejša valuta« je zato pretirana. CAD je stabilen, ne močan.
- **JPY NEJASNO z ⚠️:** PODPIRAM. Uskladiti FA/SA glede Katayame (stopnjevanje ali ne). V HTML je zapisano nevtralno (»Posredovanje je mogoče, ni pa napovedano«), kar je pravilno. Zaklenjena FA-08 (≤161,00 na 18. 12.) je pri 161,33 blizu praga, kar je dobro za kalibracijo.
- **AUD BEARISH z opozorilom izčrpanosti:** glej K2. Opozorilo je skladno s podatki (AUD 1. 12. +0,27 %, BDP vrnjen v dveh urah). Vendar je bil 1. 12. le delni povratek po −0,63 % 30. 11., zato je vzorec star dva dni (recency).

## 3. Odkrite napake v HTML osnutku (popraviti pred objavo)
1. **»EURUSD brez zagona (vrh 1,0926 pred objavo)« pri HICP je napačno.** 15M: HICP 10:00 UTC, EURUSD 10:00 → 10:30 UTC 1,0918 → 1,09259. Vrh je bil 30 min **po** golobjem HICP. EUR je ob mehkem podatku zrasel. To je pomembno, ker podpira SA trditev »EUR ob golobjem podatku ne pade več«. V razdelku »Kaj se je spremenilo« je isto napako treba popraviti v »vrh 1,0926 po HICP«.
2. **»10Y štirikrat bolj kot pričakovanja za Fed«** popravi, kot je opisano v 2.2.
3. **Stolpec »5 dni« nima enotne osnove.** EURUSD −1,04 % se ujema z osnovo 25. 11. (−1,05 %), DXY +0,85 %, USDJPY +1,02 %, USDCHF +1,88 % in XAU +1,72 % pa se ne ujemajo z nobenim dnevnim zaprtjem 23.–30. 11. (izračun: DXY +0,71–1,04, USDJPY +1,10–1,34, USDCHF +1,47–2,14). Navedi osnovo ali stolpec odstrani.
4. »US 10Y realni ≈2,87 % ↑«: odstrani puščico in označi IZRAČUN (2.2).
5. Kakovost oznak je drugače dobra: Brent ima opozorilo, US 2Y ima vir, US−EA 2Y je PRIBLIŽEK z različnima datumoma.

## 4. Pristranskosti
- **Confirmation/narrative:** »zgodba USD se je okrepila« je merjena od 24. 11. (lokalno dno SR3), ne od 13. 11. (vrh). Izbira izhodišča določa sklep (anchoring na zadnje poročilo).
- **Recency:** AUD »izčrpanost« in CAD »nov kanal« temeljita na 1–2 dneh. Kot opozorilo je to v redu, za spremembo biasa ne.
- **Napaka v podatkih kot dejstvo:** Brent +9 % je šel v »Za Dejana« in v učno temo, čeprav je avtor sam posumil v zamenjavo pogodbe (isti vzorec kot spot/terminska past 1. 12.).
- **Integracija med agenti:** FA in SA si nasprotujeta glede MoF. Brent je pri SA pravilen, pri FA napačen. Sinteza mora vzeti preverjeno različico.

## 5. Izobraževanje
- FA tema »naftni šok: pogoji menjave proti kanalu CB« je nova (ni v RAZLOZENO) in dobra, a jo je treba popraviti na +5–6 %. CAD primer je šibek (USDCAD −0,1 % ob WTI +6 %), zato naj se predstavi kot »učinek je bil manjši od pričakovanega«, ne kot potrditev.
- TA »Ko pullback ne pride, poiščemo novo cono« je deloma ponovitev RAZLOZENO 1. 12. (»Ko trg odide brez nas«). Nadgradnja (cona iz izvora zadnjega sunka) je majhna, zato naj bo kratka.
- SA »USD↑+VIX↓ = obrestni dolar« je nova in pravilna kot hevristika. Ni pravilo, ker gre za en dan.

## 6. Kaj bi ovrglo K1
SR3 jun. 27 < 4,50 % · NFP < 0 · dot plot 9. 12. brez dvigov v 2027 · EA terminska ≥3,25 % (ECB jastrebja zaradi nafte) · D1 > 1,1010 (tehnično) · intervencija MoF, ki oslabi USD povsod (vstop v cono iz napačnega razloga, RC).

## 7. Zaupanje
K1 swing **NIZKA**: smer je podprta, vzrok zadnjega padca pa ni pojasnjen na EA strani, raztegnjenost je velika, do NFP in FOMC je malo časa. Intraday **NIZKA**. Ostale ⏸️ odločitve: SREDNJA.

Viri (WebSearch, brez zadetka za 1. 12.): [Bloomberg 2026-01-09](https://www.bloomberg.com/news/articles/2026-01-09/traders-see-almost-no-shot-of-fed-rate-cut-this-month-after-data), [FXStreet TD 11. 11.](https://www.fxstreet.com/news/us-treasuries-bear-flattening-as-markets-price-more-hikes-td-securities-202611110835). Breakevena 1. 12. nisem mogel neodvisno preveriti.
