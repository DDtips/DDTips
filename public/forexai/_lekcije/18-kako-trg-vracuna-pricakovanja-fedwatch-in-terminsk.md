# Lekcija 18: Kako trg vračuna pričakovanja – FedWatch in terminske obrestne mere (11. 11. 2026)

Danes se boš naučil, kako trg vnaprej »izračuna«, kaj bo naredila centralna banka, in kako to pričakovanje prebereš sam – z orodjem CME FedWatch.

### Razlaga

**1. Kje smo ostali.** V zadnjih lekcijah se je večkrat ponovil isti stavek: »Trg ne reagira na odločitev, ampak na presenečenje.« Danes pogledamo, kako sploh vemo, kaj trg pričakuje. Pričakovanje ni občutek. Je številka, ki jo lahko prebereš na zaslonu.

**2. Primerjava s stavnico.** Predstavljaj si derbi Maribor–Olimpija. Pred tekmo stavnica da kvoto, iz katere lahko izračunaš, kako verjetno je, da zmaga Maribor – recimo 60 %. Ta številka ni mnenje enega človeka. Nastane, ker na tisoče ljudi stavi svoj denar. Če Maribor zmaga, se nihče ne čudi, saj je bilo to »pričakovano«. Če zmaga Olimpija, je to presenečenje in stave se močno premešajo.

Pri obrestnih merah je enako. Namesto stavnice je borza terminskih pogodb, namesto kvote pa cena pogodbe.

**3. Kaj je terminska pogodba (futures).** Terminska pogodba je dogovor danes o ceni nečesa, kar se bo zgodilo kasneje. Kmet in mlinar se spomladi dogovorita za ceno pšenice, ki jo bo kmet dostavil jeseni. Oba sta zavarovana: kmet ve, koliko bo dobil, mlinar ve, koliko bo plačal.

Pri obrestih obstajajo **terminske pogodbe na obrestno mero Fed (30-Day Fed Funds Futures)**. Z njimi se trgovci in banke dogovorijo, kolikšna bo povprečna obrestna mera Fed v določenem mesecu v prihodnosti. Trguje se na borzi CME v Chicagu.

**4. Trik s ceno: 100 minus obrestna mera.** Cena te pogodbe je zapisana na poseben način:

cena pogodbe = 100 − pričakovana povprečna obrestna mera v tistem mesecu

Učni primer (izmišljene, okrogle številke, ne tržni podatek):

- Če trg pričakuje, da bo obrestna mera 3,90 %, je cena pogodbe 100 − 3,90 = **96,10**.
- Če trg začne pričakovati dvig na 4,15 %, cena pade na 100 − 4,15 = **95,85**.

Zato: **cena pogodbe pade → trg pričakuje višje obresti**. **Cena zraste → trg pričakuje nižje obresti.** Ni ti treba trgovati s temi pogodbami. Dovolj je, da veš, da iz njihove cene lahko izluščimo pričakovano obrestno mero.

**5. Od cene do verjetnosti.** Fed obresti spreminja v korakih po 0,25 odstotne točke (25 bazičnih točk; 1 bazična točka = 0,01 %). Recimo, da je danes obrestna mera 3,90 % in da trg ve, da Fed na naslednjem sestanku naredi le eno od dveh stvari: ostane na 3,90 % ali dvigne na 4,15 %.

Če pogodba kaže pričakovano obrestno mero 4,10 %, se vprašamo: kje med 3,90 in 4,15 je 4,10?

- Razlika med obema možnostma: 4,15 − 3,90 = 0,25
- Koliko je trg že »prehodil«: 4,10 − 3,90 = 0,20
- 0,20 / 0,25 = **0,80 → 80 % verjetnost dviga**, 20 % verjetnost, da obresti ostanejo enake.

To je v bistvu vse, kar naredi orodje FedWatch. V resnici je izračun malo bolj zapleten, ker sestanek ni vedno na začetku meseca in je treba upoštevati, koliko dni v mesecu velja stara in koliko nova mera. Logika pa ostaja ista.

**6. Kaj je CME FedWatch.** CME FedWatch je brezplačno orodje borze CME, ki ta izračun naredi namesto tebe. Za vsak prihodnji sestanek Fed pokaže stolpce: npr. »Hold 11 %, +25 bp 89 %«. Lahko pogledaš tudi, kako se je verjetnost spreminjala v zadnjem dnevu, tednu in mesecu. Tisto je še bolj zanimivo – pokaže, kako novice premikajo pričakovanja.

Pomembno: FedWatch **ni napoved strokovnjakov**. Je slika tega, kam trg stavi denar v tem trenutku. Lahko se zmoti in pogosto se premakne v nekaj minutah.

