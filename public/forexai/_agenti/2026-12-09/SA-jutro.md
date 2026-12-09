# SA – jutro, sreda 9. 12. 2026 (dan FOMC)

## Povzetek za stran
- **Režim: MEŠANO, pred dogodkom.** V torek se je tehnologija odbila (NDX +0,9 %, VIX 21,8), a male družbe in regionalne banke so padle na nova dna (Russell −0,3 %, KRE −0,1 %, dno 64,82). Ponoči je Azija padla (Nikkei −1,1 %, Hang Seng −0,8 %), ameriške terminske pogodbe so bile −0,4 do −0,8 % (FXStreet 08:45). Ameriške obveznice so pridobivale (SOFR jun. 27 4,76 → 4,735 %).
- **Jen je bil najšibkejša valuta 8.–9. 12. proti vsem.** USDJPY je dosegel 161,33 (07:15 UTC), GBPJPY 210, AUDJPY ponoči +0,4 %. Ponoči je jen padal tudi, ko so ameriški donosi padali. Tega ni povzročila razlika obresti, ampak tokovi (hipoteza). Svarilo Kihare »z visoko stopnjo nujnosti« in Ueda »dvigovali bomo naprej« jena nista ustavila.
- **Cona posredovanja je blizu:** julijsko skupno posredovanje Japonske in ZDA je bilo pri 163 (Reuters 9. 12.). Citi ga pričakuje pri 164 ali nižje, ne bi ga presenetilo že pri 162. Mesečni vrh je 161,47. Jastrebji FOMC lahko par potisne naravnost v cono, kjer odloča Tokio.
- **RBNZ +25 bt na 3,00 %, vrh poti 3,50 % (višje od septembra):** NZDUSD je skočil na 0,5447 in se do 07:00 UTC vrnil na 0,5422. To je kratkoročni odziv, gneča kratkih na NZD (−58,8 tis., CFTC 1. 12.) pa popušča.
- **Napad Hutijev na Rijad:** zlato +47 USD v 75 min (3.737 → 3.785), nato nazaj na 3.760, WTI se ni premaknil. Brez kanala dobave nafte je to šum.
- **Za FOMC (20:00) je vračunano:** dvig na 4,00–4,25 % je skoraj gotov (Kalshi 98 %), do junija 2027 pa še ≈ 2 dviga (MUFG). Pozicije so dolgo USD, kratko AUD/NZD/EUR in dolgo zlato, zato je asimetrija navzdol za USD. Izjema je USDJPY: jastrebji izid ga potisne v cono posredovanja.
- **Pogled bi spremenilo:** VIX nad 25 + padec 2Y + HYG pod 76,0 (sistemski risk-off) ali preboj USDJPY čez 161,5 brez odziva Tokia.

## Za Dejana (po domače)
Danes zvečer ameriška centralna banka skoraj zagotovo dvigne obresti. Trg to že ve, zato bo štelo samo, ali bo nakazala še več dvigov ali manj. Ponoči je najbolj padal japonski jen, čeprav so ameriške obresti malo padle in japonska vlada svari, da pozorno spremlja tečaj. Jen je že blizu ravni, pri kateri je Japonska julija posredovala na trgu, zato je nakup dolarja proti jenu zdaj nevaren. Novozelandska centralna banka je obresti dvignila in nakazala še nekaj dvigov, zato je novozelandski dolar poskočil, a je do jutra večino skoka izgubil. Kaj bi naredili: danes ne bi naredili nič, ker zvečer odloča ameriška centralna banka. Po odločitvi bi najprej pogledali, ali se ameriške obresti premaknejo in ali Tokio posreduje pri jenu.

---

Pripravljeno: sreda 9. 12. 2026 ≈10:40 CET (`date` 10:26 CET) · cene `data/ohlc/2026-12-09/` (zajem 07:11 UTC; FX in zlato spot Twelve Data; Yahoo: ameriški indeksi, VIX, ETF-ji in donosi do zaprtja NY 8. 12., Azija, terminske, ZT/SR3 in DXY do ≈07:00 UTC; EU banke zadnja sveča 7. 12. = ❓ za 8. 12.) · `obresti.json` (Treasury za 8. 12.; EA krivulja ❓ – prazen odgovor) · novice `data/novice/2026-12-08/09.jsonl` do 10:06 CET + WebFetch (Reuters prek Investing.com, FXStreet) + WebSearch · CFTC COT: zadnji je za torek **1. 12.**, naslednji (stanje 8. 12.) v pet. 11. 12. 21:30 CET. Senat je objavil začasni proračunski zakon za preprečitev zaprtja 12. 12. (Investing 04:01), zato je tveganje zamika COT manjše. · SENČNI NAČIN
Izhodišče: `reports/working/2026-12-08/SA-jutro.md`. Ponavljam samo novo.

