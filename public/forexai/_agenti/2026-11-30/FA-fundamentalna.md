# FA – fundamentalna analiza 8 valut + XAUUSD · SENČNI NAČIN

Pripravil: fundamental-analyst · **2026-11-30, 20:45–21:40 CET** · faza 1 (vzporedno s sentiment-analyst)
Metoda: `knowledge/topics/PREDVIDEVANJE-BIASA-v2.md` §9 TEDENSKO; hierarhija virov `viri/HIERARHIJA-VIROV.md`. To ni strategija in ni priporočilo; brez vstopov, SL, TP. Zaupanje največ SREDNJA.
Oznake: **DEJSTVO** (vir · datum podatka · čas zajema) · **INTERPRETACIJA [I]** · **PREDPOSTAVKA [P]** · **GOVORICA [G]** · [U] uradni vir · [H] hipoteza · [T] naša praksa · IZMERJENO / PRIBLIŽEK / ❓.
Bias je določen **»iz nič«**; `watchlist/BIAS.md` je bil prazen (prvi bias) → primerjave s prejšnjim ni.

---

## 0. Zajem in kakovost podatkov

**Avtomatski zajem** `data/zajem/2026-11-30/manifest.json`, 19:42 UTC (20:42 CET), 15/15 status 200. Datum zadnjega opazovanja po serijah:

| Serija | Vir (hierarhija) | Zadnje opazovanje | Vrednost |
|---|---|---|---|
| US 2Y / 10Y par | US Treasury CSV (1) | **27. 11.** (FRED DGS2/DGS10 le do 25. 11.) | 2Y 4,69 % · 10Y 4,94 % · 30Y 5,33 % |
| US 10Y realni (DFII10) | FRED (2) | **25. 11.** | 2,73 % |
| US 10Y breakeven (T10YIE) | FRED (2) | **27. 11.** | 2,15 % |
| EFFR / SOFR | NY Fed API (1) | 27. 11. | 3,88 % / 3,98 % |
| €STR | ECB API (1) | 27. 11. | 2,443 % |
| EA AAA 2Y / 1Y / 10Y | ECB YC (2) | 27. 11. | 3,016 / 2,954 / 3,305 % |
| SONIA | BoE IADB (1) | 26. 11. | 3,9857 % |
| JGB 2Y / 10Y | MoF CSV (1) | 27. 11. | 1,761 % / 2,423 % |
| SARON | SNB `zimoma` (1) | **okt. 2026 (mesečno)** – zamik | −0,057 % |
| BoC mera / CA 2Y / USDCAD | BoC Valet (1) | 27. 11. | 2,50 % / 3,27 % / 1,4247 |
| Politične mere | BIS WS_CBPOL (2) | 19.–24. 11. | US 3,875 (sredina) · XM 2,50 · GB 4,00 · JP 1,25 · CH 0 · CA 2,50 · AU 4,85 · NZ 2,75 |
| FX referenčni | ECB EXR (1) | **30. 11.** (14:15 CET) | EURUSD 1,0894 |

**Dodatni zajem v tem zagonu (zunaj avtomatike):**
- **Atlanta Fed MPT** (`mpt_histdata.xlsx`, prenos 30. 11. ≈20:50 CET) – **novo opazovanje 27. 11.** (prej zadnje 25. 11.). IZMERJENO (opcije na SOFR futures), okna po 3 mesece.
- **BoE OIS** krivulja (`latest-yield-curve-data.zip`, objava 30. 11. ≈10:10) – zadnji dan **27. 11.** IZMERJENO.
- **ECB EXR** zgodovina 28. 10.–30. 11. za vseh 7 valut proti EUR → križni tečaji proti USD (izračun [T]).

**Ni dostopno / omejitve:**
- **TradingView: kvota izčrpana** (TOOL_QUOTA_EXCEEDED, 20:5x CET) → ni AU/NZ/UK/CH/DE 2Y, ni XAUUSD, ni VIX, ni DXY, ni ZQ/SR3 iz TV. ❓ PODATEK NI DOSTOPEN za: **ceno XAUUSD danes**, AU 2Y, NZ 2Y, CH 2Y, VIX, OFR FSI.
- **RBNZ: aktualna vračunanost za 9. 12. ❓** (zadnji znani posnetki 26.–28. 10.: 75–80 %; nedatirana omemba ANZ »≈50 %« = ❓ datum).
- **ASX RBA tracker ❓** (le sekundarno FXStreet 19. 11.).
- **SNB/BoJ OIS ❓** (le TE/ankete – PRIBLIŽEK).
- Nemški CPI flash nov. (30. 11. 14:00) in Uedin govor v Nagoji (30. 11.) – **❓ rezultat/vsebina nista bila najdena** v spletnem iskanju.
- US PCE okt. (BEA, po koledarju 25. 11.) – **❓ rezultat ni preverjen** (iskanje je vrnilo nasprotujoče si sekundarne vire).

Sekundarni viri z datumom (hierarhija 3–4), uporabljeni z oznako: FxPro prek investing.com (30. 11. 10:35, cene 09:00 GMT), Admiral Markets »Week Ahead 30. 11.–4. 12.«, mpamag (Waller, FedWatch), investinglive (29. 10.), FXStreet (13. 11., 19. 11.), fxempire (≈17. 11.), Westpac IQ (9. 11.), euronext/Reuters (OPEC+).

---

## 1. Skupni okvir (režim) – kaj trg in CB ZDAJ gledata

**DEJSTVA:**
- **Fed dviguje**: 16. 9. +25 na 3,75–4,00 % (prvi dvig od 2023), 28. 10. hold 10–2 (dva za +25) [U, Fed profil]. Core CPI okt. +0,3 % m/m tretji mesec zapored (konsenz 0,2) [BLS 10. 11. prek profila]. Waller: +25 ne glede na vse, +50 »should be considered«; Logan: še vsaj dva dviga [mpamag, nov. 2026].
- **Atlanta MPT (IZMERJENO, opazovanje 27. 11.):** povprečni SOFR okno od 16. 12.: **4,270 %** (verjetnost nad sedanjim razponom 97,6 %); okno od 16. 6. 2027: **4,645 %**; od 15. 12. 2027: 4,570 %. Sedanji SOFR 3,98 % (27. 11.; učinek konca meseca), EFFR 3,88 %.
  - Δ poti (sredina okna jun. 2027): 30. 10. 4,450 → 13. 11. **4,769 (vrh)** → 20. 11. 4,505 → 27. 11. **4,645**. → 4 tedne **+19,5 bp**, teden **+14 bp**, od vrha −12 bp.
