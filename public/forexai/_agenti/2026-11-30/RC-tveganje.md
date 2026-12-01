# RC – tveganje, izpostavljenost, FTMO, psihologija · SENČNI NAČIN (faza 3)

Pripravil: risk-trading-coach · **2026-11-30 (pon), ≈22:00 CET**
Vhod: `FA-fundamentalna.md`, `SA-sentiment-koledar.md`, `TA-tehnicna.md` (cene Yahoo 30. 11. ≈20:57 CET; COT 17. 11.).
Izračuni: Python iz `data/ohlc/2026-11-30/` (Yahoo D1 1 leto, 1h 60 dni) – [T] = izračun.
`TRADER-PROFILE.md` je PRAZEN (tip računa, velikost, faza, % tveganja, max pozicij, izpostavljenost valuti, novice, vikend) → **vse številke o tveganju so ❓; Dejan jih določi sam.** Spodaj ni predpisanega % tveganja.

---

## 0. Zaključek najprej

- **Ocena tveganja: ⚠️ OPOZORILO** (ne BLOKADA – nobena ideja zdaj ni v vstopnem območju, zato ni kaj blokirati; blokada bi nastala ob odprtju več K hkrati brez vnaprej zapisanega skupnega limita ali ob odprtju v oknu FOMC/NFP).
- K1–K4 so **ena stava: dolg USD / jastrebji Fed 9. 12.** Obravnavaj jih kot ENO izpostavljenost.
- Okno za morebitni vstop je kratko (tor 1.–čet 3. 12.), vmes 4 visoko-vplivni dogodki, nato NFP + vikend + FOMC. Kakovostnega setupa danes ni – **to je veljaven izid.**
- Razvrstitev: **K1 👀 · K2 💡 · K3 💡 (⚠️ NEUJEMANJE) · K4 💡** (✅ v senčnem načinu prepovedan).

---

## 1. Korelacija in skupna izpostavljenost (K1–K4)

**DEJSTVO [T] – korelacija dnevnih donosov, 60 trgovalnih dni (do 30. 11.)**, predznak usmerjen tako, da + pomeni »P/L gre v isto smer« pri predlaganih smereh (EUR↓, AUD↓, USDCAD↑, zlato↓):

| | K2 AUD | K3 USDCAD | K4 zlato |
|---|---|---|---|
| **K1 EUR** | +0,47 | **+0,65** | +0,09 |
| **K2 AUD** | | +0,53 | +0,14 |
| **K3 USDCAD** | | | +0,12 |

**[I]** K1–K2–K3 se v normalnih dneh gibljejo zmerno do močno skupaj (EUR–CAD najbolj). Zlato je v zadnjih 60 dneh skoraj neodvisno (skladno s SA: zlato–DXY −0,06, zlato–S&P +0,57) – a **na dan dogodka (FOMC 9. 12., NFP 4. 12.) korelacije skočijo proti 1**, ker vse štiri poganja isti gonilnik. Dnevna statistika podceni repno (event) tveganje.

