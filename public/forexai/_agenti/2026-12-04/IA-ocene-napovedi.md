## Za Dejana (po domače)
Danes se je dokončno odločila ena stara napoved. Pričakovali smo, da se bo evro pred nadaljnjim padcem še enkrat odbil navzgor do 1,0935. Odboja ni bilo: evro je danes zjutraj padel pod 1,0800, zato napoved ni uspela. Smer zgodbe pa drži, ker je evro na najnižji ravni po približno 20 mesecih in dolar je močan. Pri zlatu se je včerajšnji skok obrnil: zlato je z 3.776 padlo nazaj na približno 3.640. Danes popoldne ob 14:30 je ameriško poročilo o zaposlovanju, ki lahko še premakne vse napovedi z rokom danes.

## Povzetek za stran
- Uradno ocenjena 1 napoved: **P-01 = 0** (EURUSD ni prišel do 1,0935, ampak je 4. 12. ob 08:30 padel pod 1,0800; Twelve Data, Yahoo ni v zajemu).
- Nobena napoved z rokom 4. 12. še ni zapadla (zaprtja in fiksing ECB bodo popoldne/zvečer, po NFP). Vse štiri so trenutno daleč na pravi strani praga.
- Skupaj 9 uradnih ocen: **sistem 0,250 / naivna 0,239**. Sistem je še vedno malo slabši od naivne osnove, razlika je šum (≈4 neodvisne stave).
- Neuradno (predlog 2. 12.): TA-1 = 1 in FA-J04 = 1, torej je skupina »EURUSD in AUD dol« letela v pravo smer.
- Kaj bi spremenilo pogled: zelo šibek NFP danes ob 14:30, ki bi naenkrat obrnil celo skupino USD (G1). Današnje roke (SA-02/SA-09) bi lahko ogrozil le skrajen premik (>1,7 %).

| Ideja | Ocena IA | Končni ugovor |
|---|---|---|
| P-01 EURUSD 1,0935 pred 1,0800 | 0 – ni uspela | Brownov p0 ≈0,67 – odboj je bil po naključnem sprehodu celo verjetnejši; vir je zamenjan (Yahoo ni v zajemu) |
| TA-1 (neuradno) EURUSD ≤1,0806 pred ≥1,0926 | 1 – uspela | ista stava kot P-01/FA-01/P-02 (USD/Fed), ne štej ločeno |
| FA-J04 (neuradno) AUDUSD 1H <0,6600 | 1 – uspela | p 0,40 < p0 0,45: sistem je dal manj kot naivna osnova in vseeno »zadel« – Brier slabši od naivnega |
| Zlato (FA-04, AU-02..04, P-03/04) | na poti / razdeljeno | včerajšnji »odklop zlata« se je v enem dnevu obrnil (−3,6 %). Moj alarm 3. 12. je bil delno recency |
| Napovedi 4. 12. (SA-01/02/07/09) | na poti, varne pred NFP | ocenijo se ob naslednjem zagonu (7. 12.) |

## Integriteta
SHA-1 vseh petih zaklenjenih datotek se ujema z `_ZAKLEPI.txt` (`shasum`, 4. 12. ≈10:58 CET). Štiri datoteke so `-r--r--r--`, `2026-12-01-0636-jutro-intraday.md` je še vedno `-rw-` (vsebina nespremenjena). V `_ZAKLEPI.txt` je še vedno vrstica za `2026-12-02-1235-jutro.md` brez zgoščene vrednosti, datoteka pa ne obstaja (glej opozorilo v predlogu 2. 12.). Dejan naj vrstico odstrani ali pod njo doda opombo.

## Uradne ocene (`journal/napovedi/ocene/2026-12-04-ocena-2026-11-30-2150.md`)
| ID | Izid | p | p0 | Komentar |
|---|---|---|---|---|
| 2026-11-30/P-01 | 0 | 0,60 | 0,55 | prvič ≤1,0800 v 15M sveči 4. 12. 08:30 CET (low 1,07996; najnižje 1,07988 ob 10:30 CET, Twelve Data spot); najvišje od 1. 12. 1,09259 (1. 12. 11:30 CET), 9,1 pipa pod 1,0935 |

Zamenjava vira: P-01 določa Yahoo `EURUSD=X`, ki ga zajem nima. Prag je bil presežen v petih 15M svečah (do 1,2 pipa), zato je razlika med viri malo verjetna, ni pa izključena. Izid 1 bi bil tudi ob drugačnem Yahoo low mogoč samo ob +132 pipih do 9. 12. **Predlog glavnemu Claude:** v `tools/cene.py` dodaj Yahoo `EURUSD=X` in `AUDUSD=X` (dnevno), sicer P-02, P-05 in P-06 ne bodo ocenljive po svojem viru.