- **US krivulja (Treasury par):** 2Y 4,56 (30. 10.) → 4,88 (13. 11.) → 4,63 (20. 11.) → **4,69 (27. 11.)**; 10Y 4,94; 10Y−2Y +25 bp. Realni 10Y 2,60 (5. 11.) → **2,92 (16. 11., Treasury prek fxempire)** → 2,73 (25. 11., FRED). Breakeven 10Y **2,38 (28. 10.) → 2,15 (27. 11.)** – padajoč.
- **Energija:** Brent ≈118 USD (začetek nov., vrh od aprila, vojna z Iranom/Hormuz [euronext/Reuters]) → »18 % padec v tednu« [Westpac IQ 9. 11.] → **93,83 USD (26. 11.)** [Admiral Markets]. OPEC+ ministrski sestanek 29. 11. o osnovah 2027 – **izid ❓**.
- **Delnice/risk:** S&P 500 7.347,55 (+0,69 %, 30. 11.) [FxPro prek investing.com]; Nikkei −7 % v nov. (18. 11.) [profil BoJ]; skrbi glede AI/tehnologije [Westpac, FXStreet]. DXY 104,35 (+0,36 %, 30. 11.), **5 tednov zapored višje (+2,75 %)** [FxPro]. VIX ❓.

**INTERPRETACIJA [I] – režim:**
1. Dominantni gonilnik je **relativna pot Feda**: edina velika CB, ki ima v ceni **več dvigov** (≈dec. + ≈2 do sredine 2027) IN potrjujoč core (3× 0,3 %). Vzrok rasti US donosov je **monetaren** (kratki konec in realne mere gor, breakeven dol) → klasični »Fed izpolni« vzorec: **USD ↑, zlato ↓** [MEMORY: oblika krivulje].
2. **Energijski šok popušča** (Brent −20 % od vrha). To je ključna asimetrija za CB, ki so dvigovale zaradi **headline/energije** (ECB: HICP 4,0 %, energija +20,8 %; SNB: CPI 1,5 % ob core 0,5 %; RBA: elektrika/gorivo; BoE: projekcija CPI ≈5 % v 2. č. 2027). Fed je manj izpostavljen, ker gleda core, ki je vroč. → [H] relativna pot se še naprej nagiba v korist USD, **dokler** US core ne popusti.
3. Risk režim: **mešan** – US delnice rastejo (tokovi v USD), Azija/AUD pod pritiskom (AI, surovine, Nikkei). To ni klasični risk-off (US donosi niso padali iz varnosti). Tip šoka ❓ (VIX manjka).

**Premiki valut proti USD (ECB referenčni, izračun [T], 28. 10. → 30. 11. · 23. 11. → 30. 11.):**

| Valuta | 4 tedni | teden | Raven 30. 11. |
|---|---|---|---|
| EUR | −2,15 % | −0,41 % | EURUSD 1,0894 |
| GBP | −1,80 % | −0,19 % | GBPUSD 1,3048 |
| JPY | −1,05 % | −0,35 % | USDJPY 159,64 |
| CHF | −1,14 % | −0,05 % | USDCHF 0,8402 |
| CAD | −1,62 % | **+0,59 %** | USDCAD 1,4278 |
| AUD | **−6,00 %** | −0,09 % | AUDUSD 0,6611 |
| NZD | −3,30 % | −0,37 % | NZDUSD 0,5428 |

Opomba: USDJPY pri ≈160 je **»meja MoF«** (Katayama 13. 11.: »one-sided moves«, koordinacija z US Treasury; Mimura, Takaichi) [FXStreet/investinglive 12.–13. 11.]; zato JPY padec ni le odraz razlike mer.

---

## 2. Po valutah

Format biasa (v2 §1): **DANES · SMER PREMIKA · POGOJ (velja do)**. Lestvica CLAUDE.md §3. Bias valute = proti košarici G10 (relativna pot), ne samo proti USD.

### 2.1 USD
**Slika (DEJSTVO):** Fed 3,75–4,00 % (dvig 16. 9., hold 28. 10. 10–2); core CPI okt. +0,3 % m/m (3. mesec), PCE sep. 3,7 % y/y, core PCE 3,1 % [mpamag/Fed profil]; NFP okt. +165k, brezposelnost 4,1 %, AHE +0,4 % m/m [Admiral]; konsenz NFP nov. +82k–95k, 4,1–4,2 % [Admiral, RoboForex, Bloomberg prek FxPro]. SEP sep.: FF 2026 4,1 · 2027 4,1 (= **brez dvigov po dec.**) [U, Fed 16. 9.]. Pogoj Feda (Waller): core ≥0,3 % → razmislek o +50.
**Vračunano:** seja **9. 12. 20:00 CET (SEP)**: +25 pretežno do v celoti (MPT okno od 16. 12. 4,27 % → IZMERJENO za okno; za sejo PRIBLIŽEK; FedWatch 89 % +25 / 11 % +50 po CPI 10.–12. 11. [mpamag, sekundarno]; »95 % 18. 11.« [Admiral, sekundarno]). 6–12 m: **≈+65–75 bp do jun.–sep. 2027** (MPT 4,645 % proti SOFR ≈3,95 %; IZMERJENO, z bazo SOFR−EFFR ≈+7 bp → ≈ dec. + 2 dviga). Uradna pot (dot 2027 = 4,1) je **pod trgom**.
**Bias:**
| Raven | DANES | SMER PREMIKA | POGOJ (velja do) | Stanje |
|---|---|---|---|---|
| Dolgoročni | NEJASNO | – | fiskalna premija (30Y 5,33 %), politični pritisk na Fed, »sell America« jan. 2026 [MEMORY] proti višjim realnim meram; teza ločeno | – |
| Srednjeročni | **BULLISH** | ohranja se, verjetno | dot 2027 ≥4,375 % 9. 12. in MPT jun. 2027 ≥4,55 % do 11. 12. (velja do 9. 12. 20:00) | nadaljevanje |
| Tedenski | **BULLISH** | približno enako ohrani / proti NEVTRALNO | NFP 4. 12.: <50k in US 2Y −10 bp ali več na dan → NEVTRALNO; ISM/JOLTS 1. 12. (velja do 4. 12. 22:00) | nadaljevanje, prvi znaki slabljenja v ravni (2Y −19 bp od vrha 13. 11.) |
| Dnevni | BULLISH | – | EURUSD pod 1,0894 ob HICP 1. 12. brez dviga US 2Y = tok, ne monetarno (preveri) (velja do 1. 12. 22:00) | – |
**Razlogi (veriga):** vroč core (3×0,3) → Fed dviguje in trg ima več kot dot → kratki konec ↑ + realne ↑, breakeven ↓ (monetarno, ne premija) → razmik US−EA 2Y (AAA) 150 bp (28. 10.) → **167 bp** (27. 11.), US−JP 2Y 271 → 293 bp, US−CA 2Y ≈126 → 142 bp → USD ↑ proti vsem G10 v 4 tednih.
**PROTI (≥2):** (1) **vrh vračunanosti** – +25 je v ceni, pot do 2027 je ≈2 dviga nad dotom; dot brez dviga 2027 ali šibek NFP = asimetrično dovish [S11]; (2) trg dela se ohlaja (konsenz NFP 82–95k proti 165k, brezposelnost morda 4,2 %); (3) 2Y in MPT pot sta **pod vrhom 13. 11.** (−19 bp / −12 bp) – raven jastrebja, smer v 2 tednih mešana (V1); (4) USD rast delno zaradi tokov v US delnice (FxPro) – tok, ne pot [MEMORY MA-026].
**Katalizatorji (4 tedni):** ISM/JOLTS 1. 12. 16:00 · NFP 4. 12. 14:30 · **FOMC+SEP 9. 12. 20:00** · CPI nov. 10. 12. 14:30 · PCE nov. ❓ datum · NFP dec. 8. 1. 2027 · FOMC 27. 1. 2027.
**Falsifikator:** MPT okno jun. 2027 < 4,50 % ob zaprtju 11. 12. **ali** dot 2027 ≤4,125 % in US 2Y ≤4,50 % do 10. 12.; **ali** core CPI nov. ≤0,1 % m/m (10. 12.).
**Zaupanje: SREDNJA** – smer potrjena z IZMERJENO potjo in core; ključni dogodki (NFP, SEP) so asimetrični proti.

