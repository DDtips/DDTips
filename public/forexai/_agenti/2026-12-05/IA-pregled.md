# IA – kritični pregled tedenskega pregleda (faza 4), 5. 12. 2026

Pripravljeno: sobota 2026-12-05 ≈11:00 CET · agent independent-analyst · senčni način
Podlaga: FA-, SA-, TA-, RC-tedenski-pregled (5. 12.), IA-ocene-napovedi (5. 12.), `watchlist/BIAS.md` in `ACTIVE.md` (4. 12.), `watchlist/teze/XAUUSD.md`.
Lastne preverbe: `data/ohlc/2026-12-05/` (zajem 07:13 UTC; Twelve Data FX in XAU 1D, Yahoo SR3 m27 1H, DXY, ZT, Brent, KRE, HYG, BTC, VIX). Primarni viri: BLS Employment Situation (nov. 2026, objava 4. 12. 08:30 ET), StatCan The Daily 4. 12. 2026 (LFS nov.), SNB (ocena denarne politike 24. 9. 2026). Izračuni: Python (ATR14 D1, SMA20, Brownov model dotika s σ_dan ≈ 0,8 ATR).

## Povzetek za stran
- **Bias:** USD dnevni → NEVTRALNO podpiram. XAUUSD tedenski → NEJASNO podpiram. CHF → BEARISH podpiram s pogojem. SNB bo 10. 12. verjetno zvišala napoved inflacije (CPI 1,4 % je nad njeno napovedjo), zato mora falsifikator meriti »odprta vrata dvigu«, ne same napovedi. CAD srednjeročno → NEVTRALNO in tedensko → BULLISH podpiram. **CAD dnevni → BULLISH ne podpiram:** pred BoC 9. 12., ki je skoraj v celoti vračunana, naj ostane NEVTRALNO. Pri USD smo dnevni bias pred dogodkom znižali, pri CAD bi ga z istim razlogom zvišali.
- **NFP falsifikator:** odstranitev podpiram samo, če se v BIAS-LOG zapiše, da se je sprožil, in če ga nadomesti enako strog tržni falsifikator. Predlog: SOFR jun. 27 pod 4,60 % dve zaporedni zaprtji. Sicer je to premikanje stebričkov.
- **Ideje:** obdržati **K1 EURUSD ↓ (👀)** in **AUDCAD ↓ (💡, NIZKA)**. **K2 AUDUSD umakniti** v ⏸️, ker podvoji USD s K1 in AUD z AUDCAD, na D1 pa je preboj lažen.
- **Pri K1 je glavni problem neugodna izbira trenutka:** cona 1,0900–1,0926 bo dosežena predvsem v golobjem scenariju, ko pogoj »SOFR jun. 27 ≥ 4,65 %« ne bo izpolnjen. Verjetnost, da se postavitev sploh izpolni, je ≈10–15 %. To ni napaka, a mora biti povedano.
- **Kaj manjka:** meritev vračunanosti za RBA in BoC (AU in CA 2Y/OIS ❓), čeprav prav na tem temelji AUDCAD. V ponedeljek je možna vrzel (Nvidia, bitcoin pod 45 tis., vikendne novice o Iranu in Hormuzu). Pragov za SOFR je preveč (4,50 / 4,55 / 4,60 / 4,65).

| Ideja | Ocena IA | Končni ugovor |
|---|---|---|
| K1 EURUSD ↓ (👀, po FOMC) | PODPRTO S POGOJI | Cono 1,0900–1,0926 bo cena dosegla predvsem ob golobjem FOMC, ko je fundamentalni pogoj (≥ 4,65 %) neizpolnjen. Postavitev je redka, kar je pošteno, ni pa »najverjetnejša pot«. |
| K2 AUDUSD ↓ (💡) | NE PODPRTO | Ista stava kot K1 (USD) in AUDCAD (AUD), D1 je zaprl nazaj v razpon, rekordni kratki. Umakni v ⏸️. |
| AUDCAD ↓ (💡, NIZKA) | PODPRTO S POGOJI | Par je 2,7 ATR pod SMA20, teče 5 tednov, vračunanost RBA/BoC ni izmerjena. Ni »nastajajoča« priložnost, ampak pozna. Samo po RBA + BoC in samo v 0,9428–0,9467. |
| USD dnevni → NEVTRALNO | PODPRTO | – |
| CAD dnevni → BULLISH | NE PODPRTO | Ostane NEVTRALNO do BoC 9. 12. (merilo enako kot pri USD). |
| CHF tedenski/dnevni → BEARISH | PODPRTO S POGOJI | Falsifikator naj bo »SNB odpre vrata dvigu«, ne »višja napoved inflacije« (ta je verjetna). |
| Odstranitev »NFP < 0« | PODPRTO S POGOJI | Zapis sprožitve + nadomestni falsifikator, ki ga je enako lahko sprožiti. |

