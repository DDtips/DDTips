# SA – jutranji sentiment in celoten trg, petek 4. 12. 2026

Pripravljeno: 4. 12. 2026 ≈11:15 CET (`date` ob začetku: Fri Dec 4 10:57 CET) · zadnji podatki: `data/ohlc/2026-12-04/` (dnevne sveče zajete 07:27 UTC, urne do 09:00–09:48 UTC = 10:00–10:48 CET; `obresti.json` 09:57 UTC s podatki US Treasury za 3. 12.) · novice `data/novice/2026-12-03/04.jsonl` do ≈10:42 CET · CFTC COT 24. 11. 2026 (preverjeno na CFTC Socrata ob ≈11:05 CET: novejšega ni) · SENČNI NAČIN
Okno London (09–11) je mimo. Velja še okno New York 14:00–16:00 CET, a NFP in kanadski LFS sta ob **14:30 CET**, zato do ≈14:45 ne predlagamo ničesar.

## Za Dejana (po domače)
Včeraj je bitcoin v nekaj urah izgubil več kot desetino vrednosti, ker so velika tehnološka podjetja opozorila, da bi lahko nova tehnologija zlomila njegovo šifriranje. Del denarja je takrat odtekel v zlato in srebro, ki sta močno zrasla, a ponoči sta skoraj vse vrnila. To kaže, da je šlo bolj za kratek beg in zapiranje stav kot za trajen nakup. Danes zjutraj se je strah preselil na tehnološke delnice (poročilo, da OpenAI zasluži manj od načrtov), azijske borze so padle, dolar pa je še vedno najmočnejši v skoraj dveh letih. Avstralski in novozelandski dolar sta danes najšibkejša. Avstralski je padel pod mejo 0,6600, ki smo jo vnaprej določili kot znak, da se prodajna zgodba vrača, a ga je hkrati prodalo že rekordno veliko vlagateljev, zato bi ga šibko ameriško poročilo o zaposlovanju ob 14:30 lahko hitro dvignilo. Pred tem poročilom ne vstopamo nikamor.

## Povzetek za stran
- **Režim: MEŠANO z nagibom v RISK-OFF.** 3. 12. je bil šok omejen na kripto (bitcoin −10,4 %), ameriške delnice so ostale ravne (S&P 500 +0,06 %), VIX je zaprl pri 18,46. Danes se je strah razširil na AI delnice: Nikkei −2,7 %, Hang Seng −1,3 %, VIX 21,0 (+14 %), baker −1,7 %, srebro −5,4 %.
- **Dolar je zatočišče in obrestna stava hkrati:** DXY 105,22 (21-mesečni vrh) raste tudi ob rastočem VIX. Jen in frank ne zaščitita (USDJPY 161,0, USDCHF 0,8539), zlato pada skupaj z delnicami.
- **Zlato (+2,7 % → −3,2 %):** nakup 3. 12. ni bil trajen. Spot 3640 je spet pod prebito cono 3685–3701. Diagnoza: (3) zapiranje pozicij in likvidacija, ne sprememba pričakovanj (SOFR krivulja nespremenjena). Tokov ETF ne morem potrditi.
- **AUD (−1,1 % na 0,6559):** prvič pod 0,6600, prodaja se je vrnila skupaj z azijskim risk-offom, padcem bakra in pričakovanjem dolge pavze RBA. »Izčrpanost« prodajalcev ni dokazano končana, saj je COT star (24. 11.).
- **Pred NFP (14:30):** Fed +25 bt 9. 12. je skoraj v celoti vračunan, nadaljnji dvig do pomladi delno (SOFR jun. 27 4,775 %). Močni podatki 3. 12. (zahtevki 181 tis., ISM storitve 55,8) obrestnih pričakovanj niso več premaknili. **Asimetrija:** šibek NFP bi dolar bolj prizadel kot močan pomagal.
- **Kaj bi spremenilo pogled:** NFP < 50 tis. ali brezposelnost ≥ 4,2 % (pokrivanje kratkih EUR/GBP/AUD), intervencija MoF, nadaljnji padec AI delnic v NY (to bi iz dolarja naredilo »tip E«, kjer pridobita jen in obveznice).

---

## 1. Režim: MEŠANO → nagib RISK-OFF (zaključek najprej)

**Zaključek:** 3. 12. je bil **lokaliziran šok** (kripto) ob jastrebjih ameriških podatkih. Delnice so ga absorbirale, Nasdaq je celo pridobil. 4. 12. se je strah prenesel v **AI delnice v Aziji** (Nikkei je z vrha seje 62 158 padel na 59 750), VIX je skočil na 21. Dolar raste ob rastočem VIX, kar pomeni, da je dolar zdaj **obrestni dolar in zatočišče hkrati**. To je najmočnejša možna kombinacija za USD, a tudi najbolj natrpana pred NFP.

Hitri test režima (izračun iz `data/ohlc/2026-12-04`, 20 trg. dni 4. 11.–3. 12., DEJSTVO):
| Par | Korelacija | Pomen |
|---|---|---|
| S&P 500 – Δ US10Y | **+0,46** | obveznice ob padcu delnic ščitijo (rastni/AI strah, ne inflacijski) |
| zlato – S&P 500 | **+0,49** | zlato se giblje kot tvegano sredstvo (likvidnost), ne kot zatočišče |
| zlato – DXY | −0,02 | običajne inverzne zveze ni |
| zlato – bitcoin | +0,11 | v 20 dneh ni skupnega gibanja, zato 3. 12. ni »dvojček« kripta |
| AUD – S&P 500 / – baker | +0,58 / +0,47 | AUD trguje kot tvegano sredstvo in kovina |
| bitcoin – Nasdaq 100 | +0,58 | kripto je del AI/tehnološkega kompleksa |

