# IA – ocena napovedi pred tedenskim obetom (6. 12. 2026, ~19:15 CET)

## Za Dejana (po domače)
Ta vikend se ni iztekla nobena nova napoved, zato danes ni novih ocen. Vse, ki so se iztekle do petka, smo ocenili že v soboto.
Večina odprtih napovedi o dolarju trenutno kaže v pravo smer (evro okoli 1,083, avstralski dolar pod 0,66). Tiste o zlatu, ki so stavile na padec, pa so daleč od cilja, ker se je zlato po petkovih slabih podatkih o zaposlovanju dvignilo na približno 3.790.
Prvi pravi test bo seja Feda v sredo zvečer (9. 12.), ki bo odločila več napovedi hkrati.

## Povzetek za stran

| Ideja | Ocena IA | Končni ugovor |
|---|---|---|
| Ocena 6. 12. | ni novih ocen | Do 6. 12. 19:00 ni poteklo nobeno neocenjeno obdobje; napovedi tipa »A preden B« ostajajo nerazrešene (trgi so bili zaprti). |
| N1 dot plot 2027 ≥ 4,375 % | na poti | Trg (SOFR jun. 27) 4,725 % je nad pragom, a odbor je septembra kazal 4,125 %. Odloči SEP 9. 12. |
| N2 COT AUD manj kratko | nevtralno | Novega podatka ni; AUD je 4. 12. padel za 0,7 %, kar ne kaže na nadaljnje pokrivanje (hipoteza). |
| N3 SNB hold + napoved 2027 > 0,8 % | nevtralno | Novih podatkov ni; EURCHF 0,9226 (frank šibkejši) podpira razlog. |
| N4 NDX 7. 12. pod 26.895 | nevtralno do proti | Bitcoin je v nedeljo okreval s sobotnega dna 40.864 na ≈46.470, kar oslabi argument »kripto zlom čez vikend«. |
| Integriteta | PODPIRAM Z ZADRŽKI | Vseh 7 SHA-1 se ujema; `2026-12-01-0636` in `2026-12-05-1000` še nista samo za branje. |

## Podrobnosti

### 1. Kaj je poteklo
Pregledane so vse datoteke v `journal/napovedi/` in 8 ocen v `ocene/`. Vse napovedi z rokom do 4. 12. so bile ocenjene 5. 12. (17 ocen, glej `ocene/2026-12-05-tedenska-metrika.md`). Najzgodnejši naslednji rok je 8. 12. (P-05, AU-01 – AU-01 je že ocenjen, V2-02). FX in terminski trgi so bili od petka 4. 12. 23:00 CET zaprti, zato se nobena napoved »doseže / preden« ni mogla razrešiti. Datoteka ocene zato **ni ustvarjena** (po navodilu).

### 2. Zaklepi (shasum, 6. 12.)
Vseh sedem datotek se ujema z `_ZAKLEPI.txt`: 2300 (434f3cca), 2150 (c3321f48), 2208 (28001485), 2258 (3e5015bd), 0636 (c3444938), 1116 (02fdeb3e), 1000 (bff99ff9). `2026-12-04-1116` je zdaj samo za branje. `2026-12-01-0636` in `2026-12-05-1000` sta še `-rw-r--r--`, zato ju je treba ročno zakleniti (`chmod a-w`). Vrstica `2026-12-01-2230-mentor.md` v `_ZAKLEPI.txt` nima datoteke v tej mapi, kar je pričakovano, ker gre za zasebno mapo.