## 1. Torek 8. 12. in noč na sredo po razredih naložb
| Razred | Stanje / sprememba (vir, čas) | Branje |
|---|---|---|
| ZDA | S&P 7.257 (+0,48 %), NDX 26.691 (+0,90 %), Dow 50.739 (+0,63 %), Russell 2.716,5 (−0,32 %) (Yahoo D1, zaprtje 8. 12.). Tehnologija +1,4 %, surovine in javne storitve −1 %. Nvidia −1 %, peti dan zapored (Reuters »Trading Day« 8. 12.) | Odboj je bil ozek: Microsoft +4 %, IBM +7 %, Cisco +6 %. Nvidia in male družbe ne → ni širokega apetita |
| Terminske 9. 12. | −0,4 do −0,8 % (FXStreet 07:45 GMT) | Odboj se ponoči ni nadaljeval |
| Evropa (8. 12.) | DAX 25.759 (−0,16 %), Stoxx 50 6.174 (−0,23 %), FTSE 10.952 (−0,23 %). Dopoldne višje, zaprtje nižje (Reuters 19:24). 9. 12. odprtje višje: obramba, banke (Reuters 09:28) | Previdnost pred Fedom. DE izvoz okt. pod pričakovanji (Investing 08:12) |
| Azija (9. 12.) | Nikkei 59.355 (−1,10 %), Hang Seng 22.382 (−0,76 %), Šanghaj 3.635 (−0,14 %) (Yahoo ≈06:30 UTC). »Asian shares dip on tech losses as Nvidia, Fed jitters weigh« (Reuters 03:30) | Strah okoli AI se je preselil v Azijo (Samsung, Japonska). Kitajska CPI 0,6 % y/y po pričakovanjih, PPI se je umiril (Investing 05:40) |
| VIX | 21,83 (−6,2 %), vrh 23,66 (Yahoo 8. 12.) | Pod 25, padel z delnicami |
| Banke in kredit | XLF 56,37 (+0,21 %), **KRE 65,63 (−0,14 %, dno 64,82 = novo dno)**, HYG 76,21 (+0,07 %), TLT 80,38 (−0,31 %), EU banke ❓. Citi: prihodki investicijskega bančništva v Q4 −10 % (CFO, Investing 19:42). S&P pregleduje Nvidiino oceno AA (CNBC 23:56) | Regionalne banke tretji teden šibke, visokodonosni kredit miren → stres je še lokaliziran. Nov je kanal AI v kredit (Nvidia ocena), a HYG ga še ne kaže |
| Obveznice | Treasury 8. 12.: **2Y 4,83 % (+4 bt)**, 10Y 5,01 (0), 10Y realni 2,88 (−1), breakeven 2,13 (+1) (`obresti.json`). Yahoo: 3M 4,247, 5Y 4,848, 30Y 5,367. Dražba 10Y z nadpovprečnim povpraševanjem končnih kupcev (Reuters 8. 12.). Ponoči: »Treasuries gain across the curve as traders eye AI trade risks« (Bloomberg 05:37); ZT 101,77 → 101,82 (21:00 → 07:00 UTC) ≈ **2Y −2 do −3 bt (izpeljano)** | Kratki konec se je v torek dvignil pred Fedom, ponoči pa spustil (AI strah v Aziji). Dolgi konec je stabilen pri 5 % |
| Surovine | WTI 82,29 (+0,9 %) → 81,95 ponoči. Brent 90,75 (+1,0 %, 8. 12.). Ponoči Yahoo Brent kaže 88,06, a ❓ **ne verjamem**: v eni uri (03 UTC) je padel za 2,1 USD, WTI pa ostal pri 82,4. To je verjetno napaka serije ali menjava pogodbe, Brent preveri pri agencijah. API: zaloge nafte nad pričakovanji (Investing 23:04). Plin 3,607 (+3,7 %) → 3,588. Baker 5,50 → **5,60 (+1,75 %)**. Srebro 44,9 → 45,0 | Baker raste ob padcu azijskih delnic (Bloomberg 03:35: »povpraševanje«) → opora AUD/NZD |
| Kripto | BTC 47.298 (D1 8. 12.) → **48.181 (07:11 UTC, +1,9 %)**. GameStop je prodal ves bitcoin (Yahoo 04:44) | Odboj kripta ponoči, ko so azijske delnice padale → ni enoten risk-on |
| Zlato spot | 3.762,8 (D1 8. 12.; H 3.798,8, L 3.757). 9. 12.: dno **3.737 (02:45 UTC)**, skok na **3.784,8 (04:15 UTC)**, nato 3.760,3 (07:00 UTC). GC=F 3.777,7 (terminska) | Drugi dan padca, tedensko dno. Geopolitični skok je izginil v 1 uri |

