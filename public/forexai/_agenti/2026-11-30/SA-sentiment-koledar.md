# SA – Globalni sentiment, risk režim in koledar 1.–12. 12. 2026 (SENČNI NAČIN)
Pripravil: sentiment-analyst · pripravljeno: **pon 2026-11-30, 20:45–21:15 CET** · faza 1 (vzporedno s fundamental-analyst)
Status: senčna analiza – NI bias, NI trgovalni signal. Oznake: **D** = DEJSTVO · **I** = INTERPRETACIJA · **P** = PREDPOSTAVKA · **G** = GOVORICA · ❓ = PODATEK NI DOSTOPEN.

> **Popravek datuma:** naloga navaja »nedelja«, a 2026-11-30 je **ponedeljek** (sistemski `date`: Mon Nov 30 20:43 CET; tudi CFTC objava COT je »pon 30. 11.«). Trg je odprt, NY seja teče; prva naslednja azijska seja = **torek 1. 12.** Spodaj je »intraday« zato pred torkom.

## Viri in časi podatkov (skupno)
| Vir | Kaj | Čas podatka / zajema | Hierarhija |
|---|---|---|---|
| `data/zajem/2026-11-30/` (zajem.py) | US krivulja (Treasury), DGS2/10, DFII10, T10YIE, EFFR, SOFR, €STR, SONIA, JGB, BoC Valet, ECB EUR/USD ref., BIS policy rates | zajem 19:42 UTC (20:42 CET); zadnja opazovanja 26.–30. 11. | 1–2 |
| Yahoo Finance chart API (curl) | cene indeksov, FX, surovin, VIX/VIX3M/MOVE | **19:29–19:44 UTC (20:29–20:44 CET)**, dnevni zapiri 3 mes. | 3 (agregator; TV kvota izčrpana) |
| FRED (curl) | IORB, VIXCLS, WTI/Brent spot (EIA), HY OAS, T5YIFR | zajem ≈20:55 CET; zadnja opazovanja 24.–30. 11. | 2 |
| OFR FSI CSV | stres indeks | 26. 11. 2026 | 2 |
| `knowledge/topics/globalno/06-posnetek-2026-11-30.md` | COT 17. 11., Fed bilanca, RRP, TGA, swap linije | zajem 16:30 CET danes | 1–2 |
| FXStreet calendar API, Forex Factory JSON | koledar s konsenzom | zajem 20:55–21:00 CET | 3 (konsenz = PRIBLIŽEK) |
| Agencije prek WebSearch (AP, Bloomberg prek swissinfo, Reuters prek tretjih) | ozadje novic | datumi pri navedbi | 3 |
| `knowledge/tests/S8-T2-*.md` (samo branje) | datumi sej, vračunanost CB (fundamental-analyst) | zaklep 30. 11. 16:45 CET | – |

---

## 1. Trenutni režim: **MEŠANO – stabilizacija delnic po šoku tipa E, FX vodi hawkish Fed (tip F)**
**Tip šoka (določen PRED razlago FX):**
- **D:** november je zaznamoval razprodaja AI delnic: S&P 500 −4,4 % 5. 11. (AP), Nikkei −5,96 % 6. 11. in najslabši teden od marca 2020 (TE/AP), Dow −1.100 točk 19. 11. (AP); VIX vrh **35,89 dne 20. 11.** (Yahoo/FRED). Vzrok po agencijah: dvom o AI capexu, po vmesnih volitvah strah pred regulacijo AI (AP/Al Jazeera 6. 11.).
- **I:** to je **tip E** (ameriški sektorski/rastni šok) iz `globalno/02 §1`. Dokaz: 20-dnevna korelacija dnevnih sprememb S&P 500 in donosa US10Y je **+0,40** (60 d: +0,24) → ob padcu delnic so donosi padali = obveznice so ščitile (negativna korelacija cen delnice–obveznice) = rastni strah, ne inflacijski. (Izračun iz Yahoo `^GSPC`, `^TNX`, 30. 10.–30. 11.)
- **I:** od 23. 11. sledi **faza stabilizacije** (2.27 faza 4 / 31 F): S&P +6,3 % t/t, NDX +8,2 % t/t, VIX 22,17 (−16,7 % t/t), VIX < VIX3M (22,74) → terminska struktura spet normalna (brez inverzije). OFR FSI −1,126 (26. 11.) in HY OAS 3,68 % (27. 11., FRED) = **kreditni trg ni v stresu**.
- **I:** hkrati FX ne kaže risk-on: DXY 104,40 = 3-mesečni vrh (+2,3 % m/m), AUD −5,9 % m/m, NZD −3,6 % m/m, USDMXN +4,3 % m/m, zlato −9,3 % m/m, srebro −17 %, baker −15,6 %, BTC −22,8 %. To je **tip F (hawkish Fed + visoki realni donosi)**: Fed bo 9. 12. po tržnih cenah skoraj gotovo dvignil (FedWatch 95 % 17. 11. prek 24/7 Wall St. – sekundarno; MPT 25. 11. 96,9 % za okno dec.–mar.), US10Y realni 2,73 % (25. 11.).
- **Zaključek:** delniški strah se umirja, **dolarski/obrestni pritisk ostaja**. Režim ni čist risk-on (blagovne valute in zlato ne sledijo delnicam). Kaj bi ga ovrglo: (a) AUD, NZD, baker in zlato začnejo slediti delnicam navzgor ob padcu DXY → pravi risk-on; (b) VIX nazaj nad ≈28 ob ponovni inverziji VIX/VIX3M → ponovitev E.