## Za Dejana (po domače)
Ekipa ima v glavnem prav: dolar ostaja močan, evro šibak, a do srede zvečer, ko odloči ameriška centralna banka, je vse odprto. Strinjam se, da zlato ne sodi več med »šibke«. Raslo je dva tedna, čeprav bi po starem receptu moralo padati. Pri kanadskem dolarju se mi zdi prezgodaj reči »močan vsak dan«: dvig obresti v sredo je že pričakovan in je lahko zadnji. Če bo kanadska banka v sredo namignila, da je dvigovanja konec, se zgodba obrne. Med tremi idejami bi obdržal dve: prodajo evra proti dolarju po seji v ZDA in, z majhnim zaupanjem, prodajo avstralskega proti kanadskemu dolarju po obeh sejah. Prodajo avstralskega dolarja proti ameriškemu bi opustil, ker podvaja obe. Kaj bi naredili: do srede zvečer nič. Pomembno je vedeti, da evro v višjo prodajno cono pride predvsem takrat, ko ameriška banka razočara, in takrat prodaja po naših pravilih ne velja.

---

## 0. Moj predhodni pogled (pred branjem ekipe)
Iz cen in primarnih virov (BLS, StatCan), pred branjem FA/SA/TA/RC:
- **USD:** teden DXY 104,01 → 104,90, šesti teden gor. NFP −6 tis., revizije −78 tis., brezposelnost 4,0 %, plače 0,2 %. ZT v petek +0,10 (donosi dol). Trend drži, dnevni pogled pa se pred FOMC mehča. → dnevni NEVTRALNO je smiseln.
- **CAD:** proti USD le −0,26 % (USDCAD 1,4249 → 1,4212), proti EUR in JPY pa ≈ ±1 %. LFS +24 tis. (+0,1 %), brezposelnost 6,4 % (−0,3 o. t.), a po StatCan **»ker je manj ljudi iskalo delo«**, plače 2,4 % y/y (nizko). Brent −4 %. Predhodno: CAD močnejši zaradi BoC, »bullish« pa je občutljiv na sporočilo BoC 9. 12.
- **CHF:** USDCHF +1,85 % v petih zaporednih dneh, EURCHF gor, CHF je padal celo ob kripto zlomu in KRE −5 %. Cenovno jasno šibak, vzrok sem šele moral najti.
- **Zlato:** +3,55 % ob DXY gor in višjih realnih donosih, dnevni razpon 4. 12. 3.631–3.789. Mehanizem ne deluje → NEJASNO.
- **Negotovost:** BTC −24,6 % (sobota 43,3 tis. dno), KRE −5,1 %, HYG raven. Ponedeljkovo odprtje je neznanka.
**Po branju ekipe:** pogled se v glavnem ujema. Spremenil se je pri CHF (FA je dodal BDP −0,1 % in CPI 1,4 %, kar podpre BEARISH). Glede CAD dnevno se ni spremenil.

## 1. Predlogi sprememb biasa

### 1.1 USD dnevni BULLISH → NEVTRALNO, sentiment MOČNO BULL. → BULLISH — **PODPRTO**
- **Preverjeno:** SR3 m27 (Yahoo 1H): 27. 11. 18 UTC 4,645 · 4. 12. 12 UTC **4,800** · 13 UTC 4,730 · 14–21 UTC 4,715–4,730 · zaprtje **4,725**. Številke FA in SA so točne. Premik −7,5 bt je držal 8 ur. Teden kot celota je +8 bt.
- BLS (primarno): −6 tis., brezposelnost 4,0 %, sep. 60 → 3 tis., okt. 165 → 144 tis., plače +0,2 % m/m, 3,0 % y/y. FA navaja enako.
- **Najmočnejši nasprotni argument (za ohranitev BULLISH):** brezposelnost je padla, prijave so na 57-letnem dnu, december je vračunan 94,6 %. Dnevni NEVTRALNO je zato bolj izjava o tveganju dogodka kot o smeri. Sprejemljivo, ker je trg ≈50 bt nad septembrskim dotom za 2027 (asimetrija razočaranja).
- **Opomba:** v BIAS.md 4. 12. je ekipa napovedala »NFP < 50 tis. → SOFR jun. 27 proti 4,65 %«. Pri bistveno slabšem NFP (−6 tis.) je padel le na 4,725. Trg je NFP diskontiral (sestava, prelomna rast zaposlovanja). Ekipa je občutljivost precenila.