### 2.2 EUR
**Slika (DEJSTVO):** DFR 2,50 % (hold 29. 10.; dvig 10. 9.) [U, ECB]; HICP okt. **4,0 %** (prvič od 2023), core 2,5 % (FxPro: core 2,6 % = 6-mesečni vrh – razhajanje med viri ❓), storitve 3,3 %, energija +20,8 % [Eurostat flash 4. 11. prek EBM]; DE CPI okt. 2,8 % (sep. 3,3), core 2,1 % [U, Destatis 11. 11.]. **Francija v tehnični recesiji** (BDP Q3 −0,2 %, Q2 rev. ≈−0,02 %) [INSEE prek FxPro 30. 11.]; FR−DE 10Y ≈155 bp (29. 10., najširše od 2011) [profil ECB]. Španija: volitve, skrajna desnica v koaliciji [FxPro, GOVORICA-ish komentar]. Lagarde odide 7. 2. 2027.
**Vračunano:** seja **17. 12. 14:15 CET (projekcije)**: dvig PRIBLIŽEK ≈75–95 % (zastareli viri 29. 10.–15. 11.); »derivati: **58 bp** zaostritve do konca 2027, teden prej 60 bp« [Bloomberg prek FxPro 30. 11. – sekundarno, PRIBLIŽEK]. EA AAA 2Y 3,06 (28. 10.) → 3,11 (16. 11.) → **3,02 (27. 11.)**; 1Y 2,95 (≈+51 bp nad DFR).
**Bias:**
| Raven | DANES | SMER PREMIKA | POGOJ (velja do) | Stanje |
|---|---|---|---|---|
| Dolgoročni | NEJASNO | – | menjava vodstva ECB 2027, fragmentacija proti trajnejši inflaciji | – |
| Srednjeročni | **BEARISH** | verjetno ohrani | ECB 17. 12. + projekcija HICP 2028 <2,0 % = signal konca (velja do 17. 12. 15:30) | nadaljevanje (pot ECB se ne dviga, Fed se) |
| Tedenski | **BEARISH** | ohrani | HICP flash 1. 12.: headline ≥4,1 % in core ≥2,8 % + AAA 2Y +8 bp → NEVTRALNO (velja do 4. 12. 22:00) | nadaljevanje |
| Dnevni | BEARISH | – | HICP 1. 12. 11:00 (konsenz 3,8–3,9 %) | – |
**Razlogi:** ECB dviguje zaradi **energijsko gnanega headline**, ki z Brentom −20 % od vrha izgublja osnovo → trg zmanjšuje pot (60 → 58 bp; AAA 2Y −9 bp od 16. 11.) medtem ko se Fedova pot v tednu dvigne (+14 bp) → razlika poti se širi v škodo EUR. Dodatno: fiskalni/rastni stres (FR recesija) – isti dvig donosov iz fiskalnega vzroka **ni** EUR-pozitiven [MEMORY MA-175].
**PROTI:** (1) core HICP na 6-mesečnem vrhu (2,6 %) – ECB lahko ostane jastrebja kljub nafti (Nagel »very likely necessary«); (2) EURUSD na 7-mesečnem dnu (ref 1,0894; nižje od apr. 2025 pod 1,0880 [FxPro]) – veliko je že v ceni, pozicioniranje ❓ (COT od sentiment-analyst); (3) nenaden zastoj US core ali šibek NFP obrne relativno pot brez EUR novice.
**Katalizatorji:** HICP flash 1. 12. 11:00 · ECB govorci (pred blackoutom ≈10. 12.) · **ECB 17. 12. 14:15** · accounts okt. seje ❓ datum · HICP flash dec. ≈7. 1. 2027 ❓.
**Falsifikator:** AAA 2Y ≥3,15 % ob zaprtju 4. 12. **in** EURUSD ref ≥1,10 → tedenski bias na NEVTRALNO; ECB 17. 12. projekcija HICP 2028 ≥2,2 % + vodenje k nadaljnjim dvigom.
**Zaupanje: SREDNJA.**