## 2. Pregled trgov (Yahoo, 30. 11. 20:29–20:44 CET, če ni drugače)
| Instrument | Zadnje | 1 d | 1 t | 1 m | Pomen za valute (I) |
|---|---|---|---|---|---|
| S&P 500 | 7.345 | +0,65 % | +6,29 % | −4,86 % | okrevanje po E; 3m razpon 6.910–7.819 |
| Nasdaq 100 | 27.074 | +1,30 % | +8,17 % | −7,92 % | AI segment okreva najhitreje (odboj) |
| Dow | 50.879 | +0,21 % | +5,67 % | −2,80 % | |
| DAX | 25.374 (17:00 UTC) | −0,27 % | +0,14 % | −1,72 % | Evropa zaostaja (energija, FR) |
| Euro Stoxx 50 | 6.092 | +0,05 % | +0,29 % | −0,64 % | |
| Nikkei 225 | 60.071 (zapiranje 30. 11.) | +2,3 % (vs 58.711) | – | −5,1 % | Japonska okreva s šibkim JPY |
| Hang Seng / Shanghai | 22.902 / 3.674 | +0,9 % / +1,9 % | | ≈0 | Kitajska stabilna; NBS PMI 49,4 (kons. 49,5) |
| VIX | 22,17 | −6,9 % | −16,7 % | +14,2 % | strah upada, a nad sep. dnom 14,21 |
| VIX3M | 22,74 | | | | VIX < VIX3M = ni akutne panike |
| MOVE (ICE) | 94,57 | −0,8 % | −11,0 % | 0 % | volatilnost UST upada |
| US 2Y (Treasury) | 4,69 % (27. 11.; 25. 11.: 4,61) | | | | +8 bp v petek → USD podpora |
| US 10Y | 4,934 % (`^TNX`, 30. 11.); Treasury 27. 11.: 4,94 | | | | blizu 5 %; 3m razpon 4,76–5,31 |
| US 30Y | 5,33 % (27. 11.) | | | | |
| US 10Y realni / BE | 2,73 % (25. 11.) / 2,15 % (27. 11.) | | | | visok realni donos = pritisk na zlato, podpora USD |
| DE 2Y AAA (ECB YC) | 3,016 % (27. 11.) | | | | −11 bp od 19. 11. → EUR šibkejši |
| JGB 2Y / 10Y (MoF) | 1,761 % / 2,709 % (27. 11.) | | | | razmik US−JP 10Y ≈ 2,23 pp → podpira USDJPY |
| DXY | 104,40 | +0,38 % | +0,57 % | +2,32 % | 3m vrh; USD najmočnejši G8 |
| Zlato (GC fut.) | 3.658 | +0,5 % | +4,1 % | −9,3 % | odboj po likvidaciji; 3m razpon 3.515–4.540 |
| Srebro | 43,22 | +0,1 % | +5,3 % | −17,2 % | |
| WTI (CL fut.) | 82,51 | −0,7 % | −1,8 % | −19,1 % | odvzem vojne premije (Iran) |
| Brent (BZ fut.) | 88,08 | −7,7 %** | | | **menjava pogodbe (jan.→feb.)** – dnevna sprememba ni prava; FRED Brent spot 91,80 (24. 11.) |
| Zemeljski plin (NG) | 3,39 | −2,8 % | −0,6 % | +14,9 % | zima |
| Baker (HG) | 5,56 | +0,7 % | +1,5 % | −15,6 % | AUD/NZD brez podpore |
| BTC | 58.088 | −3,1 % | −3,8 % | −22,8 % | špekulativni del ni okreval |
*JGB: `jp_jgb_mof.csv` 27. 11. (stolpci 1Y…40Y; 1Y 1,627 %, 30Y 3,931 %). **Brent: zadnji BZ=F 95,44 (27. 11., jan. pogodba) → 88,08 (feb.) = ≈7 USD razlike med zaporednima mesecema = strma backwardation (I: trg še plačuje premijo za takojšnjo dobavo – ponudbena napetost ni izginila).

**FX (Yahoo, 30. 11. 20:44 CET):**
| Par | Cena | 1 d | 1 t | 1 m |
|---|---|---|---|---|
| EURUSD | 1,0890 (52-t dno 1,0867) | −0,75 % | −0,74 % | −2,62 % |
| GBPUSD | 1,3043 | −0,49 % | −0,39 % | −2,51 % |
| USDJPY | 159,52 (3m vrh 159,88) | +0,15 % | +0,37 % | +1,09 % |
| USDCHF | 0,8414 | +0,83 % | +0,06 % | +2,16 % |
| USDCAD | 1,4278 | +0,23 % | −0,42 % | +2,08 % |
| AUDUSD | 0,6612 (3m dno) | −0,36 % | −0,44 % | −5,91 % |
| NZDUSD | 0,5429 (3m dno) | −0,76 % | −0,86 % | −3,60 % |
| EURGBP | 0,8347 | −0,26 % | −0,38 % | −0,14 % |
| EURJPY | 173,66 | −0,61 % | −0,41 % | −1,59 % |
| EURCHF | 0,9159 | +0,04 % | −0,73 % | −0,55 % |
| EURCAD | 1,5543 | −0,53 % | −1,19 % | −0,62 % |
| EURAUD | 1,6469 | −0,37 % | −0,31 % | +3,49 % |
| EURNZD | 2,0056 | +0,02 % | +0,11 % | +1,01 % |
| GBPJPY | 208,04 | −0,34 % | −0,03 % | −1,45 % |
| GBPCHF | 1,0972 | +0,32 % | −0,35 % | −0,41 % |
| GBPCAD | 1,8621 | −0,26 % | −0,81 % | −0,47 % |
| GBPAUD | 1,9730 | −0,11 % | +0,07 % | +3,63 % |
| GBPNZD | 2,4026 | +0,29 % | +0,48 % | +1,15 % |
| AUDJPY | 105,44 (3m dno) | −0,24 % | −0,09 % | −4,91 % |
| AUDCHF | 0,5561 | +0,40 % | −0,42 % | −3,90 % |
| AUDCAD | 0,9437 | −0,17 % | −0,88 % | −3,97 % |
| AUDNZD | 1,2177 | +0,39 % | +0,41 % | −2,40 % |
| NZDJPY | 86,58 (3m dno) | −0,62 % | −0,51 % | −2,57 % |
| NZDCHF | 0,4566 | +0,03 % | −0,82 % | −1,53 % |
| NZDCAD | 0,7749 | −0,54 % | −1,28 % | −1,60 % |
| CADJPY | 111,73 | −0,07 % | +0,80 % | −0,98 % |
| CADCHF | 0,5893 | +0,60 % | +0,49 % | +0,08 % |
| CHFJPY | 189,59 | −0,65 % | +0,34 % | −1,04 % |
Kontrola: ECB referenčni EUR/USD 30. 11. 14:15 CET = 1,0894 (D, ECB API) – skladno z Yahoo. BoC Valet USD/CAD 27. 11. = 1,4247.
**Mesečna razvrstitev (I, iz zgornje tabele):** USD > CAD ≈ GBP ≈ EUR > CHF ≈ JPY > NZD > AUD. AUD je najšibkejši (−5,9 % proti USD) kljub obrestni meri RBA 4,85 % (BIS) → v tem režimu odloča risk/surovine, ne obrestna razlika.