### 1.2 CHF tedenski in dnevni NEVTRALNO → BEARISH — **PODPRTO S POGOJI**
- Cena, podatki (BDP −0,1 % q/q, CPI 1,4 % ↓) in COT (CHF −8,3 tis., Δ −4,2 tis.) kažejo v isto smer. CHF ni deloval kot zatočišče niti ob KRE −5 % in BTC −25 %.
- **Pogoj, ki ga FA ni domislil:** SNB je 24. 9. 2026 napovedala povprečno inflacijo **0,7 % (2026) in 0,8 % (2027)** ob 0 % obrestni meri. Zvišanje je razložila tudi s **šibkejšim frankom** (SNB, ocena 24. 9. 2026). CPI 1,4 % je nad njeno napovedjo za Q4 (1,2 % po FA), frank pa je od takrat še šibkejši. **Zvišanje pogojne napovedi 10. 12. je zato verjetno** (moja ocena ≈0,7). FA-jev falsifikator »SNB dvigne pogojno napoved in odpre vrata dvigu« bo zato napol izpolnjen že z mehanskim popravkom. Predlog: falsifikator naj bo samo »**jezik o možnem dvigu** ali pogojna napoved za 2027 ≥ 1,5 %«. Ta prag je moj predlog in ni izmerjen.
- ❓ Prejšnji BDP 1,9 % q/q je nenavaden (FA ga je sam označil). Konsenz za −0,1 % ni znan, zato velikost »presenečenja« ni izmerjena.
- **Opozorilo glede sistemskega risk-offa (FA):** ta teden ni bil sistemski (HYG −0,3 %). Če se v ponedeljek razširi na kredit, se CHF lahko obrne. To je razlog, da dnevni BEARISH velja z zaupanjem NIZKA–SREDNJA.

### 1.3 CAD srednjeročni BEARISH → NEVTRALNO, tedenski/dnevni → BULLISH
- **Srednjeročni → NEVTRALNO: PODPRTO.** Gre za serijo, ne za en podatek: BDP Q3 2,2 % (1,5), LFS +24 tis., BoC v ciklu dvigov. Prejšnji BEARISH je temeljil na nafti, ta pa je CAD ta teden prenehala voditi.
- **Tedenski → BULLISH: PODPRTO S POGOJI.** Izračun (križni tečaji iz zaprtij TD): EURCAD 1,5581 → 1,5393 (−1,2 %), CADJPY 111,99 → 113,06 (+1,0 %), AUDCAD −1,2 %, USDCAD −0,26 %. CAD je bil drugi najmočnejši v G10, kar je dejstvo. Pogoj: BoC 9. 12. ne zapre vrat nadaljnjim dvigom.
- **Dnevni → BULLISH: NE PODPRTO, ostane NEVTRALNO do BoC 9. 12. 15:45.** Razlogi:
  1. **Nedosledno merilo:** USD dnevni smo znižali na NEVTRALNO, ker je do FOMC »reakcija dvosmerna«. Pri CAD je enak binarni dogodek čez 4 dni, dvig je po TD »skoraj v celoti vračunan«, TD in RBC pa pričakujeta 2,75 % kot **sredino nevtralnega razpona**, kar je klasičen »golobji dvig«. Asimetrija je proti CAD.
  2. **Kakovost LFS:** StatCan izrecno pravi, da je brezposelnost padla, **ker je manj ljudi iskalo delo**. +24 tis. je +0,1 %. Plače 2,4 % y/y (StatCan, vsi zaposleni). FA navaja 2,3 % (verjetno druga serija; razlika je majhna, a jo velja uskladiti). Plače ne kažejo pritiska, ki bi BoC silil naprej.
  3. **Tokovi proti:** upravljavci premoženja so v COT prešli iz dolgih v kratke (−37,1 tis., SA), Brent je −4 %, sentiment je po SA NEVTRALNO. Kratki CAD so možno gorivo za rast CAD (hipoteza FA), kar pa je stava na pokrivanje brez potrjenega sprožilca. Teden 1 je pokazal, da so stave na odboj brez podatka 1/5.
