# IA – neodvisni pregled · PRVA CELOVITA ANALIZA (senčni način, faza 4)

Pripravil: independent-analyst · **pon 2026-11-30, ≈22:15–23:00 CET**
Vhod: `FA-fundamentalna.md`, `SA-sentiment-koledar.md`, `TA-tehnicna.md`, `RC-tveganje.md`, `viri/viri-koledar.md`, `OCENA-PRIPRAVLJENOSTI.md`, `tests/S8-T2-december-2026-v2.md` (samo branje).
Oznake: **D** dejstvo · **I** interpretacija · **P** predpostavka · **G** govorica · [T] moj izračun.

---

## 0. Zaključek najprej

| Ideja | Ocena IA | Končni ugovor |
|---|---|---|
| K1 EURUSD ↓ (👀) | **PODPIRAM Z ZADRŽKI** | **NE-BLOKIRAJOČ**, pogojen s popravki P1–P3 |
| K2 AUDUSD ↓ (💡) | **PODPIRAM Z ZADRŽKI** (kot 💡) | **NE-BLOKIRAJOČ** |
| K3 USDCAD ↑ (💡) | **NE PODPIRAM** | **NE-BLOKIRAJOČ** za 💡, a teza je zastarela (glej §4 K3). Predlagam ⏸️ WAIT. |
| K4 XAUUSD ↓ (💡) | **NE PODPIRAM** | **NE-BLOKIRAJOČ** (💡 nima vstopa), a SL/TP na GC=F odstrani. Predlagam ⏸️ WAIT. |
| Bias USD BULLISH (srednje/tedensko) | **PODPIRAM Z ZADRŽKI** | smer DANES drži, **SMER PREMIKA »verjetno ohrani« ne drži** (glej §3) |

**BLOKADE ni**, ker v senčnem načinu ni ✅ in nobena cena ni v coni.
Pred zaklepom dnevnika so **obvezni** popravki iz §6. Brez njih napovedi niso ocenljive brez presoje, Brier pa bo napihnjen.

---

## 1. Nasprotja med agenti – razrešitev