**Medtržne korelacije (izračun, Yahoo dnevni zapiri, 20 d / 60 d):** S&P–Δdonos 10Y +0,40 / +0,24 (obveznice ščitijo); zlato–S&P **+0,57 / +0,56** (zlato se trguje kot tvegano premoženje – prodaja ob likvidaciji); zlato–DXY −0,06 / −0,09 (inverzna zveza izginila); nafta–S&P −0,47 / −0,41 (nafta gor = delnice dol → nafta še ponudbeni dejavnik); USDJPY–Δ10Y 0,02 / 0,23 (JPY v novembru ni sledil donosom). [T] kratke korelacije so hrupne.

**Pomen za valute (I):**
- **USD**: zatočišče v E in F hkrati → najmočnejši. Petkov skok 2Y (+8 bp) pred NFP/Fedom = prenosni red (obveznice → USD) potrjen.
- **JPY**: ni zatočišče (USDJPY 159,5 kljub risk-offu); vodi obrestna razlika in uvoz energije. Edina zaščita = intervencija MoF (≈160 je bila v 2026 reakcijska točka – S8-T2 profil) → asimetrija: počasi gor, hitro dol.
- **CHF**: delno zatočišče (EURCHF 0,916, 3m dno 0,912), proti USD šibek (+2,2 % USDCHF m/m).
- **AUD/NZD**: najbolj prizadeti (baker −15,6 %, AI/risk, USD). Ob ANZ business confidence 57,0 (MQL5, 30. 11.) NZD ni reagiral → globalni dejavnik prevlada.
- **CAD**: relativno odporen kljub nafti −19 % (D). BDP Q3 2,2 % anual. proti kons. 1,5 % (FXStreet, 30. 11. 14:30) → podpora pred BoC 9. 12.
- **EUR**: 52-t dno; danes −0,75 % (I: nemški CPI 2,6 % pod kons. 2,7 % (FXStreet, 30. 11. 14:00) → manj dvigov ECB; EA 2Y −11 bp v tednu; volitve v Španiji 29. 11. – izid ❓ NI PREVERJEN, vpliv ❓).

## 3. Obveznice, likvidnost, CB (globalno)
- **D (BIS policy rates, zajem 30. 11.):** Fed 3,75–4,00 % (sredina 3,875) · ECB DFR 2,50 % · BoE 4,00 % · BoJ ≈1,25 % (od 24. 9. 2026) · SNB 0 % · BoC 2,50 % · RBA 4,85 % · RBNZ 2,75 %.
- **I:** svet je v **sinhronem ciklu zaostrovanja** zaradi energijskega šoka 2026 (Iran/Hormuz od konca feb.): dvigi so vračunani pri Fedu (dec.), BoE (≈¾ koraka, OIS 27. 11.), ECB (75–95 %, zastarelo), BoJ (≈85 %, PRIBLIŽEK) – vir: `S8-T2-december-2026-v2.md`. Razlika med valutami je zato v **tem, kdo dviguje v močno gospodarstvo** (ZDA: ISM 55,5, Chicago PMI 57,4) in kdo v šibko (EA BDP 0,0 % q/q IT, FR PMI 47,9).
- **Krivulja ZDA (Treasury, 27. 11.):** 3M 4,35 · 2Y 4,69 · 10Y 4,94 · 30Y 5,33 → 2s10s +25 bp, pozitivna (I: terminska premija in pričakovan dvig; ni recesijske inverzije).
- **Likvidnost (06-posnetek, H.4.1 25. 11.):** WALCL 6.732 mrd · rezerve 2.964 mrd · TGA 902 mrd · ON RRP 0,35 mrd (27. 11.) · SRF repo 22,75 mrd (27. 11.) · swap linije 0,145 mrd.
- **D:** SOFR 3,98 % (27. 11., NY Fed) · IORB 3,90 % (FRED, 30. 11.) · EFFR 3,88 % → **SOFR − IORB = +8 bp**.
- **I:** repo trg je ob koncu meseca napet (SOFR nad IORB, SRF uporabljen), ON RRP izčrpan → likvidnostni sunki gredo neposredno v rezerve. To ni dolarski stres tipa B (swap linije ≈0, HY OAS nizek), a je **ranljivost**: ob koncu leta (31. 12.) in ob plačilih davkov sredi dec. lahko repo sunki okrepijo USD. Preveri SOFR po 1. 12. (če ostane > IORB tudi po koncu meseca = strukturno).
- **Evro/UK/JP denarni trgi (D):** €STR 2,443 % (27. 11.) · SONIA 3,9857 % (26. 11.) · JGB 1Y 1,627 % (27. 11.).

## 4. Surovine
- **Nafta (I):** −19 % m/m je predvsem **odvzem vojne premije** (agencije: Brent −16 % v tednu do 6. 11. na upanje za mir ZDA–Iran; nato »presežek ponudbe« – Reuters prek Nation Thailand 13. 11.). OPEC+ 1. 11.: kvote za dec. nespremenjene; seja **29. 11.** o kvotah 2027 – **izid ❓ ni najden** v dostopnih virih. Hkrati strma backwardation Brenta (glej zgoraj) in nafta–S&P korelacija −0,47 → ponudbeni dejavnik še živi. Tip: **ponudbeni šok v razkroju, ne povpraševalni** (baker −15,6 % kaže, da je tudi povpraševanje oslabelo – mešano).
- **Kanal na valute (I):** nižja nafta = olajšava za uvoznike (EUR, JPY), a v novembru jo je prekril hawkish Fed. CAD ni sledil nafti (skladno z VF-087).
- **Zlato (I):** prevladujoči gonilnik zdaj = **realni donosi + likvidacija** (korelacija s S&P +0,57, realni 10Y 2,73 %), ne strah in ne nakupi CB. Mentorjev vzorec »zlato v ciklu dvigov izgubi vlogo zatočišča« [VF-231, 256] potrjen. Odboj +4 % t/t sledi stabilizaciji delnic.