### 2.3 GBP
**Slika (DEJSTVO):** Bank Rate **4,00 %** (+25 5. 11., 8–1, Mann za +50) [U, BoE]; projekcija CPI ≈4½ % 1. č. 2027, ≈5 % 2. č. 2027; CPI okt. **3,6 %** (pod projekcijo BoE), core 2,8 %, storitve 3,7 % [U, ONS 18. 11.]; proračun 28. 10. −¼ o. t. CPI, fiskalna zavora rasti.
**Vračunano (IZMERJENO, BoE OIS 27. 11.):** 1-mesečna terminska **4,18 %** proti SONIA 3,99 → ≈**+19 bp ≈ ¾ koraka za 17. 12.**; 12-mesečna **4,86 %** (≈+87 bp ≈ 3½ dviga). Δ: 12 m 4,73 (2. 11.) → 4,96 (12. 11., vrh) → 4,86 (27. 11.) = 4 tedne +13 bp, od vrha −10 bp; teden (20.→27. 11.) +3,5 bp; 1 m +8 bp v tednu. MaPS (feb. 2027) 4,25 % < krivulja [profil BoE].
**Bias:**
| Raven | DANES | SMER PREMIKA | POGOJ | Stanje |
|---|---|---|---|---|
| Dolgoročni | NEJASNO | – | fiskalna zavora + stagflacijsko tveganje | – |
| Srednjeročni | **NEVTRALNO** | malo verjetno proti BEARISH | CPI nov. 16. 12. ≤3,4 % in OIS 12 m ≤4,70 % do 17. 12. | – |
| Tedenski | **NEVTRALNO** | – | trg dela UK (❓ datum, sredi dec.) | – |
| Dnevni | NEVTRALNO | – | – | – |
**Razlogi:** BoE ima v ceni najbolj jastrebjo pot za Fedom (≈+87 bp/12 m), a CPI je **pod** njeno projekcijo in nafta pada → asimetrija dovish (veliko vračunanega, CB pod trgom – MaPS). Proti Fedu pa je relativna pot v 4 tednih ≈enaka (+13 bp proti +19,5 bp) → GBP je slabel manj kot EUR (−1,8 %); EURGBP ≈0,835 brez trenda.
**PROTI NEVTRALNO:** (1) za BEARISH: CPI pod projekcijo, fiskalna zavora, padec nafte → OIS lahko izgubi 30–50 bp; (2) za BULLISH: storitve 3,7 %, glas za +50 (Mann), OIS 1 m v tednu +8 bp (BoE dvig bolj vračunan).
**Katalizatorji:** trg dela ❓ · **CPI 16. 12. 08:00** · **BoE 17. 12. 13:00** (glasovanje!) · MPR 4. 2. 2027.
**Falsifikator NEVTRALNO:** OIS 12 m ≥5,00 % ali ≤4,65 % ob zaprtju 11. 12. → premik biasa v to smer.
**Zaupanje: SREDNJA** (IZMERJENA pot; smer nejasna).

### 2.4 JPY
**Slika (DEJSTVO):** BoJ **1,25 %** (hold 30. 10. 8–1, Takata za dvig; dvig 18. 9. 7–2) [BIS; TE/Newsquawk]; Ueda 18.–19. 11.: »continue to raise rates«, pogoji še akomodativni [FXStreet 18.–19. 11.]; outlook core CPI FY2026 2,5 % [TE 30. 10., sekundarno]. JGB 2Y **1,880 (2. 11.) → 1,761 (27. 11.)** (−12 bp), 10Y 2,817 → 2,423 (−39 bp) [U, MoF]. USDJPY ≈160: Katayama (13. 11.) koordinacija z UST; intervencije jul.–avg. 2026 ¥15.399 mrd; 29. 10.–26. 11. ¥0 [U, MoF].
**Vračunano:** **18. 12.** dvig na 1,50 %: PRIBLIŽEK ≈85 % (TE nedatirano); anketa Reuters 86 % = konsenz, ne vračunanost. OIS ❓. 6–12 m: anketa ≈60 % za 1,75 % do mar. 2027.
**Bias:**
| Raven | DANES | SMER PREMIKA | POGOJ | Stanje |
|---|---|---|---|---|
| Dolgoročni | BEARISH | – | realna mera globoko negativna (≈1,25 % proti CPI ≈2,5–3 %) | – |
| Srednjeročni | **BEARISH** | malo verjetno proti NEVTRALNO | BoJ 18. 12. dvig soglasno + jasna pot do 1,75 % in US 2Y −20 bp | – |
| Tedenski | **NEJASNO** | – | obramba MoF pri 160 (asimetrija), JGB 2Y pada (dovish signal ali varnost?) | – |
| Dnevni | NEJASNO | – | – | – |
**Razlogi:** razlika poti je proti JPY (US−JP 2Y +22 bp v nov.; JGB 2Y −12 bp kljub pričakovanemu dvigu = [I] trg dvomi o hitrosti BoJ po dec. ali beg v varnost ob Nikkei −7 %). JPY je slabel le −1 % → **branjena valuta**: MoF + UST koordinacija ustvarja asimetričen repni risk (intervencija = ≈−3–5 % USDJPY v urah, RAZVOJ 2022/2024/2026).
**PROTI BEARISH:** (1) intervencijska meja 160 in koordinacija z UST; (2) BoJ dvig 18. 12. in morebiten risk-off (AI/Nikkei) → JPY kot zatočišče; (3) nafta −20 % izboljša japonske menjalne pogoje.
**Katalizatorji:** Tankan ❓ datum (običajno ≈15. 12.) · Tokyo CPI dec. ❓ · **FOMC 9. 12.** · **BoJ 18. 12. ≈04:00–05:00 CET** · zapisnik 23. 12. · MoF mesečni podatki o intervencijah ≈30. 12.
**Falsifikator:** JGB 2Y ≥1,90 % ob zaprtju 18. 12. + USDJPY < 155 (ECB križni) → srednjeročni na NEVTRALNO.
**Zaupanje: NIZKA–SREDNJA** (pot BoJ PRIBLIŽEK; intervencijsko tveganje).

### 2.5 CHF
**Slika (DEJSTVO):** SNB **0 %** (hold 24. 9.), pogojna napoved 2026 0,7 · 2027 0,8 · 2028 0,8 % [U, SNB 24. 9.]; CPI okt. **1,5 %** (pričak. 1,3 %), core 0,5 %, nafta +40 % y/y [BFS prek swissinfo 3. 11.]; SARON okt. −0,057 % [U, SNB, mesečno]; posegi Q2 1,437 mrd CHF [U]. EURCHF ref 0,9247 (28. 10.) → 0,9153 (30. 11.); USDCHF 0,8402.
**Vračunano:** **10. 12. 09:30 CET**: ≈26 % za +25 (TE, PRIBLIŽEK, čas vira ❓); 12 m ≈0,56 % do sep. 2027 (≈2 dviga) [TE]. Ekonomisti: hold do konca 2027 (Bloomberg Economics), ne pred 2028 (Goldman) [sekundarno].
**Bias:**
| Raven | DANES | SMER PREMIKA | POGOJ | Stanje |
|---|---|---|---|---|
| Dolgoročni | NEVTRALNO | – | zatočišče, a SNB brani pred krepitvijo | – |
| Srednjeročni | **NEVTRALNO** | verjetno proti BEARISH | SNB 10. 12. napoved 2028 <1,5 % (bazni S8-T2) + izbris tržnih dvigov | – |
| Tedenski | **NEVTRALNO** | – | CPI nov. (BFS, ❓ datum – zač. dec.) | – |
| Dnevni | NEVTRALNO | – | – | – |
**Razlogi:** trg vračunava dvige na podlagi **headline (nafta)**, SNB gleda core 0,5 % → razkorak trg proti CB z **dovish asimetrijo** (padec nafte to še okrepi). Toda CHF je zatočišče in v okolju AI/Nikkei stresa ter evropske fragmentacije dobiva tokove (EURCHF −1 %).
**PROTI (BEARISH smeri):** (1) zatočišče ob risk-offu; (2) SNB lahko preseneti z dvigom (S8-T2 C 23 %), ker je CPI nad lastno Q4 napovedjo 1,2 %.
**Katalizatorji:** CPI nov. ❓ · **SNB 10. 12.** · posegi Q3 ≈konec dec. · povzetek razprave ≈7. 1. 2027 ❓.
**Falsifikator:** SNB dvig ali napoved 2028 ≥1,5 % → BULLISH srednjeročno.
**Zaupanje: NIZKA** (vračunanost samo TE, CH 2Y ❓).

