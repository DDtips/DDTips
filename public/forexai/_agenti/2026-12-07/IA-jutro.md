# IA – jutranji pregled 7. 12. 2026 (≈08:45 CET)

## Za Dejana (po domače)
Strinjam se, da danes ne naredimo nič: stave na ameriške obresti so do stotinke enake kot v petek, jen se po japonski novici ni okrepil, prava odločitev pa pride šele v sredo zvečer. V osnutku sem našel nekaj napačnih številk: tedenska rast ameriškega 2-letnega donosa je bila manjša, kot piše, frank ni na enoletnem dnu proti jenu, zlato pa se je ponoči dvigovalo in spuščalo počasneje, kot je opisano. Od dveh predlaganih novih napovedi podpiram samo tisto o zlatu, in to z nižjo verjetnostjo. Napoved o funtu je v resnici met kovanca.

## Povzetek za stran
Sklep »bias nespremenjen, danes ni intraday« drži. Preveril sem ga na SOFR (vsi roki 2027 so od petka 21:00 UTC nespremenjeni), USDJPY (160,72 > 160,68) in koledarju. Popraviti je treba 4 številke. Nobena napoved še ni zrela (prvi rok je 7. 12. ob 22:00).

| Ideja | Ocena IA | Končni ugovor |
|---|---|---|
| K1 EURUSD ↓ 👀 | PODPIRAM Z ZADRŽKI | Cona 1,0900–1,0926 je dosegljiva predvsem ob golobjem Fedu, ko pogoj SOFR ≥ 4,65 % verjetno ne velja (izvedljivost nizka). |
| K6 CHFJPY 💡 | PODPIRAM ⏸️ po 22:00, če test ne uspe | Padec je posledica šibkega franka, ne jena. Par ni na enoletnem dnu (30. 9.: 187,10). |
| K5 AUDCAD 💡 | PODPIRAM (NIZKA) | Šele po RBA in BoC. Rekordni kratki AUD pomenijo tveganje odboja. |
| J7-01 GBPUSD | NE PODPIRAM | p − p0 = 0,05. Vračunanost BoE je ❓, govor ima dve smeri. |
| J7-02 XAUUSD | PODPIRAM Z ZADRŽKI | p 0,88 je previsoka. Empirično p0 ≈ 0,75, Brown 0,54–0,69 → predlagam p 0,80, p0 0,72. |

## Podrobnosti

**1. Ocene napovedi.** SHA-1 vseh treh zaklepov (4., 5. in 6. 12.) se ujema z `_ZAKLEPI.txt`. Zrelih napovedi ni. Najzgodnejši roki: N4 in J1 7. 12. ob 22:00, V2-02 in P-05 8. 12. Datoteke z ocenami danes ni.
Stanje (cene 7. 12. ob 08:00 CET):
- **Na poti:** V2-02 (SR3M27 4,725 ≥ 4,55), FA-05 (realni 10Y 2,95 ≥ 2,60), SA-04 (WTI 84,3 < 90), SA-05 (GC=F 3.791 < 3.900), SA-08 (S&P 7.297 > 7.000), FA-10 (EURGBP 0,8335 v pasu), FA-02/11. 12. (AUDUSD 0,6588 < 0,6611, a le za 23 pipov).
- **Proti:** FA-04/18. 12. (GC=F 3.791, potreben < 3.657,6), FA-07 (AUDNZD 1,2234 > 1,2179), FA-06 (EA 2Y 3,044 % 3. 12. > 3,02), rahlo J1 (USDJPY 160,72 > 160,68).
- **Nevtralno / odloči dogodek:** N1 in FA-02 (dot 9. 12.), R1 (RBNZ), N3 (SNB), N2 (COT 11. 12.), N4 (^NDX: ravni terminskih ❓), FA-03 (Valet 30. 11. ni v zajemu).

**2. Preverjene številke** (`data/ohlc/2026-12-07`, `data/zajem/2026-12-06|07`):
✓ EURUSD −0,98 %, GBPUSD −0,79 %, AUDUSD −0,92 %, USDCHF +2,0 %, XAU +3,16 %, Brent −2,6 %, WTI +1,5 %, BTC −19,5 % (dno 40.841, 5. 12. 13 UTC), DXY +0,90 % in šesti tedenski dobiček zapored (od tedna 26. 10.), NDX −2,59 %, SPX −1,47 %, RUT −0,21 %, VIX +17,4 %, 10Y −5 bp, EU banke −1,0 %, US regionalne banke −0,4 %, USDJPY vrh 160,98 (03 UTC), EURUSD dno 1,0790 (najnižje od apr. 2025 = 20 mesecev), skok na 1,0857.
✓ **EA 2Y 3,04 %** je podprt: `zajem/2026-12-06/ea2y.csv` 3. 12. = 3,0441. Razlika 1,8159 = 181,6 bp, +17,5 bp proti 25. 11. Vir je ea2y.csv, ne obresti.json.
✓ **SOFR**: Z26 4,2875, H27 4,57, M27 4,725, U27 4,755, Z27 4,705; petek 21:00 UTC je enak na vseh rokih. »Marec +0,5 bp« ni podprt (0,0); FA pravi 0,0.
✓ **Bailey 10:15**: TradingView koledar 09:15 UTC (HIGH). BoE ga na svoji strani ni potrdil – sekundarni vir.
✗ Popravki: glej odgovor glavnemu Claude.

**Hipoteze, predstavljene kot dejstvo:** (a) »Trg za december vračunava dvig, ekonomisti ga ne« – vir je naslov investingLive, odstotek je ❓; označi kot PRIBLIŽEK. (b) »Če Bailey reče …, bo funt padel/zrasel« in »prvi odziv dolarja navzdol« → »pričakujemo« (hipoteza). (c) »Dvig BoJ je že vračunan« sloni na ≈86 % iz medijev ≈30. 11. → PRIBLIŽEK.

**3. Napovedi.** J7-01: trenutna cena (1,29944) je praktično na pragu, zato p0 = 0,50. Δ 0,05 je znotraj šuma enega govora in temelji na nemerjeni vračunanosti → zavrnjeno. J7-02: razdalja +3,21 % / −3,73 %, 58 urnih sveč. Empirično (3.562 drsnih oken, 1H Twelve Data) 0,747. Brown pri σ 60 d 1,63 % je 0,69, pri σ 20 d 1,97 % pa 0,54. Ponoči je bil razpon 1,8 % v 3 urah brez novice, zato 0,88 ni upravičena. Okno brez večjih US objav upraviči rahlo nad p0. Delno se prekriva s SA-05 (GC=F < 3.900, 11. 12.), vendar sta instrument in horizont različna.

**4. Najmočnejši nasprotni argument k »danes nič«:** zaradi Baileyja in RBA se lahko GBP in AUD premakneta brez nas. GBP bias je nevtralen, zato je WAIT po §3 pravilen. Ugovora ni.