## 5. Geopolitika (kanali prenosa)
| Tema | Stanje (D z virom) | Kanal | Vpliv na FX (I) |
|---|---|---|---|
| Vojna ZDA–Iran / Hormuz (od konca feb. 2026) | pogovori in prekinitve ognja od apr.; avg.: mediatorji o odprtju Hormuza (CTV 28. 8.); nov.: »upanje na mir« (oilprice/AA, nov.) – stanje 30. 11. ❓ | energija | ponovna eskalacija → nafta ↑, USD ↑ prek Feda, JPY/EUR ↓ (tip C); dogovor → nafta ↓, EUR/JPY olajšava |
| Napadi na savdsko infrastrukturo/tankerje | poročila sredi nov. (Reuters prek Nation Thailand) | energija | repno tveganje navzgor za nafto |
| ZDA vmesne volitve (nov. 2026) | po agencijah zmaga demokratov → strah pred regulacijo AI (Al Jazeera, AP 6. 11.) | risk (tip E), fiskalno | že vračunano v AI razprodaji (I) |
| Španske parlamentarne volitve 29. 11. | potekale (Ministrstvo za notranje zadeve); izid ❓ | fiskalno/politično EA | ob neodločenem izidu dodatna EUR premija (P) |
| Francija – fiskalna/politična negotovost | ABN AMRO, Goldman (15. 11.): FR gospodarstvo blizu stagnacije, volitve jun. 2027 | fiskalno (razmik FR–DE ≈155 bp – S8-T2) | EUR ↓ (strukturno) |
| Carine/USMCA | ❓ brez novih podatkov | trgovina | CAD, MXN |
Mentor: geopolitika zbledi po ≈2 mesecih, vodstvo prevzameta Fed in podatki [VF-100, 105] – **to se zdaj dogaja** (I): nafta pada, glavni kanal je Fed.

## 6. COT (CFTC, pozicioniranje kot filter)
- **D:** zadnje razpoložljivo = pozicije **torek 17. 11. 2026** (objava 20. 11.); poročilo za **24. 11. bo objavljeno danes pon 30. 11. ob 21:30 CET** (praznik) – ob zajemu 20:52 CET Socrata še vrne 17. 11. (preverjeno). Podatki 17. 11. so **pred** vrhom VIX 20. 11. in pred petkovim skokom USD → ne vsebujejo zadnjega šoka.
- Ekstremi (17. 11., TFF Futures Only, indeks 3 l.; vir `06-posnetek`):
  - **EUR**: Leveraged Funds −76,6k (indeks **1**), Asset Managers +147k (indeks **1**) → pozicioniranje proti EUR zgodovinsko raztegnjeno. I: ob nadaljnjem padcu EUR asimetrija (malo novih prodajalcev); ob pozitivnem presenečenju (HICP, ECB) možen short-covering.
  - **AUD**: AM −182,7k (indeks **0**, rekordno kratko), LF +38k → razdeljen trg; AUD je od takrat padel še ≈1,5 % → kratke pozicije so bile pravilne in so verjetno še večje (P).
  - **JPY**: AM +84,7k long JPY (81), LF −23,8k → ni velike carry pozicije LF; tveganje razdiranja carryja manjše kot 2024 (I).
  - **CHF**: LF −19,8k (indeks 11) – kratko CHF.
  - **Zlato MM** +103k (37) in **WTI MM** +15,8k (18) – brez ekstrema; WTI v nizkem delu razpona.
  - **DXY (ICE, non-comm.)** +13,3k (76) – zmerno long USD.
- **I (filter):** trg je že kratko EUR in AUD → nadaljevanje USD moči je verjetno, a **gneča** pomeni, da presenečenje proti USD (šibek NFP, golobji dot plot) sproži večji odboj EUR/AUD kot obratno. Mentor COT ne uporablja – [S].

## 7. Kaj trg spremlja (NALOGA B)
**Glavni gonilniki (po moči reakcije v novembru, I):**
1. **Fed 9. 12. in pot 2027** (2Y +8 bp v petek, DXY 3m vrh) – dvig 25 bp je vračunan (FedWatch 95 % 17. 11., sekundarno; MPT 25. 11.), odprto je, ali dot plot 2027 pokaže nadaljnje dvige. **Zakaj zdaj ključen:** core CPI +0,3 % m/m trikrat zapored in vroč CPI okt. (sekundarno, S8-T2) → Fed reagira na pričakovanja, NFP je le preverba.
2. **AI delnice / capex narativ** – vir novembrskega šoka; Goldman (15. 11., prek itiger): »vrh AI capexa = vrh dolarja«, USD še kratkoročno močan, obrat v 2027.
3. **Energija/Iran** – vodstvo izgublja (nafta −19 % m/m), a backwardation kaže preostalo napetost.
4. **Divergenca CB pri dvigih**: kdo dviguje v močno vs šibko gospodarstvo (ECB [VF-261]).
5. **USDJPY 160 / MoF** – intervencijsko tveganje.
**Bančni outlooki 2027 (I: sekundarni povzetki, datumi kjer znani):**
| Banka | Datum | Ključno | Kakovost vira |
|---|---|---|---|
| Goldman Sachs | 15. 11. 2026 (itiger povzetek) | EURUSD 1,08 v 3 mes., 1,15 konec 2027; USDJPY 158/155/150 (3/6/12 m); USD kratkoročno ↑, obrat 2027; BoJ do 2 % jun. 2027 | sekundarno |
| ABN AMRO | ❓ datum (»FX Outlook 2027: A weak euro in 2027«) | šibek EUR 2027 (rast ZDA, FR politika) | naslov preverjen, vsebina 503 |
| Nordea | ❓ (prek iskalnika) | EURUSD 1,10 konec leta, test 1,08 v H1 2027 | sekundarno |
| JPMorgan | ❓ | EURUSD 1,10 sredi 2027 | sekundarno (romunski medij) |
| Morgan Stanley | ❓ (viri si nasprotujejo) | zmerno močnejši USD 2027 vs EURUSD 1,27 | **neuporabno do preverbe** |
**Konsenz bank (I):** kratkoročno USD ↑ / EUR ↓, srednjeročno obrat (JPY in EUR). To je **vračunano** v ceni EURUSD 1,089 (blizu 3-mesečne tarče GS 1,08) → asimetrija za nadaljnji padec EUR se zmanjšuje.
**Kaj je vračunano (I/PRIBLIŽEK):** Fed +25 dec.; BoE dvig ≈75–80 % (OIS); ECB dvig 17. 12. visoko (zastarelo); BoJ dvig dec. ≈85 % (TE); RBA hold ≈98 % (TE); SNB ≈26 % dvig; BoC 30–40 % dvig.
**Repna tveganja (I):** (1) Fed +50 bp ali dot plot z več dvigi 2027 → USD ↑↑, zlato ↓, AUD/NZD ↓; (2) šibek NFP (<0) + golobji ton → hiter odboj EUR/AUD iz gneče; (3) ponovna AI razprodaja (VIX >30) → JPY in CHF lahko končno delujeta kot zatočišče (tip E), USD omejeno; (4) eskalacija Hormuz → nafta ↑, tip C (USD ↑, JPY ↓, EUR ↓); (5) MoF intervencija nad 160 → USDJPY −3–5 yen v urah (2026 vzorec); (6) repo/likvidnost ob koncu leta (SOFR>IORB) → dolarsko financiranje.

