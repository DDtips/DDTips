# SA – jutranji sentiment, sreda 2. 12. 2026

Pripravljeno: 2. 12. 2026 ≈12:05 CET (`date`: Wed Dec 2 12:01 CET) · zadnji podatki: `data/ohlc/2026-12-02/` (urne sveče do 11:00–11:25 CET, zajem 10:35 UTC; dnevne 07:06 UTC) · CFTC COT 24. 11. 2026 · novice TradingView do ≈11:10 CET · SENČNI NAČIN
Okno London (09–11) je mimo; intraday velja samo še okno New York 14:00–16:00 CET.

## Za Dejana (po domače)
Včeraj so ameriški podatki pokazali, da gospodarstvo in trg dela še vedno dobro delujeta, zato trg pričakuje, da bo ameriška centralna banka obresti še dvigovala. Donosi ameriških obveznic so močno poskočili, dolar je bil najmočnejši v skoraj dveh letih, delnice pa so kljub temu rasle, ker so vlagatelji kupovali poceni tehnološke delnice. Ponoči je nafto spet dvignil Iran (napadi na ladje v Hormuški ožini), jen je padel čez 161 za dolar, avstralsko gospodarstvo pa je zraslo manj od pričakovanj. Za prodajo evra proti dolarju razpoloženje ostaja ugodno, cena pa je daleč pod območjem, kjer čakamo, zato je ne lovimo. Pri avstralskem dolarju je slika mešana: novice so zanj slabe, a ga je že zelo veliko vlagateljev prodalo in včeraj je kljub močnemu dolarju celo pridobil, zato je nevarnost hitrega odboja navzgor velika.

## Povzetek za stran
- **Režim: MEŠANO z jastrebjim risk-on nagibom.** 1. 12. so delnice rasle (Nasdaq 100 +1,69 %), VIX je padel −12,3 % na 19,26, hkrati pa je 10Y poskočil +12,2 bt na 5,048 % (Reuters). Dolar se krepi zaradi obresti, ne zaradi strahu.
- **Čez noč se je slika poslabšala:** nafta raste ob napadih v Hormuški ožini in Trumpovi izjavi »dogovora z Iranom ne potrebujemo«, terminske na Nasdaq so ≈ −1 % (AI), USDJPY je na 161,33 nad mejo MoF.
- **K1 EURUSD ↓:** sentiment podpira (20-mesečno dno 1,0851, Fed se vračunava jastrebje). Cena 1,0865 je ≈70 pipov pod cono 1,0935–1,0990, zato je ne lovimo. COT kaže, da se kratke pozicije že pokrivajo.
- **K2 AUDUSD ↓:** `⚠️ NEUJEMANJE`. Temelji so slabi (BDP Q3 0,3 % proti pričakovanim 0,5 %, trg vračunava znižanje RBA). Sentiment pa nasprotuje: AUD je 1. 12. pridobil +0,27 % kljub močnemu USD, baker je +2,0 %, špekulanti pa so rekordno kratki (−184,8 tis. pogodb). Nevarnost pokrivanja je velika.
- **Zlato ⏸️:** neskladje. Realne mere in DXY so na vrhu, zlato pa se je ponoči odbilo z 3571 na 3632 (+1,7 %). Geopolitika zlato podpira; ⏸️ ostaja.
- **Kaj bi spremenilo pogled:** intervencija MoF (jen gor, varna zatočišča se premešajo), umiritev v Hormuški ožini ali ADP oziroma NFP pod pričakovanji (Fed manj jastrebji).

---

## 1. Režim: MEŠANO (1. 12. jastrebji risk-on → 2. 12. zjutraj nagib k previdnosti)

**Zaključek:** Včerajšnji dan je bil t. i. »hawkish risk-on«: dobre novice za rast so dvignile delnice in obresti hkrati. Obveznice so izgubile vlogo varnega zatočišča, dolar pa je rasel zaradi razlike v obrestnih merah. Čez noč sta prevzela dva dejavnika previdnosti, energetski ponudbeni šok (Iran) in nihanje AI delnic, zato je današnja slika MEŠANA.