**7. Terminske obrestne mere za daljše obdobje.** FedWatch gleda posamezne sestanke. Trgi pa gledajo tudi dlje: kje bo obrestna mera čez eno ali dve leti. Za to obstajajo podobni instrumenti (npr. pogodbe na SOFR – to je ameriška referenčna obrestna mera za posojila čez noč, zavarovana z obveznicami – in obrestne zamenjave, ki jih bomo spoznali kasneje). Iz njih nastane **pričakovana pot obrestnih mer** (angl. market-implied path). To je kot vozni red: ne samo, kdaj odpelje naslednji avtobus, ampak kdaj vsi naslednji.

Vozni red trga lahko primerjaš z **dot plotom** iz včerajšnje lekcije. Dot plot je pot, ki jo rišejo člani Fed. Pričakovana pot iz terminskih pogodb je pot, ki jo »riše« trg. Ko se ti dve sliki razhajata, se bo eden od njiju moral premakniti – in tisti premik premakne valute.

**8. Ne samo Fed.** Isto logiko lahko uporabiš za vse velike centralne banke. Za ECB trgi uporabljajo terminske pogodbe na €STR (evrska obrestna mera čez noč), za BoE na SONIA. Mnogi brokerji in finančne strani objavljajo »market-implied probabilities« tudi za ECB, BoE in BoJ. Pravila so enaka: verjetnost se premika z novimi podatki.

**9. Kako novice premikajo verjetnosti.** Tu se povežejo prejšnje lekcije:

- močnejši podatek o zaposlenosti (NFP, lekcija 7) → trg sklepa, da gospodarstvo ne potrebuje pomoči → večja verjetnost dviga → cena terminske pogodbe pade → donosnosti kratkoročnih obveznic zrastejo → dolar se okrepi
- višja inflacija od pričakovane (CPI, lekcija 5) → Fed mora biti strožji → verjetnost dviga zraste → dolar navadno gor, zlato pod pritiskom
- šibek podatek → verjetnost dviga pade → dolar navadno navzdol, zlato navadno gor

Ko pride sam sestanek Fed in je dvig 90-odstotno pričakovan, se po dvigu pogosto ne zgodi skoraj nič. Novica je bila že **vračunana v ceno** (angl. priced in) – kot zmaga favorita na derbiju.

**10. Kdaj je presenečenje veliko.** Presenečenje ni samo »dvig ali ne«. Pomembno je:

- **odstopanje od verjetnosti**: dvig pri 30-odstotni verjetnosti je velik šok; dvig pri 95 % ni;
- **namig za naprej**: Fed lahko dvigne, kot pričakovano, a reče, da je to zadnji dvig. Trg potem za naslednje sestanke zniža verjetnost dvigov in dolar lahko kljub dvigu oslabi;
- **velikost koraka**: 50 bazičnih točk namesto 25.

**11. Povzetek v eni vrsti.** Trg ves čas »stavi« na prihodnje obresti → iz cen terminskih pogodb izračunamo verjetnosti → FedWatch jih pokaže → novice jih premikajo → valute in zlato se premikajo skupaj z njimi, še preden centralna banka sploh kaj naredi.

### Primeri iz resničnosti

**Fed jeseni 2026 – kako so se pričakovanja premikala.**

