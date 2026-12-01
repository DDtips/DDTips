# TA – tehnična območja interesa v smeri FA biasa · SENČNI NAČIN (faza 2)

Pripravil: technical-analyst · **2026-11-30, ≈21:00–21:45 CET** · vhod: `FA-fundamentalna.md` (K1–K4), `SA-sentiment-koledar.md` (koledar, COT)
ℹ️ **Strategija še ni potrjena – uporabljen splošni okvir** (struktura HH/HL–LL/LH, cone S/R in konsolidacije, multi-TF D1/H4) + mentorjev okvir, ki NI Dejanova potrjena strategija: cona = kraj, kjer je cena dlje stala (»magnet«, break & retest), vstop ob povratku v cono tor–čet ob London/NY open, DXY kot filter (`knowledge/topics/tehnicna/01`, `03`, `04`). Sprožilec, SL, TP, velikost pozicije = ❓ (mentor ni določil). Vse spodaj je **👀 senčni način, ne vstop**.
Oznake: **DEJSTVO** (izmerjeno iz OHLC) · **[I]** interpretacija · ❓ ni podatka.

---

## 0. Podatki in kakovost

| Vir | Datoteke (`data/ohlc/2026-11-30/`) | Zadnja sveča / cena | Opomba |
|---|---|---|---|
| **Stooq CSV** | – | ❌ | vrne JS izziv (HTML), ne CSV → ne uporabljeno, datoteke izbrisane |
| **Yahoo chart API** D1 (1 leto), 1h (60 dni), 1wk (5 let) | `yahoo_<PAR>_1d_1y.json`, `yahoo_<PAR>X_1h_60d.json`, `yahoo_<PAR>_1wk_5y.json` | **30. 11. 19:57 UTC = 20:57 CET** (FX), DXY 19:47 UTC, GC=F 19:47 UTC | zajem 30. 11. ≈20:57 CET |
| ECB referenčni (navzkrižna preverba) | `data/zajem/2026-11-30/eurusd_ecb_ref.csv` | EURUSD 1,0894 (30. 11. 14:15 CET) | Yahoo 1h okoli 13:00 UTC ≈1,0905–1,0880 → skladno |

- **H4** = agregirano iz Yahoo 1h (bloki 00/04/08/12/16/20 UTC) – izračun [T]. Swingi = fraktal 2 sveči levo/desno (D1 zadnjih 120 dni, H4 zadnjih ≈30 dni).
- **Omejitve:** Yahoo dnevni FX OHLC ima znane nepravilnosti (O/C ob nestandardni uri) → ravni so navedene na **4–5 decimalk po H4/1h**, D1 služi samo strukturi. **XAUUSD spot ❓ PODATEK NI DOSTOPEN** (Yahoo XAUUSD=X ne obstaja) → uporabljen **COMEX GC=F (terminska, aktivna pogodba)** – razlika do spota ≈ terminska premija (❓ velikost, ocenjeno nekaj deset USD) → ravni za zlato so **samo orientacijske**; možen vpliv preklopa pogodbe (vrzel 20.→23. 11. 3.515 → 3.570 ❓).
- TradingView ni bil uporabljen (kvota izčrpana); Dejanove risbe/cone niso bile na voljo.

---

## 1. Filter: DXY (USD stran zgodbe)
**DEJSTVO (Yahoo DX-Y.NYB, 30. 11. 19:47 UTC):** 104,39; dnevni vrh **104,59 = 52-tedenski vrh** (danes). Tedensko: 5 tednov HH/HL (101,10 4. 11. → 104,59). D1 zadnji HL **103,48 (23. 11.) / 103,55 (25. 11.)**; H4: HH nad 104,53 (23. 11.) danes potrjen.
**[I]** USD struktura je bikovska na D1/H4 in **se ujema** s FA biasom USD BULLISH → filter za K1–K4 ✅. Razveljavitev filtra: D1 zaprtje DXY pod **103,48** (izgubljen zadnji HL) → vse K-ideje na WAIT.
PROTI: (1) DXY je ≈57,6 % EUR → potrditev EURUSD je krožna; (2) DXY na 52-t vrhu po 5 tednih rasti = raztegnjen, COT DXY non-comm +13,3k (indeks 76, SA).