| Tema | FA | SA / TA | Neodvisna preverba | Razrešitev |
|---|---|---|---|---|
| **US CPI okt. y/y** | ne uporablja y/y; core +0,3 % m/m 3× | koledar FXS: »3,7 % / 2,6 %« y/y, SA sumi napako | **D – BLS** (`cpi.nr0.htm`, objava 10. 11. 2026): headline +0,4 % m/m, core +0,3 % m/m. **12-mesečne spremembe za okt. 2026 NISO objavljene**, ker »BLS did not collect survey data for October 2025 because of a lapse in appropriations«. Core m/m: avg. 0,3 · sep. 0,3 · okt. 0,3 | **»3,7 % / 2,6 % y/y« nista uradna BLS podatka** (artefakt agregatorja). V končnem poročilu: »okt. y/y ❓ – BLS ne objavi«. FA trditev »core 0,3 % tretji mesec zapored« je **potrjena** na BLS. Naslednji CPI: **čet 10. 12. 08:30 ET = 14:30 CET** (BLS) ✓. Opomba: PCE okt. y/y je verjetno prizadet zaradi iste vrzeli (P) – razlog za »nasprotujoče si sekundarne vire« pri FA. |
| **Brent** | ≈93,83 USD (26. 11., Admiral) | Yahoo BZ=F 95,44 (27. 11., jan.) → 88,08 (30. 11., feb.); EIA spot 91,80 (24. 11.) | **D – FRED DCOILBRENTEU**: 91,80 (24. 11.), 91,20 (23. 11.), 92,76 (20. 11.), 95,17 (19. 11.) | **Ni pravega nasprotja.** Gre za različne dneve in instrumente (spot, jan. in feb. terminska; 26. 11. = ameriški praznik). **Današnja raven ❓** (med ≈88 in ≈95). Sklep »Brent −20 % od vrha« drži pri vseh (118 → 88–95 = −19 do −25 %). **Napaka SA:** »strma backwardation ≈7 USD« je izpeljana iz cene jan. pogodbe 27. 11. in feb. pogodbe 30. 11. To sta **različna dneva** in razlika meša časovni premik s terminsko strukturo. Sklep o »preostali ponudbeni napetosti« zato ni podprt. Velja le razmik jan./feb. na **isti** dan. |
| **JGB 10Y** | 2,423 % (27. 11.); »10Y 2,817 → 2,423 (−39 bp)« | 2,709 % (27. 11.) | **D – lokalni `jp_jgb_mof.csv`**, glava: 1Y,2Y,…,8Y,9Y,10Y. Vrednost 2,423 je v stolpcu **8Y**, 10Y pa je **2,709** | **Napaka FA (napačen stolpec).** 10Y: 2,817 (2. 11.) → 2,709 (27. 11.) = **−11 bp, ne −39 bp**. 2Y 1,880 → 1,761 (−12 bp) je pravilen. »Puzzle« beg v varnost proti dvomu o BoJ je zato šibkejši od zapisanega. Popravi FA §0, §2.4. |
| **RBNZ / NZD** | NEJASNO (vračunanost ❓) | sentiment BEARISH | Spletno (ANZ 28. 10., Westpac): po seji okt. 4–3 ≈80 % za dvig dec., +20 bp v ceni. Seja **sre 9. 12. 14:00 NZDT = 02:00 CET**, naslednja 10. 2. 2027 (RBNZ prek iskalnika). **Svežega pricinga ni.** | **Ni protislovja:** sentiment (tok) in bias (pot) sta različni ravni. FA NEJASNO je skladen s pravilom »brez sile pri neznani strani«. **Problem je FA-07 (AUDNZD ↓):** NZD stran ima ❓ in napoved sloni na istem dogodku kot S8-T2 RBNZ (dvojno štetje, §5). Če je ≈80 % še v ceni, je asimetrija ob dvigu **proti** NZD (P). |
| **JPY** | srednjeročno BEARISH, tedensko NEJASNO; »JPY zatočišče« (§2.4 PROTI, §4, §6) | »JPY ni zatočišče« (USDJPY ↑ med šokom E; korelacija USDJPY–Δ10Y 0,02) | Goldman (15. 11., sekundarno: itiger, stockstar): JPY ≈30 % podcenjen, »preferred hedge proti AI trade«, USDJPY 158/155/150 | **Pravo nasprotje v utemeljitvi.** Novembrski podatki SA **ne podpirajo** FA trditve »zatočišče«. JPY ob šoku E ni deloval kot zatočišče. Edina podprta zaščita je **MoF pri ≈160** (D: ¥0 posegov 29. 10.–26. 11., MoF). Izključitev JPY parov naj sloni na MoF repnem tveganju, ne na »zatočišču«. |
| **Zlato** | spot ❓; »≈3.858 17. 11. = 1-letno dno« | GC=F 3.658 (30. 11.); dno 3.425 (25. 11.) D1; SA »3m razpon 3.515–4.540« | – | **FA uporablja zastarel podatek** (17. 11.), čeprav sta SA/TA imela svežega (ponovljen vzorec: ni integracije med moduli). Med SA (3m dno 3.515, verjetno zaprtja) in TA (3.425 D1 / 3.453 H4) je razhajanje, na katero vpliva še menjava pogodbe → **raven dna ❓**. Spot XAUUSD ostaja ❓. |
| **EURUSD raven** | »7-mesečno dno« (FxPro) | TA: **52-t dno 1,08672**, najnižje od ≈mar. 2025 | ECB ref 30. 11. **1,0894** (lokalna datoteka ECB API ✓; ponovni klic 503) | 52-tedensko dno ne more biti »7-mesečno«. **Uporabi TA (izmerjeno).** Opis FA popravi. |
| **CA BDP Q3** | »flash ≈1,3 % ann. pod BoC 2,0 %«; »uradni izid ❓« | **2,2 % ann. (kons. 1,5) – objavljeno 30. 11. 14:30** | **D – StatCan The Daily 30. 11. 2026**: Q3 **+0,5 % q/q** (≈2 % letno [T]) | **FA je spregledal objavljen primarni podatek**, ki ga je SA imel. Teza K3 »BDP pod BoC« je **ovržena z današnjim podatkom** (≈ projekcija BoC 2,0 %). |
| **EA gospodarstvo** | »FR tehnična recesija« | »EA BDP 0,0 % q/q IT, FR PMI 47,9 = šibko gospodarstvo«; isti SA koledar: **EA BDP Q3 0,4 % q/q** (prej.) | – | **Izbor virov za eno stran:** SA navede IT in FR, izpusti agregat EA +0,4 % q/q iz lastne tabele. FR Q2 »≈−0,02 %« je meja »tehnične recesije« in je samo prek FxPro (INSEE ni preverjen). |
| **EA core HICP okt.** | 2,5 % (Eurostat prek EBM) proti 2,6 % (FxPro) | FXS prej. 2,6 / FF 2,5 | stockanalysis (cit. Eurostat flash 4. 11.): **2,5 %, nespremenjeno** | Velja **2,5 %**. FA PROTI EUR (1) »core na 6-mesečnem vrhu 2,6 %« **ni podprt** → odstrani ali označi ❓. |

---

## 2. Točkovna preverba ključnih dejstev (primarni viri)