- **Ali je CAD BULLISH na en teden prenagljen?** Tedenski ne, ker ima podatkovno serijo in cenovno potrditev proti trem valutam. Dnevni pred binarnim dogodkom pa da.
- **Vikendno tveganje za nafto:** sobotni naslovi o Iranu in Hormuzu ter strmoglavljenem letalu. Skladi so povečali dolge stave na Brent (Reuters 4. 12.). Vrzel nafte navzgor bi CAD pomagala iz razloga, ki ni v tezi BoC. Ob oceni ločuj vzroka.

### 1.4 XAUUSD tedenski BEARISH (slabi) → NEJASNO — **PODPRTO**
- Preverjeno: D1 zaprtji 3.761 (3. 12.) in 3.784 (4. 12.), dno 3.631, vrh 3.789. Cena je 0,3 ATR nad SMA20. Teden +3,55 % ob DXY +0,86 % in realnem 10Y +22 bt (do 3. 12.). Mehanizem je drugi teden zapored deloval narobe. Ko je v petek spet deloval prav (golobji NFP → zlato gor), je bil to podatek proti medvedji tezi.
- **Previdnost glede recency (moj spomin 3.–4. 12.):** 3. 12. sem »odklop« razglasil po enem dnevu in naslednji dan je bil −3,6 %. Zdaj sta to dva tedna in dve zaporedni D1 zaprtji, zato je NEJASNO upravičen, BULLISH pa še ne (tržni znak ❌, ETF ❓).
- O4 se je v dveh dneh dvakrat preklopil (✅ → ❌ → ✅). Predlagam, da se tehnični znak šteje šele po dveh D1 zaprtjih, kar zdaj drži.

### 1.5 NFP domet: FA »premik pričakovanj« proti SA »kratkoročni odziv«
- Oba imata delno prav, ker CLAUDE.md sam sebi nasprotuje. Definicija »premik pričakovanj = trg je spremenil vračunane obresti in premik drži« ustreza FA (−7,5 bt drži 8 ur). Stavek »en sam podatek … = kratkoročni odziv« ustreza SA.
- **Predlog zapisa:** »v obrestih majhen premik pričakovanj (−1 dvig v 2027, drži), v valuti kratkoročni odziv (DXY je nadoknadil polovico, teden +0,86 %)«. Glavnemu Claude predlagam vprašanje za PENDING-CHANGES: ali se domet ocenjuje po obrestih ali po valuti. Zdaj ekipa sama izbere, kar ustreza njeni zgodbi.

## 2. Odstranitev falsifikatorja »NFP < 0« — **PODPRTO S POGOJI**
- **Kaj je pošteno pri FA:** napako je priznal in posledico izvedel (USD dnevni → NEVTRALNO, O2 v EURUSD je označen ✅). Utemeljitev, da mora falsifikator meriti reakcijo trga in ne naslova, je pravilna.
- **Kaj diši po premikanju stebričkov:** falsifikator se je sprožil in ga zdaj brišemo, srednjeročni bias pa ostaja. Brez zapisa in brez nadomestila je seznam falsifikatorjev po dogodku **lažje izpolnljiv** (ostanejo trije, vsi daleč: SOFR jun. 27 je 22,5 bt nad 4,50, DXY 1,42 % nad 103,48). Ostane samo dot plot, ki ga FA sam ocenjuje na 30 %.
- **Poštena oblika (predlog):**
  1. V `BIAS-LOG.md` (samo dodajanje): »4. 12. 2026: falsifikator NFP < 0 SPROŽEN (−6 tis.). Posledica: USD dnevni → NEVTRALNO. Srednjeročni ostane, ker predpostavljeni mehanizem (SOFR jun. 27 < 4,50) ni nastopil (4,725). Falsifikator je umaknjen kot slabo zasnovan, nadomesti ga X.«
  2. **Nadomestni falsifikator, ki ga je enako lahko sprožiti:** »SOFR jun. 27 zapre pod **4,60 %** dva zaporedna dneva« (zdaj 12,5 bt stran) → USD tedenski → NEVTRALNO. »Pod 4,50 %« → srednjeročni → NEVTRALNO.
  3. **Ena lestvica namesto štirih pragov:** zdaj se pojavljajo 4,50 (falsifikator), 4,55 (BIAS »velja«), 4,60 (FA nadgradnja, zlato) in 4,65 (K1). Toliko pragov omogoča izbiro po meri. Predlog: ≥ 4,65 K1 izvedljiv · 4,60–4,65 USD dnevni NEVTRALNO · < 4,60 dvakrat tedenski NEVTRALNO · < 4,50 srednjeročni NEVTRALNO.
  4. Dot 2027 ≤ 4,125 % je enak septembrskemu dotu. Falsifikator se torej sproži že, če Fed **ničesar ne spremeni**. Ima ga FA na 30 %. Prav, da ostane, a zaupanje v srednjeročni USD zato ne sme biti VISOKO (zdaj ni).