### 2.6 CAD
**Slika (DEJSTVO):** BoC **2,50 %** (+25 28. 10.) [U, BoC; Valet]; CPI okt. 3,1 % (pričak. 3,2), **trim 1,8 %, median 2,0 %** [StatCan 17. 11. prek Newsquawk]; LFS okt. −4,7k, brezposelnost **6,7 %** (s 6,5) [sekundarno]; BDP Q3 flash ≈1,3 % ann. proti BoC MPR 2,0 % [StatCan flash prek Desjardins, sekundarno]; avg. BDP 0,0 % m/m [Dow Jones/Morningstar 30. 10.]. **Uradni BDP Q3 – datum/izid ❓.** CA 2Y 3,41 (28. 10.) → 3,12 (6. 11.) → **3,27 (27. 11.)** [U, Valet]. Nafta −20 % od vrha.
**Vračunano:** **9. 12. 15:45 CET**: ≈30–40 % za +25 (PRIBLIŽEK, ≈3 tedne staro); CA 2Y +77 bp nad mero (vsebuje premijo; PRIBLIŽEK). MPS anketa: 2,75 % mar. 2027.
**Bias:**
| Raven | DANES | SMER PREMIKA | POGOJ | Stanje |
|---|---|---|---|---|
| Dolgoročni | NEJASNO | – | carine/ZDA, nafta | – |
| Srednjeročni | **BEARISH** | približno enako ohrani | BoC 9. 12. hold z umikom omembe dvigov → potrditev; hawkish dvig → NEVTRALNO | – |
| Tedenski | **NEVTRALNO** | – | CAD je v tednu najmočnejša G10 (+0,6 % proti USD) kljub slabi zgodbi [S5 – signal neodziva]; LFS 4. 12. | slabljenje bearish zgodbe? |
| Dnevni | NEVTRALNO | – | – | – |
**Razlogi:** core pod 2 %, rastoča brezposelnost, BDP pod BoC in padajoča nafta (menjalni pogoji + manj energijske inflacije) → BoC nima razloga za nadaljnje dvige; Fed jih ima → razmik US−CA 2Y +16 bp v 4 tednih.
**PROTI:** (1) CAD je v zadnjem tednu kljubovala (USDCAD 1,4369 23. 11. → 1,4247 27. 11. Valet) – možna vračunanost; (2) CPI headline 3,1 % in BoC vodenje »further if needed« [profil] – hawkish hold/dvig ni izključen (S8-T2 C 28 %).
**Katalizatorji:** BDP Q3 ❓ · **LFS 4. 12. 14:30** · **BoC 9. 12. 15:45** (isti dan kot FOMC!) · CPI nov. 14. 12. · BoC+MPR 27. 1. 2027.
**Falsifikator:** BoC dvig 9. 12. ali CA 2Y ≥3,45 % ob zaprtju 9. 12. → srednjeročni na NEVTRALNO.
**Zaupanje: NIZKA–SREDNJA** (vračunanost za sejo zastarela; neodziv CAD).

### 2.7 AUD
**Slika (DEJSTVO):** RBA **4,85 %** (+25 3. 11., **6–3**, umaknjen stavek o nadaljnjih dvigih) [U, RBA mr-26-30]; CPI okt. **4,9 %** (elektrika +25,2 % – konec subvencij), trimmed **3,8 %** [U, ABS 25. 11.]; brezposelnost okt. **4,9 %** (sep. 4,7), zaposlenost **−43,5k** (pričak. +25k), sep. rev. −36,4k; plače 3,5 % y/y [ABS prek FXStreet 19. 11.]. SMP nov.: trimmed dec. 2027 2,9 % [U]. AUDUSD 0,7033 (28. 10.) → **0,6611** (30. 11., ECB križni) = **−6,0 %**; dno 2026 0,6662 dne 19. 11. že preseženo.
**Vračunano:** **8. 12. 04:30 CET**: hold PRIBLIŽEK ≈98 % (TE); 6–12 m: »trg v celoti vračunava prvo **znižanje do avg. 2027**« [FXStreet 19. 11., sekundarno]; ASX ❓, AU 2Y ❓.
**Bias:**
| Raven | DANES | SMER PREMIKA | POGOJ | Stanje |
|---|---|---|---|---|
| Dolgoročni | NEVTRALNO | – | najvišja mera G10 (carry) proti koncu cikla | – |
| Srednjeročni | **BEARISH** | približno enako ohrani; možna slabitev | RBA 8. 12. brez glasov za dvig + BDP Q3 2. 12. pod pričakovanji → potrditev | nadaljevanje, **blizu vrha vračunanosti** |
| Tedenski | **BEARISH** | proti NEVTRALNO, če BDP/RBA jastrebja | BDP Q3 2. 12. 01:30 CET; Bullock 1. 12. | slabljenje (velik premik že narejen) |
| Dnevni | BEARISH | – | – | – |
**Razlogi:** RBA = konec cikla (dovish dvig, glasovanje, umik vodenja) + trg dela se lomi (−80k v 2 mesecih) + surovine (železova ruda ↓) + AI/tehnološki risk → AUD kot risk/surovinska valuta; Fed hkrati dviguje → AU−US razlika poti se je obrnila [RAZVOJ-RBA-4 vzorec].
**PROTI:** (1) **že −6 % v mesecu**, RSI ≈26 (19. 11.) – veliko vračunanega, »dobra novica brez odziva« še ni opažena; (2) CPI 4,9 %/trimmed 3,8 % sta nad potjo RBA – jastrebje presenečenje 8. 12. (≥3 glasovi za dvig, S8-T2 B 18 %) bi sprožilo kratko pokritje; (3) AUD je občutljiv na risk – US delnice rastejo.
**Katalizatorji:** Bullock 1. 12. (19:15 AEDT = 09:15 CET) · **BDP Q3 2. 12.** · **RBA 8. 12. 04:30** · zapisnik 22. 12. · CPI nov. 6. 1. 2027 · RBA+SMP 9. 2. 2027 ❓.
**Falsifikator:** RBA 8. 12. jastrebji hold (≥3 glasovi za dvig ali vrnjen stavek) **ali** AUDUSD ≥0,68 (ECB križni) do 9. 12. → tedenski NEVTRALNO.
**Zaupanje: SREDNJA za smer, NIZKA za nadaljevanje** (vračunanost sekundarna, premik že velik).

