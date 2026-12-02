## Za Dejana (po domače)
Včeraj smo pričakovali, da bo evro pred evropsko inflacijo še malo zrasel in da bo dolar po ameriških podatkih zjutraj pridobil. Odboj evra se je ustavil 9 pipov pod našo ravnjo. Padec po ameriških podatkih pa se je zgodil, kot smo pričakovali: evro je padel pod ponedeljkovo dno, zlato pod 3.609, dolarski indeks nad 104,59. Šest napovedi je bilo v resnici ena stava na dolar, zato rezultat še nič ne dokazuje.

## Povzetek za stran
- Ocenjenih 6 napovedi: 3 uresničene (ID-02, ID-03, V2-01), 3 neuresničene (ID-01, ID-04, V2-06).
- Brier sistem 0,167 proti naivni osnovi 0,157 – sistem malenkost slabši, statistično nepomembno (efektivno ena stava na USD/Fed ob ISM).
- Kanal »jastrebji Fed → višji donosi → močnejši USD, šibkejše zlato« je intraday deloval, čeprav je bila zlata ideja zjutraj umaknjena v ⏸️.
- Kaj bi spremenilo pogled: nič – gre za oceno; za naprej p0 računati iz ATR namesto ocene.

| Ideja | Ocena IA | Končni ugovor |
|---|---|---|
| Ocena napovedi 1. 12. | 3 od 6 | ID-01 in V2-06 sta isto vprašanje; ni neodvisnih vzorcev |

> ⚠️ Opomba glavnega Claude: neodvisni analitik datotek v `journal/napovedi/ocene/` ni smel zapisati (zavrnjeno dovoljenje v njegovem okolju). Glavni Claude zavrnitve ni obšel; ocene so začasno tu. Dejan naj odloči, ali jih prenese v `ocene/` (oblika je pripravljena spodaj).

## Ocene (za `ocene/2026-12-02-ocena-2026-12-01-jutro.md`)
Vir: Twelve Data spot 15M (`data/ohlc/2026-12-02/`, zajem 10:35 UTC), preverjeno z 1H in `data/ohlc/2026-12-01/`. Okno 06:36–20:00 CET = 05:36–19:00 UTC.

| ID | Izid | p | p0 | Komentar |
|---|---|---|---|---|
| 2026-12-01/ID-01 | 0 | 0,30 | 0,25 | najvišje 1,09259 ob 11:30 CET (Twelve Data 15M) – 9,1 pipa pod 1,0935 |
| 2026-12-01/ID-02 | 1 | 0,45 | 0,45 | prvič ≤1,0864 v sveči 16:00 CET (Twelve Data 15M, low 1,08527) |
| 2026-12-01/ID-03 | 1 | 0,50 | 0,55 | prvič ≤3.609 v sveči 16:15 CET (Twelve Data 15M spot, low 3.607,63); dno okna 3.594,98 |
| 2026-12-01/ID-04 | 0 | 0,20 | 0,22 | najvišje 3.677,28 ob 13:30 CET (Twelve Data 15M spot); terminska 3.704,2 se ne upošteva |

## Ocene (za `ocene/2026-12-02-ocena-2026-11-30.md`)
| ID | Izid | p | p0 | Komentar |
|---|---|---|---|---|
| 2026-11-30/V2-06 | 0 | 0,40 | 0,35 | EURUSD 1. 12. najvišje 1,09259 ob 11:30 CET (Twelve Data 15M) – 9,1 pipa pod 1,0935 |
| 2026-11-30/V2-01 | 1 | 0,60 | 0,55 | DXY (Yahoo DX-Y.NYB) prvič ≥104,59 v 15M sveči 1. 12. 16:00 CET (high 104,715); brez D1 zaprtja pod 103,48 |

Brier: jutro 4 napovedi sistem 0,171 / naivna 0,154; datoteka 2208 0,160 / 0,1625; skupaj 0,167 / 0,157.

## Pričakovali smo → zgodilo se je → zakaj
- **ID-01, V2-06:** odboj EURUSD do 1,0935 ob HICP → vrh 1,0926 že pred objavo, po objavi ni zagona → mehkejši HICP (3,7 % proti 3,9 %) je golobji za ECB, pokrivanje kratkih ni dobilo sprožilca.
- **ID-02:** zdrs pod 1,0864 ob ISM → ob 16:00 CET z 1,0886 na 1,0853 → SR3 jun. 27 +4 bt, ZT nižje, DXY 104,44 → 104,72: kanal Fedove poti je deloval.
- **ID-03:** zlato pod 3.609 → najprej 3.677, nato −55 USD do 3.595 → višji donosi (10Y 4,99 → 5,06 %) in močnejši USD.
- **ID-04:** zlato nad 3.685 ob šibkem ISM → ISM ni bil šibek, vrh 3.677 pred objavo → past: terminska je dosegla 3.704 (premija ≈27 USD).
- **V2-01:** DXY do 104,59 → preseženo ob ISM, zaprtje 104,72 → ponovno vračunana jastrebja pot Feda. (Sveča DXY 11:00 CET z low 103,938 je verjetno napačen tick.)

## Odprte napovedi (status 2. 12. ≈11:25 CET)
Na poti: P-02, P-06, P-04, AU-02, AU-03, AU-04, V2-02 (SR3 jun. 27 4,755 %), V2-04, FA-01, SA-02, SA-09, SA-01, SA-07, SA-08, SA-05. Tesno: FA-08 (USDJPY ≤161 – danes spot nad 161!), FA-04, SA-04. Proti: P-03, V2-03 (WTI 88), AU-01, FA-02, FA-03. Nevtralno: P-01, P-05, V2-05, SA-06, FA-07, FA-10. ❓: FA-05, FA-09, FA-06, SA-10.