- Scenarijska tabela FA za B (dot 4,375 = pod tržnimi 4,625) nima zapisane posledice za bias. Po mojem spominu (»pogoje primerjaj z vračunano ravnjo«) je B **golobji glede na ceno**. Predlog: v B ostane USD dnevni NEVTRALNO, tedenski se preveri po CPI 10. 12.

## 3. Ideje za naslednji teden

### 3.1 K1 EURUSD ↓ — **PODPRTO S POGOJI** (ostane 👀, zaupanje NIZKA–SREDNJA)
- **Preverjeno:** D1 4. 12. O 1,08207 H 1,08568 L 1,07904 C 1,08307. ATR14 = 62 pipov. Cena je 2,3 ATR pod SMA20 (1,0974). 1H NFP sveča H 1,08568, C 1,08336. Številke TA so točne.
- **Glavni ugovor – neugodna izbira trenutka (adverse selection):** cono 1,0900–1,0926 (+70–95 pipov, 1,1–1,5 ATR) po FA scenarijih cena doseže predvsem v C (30 %, K1 pade) in deloma v B (50 %). V B FA sam pričakuje SOFR jun. 27 **4,62–4,72 %**, torej okoli praga 4,65. Groba ocena izvedljivosti: B 0,5 × doseže 1,09 ≈0,5 × SOFR ≥ 4,65 ≈0,5 ≈ **0,13**, plus majhen del iz A. To ni razlog za umik, ampak za pošten zapis: »postavitev se bo verjetno ne izpolnila; to je pravilen izid, ne zamujena priložnost«.
- **TA-jev premik prednostne cone na 1,0900–1,0926** sloni na FA-jevi lastni oceni scenarija B (50 %), ki ni tržna verjetnost. Spodnja cona 1,0835–1,0851 je enkrat preizkušena in cena stoji 5 pipov pod njo. Obe coni sta legitimni. Prednost zgornje je hipoteza.
- **Nasprotni argumenti:** (1) gneča se tanjša, ker so kratki EUR v COT drugi teden manjši (+27,8 tis.) in upravljavci premoženja najbolj dolgi v zadnjih tednih, kar pomeni manj goriva za padec. (2) Cena je 2,3 ATR pod SMA20, na tedenski sveči je spodnji rep 37 pipov. (3) Bolj golobji HICP morda že ni nova informacija za ECB, ker je decembrski dvig vračunan.
- **Kaj bi ovrglo:** SOFR jun. 27 < 4,60 dvakrat (predlog §2), dot 2027 ≤ 4,125, 4H nad 1,0935 oz. D1 nad 1,1010, ECB 17. 12. (po izteku K1).
- **Domet teze (6a):** teza ne lovi reakcije, ker čaka na vnaprej narisano cono v smeri biasa. Fundamentalni pogoj ob dotiku je zapisan. ✅

### 3.2 K2 AUDUSD ↓ — **NE PODPRTO (umakni v ⏸️)**
- Preverjeno: D1 L 0,65544 (4 pipe pod dnom 0,65584), C 0,65854. Preboj na D1 ni potrjen, kar TA pošteno navaja.
- Ista stava kot K1 na USD in kot AUDCAD na AUD. Pravilo ACTIVE.md »ena dolarska stava hkrati, prednost K1« jo že izloči. Kot 💡 zato nima funkcije, razen da napihne število idej.
- Cona 0,6600–0,6612 je 0,26 ATR nad ceno (Brown: dotik v 5 dneh ≈0,89). Cena bo cono »dosegla« skoraj zagotovo, zato dotik ne pove ničesar.