| # | Trditev | Vir preverbe (čas 30. 11. ≈22:20–22:50 CET) | Rezultat |
|---|---|---|---|
| 1 | FOMC 9. 12. s SEP | federalreserve.gov/fomccalendars: **8.–9. 12.***, jan. **26.–27. 1. 2027** | ✓ (FA »27. 1.« = dan odločitve ✓) |
| 2 | Fed vračunanost (+25 pretežno) | MPT `mpt_histdata.xlsx` **ni shranjen v projektu** (Glob: ni datoteke `*mpt*` ali `*.xlsx`; enako BoE OIS ZIP). Neodvisna kontrola: Treasury 27. 11. **1M bill 4,27 %, 3M 4,35 %** proti EFFR 3,88 / IORB 3,90 | Smer **skladna** (+25 v ceni, brez znižanj). Bili so onesnaženi s ponudbo in repom (TGA 902 mrd, SOFR > IORB) → le PRI. **MPT 27. 11. (»+14 bp teden«) ni ponovljiv** → do arhiviranja datoteke označi »IZM, neshranjeno«. |
| 3 | US 2Y 4,69 (27. 11.), 4,88 (13. 11.); realni 10Y 2,73 (25. 11.), 2,92 (16. 11.) | lokalni Treasury CSV in FRED DFII10 | ✓ |
| 4 | ECB 17. 12. | ecb.europa.eu (koledar): 16.–17. 12., PK 17. 12.; nato **3.–4. 2. 2027** | ✓ (ura 14:15 = praksa, ni na strani) |
| 5 | HICP flash 1. 12. 11:00 | Eurostat koledar **ni preverjen** (iskanje vrne le 2025). FXS in FF se ujemata | ⚠️ samo agregatorja. Glede na prakso je verjetno (P). |
| 6 | NFP 4. 12. 14:30 | bls.gov/schedule/empsit: **Dec. 04, 2026, 08:30 ET**; dec. → 8. 1. 2027 | ✓ |
| 7 | RBA 8. 12. 04:30 CET | rba.gov.au: seja **7.–8. 12.** ✓. Ura izjave ni na strani (14:30 AEDT = 04:30 CET [T] po praksi) | ✓ datum. **Smer disidentov** (mr-26-30): 3 za **HOLD** pri 4,60 % → FA »golobji dvig« **potrjen** |
| 8 | BoC 9. 12. 15:45 CET | bankofcanada.ca: **9. 12., 9:45 ET** ✓; 27. 1. 2027 z MPR | ✓ |
| 9 | SNB 10. 12. 09:30 | snb.ch: zadnja ocena 24. 9. (hold 0 %); 10. 12. ob 09:30 iz koledarja SNB prek iskalnika | ✓ (sekundarni povzetek uradnega koledarja). SA »ura ❓« zapri. |
| 10 | BoJ 18. 12. | boj.or.jp: MPM **17.–18. 12.**, **Summary of Opinions 28. 12.**, zapisnik 27. 1. 2027 | ✓ datum. **FA napaka:** »zapisnik 23. 12.« → popravi v »Summary of Opinions 28. 12.« |
| 11 | Bowman 1. 12. 16:00 | blackout: St. Louis Fed 29. 11.–11. 12., Atlanta Fed 28. 11.–10. 12. Pravilo (sobota 10 dni pred sejo 8. 12.) → **28. 11.–10. 12.** | Nastop 1. 12. je **v blackoutu**: ali je nepolitična tema ali napaka koledarja. Ni katalizator za pot. |
| 12 | DXY / EURUSD | EURUSD: ECB ref 1,0894 (D, primarno). **DXY samo Yahoo/FxPro** (agregator) | DXY = PRI (raven 3). TA filter »DXY pod 103,48« sloni na agregatorju. |
| 13 | CA BDP Q3 | StatCan The Daily 30. 11.: +0,5 % q/q | glej §1 |

**Samo agregatorji ali mediji brez časa (označi v končnem poročilu):**
- FedWatch 89/95 % (mpamag, 24/7 Wall St.);
- vračunanost ECB 75–95 % (zastarelo), ECB »58 bp« (Bloomberg prek FxPro);
- BoJ 85 % (TE, nedatirano), SNB 26 % (TE), BoC 30–40 % (≈3 tedne, **starejše od CPI 17. 11. in BDP 30. 11. = zastarelo** po pogoju 2 OCENE), RBA 98 % (TE), »RBA znižanje do avg. 2027« (FXStreet 19. 11.);
- DXY, zlato, Brent 93,83, S&P;
- bančni outlooki (razen GS 15. 11.);
- »Španija: skrajna desnica v koaliciji« – FA jo navaja skoraj kot dejstvo, SA ima izid ❓. **Označi kot G/❓.**

---

## 3. Je »USD BULLISH« preveč enostranski?

**Kaj sem neodvisno potrdil:**
- core CPI 0,3 % m/m 3× (BLS);
- kratki konec in realne mere višje od konca okt. (Treasury, FRED);
- 2Y razmiki US−EA 167 bp, US−JP 293 bp [T iz lokalnih primarnih datotek];
- ECB fiksing −2,15 %/4 t;
- RBA golobji dvig (RBA).

**DANES BULLISH** je podprt z IZM/DEJ podatki. Strinjam se.