## Neuradno (predlog 2. 12., ni zaklenjen, ne šteje v evidenco)
| ID | Izid | p | p0 | Komentar |
|---|---|---|---|---|
| 2026-12-02/TA-1 (NEURADNO) | 1 | 0,60 | 0,51 | prvič ≤1,0806 v 15M sveči 4. 12. 01:45 CET (low 1,08043, Twelve Data); najvišje od 2. 12. 12:35 do dotika 1,08712 – 1,0926 ni bil dosežen |
| 2026-12-02/FA-J04 (NEURADNO) | 1 | 0,40 | 0,45 | prvo 1H zaprtje <0,6600 v sveči 4. 12. 06:00 CET (0,65851, Twelve Data); zadnja 1H 10:00 CET 0,65592 |

Neuradni Brier (TA-3, TA-1, FA-J04; n = 3): sistem 0,194 / naivna 0,194.

## Brier – sistem proti naivni osnovi (vse uradne ocene)
| Nabor | n | Sistem | Naivna |
|---|---|---|---|
| Ocene 2. 12. (ID-01..04, V2-01, V2-06) | 6 | 0,167 | 0,157 |
| Ocene 3. 12. (FA-08, AU-01) | 2 | 0,445 | 0,455 |
| Nova 4. 12. (P-01) | 1 | 0,360 | 0,3025 |
| **Skupaj uradno** | **9** | **0,250** | **0,239** |

Zadetki: 4/9 (ID-02, ID-03, V2-01, AU-01). Neodvisnih vprašanj je ≈4 (Fed/USD 1. 12., MoF/USDJPY, zlato spot, odboj EURUSD v swingu). Sklepa o napovedni moči še ni.

## Pričakovali smo → zgodilo se je → zakaj
- **P-01:** pričakovali smo retest prebite konsolidacije (1,0935) zaradi gneče kratkih EUR → najvišje 1,0926 (1. 12. ob HICP), nato padec skozi 1,0800 → kratke pozicije niso bile prisiljene zapirati, ker je trg vsak ameriški podatek bral skozi vračunano Fedovo pot (SR3 jun. 27 je danes 4,775 %, 30. 11. 4,685 %, torej +9 bp v štirih dneh). »Gneča kratkih« je bila HIPOTEZA brez svežega COT (zadnji 17. 11.). Lekcija: protiodbojev ne napovedujmo na podlagi pozicioniranja, ki ga ne izmerimo.
- **TA-1 / FA-J04 (neuradno):** USD močan čez celo paleto (DXY 105,26 ob 09:00 CET, novo lokalno visoko) → AUD je pod 0,6560, EURUSD pod 1,0800. Pozor: to je ena stava z G1. Danes je izid dober, NFP pa lahko vse obrne naenkrat.
- **Zlato:** 3. 12. sem opozoril, da »kanal Fed → zlato ne deluje«. Danes je zlato spot 3.640 (−136 USD od vrha 3.776 ob 14:00 CET 3. 12.), GC=F 3.662. Enodnevni skok sem prehitro razglasil za razcep. To je bila delno moja recency napaka. Pravilno ostaja, da diagnoza (ETF/COT) manjka, zato ne vemo, ali je šlo za kratkotrajno pokrivanje ali za nekaj trajnejšega.

## Status odprtih napovedi (4. 12. ≈10:50 CET)
Viri: Twelve Data spot (FX, XAU) 15M/1H do 09:48 UTC; Yahoo DXY, GC=F, CL=F, SR3M27 do ≈09:38 UTC; ^GSPC, ^NDX in VIX RTH zaprtje 3. 12.