- **16. 9. 2026**: Fed je prvič po letu 2023 dvignil obrestno mero, za 0,25 odstotne točke na razpon 3,75–4,00 % ([Al Jazeera](https://www.aljazeera.com/news/2026/9/16/what-to-know-about-us-federal-reserves-first-interest-rate-hike-in-3-years), [Free Press Journal](https://www.freepressjournal.in/business/us-federal-reserve-raises-interest-rates-by-25-bps-to-375-4-signals-another-hike-this-year)).
- Takoj po septembrskem dvigu je verjetnost še enega dviga v oktobru po terminskih pogodbah zrasla **nad 70 %**. Ko sta člana Fed Williams in Jefferson rekla, da je septembrski dvig »kupil čas«, je verjetnost padla **pod 30 %**, na dan odločitve pa je bila **pod 10 %** ([WealthManagement.com](https://www.wealthmanagement.com/fixed-income/fed-holds-rates-says-more-data-will-help-next-decision)). To je lep primer: pričakovanje se je obrnilo zaradi govorov, brez enega samega novega podatka.
- **28. 10. 2026**: Fed je obresti pustil na 3,75–4,00 % z glasovanjem 10 : 2. Cook in Hammack sta želela dvig. Izjava pravi, da »inflacija ostaja povišana« ([Federal Reserve](https://federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm)). Ker je trg to že pričakoval, odločitev ni bila presenečenje.

**November 2026 – podatki premaknejo verjetnost za december.**

- **6. 11. 2026, NFP**: ZDA so oktobra dodale okoli 165.000 delovnih mest, brezposelnost je padla na 4,1 %, popravki za avgust in september so dodali 84.000 delovnih mest ([ABC11/AP](https://abc11.com/story/us-employers-added-surprising-165000-jobs-october-unemployment-rate-dipped-41/20020018/)). Po naslovu članka 24/7 Wall St. je verjetnost decembrskega dviga takrat zrasla na 77 % ([24/7 Wall St.](https://247wallst.com/investing/2026/11/07/odds-of-a-december-rate-hike-jump-to-77-after-a-blowout-jobs-report/)); članka mi ni uspelo odpreti, zato podrobnosti ne morem potrditi.
- **10. 11. 2026, CPI**: Cene so oktobra zrasle za 0,4 % na mesec, jedrna inflacija za 0,3 % – oboje nad pričakovanji. Uradne letne stopnje za oktober statistični urad ni objavil; Marketplace ocenjuje letno inflacijo na okoli 4 % ([Marketplace](https://www.marketplace.org/story/2026/11/10/broad-inflation-persists-across-the-economy-october-cpi-shows)).
- Po CPI je **CME FedWatch** pokazal **88,8 % verjetnost dviga za 25 bazičnih točk** in **11,2 % za 50 bazičnih točk** na decembrskem sestanku. Teden prej je bila verjetnost dviga okoli **72 %**. Možnosti, da Fed v decembru obresti pusti pri miru, trg skoraj ne vračunava več ([Investing.com](https://ca.investing.com/news/economy-news/fed-rate-hike-odds-in-december-at-88-after-hot-cpi-cme-fedwatch-4948680)).

Kaj se iz tega naučiš: v enem tednu sta dva podatka (NFP in CPI) verjetnost dviga potisnila z okoli 72 % na skoraj 89 %. Večina »novice« o decembrskem dvigu je zato verjetno že v ceni. Natančnih premikov dolarja in zlata ob teh objavah v zanesljivem viru nisem našel, zato jih ne navajam.

### Kaj to pomeni za forex in zlato

- **EURUSD**: Na tečaj vpliva razlika med pričakovanji za Fed in za ECB. Ko verjetnost dviga v ZDA zraste, ECB pa ostaja pri miru, se pričakovana razlika v obrestih poveča v korist dolarja → EURUSD navadno pod pritiskom. Gledaj obe strani: verjetnosti za Fed in za ECB.
- **USDJPY**: Zelo občutljiv na ameriške kratkoročne donosnosti. Višja verjetnost dviga Fed → višje kratke donosnosti → navadno višji USDJPY, razen če hkrati raste pričakovanje dviga BoJ.
- **GBPUSD**: Enako kot EURUSD, le da primerjaš Fed z BoE.
- **Zlato (XAUUSD)**: Zlato ne daje obresti. Višja pričakovana obrestna mera pomeni, da se držanje zlata »bolj splača« zamenjati za obveznice → navadno pritisk na zlato. Ker se zlato meri v dolarjih, mu močnejši dolar dodatno škodi. A to ni železno pravilo: ob geopolitičnem strahu ali visoki inflaciji ima zlato lahko svoje razloge za rast (lekciji 52 in 53).
- **Praktično**: Ko je verjetnost že 85–90 %, je potencial za presenečenje v smeri »jastrebov« majhen. Večje tveganje je v drugi smeri: šibek podatek ali golobji govor lahko verjetnost hitro zniža in dolar oslabi.

### Najpogostejše napake začetnikov

1. **»Fed je dvignil, torej bo dolar zrasel.«** Če je bil dvig 90-odstotno pričakovan, je že v ceni. Šteje razlika med pričakovanjem in izidom.
2. **Branje FedWatch kot napovedi.** To je slika stav v tem trenutku, ne garancija. Po enem podatku se lahko obrne za 20 odstotnih točk.
3. **Gledanje samo naslednjega sestanka.** Trg gleda vso pot. Dvig je lahko pričakovan, a če se znižajo pričakovanja za naslednje leto, se dolar lahko okrepi manj ali celo oslabi.
4. **Gledanje samo ene centralne banke.** Valutni par ima dve strani. Pri EURUSD moraš vedeti, kaj se vračunava za ECB.
5. **Pozabljanje, da se pričakovanja premikajo med objavami.** Govori članov Fed (kot Williams in Jefferson v oktobru) lahko premaknejo verjetnosti brez enega samega podatka.

### Domača naloga

Pet minut:

1. Odpri CME FedWatch (cmegroup.com → FedWatch Tool) in zapiši: verjetnost za »hold«, »+25 bp« in »+50 bp« za decembrski sestanek Fed.
2. V ekonomskem koledarju poišči datum decembrskega sestanka Fed in dve objavi pred njim, ki bi lahko premaknili verjetnost (npr. PCE, naslednji NFP).
3. Po vsaki od teh objav ponovno poglej FedWatch in si zapiši, za koliko odstotnih točk se je verjetnost premaknila in v katero smer se je obrnil EURUSD.

### Kviz

1. Cena terminske pogodbe na obrestno mero Fed pade z 96,10 na 95,90. Kaj to pomeni?
   - a) Trg pričakuje nižje obresti
   - b) Trg pričakuje višje obresti
   - c) Fed je že dvignil obresti
2. Obrestna mera je 3,90 %, edina druga možnost je dvig na 4,15 %. Pogodba kaže pričakovano mero 3,95 %. Kolikšna je približna verjetnost dviga?
   - a) 20 %
   - b) 50 %
   - c) 80 %
3. FedWatch kaže 95-odstotno verjetnost dviga. Fed dvigne obresti za 0,25 odstotne točke in ne doda nobenega novega namiga. Kaj je najbolj verjetno?
   - a) Dolar močno zraste
   - b) Dolar močno pade
   - c) Majhen premik, ker je bil dvig že vračunan v ceno
4. Po močnem podatku NFP verjetnost dviga Fed zraste, pričakovanja za ECB pa se ne spremenijo. Kaj se z EURUSD navadno zgodi?
   - a) Pod pritiskom (pada)
   - b) Raste
   - c) Ostane nespremenjen, ker ECB ni ukrepala