**Najmočnejši nasprotni argumenti (vsi preverljivi):**
1. **Lastna ekipa daje skupnemu falsifikatorju ≈42 %.** S8-T2 v2 (Fed): A (+25 in dot 2027 ≥4,375) **43 %**, B (+25 in dot 2027 ≤4,125) **42 %**. FA pa piše »srednjeročno BULLISH, SMER: ohranja se, verjetno«, skupni falsifikator K1–K4 je »dot 2027 ≤4,125«. **Notranja nekonsistentnost:** ekipa sama ocenjuje, da se falsifikator 9. 12. sproži s skoraj enako verjetnostjo kot ne. SMER mora biti »≈50/50, odloči 9. 12.«, ne »verjetno ohrani«.
2. **Pogoj BULLISH je postavljen pod tržno pot (logična napaka).** Po FA trg vračunava dec. + ≈2 dviga do sred. 2027. MPT okno dec. 2027 4,570 % SOFR (−≈7 bp baza ≈ EFFR 4,50) ≈ +1,5 dviga po dec. Dot 2027 **4,375 = le +1 dvig po dec.** = **enako ali rahlo golobje glede na trg**, ne potrditev. FA pogoj »dot ≥4,375 → nadaljevanje« bi kot jastrebje bral izid, ki ga bo trg verjetno bral nevtralno do golobje. Pogoj naj bo **reakcijski** (MPT jun. 2027 ≥4,55 in US 2Y ne −10 bp na dan dogodka), dot naj bo le opis. FA ima MPT pogoj že zapisan. Naj bo glavni.
3. **Pot ima grbo:** MPT jun. 2027 4,645 > dec. 2027 4,570 → trg že vračunava **začetek obrata v 2. pol. 2027** (D iz FA številk). »Srednjeročno« (tedni–meseci) zato meji na točko, kjer trg vidi konec cikla.
4. **Gneča:** COT 17. 11. EUR LF/AM indeks 1, AUD AM indeks 0 (rekord), DXY 76. COT je star 13 dni. **Poročilo 24. 11. je bilo objavljeno 30. 11. ob 21:30 CET in ni vključeno** → pred zaklepom ga dodaj ali označi ❓.
5. **Vrh pričakovanj bank:** GS 3-m cilj EURUSD 1,08 je skoraj dosežen (1,0894). GS: USD ≈13 % precenjen, »obrat 2027«, USD = »AI trade« (sekundarno, 15. 11.).
   - Opomba proti GS: v novembrskem AI šoku USD ni oslabel. Tezo »USD = AI trade« so novembrski podatki **ovrgli** za kratki rok; prevladal je Fed.
6. **Smer kratkega konca od 13. 11. je navzdol:** 2Y −19 bp, MPT −12 bp od vrha, breakeven 2,38 → 2,15. Raven je jastrebja, smer mešana (V1). NFP kons. 90k proti 165k.
7. **Inflacijski kanal:** nafta −20 % → headline bo padel. Breakevens že padajo. Fed dviguje v padajoča pričakovanja → narativ »policy mistake« (P) bi zravnal pot 2027.

**Ocena:** ni preveč enostranski v DANES. **Je preveč enostranski v SMERI PREMIKA in v tem, da je K1–K4 zapisanih kot štiri ideje.** RC/FA to sicer priznavata (»ena stava«).

---

## 4. Ideje K1–K4 – ocena po obrazcu

### K1 EURUSD ↓ – PODPIRAM Z ZADRŽKI · ugovor NE-BLOKIRAJOČ
1. **Preverjeno:** ECB ref 1,0894 (ECB API, lokalno); AAA 2Y 3,016 / US 2Y 4,69 (primarno); ECB 17. 12. (ECB koledar); EA core okt. 2,5 % (Eurostat prek stockanalysis).
2. **Najmočnejši nasprotni argument:**
   - Skupni falsifikator ima po S8-T2 v2 ≈42 %. Dot 4,375 ni jastrebji glede na trg.
   - EUR je pozicijsko izčrpan (COT indeks 1), na 52-t dnu, ob GS 3-m cilju.
   - ECB **še dviguje 17. 12.** (vračunanost zastarela): jastrebji ECB + nevtralen Fed → relativna pot se obrne v 8 dneh.
   - EA agregat Q3 +0,4 % q/q ni »šibko gospodarstvo«.
3. **Napake:**
   - »ECB pot izgublja osnovo« sloni na premiku **60 → 58 bp** v sekundarnem viru = šum, ne trend;
   - core 2,6 % ni podprt;
   - »7-mesečno dno« je napačno;
   - SA navaja vire za šibkost EA enostransko (confirmation pri izboru).
4. **Ovrže:**
   - D1 zaprtje > 1,1010;
   - AAA 2Y ≥3,15 % + ref ≥1,10;
   - MPT jun. 2027 < 4,50 % po 9. 12.;
   - core HICP flash ≥2,8 % 1. 12. z AAA 2Y +8 bp.