**VIX-pravilo (spomin 2. 12.):** 3. 12. dopoldne: USD↓ + VIX↑ (na 21,87) + donosi ↓7 bt → kratek trenutek »tipa E« (strah iz ZDA, dolar izgubi). 3. 12. popoldne po ISM in zahtevkih: USD↑ + VIX↓ = obrestni dolar. 4. 12.: **USD↑ + VIX↑** = dolar kot zatočišče. Isti teden kaže vse tri vloge dolarja, zato je treba vlogo preveriti vsak dan posebej.

## 2. Tabela celotnega trga

Δ 3. 12. = zaprtje 3. 12. proti zaprtju 2. 12. »Zdaj« = zadnja urna sveča (UTC v oklepaju), Δ proti zaprtju 3. 12. Viri: Twelve Data (spot FX, spot zlato), Yahoo (indeksi, DXY, donosi ^TNX/^FVX/^TYX/^IRX, terminske CL/BZ/NG/HG/SI/GC/ZT/SR3, ETF, BTC-USD), zajem 07:27 in 09:48 UTC.

| Trg | Zaprtje 3. 12. | Δ 3. 12. | Zdaj (4. 12.) | Δ danes | Opomba |
|---|---|---|---|---|---|
| S&P 500 | 7405,98 | +0,06 % | ❓ terminske ni v zajemu | – | FXStreet 08:37: terminske Dow »dip« |
| Nasdaq 100 | 27 611 | **+0,89 %** | ❓ | – | Reuters 18:30: »Chips lift Nasdaq« |
| Dow | 51 157 | −0,20 % | ❓ | – | |
| Russell 2000 | 2778,7 | −0,09 % | – | – | |
| DAX | 25 813 | +0,04 % | 25 862 (09:33) | **+0,19 %** | Evropa se drži, Bundi rastejo |
| Euro Stoxx 50 / FTSE 100 | 6221,0 / 10 926,5 | +0,17 % / +0,02 % | ❓ | – | STOXX 600 »slightly higher«, finance dol (Reuters) |
| Nikkei 225 | 61 610 | +1,61 % | 59 945 (zaprtje 4. 12.) | **−2,70 %** | vrh seje 62 158 → dno 59 748 |
| Hang Seng / Shanghai | 22 537 / 3664,0 | −0,56 % / −0,10 % | 22 245 / 3618,7 | **−1,29 % / −1,24 %** | |
| VIX | 18,46 | +0,4 % (vrh 21,87) | **21,00** (09:33) | **+13,8 %** | |
| US 2Y (Treasury) | 4,86 % | 0 bt | ❓ | – | 5 dni +25 bt |
| US 5Y / 10Y / 30Y (Yahoo) | 4,923 / 5,076 / 5,418 % | +0,4 / 0 / −0,7 bt | ❓ | – | WSJ 08:10: »yields decline« |
| US 3M | 4,213 % | −0,2 bt | – | – | |
| US 10Y realni (TIPS) / breakeven | 2,95 % / 2,13 % | +4 / −3 bt | – | – | US Treasury, 3. 12. |
| 2Y terminska (ZT) | ≈101,68 (1H 21:00) | ≈ ravno | 101,69 (09:38) | ≈ 0 | |
| SOFR dec. 26 / mar. 27 / jun. 27 | 4,31 / 4,61 / 4,775 % | – | 4,3075 / 4,61 / 4,775 % (09:32) | ≈ 0 | jun. 27 2. 12. 10:00 UTC: 4,755 % |
| Banke ZDA (XLF) | 56,60 | **−1,07 %** | – | – | |
| Regionalne banke (KRE) | 67,02 | **−2,09 %** | – | – | 3. dan zapored dol |
| HY krediti (HYG) | 76,33 | 0,00 % | – | – | kreditnega stresa ni |
| Dolge obveznice (TLT) | 79,87 | +0,09 % | – | – | |
| EU banke (EXV1) | ❓ (zadnja sveča 2. 12.: 38,80) | ❓ | – | – | ❓ PODATEK NI DOSTOPEN |
| WTI | 84,36 | **−3,02 %** | 82,73 (09:38) | **−1,93 %** | pod 200-dnevnim povprečjem (FXStreet) |
| Brent | 92,94 | −2,51 % | 90,92 (09:38) | −2,17 % | |
| Zemeljski plin | 3,659 | +3,01 % | 3,656 | −0,1 % | |
| Baker | 5,618 | +0,52 % | 5,522 (dnevna 05:00) | **−1,71 %** | vrh 5,70 → padec |
| Srebro | 45,93 | **+3,82 %** | 43,46 (09:38) | **−5,38 %** | vrh 46,42 |
| Zlato spot | 3761,17 | **+2,67 %** | 3639,99 (09:00) | **−3,22 %** | vrh 3776,15, dno danes 3634,5 |
| Zlato GC (terminska) | 3770,9 | +2,48 % | 3662,3 | −2,88 % | ne mešam s spotom |
| Bitcoin | 52 761 | **−10,37 %** | 50 635 (09:48) | −4,03 % | dno 3. 12. 50 785, danes ≈50 020 |
| DXY | 105,04 | +0,19 % | **105,22** (09:38) | +0,17 % | vrh 105,26 = 21-mes. vrh |
| EURUSD | 1,0822 | −0,16 % | 1,0803 | −0,18 % | dno 1,0801 (najnižje od apr. 2025) |
| GBPUSD | 1,2979 | −0,28 % | **1,2926** | −0,41 % | 20-mes. dno |
| USDJPY | 160,68 | −0,08 % (dno 160,19) | 161,04 | +0,22 % | po Katayama–Bessent |
| USDCHF | 0,8515 | +0,27 % | 0,8539 | +0,28 % | CHF ni zatočišče |
| USDCAD | 1,4262 | +0,22 % | 1,4284 | +0,15 % | |
| AUDUSD | 0,6630 | −0,18 % | **0,6559** | **−1,07 %** | dno 0,6555 |
| NZDUSD | 0,5395 | −0,63 % | **0,5364** | −0,57 % | 17-letno dno |
| AUDJPY / EURAUD / AUDNZD | 106,53 / 1,6323 / 1,2289 | −0,27 / +0,03 / +0,44 % | 105,56 / 1,6477 / 1,2223 | −0,91 / +0,94 / −0,54 % | AUD najšibkejši |
| EURGBP / EURCHF | 0,8338 / 0,9213 | +0,12 / 0 % | 0,8359 / 0,9224 | +0,25 / +0,12 % | |

