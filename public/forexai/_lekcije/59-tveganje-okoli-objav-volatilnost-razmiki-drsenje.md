# Lekcija 59: Tveganje okoli objav – volatilnost, razmiki in drsenje (22. 12. 2026)

Danes se boš naučil, kaj se tehnično dogaja na trgu okoli velikih objav, zakaj se razmik razširi, kaj je drsenje in zakaj stop-loss ni vedno izvršen na ceni, ki si jo nastavil. Velikost pozicije in pravila tveganja določaš sam – ta lekcija razloži mehaniko, ki jo moraš poznati.

### Razlaga

**1. Volatilnost – kako močno se cena giblje**

**Volatilnost** je mera nihanja cene. Okoli velikih objav (CPI, NFP, seje centralnih bank) skoči, ker:
- trg čaka in se pred objavo »izprazni«;
- ob objavi vsi reagirajo hkrati;
- algoritmi v milisekundah preberejo številko.

Mera, ki ti pomaga: **ATR** (Average True Range) – povprečni razpon sveče. Če je povprečni 15M razpon EURUSD 6 pipov, v minuti po NFP pa 40, veš, da je trg v drugem režimu.

**2. Razmik (spread) – cena za vstop**

**Razmik** je razlika med ceno, po kateri lahko kupiš (ask), in ceno, po kateri lahko prodaš (bid). V mirnem trgu je pri EURUSD lahko 0,1–1 pip, pri zlatu 10–30 centov.

Tik pred in ob objavi se ponudniki likvidnosti umaknejo (ne želijo biti »povoženi«) → razmik se **razširi**, včasih za 5–20-krat. Tudi okoli polnoči po srednjeevropskem času (preklop dneva, »rollover«) so razmiki širši.

Posledica: tudi brez premika cene si ob vstopu takoj v izgubi za širok razmik; stop-loss lahko sproži že sam razmik.

**3. Drsenje (slippage) – ko ne dobiš cene, ki si jo hotel**

**Drsenje** pomeni, da je tvoje naročilo izvršeno po drugi ceni od zahtevane. Zgodi se, ker v hitrem trgu na tvoji ceni ni dovolj nasprotnih naročil.

- **Tržno naročilo** (market): vedno izvršeno, a lahko po slabši ceni.
- **Limit naročilo:** izvršeno samo po tvoji ceni ali boljši – a morda sploh ne.
- **Stop naročilo (tudi stop-loss):** ko je cena dosežena, postane tržno naročilo → v hitrem trgu je lahko izvršeno precej slabše.

**4. Vrzel (gap) – ko cena preskoči**

Ob vikendih ali ob šokih lahko trg odpre daleč od zadnje cene. Stop-loss, ki je bil »vmes«, se izvrši po prvi razpoložljivi ceni – lahko daleč čez. Primer: SNB 2015 (lekcija 46) – stopi so bili izvršeni stotine pipov stran.

**5. Kaj to pomeni praktično (brez izračuna velikosti pozicije)**

- **Pravilo ekipe:** ne odpiraj novih pozicij 15 minut pred in po veliki objavi (na strani ⛔).
- Preveri koledar **pred** vstopom: je v naslednji uri kaj HIGH?
- Odprte pozicije: razmisli, kaj se zgodi, če objava premakne ceno za dvojni ali trojni povprečni razpon – je to zate sprejemljivo?
- Stop-loss ne zagotavlja točne izgube ob objavi, vrzeli ali šoku.
- Pri FTMO ali podobnih pravilih imej v mislih, da lahko drsenje in razmik vplivata na dnevno mejo izgube (pravila in izračune vodiš sam).
- Zlato in GBPJPY imata ob novicah še posebej velike razpone.

**6. Zakaj nekateri namerno trgujejo novice – in zakaj to ni za začetnike**

Profesionalci z zelo hitro izvedbo in nizkimi stroški včasih trgujejo prvo reakcijo. Za maloprodajnega trgovca sta razmik in drsenje prevelika, smer prvega sunka pa pogosto zavajajoča (lekcija 55). Bolj smiselno je počakati, da se trg umiri, in trgovati **posledico** novice v smeri biasa.

### Primeri iz resničnosti

- **15. 1. 2015 (SNB):** EURCHF je v minutah padel za okoli 30 %; številni stop-lossi so bili izvršeni daleč od nastavljene cene; nekateri brokerji (npr. FXCM je potreboval reševalni kredit, Alpari UK je šel v stečaj) so utrpeli velike izgube zaradi negativnih stanj strank.
- **7. 10. 2016 – »flash crash« funta:** GBPUSD je v azijski seji v nekaj minutah padel za okoli 6 % (pod 1,20) in se delno vrnil – v času nizke likvidnosti.
- **Vsak NFP petek:** razmiki pri EURUSD se ob 14:30 pri mnogih brokerjih za kratek čas razširijo večkrat.

### Kaj to pomeni za forex in zlato

- Na naši strani vedno poglej statusno vrstico: naslednji HIGH dogodek in odštevanje.
- Pri idejah v NY oknu (14–16) je 14:30 najpogostejši čas ameriških objav – vstopi raje po 14:45, ko se trg umiri, in le s potrditvijo (lekcija 58).
- Pri zlatu so razponi ob ameriških podatkih največji.

### Najpogostejše napake začetnikov

- Vstop tik pred objavo, ker »bo zagotovo šlo gor«.
- Prepričanje, da stop-loss vedno zapre na točni ceni.
- Pozabljanje na razširjen razmik ob polnoči in ob novicah.
- Trgovanje v času nizke likvidnosti (praznični dnevi, konec decembra).

### Domača naloga

Na naslednji NFP petek opazuj razmik pri svojem brokerju za EURUSD in XAUUSD ob 14:25, 14:30 in 14:45. Zapiši vrednosti. Koliko krat se je razmik razširil?

### Kviz

1. Kaj je razmik? a) dnevni razpon b) razlika med nakupno in prodajno ceno c) provizija za čez noč
2. Zakaj se razmik razširi ob objavah? a) ponudniki likvidnosti se umaknejo b) ne razširi se c) ker broker tako hoče
3. Kaj je drsenje? a) počasen trg b) izvršitev po drugi ceni od zahtevane c) razmik
4. Ali stop-loss vedno zapre točno na nastavljeni ceni? a) samo pri zlatu b) ne, ob vrzeli ali hitrem trgu je lahko slabše c) da, vedno
5. Kaj pravi pravilo ekipe glede velikih objav? a) trguj samo ob objavah b) ni novih vstopov 15 minut pred in po c) vstopi tik pred objavo

### Ključni izrazi

- **Volatilnost** – mera nihanja cene.
- **ATR** – povprečni razpon sveč.
- **Razmik (spread)** – razlika bid/ask.
- **Drsenje (slippage)** – izvršitev po slabši ceni.
- **Vrzel (gap)** – preskok cene brez vmesnega trgovanja.
- **Likvidnost** – koliko je naročil na voljo za trgovanje.

### Rešitve

1. **b**
2. **a**
3. **b**
4. **b**
5. **b**

### Viri

- [BIS – Markets Committee report on the October 2016 sterling flash episode](https://www.bis.org/publ/mktc09.htm)
- [Swiss National Bank – communications](https://www.snb.ch/en/)
- [Investopedia – Slippage](https://www.investopedia.com/terms/s/slippage.asp)