### 2.8 NZD
**Slika (DEJSTVO):** OCR **2,75 %** (hold 28. 10., **4–3**, trije za +25) [RBNZ prek ANZ]; CPI Q3 3,7 % (napoved Q4 4,4 %), core ≈3 %; pričakovanja 2Y 2,36 % [RBNZ Survey 17. 11. prek Econotimes]. Breman (okt.): »more hikes likely at coming meetings« [investinglive]. NZDUSD 0,5613 → **0,5428** (−3,3 %).
**Vračunano:** **9. 12. 02:00 CET (MPS)**: **❓ PODATEK NI DOSTOPEN** (zadnji 75–80 % 26.–28. 10.; ANZ »≈50 %« brez datuma = ❓). NZ 2Y ❓.
**Bias:**
| Raven | DANES | SMER PREMIKA | POGOJ | Stanje |
|---|---|---|---|---|
| Dolgoročni | NEVTRALNO | – | – | – |
| Srednjeročni | **NEJASNO** | – | MPS 9. 12.: pot OCR vrh ≥3,40 % → NEVTRALNO/BULLISH; hold → BEARISH | – |
| Tedenski | **NEJASNO** | – | ❓ vračunanost | – |
| Dnevni | NEJASNO | – | – | – |
**Razlogi za NEJASNO:** RBNZ je na **začetku** cikla dvigov (relativno jastrebje proti RBA), a manjka ključni podatek (vračunanost za 9. 12.) in NZD pada s splošnim risk/USD tokom. Brez meritve ne silim smeri (Dejanovo pravilo).
**PROTI (oboje):** jastrebje – inflacija in šibek NZD dvigujeta potrebo po dvigu; golobje – razdeljen odbor (4 za globalno krhkost), padec nafte zmanjša Q4 CPI tveganje.
**Katalizatorji:** NZIER Shadow Board 7. 12. · **RBNZ MPS 9. 12. 02:00** · BDP Q3 ❓ (sredi dec.) · CPI Q4 jan. 2027 ❓.
**Falsifikator NEJASNO:** pridobljena vračunanost (bančni dnevni pregled z uro) pred 8. 12.
**Zaupanje: NIZKA.**

### 2.9 XAUUSD
**Slika (DEJSTVO):** zlato ≈**3.858 USD 17. 11.** (najnižje v več kot letu) [fxempire ≈17. 11.]; **cena 30. 11. ❓ PODATEK NI DOSTOPEN** (TV kvota; LBMA ni prost). Realni 10Y 2,60 → 2,92 (16. 11.) → **2,73 (25. 11.)**; breakeven 2,15 (27. 11.); DXY 104,35 (30. 11.). Saxo/Kitco (sep. 2026): zlato odklopljeno od realnih mer zaradi fiskalnih skrbi (ETF tokovi) [sekundarno].
**Bias:**
| Raven | DANES | SMER PREMIKA | POGOJ | Stanje |
|---|---|---|---|---|
| Dolgoročni | NEJASNO | – | nakupi CB, fiskalna premija proti visokim realnim meram | – |
| Srednjeročni | **BEARISH** | približno enako ohrani | realni 10Y ≥2,60 % do 11. 12. + Fed dot 2027 dvignjen | nadaljevanje |
| Tedenski | **BEARISH** | proti NEVTRALNO | realni 10Y −15 bp od 16. 11. že vidno (slabljenje); NFP 4. 12. | slabljenje |
| Dnevni | NEJASNO | – | cena ❓ | – |
**Razlogi:** Fed izpolni → realne mere ↑ + USD ↑ → zlato ↓ [MEMORY MA-090: zlato prek realnih mer]. Breakeven pada (manj inflacijskega zavarovanja; nafta).
**PROTI:** (1) realni 10Y je od 16. 11. padel ≈19 bp; (2) odklop 2022–25 (CB nakupi) in fiskalni kanal (30Y 5,33 %) – zlato lahko ignorira realne mere; (3) geopolitika (Iran/Hormuz) – repni risk navzgor.
**Katalizatorji:** NFP 4. 12. · FOMC 9. 12. · CPI 10. 12. · WGC/CB nakupi ❓.
**Falsifikator:** realni 10Y ≤2,50 % ob zaprtju 11. 12. **ali** dot 2027 ≤4,125 %.
**Zaupanje: NIZKA** (manjka cena; odklop od realnih mer zgodovinsko).

---

## 3. Tabela biasa (povzetek)

| Instrument | Dolgoročni | Srednjeročni | Tedenski | Dnevni | Sprememba proti BIAS.md | Zaupanje |
|---|---|---|---|---|---|---|
| USD | NEJASNO | BULLISH | BULLISH | BULLISH | prvi bias | SREDNJA |
| EUR | NEJASNO | BEARISH | BEARISH | BEARISH | prvi bias | SREDNJA |
| GBP | NEJASNO | NEVTRALNO | NEVTRALNO | NEVTRALNO | prvi bias | SREDNJA |
| JPY | BEARISH | BEARISH | NEJASNO | NEJASNO | prvi bias | NIZKA–SREDNJA |
| CHF | NEVTRALNO | NEVTRALNO (→BEARISH?) | NEVTRALNO | NEVTRALNO | prvi bias | NIZKA |
| CAD | NEJASNO | BEARISH | NEVTRALNO | NEVTRALNO | prvi bias | NIZKA–SREDNJA |
| AUD | NEVTRALNO | BEARISH | BEARISH | BEARISH | prvi bias | SREDNJA (smer) |
| NZD | NEVTRALNO | NEJASNO | NEJASNO | NEJASNO | prvi bias | NIZKA |
| XAUUSD | NEJASNO | BEARISH | BEARISH | NEJASNO | prvi bias | NIZKA |
Sentiment: povzame sentiment-analyst (ni moja naloga).
⚠️ NEUJEMANJE: JPY (srednjeročno BEARISH, tedensko NEJASNO zaradi MoF), CAD (srednjeročno BEARISH, tedensko NEVTRALNO zaradi neodziva), XAUUSD (dnevno ❓).

## 4. Razvrstitev (srednjeročno / tedensko) [I]
**USD > GBP > CHF ≈ JPY* > CAD > NZD? > EUR > AUD**
- USD jasno prvi (edina pot, ki se v tednu dviga in ima potrjen core).
- GBP: jastrebja IZMERJENA pot, a asimetrija dovish.
- CHF / JPY: zatočišči; JPY* branjen pri 160 (fundamentalno šibek, tržno omejen navzdol).
- CAD: šibki domači podatki, a tržno odporna.
- NZD: ❓ (razvrstitev negotova).
- EUR: ECB pot izgublja osnovo + fragmentacija.
- AUD: konec cikla + trg dela + surovine; najšibkejša, a že močno padla.