Hitri test režima (izračun iz `data/ohlc`, 20 trg. dni do 1. 12.):
- **DEJSTVO** korelacija dnevnih donosov S&P 500 in spremembe US10Y = **+0,40** → delnice in donosi se gibljejo skupaj. Obveznice ščitijo ob strahu za rast, ob dobrih podatkih pa se prodajajo skupaj z nakupi delnic.
- **DEJSTVO** korelacija zlato – S&P 500 = **+0,54**, zlato – DXY = **−0,15** → zlato se še vedno giblje kot tvegana naložba ali naložba, odvisna od likvidnosti, in ne kot klasično zatočišče (enako kot konec novembra).

## 2. Kaj se je zgodilo 1. 12. in čez noč – številke

Dnevne spremembe so zaprtje 1. 12. proti 30. 11. (Yahoo za indekse, donose in terminske, Twelve Data za spot FX in zlato). Stolpec »Zdaj« je zadnja urna sveča 2. 12. (CET).

| Trg | Zaprtje 1. 12. | Δ 1. 12. | Zdaj (2. 12.) | Opomba |
|---|---|---|---|---|
| S&P 500 | 7404,2 | **+0,81 %** | ES fut. ≈ −0,3 % (Reuters ≈10:40) | Reuters: NQ fut. −1 % |
| Nasdaq 100 | 27 524 | **+1,69 %** | – | MU +6 %, AMD +8 %, NVDA +2,7 % (1. 12., Stocktwits) |
| Dow | 50 935 | +0,22 % | Dow fut. +0,2 % | |
| Russell 2000 | 2766,1 | +0,54 % | – | |
| DAX | 25 559 | +0,73 % | 25 601 (11:00) | STOXX 600 +0,3 %, 5. zaporedni dan rasti (Reuters) |
| Euro Stoxx 50 | 6137,4 | +0,74 % | – | |
| FTSE 100 | 10 785 | +0,84 % | – | |
| Nikkei 225 | 60 633 (2. 12.) | +0,46 % | vrh seje 61 764 → zaprtje 60 633 | izgubil zagon |
| Hang Seng | 22 637 (2. 12.) | −0,72 % | | |
| Shanghai | 3667,8 (2. 12.) | +0,40 % | | |
| VIX | 19,26 | **−12,3 %** | 19,86 (11:00) | z 35,9 (20. 11.) |
| US 2Y | 4,835 % | **+10 bt** | ❓ | Reuters 1. 12. (FRED ❓) |
| US 5Y | 4,887 % | +13 bt | ❓ | Yahoo ^FVX |
| US 10Y | 5,048 % | **+12,2 bt** | ❓ | Reuters; Yahoo 5,054 %; največji dnevni dvig od 23. 9. |
| US 30Y | 5,409 % | +10,7 bt | ❓ | Reuters |
| US 3M | 4,207 % | +6 bt | | Yahoo ^IRX |
| 2s10s | +20,9 bt | rahlo strmenje | | Reuters |
| 10Y breakeven | 2,174 % | – | | 5Y BE 2,209 % (s 2,174 %) |
| 10Y realni (izračun) | ≈2,87 % | ↑ | | 5,048 − 2,174; PRIBLIŽEK, ne TIPS |
| Dolge obveznice ZDA (ETF) | 79,88 | **−2,00 %** | | |
| HY krediti (ETF) | 76,24 | −0,50 % | | |
| Banke ZDA (ETF) | 56,84 | −0,05 % | | |
| Regionalne banke ZDA | 68,89 | **−0,76 %** | | |
| EU banke | ❓ | ❓ | | zadnja sveča 30. 11. – ❓ PODATEK NI DOSTOPEN |
| WTI (terminska) | 86,41 | **+4,87 %** | 87,63 (11:00) | |
| Brent (terminska) | ❓ Yahoo serija zamenjala pogodbo | Reuters: »+4 $ v torek« | 95,85 (+1,1 %, Reuters ≈10:40) | dnevne spremembe Brenta iz Yahoo ne uporabljam |
| Zemeljski plin | 3,485 | +3,0 % | 3,518 | |
| Baker | 5,504 | +0,77 % | 5,614 (**+2,0 %**) | |
| Srebro | 42,80 | −0,28 % | 43,81 | |
| Zlato spot | 3617,2 | −0,38 % | 3631,6 (11:00) | dno noči 3571,3 |
| Zlato GC (terminska) | 3627,7 | −1,04 % | 3650,3 | ne mešam s spotom |
| Bitcoin | 59 622 | +0,14 % | 59 612 | ravno |
| DXY | 104,72 | **+0,32 %** | 104,74 | vrh 104,79 = 21-mesečni vrh (Reuters) |
| EURUSD | 1,0861 | −0,25 % | 1,0865 | dno 1,0851 = 20-mesečno dno |
| GBPUSD | 1,3015 | −0,21 % | 1,3022 | blizu enoletnega dna |
| USDJPY | 160,87 | **+0,86 %** | **161,33** (vrh 161,44) | nad mejo MoF 160 |
| USDCHF | 0,8469 | +0,65 % | 0,8487 | |
| USDCAD | 1,4277 | −0,01 % | 1,4257 | CAD rahlo sledi nafti |
| AUDUSD | 0,6630 | **+0,27 %** | 0,6629 | po BDP dno ≈0,6618 (Reuters) |
| NZDUSD | 0,5422 | −0,10 % | 0,5430 | blizu 18-letnega dna 0,54115 (Reuters) |
| AUDJPY / CADJPY / EURJPY | | +1,13 / +0,86 / +0,60 % | | jen najšibkejši |
| ZT (2Y terminska) | 101,89 | −0,16 % | 101,74 | |
| SOFR dec. 2027 | | | 95,26 → 4,74 % | z 4,67 % (1. 12. 13:00) = **+7 bt** |
| SOFR jun. 2027 | | | 95,245 → 4,755 % | z 4,72 % = +3,5 bt |