### 3.3 AUDCAD ↓ — **PODPRTO S POGOJI** (💡, NIZKA)
- Preverjeno: zaprtje 0,93584, ATR14 73 pipov, SMA20 0,95537, **−2,68 ATR**, dno 0,9353. Številke TA se ujemajo.
- **Za:** ni stava na Fed (čist izraz relativne poti RBA proti BoC). Podatki tedna so v smeri teze (AU BDP 0,3 proti 0,5, CA BDP in LFS nad pričakovanji).
- **Proti (najmočnejše):**
  1. **Ni »nastajajoča« priložnost (CLAUDE.md §13), ampak pozna:** −5,2 % v petih tednih. FA sam piše »vračunano je veliko«.
  2. **Vračunanost ni izmerjena:** ni AU 2Y in CA 2Y, ne OIS za RBA in BoC (FA §9 ❓). Po mojem profilu je bias brez merila vračunanosti šibka opora. Ideja v celoti temelji na tem, da bosta RBA in BoC presenetila v isto smer.
  3. **Obrestna razlika AU−CA je še vedno +235 bt v korist AUD**, RBA pa ima CPI 4,9 % (FA). Jastrebje mirovanje je resen scenarij, ne repno tveganje, sploh ob kratkih AUD −167 tis.
  4. **Dve binarni seji v 36 urah** (RBA tor 04:30, BoC sre 15:45). Dovolj je, da ena teza pade.
  5. **Napačen razlog za uspeh:** ponedeljkov risk-off (Nvidia, BTC) potisne AUD dol (korelacija AUD–S&P +0,54). Padec AUDCAD v ponedeljek ne potrdi teze.
- **Pogoji za nadgradnjo v 👀:** (a) RBA brez jezika o možnem dvigu, (b) BoC brez »to je zadnji dvig«, (c) zajem AU in CA 2Y, ki pokaže, da se je razlika po sejah zožila, (d) cena v 0,9428–0,9467. Plitva cona 0,9380–0,9396 je 0,5 ATR nad ceno (dotik v 5 dneh ≈0,77), zato ni nikakršna »vrnitev«.

### 3.4 Kateri 1–2 ideji
**K1 (👀) + AUDCAD (💡, NIZKA). K2 v ⏸️.** Utemeljitev: en izraz na gonilnik (Fed → K1, relativna pot RBA/BoC → AUDCAD). K2 nosi obe tveganji brez lastne prednosti. Pomislek: Dejanu pokaži AUDCAD kot ideja »morda«, ne kot drugo enakovredno idejo. Če pred RBA ne dobimo AU/CA 2Y, je pošten odgovor ena ideja (K1) + »AUD zgodba v opazovanju«.

## 4. Sestavljanke
- **EURUSD – »ZGODBA DRŽI« z opozorilom: PODPRTO S POGOJI.** O2 (NFP) se šteje kot sprožen fundamentalni znak in ga po dogodku ne smemo razvrednotiti, čeprav je bil slabo zasnovan. O5 je delno (kratki −122,9 → −95,1 tis.). Tržnega in tehničnega znaka ni. **Merilo med sestavljankami preveri dosledno:** pri zlatu en tehnični + delno fundamentalni = SLABI, pri EURUSD en fundamentalni + delno tokovi = DRŽI. Razlika je upravičena samo zato, ker cena EURUSD tezo potrjuje (novo 20-mesečno dno, šesti nižji tedenski zaključek), cena zlata pa jo zavrača. To naj bo v obeh datotekah izrecno zapisano, sicer gre za nedosledno ocenjevanje v prid zgodbi.
- **XAUUSD – »ZGODBA SLABI« (ne obrat): PODPRTO.** Po pravilu obrat zahteva tržni znak (O2 DXY < 103,48 ❌, SOFR daleč nad 4,50). ETF ❓. Faza MOŽEN OBRAT bi bila upravičena šele ob golobjem FOMC in zlatu nad 3.705, kot piše FA.
- **AUDCAD – nova sestavljanka: PODPRTO S POGOJI.** Zgodba je dovolj jasna za spremljanje, ne pa za idejo z višjim zaupanjem. V datoteko vpiši znake obrata vnaprej: jastrebja RBA, BoC »zadnji dvig«, Brent < 85 in COT AUD pod −150 tis. (tok). Vpiši tudi vrstico »vračunanost: ❓ (AU/CA 2Y)«.