## 5. Pričakovani razvoj, asimetrije, puzzli
**Kje se lahko začne sprememba:**
1. **USD – vrh vračunanosti** [H]: +25 v ceni, ≈2 dodatna dviga nad dotom. Če SEP 9. 12. ne dvigne dota 2027 ali NFP pade pod ≈50k, je reakcija asimetrično dovish (S11). Obrat bi zahteval še CPI nov. 10. 12. ≤0,2 % m/m (zložena zgodba §3).
2. **Energijske CB (ECB, SNB, BoE, RBA)** [H]: padec Brenta ≈20 % od vrha bo v 1–2 mesecih znižal headline (CPI zamuja ≈1 mesec za nafto [MEMORY MA-121]). Trg ima še vračunane dvige ECB (58 bp), SNB (≈2), BoE (≈3½) → **največja asimetrija vračunanosti proti verjetni ekonomiji: SNB (trg ≈2 dviga, SNB ≤0,8 %) in BoE (OIS +87 bp, CPI pod projekcijo)**.
3. **AUD – možen začetek slabljenja bearish trenda**: −6 % v mesecu; če BDP 2. 12. in RBA 8. 12. ne potrdita šibkosti, je kratko pokritje verjetno (taktika, ne smer).
4. **CAD – neodziv na slabe novice** (S5): zadnji teden najmočnejša. Morda je dovish BoC že vračunan.
5. **JPY**: JGB 2Y pada kljub dvigu 18. 12. – puzzle: ali trg dvomi v pot BoJ po decembru (dovish dvig) ali gre za beg v varnost? Brez OIS ❓.
**Puzzli, ki jih imamo:** Fed pot (IZMERJENO), BoE pot (IZMERJENO), US krivulja/realne mere, energija (smer), FX tokovi (ECB fiksingi), CB komunikacija do 28. 10.–19. 11.
**Puzzli, ki manjkajo:** RBNZ vračunanost, ASX tracker, CH/AU/NZ/DE 2Y (TV), VIX/MOVE, COT (sentiment-analyst), XAUUSD cena, US PCE okt. izid, DE CPI nov. flash, Uedin govor 30. 11., OPEC+ 29. 11. izid, BDP CA Q3 uradni.

## 6. Pregled 28 parov + XAUUSD (samo fundamentalno)
Pravilo: šibka stran ni zatočišče/branjena; pari na istem gonilniku = ena stava.

**Kandidati (4):**
| # | Par | Smer | Razlika poti | Horizont | Katalizatorji | Vračunano | Falsifikator | Velja do | Zaupanje | Predlog |
|---|---|---|---|---|---|---|---|---|---|---|
| K1 | **EURUSD** | ↓ | Fed pot ↑ (+19,5 bp/4 t, IZMERJENO) proti ECB ↓ (60→58 bp, PRIBLIŽEK); razmik 2Y +17 bp; FR recesija | tedni (do ECB 17. 12.) | HICP 1. 12., NFP 4. 12., FOMC 9. 12., ECB 17. 12. | EURUSD −2,15 %/4 t, 7-mesečno dno; Fed +25 v ceni | AAA 2Y ≥3,15 % + EURUSD ≥1,10 do 4. 12.; dot 2027 ≤4,125 % | 9. 12. 20:00 (nato revizija) | SREDNJA | 👀/💡 (odloči glavni) |
| K2 | **AUDUSD** | ↓ | RBA konec cikla (znižanje do avg. 2027 v ceni) proti Fed dvigom | 1–2 tedna | BDP 2. 12., RBA 8. 12., FOMC 9. 12. | −6 %/4 t – **pozno** | RBA jastrebji hold ali AUDUSD ≥0,68 | 9. 12. 20:00 | NIZKA (premik že narejen) | 💡 |
| K3 | **USDCAD** | ↑ | BoC brez razloga za dvige (trim 1,8, brezp. 6,7, nafta ↓) proti Fed | 1–2 tedna | LFS + NFP 4. 12., BoC + FOMC **9. 12.** | CAD odporna v tednu (S5) | BoC dvig ali CA 2Y ≥3,45 % 9. 12. | 9. 12. 22:00 | NIZKA | 💡 |
| K4 | **XAUUSD** | ↓ | realne mere visoke, Fed izpolnjuje | tedni | NFP, FOMC, CPI | zlato na 1-letnem dnu (17. 11.); realni 10Y že −19 bp od vrha | realni 10Y ≤2,50 % 11. 12. | 11. 12. | NIZKA (cena ❓) | 💡 |
**Ena stava:** K1–K4 imajo **skupni gonilnik = Fed pot 9. 12.** → skupni falsifikator: MPT okno jun. 2027 <4,50 % ali dot 2027 ≤4,125 %. Tveganje (risk-trading-coach) naj jih obravnava kot eno izpostavljenost USD.

**Zakaj ne (kratko):**
- **USDJPY ↑**: razlika poti v prid, a JPY je **branjen** (MoF+UST pri 160) in zatočišče → izključeno.
- **EURJPY, GBPJPY, AUDJPY, NZDJPY, CADJPY, CHFJPY**: JPY branjena/zatočišče; AUDJPY ↓ bi bil »risk-off + RBA« – JPY BoJ 18. 12. dvig podpira, a tedensko NEJASNO → WAIT.
- **USDCHF ↑**: CHF zatočišče, SNB dovish asimetrija šele 10. 12. → po SNB ponovno oceni.
- **EURCHF ↓**: EUR šibek, a CHF dovish asimetrija in SNB obramba → NEJASNO.
- **GBPUSD ↓**: GBP NEVTRALNO; IZMERJENA pot BoE ≈ sledi Fedu (+13 proti +19,5 bp) → razlika majhna.
- **EURGBP ↓**: razlika poti v prid GBP (BoE +87 bp/12 m proti ECB 58 bp/13 m), a par 4 tedne ni reagiral (0,8378 → 0,8349) → S5, WAIT do 17. 12.
- **GBPCHF, GBPCAD, GBPAUD ↑, GBPNZD**: GBP NEVTRALNO; GBPAUD ↑ je logičen (BoE ↑ / RBA konec), a AUD premik že velik → spremljaj, ne kandidat.
- **EURAUD ↑ / EURCAD / EURNZD**: oba ali eden šibka → razlika nejasna.
- **AUDNZD ↓**: relativno (RBA konec, RBNZ začetek) je najčistejši par brez USD, **a NZD vračunanost ❓** → NIZKA, le napoved (FA-07), ne kandidat.
- **AUDCAD, NZDCAD, CADCHF, AUDCHF, NZDCHF**: obe strani šibki ali ❓ → WAIT.
- **NZDUSD ↓**: NZD NEJASNO (❓) → WAIT.