5. Kaj od naštetega najbolje opiše CME FedWatch?
   - a) Uradna napoved Federal Reserva
   - b) Verjetnosti, izračunane iz cen terminskih pogodb, na katere stavi trg
   - c) Anketa ekonomistov

### Ključni izrazi

- **Terminska pogodba (futures)** – dogovor danes o ceni nečesa, kar se zgodi v prihodnosti.
- **Fed Funds Futures** – terminske pogodbe, katerih cena (100 minus mera) pokaže, kakšno obrestno mero Fed trg pričakuje v določenem mesecu.
- **CME FedWatch** – brezplačno orodje, ki iz teh pogodb izračuna verjetnosti odločitev na vsakem sestanku Fed.
- **Bazična točka (bp)** – stotinka odstotka; 25 bp = 0,25 odstotne točke.
- **Vračunano v ceno (priced in)** – pričakovani dogodek je že upoštevan v cenah, zato ob njegovi uresničitvi trg malo reagira.
- **Pričakovana pot obrestnih mer** – »vozni red« prihodnjih obrestnih mer, kot ga kažejo cene na trgu.

### Rešitve

1. **b)** Cena = 100 − obrestna mera. Nižja cena pomeni višjo pričakovano mero (95,90 → 4,10 %).
2. **a)** (3,95 − 3,90) / (4,15 − 3,90) = 0,05 / 0,25 = 0,20 → 20 %.
3. **c)** Pri 95-odstotni verjetnosti je dvig že v ceni. Presenečenja ni, zato navadno ni velikega premika. Večji premik bi povzročil nov namig za naprej.
4. **a)** Višja pričakovana obrestna razlika v korist dolarja → kapital teži k dolarju → EURUSD navadno pada.
5. **b)** FedWatch je slika tržnih stav, ne napoved Fed in ne anketa.

### Viri

- [Federal Reserve – izjava FOMC, 28. 10. 2026](https://federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm)
- [WealthManagement.com – Fed Holds Rates, Says More Data Will Help Next Decision](https://www.wealthmanagement.com/fixed-income/fed-holds-rates-says-more-data-will-help-next-decision)
- [Al Jazeera – Fed's first interest rate hike in 3 years (16. 9. 2026)](https://www.aljazeera.com/news/2026/9/16/what-to-know-about-us-federal-reserves-first-interest-rate-hike-in-3-years)
- [Free Press Journal – Fed raises rates by 25 bps to 3.75–4%](https://www.freepressjournal.in/business/us-federal-reserve-raises-interest-rates-by-25-bps-to-375-4-signals-another-hike-this-year)
- [ABC11/AP – US employers added 165,000 jobs in October](https://abc11.com/story/us-employers-added-surprising-165000-jobs-october-unemployment-rate-dipped-41/20020018/)
- [24/7 Wall St. – Odds of a December Rate Hike Jump to 77%](https://247wallst.com/investing/2026/11/07/odds-of-a-december-rate-hike-jump-to-77-after-a-blowout-jobs-report/)
- [Marketplace – October CPI shows broad inflation](https://www.marketplace.org/story/2026/11/10/broad-inflation-persists-across-the-economy-october-cpi-shows)
- [Investing.com – Fed rate hike odds in December at 88% after hot CPI (CME FedWatch)](https://ca.investing.com/news/economy-news/fed-rate-hike-odds-in-december-at-88-after-hot-cpi-cme-fedwatch-4948680)
- [CME FedWatch Tool](https://www.cmegroup.com/markets/interest-rates/cme-fedwatch-tool.html)

*Izobraževalna vsebina, ne finančni nasvet.*