## 8. Ekonomski koledar 1.–12. 12. 2026 (slovenski čas, CET)
**Viri:** FXStreet calendar API (**FXS**, zajem 30. 11. ≈21:00 CET) · Forex Factory JSON (**FF**, zajem 20:55 CET; samo ta teden) · datumi sej: FXS + `S8-T2` (fundamental-analyst, uradni koledarji CB/BLS); ura SNB ❓ (praksa 09:30). Konsenz = PRIBLIŽEK. Kjer se viri razlikujejo, sta navedena oba.
**Že objavljeno danes 30. 11. (D, FXS actual):** CN NBS PMI 49,4 (kons. 49,5) · DE CPI 2,6 % y/y (2,7) · DE HICP 2,7 % (2,7) · IT CPI 5,5 % (5,6) · CH BDP −0,1 % q/q · CA BDP Q3 2,2 % anual. (1,5) · US Chicago PMI 57,4 (55,0) · NZ ANZ business conf. 57,0 (MQL5). Lagarde 15:30, 17:30 – vsebina ❓.

| Dan | Ura | Val. | Dogodek | Konsenz | Prejšnje | Vir |
|---|---|---|---|---|---|---|
| tor 1. 12. | 00:30 | JPY | Stopnja brezposelnosti | 2,4 % | 2,4 % | FXS |
| tor 1. 12. | 02:45 | CNY | RatingDog PMI predelovalni | 51,5 (FF 51,4) | 52,0 | FXS/FF |
| tor 1. 12. | 09:15 | AUD | **Govor Bullock (RBA)** – zadnji pred sejo | – | – | FXS/FF |
| tor 1. 12. | 09:55/10:00/10:30 | EUR/GBP | PMI predelovalni končni (DE 55,0; EA 52,9; UK 52,7) | = flash | | FF |
| tor 1. 12. | 11:00 | EUR | **HICP flash nov. y/y** | 3,9 % (FF 3,8 %) | 4,0 % | FXS/FF |
| tor 1. 12. | 11:00 | EUR | **Core HICP flash y/y** | 2,6 % | 2,6 % (FF prej. 2,5) | FXS/FF |
| tor 1. 12. | 16:00 | USD | **ISM predelovalni** | 55,0 | 55,5 | FXS/FF |
| tor 1. 12. | 16:00 | USD | ISM cene | 71,0 (FF 71,4) | 75,2 | FXS/FF |
| tor 1. 12. | 16:00 | USD | JOLTS | 7,46 M (FF 7,44) | 7,52 M | FXS/FF |
| tor 1. 12. | 16:00 | USD | Govor Bowman (Fed) | – | – | FXS (blackout 28. 11.–10. 12. po S8-T2 ❓ – preveri) |
| sre 2. 12. | 01:30 | AUD | **BDP Q3 q/q** | 0,5 % | 0,4 % | FXS/FF |
| sre 2. 12. | 08:30 | CHF | **CPI nov. m/m** | −0,3 % (FF −0,2) | 0,2 % (y/y 1,5 %) | FXS/FF |
| sre 2. 12. | 09:40 | EUR | Govor Lagarde | – | – | FXS |
| sre 2. 12. | 11:00 | EUR | Brezposelnost EA | 6,5 % | 6,5 % | FXS |
| sre 2. 12. | 14:15 | USD | ADP | 80k | 86k | FXS/FF |
| čet 3. 12. | 09:55–10:30 | EUR/GBP | PMI storitve končni (EA 51,2; UK 52,0) | = flash | | FF |
| čet 3. 12. | 10:00 | EUR | Govor Lagarde | – | – | FXS |
| čet 3. 12. | 11:00 | EUR | PPI y/y | 12,6 % | 11,1 % | FXS |
| čet 3. 12. | 14:30 | USD | Prijave za podporo | 195k (FF 188k) | 189k | FXS/FF |
| čet 3. 12. | 16:00 | USD | **ISM storitve** | 54,6 | 54,5 | FXS/FF |
| pet 4. 12. | 14:30 | USD | **NFP** | 90k (FF 92k) | 165k | FXS/FF |
| pet 4. 12. | 14:30 | USD | **Brezposelnost** | 4,1 % | 4,1 % | FXS/FF |
| pet 4. 12. | 14:30 | USD | **Povp. urna postavka m/m** | 0,3 % | 0,4 % | FXS/FF |
| pet 4. 12. | 14:30 | CAD | **LFS zaposlenost** | 20,3k | −4,7k | FXS/FF |
| pet 4. 12. | 14:30 | CAD | Brezposelnost | 6,6 % (FF 6,7) | 6,7 % | FXS/FF |
| pet 4. 12. | 16:00 | USD | UoM sentiment prel. | 52,5 (FF 53,1) | 51,5 (FF 51,0) | FXS/FF |
| pet 4. 12. | 16:00 | USD | UoM inflac. pričak. 1 l / 5 l | ❓ | 3,7 % / 3,3 % (FF: 4,3 %) | FXS/FF – neskladje |
| pon 7. 12. | 10:15 | GBP | Govor Bailey (BoE) | – | – | FXS |
| pon 7. 12. | 11:00 | EUR | BDP EA Q3 (3. ocena) q/q | 0,4 % | 0,4 % | FXS |
| tor 8. 12. | 00:50 | JPY | BDP Q3 (revizija) q/q | ❓ | 0,0 % | FXS |
| tor 8. 12. | 04:00 | CNY | Trgovinska bilanca / izvoz y/y | ❓ | izvoz 35,2 % | FXS |
| tor 8. 12. | **04:30** | AUD | **RBA odločitev + izjava; PK 05:30** | ❓ (vračunano hold ≈98 %, TE) | 4,85 % | FXS; S8-T2 |
| sre 9. 12. | **02:00** | NZD | **RBNZ odločitev (MPS); PK 03:00** | ❓ (vračunanost ❓) | 2,75 % | FXS; S8-T2 |
| sre 9. 12. | 02:30 | CNY | CPI / PPI y/y | ❓ | 0,7 % / 5,7 % | FXS |
| sre 9. 12. | **15:45** | CAD | **BoC odločitev; PK 16:30** | ❓ (30–40 % dvig, sekundarno) | 2,50 % | FXS; S8-T2 |
| sre 9. 12. | **20:00** | USD | **FOMC + SEP/dot plot; PK 20:30** | ❓ (+25 na 4,00–4,25 % pretežno vračunan) | 3,75–4,00 % | FXS; S8-T2 |
| čet 10. 12. | 08:00 | EUR | DE HICP končni | ❓ | 2,7 % | FXS |
| čet 10. 12. | **09:30** | CHF | **SNB odločitev; PK 10:00** | ❓ (≈26 % dvig, TE) | 0,00 % | FXS (ura ❓ uradno) |
| čet 10. 12. | **14:30** | USD | **CPI nov. (headline/core m/m, y/y)** | ❓ še ni | 0,4 % / 0,3 % m/m; 3,7 % / 2,6 %* y/y | FXS; BLS datum (S8-T2) |
| pet 11. 12. | 08:00 | GBP | BDP okt. m/m | ❓ | 0,2 % | FXS |
| pet 11. 12. | 08:45 | EUR | FR CPI končni | ❓ | 3,2 % | FXS |
| pet 11. 12. | 14:30 | USD | **Prodaja na drobno nov. / kontrolna skupina** | ❓ | 0,2 % / 0,6 % | FXS |
*Core CPI y/y 2,6 % po FXS je nenavadno nizek ob headline 3,7 % – ❓ preveri na BLS.
Zunaj okna (za kontekst): BoE in ECB 17. 12., BoJ 18. 12., UK CPI 16. 12., Tankan ≈14. 12.