Viri: `data/ohlc/2026-12-02/*` (manifest, zajem 07:06 in 10:35 UTC). Reuters »US Treasuries sell off after strong economic data…« (1. 12. ≈22:45 CET) za donose, FedWatch in breakeven. Reuters »Stocks mixed as dollar holds gains on hawkish Fed bets« (2. 12. ≈10:40 CET). Stocktwits (2. 12. ≈11:20 CET). Prek TradingView.

### Kaj je trg 1. 12. vračunal in zakaj
- **DEJSTVO (TV koledar, ISM/BLS 16:00 CET):** ISM proizvodnja 55,4 (pričak. 55,0), zaposlovanje 54,2 (pričak. 52,5), cene 70,2 (pričak. 71,0). JOLTS 7,739 mio (pričak. 7,45), najvišje v ≈2,5 leta (Reuters).
- **DEJSTVO (CME FedWatch po Reutersu, 1. 12. zvečer):** dvig 25 bt 9. 12. 90,5 %, dvig 50 bt 9,4 % (s 4,7 %); 27,5 % za +100 bt do nov. 2027 (z 18,9 %). LSEG 2. 12.: ≈12 % za 50 bt.
- **Pričakovano proti dejanskemu.** Pričakovano: močni podatki dvignejo 2Y in DXY ter potisnejo EUR, AUD in zlato navzdol, delnice pa padejo zaradi višjih obresti. Dejansko: obresti, DXY in zlato so se odzvali po pričakovanju, **delnice pa so rasle** (NDX +1,69 %) in **AUD je pridobil** (+0,27 %).
- **INTERPRETACIJA:** trg je podatke bral kot »rast je dobra«, ne »Fed bo zadušil rast«. Reuters (LPL, Gillum) navaja tudi prerazporeditev prvega dne v mesecu iz obveznic v pocenjene AI delnice in razpletanje pozicij s konca meseca. To pojasni, zakaj so se obveznice prodajale bolj, kot bi same pričakovanja Feda upravičila (10Y +12 bt proti premiku pri SOFR jun. 27 za +3,5 bt).