### 3. Stanje odprtih (zadnji podatki: petek 4. 12., zajem `data/ohlc/2026-12-06/`, 18:01 UTC)
| ID | Rok | Stanje | Vrednost |
|---|---|---|---|
| 2026-12-05/N1 dot 2027 ≥ 4,375 | 9. 12. | na poti | SR3M27 95,275 → 4,725 % (4. 12. 21:59 UTC) |
| 2026-12-05/N2 COT AUD > −167.381 | 11. 12. | nevtralno | brez novega podatka |
| 2026-12-05/N3 SNB | 10. 12. | nevtralno | EURCHF 0,9226 (najvišje v tednu) |
| 2026-12-05/N4 NDX < 26.895 | 7. 12. | nevtralno do proti | BTC-USD 6. 12. ≈46.470 (pet. konec ≈45.360, sob. dno 40.864) |
| 2026-12-04/FA-02 dot 2027 ≥ 4,375 | 9. 12. | na poti | isti gonilnik kot N1 (dvojna stava) |
| 2026-12-04/FA-04 USDJPY ≤ 159,00 | 11. 12. | proti | dno 160,42; zaprtje 160,68 |
| 2026-11-30/P-05 AUDUSD 0,6670 preden D1 < 0,6560 | 8. 12. | proti (bližje spodnji meji) | zaprtje 0,65854, vrh 0,66618; Yahoo ni v zajemu, TD 15M |
| 2026-11-30/V2-02 SR3M27 ≥ 4,550 % 8. 12. | 8. 12. | na poti | 4,725 % |
| 2026-11-30/P-03 GC=F 3.835 preden 3.425 | 18. 12. | na poti | GC=F vrh 3.821,8 (4. 12.), zaprtje 3.783,3 |
| 2026-11-30/P-04, AU-02, AU-04 (zlato navzdol) | 15. 1. / 18. 12. / 29. 1. | proti | spot 3.790,5, GC=F 3.783 |
| 2026-11-30/AU-03 spot D1 ne nad 3.892 | 18. 12. | na poti | najvišje zaprtje 3.784 |
| 2026-11-30/FA-04 GC=F 18. 12. < 3.657,6 | 18. 12. | proti | 3.783,3 |
| 2026-11-30/SA-05 GC=F 11. 12. < 3.900 | 11. 12. | na poti | 3.783,3 |
| 2026-11-30/FA-01 ECB EURUSD 16. 12. < 1,0894 | 16. 12. | na poti | ECB 4. 12. 1,0801 |
| 2026-11-30/FA-10 EURGBP 0,825–0,845 | 16. 12. | na poti | 0,8335 |
| 2026-11-30/FA-02 AUDUSD 11. 12. < 0,6611 | 11. 12. | na poti | 0,6585 |
| 2026-11-30/FA-03 USDCAD 11. 12. > 30. 11. | 11. 12. | proti | 1,4212 proti ≈1,4278 (Valet 30. 11. ni preverjen) |
| 2026-11-30/FA-07 AUDNZD 10. 12. < 1,2179 | 10. 12. | proti | 1,2235 |
| 2026-11-30/FA-05 realni 10Y ≥ 2,60 | 11. 12. | ❓ | realni donos ni v zajemu; nominalni 10Y 5,02 % |
| 2026-11-30/FA-09 MPT ≥ 4,55 | 11. 12. | na poti (posredno) | SOFR jun. 27 4,725 % |
| 2026-11-30/FA-06 ECB 2Y ≤ 3,02 | 18. 12. | ❓ | ni v zajemu |
| 2026-11-30/FA-08 | – | že ocenjena | – |
| 2026-11-30/SA-04 WTI < 90 | 11. 12. | na poti | 83,15 |
| 2026-11-30/SA-06 EURUSD ±0,5 % ob FOMC | 9. 12. | nevtralno | – |
| 2026-11-30/SA-08 S&P > 7.000 | 11. 12. | na poti | 7.297 |
| 2026-11-30/SA-10 korelacija > 0 | 11. 12. | nevtralno | ni izračunano |
| 2026-11-30/P-02, P-06 EURUSD ≤1,0745 / ≤1,0640 | 8. 1. / 31. 3. | nevtralno | dno 1,07904 |
| 2026-11-30/V2-03 WTI ≤ 77,78 | 31. 12. | nevtralno | dno 81,65 |
| 2026-11-30/V2-04 NDX ≥ 28.593 | 18. 12. | proti | vrh 27.747, zaprtje 26.895 |
| 2026-11-30/V2-05 AUDUSD ≤ 0,6430 | 17. 12. | nevtralno | dno 0,65544 |
| 2026-12-04/TA-01 | – | že ocenjena (0) | – |

### 4. Opombe za naslednjo oceno
- FOMC 9. 12. odloči **N1, FA-02 (1116), SA-06, FA-09 in posredno FA-01/V2-02**. To je ponovno »en dogodek, več napovedi«. N1 in FA-02 (1116) sta ista trditev z različnim p (0,60 proti 0,50) in p0 (0,50 proti 0,35). Pri metriki naj se štejeta kot ena skupina.
- **Vsebinsko nasprotje p0:** za isto trditev je ekipa 4. 12. zapisala p0 0,35, 5. 12. pa 0,50. Med 4. in 5. 12. je prišel šibek NFP, ki p0 za jastrebji dot kvečjemu zniža. Dvig p0 ni pojasnjen.
- P-05 je treba oceniti 9. 12. Yahoo AUDUSD=X še vedno ni v zajemu, zato bo spet ocenjen po TD z opozorilom.
- FA-05 (realni 10Y) in FA-06 (ECB 2Y) potrebujeta Treasury ali FRED in ECB YC (WebFetch) 14. ali 18. 12.