5. **Zaupanje: NIZKA–SREDNJA** (strinjam se z RC, ne s FA SREDNJA). Razlog: smer dobro izmerjena, a ključni dogodek je po lastni oceni ekipe met kovanca, pozicioniranje pa je ekstremno.

### K2 AUDUSD ↓ – PODPIRAM Z ZADRŽKI (kot 💡) · NE-BLOKIRAJOČ
1. **Preverjeno:** RBA 6–3, disidenti za HOLD (RBA mr-26-30) → golobji dvig potrjen; RBA seja 7.–8. 12.
2. **Najmočnejši nasprotni argument:**
   - trimmed 3,8 % in headline 4,9 % sta daleč nad ciljem → »znižanje do avg. 2027« (sekundarno, 19. 11.) je lahko preveč golobje;
   - Bullock 1. 12. ali BDP 2. 12. lahko zavrneta znižanja;
   - AM rekordno kratek (indeks 0) in −6 % že narejeno;
   - HTF podpora 0,656–0,669.
3. **Napake:** AU 2Y in ASX ❓ → pricing je samo sekundaren. Po pogoju 1 OCENE (stran s pretežno PRI/❓) naj bo zaupanje **NIZKA**, kar FA in RC upoštevata ✓.
4. **Ovrže:** RBA jastrebji hold / AUDUSD ≥0,68 / D1 > 0,6750.
5. **Zaupanje: NIZKA.**

### K3 USDCAD ↑ – NE PODPIRAM · NE-BLOKIRAJOČ (predlog: ⏸️ WAIT)
1. **Preverjeno:** StatCan 30. 11.: BDP Q3 +0,5 % q/q (≈2 % ann. = projekcija BoC). BoC 9. 12. 9:45 ET.
2. **Najmočnejši nasprotni argument:** stebri teze so: trim 1,8 · brezposelnost 6,7 · **BDP pod BoC** · nafta. Tretji je **danes ovržen** s primarnim podatkom. CAD je bila najmočnejša G10 v tednu (S5 neodziv). Cena je na W1 odporu (večletni vrh). Vračunanost BoC je zastarela (pred CPI in BDP).
3. **Napake:**
   - FA ni integriral SA podatka;
   - FA tedensko NEVTRALNO + srednjeročno BEARISH = ⚠️ NEUJEMANJE → po CLAUDE.md §3.5 »vstopov ne iščemo na silo«;
   - SL 0,57 ATR čez NFP + LFS + BoC + FOMC (RC).
4. **Ovrže:** že delno ovržen. Naprej: LFS 4. 12. > 40k ali BoC dvig 9. 12.
5. **Zaupanje: NIZKA** → priporočam ⏸️ WAIT, dokler FA ne posodobi CAD po BDP 30. 11.

### K4 XAUUSD ↓ – NE PODPIRAM · NE-BLOKIRAJOČ (predlog: ⏸️ WAIT)
1. **Preverjeno:** FRED DFII10: 2,92 (16. 11.) → 2,73 (25. 11.).
2. **Najmočnejši nasprotni argument – mehanizem teze je v novembru ovržen s podatki ekipe same:**
   - Od 16. 11. do 25. 11. je realni 10Y **padel 19 bp**, zlato je padlo **≈3.858 → 3.425 (−11 %)**. Po kanalu realnih mer bi moralo rasti.
   - Gonilo je bila likvidacija: zlato–S&P +0,57, zlato–DXY −0,06 (SA).
   - Z okrevanjem delnic je zlato odskočilo (+4–7 %).
   - Teza »realne mere visoke → zlato ↓« torej ne pojasni zadnjih 3 tednov.
3. **Napake:**
   - FA uporablja zastarelo ceno (17. 11.);
   - SL/TP so na GC=F, ne na spotu (CLAUDE.md §8: SL/TP samo na preverjenih cenah) → **odstrani številke SL/TP/R:R za K4 iz končnega poročila**;
   - razhajanje dna 3.425/3.453/3.515 ❓.
4. **Ovrže:** realni 10Y ≤2,50 %; GC=F D1 > 3.930.
5. **Zaupanje: NIZKA.**

---

## 5. Napovedi FA-01..10, SA-01..10