**Kako to obravnavati kot eno tveganje (predlog okvirja – številke določi Dejan):**
1. **Skupni proračun USD:** vse odprte K-ideje skupaj ne smejo preseči Dejanovega ❓ »največja izpostavljenost eni valuti«. Če ta vrednost ni zapisana pred vstopom → ni vstopa (mentor: fiksni max risk, psych 7, 14, 34).
2. **Največ 1 hkrati, izjemoma 2** – in drugi samo, če (a) prvi že ima SL na break-even ali je zaprt ALI (b) je skupno tveganje obeh ≤ enega običajnega trada. Logika: dve K-ideji hkrati ≈ 1,5–2× tveganje na isto vprašanje (»Ali je Fed jastrebji?«).
3. **Prednostni vrstni red** (če sploh): K1 (edini 👀) → K2 → K4 → K3. Ne izbiraj »tistega, ki se je premaknil« (FOMO), ampak tistega, ki je PRVI v coni s potrditvijo.
4. **Skupni falsifikator (FA + TA):** kateri koli od – MPT jun. 2027 < 4,50 % ali dot 2027 ≤ 4,125 % (FA) · **D1 zaprtje DXY pod 103,48** (TA) · NFP < 0 ali brezposelnost ≥ 4,3 % (SA). Ko se sproži → **vse K na WAIT naenkrat**, ne posamično.
5. **Pari na istem gonilniku = ena stava** (PENDING #51) – to velja tudi za USDCHF/USDJPY long, če bi se pojavili kot »diverzifikacija«.

**Formula velikosti pozicije (za Dejanov izračun, brez predpisanega %):**
`lot = (velikost računa × tveganje %) / (SL v pipih × vrednost pipa na 1 lot)`
Vrednost pipa na 1 standardni lot (račun v USD ❓): EURUSD, AUDUSD = 10 USD; USDCAD = 10 CAD ≈ 10 / 1,4276 ≈ **7,00 USD**; XAUUSD 1 lot = 100 oz → 1 USD premika = 100 USD.
Ilustracija na **vsakih 100 USD tveganja** (ne priporočilo) z raziskovalnimi SL iz TA:

| | SL | lot na 100 USD tveganja [T] |
|---|---|---|
| K1 EURUSD | 50 pipov | 100/(50×10) = **0,20** |
| K2 AUDUSD | 60 pipov | 100/(60×10) = **0,17** |
| K3 USDCAD | 40 pipov | 100/(40×7,00) = **0,36** |
| K4 XAUUSD | 60 USD (GC=F, spot ❓) | 100/(60×100) = **0,017** |

Opomba: ob K3 je »enak lot« pri USDCAD 30 % manjši dolarski rizik kot pri EURUSD – lote vedno računaj iz tveganja, ne kopiraj med pari.

---

## 2. Dogodkovno tveganje (CET) – kdaj ne odpirati, kdaj zmanjšati

| Datum | Dogodek | Prizadeto | Pravilo (predlog, Dejan potrdi) |
|---|---|---|---|
| tor 1. 12. 00:30–02:45 | JP podatki; USDJPY 159,5 pod 160 | JPY | USDJPY ni kandidat – ⏸️. Ne »loviti« sunka MoF. |
| tor 1. 12. 09:15 | Bullock (RBA) | K2 | ne odpirati K2 od 09:00 do ≈09:45 |
| tor 1. 12. 11:00 | **EA HICP flash** | K1 (K3 posredno) | ne odpirati 10:45–11:30; »prvi pokret često lažan« – oceni reakcijo po 15–30 min |
| tor 1. 12. 16:00 | **ISM + cene + JOLTS** | vse K | ne odpirati 15:45–16:30 |
| sre 2. 12. 01:30 | **AU BDP Q3** | K2 | ne držati novega K2 čez objavo brez zavestne odločitve; vrzel v azijski seji možna |
| sre 2. 12. 14:15 | ADP | vse K | nizek–srednji vpliv; ±15 min |
| čet 3. 12. 16:00 | ISM storitve | vse K | ±15–30 min |
| **pet 4. 12. 14:30** | **NFP + CA LFS hkrati** | vse K, K3 dvojno | ne odpirati od ≈14:00 do ≈15:00; obstoječe: vnaprej odloči (zapri / SL na BE / zmanjšaj) PRED 14:00 |
| pet 4. 12. → pon 7. 12. | **vikend** | vse | vikend vrzel ❓ dovoljena po tipu računa (glej §5) |
| pon 7.–sre 9. 12. | pred FOMC | vse K | **brez novih K pozicij** (mentorjev vzorec, PENDING #54) |
| tor 8. 12. 04:30 | **RBA** | K2 | azijska seja – vrzel; ne držati K2 brez SL čez noč |
| sre 9. 12. 02:00 | RBNZ | NZD (posredno AUD) | – |
| **sre 9. 12. 15:45 / 20:00** | **BoC + FOMC (SEP, dot plot) isti dan** | vse K, K3 dvojno | najvišje tveganje okna; brez novih pozicij od pon 7. 12. do čet 10. 12. po CPI |
| čet 10. 12. 09:30 / 14:30 | SNB · **US CPI** | vse K | FOMC reakcija + CPI = 2 šoka v 19 urah → ocena smeri šele po CPI |

**Razmiki in vrzeli:** ob objavah (zlasti NFP, FOMC 20:00, RBA/RBNZ v azijski noči) se spread razširi, SL se lahko izvrši s slippageom (izgubo večjo od načrtovane). Pri izračunu dejanskega tveganja računaj z možnostjo zdrsa – ❓ velikost za Dejanovega brokerja ni znana.

**[T] Volatilnost proti raziskovalnim SL (H1 iz 60 dni, D1 ATR14):**

| | SL | D1 ATR14 | SL / ATR | največja 1h sveča (60 d) | ocena |
|---|---|---|---|---|---|
| K1 EURUSD | 50 p | 74 p | 0,68 | 35 p | ena objava lahko porabi ~70 % SL |
| K2 AUDUSD | 60 p | 62 p | 0,97 | 29 p | razumno |
| K3 USDCAD | 40 p | 70 p | **0,57** | **42 p** | ⚠️ SL manjši od največje urne sveče – NFP+LFS ga lahko izbijeta v eni uri |
| K4 GC=F | 60 USD | 123 USD | **0,49** | **97 USD** | ⚠️ SL je pol dnevnega razpona; za swing preozek, čez NFP/FOMC skoraj gotovo izbit |

**Konec leta / likvidnost:** SOFR 3,98 % − IORB 3,90 % = **+8 bp** (SA, 27./30. 11.), ON RRP izčrpan → repo sunki lahko okrepijo USD (v prid K, a tudi nenaden, nepredvidljiv). Druga polovica decembra (po 17.–18. 12.) = tanka likvidnost, večji zdrsi, lažni preboji → [I] razlog, da se K-ideje zaprejo/ponovno ocenijo do ≈18. 12., ne pa držijo v praznike. Preveri SOFR po 1. 12. (SA).
**USDJPY 160 / MoF:** asimetrija »počasi gor, hitro dol« (−3–5 jenov v minutah, SA/TA). USDJPY long = ⏸️ in **ni** sprejemljiva »še ena USD long« pozicija. Intervencija tudi kratkotrajno oslabi USD čez celo tablo → posredno tveganje za K1–K4.

---

## 3. Pozicioniranje (COT) kot tveganje squeeza

- **DEJSTVO (CFTC 17. 11., SA):** EUR LF indeks 1, AM indeks 1; AUD AM −182,7k, indeks **0** (rekord); DXY non-comm indeks 76. COT 24. 11. objavljen danes 21:30 – v poročilu še ni upoštevan (❓).
- **[I]** Ideje K1 in K2 so **na isti strani kot rekordna gneča**. Pri presenečenju proti USD (šibek NFP, mehak dot plot, jastrebji Bullock/BDP, vroč core HICP) je odboj EUR/AUD lahko oster in hiter, ker izhodi kratkih pozicij potiskajo ceno skozi cone (TA: cona A pri K1 »lahko presežena v spike«).
- **Posledica za tveganje:** (1) ne držati K1/K2 čez HICP/BDP/NFP brez vnaprej zapisanega načrta; (2) ne vstopati na prvi dotik cone tik pred objavo; (3) squeeze ni razlog za vstop v nasprotno smer (to bi bilo proti biasu – CLAUDE.md §3).
- Mentor COT ne uporablja – to je [S] dodatni filter, ne pravilo.

---

## 4. Raziskovalni R:R iz TA – razumnost

| | Do cone zdaj [T] | R:R (iz TA) | Potreben % zadetkov za 0 [T] | Ocena |
|---|---|---|---|---|
| K1 | 44 p (1,0891 → 1,0935) | TP1 1,86R / TP2 4,3R | 35 % / 19 % | **Razumno.** Cona je ≈0,6 ATR stran – dosegljiva v 1–3 dneh; TP1 (93 p ≈ 1,3 ATR) realno pred 7. 12., TP2 šele po FOMC (= drži se čez FOMC → nov sklep). TP1 = 52-t dno 1,0867 – tam čaka likvidnost/kupci gneče. |
| K2 | 57 p | 2,2R | 31 % | Razumno na papirju, a TP 0,6560 = HTF podpora in rekordna gneča → verjetnost dosega nižja kot kaže R:R. Okno samo tor–čet, vmes Bullock + BDP. |
| K3 | 46 p | TP1 4,1R (realno 2,1R do odpora 1,4295) | 20 % / 32 % | 4R je zavajajoč – vmes W1 odpor 1,4290–1,4300. SL 0,57 ATR + NFP/LFS + BoC/FOMC = **preozek glede na dogodke.** |
| K4 | 177 USD (≈1,4 ATR) | 7,2R (GC=F) | 12,5 % | **Nezanesljivo:** spot ❓, SL 0,49 ATR, 7R se doseže le ob velikem premiku → R:R je posledica preozkega SL, ne kakovosti setupa. |

**Opozorila SL/TP ↔ objave:**
- K1 TP1 1,0867 je 24 p pod trenutno ceno → lahko se doseže z enim sunkom na HICP/ISM, PREDEN cena sploh pride v cono (scenarij »zamujeno« – ne lovi).
- K3 SL 1,4170 in K4 SL 3.930 sta v dosegu ene urne sveče ob NFP/FOMC.
- Vsak TP, ki zahteva čas čez **pet 4. 12. 14:30** ali **sre 9. 12. 20:00**, pomeni zavestno držanje čez dogodek → zapiši pred vstopom, ali držiš, zmanjšaš ali zapreš (»Dokle« iz mentorjevega »Zašto – Kada – Dokle«).

---

## 5. FTMO – kontrolni seznam

**Preverjeno na ftmo.com 2026-11-30** (`ftmo.com/en/trading-objectives/`, FAQ »Can I trade during news releases?«, »Do I have to close positions over weekend?«). Tip računa Dejana ❓ → spodaj vse variante, nič ni potrjeno za Dejana.

| Pravilo (stanje 2026-11-30) | 2-Step | 1-Step | Instant |
|---|---|---|---|
| Max dnevna izguba (od Initial Capital; meja = stanje ob polnoči CE(S)T − %) | 5 % | 3 % | 3 % |
| Max skupna izguba | 10 % statična | 10 % EOD trailing | 10 % intraday trailing |
| Cilj | 10 % / 5 % (Verification) | 10 % | – |
| Min. trgovalnih dni | 4 | – | – |
| Konsistenca | – | najboljši dan ≤ 50 % dobička (naročila od 12. 10. 2026) | ≤ 30 % |

- **Novice:** po FTMO FAQ v evalvaciji ni omejitve; na **FTMO Account (Standard)** ni odpiranja/zapiranja (tudi SL/TP izvršitev) od 2 min pred do 2 min po izbranih objavah; **Swing** račun je izvzet. (Sekundarni viri navajajo drugačne okna – zanesi se samo na ftmo.com.)
- **Vikend:** evalvacija brez omejitve; FTMO Account Standard – pozicije zapreti pred vikendom; **Swing** brez omejitve.
- **Kontrolni seznam pred vsakim vstopom (❓ dokler TRADER-PROFILE ni izpolnjen):**
  - [ ] tip računa + faza zapisana (od tega so odvisni 3 % vs 5 %, trailing vs statičen, novice, vikend)
  - [ ] osebni dnevni limit izgube ❓ **strožji** od FTMO dnevnega + soft stop (psych 3)
  - [ ] skupni rizik vseh odprtih K-pozicij + najslabši zdrs ob objavi < osebni dnevni limit
  - [ ] razdalja do FTMO max loss (pri 1-Step/Instant se meja premika navzgor!)
  - [ ] NFP 4. 12. / FOMC 9. 12. / CPI 10. 12. – SL/TP ne sme biti »izbirljiv« v ±2 min, če gre za Standard funded račun
  - [ ] vikend 5.–6. 12. – dovoljeno po tipu računa?
  - [ ] FTMO dnevna meja se računa od polnoči CE(S)T – FOMC ob 20:00 in RBA 04:30 padeta v različna »dneva«

---

## 6. Psihologija – kratka priporočila

1. **FOMO po −6 % AUD:** »vlak gre brez mene« je najpogostejši vzrok za vstop sredi razpona. TA pravi: sredi razpona, nad HTF podporo, rekordna gneča. Pravilo: **ni cone = ni vstopa**; če AUD pade brez tebe, je to strošek priložnosti, ne izguba (psych 26 »Psihologija gubitka«, 15/29 WAIT je produktivnost). Mentor: »naboji = equity, ne streljaj na vse, kar se premika«.
2. **»Vse je USD long« pristranskost (confirmation bias):** ko štirje agenti rečejo isto, se zdi gotovo – a je ENA hipoteza, štirikrat zapisana. Protiukrep po mentorju (psych 6–10): pred vstopom zapiši **2 razloga PROTI** (tu jih je dovolj: gneča COT, raztegnjen DXY na 52-t vrhu, NFP/dot plot asimetrija, MoF) in skupni falsifikator.
3. **Prvo poročilo sistema = ne zaupaj preveč:** sistem nima še nobene preverjene napovedi (dnevnik napovedi začne danes), podatki so delno sekundarni (Yahoo, spot zlata ❓, COT star 13 dni). Uporabi ga kot **trening opazovanja** (learning/1.4: opazovanje → demo → majhen kapital), ne kot signal.
4. **Proces pred izidom:** če K1 doseže TP brez tebe ali te ustavi SL, oceni samo »ali sem sledil planu?« (psych 5, 22, 27). V senčnem tednu je naloga: zapisati, kaj bi naredil in kdaj – in 12. 12. primerjati.
5. **Revenge signal za ta teden:** vstop v K2/K3 kmalu po izgubi na K1 (ista stava!) = revenge pod drugim imenom (psych 16). Predlog: po izgubi na kateri koli K – brez nove K do naslednjega dne.

---

## 7. Končna razvrstitev

| # | Ideja | Razvrstitev | Razlog |
|---|---|---|---|
| K1 | EURUSD ↓ | **👀 WATCHLIST** (zaupanje NIZKA–SREDNJA) | bias + struktura + znana cona 1,0935–1,0990; cena ni v coni; HICP/ISM jutri; R:R razumen; gneča COT = glavni risk |
| K2 | AUDUSD ↓ | **💡 IDEJA** | pozno (−6 %), HTF podpora, rekordna gneča, kratko okno pred RBA/FOMC; 👀 šele ob 0,6670–0,6720 |
| K3 | USDCAD ↑ | **💡 IDEJA** (⚠️ NEUJEMANJE) | tedenski FA NEVTRALNO, cena na W1 odporu, SL preozek za NFP+LFS in BoC+FOMC |
| K4 | XAUUSD ↓ | **💡 IDEJA** | spot cena ❓, SL 0,5 ATR, R:R umeten, nizka korelacija z USD v zadnjih 60 d |
| – | USDJPY | **⏸️ WAIT** | MoF 160, asimetrično repno tveganje |
| – | vse nove K | **⏸️ od pon 7. 12. do čet 10. 12. po CPI** | FOMC + BoC + CPI |

**Pogoj za kakršnokoli izvedbo izven senčnega načina:** izpolnjen `TRADER-PROFILE.md` (tip računa, velikost, % tveganja, max pozicij, max izpostavljenost USD, novice, vikend).

Viri: delovne datoteke FA/SA/TA 2026-11-30; `data/ohlc/2026-11-30/` (Yahoo); [FTMO Trading Objectives](https://ftmo.com/en/trading-objectives/), [FTMO FAQ – news](https://ftmo.com/en/faq/can-i-trade-during-news-releases), [FTMO FAQ – weekend](https://ftmo.oanda.com/faq/do-i-have-to-close-my-positions-overnight-or-before-weekend) – preverjeno 2026-11-30.