---

## 2. K1 – EURUSD ↓ (bias EUR BEARISH / USD BULLISH, SREDNJA)
**Trenutna cena:** **1,0891** (Yahoo, 30. 11. 19:57 UTC) · ECB ref 1,0894 (14:15 CET).

**Struktura (DEJSTVO):**
- **W1:** od 1,1712 (avg.) LL/LH; 9 od zadnjih 12 tednov nižje. Danes **52-t dno 1,08672** (pod 1,08844 z 23. 11.). Raven je najnižja od ≈marca 2025 (5-letni W1: blok 17. 3. 2025 L 1,0742).
- **D1:** LL/LH: LH 1,12752 (4. 11.) → 1,12506 (10. 11.) → **1,10059 (23. 11.)/1,09902 (26. 11.)**; LL 1,09545 (18. 11.) → 1,08844 (23. 11.) → **1,08672 (30. 11.)**.
- **H4:** 17.–27. 11. **konsolidacija 1,0935–1,1010** (≈9 dni; H4 vrhovi 1,09830 / 1,09951 / 1,09914 / 1,09878; dna 1,09349 ×2, z izjemo spike 1,08849 23. 11.). Danes izhod pod spodnji rob z dnevom zaprtja ≈1,089.

**Območje interesa (👀, v smeri biasa – prodaja):**
- **Cona A: 1,0935–1,0990** = spodnja polovica 9-dnevne konsolidacije (»magnet«) → break & retest od spodaj. Vir: H4 iz Yahoo 1h, zadnja sveča 30. 11. 16:00–20:00 UTC.
- Cona B (višja, močnejša): 1,0990–1,1010 (vrh konsolidacije, LH 26. 11. 1,09902 in tedenski vrh 1,10059).
- **Zdaj: »sredi nikjer« → NE LOVITI** – cena je tik pod prebojem in na 52-t dnu (zadnji kupci že ujeti, COT EUR že ekstremno kratek – SA).