### Nenavadno
1. **Zlato proti DXY (čez noč):** DXY je ravno na vrhu (104,67–104,79), realni donos je ≈2,87 %, zlato pa se je od 03:00 do 11:00 CET odbilo s 3571 na 3632 (+1,7 %). Hipoteza: nakupi zaradi geopolitike (Hormuz, »ni dogovora«) in zaščite pred inflacijo prek nafte (5Y BE +3,5 bt). Potrdilo bi jo: rast zalog zlatih ETF (GLD) ❓, premija na šanghajski borzi SGE ❓, nadaljevanje ob mirnem DXY v NY.
2. **AUD proti USD (1. 12.):** AUDUSD +0,27 % na dan, ko je DXY +0,32 %. Kanal: risk-on (delnice, baker) in jastrebja Bullockova. Hipoteza: pokrivanje rekordnih kratkih pozicij (COT spodaj). Potrdilo bi jo: COT 1. 12. (objava pet. 4. 12.) z manjšo neto kratko pozicijo nekomercialnih.
3. **Regionalne banke −0,76 % ob S&P +0,81 %:** strmejša krivulja bi bankam praviloma pomagala. Hipoteza: skrb glede kreditov ali vrednosti obveznic na bilancah ob 10Y nad 5 %. HY −0,50 % je večinoma učinek trajanja (≈3 × 12 bt ≈ 0,36 %) in ne nujno širjenje razmikov. **Kreditnega stresa iz podatkov ne morem potrditi** (OAS razmik HY ❓).
4. **JGB ↑ in BoJ jastrebji, jen pa ↓:** 10Y JGB +6 bt na 2,715 %, 2Y JGB 1,855 % (Reuters 2. 12.). Anketa Reuters: večina ekonomistov pričakuje dvig BoJ na 1,5 % v decembru. Jen kljub temu pada: razlika do ameriških donosov (+10–12 bt) je večja od japonskega premika, dražja nafta pa slabša japonsko trgovinsko bilanco (Japonska je uvoznica energije). To se ujema z vzorcem iz energetskega šoka 2026 (spomin).

### Velike novice podjetij in politike (DEJSTVO, vir Reuters ali Stocktwits prek TV)
- Warren Buffett je umrl v torek 1. 12. (96 let). Vpliv na Berkshire so ugibanja o donacijah delnic (GOVORICA ali hipoteza, ni podatka).
- Nvidia: kriza vodenja (zgodba o domnevni kitajski vohunki); Huang v četrtek 3. 12. pred senatnim bančnim odborom. Glavni kanal ostaja AI delnice (tip E, glej spomin).
- Marvell −8 % in MongoDB −11 % pred odprtjem (rezultati nad pričakovanji, a dvomi o AI investicijah); Micron in AMD sta po rasti 1. 12. pred odprtjem −3 do −3,5 %.
- ExxonMobil: 20 mrd $ odkupa delnic v 2027. OPEC+ je odločitev o kvotah 2027 prestavil na 6. 6. 2027.

## 3. Azijska seja 2. 12. in pomen za London/NY