Razvrstitev danes (spot, do ≈10:00 CET): **USD > CHF ≈ JPY ≈ EUR > CAD > GBP > NZD > AUD**.

## 3. Pripoved: kaj je bil včeraj glavni tok in kaj se je obrnilo ponoči

### 3. 12. – tri zgodbe v enem dnevu
1. **Kripto šok (DEJSTVO):** CNBC/MarketWatch (3. 12. 11:48–14:13 CET): NSA je izdala opozorilo glede šifriranja, Anthropic, Microsoft in OpenAI pa so pozvali k prehodu na post-kvantno šifriranje. Bitcoin je padel s ≈58 600 (07:00 CET) na ≈52 400 (12:00 CET), dno dneva 50 785 (Yahoo). Kibernetske delnice so zrasle, Strategy (Saylor) je močno padel pod nabavno ceno (CNBC 17:07). CoinDesk (07:45) je del padca že pred tem pripisal »govorom o 50 bt Feda«. Iranska CB je zamrznila dvige na 8 kripto borzah (Crypto Briefing 15:32).
2. **Zlato in srebro gor:** zlato spot se je dvignilo s ≈3660 (08:00 CET) na 3738 (11:00) in vrh 3776 (≈14:00). Večji del dviga je nastal **10:00–14:00 CET**, ko je padal bitcoin, VIX skočil na 21,87, ameriški 10Y pa se je vrnil za ≈7 bt (FXStreet 12:14) in dolar je popustil. Po ISM storitvah (55,8 proti 54,5, 16:00) in zahtevkih (181 tis., najnižje od 1969, DOL 14:30) se je dolar vrnil nad 105, zlato pa je ostalo visoko (3740–3760).
3. **Ameriške delnice:** po padcu pred odprtjem (Huang pred senatom) so zaprle ravno: S&P +0,06 %, NDX +0,89 % (čipi), banke dol (KRE −2,1 %). Reuters 22:18: »Stocks rise, bitcoin tumbles on encryption worries«.

### 4. 12. ponoči – obrat
- **AI strah se je razširil v delnice (DEJSTVO):** CNBC 10:32 CET: »Neocloud stocks plunge as WSJ reports OpenAI fourth-quarter revenue weakness«. Investing/Reuters 07:18: »Stocks drop as AI jitters return, bitcoin extends fall on encryption fear«. Nikkei se je obrnil ≈04:00 CET z vrha 62 158.
- **Zlato** je padlo s 3750 (02:00 CET) na 3632 (08:00 CET), srebro s 46,3 na 43,2, baker s 5,70 na 5,52, bitcoin pa na ≈50 000. **Vse kovine so padle skupaj s kriptom in azijskimi delnicami, medtem ko je DXY rasel s 105,05 na 105,26.**
- **Bundi** rastejo proti 3. zaporednemu tedenskemu dobičku (Reuters 10:00 »on AI selloff, payrolls caution«). Ameriški donosi padajo (WSJ 08:10), SOFR krivulja pa je ravna, kar pomeni, da se Fedova pot ne spreminja.

### Potrjeni tokovi proti hipotezam
| Trditev | Status | Vir |
|---|---|---|
| CB so oktobra kupile ≈40 t zlata | **DEJSTVO** (mesečni podatek, ne 3. 12.) | WGC (3. 12. 09:59), GoldSilver |
| Turška CB: največji tedenski padec fizičnega zlata od marca, 7 mrd $ swapov FX–zlato | **DEJSTVO** (naslov) | TradingView/Reuters 3. 12. 12:34, 13:43 |
| Stroški zavarovanja dolarja na 8-mesečnem vrhu, enotedenska implicirana vol. > 8 % | **DEJSTVO** (naslov, številke ❓) | Bloomberg 3. 12. 10:52; BigGo 12:55 |
| Opcijski trgovci kupujejo bikovske stave na delnice za konec leta | **DEJSTVO** (trditev Susquehanne) | CNBC 4. 12. 05:57 |
| »Rotacija iz kripta v zlato« | **INTERPRETACIJA analitikov** (TD Securities, CNBC, FXStreet) – brez podatka o tokovih | tmgm/TD 15:44; CNBC 15:40 |
| Tokovi zlatih ETF (GLD, IAU), premija SGE, CME marže | ❓ PODATEK NI DOSTOPEN | WebSearch ni dal zadetkov za december 2026 |
| Odlivi iz bitcoin ETF 3. 12. | ❓ PODATEK NI DOSTOPEN | |