**FX – kdo je bil močan (Twelve Data 1H; torek = 7. 12. 21:00 → 8. 12. 21:00 UTC, noč = 21:00 → 07:00 UTC)**
| Par | Torek | Noč | Opomba |
|---|---|---|---|
| USDJPY | +0,24 % | **+0,30 %** (161,23; vrh 161,33 ob 07:15 UTC) | jen najšibkejši |
| GBPJPY / AUDJPY / CADJPY / EURJPY | +0,39 / +0,17 / +0,24 / +0,18 % | +0,35 / **+0,41** / +0,32 / +0,30 % | šibkost jena široka, ne samo proti USD |
| USDCHF / EURCHF | **+0,36 / +0,29 %** | −0,01 / +0,02 % | frank v torek drugi najšibkejši (dan pred SNB) |
| NZDUSD | +0,25 % | +0,18 % (vrh 0,5447 ob 01:45 UTC, nato 0,5422) | RBNZ |
| GBPUSD / EURGBP | +0,14 % / −0,22 % | +0,05 % / −0,07 % | funt tretji dan močan (nad 1,30) |
| EURUSD / AUDUSD / USDCAD | −0,07 / −0,07 / 0,00 % | −0,01 / +0,11 / −0,04 % | mirno |
| DXY | +0,08 % (104,74) | +0,11 % (104,85; »blizu 21-mesečnega vrha«, Reuters 06:27) | ponoči ga dviguje jen, ne evro |

## 2. Kaj je premikalo trg in kdo je trgoval (dejstvo proti hipotezi)
**DEJSTVO:** torek je bil dan pred Fedom brez velikih podatkov. Ameriški trgovinski primanjkljaj je bil večji od pričakovanj (Investing 14:30). Prvi dan seje FOMC, predsednik Warsh. Pritisk Trumpa na Fed: njegova sodelavka N. Harp je po e-pošti od guvernerjev zahtevala znižanje obresti (CNBC 04:01), Trump zahteva »najnižje obresti na svetu« (CNBC 02:04). Ankete: dvig 25 bt in še eden do pomladi (CNBC anketa Feda 13:00). BNY: jastrebje vrednotenje trga je tveganje za USD navzdol (FXStreet 12:14). Bloomberg 08:16: »Fedova jastrebjost doseže vrh in je vračunana«.
**INTERPRETACIJA (hipoteza):**
- **Kdo je kupoval delnice v torek:** kupovali so velike tehnološke družbe razen Nvidie (Microsoft, IBM), prodajali pa surovine in javne storitve. To je rotacija znotraj tehnologije, ne nov denar. Kupci to **hočejo**, ne **morajo**: VIX je padel, kredit je bil miren. Potrdil bi jo podatek o tokovih v ETF-je (❓ ni dostopen).
- **Kdo je prodajal ponoči:** Azija je padla zaradi Nvidie in negotovosti pred Fedom. Ameriške obveznice so pridobile, kar je klasičen »manjši beg v varnost«. Dolar kot zatočišče ni deloval proti evru (EURUSD 0,0 %), »zrasel« je samo proti jenu. Isti vzorec kot 7.–8. 12.: strah iz AI ne poganja dolarja, ker je vir strahu v ZDA (tip E).
- **Trumpov pritisk na Fed = šum za kratke obresti** (SOFR se ni dvignil zaradi tega), dolgoročno pa podpora zlatu in dolgemu koncu (neodvisnost Feda). Preverimo nocoj, ali bo kdo v odboru glasoval proti dvigu.
- **Regionalne banke na novem dnu ob mirnem HY kreditu** = počasno odtekanje depozitov ali skrb za kakovost posojil (hipoteza iz 5. 12.). Ni sistemskega stresa. Prag ostaja: HYG pod 76,0 in XLF navzdol skupaj s KRE.