**Pogoji (kaj mora cena narediti):** povratek v cono A **v torek–četrtek** ob London/NY open; na H4 zavrnitev (H4 zaprtje nazaj pod 1,0935 po dotiku cone). Pozor: **tor 1. 12. 11:00 HICP flash, 16:00 ISM** – »prvi pokret često lažan«, ne vstopati v ±1 min, reakcijo oceniti po 15–30 min. **Pet 4. 12. NFP** (počakati 5–10 min). **Pon 7.–sre 9. 12. pred FOMC: ne dodajati** (mentorjev vzorec, PENDING #54).
**Potrditev nadaljevanja (brez retesta):** D1 zaprtje pod 1,0867 – a vstop po zaprtju pod dnom = lovljenje; idejo raje pustimo, če retesta ni.

**Raziskovalni SL/TP (NE priporočilo; velikost in tveganje določa Dejan):**
- SL: nad **1,1010** (vrh konsolidacije / tedenski vrh 1,10059 + ≈4 pipe).
- TP1: **1,0867** (današnje dno – likvidnost), TP2: **≈1,0745** (W1 dno bloka marec 2025, 1,0742 – HTF, nizka natančnost Yahoo W1).
- Primer iz sredine cone A 1,0960: tveganje ≈50 pipov; TP1 ≈93 pipov (**≈1,9R**), TP2 ≈215 pipov (**≈4,3R**).

**Kaj tehnično ovrže idejo:** D1 zaprtje nad **1,1010** (konsolidacija prevzeta nazaj) → WAIT; D1 nad **1,1031–1,1050** (H4 vrh 17. 11. 1,10254 + niz LH) → D1 struktura LL/LH porušena. Hkrati DXY pod 103,48.
**PROTI (≥2):** (1) COT EUR LF indeks 1 / AM indeks 1 – gneča, odboj na pozitivno HICP ali šibek NFP je lahko oster (cona A je lahko presežena v spike); (2) 52-t dno + 5 tednov USD rasti = raztegnjeno, retest je lahko globlji (cona B); (3) vsi K = ena stava na Fed 9. 12.
**Status: 👀 WATCHLIST (senčno)** – cona znana, cena NI v coni.

---

## 3. K2 – AUDUSD ↓ (bias AUD BEARISH, SREDNJA za smer / NIZKA za nadaljevanje)
**Trenutna cena:** **0,6613** (Yahoo, 30. 11. 19:56 UTC).

**Struktura (DEJSTVO):**
- **W1:** 0,7068 (29. 10.) → 0,65598 (25. 11.) = 5 tednov nižje; 52-t razpon 0,6538–0,7277.
- **D1:** LH 0,70678 (29. 10.) → 0,70244 (5. 11.) → **0,66832 (27. 11.)**; LL **0,65598 (25. 11.)**.
- **H4 (od 20. 11.):** **razpon 0,6560–0,6683** (≈8 dni, brez nadaljevanja trenda); danes dno 0,65967, cena v sredini razpona.
- **HTF [I]:** 0,656–0,669 je bil **odpor celotnega 2. pol. 2025** (5-letni W1: vrhovi 0,6618–0,6692) → zdaj potencialna HTF podpora. To je glavni tehnični razlog PROTI nadaljevanju.

**Območje interesa (👀 prodaja):** **0,6670–0,6720** = vrh 8-dnevnega razpona (0,66832 27. 11.) + breakdown cona 19. 11. (H4 dno 0,66653, H4 vrh 0,67209). Višja meja **0,6740–0,6750** (H4 vrh 17. 11. 0,67481).
**Zdaj: sredi razpona (0,6613) → NE LOVITI.**
**Pogoji:** povratek v 0,6670–0,6720 in H4 zavrnitev. Dogodki: **Bullock tor 1. 12. 09:15**, **BDP Q3 sre 2. 12. 01:30**, RBA 8. 12. 04:30, FOMC 9. 12. → okno je kratko (tor–čet ta teden).
**Potrditev nadaljevanja:** D1 zaprtje pod **0,6560** (izhod iz razpona) – a pod HTF podporo in po −6 %: lovljenje, ne vstop.
**Raziskovalni SL/TP:** SL nad **0,6750**; TP **0,6560** (dno 25. 11.). Iz 0,6690: tveganje ≈60 pipov, donos ≈130 pipov (**≈2,2R**). Nižji HTF cilj ❓ (2025 W1 dna 0,642–0,644 – daleč, brez vmesne strukture).
**Ovrže:** D1 zaprtje nad **0,6750** → WAIT; nad **0,6800** = tudi FA falsifikator (AUDUSD ≥0,68).
**PROTI:** (1) HTF podpora 0,656–0,669 (odpor 2025); (2) COT AM rekordno kratek (indeks 0) – short-covering ob jastrebji Bullock/BDP; (3) 8 dni razpona = trend izgublja zagon.
**Status: 💡 IDEJA → 👀 samo, če cena doseže 0,6670–0,6720** (zaupanje NIZKA).

---

## 4. K3 – USDCAD ↑ (bias CAD srednjeročno BEARISH, tedensko NEVTRALNO → ⚠️ NEUJEMANJE)
**Trenutna cena:** **1,4276** (Yahoo, 30. 11. 19:57 UTC) · BoC Valet 27. 11. 1,4247.

**Struktura (DEJSTVO):**
- **W1:** HL 1,3930 (4. 11.) → **HH 1,43738 (23. 11.)** = najvišje od feb. 2025 (5-letni W1). Vmes **odpor 1,4290–1,4299** (W1 vrhovi sep.–okt. 2026: 1,42925 / 1,42966 / 1,42989).
- **D1:** HH/HL do 23. 11.; nato popravek na **1,42072 (25. 11.)** – HL nad izvorom 11.–12. 11. (≈1,4184–1,4230).
- **H4:** popravek 23.–25. 11. je prelomil H4 dna (1,4256 → 1,41860); od 27. 11. višja dna 1,42180 → 1,42290 → 1,4248, danes vrh **1,42907** = ravno pod odporom 1,4290–1,4299.

**Območje interesa (👀 nakup):** **1,4185–1,4230** = dno popravka 25.–27. 11. (1,41860 / 1,42072 / 1,42180) + konsolidacija 12.–13. 11. (H4 dna 1,42210 / 1,42250) – break & retest prejšnjega odpora.
**Zdaj:** cena **na odporu 1,4290–1,4299** → NE LOVITI (nakup v odpor).
**Pogoji:** (a) povratek v 1,4185–1,4230 z H4 zavrnitvijo navzgor, ali (b) D1 zaprtje nad **1,4300** in retest 1,4290–1,4300 kot podpore. Dogodki: **LFS + NFP pet 4. 12. 14:30 hkrati**, **BoC 15:45 in FOMC 20:00 isti dan 9. 12.**
**Raziskovalni SL/TP:** SL pod **1,4170** (pod 1,41860); TP1 **1,4374** (HH 23. 11.). Iz 1,4210: tveganje ≈40 pipov, donos ≈164 (**≈4R**), a vmes odpor 1,4290–1,4300 (≈2R).
**Ovrže:** D1 zaprtje pod **1,4180** → WAIT; pod **1,4100** (izvor zadnjega vala 10.–11. 11.) = D1 struktura HH/HL porušena.
**PROTI:** (1) tedenski FA NEVTRALNO + CAD v tednu najmočnejša G10 (neodziv); (2) dvojni/trojni vrh 1,4290–1,4374 na W1 (večletni vrh); (3) nafta – ❓ smer po OPEC+.
**Status: 💡 IDEJA** (⚠️ NEUJEMANJE dolgoročno/tedensko → ne 👀, dokler FA tedensko ne postane BEARISH CAD).

---

## 5. K4 – XAUUSD ↓ (bias BEARISH srednjeročno/tedensko, dnevno NEJASNO; NIZKA)
**Cena:** XAUUSD spot **❓ PODATEK NI DOSTOPEN**. Nadomestek **COMEX GC=F 3.657,6** (Yahoo, 30. 11. 19:47 UTC) – terminska, ravni orientacijske.

**Struktura (DEJSTVO, GC=F):**
- **W1/D1:** od vrha 5.586 (jan. 2026) LL/LH; zadnji LH **4.157,7 (9. 11.)**, LL **3.502,9 (20. 11.)** → **3.425,2 (25. 11.)** (D1; H4 iz 1h kaže 3.453,8 – razhajanje podatkov ❓).
- **H4:** odboj od 25. 11.: **HH 3.731,3 (30. 11. 00 UTC)** nad 3.691,0 (23. 11.) → kratkoročni H4 popravek navzgor (to je pullback, ki ga v bearish biasu čakamo). Danes zavrnitev od 3.731 na 3.657.
- **HTF [I]:** 3.250–3.535 = razpon apr.–avg. 2025 (5-letni W1) → podpora pod ceno.

**Območje interesa (👀 prodaja):**
- **Cona A: 3.835–3.905** = 4-dnevna konsolidacija 13.–17. 11. (H4 vrhovi 3.904,3 / 3.894,0 / 3.892,6, dna 3.835–3.871) → izvor padca 18.–20. 11. (break & retest).
- Cona B (nižja, šibkejša): **3.730–3.760** = današnji vrh 3.731 + H4 vrh 19. 11. 3.759,5.
**Zdaj: 3.657 = sredi med 3.425 in 3.835 → NE LOVITI.**
**Pogoji:** dosežena cona A (ali B) + H4 zavrnitev; preverba na spotu (TV/OANDA, ko bo kvota) pred kakršnokoli oceno. Dogodki: ISM 1. 12. (cene), NFP 4. 12., FOMC 9. 12., CPI 10. 12.
**Raziskovalni SL/TP:** SL nad **3.930** (D1 vrh 13. 11. 3.927,2); TP **3.425–3.455** (dno 25. 11.). Iz 3.870: tveganje ≈60 USD, donos ≈430 USD (**≈7R**) – na GC=F, ne spot; ⚠️ za spot preračunati.
**Ovrže:** D1 zaprtje nad **3.930** → WAIT; nad **4.158** (zadnji LH 9. 11.) = D1 trend LL/LH porušen.
**PROTI:** (1) korelacija zlato–S&P +0,57 (SA) – zlato trguje kot tvegana naložba, ne prek realnih mer; (2) realni 10Y −19 bp od vrha, odboj +4 % t/t; (3) HTF podpora 3.250–3.535; (4) cena ❓ (spot).
**Status: 💡 IDEJA** (👀 šele, ko bo preverjen spot in cena v coni A).

---

## 6. Ostali pari – samo struktura in kontekst (brez vstopov)

| Par | Cena (Yahoo 30. 11. 19:57 UTC) | Struktura D1/H4 (DEJSTVO) | Ključne ravni | FA bias → status |
|---|---|---|---|---|
| **GBPUSD** | 1,3042 | D1 LL/LH od 1,35024 (4. 11.); 52-t dno **1,30132 (23. 11.)**, danes 1,30163 (dvojno dno?); H4 razpon 1,3013–1,3135 od 23. 11. | podpora 1,3013–1,3016; odpor 1,3123–1,3135 (H4 vrhovi 24.–27. 11.), 1,3144 | GBP NEVTRALNO → **⏸️ WAIT**. Cena na 52-t dnu = sredi odločitve; zlom 1,3013 bi bil USD-zgodba, ne GBP. |
| **USDJPY** | 159,49 | D1 stranski **158,4–160,2** 3 tedne; vrh 160,176 (13. 11.) = »meja MoF«; 52-t H 163,98 | odpor 160,0–160,2 (intervencijska cona), podpora 158,41–158,66 (H4 dna 20.–25. 11.) | JPY tedensko NEJASNO + MoF → **⏸️ WAIT** (repni risk intervencije −3–5 jen). |
| **EURGBP** | 0,8348 | razpon **0,8319–0,8393** 6 tednov (od 30. 10.); 52-t dno 0,83193 (18. 11.); H4 nižji vrh 0,8393 → 0,8379 → danes 0,8339 | podpora 0,8319–0,8323 (trojno dno 30. 10., 5. 11., 18. 11.), odpor 0,8384–0,8393 | WAIT do 17. 12. (FA) → **⏸️ WAIT**, cena sredi razpona. |
| **AUDNZD** | 1,2179 | D1 LL/LH od 1,25984 (28. 10.) → LL 1,20160 (25. 11.); H4 od 25. 11. višja dna 1,2021 → 1,2093 → 1,2131; cena v **odporu 1,2175–1,2195** (H4 vrhovi 23.–27. 11. 1,21921 / 1,21771, danes 1,21940) | odpor 1,2175–1,2195, višje 1,2222–1,2290 (konsolidacija 13.–18. 11.); podpora 1,2016–1,2093 | NZD NEJASNO, ni kandidat (FA-07 samo napoved) → **⏸️ WAIT / spremljanje**. [I] Tehnično je cena na mestu, kjer bi bearish ideja imela smisel – a brez FA potrditve ne. |

---

## 7. Povzetek in tempiranje

| # | Instrument | Smer (FA) | Cena | Območje interesa | Razveljavitev (D1 zaprtje) | Status |
|---|---|---|---|---|---|---|
| K1 | EURUSD | ↓ | 1,0891 | 1,0935–1,0990 (B do 1,1010) | > 1,1010 | **👀** (ne loviti zdaj) |
| K2 | AUDUSD | ↓ | 0,6613 | 0,6670–0,6720 | > 0,6750 | **💡** (sredi razpona, HTF podpora) |
| K3 | USDCAD | ↑ | 1,4276 | 1,4185–1,4230 | < 1,4180 | **💡** (⚠️ NEUJEMANJE, cena na odporu) |
| K4 | XAUUSD | ↓ | GC=F 3.657,6 (spot ❓) | 3.835–3.905 (B 3.730–3.760) | > 3.930 | **💡** (cena ❓, sredi nikjer) |

- **Ena stava:** K1–K4 = USD/Fed 9. 12.; tehnično vse štiri hkrati razveljavi DXY pod 103,48.
- **Okno tega tedna:** tor 1.–čet 3. 12. (London/NY open), z obzirom na HICP/ISM (tor), AU BDP (sre), NFP (pet). Pon 7.–sre 9. 12. pred FOMC: brez novih pozicij (mentorjev vzorec).
- **Kakovostnega setupa ta trenutek NI** – vse cene so izven con. To je veljaven izid.
- Viri cen: Yahoo Finance chart API (D1/1h/1wk), zajem 30. 11. ≈20:57 CET; ECB EXR 30. 11. 14:15 CET (navzkrižno). Surove datoteke: `data/ohlc/2026-11-30/`.