### 5.1 Ocenljivost 0/1 in formulacija
| ID | Težava | Predlagani popravek (pred zaklepom) |
|---|---|---|
| FA-03 | prag 1,4247 = Valet **27. 11.**, cena 30. 11. je ≈1,4278 → napoved je že ≈30 pipov »v denarju« | prag = **BoC Valet FXUSDCAD 30. 11.** (ko bo objavljen) |
| FA-04 | vir »TV/OANDA naknadno« = dva vira, presoja | en vir in pogodba: npr. **COMEX GCG27 settlement 30. 11. proti 18. 12.** ali en spot vir z uro. Brez tega ❓ |
| FA-09 | vhodna datoteka MPT ni arhivirana; ponovljivost ❓ | shrani `mpt_histdata.xlsx` (27. 11.) v `data/zajem/2026-11-30/` pred zaklepom |
| FA-10 | »ECB ref 17. 12. **pred BoE/ECB vplivom**« – **napačno**: BoE objavi 17. 12. ob **13:00 CET**, pred fiksingom 14:15; ECB odločitev 14:15 sovpada s fiksingom | datum **16. 12.** ali izbriši opombo »pred vplivom« |
| SA-03 | »Yahoo/TV dnevni« = dva vira, različne ure zaprtja | en vir (npr. ECB križni ali Yahoo `JPY=X` zaprtje) |
| SA-06 | »v razponu ±0,5 %« ni definiran (izhodišče? max/min ali zaprtje 22:00?) | »max(|H−P₀|, |L−P₀|)/P₀ ≤0,5 % na Yahoo `EURUSD=X` 1m/5m, P₀ = zaprtje sveče 19:55 CET, okno 20:00–22:00 CET« |
| SA-10 | »isti izračun« ni shranjen | shrani skripto ali formulo (20 trgovalnih dni do 11. 12., Δ% ^GSPC proti Δ ^TNX v bp, Pearson) |
| vse | **ni številčne verjetnosti** → tedenski Brier (pogoj 4 OCENE) ni izračunljiv | vsaki napovedi pripiši p (npr. NIZKA 0,55 · SREDNJA 0,65–0,70) **pred zaklepom** |

### 5.2 Naivna osnova (manjka povsod)
Groba ocena [T] verjetnosti po naključnem sprehodu (60-d volatilnost, približno; σ okvirno iz ATR v RC/TA). Do zaklepa jo izračuna glavni Claude z istimi podatki.

| ID | Razdalja praga | Naivna p (≈) | Opomba |
|---|---|---|---|
| FA-01, FA-02, FA-06, FA-07 | prag ≈ trenutna cena | ≈0,50 | **dobro zastavljene** |
| FA-05 | 13 bp nad pragom, 9 dni | ≈0,75–0,80 | |
| FA-08 / SA-03 | +0,9 % do 161 | ≈0,70–0,75 | |
| FA-10 | ±100 p v 13 dneh | ≈0,70–0,75 | |
| SA-01 VIX < 25 | +13 % | ≈0,75–0,80 | |
| **SA-02** EURUSD < 1,1000 v 4 dneh | ≈+1 σ | **≈0,84** | |
| SA-04 WTI < 90 | +9 %, ≈1,2 σ | ≈0,85–0,88 | |
| SA-05 zlato < 3.900 | +6,6 % | ≈0,80 | |
| SA-07 AUDJPY > 104 | ≈1 σ | ≈0,84 | |
| SA-08 S&P > 7.000 | −4,7 %, ≈1,2 σ | ≈0,88 | |
| SA-09 DXY > 103,50 | ≈1 σ | ≈0,85 | |

**Sklep:** 8 od 10 SA napovedi je »status quo ± 1 σ«. Zadetki 80–90 % bodo videti dobri, a **ne bodo nič povedali o metodi**. Brier se mora primerjati z naivno p, sicer bo dnevnik napihnil uspešnost (to je točno alarm OCENE §4).

### 5.3 Prekrivanja (isti gonilnik = ena napoved pri vrednotenju)
| Skupina | Napovedi | Gonilnik |
|---|---|---|
| G1 | FA-01, SA-02, SA-06, SA-09 (+ DXY ≈58 % EUR) | Fed proti ECB / USD |
| G2 | FA-05, FA-09 (+ S8-T2 Fed scenarij) | Fed pot 9. 12. |
| G3 | FA-08, **SA-03** (skoraj enaka napoved: USDJPY ≤161) | MoF |
| G4 | FA-02, SA-07, FA-07 | AUD / risk |
| G5 | FA-04, SA-05 | zlato |
| G6 | SA-01, SA-08, SA-10 | delniški režim |
| – | FA-03, FA-06, FA-10, SA-04 | ločeni |

≈10 neodvisnih vprašanj, ne 20. Predlog: SA-03 **združi** s FA-08 ali ga **izbriši**. Tedenski Brier poročaj tudi po skupinah.

---

## 6. Skladnost s pogoji senčnega načina in Dejanovim pravilom