- **USDJPY in MoF:** 160,54 (05:00) → 161,33 (11:00), vrh 161,44. Finančna ministrica Katayama je 2. 12. dejala, da je Japonska pripravljena na »odločno ukrepanje« (Reuters). SMBC: intervencijo je težje upravičiti, ker USDJPY poganja splošna moč dolarja. Gre za istovrstno besedilo opozorila (ne stopnjevanje), zato je intervencija mogoča, ne pa signalizirana. V aprilu 2026 je MoF interveniral pri ≈161 (Reuters arhiv, Nation Thailand). Tudi po Reutersu (NLI) je bil učinek takrat začasen.
- **JGB:** 10Y 2,715 % (+6 bt), 30Y 3,930 % (Reuters, 2. 12. ≈05:00 CET). Japonska vlada morda razmišlja o reviziji skupne izjave z BoJ (Nagahama, Reuters). To je GOVORICA ali izjava posameznika, ne odločitev.
- **Nikkei** +0,46 %, a z vrha seje (61 764) je zdrsnil za ≈1,8 %. Kospi +1,2 % (prej +3 %), Taiex −0,7 % (Reuters). Azija je izgubila zagon skupaj z AI terminskimi pogodbami.
- **CNY/CNH:** ❓ PODATEK NI DOSTOPEN (ni ga v `data/ohlc`). Hang Seng −0,72 %, Shanghai +0,40 %.
- **AU BDP Q3 (01:30 CET, ABS prek TV):** 0,3 % q/q (pričak. 0,5 %, prej 0,5 %); 1,9 % y/y (pričak. 2,1 %), najnižje od začetka 2025. Reakcija: AUDUSD je z ≈0,6630 padel na ≈0,6618 (Reuters) in se nato vrnil na 0,6630–0,6634 (07:00 CET). Reakcija je bila majhna in se je izničila. **INTERPRETACIJA:** šibkost je že vračunana. Trg po Reutersu vračunava 60 % možnosti znižanja RBA do junija in polno znižanje do septembra (pred Bullockovo 65 %).
- **NZD:** RBNZ 9. 12. »skoraj zagotovo« +25 bt na 3,0 %, vrh 3,5 % ali več v 2027 (Reuters). To odpravlja del ❓ pri NZD v BIAS.md: RBNZ je jastrebji, NZD pa je kljub temu blizu 18-letnega dna. Enaka slika kot pri AUD: obrestna razlika do Feda prevlada.
- **Zlato v Aziji:** dno 3571 ob ≈02–03 CET, nato vztrajen odboj čez London.
- **Za NY (14:00–16:00 CET):** ADP ob 14:15 CET (pričak. 80 tis., prej 86 tis., TV). ISM storitve v TV koledarju za danes ni ❓. EIA zaloge nafte ob 16:30 CET (API −1,19 mio proti pričak. +1,0 mio, TV). Če ADP preseže pričakovanja, se nadaljuje 1. 12. (USDJPY bliže intervencijskemu območju, zlato pod pritiskom). Šibek ADP bi sprožil popravek dolarja, a ob gneči na kratkem EUR in AUD z večjim odbojem tveganih valut kot običajno.

## 4. COT (CFTC)

**Zadnje poročilo: podatki na torek 24. 11. 2026, objava pon. 30. 11. (praznik).** Ni ⚠️ ZASTARELO (novejše objave ni). Naslednja objava pet. 4. 12. za podatke na 1. 12. Opozorilo: pozicije so **pred** padcem VIX s 26 na 19 in pred ISM/JOLTS. Vir: CFTC Socrata, Legacy (6dca-aqww), TFF (gpe5-46if), Disaggregated (72hh-3qpy), zajem 2. 12. ≈12:00 CET.

| Trg | Nekomerc. neto (Legacy) 24. 11. | Δ teden | TFF: vzvodni skladi | TFF: upravljavci premoženja | Opomba |
|---|---|---|---|---|---|
| EUR | **−122 904** | +19 806 (pokrivanje) | −56 223 (s −76 587) | +150 562 | najnižje od 2025 je bilo −157 791 (3. 11.) |
| AUD | **−184 828** | −2 768 | +35 980 | −177 281 | **najnižje v seriji od jan. 2025** |
| JPY | **+139 718** (neto dolgo jen) | +23 401 | −7 682 | +90 546 | špekulanti dolgo v jenu ob USDJPY 161 |
| GBP | – | – | +26 908 | −99 106 | |
| CAD | – | – | −71 797 | +8 991 | |
| CHF | – | – | −16 802 | −9 554 | |
| NZD | – | – | −21 072 | −51 610 | |
| Zlato (upravljani denar) | +101 411 | −1 531; OI −34 271 | | | z 112 341 (10. 11.) → likvidacija |
| WTI (upravljani denar) | +11 914 | −3 900 | | | najnižje v 6 tednih → lahko pozicioniranje |
| Baker / srebro (upravljani denar) | +23 581 / −915 | ↓ / ↓ | | | |

Odprte pozicije (OI) so 24. 11. pri vseh valutnih pogodbah močno poskočile (AUD +117 tis., JPY +87 tis., EUR +60 tis.). Vzroka ne poznam ❓ (morda zgodnje prevaljevanje v marčevsko pogodbo, predpostavka).