### Scenariji za ključne dogodke (I; »boljše/slabše« = proti konsenzu)
| Dogodek | Če boljše (višje/jastrebje) | Če slabše | Vračunanost / opomba |
|---|---|---|---|
| **EA HICP flash 1. 12.** (core 2,6) | core ≥2,8 → ECB dvig 17. 12. potrjen + pot 2027 → EUR ↑ (odboj iz gneče COT) | core ≤2,4 + headline pod 3,8 → EUR ↓, EURUSD proti 1,08 (GS tarča) | DE CPI danes pod kons. → trg že nagnjen k mehkejšemu |
| **ISM predel. 1. 12.** (55,0; cene 71) | >56 in cene >73 → 2Y ↑, USD ↑ | <53 → 2Y ↓, USD ↓ blago; ob padcu cen olajšava za delnice | cene padajo z nafto – pričakovano |
| **AUD BDP 2. 12. + Bullock 1. 12.** | BDP ≥0,7 + Bullock odpre vrata dvigu → AUD ↑ (iz rekordne kratke AM pozicije) | BDP ≤0,2 → AUD ↓, hold s pristranskostjo k znižanju? (malo verjetno ob CPI 4,9 %) | RBA hold vračunan ≈98 % |
| **CH CPI 2. 12.** (−0,3 m/m) | core ≥1 % y/y → SNB dvig 10. 12. verjetnejši → CHF ↑ | headline <1,3 % → SNB hold, CHF ↓ proti EUR | SNB ≈26 % (TE) |
| **ISM storitve 3. 12.** | >56 → USD ↑ | <53 → USD ↓ | cene storitev 73 – inflacijski kanal |
| **NFP 4. 12.** (90k; 4,1 %; AHE 0,3) | >150k ali AHE ≥0,4 → +50 bp/dot ↑ v igri → USD ↑↑, zlato ↓, AUDJPY ↓ | <0k ali brezposelnost ≥4,3 % → dvig 9. 12. ostane, a »one-and-done« → USD ↓, EUR/AUD odboj (gneča) | mentor: trg dela ni v ospredju, Fed gleda core/pričakovanja (S8-T2); NFP = preverba |
| **CA LFS 4. 12.** (20k; 6,6 %) | >40k in brezposelnost ≤6,5 % → BoC dvig 9. 12. verjetnejši → CAD ↑ | negativen → BoC hold → CAD ↓ | BoC 30–40 % (sekundarno, staro) |
| **RBA 8. 12.** | jastrebji hold (vrnitev »nadaljnji dvigi«, ≥3 glasovi) → AUD ↑ | golobji (pot ravna) → AUD ↓ | podrobnosti S8-T2 v2 #1 |
| **RBNZ 9. 12.** | dvig + pot ≥ trg → NZD ↑ | hold ali pot pod trgom → NZD ↓ | S8-T2: bazni = dvig s potjo pod trgom |
| **BoC 9. 12.** | dvig → CAD ↑ (presenečenje, ker ni povsem vračunan) | hold z golobjim tonom → CAD ↓ | |
| **FOMC 9. 12.** | +50 ali dot 2027 nad trgom → USD ↑↑, zlato ↓, delnice ↓ | +25 z »pavzo« (dot 2027 pod trgom) → USD ↓ (»sell the fact«, VF-143), zlato ↑ | +25 vračunan; reakcija je odvisna od dot plota; CPI 10. 12. onesnaži okno do naslednjega dne |
| **SNB 10. 12.** | dvig → CHF ↑ (≈¾ ni vračunano) | hold + intervencijska grožnja → CHF ↓ | |
| **US CPI 10. 12.** | core ≥0,4 m/m → dvig jan. 2027 vračunan → USD ↑ | core ≤0,2 → USD ↓, zlato ↑ | konsenz ❓ (še ni objavljen) |