| Pogoj (OCENA §3) | Stanje | Opomba |
|---|---|---|
| 1. zaupanje ≤ SREDNJA, brez ✅, ❓ stran → NIZKA | ✓ zaupanje in ✅ | **Odstopanje:** TA navaja SL/TP/R:R, RC tabelo lotov na 100 USD. OCENA §1: »SL/TP … manjkajo (NEZADOSTNO)«. V končnem poročilu naj bodo **izrecno »raziskovalno, ne načrt«**, K4 brez številk (GC=F ≠ spot). |
| 2. čas in stopnja podatka | FA ✓ večinoma, SA delno (D/I brez IZM/PRI) | MPT in BoE OIS nista arhivirana. Zastarela vračunanost BoC/ECB je pravilno označena. |
| 3. manjkajoča stran | NZD NEJASNO ✓ (utemeljeno z obema stranema, ne samodejno) · XAU dnevno NEJASNO ✓ | Skladno z Dejanovim pravilom. **Izjema:** FA-07 je stava na NZD stran z ❓ (dovoljeno kot napoved NIZKA, ne kot ideja ✓). |
| 4. dnevnik napovedi | delno | manjkajo p, naivna osnova, grupiranje (§5) |
| 7. koledar z uradnimi urami | ✓ večina preverjena (§2) | HICP flash datum samo agregatorja; Bowman v blackoutu |
| 8. [U] na izvirniku | ni [U] opor; uporabljeni so [MEMORY], [VF], mentor | **Pristranskost (narrative):** SA »mentorjev vzorec … **potrjen**« (zlato) in »geopolitika zbledi po ≈2 mesecih – **to se zdaj dogaja**« (vojna traja ≈9 mesecev) sta ex post prilagoditvi hevristike. Pretvori v »skladno z« in navedi, kaj bi ju ovrglo. TA »PENDING #54« je predlog, ne pravilo. |

---

## 7. Kontaminacija s S8-T2

- **Ni dokaza, da analiza prepisuje v1 ali v2.** FA in SA v2 berejo samo (FA §7 »nespremenjene«; SA »samo branje«).
- SHA-1 v1 v tem pregledu **nisem mogel ponovno izračunati** (ni lupine). **Glavni Claude naj pred zaklepom zažene** `shasum knowledge/tests/S8-T2-december-2026.md` in primerja s `c3d63ffd…`.
- **Tveganje 1 – nov primarni podatek po izdelavi v2 (16:47):** MPT opazovanje 27. 11. (v2 ima 25. 11.). Če ga kdo uporabi za S8-T2, sme to biti **samo nova vrstica »revizija v2.x« s časom**, nikoli v v1 in nikoli kot popravek obstoječih vrstic v2.
- **Tveganje 2 – dvojno štetje:**
  - FA USD POGOJ/falsifikator (dot 2027 ≥4,375 / ≤4,125) = **S8-T2 Fed scenarija A/B**;
  - FA-07 falsifikator »RBNZ hold« = S8-T2 RBNZ;
  - FA uporablja S8-T2 verjetnosti (C 23 %, C 28 %, B 18 %) kot PROTI argumente.
  - Pri vrednotenju naj se ti izidi ne štejejo dvakrat (S8-T2 Brier ločeno, dnevnik brez teh vrstic ali z oznako »izpeljano iz S8-T2«).
- **Tveganje 3:** kasnejša dnevna poročila (1.–8. 12.) ne smejo »posodobiti« S8-T2 napovedi brez časovno označene revizijske vrstice **pred** dogodkom.

---

## 8. Spregledana tveganja

- **COT 24. 11.** je bil objavljen 30. 11. ob 21:30 CET in ni vključen.
- **Bili in repo:** 1M bill 4,27 % (že nad razponom), SOFR > IORB. Ob koncu leta je možen tehnični dvig USD, ki ni »pot Feda« (tok, ne pot) → nevarnost napačne atribucije (MA-026).
- **Uradni podatek US CPI y/y za okt. ne obstaja.** Kdor v poročilu navede »inflacija 3,7 %«, navaja artefakt.
- **Španske volitve 29. 11.** – izid ❓, FA ga navaja skoraj kot dejstvo.
- **OPEC+ 29. 11.** – izid ❓ (moje iskanje prav tako ni našlo vira).
- **Konec meseca 30. 11.:** del današnje USD moči je lahko rebalans (SA P). Dnevna sprememba 30. 11. (EURUSD −0,6 %) ni dokaz za bias.
- **SNB 10. 12. 09:30 in US CPI 14:30** sta isti dan, dan po FOMC → okno za oceno FOMC reakcije je onesnaženo (SA ✓).

---

## 9. Obvezni popravki za končno poročilo in dnevnik (pred zaklepom)

**P1:**
- JGB 10Y = **2,709 %** (ne 2,423 = 8Y);
- Δ10Y nov. = **−11 bp** (ne −39).

**P2:**
- US CPI okt. y/y: **BLS ne objavi** (vrzel okt. 2025);
- »3,7 % / 2,6 %« iz FXS odstrani ali označi kot neuradno;
- core 0,3 % m/m 3× ✓ BLS.

**P3:** USD SMER PREMIKA »verjetno ohrani« → »odvisno od 9. 12. (S8-T2 v2: A 43 % / B 42 %)«. Pogoj BULLISH naj bo **reakcijski** (MPT jun. 2027 ≥4,55 % in 2Y brez −10 bp na dan). Dot 4,375 ni jastrebji glede na tržno pot.

