## Povzetek za stran
Ocenjene so 3 napovedi s potečenim horizontom. Integriteta: SHA-1 vseh treh izvornih datotek se ujema z `_ZAKLEPI.txt`.
- AUDUSD odboj na 0,6670 (P-05): **0**. Vrh 0,66618, 8 pipov pod pragom. Ni bilo niti zaprtja pod 0,6560.
- Terminska SOFR jun. 2027 ≥ 4,55 % (V2-02): **1**. Zaprtje 8. 12. je bilo 4,760 %.
- RBNZ pot OCR za Q4 2027 < 3,75 % (R1): **1**. Pot 3,42 %, vir Westpac, ker je rbnz.govt.nz vrnil 403. Napoved je zadela, njen razlog (golobja RBNZ) pa ne drži, saj je bil MPS jastrebji.
Brier za te 3: sistem 0,176 / naivna 0,167. Kumulativno (n = 22): sistem 0,210 / naivna 0,207. Sistem še vedno ne premaga naivne osnove.
Kaj bi spremenilo pogled: FOMC danes zvečer (N1, FA-02, SA-06) odloči naslednji sklop.

| Ideja | Ocena IA | Končni ugovor |
|---|---|---|
| P-05 AUDUSD odboj | 0 | Tretji neuspeli »odboj iz gneče kratkih« (P-01, V2-06, P-05). Tudi p0 0,50 je bil previsok, Brown da ≈0,45. |
| V2-02 SOFR M27 | 1 | Zadetek, a p (0,65) < p0 (0,70). Sistem je spet podcenil status quo. |
| R1 RBNZ | 1 | Zadetek iz tujega razloga: pot se je dvignila za 27 bt. p0 je bil vzet iz trga, za projekcijo CB pa bi moral biti iz zadnje projekcije (≈0,85+). |

## Za Dejana (po domače)
Avstralski dolar se v prvem tednu decembra ni odbil navzgor, kot je ekipa ugibala. Ostal je v ozkem pasu nekoliko nižje, zato ta napoved ni uspela. Trg je ves teden pričakoval, da bo ameriška centralna banka obresti držala visoko, kar je ekipa pravilno predvidela. Novozelandska centralna banka je dvignila obresti in napovedala še enega ali dva dviga. Ekipa je napovedala, da njena pot ostane pod določeno mejo, kar se je zgodilo, a zato, ker je bila meja visoko, ne zato, ker bi bila banka mehka. Skupaj je ekipa po 22 ocenjenih napovedih še vedno približno enako dobra kot preprosto ugibanje »nič se ne spremeni«.

## Podrobnosti
- Ocene: `journal/napovedi/ocene/2026-12-09-ocena-2026-11-30-2150.md`, `…-2026-11-30-2208.md`, `…-2026-12-06-1940.md`.
- P-05: Twelve Data namesto Yahoo `AUDUSD=X` (ni v zajemu). Rob je 8 pipov (high) in 20 pipov (zaprtje), zato je izid robusten. Brownov p0 (simulacija, σ ≈ 35 pipov/dan, 6 dni): ≈0,45 za izid 1, ≈0,16 za »nič«.
- V2-02: Yahoo SR3M27 1H, zadnja sveča 8. 12. 21:00 UTC = 95,240. Ves dan 4,71–4,765 %.
- R1: Westpac IQ tabela (Q4 2026 2,81 · Q1 27 3,06 · Q2 27 3,23 · Q3 27 3,33 · Q4 27 3,42 · vrh 3,50). Glasovanje je bilo s soglasjem, 4 člani so bili za hold (Westpac). ⚠️ Sekundarni vir, primarno tabelo preveri ob naslednjem zagonu.
- Še ne ocenjeno (horizont ni potekel do 9. 12. 09:00): J7-02 (danes 19:00), N1, FA-02 in SA-06 (FOMC 9. 12.), FA-07 (10. 12.), FA-04 (11. 12.) in daljše. P-01 in V2-01 sta bila ocenjena že prej.