## 7. Napovedi za dnevnik (ocenljive 0/1)
Vir preverjanja: ECB referenčni tečaji (14:15 CET) za FX (križni = izračun), Treasury/FRED, ECB YC, MoF.
| ID | Instrument | Napoved (0/1 merilo) | Horizont | Gonilnik | Zaupanje | Falsifikator / opomba | Preveri dne |
|---|---|---|---|---|---|---|---|
| FA-01 | EURUSD | ECB ref **16. 12.** < 1,0894 | 2,5 tedna | Fed vs ECB pot | SREDNJA | glej K1 | 16. 12. |
| FA-02 | AUDUSD | ECB križni (EURUSD/EURAUD) **11. 12.** < 0,6611 | 1,5 tedna | RBA konec cikla vs Fed | NIZKA | RBA jastrebji hold | 11. 12. |
| FA-03 | USDCAD | BoC Valet FXUSDCAD **11. 12.** > 1,4247 | 1,5 tedna | BoC proti Fedu | NIZKA | BoC dvig 9. 12. | 11. 12. |
| FA-04 | XAUUSD | zaprtje **18. 12.** < zaprtje 30. 11. (cena 30. 11. naknadno iz TV/OANDA, ker danes ❓) | 3 tedne | realne mere | NIZKA | realni 10Y ≤2,50 % | 18. 12. |
| FA-05 | US 10Y realni | Treasury realna krivulja 10Y **11. 12.** ≥ 2,60 % | 1,5 tedna | Fed izpolni | SREDNJA | dot 2027 ≤4,125 % | 11. 12. |
| FA-06 | EA AAA 2Y | ECB YC SR_2Y **18. 12.** ≤ 3,02 % | 3 tedne | padec nafte, ECB »konec« | NIZKA–SREDNJA | core HICP ≥2,8 % | 18. 12. |
| FA-07 | AUDNZD | ECB križni (EURNZD/EURAUD) **10. 12.** < 1,2179 (30. 11.) | 1,5 tedna | RBA konec / RBNZ dviga | NIZKA (NZD ❓) | RBNZ hold 9. 12. | 10. 12. |
| FA-08 | USDJPY | ECB križni (EURJPY/EURUSD) **18. 12.** ≤ 161,00 | 3 tedne | obramba MoF + BoJ dvig | SREDNJA | presežek = MoF ne brani | 18. 12. |
| FA-09 | Atlanta MPT | povprečje okna od 16. 6. 2027 (opazovanje 11. 12.) ≥ 4,55 % | 1,5 tedna | Fed pot ostane jastrebja | SREDNJA | šibek NFP/SEP | 14. 12. (objava z zamikom) |
| FA-10 | EURGBP | ECB ref **17. 12.** (pred BoE/ECB vplivom – fiksing 14:15) med 0,8250 in 0,8450 | 2,5 tedna | NEVTRALNO GBP / brez reakcije | NIZKA | izhod iz razpona | 17. 12. |
Opomba: decembrske napovedi sej 8 CB so v `knowledge/tests/S8-T2-december-2026-v2.md` (nespremenjene); FA-xx jih ne podvajajo.

## 8. Viri (s časom)
- Zajem `data/zajem/2026-11-30/manifest.json` – 19:42 UTC (vse serije v §0).
- Atlanta Fed MPT `mpt_histdata.xlsx` – prenos 30. 11. ≈20:50 CET, opazovanje 27. 11. 2026.
- BoE `latest-yield-curve-data.zip` (OIS daily, »1. fwds, short end«) – objava 30. 11. ≈10:10, zadnji dan 27. 11.
- ECB Data Portal EXR in YC (G_N_A 1Y/2Y/10Y) – prenos 30. 11. ≈20:55 CET, 28. 10.–30. 11.
- FxPro (A. Kuptsikevich) prek investing.com, 30. 11. 2026 10:35 (podatki 09:00 GMT): https://www.investing.com/analysis/eurusd-near-109-as-us-stock-rally-and-fed-rate-hike-bets-favor-the-dollar-200692550
- Admiral Markets, Week Ahead 30. 11.–4. 12. 2026: https://admiralmarkets.com/analytics/traders-blog/week-ahead-30-november-4-december-2026
- mpamag (Waller, FedWatch 89/11), nov. 2026: https://www.mpamag.com/us/mortgage-industry/industry-trends/fed-rate-hike-odds-hit-100-as-waller-floats-bigger-december-move/596880
- investinglive, 29. 10. 2026 06:13 GMT (PCE sep., Warsh): https://investinglive.com/news/economic-data-spotlight-fed-rate-hike-bets-survived-warsh-but-can-they-survive-us-pce-inflation/
- FXStreet 19. 11. 2026 13:51 GMT (AUD, ABS trg dela): https://www.fxstreet.com/analysis/the-australian-dollar-has-gone-from-above-070-to-a-2026-low-this-month-202611191351
- FXStreet 13. 11. 2026 (USDJPY 160): https://www.fxstreet.com/analysis/the-japanese-yens-160-line-just-got-its-third-test-of-the-year-202611131713 ; investinglive (Katayama): https://investinglive.com/news/japan-s-katayama-warns-of-one-sided-yen-moves-near-160-will-coordinate-with-us-treasury/
- Westpac IQ 9. 11. 2026: https://www.westpaciq.com.au/markets/2026/11/australian_dollar_update_20261109/
- fxempire ≈17. 11. 2026 (zlato 3.858, realni 2,92): https://www.fxempire.com/forecasts/article/gold-price-forecast-3850-support-at-risk-as-real-yields-bite-1645163
- Euronext/Reuters (OPEC+, Brent ≈118): https://live.euronext.com/en/financial-news/opec-keeps-december-oil-output-targets-steady-ahead-tougher-call-2027
- Destatis 11. 11. 2026 (DE CPI okt.): https://www.destatis.de/EN/Press/2026/11/PE26_392_611.html
- Desjardins (CA BDP flash): https://www.desjardins.com/en/savings-investment/economic-studies/canada-real-gdp-october-30-2026.html
- Profili CB `knowledge/topics/centralne-banke/*.md` §8 (posnetek 30. 11.; vir in čas po vrsticah tam).

## 9. Negotovosti
- TV kvota → manjkajo 2Y za AU/NZ/CH/DE/GB (GB nadomeščen z OIS), VIX, XAUUSD. Profilni posnetki §8 za ECB, BoJ, SNB, BoC, RBNZ so **sekundarni in delno zastareli** (pred 17.–19. 11.).
- Nasprotje virov: EA core okt. 2,5 % (Eurostat prek EBM) proti 2,6 % (FxPro) – ❓.
- OPEC+ 29. 11. izid ❓ – lahko spremeni energijsko asimetrijo (ECB/SNB/BoE/CAD).
- Sveži FX fiksing 30. 11. kaže nadaljnjo krepitev USD (EURUSD −0,6 % dnevno); vzrok (DE CPI? FR? tok) ❓.