**Povezava z valutami in zlatom:** nižji donosi ponoči bi morali pomagati jenu in zlatu, a nista pridobila. Ko se valuta ali zlato ne odzove na ugoden obrestni impulz, nanj pritiskajo tokovi ali pozicije, ne obresti.

## 3. Jen – zakaj šibak in kaj pomeni bližina 161–163
**DEJSTVO:**
- USDJPY 160,75 (21:00 UTC) → 161,33 (07:15 UTC, Twelve Data 15M). Rast je bila postopna, brez enega skoka.
- Kihara (generalni sekretar vlade, 02:46 CET, FXStreet): »FX gibanja spremljamo z visoko stopnjo nujnosti«. USDJPY 160,89 → 160,80, nato nadaljevanje rasti.
- Ueda (07:36 CET, Reuters): »dvigovali bomo naprej do 2 % inflacije«. Dvig za 25 bt poveča obresti, ki jih BoJ plačuje na rezerve, za 1 bilijon jenov na leto (FXStreet 07:48). USDJPY se je po izjavi dvignil s 161,13 na 161,29.
- Reuters analiza (9. 12. 01:08 GMT): julijsko skupno posredovanje Japonske in ZDA je bilo pri ≈163; mesečni vrh 161,47. Neimenovani uradnik: posredovanja »ni mogoče izključiti«, a razmere »ne zahtevajo takojšnjega ukrepa«. Katayama je posvaril z »odločnimi« ukrepi, Mimura (glavni valutni diplomat) molči. BoJ na 1,25 %, večina analitikov pričakuje 1,50 % 18. 12. (Kyodo: BoJ je vladi sporočila, da bo dvignila – GOVORICA iz virov).
- Citi (Investing 8. 12. 11:39): posredovanje pri 164 ali nižje, ne bi ga presenetilo pri ≈162, s ciljem ≈155. CitiFX indeks pozicij: vzvodni vlagatelji so dolgo USD brez močne smeri in so že zaprli kratke jene.
- CFTC (stanje 1. 12.): špekulanti (nekomercialni) so še vedno **neto dolgo JPY +90,6 tis.** (prej +139,7 tis.). JGB 2Y za 8.–9. 12. ❓ PODATEK NI DOSTOPEN.

**INTERPRETACIJA (hipoteza), kdo prodaja jen in zakaj zdaj:**
1. **Ni obrestni razlog.** Ponoči sta 2Y in SOFR padla (−2 do −3 bt), USDJPY pa je zrasel. Ob padcu US donosov bi moral jen pridobiti.
2. **Likvidacija dolgih jenov (»morajo«):** špekulanti, ki so jen kupovali na stavo o BoJ in posredovanju, so pri 161 v izgubi. COT 1. 12. kaže, da zapiranje teče (−49 tis.), ostalo jih je še +90,6 tis. → gorivo za nadaljnjo šibkost. Potrdi COT 11. 12. (stanje 8. 12.).
3. **Carry pred FOMC (»hočejo«):** ob dvigu Feda in BoJ, ki je že vračunan, ostane razlika ≈ 2,75–3 o. t. (Fed 3,75–4,00 % proti BoJ 1,25 %). Hkrati jen šibi tudi proti AUD/NZD/CAD (AUDJPY +0,4 %) → klasičen carry tok. Ni izmerjeno.
4. **Ueda ni dal več, kot je vračunano.** Z omembo stroška rezerv je morda nakazal, da bo dvigovanje počasno. To je hipoteza: v izjavi ni namiga o hitrejšem tempu.