| ID | Rok | Status | Stanje |
|---|---|---|---|
| 11-30/SA-02 (ECB EURUSD 4. 12. <1,1000) | danes 14:15 fiksing | na poti, skoraj gotovo | spot 1,0803 |
| 11-30/SA-09 (DXY zaprtje 4. 12. >103,50) | danes | na poti | 105,22 |
| 11-30/SA-01 (VIXCLS 4. 12. <25) | danes | na poti | RTH 3. 12. 18,46 (globalne ure 21,0) |
| 11-30/SA-07 (AUDJPY 4. 12. >104) | danes | na poti | 105,56 (TD; Yahoo ni v zajemu) |
| 12-02/FA-J02 NEURADNO (SR3M27 ≥4,70 %) | danes ≈14:00 | na poti | 4,775 % |
| 11-30/P-05 (AUDUSD 0,6670 pred D1 zaprtjem <0,6560) | 8. 12. | **ogrožena** | 0,6559 v 15M; vrh 0,66618 (1. 12.); današnje zaprtje pod 0,6560 jo reši z 0 (Yahoo ni v zajemu) |
| 11-30/FA-02 (ECB AUDUSD 11. 12. <0,6611) | 11. 12. | obrat → **za** | spot 0,6559 |
| 11-30/FA-07 (ECB AUDNZD 10. 12. <1,2179) | 10. 12. | proti | 1,2223 (vrh 1,2297) |
| 11-30/FA-01 (ECB EURUSD 16. 12. <1,0894) | 16. 12. | na poti | 1,0803 |
| 11-30/FA-10 (ECB EURGBP 0,8250–0,8450) | 16. 12. | na poti | 0,8359 |
| 11-30/FA-04 (GC=F 18. 12. <3.657,6) | 18. 12. | **na meji** (3. 12.: proti) | 3.662,3 |
| 11-30/SA-05 (GC=F 11. 12. <3.900) | 11. 12. | na poti | 3.662,3 (vrh 3.803,6) |
| 11-30/SA-04 (WTI 11. 12. <90) | 11. 12. | na poti | 82,73 |
| 11-30/SA-08 (S&P 11. 12. >7.000) | 11. 12. | na poti | 7.406 (3. 12.) |
| 11-30/V2-02 (SR3M27 8. 12. ≥4,550 %) | 8. 12. | na poti | 4,775 % |
| 11-30/V2-03 (WTI ≤77,78) | 31. 12. | proti | najnižje 82,29 |
| 11-30/V2-04 (NDX ≥28.593) | 18. 12. | proti | vrh 27.746 |
| 11-30/V2-05 (AUDUSD ≤0,6430) | 17. 12. | proti, razlika se manjša | najnižje 0,65553 |
| 11-30/P-02 (EURUSD ≤1,0745) | 8. 1. | na poti | 1,0799 najnižje, 54 pipov |
| 11-30/P-06 (EURUSD ≤1,0640) | 31. 3. | na poti | 1,0803 |
| 11-30/P-03 (GC=F 3.835 pred 3.425) | 18. 12. | na poti | vrh 3.803,6, zdaj 3.662 |
| 11-30/P-04 (GC=F ≤3.430) | 15. 1. | proti | 3.662 |
| 11-30/AU-02 (spot ≤3.500,3) | 18. 12. | proti | najnižje 3.571,30, zdaj 3.640 |
| 11-30/AU-03 (brez D1 zaprtja >3.892) | 18. 12. | na poti (manj ogrožena) | najvišje D1 zaprtje 3.761 (3. 12.) |
| 11-30/AU-04 (spot ≤3.312) | 29. 1. | proti | 3.640 |
| 11-30/SA-06 (EURUSD ob FOMC 9. 12.) | 9. 12. | nevtralno | dogodek še ni bil |
| 11-30/FA-03, FA-05, FA-06, FA-09, SA-10 | 11.–18. 12. | ❓ | Valet, FRED realni, ECB AAA, MPT niso v zajemu (USDCAD spot 1,4284 proti 1,4278 30. 11.) |
| 12-02/FA-J03 NEURADNO (USDJPY ≤159,00) | 9. 12. | proti | najnižje od 2. 12. 160,19; zdaj 161,06 |

## Kaj se učimo
1. **Protiodboji na podlagi neizmerjenega pozicioniranja** (P-01, V2-06, ID-01, TA-3: »gneča kratkih«, »odboj ob HICP/ADP«) so 0/4. Vse štiri so bile stava proti trendu brez COT podatka. Edini uspešen protiodboj je AU-01 (zlato 3.685), ki pa je uspel zaradi vzroka, ki ga ekipa ni napovedala. Skupaj je to 1/5. To je zdaj najbolj ponovljiv vzorec napak v dnevniku.
2. **p0 še vedno ni izračunan:** pri P-01 bi Brown dal ≈0,67, glavni Claude je dal 0,55. Pri FA-08 je bilo obratno (0,78 proti ≈0,52). Napaka p0 gre v obe smeri, zato primerjava »sistem proti naivni« ni zanesljiva, dokler p0 ne računa skripta.
3. **Moja napaka (recency):** zlato 3. 12. sem enodnevni +5,7 % razglasil za odklop kanala. Pred razglasitvijo razcepa zahtevam vsaj 2 dni ali podatek o tokovih.
4. **Danes ob 14:30 NFP:** pet napovedi (SA-01/02/07/09, FA-J02) ima rok danes. Po G1 so vse ena stava na močan USD. En šibek podatek jih lahko ogrozi hkrati (oddaljenosti pa so velike: DXY 1,7 %, EURUSD 1,8 %).