## 9. Intraday (NALOGA D) – pred torkom 1. 12.
- **Sentiment zdaj (I):** delnice v ZDA rahlo gor (S&P +0,65 %, NDX +1,3 % ob 20:44 CET), VIX 22,2 ↓, a **USD se krepi na široko** (EURUSD −0,75 %, USDCHF +0,83 %) → **»risk-on v delnicah, USD-on v FX«**. Vzrok USD moči danes: nemški CPI pod kons. (EUR), Chicago PMI 57,4 nad kons. (USD), konec meseca (pozicioniranje/rebalans – P; popravek ≠ obrat [VF-189]).
- **Azijska seja tor 1. 12.:** JP brezposelnost 00:30, RatingDog PMI 02:45; USDJPY 159,5 tik pod 160 (intervencijska cona) → azijska seja je za JPY tveganje sunka (P: MoF je v 2026 posegala ≈160). AUD čaka Bullock (09:15 CET – londonska seja).
- **Londonska seja:** PMI končni (nizek vpliv), **HICP flash 11:00** = glavni dogodek dneva za EUR. Ker je EUR na 52-t dnu in COT kratko EUR (17. 11.), je reakcija na boljši core verjetno večja od reakcije na slabši (asimetrija, I).
- **NY seja:** ISM + JOLTS 16:00; Bowman 16:00 (preveri blackout). USD reakcijo potrdi 2Y (prenosni red VF-224).
- **Neujemanja (kratkoročno ↔ srednjeročno):**
  - `⚠️ NEUJEMANJE` (kandidat) **EUR**: kratkoročno zelo šibek in raztegnjeno kratek (COT indeks 1), srednjeročno ECB dviguje (17. 12.) in bančni outlooki vidijo obrat 2027 → bias EUR naj določi fundamental-analyst; sentiment = šibek.
  - `⚠️ NEUJEMANJE` (kandidat) **JPY**: BoJ dvig dec. ≈85 % vračunan (fundament za JPY ↑), a JPY ne reagira (159,5); spremembo bo prinesla šele odločitev 18. 12. ali MoF.
  - **AUD**: RBA najvišja obrestna mera v G8 (4,85 %), a AUD najšibkejši → globalni risk/surovine prevladajo nad CB (mentor: AUD izjema ob jastrebji RBA – letos ne velja).

## 10. Sentiment po valutah (kratka tabela, raven »Sentiment«, ne bias)
| Valuta | Sentiment (30. 11. zvečer) | Gonilnik | Opomba |
|---|---|---|---|
| USD | **BULLISH** | Fed dvig + 2Y ↑, zatočišče v E/F | gneča zmerna (DXY COT 76) |
| EUR | **BEARISH** | DE CPI pod kons., EA 2Y ↓, FR/ES politika, energija | COT ekstrem kratko → asimetrija |
| GBP | NEVTRALNO–BEARISH | proti USD ↓, proti EUR ↑ | BoE dvig vračunan ≈¾ |
| JPY | BEARISH | obrestna razlika, energija; ni zatočišče | MoF ≈160 = repno tveganje proti trendu |
| CHF | NEVTRALNO | proti EUR močan, proti USD šibek | SNB 10. 12. |
| CAD | NEVTRALNO | BDP nad kons.; nafta ↓ ne škodi | BoC/LFS |
| AUD | **BEARISH** | risk/baker, USD; COT AM rekordno kratko | RBA ne pomaga |
| NZD | BEARISH | risk, USD | RBNZ 9. 12. |
| XAUUSD | NEVTRALNO–BEARISH | realni donosi 2,7 %, likvidacija; odboj +4 % t/t | korelacija s S&P +0,57 |

## 11. Napovedi za dnevnik (NALOGA E)
| ID | Napoved (0/1) | Horizont / preverba | Razlog | Zaupanje | Falsifikator |
|---|---|---|---|---|---|
| SA-01 | VIX (Cboe/FRED `VIXCLS`) zapre **pod 25,0** v petek 4. 12. | 4. 12., preveri 7. 12. | faza stabilizacije, VIX<VIX3M, OFR FSI nizek | SREDNJA | VIX ≥25 ob zapiranju 4. 12. |
| SA-02 | EURUSD ECB referenčni tečaj 4. 12. **pod 1,1000** | 4. 12. 14:15 CET | Fed > ECB pred sejama, EUR na 52-t dnu, kons. bank 1,08–1,10 | SREDNJA | ref. ≥1,1000 |
| SA-03 | USDJPY **ne zapre** nobenega dne do vključno 11. 12. **nad 161,00** (Yahoo/ TV dnevni) | 1.–11. 12., preveri 12. 12. | MoF intervencijska cona ≈160 | SREDNJA | dnevni zapiri >161,00 |
| SA-04 | WTI (front, Yahoo `CL=F`) zapre 11. 12. **pod 90,0 USD** | 11. 12. | razkroj vojne premije, presežek ponudbe, OPEC+ brez rezov (P) | SREDNJA | zapiranje ≥90 (npr. eskalacija Hormuz) |
| SA-05 | Zlato (GC fut.) zapre 11. 12. **pod 3.900 USD** | 11. 12. | realni donosi 2,7 % + Fed dvig; zlato kot tvegano premoženje | SREDNJA | ≥3.900 |
| SA-06 | Po FOMC 9. 12.: EURUSD med 19:55 in 22:00 CET **v razponu ±0,5 %** (dvig 25 bp vračunan) | 9. 12. | »dogodek ≠ pričakovanje« [VF-143] | NIZKA | premik >0,5 % (dot plot presenečenje) |
| SA-07 | AUDJPY zapre 4. 12. **nad 104,00** (brez ponovnega razpada carry) | 4. 12. | stabilizacija delnic; JPY ni zatočišče v tem režimu | SREDNJA | zapiranje ≤104,00 |
| SA-08 | S&P 500 zapre 11. 12. **nad 7.000** | 11. 12. | okrevanje po E, kredit miren | SREDNJA | zapiranje ≤7.000 |
| SA-09 | DXY (ICE, Yahoo `DX-Y.NYB`) zapre 4. 12. **nad 103,50** | 4. 12. | 2Y ↑ pred Fedom; NFP le preverba | SREDNJA | ≤103,50 (šibek NFP/golobje) |
| SA-10 | 20-dnevna korelacija S&P–Δ10Y donos ostane **pozitivna** (obveznice ščitijo) na dan 11. 12. | 11. 12. (isti izračun) | rastni strah prevladuje nad inflacijskim, nafta ↓ | NIZKA | korelacija ≤0 (preklop v inflacijski režim) |