**Ali je bližina 161–163 pomembna za tveganje? Da, za vsako jensko pozicijo:**
- Lestvica japonskih svaril: Kihara (generalni sekretar vlade) → Katayama »odločno« → **Mimura** (še molči) → preverjanje tečajev pri bankah (»rate check«) → posredovanje. Smo na prvih dveh stopnjah.
- Cona tveganja je **161,5–163**: mesečni vrh 161,47, ≈162 po Citiju, 163 julijsko posredovanje. Jastrebji FOMC (višje pikice 2027) bi par potisnil prav tja. Takrat odloča Tokio, ne Fed. Pri posredovanju je bil julija premik ≈ 2–3 % v nekaj urah. Številko julija ne navajam, ker je nimam iz vira ❓.
- **Asimetrija za USDJPY (INTERPRETACIJA):** golobji Fed → par pade (nižji donosi). Jastrebji Fed → par zraste v cono, kjer grozi posredovanje. Nakup USDJPY ima omejen dobiček in odprto tveganje navzdol. Za prodajo smer da Fed (druga dolarska stava, K1). Ostane ⏸️ (ACTIVE).
- Mentorjev pogled iz učnega gradiva: posredovanje je kratkoročni zagon, ne obrat trenda, če se razlika obresti ne spremeni. Zato je posredovanje sam ne bi bral kot spremembo biasa JPY.

## 4. Pozicioniranje in vračunanost pred FOMC (20:00 CET, novinarska konferenca 20:30)
**SOFR (100 − cena, CME prek Yahoo 1H; 9. 12. 07:00 UTC, v oklepaju 8. 12. 21:00 UTC):** dec. 26 4,295 (4,295) · mar. 27 4,585 (4,60) · **jun. 27 4,735 (4,76)** · sep. 27 4,755 (4,785) · dec. 27 4,695 (4,73) · mar. 28 4,615 (4,655) · jun. 28 4,54 (4,585). Glede na 8. 12. 07:00 UTC (jun. 27 4,73) je pot nespremenjena, čez dan +3 bt, ponoči −2,5 do −4,5 bt. Pogoj BIAS za dolar (≥ 4,65 %) velja.
**Kaj je vračunano:** dvig na 4,00–4,25 % (FXStreet 07:45 GMT; Kalshi 98 %, 8. 12. 22:38 CET; CME 94,6 % 4. 12.). MUFG: do junija 2027 ≈ dva dodatna dviga po 25 bt (prek FXStreet 9. 12.). CME FedWatch ≈ 48 % za dva dviga do marca (Morningstar, datum podatka ni jasen). Sveže objave: TD (FXStreet 18:11) opozarja, da bi opustitev pikic (dot plot) povečala volatilnost obresti. FXStreet pravi, da bodo pikice objavljene. Če jih ne bo, trg bere samo Warsha → večji premiki ob novinarski konferenci.
**Pozicije (CFTC, stanje 1. 12., objava 4. 12.):** upravljavci premoženja neto dolgo dolarski indeks +19,6 tis. (prek CNBC). Nekomercialni: EUR −95,1 tis., AUD −167,4 tis., NZD −58,8 tis., CAD −65,1 tis., GBP −36,0 tis., CHF −8,3 tis., JPY +90,6 tis.; zlato (upravljani denar) +92,3 tis. CitiFX (8. 12.): realni denar povečuje kratke EUR. Opcije (risk reversals, implicirana volatilnost FX): ❓ PODATEK NI DOSTOPEN.
**Asimetrija (INTERPRETACIJA):**
- Trg že vračunava več, kot je Fed septembra pokazal za 2027. Za jastrebje presenečenje bi potrebovali pikice za 2027 nad ≈4,6 % (scenarij A po FA, 15 %). Bolj verjetno je »dvig + ena poteza v 2027« (scenarij B), kar je za dolar razočaranje.
- Najbolj gneča in zato najbolj ranljiva: **kratki AUD/NZD in EUR proti USD**. Golobji izid → hiter odboj AUD/NZD (pokrivanje kratkih), manjši odboj EUR.
- Zlato: dolgi upravljani + golobji Fed = zlato gor, ker padejo realne mere. Jastrebji Fed = likvidacija dolgih (dno 3.631 iz BIAS).
- USDJPY je izjema (glej §3): jastrebji izid pripelje par v cono posredovanja.
- Pred dogodkom ne beri premikov kot signal: torkov rahel dvig DXY je jen, ne dolarska moč.