### Razlage tokov (HIPOTEZE) – kdo, zakaj zdaj, mora ali hoče, kam, kako potrditi
1. **Prodaja bitcoina:** kupci kripta z vzvodom (trajne terminske pogodbe) so morali zapirati pozicije, ko je cena prebila 56–55 tis. (»mora«, likvidacije). Dolgoročni imetniki pa so prodajali zaradi novega tveganja v samem sredstvu (»hoče«, tveganje šifriranja). Kapital gre v gotovino in dolar, ne nujno v zlato. **Potrditev:** podatki o likvidacijah na kripto borzah ❓, odlivi iz ETF ❓, Strategy (MSTR) kot merilo stresa.
2. **Nakup zlata 3. 12. dopoldne:** (a) diskrecijski makro skladi in CTA so ob padcu donosov in šibkejšem dolarju kupovali, cena je prebila 3700 (SocGen: »preboj nad 3700 odpre 3840«), kar je sprožilo zapiranje kratkih (»mora«, stop naročila nad 3701). (b) Del kupcev je zamenjal »digitalno zlato« za fizično (»hoče«, zgodba). Zlato je kapital privabilo **zaradi zgodbe**, ne zaradi obresti. **Potrditev:** COT za 8. 12. (objava 11. 12.): rast bruto kratkih ali padec OI upravljanega denarja = zapiranje kratkih; ETF prilivi ❓.
3. **Prodaja zlata 4. 12. ponoči:** ko se je strah razširil iz kripta v AI delnice, so imetniki z izgubami (kripto, AI) prodajali, kar je bilo v dobičku in likvidno: zlato in srebro po skoku 3. 12. Možno je tudi, da so kupci z vzvodom po neuspehu nad 3776 zapirali pozicije. To je klasičen vzorec »prodaj zmagovalca, da pokriješ poraženca« (»mora«). Ta tip je bil razložen 1. 12., danes ga vidimo v manjšem obsegu. Kapital gre v dolar (DXY↑) in Bunde. **Potrditev:** zlato pada skupaj z delnicami in kriptom ob rastočem dolarju (✅ izpolnjeno), ETF odlivi ❓, COT ❓.
4. **Dolar:** kupujejo ga (a) obrestni trgovci po močnih ISM/zahtevkih in (b) globalni vlagatelji kot zatočišče. Hkrati so stroški zavarovanja na 8-mesečnem vrhu. **Hipoteza:** tuji imetniki ameriških sredstev kupujejo zaščito pred padcem dolarja okoli NFP in Feda (zavarovanje = prodaja USD v terminu). Dražja zaščita kaže, da je povpraševanje po njej veliko, torej je **prenatrpan dolar zavarovan, ne pa odprodan**. Potrditev: nadaljnji podatki Bloomberg o tveganih obratih (risk reversals) ❓.

## 4. Diagnoza gibanja (§14 B)

### A. Zlato: +2,67 % (3. 12.) in −3,22 % (4. 12.)
| Kandidat | Dokazi za | Dokazi proti |
|---|---|---|
| (1) tehnični pullback | padec se je ustavil pri ≈3632, nad nočnim dnem 2. 12. (3571) | premik ±3 % v 24 urah je prevelik za navaden pullback |
| (2) kratkoročna sprememba sentimenta | 3. 12.: skok sovpada s padcem bitcoina, VIX 21,9 in −7 bt v 10Y | sentiment se je obrnil v manj kot 24 urah |
| **(3) likvidacija/zapiranje pozicij** | 4. 12.: zlato, srebro (−5,4 %), baker (−1,7 %), bitcoin in Nikkei padajo **skupaj** ob DXY↑. Korelacija zlato–S&P +0,49. Rast 3. 12. je prebila 3701 (stop naročila kratkih), nato je cena padla nazaj pod 3685, kar je vnaprej zapisano merilo za zapiranje kratkih (sprememba XAUUSD 3. 12. 14:50) | brez ETF/COT podatkov ne vemo, kdo je prodajal ❓ |
| (4) sprememba tržnih pričakovanj | – | SOFR jun. 27 4,755 → 4,775 %, dec. 26 nespremenjen. Realni 10Y +4 bt na 2,95 % je premajhen premik za 3 % |
| (5)/(6) sprememba biasa ali razveljavitev zgodbe | – | fundament (realne mere, DXY) se ni premaknil |

**Razvrstitev: (3) likvidacija/zapiranje pozicij** (zaupanje NIZKO–SREDNJE). Dvig 3. 12. = (2)+(3) (beg iz kripta in zapiranje kratkih nad 3701), padec 4. 12. = (3) (prodaja likvidnih zmagovalcev ob razširitvi strahu in krepitvi dolarja). Iz podatkov **ne morem ločiti** med »zlato prodajajo zaradi pokritja izgub drugje« in »kupci zgodbe 3. 12. so obupali«. Oboje je (3). **Kaj bi spremenilo razvrstitev:** zlato ob šibkem NFP hitro nazaj nad 3701 in vztraja z ETF prilivi → (2)/(5). Zlato pod 3571 ob nespremenjenih obrestih → zgodba BEARISH se vrne (bias).