## 12. Omejitve
- **TradingView kvota izčrpana** → cene iz Yahoo Finance (agregator, raven 3; ni uradni borzni vir); indeksi Azije in Evrope = zapiri 30. 11.; Brent dnevna sprememba popačena z menjavo pogodbe.
- **COT 24. 11. še ni objavljen** (21:30 CET) – uporabljeni podatki 17. 11. (pred vrhom VIX 20. 11.).
- Novice 23.–30. 11. (vzrok VIX vrha 20. 11., izid OPEC+ 29. 11., španske volitve, Lagarde 30. 11., stanje Iran) **niso najdene** v dostopnih virih → ❓; spletno iskanje vrača večinoma vire do sredine novembra.
- Konsenz za 7.–12. 12. (US CPI, prodaja na drobno, odločitve CB) v FXS še prazen → ❓; vračunanost CB = PRIBLIŽEK iz S8-T2 (večinoma sekundarno).
- Bančni outlooki: le Goldman z datumom (15. 11., povzetek); ostali brez datuma ali nasprotujoči.
- Korelacije (20/60 d) so hrupne; tip šoka je ex ante ocena.
- Ura SNB 09:30 ni uradno preverjena; Bowman 1. 12. – skladnost z blackoutom ❓.

## Viri (s časom zajema)
- Lokalni zajem `data/zajem/2026-11-30/manifest.json` (19:42 UTC): FRED DGS2/DGS10/DFII10/T10YIE; US Treasury par curve CSV; NY Fed EFFR/SOFR API; ECB €STR, EXR, YC; BoE SONIA; MoF JGB; BoC Valet; BIS CBPOL.
- Yahoo Finance chart API `query1.finance.yahoo.com/v8/finance/chart/<sym>` (zajem 30. 11. 20:45 CET).
- FRED: IORB, VIXCLS, DCOILWTICO, DCOILBRENTEU, BAMLH0A0HYM2, T5YIFR (zajem ≈20:55 CET); OFR FSI CSV (podatek 26. 11.).
- CFTC Socrata `gpe5-46if` (preverjeno 20:52 CET: zadnji 17. 11.); `knowledge/topics/globalno/06-posnetek-2026-11-30.md`.
- FXStreet calendar API (zajem ≈21:00 CET); Forex Factory `ff_calendar_thisweek.json` (20:55 CET); MQL5 calendar (actual za 30. 11.).
- [AP prek AJC – Dow −1.100 (19. 11. 2026)](https://www.ajc.com/news/2026/11/wall-street-tumbles-to-its-longest-losing-streak-since-2024-as-the-dow-drops-1100-points/) · [AP – S&P −4,4 % (5. 11.)](https://www.ajc.com/news/2026/11/a-brutal-sell-off-for-ai-stocks-sends-wall-street-reeling-and-the-sp-500-tumbles-44/) · [Al Jazeera – AI rout (6. 11.)](https://aljazeera.com/economy/2026/11/6/tech-stock-rout-driven-by-us-ai-fears-continues-in-asian-trading) · [TE – Nikkei najslabši teden od 2020](https://tradingeconomics.com/japan/stock-market/news/598963)
- [OPEC – 1. 11. 2026](https://www.opec.org/pr-detail/2033620-1-november-2026.html) · [Nation Thailand/Reuters – nafta teden do 13. 11.](https://www.nationthailand.com/news/world/40073488) · [oilprice – Brent −7 % na upanje za mir](https://oilprice.com/Energy/Energy-General/The-Iran-War-Isnt-Over-but-Oil-Traders-are-Already-Pricing-In-Peace.html) · [CTV – Hormuz (28. 8.)](https://www.ctvnews.ca/world/mideast-conflict/article/iran-war-mediators-focus-on-reopening-strait-of-hormuz)
- [Mitrade – 100 % za dvig Feda (16. 11.)](https://www.mitrade.com/insights/news/live-news/article-8-2256575-20261116) · [Newsquawk – 10 % za +50 bp](https://www.newsquawk.com/headlines/market-update-money-markets-now-assign-a-10-probability-of-a-50bps-fed-hike-in-december-following-hot-us-cpi-and-commentary-from-fed-governor-waller-this-morning)
- [itiger – Goldman 2027 FX Outlook (15. 11. 2026)](https://www.itiger.com/news/1157433597) · [ABN AMRO – FX Outlook 2027](https://www.abnamro.com/research/en/our-research/fx-outlook-2027-a-weak-euro-in-2027) · [Nordea prek FXStreet (16. 10.)](https://www.fxstreet.com/news/euro-dollar-drivers-stay-dominant-on-price-movement-nordea-202610161145)
- [El Español – volitve 29. 11.](https://www.elespanol.com/elecciones/generales/)