## 5. Geopolitika in politika – kanal prenosa
| Dogodek (vir, čas) | Kanal | Odziv trga | Branje |
|---|---|---|---|
| Hutijski izstrelek zadel stolp Kingdom Centre v Rijadu, 13 ranjenih (CNBC 07:24, Investing 04:22). Savdska koalicija je prestregla 2 izstrelka (FXStreet 00:40) | nafta (dobava Savdske Arabije) → inflacija → CB; varno zatočišče | zlato +47 USD (02:45–04:15 UTC), nato −25. WTI 82,0–82,5 brez premika. USDCAD −0,04 % | Ni izpada dobave → premija izgine v 1 uri. **Šum** |
| ZDA zaostrujejo sankcije na iranski naftni prevoz; Bessent: »iransko gospodarstvo se sesuva« (Investing 22:01, CNBC 17:58) | dobava nafte | nafta v torek +1 % | Podpora nafti, nasproti stoji presežek (IEA, API zaloge) |
| Rok financiranja vlade ZDA 12. 12.: Senat je objavil začasni zakon, Predstavniški dom glasuje v sredo (Investing 04:01, 21:06). Trump grozi z umikom vojakov in rezom pomoči Ukrajini ob zaprtju (CNBC 11:10) | zamik podatkov (COT, PPI); evropska varnost | brez odziva | Tveganje zamika podatkov se manjša |
| Izrael »en glas od obdobja po Netanjahuju« (CNBC 07:00) | regionalna politika | ❓ | Ni neposrednega kanala za FX |
| EU predlaga nova orodja za zaščito kritičnih dobav (Investing 07:19); Vietnam je zaključil pogovore o trgovinskem dogovoru z ZDA (08:06) | carine/trgovina | brez odziva | Šum |

## 6. Domet gibanja (pomembni dogodki)
**(a) RBNZ +25 bt na 3,00 %, vrh poti 3,50 % (prej nižje), »verjetno bodo potrebni nadaljnji dvigi«, a »ne na vsaki seji« (Reuters prek Investing 9. 12.; inflacija Q3 3,7 %, za Q4 pričakujejo 4,3 %).** NZDUSD 0,5413 → 0,5447 (01:45 UTC) → 0,5422 (07:00 UTC); AUDNZD dno 1,2095 → 1,2147.
- *Domet:* **kratkoročni odziv.** Dobrih 70 % skoka se je vrnilo v 5 urah. OIS NZ ❓ (ne vem, ali je trg vračunal višjo pot), FXStreet 04:08 pa piše o »mlačni podpori«. Ne vemo, ali se je 2Y NZ premaknil. Nadgradilo bi ga: NZDUSD D1 zaprtje nad 0,5447 po FOMC in COT 11. 12. z nadaljnjim zapiranjem kratkih.
- *Teza:* ⏸️ za NZDUSD (dolarska stava). **AUDNZD ↓ je kandidat 💡 za FA/TA:** RBNZ dviguje z višjim vrhom, RBA miruje in trg vračunava znižanje do junija 2027. To je čista razlika med CB brez dolarja. NZD bias je še NEJASNO, zato ne pred FA potrditvijo.

**(b) Šibkost jena (Kihara, Ueda, USDJPY 161,33).**
- *Domet:* **kratkoročni odziv v obstoječem trendu** (USD/JPY BEARISH za JPY). Obrestni dokaz manjka (2Y ZDA ponoči dol, JGB ❓), tehnično je par pod mesečnim vrhom 161,47. Ne gre za premik pričakovanj, gre za tok. Nadgradilo bi ga: D1 zaprtje nad 161,47 + nadaljnja svarila brez posredovanja. Obrnilo bi ga: »rate check«/posredovanje ali golobji FOMC z D1 pod 160,19.
- *Teza:* **⏸️** – kupovati USDJPY v cono posredovanja ne. Jenskih križev (AUDJPY, GBPJPY) ne lovimo: rast nosi carry pred dogodkom, posredovanje bi jih zadelo enako.

**(c) Napad na Rijad.** *Domet:* **kratkoročni odziv** (zlato je skok vrnilo, nafta se ni premaknila). *Teza:* ni teze.