### B. AUD: −1,07 % (0,6630 → 0,6559)
| Kandidat | Dokazi za | Dokazi proti |
|---|---|---|
| **(2) kratkoročna sprememba sentimenta (risk-off v Aziji)** | Nikkei −2,7 %, HSI −1,3 %, Shanghai −1,2 %, baker −1,7 %, AUDJPY −0,9 %. Korelacija AUD–S&P +0,58, AUD–baker +0,47. Padec se je začel ob ≈05:00–06:00 CET skupaj z Nikkeijem | – |
| **(4) sprememba pričakovanj (RBA)** – delno | FXStreet 08:36: »Hopes of RBA's extended pause weakens AUD«. StanChart: RBA 8. 12. drži 4,85 %. AUDNZD −0,54 % kaže, da je del padca specifičen za AUD | **❓ ni OIS/ASX podatka**, sprememba vračunanosti RBA ni izmerjena |
| (3) likvidacija | – | COT pravi, da so kratki že rekordni. Nove dolge pozicije, ki bi jih likvidirali, verjetno niso velike (predpostavka) |
| (1) pullback | – | preboj 0,6600, kjer je bila podpora dvakrat zadržana (2. in 3. 12.) |

**Razvrstitev: (2) + delno (4)** (zaupanje SREDNJE za (2), NIZKO za (4)). **Ali je »izčrpanost« prodaje končana?** Odgovor je **delno da, a nepreverjeno.** Pogoj iz teze (»1H zaprtje pod 0,6600«) je izpolnjen (1H zaprtja 0,6575 in 0,6559). Sprožilec ni bil slab avstralski podatek, ampak globalni risk-off in baker. Odpornost AUD 1.–3. 12. je bila verjetno pokrivanje v okolju risk-on in je minila z risk-onom. **Pozicioniranje se ni spremenilo** (COT 24. 11.: −184,8 tis. nekomerc., upravljavci premoženja −177 tis.). Gorivo za ostro pokrivanje ostaja, ob šibkem NFP ali jastrebji RBA (8. 12.) je odboj na 0,6600–0,6650 hiter. **Kaj bi spremenilo razvrstitev:** COT danes ob 21:30 (stanje 1. 12.): če so se kratki zmanjšali za > 15 tis., je del gneče že izpraznjen, kar govori v prid nadaljevanja padca.

## 5. COT (CFTC)

**Zadnje dostopno: stanje torek 24. 11. 2026, objava pon. 30. 11. (praznik).** Preverjeno na CFTC Socrata (Legacy `6dca-aqww`, max datum = 2026-11-24) 4. 12. ≈11:05 CET. **Naslednja objava: danes, pet. 4. 12. ob 21:30 CET (podatki na torek 1. 12.)**, torej po NFP. ⚠️ Podatki so pred ISM/JOLTS (1. 12.), pred skokom DXY nad 105 in pred kripto šokom. Pozicije za čas šoka bo pokazal šele COT 11. 12. (stanje 8. 12.).

| Trg | Nekomerc. neto (Legacy) 24. 11. | Δ teden | TFF vzvodni skladi | TFF upravljavci premoženja | Branje |
|---|---|---|---|---|---|
| EUR | −122 904 | +19 806 | −56 223 | **+150 562** | kratki so špekulativni, strukturni denar je dolg; pokrivanje se je začelo |
| GBP | ❓ (Legacy ni zajet) | – | +26 908 | **−99 106** | kratki so pri upravljavcih (počasen denar) |
| JPY | **+139 718** (neto dolgo jen) | +23 401 | −7 682 | +90 546 | dolgi v jenu so v izgubi ob 161 – asimetrija v obe smeri |
| AUD | **−184 828** (rekord serije od jan. 2025) | −2 768 | +35 980 | **−177 281** | najbolj enostranska pozicija v FX |
| NZD / CAD / CHF | – | – | −21 072 / −71 797 / −16 802 | −51 610 / +8 991 / −9 554 | |
| Zlato (upravljani denar) | +101 411 | −1 531, OI −34 271 | | | že pred 3. 12. so se pozicije zmanjševale |

**USD pozicioniranje (INTERPRETACIJA):** kratke pozicije v EUR (špekulanti), GBP, AUD, NZD in CAD (vzvodni) pomenijo implicitno **dolgo pozicijo v USD v vseh valutah razen v JPY**. DXY je v 6 zaporednih tednih (Reuters 4. 12.: »sixth weekly gain«), EUR in GBP pa sta padla 7 dni zapored (BigGo/Reuters 4. 12.). Pozicija se je od 24. 11. verjetno še povečala (predpostavka, potrditev danes ob 21:30). Ameriški indeks USD (ICE DX) v COT ❓ ni zajet.

## 6. Kaj je vračunano pred NFP (14:30 CET) in kje je asimetrija

**Konsenz (DEJSTVO, različni viri):** NFP +86 tis. (CNBC 3. 12. 22:28), +90 tis. (FXStreet 4. 12. 10:30), prejšnji +165 tis. Brezposelnost 4,1 % (SocGen, Danske). Razpon napovedi: Danske 85 tis., SocGen 130 tis.
**Signali pred podatkom (DEJSTVO):** ADP 2. 12. šibkejši od pričakovanj (FXStreet, številka ❓), zahtevki 181 tis. (najnižje od 1969, DOL 3. 12.), ISM storitve 55,8 (9-mesečni vrh). Komponenta zaposlovanja v ISM storitvah se je vrnila pod 50 (Commerzbank 4. 12. 07:49).