**INTERPRETACIJA:**
- **EUR:** gneča kratkih se je že začela zmanjševati (+20 tis. v tednu). To je skladno z odbojem pred HICP 1. 12. in s polovično vrnitvijo po ISM. Upravljavci premoženja so strukturno dolgo, kratki so špekulativni denar, ki bo moral nekoč kupiti.
- **AUD:** to je najbolj enostranska pozicija v FX. Kratki so predvsem upravljavci premoženja (−177 tis.), vzvodni skladi so neto dolgo. Upravljavci premoženja se praviloma premikajo počasneje (zavarovanje, makro). Hipoteza: včerajšnja odpornost AUD je delno pokrivanje. Potrditev: COT 4. 12.
- **JPY:** špekulanti so neto dolgo v jenu (+140 tis.) in so v izgubi, ker USDJPY raste. Hipoteza: trg dolgo v jenu stavi na intervencijo ali BoJ. Če MoF ne ukrepa, lahko njihovo zapiranje (prodaja jena) USDJPY dodatno potisne navzgor. Če ukrepa, jen poskoči ostreje. Asimetrija je v obe smeri, zato velja ⏸️ za USDJPY.
- **Zlato:** do 24. 11. so špekulanti zmanjševali pozicije (OI −8 %). Odboj čez noč torej ni posledica nove gneče.

## 5. Razlage tokov (hipoteze) – kdo, zakaj zdaj, mora ali hoče, kam, kako potrditi

1. **Prodaja obveznic ZDA 1. 12.** Hipoteza: (a) mednarodni in domači alokatorji ob začetku meseca premikajo sredstva iz obveznic v delnice (»hoče«, vrednotenje AI); (b) trgovci z obrestnimi merami vračunavajo več dvigov (»mora«, novi podatek). Kapital gre iz trajanja v delnice in dolarski denarni trg. Dejstvo: 10Y +12 bt proti SOFR jun. 27 +3,5 bt kaže, da je del premika rok ali premija za trajanje, ne Fed. Potrditev: tokovi v ETF (ICI/EPFR ❓), dražba UST ta teden ❓, TIC (z zamikom).
2. **Nakup dolarja.** Hipoteza: obrestna razlika (2Y +10 bt). Tok je »carry« proti JPY in CHF (USDCHF +0,65 %), ne beg v varnost: VIX je padel in delnice so rasle. Potrditev: USD se krepi tudi na dan, ko VIX raste, in ne samo ob jastrebjih podatkih. Če bi se ob strahu USD šibil, bi to pomenilo, da je »tip E« (strah iz ZDA) spet aktiven.
3. **Nafta.** DEJSTVO: IRGC trdi, da so tri tankerje zadele mine (Stocktwits 2. 12.). Trump: »ne iščemo dogovora« (Benzinga, 1. 12.). Iranski Ghalibaf grozi z napadi na izvoz v Perzijskem zalivu. Hipoteza: kupujejo predvsem kratkoročni špekulanti in porabniki, ki se zavarujejo. Upravljani denar je bil v WTI zelo lahko pozicioniran (+11,9 tis.), zato je bilo prostora za nakupe. To je »hoče« (geopolitična premija), ne »mora«. Potrditev: COT 4. 12. (rast neto dolgih pozicij upravljanega denarja v WTI), razmik Brent–WTI, cene zavarovanja tankerjev ❓. Seeking Alpha: »trg še vedno stavi na umik cene« → premija je krhka.
4. **Zlato čez noč.** Hipoteza: azijski fizični kupci ali centralne banke kupujejo na padcu pod 3600 (»hoče«), dodatno geopolitika. Potrditev: GLD ali zaloge ETF ❓, premija SGE ❓. Proti hipotezi govori COT likvidacija do 24. 11.