## 5. Kaj manjka v sliki tedna
1. **Ponedeljkova vrzel:** Nvidia (10-Q, preiskava, CNBC 4. 12. 23:22 CET) je prišla po zaprtju CME terminskih (23:00 CET), zato **ni v nobeni ceni**. BTC je v soboto 43,3–45,4 tis. (Yahoo, sobotna sveča). Kripto trguje čez vikend in bo v nedeljo zvečer prvi signal. SA in RC sta to pokrila, prav je.
2. **Nafta čez vikend:** sobotni naslovi o Iranu in Hormuzu ter strmoglavljenem lovcu. Skladi so dodajali dolge stave na Brent. Ta tveganje je pomembno za CAD (tudi za AUDCAD) in za inflacijske argumente ECB. FA ga omeni samo kot falsifikator (Brent < 85), ne pa kot tveganje navzgor.
3. **Regionalne banke:** KRE −5,1 % (preverjeno 70,35 → 66,77), HYG −0,3 %. SA ločuje lokalno od sistemskega. Manjka povezava s FOMC: dvig ob padajočih regionalnih bankah poveča verjetnost »golobjega dviga« (scenarij B/C) prek finančne stabilnosti. HIPOTEZA, merilo: H.8 depoziti malih bank (četrtek), HYG < 76.
4. **❓ Avkcije ameriških obveznic v tednu 7.–11. 12.** (običajno 3Y, 10Y, 30Y) ob 10Y ≈5,0 %. Niso v koledarju FA. Preveri pred nedeljskim Outlookom.
5. **Meritev vračunanosti** RBA, BoC, SNB, BoE manjka (vse ❓). Ravno trije od teh dogodkov so naslednji teden. Prednostna naloga za zajem.
6. **USDJPY pri FOMC:** jastrebji dot → 162–163 → posredovanje MoF ponoči lahko oslabi USD širše in vpliva na K1. RC to omeni, v K1 ni zapisano kot tveganje.

## 6. Napovedi za naslednji teden (največ 5, ena na gonilnik)
Izračuni: ATR14 D1 iz `data/ohlc/2026-12-05/`, Brown σ_dan ≈ 0,8 ATR, »A pred B« p0 = dB/(dA+dB). Odločajo zaklenjeni podatki; p je predlog za ekipo, končni p določi avtor.

| ID (predlog) | Napoved (0/1) | Horizont | p | p0 (naivna osnova) | Vir ocene | Falsifikator / razlog |
|---|---|---|---|---|---|---|
| N1 – Fed | Mediana dota za konec 2027 ≥ 4,375 % (vsaj en dvig v 2027 po decembru) | 9. 12. 20:00 CET | 0,60 | 0,50 (status quo sept. dot 4,125 = NE, tržna pot ≈4,625 = DA, sidri se izničita) | Fed SEP tabela | FA: A+B = 65 %. Sam bi dal 0,60 zaradi političnega pritiska in septembrske izhodiščne točke. **Edina Fedova napoved.** SOFR po FOMC in EURUSD 1,0900/1,0768 sta isti gonilnik, zato ne poleg N1. |
| N1-alt (samo namesto N1) | EURUSD doseže 1,0900 pred 1,0768 | do 16. 12. 23:59 | 0,50 | **0,47** (1,12 proti 1,02 ATR) | Twelve Data 1H | Odmik +0,03 je v praksi brez trditve. Če ekipa da > 0,55, je to stava na odboj brez podatka o pozicioniranju (lekcija tedna). |
| N2 – AUD tokovi | COT (stanje 8. 12.): neto nekomercialni AUD manj kratek kot −167,4 tis. | 11. 12. 21:30 | 0,60 | 0,50 | CFTC Legacy CME | Izmerjen tok: upravljavci premoženja pokrivajo (+39,7 tis.). Edini lanski tip z dodano vrednostjo (SA-03 = 1). Pade, če RBA golobje preseneti in vzvodni skladi dodajo kratke. |
| N3 – SNB | SNB 10. 12. obdrži 0,00 % **in** zviša pogojno napoved inflacije za 2027 nad 0,8 % (sept.) | 10. 12. 09:30 | 0,65 | 0,45 (zadnji popravki: jun. → sep. +0,2, a to ni pravilo) | snb.ch | CPI 1,4 % > napoved Q4 1,2 %, frank šibkejši (SNB sama je sep. navedla frank kot razlog). Test, ali je CHF BEARISH »vračunano golobji« ali spregleda jastrebji popravek. |
| N4 – AI/risk | NDX D1 zaprtje pon. 7. 12. pod 26.895 (pet. zaprtje) | 7. 12. 22:00 | 0,60 | 0,47 (pozitivni drift, ≈53 % dni gor) | Yahoo ^NDX | Informacija o Nvidii po zaprtju terminskih ni v ceni (SA). Pade, če je bila novica že znana ali jo trg ignorira. |
| N5 – CAD/BoC | AUDCAD D1 zaprtje pet. 11. 12. pod 0,9358 | 11. 12. | 0,50 | 0,50 | Twelve Data 1D | **Ne priporočam zaklepa:** p = p0, ker TA sam pričakuje odboj pred nadaljevanjem. Če ekipa želi BoC napoved, raje »BoC 9. 12. v izjavi ne zapiše, da je cikel končan« (p 0,6, p0 0,5). Ocena je besedilna, zato kriterij določi vnaprej (»pause«, »end«, »sufficient« = 0). |

