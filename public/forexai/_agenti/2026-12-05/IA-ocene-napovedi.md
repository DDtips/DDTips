## Povzetek za stran

Ocenjenih je 8 novih napovedi (rok 4. 12.). Skupaj s prejšnjimi je v tednu ocenjenih 17. Sistem ima Brier 0,223, naivna osnova 0,205, kar pomeni, da je sistem za las slabši. Vzorec je majhen (≈ 8–12 neodvisnih vprašanj), zato razlika ni značilna. Napovedi »trend se nadaljuje« (dolar, risk) so bile zadetki. Izgube so prišle iz časovno natančnih stav: odboja EURUSD in »močnega« NFP (−6 tis. proti 90 tis.), ki je sam odločil tri napovedi. Edina napoved z jasno dodano vrednostjo je COT AUD (pokrivanje kratkih, potrjeno). Kadar je ekipa odstopila od naivne osnove, je bila v pravi smeri le 5-krat od 15.

| Ideja | Ocena IA | Končni ugovor |
|---|---|---|
| Napovedi tedna (n = 17) | Brier 0,223 proti 0,205 (naivna) | sistem ne premaga naključnega sprehoda; odmiki od p0 so večinoma napačni (5/15) |
| NFP stave 4. 12. (FA-01, TA-01, FA-05) | 0 / 0 / 1 – vse tri slabše od naivne | en podatek = ena stava; ne pisati treh napovedi na isti dogodek |
| Odboji brez podatka o pozicioniranju | EURUSD 1,0935 3× 0; zlato 4. 12. odboj podcenjen (FA-05) | odboj napovedujemo samo z izmerjenim pozicioniranjem (kot SA-03) |

## Za Dejana (po domače)

Ta teden smo preverili 17 napovedi. Bile so približno tako dobre kot preprosto ugibanje »cena se giblje naključno«, kar za zdaj ne dokazuje, da imamo prednost. Prav smo imeli pri smeri: dolar je bil močnejši in EURUSD je ostal pod 1,09. Narobe smo imeli pri natančnem času, ko smo pričakovali odboj ali močne petkove podatke o zaposlovanju. Ti so bili slabi, zato sta EURUSD in zlato poskočila. Ena dobra lekcija je, da je bila napoved o pozicijah velikih špekulantov v AUD pravilna, ker je temeljila na dejanskem podatku in ne na zgodbi.

## Podrobnosti

### Integriteta
- `shasum` vseh šestih datotek z napovedmi = `_ZAKLEPI.txt` ✔.
- `2026-12-01-0636` in `2026-12-04-1116` sta `-rw-r--r--` (ne samo za branje). Vsebina je nespremenjena.
- `_ZAKLEPI.txt` ima vrstico `2026-12-02-1235-jutro.md` brez SHA-1, datoteke pa ni. Glavni Claude naj doda opombo (napovedi 2. 12. niso obstajale ali niso bile zapisane). Vrstice `2026-12-01-2230-mentor.md` nisem preverjal, ker je v mapi mentorja (pravilo neodvisnosti).

### Nove ocene
- `journal/napovedi/ocene/2026-12-05-ocena-2026-11-30-2300.md`: SA-02 1, SA-09 1, SA-01 1, SA-07 1 (Brier 0,055 proti 0,046).
- `journal/napovedi/ocene/2026-12-05-ocena-2026-12-04-1116.md`: FA-01 0, SA-03 1, TA-01 0, FA-05 1 (Brier 0,328 proti 0,285).

### Preverbe
- NFP: BLS 4. 12. 08:30 ET, −6 tis., brezposelnost 4,0 %, sep.+okt. −78 tis. ✔ (namig −6 tis. drži).
- COT AUD: CFTC Legacy, stanje 1. 12.: long 61.477, short 228.858, neto −167.381. Prejšnji teden −184.828, zato je neto manj kratek za 17,4 tis.
- EURUSD 4. 12.: vrh 1,08568 v sveči 14:30 CET (namig 1,0857 ✔); najnižje v tednu 1,07904 (namig 1,0790 ✔). TA-01 je nedvoumen: spodnja meja 1,0768 ni bila nikoli dosežena.
- XAUUSD 4. 12.: TD dnevna sveča zapre pri 3.784,24 z vrhom 3.789,13 (namig ✔). 15M serija pa trguje še do 23:45 CET z vrhom 3.793,34 ob 23:00 in zadnjo ceno 3.790,5. Dnevna sveča TD se torej zaključi pred 15M serijo. Za FA-05 to ni pomembno, ker je bil prag dosežen ob 20:00 CET.
- FRED VIXCLS za 4. 12. še ni objavljen, uporabljen je Yahoo ^VIX (ujemanje s FRED 5 dni zapored).
- Brown (brez zanosa) za status quo napovedi: SA-02 ≈ 0,87, SA-09 ≈ 0,86, SA-07 ≈ 0,84; FA-05 dotik ≈ 0,29–0,43 (σ 1,5–2 %/dan), zato je bil p0 0,42 na zgornjem robu.

### Pristranskosti, ki jih kažejo številke
1. **Zgodba premakne verjetnost v napačno smer** (5/15). Hipoteza: odmiki temeljijo na narativu (gneča kratkih, jastrebji Fed), ne na merjenem podatku. Edini odmik z merjenim tokom (SA-03) je bil pravilen.
2. **Nesorazmerna izpostavljenost enemu dogodku** (NFP: 3 napovedi, 75 % Brierjeve vsote nove serije).
3. **Premajhno zaupanje v status quo:** ekipa daje očitnim izidom 0,75 namesto ≈ 0,85.
4. **Priporočilo (predlog, ne sprememba):** p0 računati z `tools` (Brown iz σ zadnjih 20 dni), na en dogodek dopustiti največ eno napoved, odboje napovedovati samo s podatkom o pozicioniranju. Če ekipa to želi uzakoniti, naj gre v `knowledge/PENDING-CHANGES.md`.