## 6. Geopolitika s kanalom prenosa
- **Iran/Hormuz (stopnjevanje 1.–2. 12.):** nafta ↑ → inflacijska pričakovanja ↑ (5Y BE 2,209 %) → jastrebje CB → globalni donosi ↑ (JGB, gilti: DJ »Gilt yields climb as oil prices accelerate«). Za valute: USD ↑ (ZDA izvoznica energije, Fed dviguje), **JPY ↓** in EUR ↓ (uvoznika), CAD rahlo ↑ (USDCAD −0,12 % danes, a ne ustrezno nafti, enako kot v 2026), NOK ❓. Zlato je razpeto med inflacijsko zaščito (↑) in višjimi realnimi merami (↓).
- Po vzorcu 2026 (spomin VF-100/105) geopolitika po približno dveh mesecih zbledi, trg pa se odziva le še prek nafte. To trenutno velja: delnice v Evropi rastejo 5. dan.
- **ZDA:** demokrati so zmagali na vmesnih volitvah (Reuters omenja kot dejavnik volatilnosti novembra). Sankcije: Bessent napoveduje dodatne zasege iranskega premoženja v dveh tednih.

## 7. Kaj je vračunano in kje je tveganje presenečenja
- **Fed 9. 12.:** 25 bt ≈90 % vračunano; 50 bt 9–12 %. Presenečenje v jastrebji smeri bi bilo 50 bt ali jastrebji »dot plot«. Vračunanost je visoka, zato bi samo dvig za 25 bt lahko pomenil »sell the fact« za USD (vzorec VF-117).
- **USDJPY 161+:** pozicioniranje (špekulanti dolgo v jenu) in MoF ustvarjata asimetrijo, nevarno v obe smeri.
- **AUD:** šibka rast in znižanja RBA so vračunani (BDP brez trajnega učinka), kratki rekordni → asimetrija navzgor.
- **EUR:** golobji HICP (3,7 % y/y, jedro 2,4 %) in nezaposlenost 6,6 % (pričak. 6,5 %, Eurostat 2. 12. 11:00 CET, TV) sta vračunana. EUR ob golobjem podatku ne pade več, kar kaže na izčrpanost prodajalcev na kratki rok.
- **Nafta:** po Seeking Alpha in DJ (»surplus expectations may limit gains«) je presežek ponudbe v ozadju → tveganje umika ob deeskalaciji.
- **AI delnice:** v četrtek Nvidia pred Senatom, v sredo zvečer rezultati Salesforce in Snowflake. Padec AI delnic je po vzorcu iz novembra (tip E) **znižal UST donose in podprl JPY**, kar je nevarno za dolge pozicije USDJPY in kratke pozicije JPY.

## 8. Sentiment relevantnih valut in idej

| Valuta/ideja | Kratkoročni sentiment | Bias (BIAS.md) | Ujemanje |
|---|---|---|---|
| USD | BULLISH (obresti, 21-mes. vrh DXY) | BULLISH | ✅ – a vrh vračunanosti (Fed 90 %) |
| EUR | BEARISH, pokrivanje kratkih | BEARISH | ✅ |
| JPY | MOČNO BEARISH (161,3), tveganje MoF | BEARISH / NEJASNO | ⚠️ NEUJEMANJE ostaja (MoF) |
| AUD | NEVTRALNO–BEARISH, odporen | BEARISH | ⚠️ NEUJEMANJE (pozicioniranje, baker, risk-on) |
| NZD | BEARISH (blizu 18-letnega dna) kljub jastrebji RBNZ | NEJASNO | ⏸️; RBNZ ❓ zdaj delno razrešen (Reuters) |
| CAD | NEVTRALNO, rahla podpora nafte | NEVTRALNO | ✅ |
| CHF | BEARISH proti USD (USDCHF +0,65 %), CPI 1,4 % | NEVTRALNO | ✅ (SNB 10. 12.) |
| XAUUSD | NEVTRALNO (geopolitika ↑ proti realnim meram ↓) | NEJASNO / BEARISH | ⏸️ |

