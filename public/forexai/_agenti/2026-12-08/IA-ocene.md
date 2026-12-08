## Za Dejana (po domače)
Napovedali smo dve stvari za ponedeljek: da bo dolar proti jenu zvečer nižje kot v petek in da bo ameriški tehnološki indeks Nasdaq zaprl pod petkovo ceno. Obe sta se uresničili. Pri jenu pa smo imeli prav iz napačnega razloga. Pričakovali smo, da se bo okrepil jen zaradi novic o japonski centralni banki. Jen se ni okrepil, saj je proti evru celo oslabel. Oslabel je dolar proti vsem valutam. Nauk je, da zadetek še ne pomeni, da je zgodba pravilna. Vedno preverimo, katera od obeh valut se je v resnici premaknila.

## Povzetek za stran
- Ocenjeni napovedi: J1 (USDJPY pod 160,68 ob 7. 12. 22:00 CET) = 1 in N4 (Nasdaq 100 pod 26.895 v ponedeljek) = 1.
- Brier teh dveh: sistem 0,152, naivna osnova 0,292. Skupaj z ocenami do 5. 12. (n = 19, približno) je sistem 0,216, naivna osnova 0,214, torej sta izenačena.
- J1: smer drži, mehanizem ne. EURJPY je bil +0,18 %, padec je prišel od šibkega dolarja (DXY −0,28 %), ne od jena.
- N4: vrzel ob odprtju −1,2 %, zaprtje −1,64 %. To se sklada z razlogom »novica še ni v ceni«, vzrok pa ni preverjen.
- Kaj bi spremenilo oceno: nič, ker sta oba izida mehanska (Twelve Data in Yahoo zaprtji).
| Ideja | Ocena IA | Končni ugovor |
|---|---|---|
| — ocene napovedi | — | — |

## Podrobnosti
Zajem: `data/ohlc/2026-12-08/` (07:40 UTC). Ocene: `journal/napovedi/ocene/2026-12-08-ocena-2026-12-06-1940.md`, `…-2026-12-05-1000.md`. SHA-1 obeh datotek z napovedmi se ujema z `_ZAKLEPI.txt`.

Pregled drugih potečenih napovedi: do 8. 12. 09:00 CET ni bilo neocenjenih napovedi s pretečenim horizontom, razen J1 in N4. FA-04 (USDJPY ≤159,00 do 11. 12.) je še odprta, najnižje 7.–8. 12. je bilo 160,14.

### Vmesno stanje (ne ocenjujem, preverjanje 9. 12.)
| ID | Pogoj | Stanje 8. 12. 07:40 UTC | Vir |
|---|---|---|---|
| 2026-11-30/P-05 | AUDUSD ≥0,6670 preden D1 zapre pod 0,6560 (1.–8. 12.) | najvišje od 1. 12.: 0,66618 (1. 12.), 8,2 pipa pod ciljem. Najnižje D1 zaprtje 0,65850 (7. 12.). 8. 12. trenutno 0,65778, dno dneva 0,65514 (znotraj dneva pod mejo, šteje pa samo zaprtje). Do cilja je še +92 pipov, do meje −18. **Skoraj gotovo 0**, ker sta oba preostala izida 0. | Twelve Data AUD/USD 1D |
| 2026-11-30/V2-02 | SR3M27 ob zaprtju 8. 12. ≥4,550 % | zadnja 95,280 → 4,720 %, +17 bp nad pragom. Ves 7. 12. je bil v pasu 95,255–95,295. Zelo verjetno 1, razen če bi bil 8. 12. velik golobji premik pred FOMC. | Yahoo SR3M27.CME 1H |

### Opozorilo za tedensko metriko
Oba današnja zadetka sta prinesla dobro točko, a J1 je »uspeh dotika ≠ teza« (glej tudi FA-05, AU-01). Ob sobotni metriki J1 označi kot zadetek iz tujega razloga, kot AU-01.