**Zavrnjeni predlogi:**
- *Zlato nad 3.834 ali pod 3.631:* 3.834 je 0,42 ATR stran, 3.631 pa 1,28 ATR. p0 (3.834 prej) = **0,75**, dotik 3.834 v 5 dneh ≈0,82. Ob biasu NEJASNO ekipa nima razloga odstopiti od p0, zato napoved nič ne trdi. Če že, potem »D1 zaprtje nad 3.892 do 11. 12.« (p0 ≈0,31, a je spet Fedov gonilnik kot N1).
- *SOFR jun. 27 po FOMC:* isti gonilnik kot N1.
- *Druga in tretja napoved na FOMC* (EURUSD, zlato, USDJPY): to je ista napaka kot NFP ta teden (75 % Brierjeve vsote na en dogodek).

## 7. Bias ekipe – pristranskosti tega pregleda
- **Recency in narativ pri CAD:** en teden podatkov je opravičil kar dve ravni hkrati (tedensko + dnevno) in še srednjeročno. Glej §1.3.
- **Nedosledno merilo** (ponavljajoč se vzorec iz S7): dnevni bias pred binarnim dogodkom se pri USD zniža, pri CAD zviša. Faze sestavljank: zlato proti EURUSD (§4).
- **Premikanje stebričkov:** NFP falsifikator (§2). FA je pošten v besedilu, sistemsko pa bi bil izbris brez zapisa in nadomestila napaka.
- **Sidranje na scenarij B:** TA preusmeri prednostno cono, FA imenuje B »najverjetnejša pot do K1 cone«. Oba sta sidrana na FA-jevo lastno 50-% oceno, ki ni tržna.
- **Pohvala (preverjeno):** številke so točne povsod, kjer sem preveril (SOFR, D1 sveče, ATR, COT smeri, BLS). SA loči dokazano kapitulacijo od nedokazane prisilne prodaje. RC pošteno pove, da bi bil K1 vstop zdaj v plusu.

## 8. Stopnje zaupanja (predlog)
- USD srednjeročno BULLISH: **SREDNJA** (dot ≤ 4,125 ≈30 % v 4 dneh).
- K1: **NIZKA–SREDNJA** (smer SREDNJA, izvedljivost nizka).
- AUDCAD: **NIZKA** (vračunanost neizmerjena, pozna faza, dve binarni seji).
- CHF BEARISH tedenski: **SREDNJA**, dnevni **NIZKA–SREDNJA** (SNB popravek napovedi).
- CAD tedenski BULLISH: **NIZKA–SREDNJA** do BoC.

## Viri
- BLS, The Employment Situation – November 2026 (objava 4. 12. 2026 08:30 ET): https://www.bls.gov/news.release/empsit.nr0.htm (prebrano 5. 12. ≈10:20 CET).
- Statistics Canada, The Daily, Labour Force Survey, November 2026 (4. 12. 2026): https://www150.statcan.gc.ca/n1/daily-quotidien/261204/dq261204a-eng.htm.
- SNB, ocena denarne politike 24. 9. 2026 in govor ob tem: https://www.snb.ch/en/publications/communication/press-releases-restricted/pre_20260924, https://www.bis.org/speeches/20260929-introductory-remarks-governing-board-swiss-national-bank-news-conference.pdf (povzetek iskalnika, številke 0,7 / 0,8 / 0,8 %).
- Cene: `data/ohlc/2026-12-05/` (zajem 07:13 UTC): eurusd/audusd/audcad/usdcad/usdchf/usdjpy/xauusd/eurchf 1D (Twelve Data), sr3_m27 1H, dxy, zt, brent, wti, ndx, bitcoin, us_regionalne_banke, us_kredit_hy, vix 1D (Yahoo).