- **K1 EURUSD ↓ (👀):** sentiment **podpira** smer (USD zaradi obresti, golobja ECB, ni varnega zatočišča za EUR). Pozicioniranje je opozorilo, ne nasprotovanje: kratki se zapirajo, zato bodo odboji ostrejši. Sentiment ne priporoča lova pod cono. Šele odboj proti 1,0935–1,0990 (npr. ob šibkem ADP ali NFP) bi dal pogoje. Razveljavitev ostaja D1 > 1,1010.
- **K2 AUDUSD ↓ (💡):** `⚠️ NEUJEMANJE` – fundamentalno podpira (BDP, znižanja RBA vračunana), kratkoročni sentiment pa ne (AUD +0,27 % ob DXY +0,32 %, baker +2 %, delnice gor, rekordni kratki). Najbolj realen scenarij za sentiment je **pokrivanje navzgor do cone 0,6670–0,6720 pred nadaljevanjem padca** (Reuters: odpor 0,6681, podpora 0,6559). To je hipoteza, ne napoved. Brez cone ni ideje.
- **Zlato (⏸️):** ⏸️ ostaja. Sentiment je razdeljen: geopolitika in nafta (↑) proti realnemu donosu ≈2,87 % in DXY na vrhu (↓). Vstopanje proti nočnemu odboju sentiment odsvetuje.

## Kaj se lahko iz tega naučimo – »jastrebji risk-on«
Ko so dobri podatki dobri za delnice in hkrati slabi za obveznice, se dolar krepi zaradi **obrestne razlike** in ne zaradi strahu. Takrat se varna zatočišča obnašajo drugače kot po seznamu »ob strahu kupi USD, JPY, CHF in zlato«: jen in frank padata (posojilne valute za carry), zlato pada z realnimi donosi, AUD pa lahko celo pridobi zaradi apetita po tveganju. Iz tega sledi pravilo prepoznave: **pred razlago premika USD pogledaj, ali je VIX gor ali dol.** USD↑ + VIX↓ = obrestni dolar (občutljiv na podatke, npr. ADP in NFP). USD↑ + VIX↑ = dolar kot zatočišče (občutljiv na novice o strahu). To je dopolnitev mentorjevega seznama za risk-off (2.27). Mentorjevo gradivo isto razloži s tem, da vir šoka določa zatočišče.

## Viri (čas CET)
- Cene: `data/ohlc/2026-12-02/` – Twelve Data (FX, spot zlato), Yahoo (DXY, indeksi, donosi ^TNX/^FVX/^TYX/^IRX, CL=F, BZ=F, GC=F, ZT, SR3, VIX, ETF), zajem 08:06 in 11:35 CET.
- Reuters prek TradingView: »US Treasuries sell off after strong economic data boosts odds on rate hikes« (1. 12. ≈22:45); »Australia, NZ dollars lag as US yields climb, GDP disappoints« (2. 12. ≈04:07); »Japan bond yields jump…« (2. 12. ≈05:25); »Stocks mixed as dollar holds gains on hawkish Fed bets« (2. 12. ≈10:41).
- Stocktwits: »Oil Market Midweek Wrap…« (2. 12. ≈08:33), »Stock Futures Turn Mixed As AI Stocks Retreat« (2. 12. ≈11:21). Benzinga: »Trump Says US No Longer Needs Iran Deal…« (2. 12. ≈06:32). Naslovi DJ (2. 12.): »Oil Rises on Middle East Attacks; Surplus Expectations May Limit Gains«, »Gilt Yields Climb as Oil Prices Accelerate«.
- TradingView ekonomski koledar (1.–2. 12.): ISM, JOLTS, API, AU BDP (ABS 01:30), JP zaupanje, CH CPI (08:30), EA nezaposlenost (11:00), ADP (14:15), EIA (16:30).
- CFTC COT (Socrata API) – podatki 24. 11. 2026, objava 30. 11. 2026, prenos 2. 12. ≈12:00.
- Arhiv o intervenciji: Nation Thailand / The Standard HK (april–julij 2026, prek WebSearch).
- ❓ Ni dostopno: US 2Y/10Y za 2. 12. (FRED in Treasury nista uspela; donosi 1. 12. iz Reutersa), EU banke 1. 12., CNY/CNH, OAS razmik HY, tokovi ETF za zlato, OIS/€STR za ECB.