**(d) Ponočni padec Azije in ameriških terminskih pogodb (AI, Nvidia).** *Domet:* **kratkoročni odziv**: VIX < 25, HYG miren, padec 2Y za 2–3 bt pa je zmeren. Nadgradilo bi ga: VIX > 25 + HYG < 76,0 (zdaj 76,21). Ključni sta Nvidiin 10-Q (rok SEC) in FOMC danes. *Teza:* ni teze v FX.

## 7. Sentiment po valutah – predlogi za stolpec »Sentiment« v BIAS.md
| Valuta | Zdaj | Predlog | Razlog (vir) |
|---|---|---|---|
| USD | BULLISH | **ostane BULLISH** | DXY 104,85 blizu 21-mesečnega vrha (Reuters 06:27). V tednu je dolar močan samo proti JPY/CHF, šibkejši proti NZD/GBP. Dolar je obrestni, ne zatočišče. Gneča dolgih → asimetrija navzdol nocoj |
| EUR | NEVTRALNO | **ostane** | EURUSD 1,0863 brez smeri. Kandidati ECB »nevtralni do rahlo jastrebji« (Commerzbank prek FXStreet). CitiFX: realni denar dodaja kratke. EA obresti ❓ |
| GBP | BEARISH | **→ NEVTRALNO** | Funt tretji dan pridobiva proti USD (nad 1,30), EURGBP −0,22 % 8. 12. Nomura dvignila napoved na 3 dvige BoE (Investing 20:50). Kratki −36,0 tis. (COT 1. 12.). Bias NEVTRALNO na vseh ravneh → neujemanje izgine |
| JPY | BEARISH vs USD; proti CHF/EUR/NZD na letnih vrhovih (večinoma šibkost teh valut) | **BEARISH – šibkost je zdaj široka (najšibkejša valuta 8.–9. 12. proti vsem 7); ne MOČNO, ker je cona posredovanja 161,5–163 blizu** | Opis »večinoma šibkost drugih valut« ne velja več: AUDJPY/GBPJPY/CADJPY +0,3–0,4 % ponoči. Kihara in Ueda brez učinka |
| CHF | MOČNO BEARISH | **ostane** | USDCHF +0,36 %, EURCHF +0,29 % 8. 12. »Frank blizu 20-mesečnih dnov« (FXStreet 8. 12. 09:57). SNB jutri 09:30 |
| CAD | NEVTRALNO | **ostane** (do BoC 15:45) | USDCAD 1,425 brez smeri. BoC: trg in ING pričakujeta +25 bt na 2,75 %. WTI 82 stabilen. Kratki −65,1 tis. |
| AUD | BEARISH | **ostane** | AUDUSD odboj na 0,6598 (vrh 9. 12.) pod 0,6600. AUDNZD −0,3 % po RBNZ. Baker +1,75 % daje oporo, a pot RBA je golobja |
| NZD | MOČNO BEARISH | **→ BEARISH** | RBNZ je dvignila z višjim vrhom (3,50 %), NZD najmočnejši v tednu (FXStreet: −0,54 % USD proti NZD). Skok se je delno vrnil, zato ne NEVTRALNO |
| XAUUSD | BULLISH kratkoročno | **→ NEVTRALNO** | Dva dneva padca (3.781 → 3.760), tedensko dno 3.737. Geopolitični skok se ni obdržal, realni 10Y 2,88 % blizu vrhov. Metals Focus: »3–6 mesecev težav ob zaostrovanju Feda« (Kitco 22:03) = mnenje. Smer odloči FOMC (3.631 / 3.892) |

⚠️ NEUJEMANJE ostaja pri JPY: dolgoročni/srednjeročni BEARISH se ujema s sentimentom, a cona posredovanja pomeni, da kratkoročni dobiček v smeri biasa omeji politika, ne trg.

## 8. Danes: seje in kaj gleda trg
- **London 09–11:** brez velikih podatkov. Govori ECB (Lagarde). Intraday ideje ne priporočam (dan FOMC, premiki so pozicioniranje).
- **NY 14–16:** US obstoječa prodaja hiš (manj pomembno). **BoC 15:45** (+25 bt na 2,75 % vračunano). Za CAD šteje samo namig o nadaljevanju. Okno NY je pred FOMC → brez vstopa.
- **FOMC 20:00 / Warsh 20:30:** zunaj naših oken. Odziv ocenimo jutri zjutraj: (1) ali se je SOFR jun. 27 obdržal (prag 4,65 %), (2) DXY in USDJPY skupaj ali narazen, (3) ali se je oglasil Tokio.
- Po FOMC: Nvidia 10-Q (rok SEC) in Broadcom (XTB 08:14) → AI tveganje jutri v Aziji. SNB čet 09:30.