**Vračunanost Feda:**
- **DEJSTVO:** Reuters anketa: vseh 93 ekonomistov pričakuje dvig 9. 12., večina še enega (povzeto po Startup Fortune 4. 12. 02:50). Citi: +25 bt dec. in jan. (BigGo 3. 12.). BofA: trije zaporedni dvigi.
- **DEJSTVO (zadnji preverjeni FedWatch, 1. 12. zvečer, Reuters):** +25 bt 90,5 %, +50 bt 9,4 %. **Današnji FedWatch: ❓ PODATEK NI DOSTOPEN** (WebSearch brez zadetka).
- **DEJSTVO (SOFR, Yahoo 09:32 UTC):** dec. 26 4,3075 % (nespremenjeno od 2. 12.), mar. 27 4,61 %, jun. 27 4,775 %. **INTERPRETACIJA:** za obdobje mar.–jun. 2027 je vračunanih ≈30 bt nad decembrskim četrtletjem, kar pomeni še en dvig do pomladi in del naslednjega. Močni podatki 3. 12. (zahtevki, ISM) krivulje **niso premaknili**: trg je dobre podatke že vračunal.
- **GOVORICA/MNENJE:** »50 bt, če NFP močno preseže« (BigGo 02:35, neimenovan »Wall Street veteran«). »The Fed Is Not About to Shock You With 50 bp« (Money Morning). Trump: Fed naj zniža obresti, Warsh ga je poklical (Reuters 3. 12. 20:57). To je politični pritisk, ne signal Feda.

**Asimetrija (INTERPRETACIJA):**
| Scenarij | Kaj vračunano dovoli | Pričakovana reakcija |
|---|---|---|
| Močan NFP (≥ 150 tis., plače ≥ 0,4 % m/m) | dvig 9. 12. je že v ceni. Za premik potrebuje 50 bt ali več dvigov 2027 (SOFR jun. 27 > 4,85 %) | USD gor, a **omejeno** (prenatrpana pozicija, dražja zaščita). Najbolj ranljivi: JPY (MoF pri 162?), AUD, NZD |
| V skladu (60–120 tis., 4,1 %) | ne spremeni ničesar | »sell the fact« pred vikendom: blag popravek USD, pokrivanje EUR in GBP |
| **Šibek (< 50 tis. ali brezposelnost ≥ 4,2 %)** | pot 2027 se skrajša (SOFR jun. 27 pod 4,65 %) | **največja reakcija:** pokrivanje kratkih EUR/GBP/AUD, USDJPY dol (dolgi v jenu dobijo potrditev + MoF), zlato gor |