**P4:** CAD/K3 posodobi z BDP Q3 **+0,5 % q/q** (StatCan 30. 11.). K3 → ⏸️ WAIT ali izrecno utemelji 💡 brez stebra »BDP pod BoC«.

**P5:** K4 → ⏸️ WAIT. Odstrani SL/TP/R:R na GC=F. Zlato cena 17. 11. → GC=F 30. 11. (z oznako terminska).

**P6:** EURUSD »7-mesečno dno« → »52-t dno 1,0867 (Yahoo), ECB ref 1,0894«. EA core okt. = **2,5 %**. Odstrani »core 6-mesečni vrh«.

**P7:** JPY izključitev utemelji z **MoF ≈160**, ne z »zatočiščem« (SA podatki nov. to ovržejo).

**P8:** BoJ »zapisnik 23. 12.« → **Summary of Opinions 28. 12.** SNB ura 09:30 ✓. Bowman 1. 12. v blackoutu (28. 11.–10. 12.).

**P9:** SA »backwardation ≈7 USD« izbriši ali nadomesti z razmikom jan./feb. na isti dan. Brent danes ❓ (88–95).

**P10:** Dnevnik:
- (a) vsaki napovedi številčna p;
- (b) naivna p ob strani;
- (c) skupine G1–G6;
- (d) SA-03 združi s FA-08;
- (e) popravki FA-03, FA-04, FA-10, SA-03, SA-06, SA-10 (§5.1);
- (f) arhiviraj `mpt_histdata.xlsx` in BoE OIS ZIP v `data/zajem/2026-11-30/`.

**P11:** S8-T2: zaženi `shasum` v1 pred zaklepom. FA USD pogoj in FA-07 označi »izpeljano iz S8-T2 – ne šteti dvakrat«.

**P12:** Oznaka G/❓ za Španijo, OPEC+, PCE okt.

**P13:** SL/TP/loti v končnem poročilu: »raziskovalno, ne trgovalni načrt; TRADER-PROFILE prazen«.

**P14:** COT 24. 11. dodaj ali izrecno ❓.

---

## Viri (čas dostopa 30. 11. 2026 ≈22:20–22:50 CET)
- [BLS CPI October 2026](https://www.bls.gov/news.release/cpi.nr0.htm) – objava 10. 11. 2026; 12-m sprememba ni objavljena.
- [BLS Employment Situation schedule](https://www.bls.gov/schedule/news_release/empsit.htm)
- [Fed FOMC calendars](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm)
- [St. Louis Fed blackout](https://www.stlouisfed.org/about-us/resources/blackout-periods) · [Atlanta Fed blackout](https://www.atlantafed.org/news-and-events/press-room/blackout-periods)
- [ECB meeting calendar](https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html)
- [RBA board schedule](https://www.rba.gov.au/schedules-events/board-meeting-schedules.html) · [RBA mr-26-30](https://www.rba.gov.au/media-releases/2026/mr-26-30.html)
- [BoC upcoming events](https://www.bankofcanada.ca/press/upcoming-events/)
- [BoJ MPM schedule](https://www.boj.or.jp/en/mopo/mpmsche_minu/index.htm)
- [SNB decisions](https://www.snb.ch/en/the-snb/mandates-goals/monetary-policy/decisions) (+ SNB koledar prek iskalnika)
- [StatCan The Daily 30. 11. 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130a-eng.htm)
- [FRED Brent DCOILBRENTEU](https://fred.stlouisfed.org/series/DCOILBRENTEU)
- [stockanalysis – EA HICP okt. 2026 (cit. Eurostat)](https://stockanalysis.com/news/eurozone-inflation-rises-october-2026/)
- RBNZ: [ANZ MPR Review 28. 10. 2026](https://anz.co.nz/content/dam/anzconz/documents/economics-and-market-research/2026/ANZ-RBNZ-MPR-Review-20261028.pdf), [RBNZ MPS dec. 2026 (dogodek)](https://rbnz.govt.nz/news-and-events/events/2026/december/monetary-policy-statement-and-ocr-december-2026)
- Goldman 2027 (sekundarno): [itiger](https://www.itiger.com/news/1157433597), [stockstar](https://wap.stockstar.com/detail/IG2026111500005904), [ZeroHedge](https://www.zerohedge.com/markets/one-peak-rule-them-all-how-ai-hangover-runs-through-every-one-goldmans-2027-outlooks)
- Lokalno: `data/zajem/2026-11-30/jp_jgb_mof.csv`, `us_treasury_curve.csv`, `us_10y_real_fred.csv`, `eurusd_ecb_ref.csv`; `knowledge/tests/S8-T2-december-2026-v2.md`, `_S8-T2-v1-SHA1.txt`.