## 9. Kaj se lahko iz tega naučimo – zakaj svarila vlade jena ne ustavijo
Ponoči sta japonska vlada in guverner BoJ rekla »spremljamo z nujnostjo« in »dvigovali bomo naprej«. Jen je vseeno padel, celo ob nižjih ameriških obrestih. Mehanizem:
1. **Besede delujejo le, če spremenijo pričakovanja.** Trg že vračunava dvig BoJ 18. 12. in posredovanje pri ≈162–164. Izjava, ki ponovi znano, ne prinese nove informacije (isto kot vračunan dvig CB).
2. **Svarila imajo lestvico.** Generalni sekretar vlade → finančna ministrica (»odločno«) → glavni valutni diplomat (Mimura) → klici bankam za tečaj (»rate check«) → posredovanje. Trg meri, na kateri stopnji smo. Dokler molči Mimura, špekulanti vedo, da so na varnem še nekaj jenov.
3. **Kdo prodaja jen, ko se obresti ne premaknejo:** tisti, ki **morajo** (dolgi jeni v izgubi, COT +90,6 tis.), in tisti, ki **hočejo** (carry pred dogodkom, ko pričakujejo, da bo volatilnost po Fedu padla). Kako to vidiš sam: če USDJPY raste, ko 2Y v ZDA pada, in jen pada tudi proti AUD/NZD, ne gre za obresti, ampak za tokove.
4. **Kaj to pomeni naprej:** v bližini cone posredovanja je asimetrija za kupca USDJPY slaba (malo navzgor, veliko navzdol ob posredovanju). Posredovanje brez spremembe razlike obresti je po učnem gradivu kratkoročni zagon, ne obrat. Bias se spremeni šele, ko se premakne razlika (Fed obrne ali BoJ pospeši).
Novo glede na RAZLOZENO.md: lestvica svaril MoF in test »tok proti obrestim« za jen (carry je bil razložen 6. 12., posredovanje kot mehanizem še ne).

## Viri (CET, če ni navedeno drugače)
Cene `data/ohlc/2026-12-09/` (Twelve Data FX/XAU 1H/15M/D1; Yahoo ^GSPC, ^NDX, ^DJI, ^RUT, ^GDAXI, ^STOXX50E, ^FTSE, ^N225, ^HSI, 000001.SS, ^VIX, XLF, KRE, HYG, TLT, ^IRX/^FVX/^TNX/^TYX, ZT=F, SR3 (Z26–U28), BZ=F (❓ ponoči), CL=F, NG=F, HG=F, SI=F, GC=F, BTC-USD, DX-Y.NYB); `obresti.json` (US Treasury za 8. 12., zajem 09:25 UTC). Reuters prek Investing.com: »Trading Day: Tech rebound doesn't include Nvidia« (8. 12. 23:06), »Yen's quiet unraveling set to test Tokyo's nerve« (9. 12. 01:08 GMT), »RBNZ raises rates…« (9. 12. 02:57), »Asian shares dip…« (03:30), Citi USDJPY (8. 12. 11:39), Citi IB (19:42), API (23:04), Bessent/Iran (22:01), Senat proračun (04:01). FXStreet: Kihara (02:46), Ueda (07:48), »Forex Today« (9. 12. 07:45 GMT), EURJPY/Kihara (08:14), BNY (8. 12. 12:14), TD dot plot (18:11), RBNZ (02:15, 04:08), CAD (03:40), WTI (03:05). CNBC: Nvidia ocena (23:56), Harp e-pošta (04:01), Rijad (07:24), Ukrajina (11:10). Bloomberg naslovi (05:37, 08:16, 03:35). Kalshi (22:38). Kitco/Metals Focus (22:03). XTB (08:14). Morningstar »What to Expect from the Fed's Last Meeting of 2026« (WebSearch, datum podatka FedWatch ni jasen). CFTC COT Legacy/TFF stanje 1. 12. (iz zapisov 5. 12.).