**Zakaj je NFP zdaj ključen (kanal):** po spominu (S7) je jeseni 2026 vodil trg dela (plače, revizije). Fed dviguje v rast, zato je edino vprašanje, ali trg dela podpira **več** dvigov v 2027. Ob tem lahko AI šok (»Nvidia's financing unwind = dva dviga«, Apollo/Sløk) postane drugi kanal: če delnice v NY nadaljujejo padec, se vrne »tip E« (strah iz ZDA), v katerem dolar izgubi vlogo zatočišča (november 2026).

## 7. Geopolitika s kanalom prenosa
- **Iran/Hormuz:** grožnja Irana z napadi na energetsko infrastrukturo v regiji (CNBC 3. 12. 06:43), prestreženi hutijski izstrelek nad Rijadom (Reuters 4. 12. 02:12). **Kljub temu nafta pada** (WTI −3 % in −1,9 %). FXStreet: »supply surplus counters geopolitical risks«. **Kanal:** geopolitična premija se izčrpava (spomin VF-100/105: trg reagira le še prek nafte). Nižja nafta pomeni nižja inflacijska pričakovanja (10Y BE −3 bt), kar je manj podpore CAD in NOK, za JPY in EUR pa olajšanje (pogoji menjave), ki ga dolar zaenkrat prekrije.
- **ZDA–Japonska:** Katayama in Bessent sta 3. 12. »dogovorila tesno koordinacijo«, Katayama obljublja »odločno ukrepanje proti prekomernim gibanjem« (Reuters/FXStreet 3. 12. 15:57, 4. 12. 02:39). Reakcija: USDJPY je padel na 160,19, nato se je vrnil na 161,0. **INTERPRETACIJA:** ameriški blagoslov pomeni, da je intervencija politično lažja. Grožnja brez dejanja pa, enako kot aprila 2026, trend upočasni, ne obrne (spomin VF-153/177).
- **Nvidia/Senat:** obe stranki sta Huanga kritizirali, napovedane so dodatne preiskave in sodni pozivi (CNBC/MarketWatch 3.–4. 12.). Kanal: AI delnice → S&P (≈40 % izpostavljenosti AI po MarketWatch) → apetit po tveganju → AUD, NZD, kripto.
- **Kvantno/šifriranje:** novo tveganje, specifično za kripto (in kibernetsko). Kanal v FX je šibak, razen prek splošnega apetita po tveganju.

## 8. Kaj je vračunano in kje je tveganje presenečenja
- **USD:** vrh vračunanosti (Fed 9. 12. ≈ v celoti, nadaljnji dvig v 2027 delno), pozicija prenatrpana, zaščita draga. Tveganje presenečenja je **navzdol** (šibek NFP), skrito tveganje pa navzgor (50 bt).
- **EUR:** dvig ECB 17. 12. »vračunan« (FXStreet 3. 12., Rehn, Stournaras), EUR pa vseeno pada. Vzorec VF-261: dvig v šibko gospodarstvo valute ne podpre. Cene proizvajalcev v EA +13,1 % y/y (FXStreet 3. 12.) so jastrebje tveganje za ECB 2027.
- **GBP:** Bloomberg 4. 12. 09:30: »pre-Christmas BoE hike comes into focus«. Če se to okrepi, je GBP pri 20-mesečnem dnu kandidat za presenečenje navzgor (❓ vračunanost BoE ni izmerjena).
- **JPY:** MoF ima ameriški blagoslov, špekulanti so dolgo v jenu. Ob šibkem NFP in posegu je lahko premik oster.
- **AUD:** RBA 8. 12. (»hold« po StanChart). Rekordni kratki pomenijo, da bi jastrebje presenečenje dalo ostro pokrivanje.
- **Zlato:** po neuspehu nad 3776 je sentiment zgodbe »kripto → zlato« ranjen. Šibek NFP je edini kratkoročni katalizator navzgor.
- **Delnice:** opcijski trg stavi na rast ob koncu leta (Susquehanna). Ob AI šoku je to gorivo za hitrejši padec (zapiranje klicnih opcij). Hipoteza.

## 9. Sentiment relevantnih valut proti biasu (BIAS.md 2. 12.)

| Valuta | Kratkoročni sentiment (4. 12.) | Bias (dnevni/tedenski) | Ujemanje |
|---|---|---|---|
| USD | MOČNO BULLISH (zatočišče + obresti, 21-mes. vrh) | BULLISH | ✅ – opozorilo: prenatrpano pred NFP |
| EUR | BEARISH (7 dni dol, 20-mes. dno) | BEARISH | ✅ – ob šibkem NFP najostrejše pokrivanje |
| GBP | BEARISH (20-mes. dno, šibkejši od EUR) | NEVTRALNO | `⚠️ NEUJEMANJE` (sentiment slabši od biasa, BoE bi lahko obrnila) |
| JPY | BEARISH proti USD, mešan v križnih parih (AUDJPY −0,9 %) | NEJASNO | `⚠️ NEUJEMANJE` ostaja (MoF + ameriški blagoslov) |
| CHF | BEARISH (ne deluje kot zatočišče, SNB 0 % do 2028 – Nomura) | NEVTRALNO | `⚠️ NEUJEMANJE` blago – CHF slabši od biasa |
| CAD | NEVTRALNO–BEARISH (nafta dol) | NEVTRALNO | ✅; LFS danes ob 14:30 |
| AUD | **BEARISH** (risk-off, baker, RBA pavza, pod 0,6600) | BEARISH (tedenski), NEJASNO (dnevni) | **Sentiment se je poravnal z biasom.** `⚠️ NEUJEMANJE` z dnevnim NEJASNO; pozicioniranje ostaja proti (rekordni kratki) |
| NZD | BEARISH (17-letno dno) | NEJASNO | ⏸️ RBNZ 9. 12. |
| XAUUSD | BEARISH–NEVTRALNO (likvidacija, nazaj pod 3685) | BEARISH (tedenski) / NEJASNO (dnevni) | ✅ s tedenskim. Dvig 3. 12. ni spremenil biasa |

**Za ideje:**
- **K1 EURUSD ↓ (👀):** sentiment podpira, cena (1,0803) je ≈100 pipov pod cono 1,0900–1,0990. Odboj v cono bi verjetno prišel samo s šibkim NFP. Takrat pa je vprašanje, ali je to pullback ali začetek obrata (SOFR jun. 27 pod 4,65 % → K1 pogoj pade).
- **K2 AUDUSD ↓ (⏸️):** pogoj vrnitve zgodbe (1H < 0,6600) je izpolnjen, a brez avstralskega sprožilca in z rekordnimi kratkimi. Sentiment ne priporoča lova pri 0,6559. Če po NFP pride odboj na 0,6600–0,6630 (prebita podpora) in tam zastane, je to tehnično vprašanje za TA. **Pred RBA (8. 12.) pozor:** jastrebje presenečenje bi bilo najostrejši možni sprožilec pokrivanja.
- **XAUUSD (⏸️):** po §14 B ni razloga za spremembo. Tehnično se je cena vrnila pod 3685, kar po vnaprej zapisanem merilu pomeni, da je bila rast »verjetno zapiranje kratkih«.

## 10. Predlogi ocenljivih napovedi (za `journal/napovedi/`, oblika README)

| ID | Instrument | Napoved | Horizont | p | p0 | Razlogi | Ovrže jo | Naivna osnova |
|---|---|---|---|---|---|---|---|---|
| 2026-12-04/SA-01 | XAUUSD spot | D1 zaprtje 4. 12. (Twelve Data, sveča 00:00 UTC) **pod 3685,0** | 4. 12. do zaprtja | 0,70 | 0,60 | likvidacija, DXY na vrhu, SOFR nespremenjen; za vrnitev nad 3685 je potreben šibek NFP | D1 zaprtje ≥ 3685,0 | cena ob napovedi 3640, NFP ±1–1,5 % |
| 2026-12-04/SA-02 | AUDUSD | D1 zaprtje 4. 12. (Twelve Data) **pod 0,6600** | 4. 12. do zaprtja | 0,65 | 0,60 | risk-off, baker dol, RBA pavza. Rekordni kratki zmanjšajo verjetnost | D1 zaprtje ≥ 0,6600 | cena 0,6559, 41 pipov do meje |
| 2026-12-04/SA-03 | AUD (COT) | Legacy nekomerc. neto AUD na 1. 12. (objava 4. 12. 21:30) **manj kratko kot −184 828** | objava 4. 12. | 0,60 | 0,50 | AUD je 1. in 2. 12. pridobil ob risk-onu, kar kaže na pokrivanje (hipoteza 2. 12.) | neto ≤ −184 828 | brez informacije 50 % |

Podatki ob napovedi: `data/ohlc/2026-12-04` (Twelve Data 1H 09:00 UTC – IZM), COT 24. 11. (IZM), vračunanost RBA ❓, ETF tokovi ❓.

## Kaj se lahko iz tega naučimo – rotacija ali likvidacija? (raven 2, nadgradnja teme 1. 12.)
Ko neko sredstvo doživi šok (3. 12. kripto), mediji takoj ponudijo zgodbo »denar beži v zlato«. Gre za dva različna mehanizma, ki na prvi dan izgledata enako, drugi dan pa se razideta:
- **Rotacija (»hoče«):** vlagatelj proda bitcoin, ker je izgubil zaupanje v sredstvo, in kupi zlato kot nadomestek. Takšen nakup je **vztrajen**: zlato se drži tudi naslednje dni, pojavijo se prilivi v zlate ETF, zlato zdrži tudi ob močnejšem dolarju.
- **Zapiranje kratkih in momentum (»mora«):** cena prebije vidno raven (3701), kratki morajo kupiti, CTA sledijo. Takšen nakup **izzveni v 24–48 urah**, ko ni več prisilnih kupcev.
- **Likvidacija (»mora«, tema 1. 12.):** ko se strah razširi (danes AI delnice), vlagatelji z izgubami prodajo, kar je v dobičku in likvidno. Zlato in srebro sta bila po 3. 12. točno to. Zato padeta **skupaj** z delnicami in kriptom, dolar pa raste.

**Test za Dejana (uporabno vsak dan):** naslednje jutro poglej tri stvari. (1) Ali je sredstvo obdržalo vsaj polovico dviga? Zlato ga ni (vse vrnilo in še več). (2) Ali se giblje z zatočišči (jen, obveznice) ali s tveganimi sredstvi (delnice, baker)? Danes se giblje s tveganimi. (3) Ali se je premaknilo obrestno pričakovanje (SOFR, 2Y)? Ni se. Trije »ne« pomenijo, da zgodba »beg v zlato« ni bila tok kapitala, ampak pozicioniranje. Mentorjevo gradivo pravi enako: najprej stabilizacija, nato pozicija [2.19 str. 3]. Zlato v ciklu dvigov izgubi vlogo zatočišča, ker ga prodajajo za likvidnost (spomin VF-231/256).

## Viri (čas CET)
- Cene: `data/ohlc/2026-12-04/` – Twelve Data (spot FX, XAU/USD), Yahoo (^GSPC, ^NDX, ^DJI, ^RUT, ^GDAXI, ^STOXX50E, ^FTSE, ^N225, ^HSI, 000001.SS, ^VIX, ^TNX, ^FVX, ^TYX, ^IRX, DX-Y.NYB, CL=F, BZ=F, NG=F, HG=F, SI=F, GC=F, ZT=F, SR3, XLF, KRE, EXV1.DE, HYG, TLT, BTC-USD); zajem 08:27 in 10:48 CET. `obresti.json` (US Treasury 3. 12., ECB 2. 12.), zajem 10:57 CET.
- Izračuni korelacij: lastni, 20 trg. dni 4. 11.–3. 12. 2026.
- Novice (`data/novice/`): CNBC (»Bitcoin plunges 11%…« 3. 12. 12:00; »Tech giants urge post-quantum encryption after NSA…« 12:46; »Gold jumps almost 3%…« 17:17; »Neocloud stocks plunge as WSJ reports OpenAI…« 4. 12. 10:32; »Traders placing… melt-up, Susquehanna« 05:57; NFP predogled 3. 12. 22:28); Reuters prek Google/Investing (»Stocks rise, bitcoin tumbles on encryption worries« 3. 12. 22:18; »Bitcoin tumbles on security fears; US, Japan pledge yen cooperation« 18:37; »Stocks drop as AI jitters return…« 4. 12. 07:18; »German bunds rally toward 3rd weekly gain…« 10:00; »Dollar set for sixth weekly gain as AI jitters, Fed outlook drive demand« 10:42; »Trump says US should lower interest rates…« 3. 12. 20:57); Bloomberg (»Dollar Hedging Costs Hit Eight-Month High« 3. 12. 10:52; »A Pre-Christmas BOE Rate Hike Comes Into Focus« 4. 12. 09:30); FXStreet (ISM storitve 55,8 3. 12. 16:05; zahtevki 181 tis. 14:39; Katayama 15:57 in 4. 12. 02:39; »AUD/USD… RBA's extended pause« 08:36; NZD 17-letno dno 05:20; NFP pričak. 90 tis. 10:30; Commerzbank 07:49; StanChart RBA 3. 12. 13:11; SocGen zlato 10:00; Nomura SNB 4. 12. 08:19); WGC (3. 12. 09:59); TradingView/Reuters (CBRT zlato 3. 12. 12:34, 13:43); MarketWatch (kibernetske delnice 11:48, Huang 22:26).
- CFTC COT Legacy/TFF/Disaggregated – stanje 24. 11. 2026, objava 30. 11.; preverba najnovejšega datuma prek publicreporting.cftc.gov 4. 12. ≈11:05.
- ❓ Ni dostopno: današnji CME FedWatch, ETF tokovi zlata in bitcoina, CME marže, ASX OIS (RBA), terminske na ameriške indekse, EU banke 3. 12., risk reversals, številke za stroške zavarovanja dolarja.
