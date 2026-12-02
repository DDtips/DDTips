import { Suspense } from "react";
import ForexZavihki from "../components/ForexZavihki";

export const metadata = { title: "Viri za spremljanje trga – DDTips" };

type Vir = { ime: string; url: string; zakaj: string; kdaj: string; ocena?: string };

const SKUPINE: { naslov: string; opis: string; viri: Vir[] }[] = [
  {
    naslov: "1. Vsak dan (to je dovolj)",
    opis: "Ta stran že zbere koledar, novice (FinancialJuice, InvestingLive, FXStreet, Fed, ECB, BoE), bias in analize. Poleg nje potrebuješ samo še dve stvari.",
    viri: [
      { ime: "CME FedWatch", url: "https://www.cmegroup.com/markets/interest-rates/cme-fedwatch-tool.html", zakaj: "Pokaže, koliko znižanj ali dvigov Feda trg pričakuje. To je najpomembnejše za dolar in zlato (📘 lekcija 18, 56).", kdaj: "zjutraj in po vsaki veliki ameriški objavi", ocena: "nujno" },
      { ime: "TradingView", url: "https://www.tradingview.com/", zakaj: "Grafi za risanje con in potrditev vstopa na 15M/5M.", kdaj: "v oknih London in New York", ocena: "nujno" },
    ],
  },
  {
    naslov: "2. Ko hočeš izvedeti več o novici",
    opis: "Novice že vidiš na zavihku Novice. Te strani odpreš, ko želiš razlago ali preverjen vir.",
    viri: [
      { ime: "InvestingLive (prej ForexLive)", url: "https://investinglive.com/", zakaj: "Kratki komentarji, zakaj se je trg premaknil. Odlično za učenje povezav.", kdaj: "po veliki objavi ali nenadnem premiku", ocena: "priporočam" },
      { ime: "FinancialJuice", url: "https://www.financialjuice.com/", zakaj: "Najhitrejši naslovi (govori bankirjev, objave). Naslove že imaš na strani; na njihovi strani je še več funkcij.", kdaj: "v trgovalnih oknih, če hočeš novice v živo", ocena: "po potrebi" },
      { ime: "Reuters Markets", url: "https://www.reuters.com/markets/", zakaj: "Preverjene novice o centralnih bankah, gospodarstvu in geopolitiki. Nekateri članki lahko zahtevajo registracijo.", kdaj: "ko je novica velika in hočeš zanesljiv vir", ocena: "priporočam" },
    ],
  },
  {
    naslov: "3. Enkrat na teden (nedeljska priprava)",
    opis: "Ekipa ti v nedeljo ob 19:00 pripravi pregled tedna. Za lastno preverjanje so dobre te strani.",
    viri: [
      { ime: "Forex Factory – koledar", url: "https://www.forexfactory.com/calendar", zakaj: "Rezervni koledar. Pri vsaki objavi vidiš zgodovino preteklih presenečenj (koristno za učenje).", kdaj: "nedelja zvečer, za pregled tedna", ocena: "rezerva" },
      { ime: "CFTC – Commitments of Traders", url: "https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm", zakaj: "Pozicije velikih špekulantov. Ekipa jih že bere; sam jih pogledaš, ko te zanima, ali je kakšna stava »prepolna«.", kdaj: "petek zvečer / vikend", ocena: "po potrebi" },
    ],
  },
  {
    naslov: "4. Za učenje in globlje podatke",
    opis: "Ko se učiš lekcije in hočeš sam videti graf podatka.",
    viri: [
      { ime: "Trading Economics", url: "https://tradingeconomics.com/", zakaj: "Hitri grafi inflacije, BDP, brezposelnosti, obresti za vse države. Dobro za primerjavo držav (brezplačno z omejitvami).", kdaj: "ob lekcijah, ko hočeš videti podatek", ocena: "priporočam" },
      { ime: "FRED", url: "https://fred.stlouisfed.org/", zakaj: "Dolge zgodovinske serije (donosi, realne obresti, inflacija). Ekipa iz njega že jemlje podatke.", kdaj: "redko, za globlje raziskovanje", ocena: "po potrebi" },
      { ime: "Fed · ECB · BoE – uradne strani", url: "https://www.federalreserve.gov/monetarypolicy.htm", zakaj: "Izjave na dan odločitve o obrestih. Naslove imaš v novicah; celotno izjavo prebereš tu (ECB: ecb.europa.eu, BoE: bankofengland.co.uk).", kdaj: "na dan seje centralne banke", ocena: "po potrebi" },
    ],
  },
  {
    naslov: "5. Zaenkrat ne potrebuješ",
    opis: "Dobre strani, a bi ti zdaj dodale samo hrup.",
    viri: [
      { ime: "Koyfin", url: "https://www.koyfin.com/", zakaj: "Zmogljiv (podoben Bloombergu), a za tvoj način trgovanja preveč. Večina, kar potrebuješ, je že na tej strani.", kdaj: "morda kasneje pri swing trgovanju", ocena: "ne zdaj" },
      { ime: "Investing.com", url: "https://www.investing.com/", zakaj: "Vse na enem mestu, a podvaja koledar in novice, ki jih že imaš, z veliko oglasi.", kdaj: "–", ocena: "ne zdaj" },
    ],
  },
];

const BARVA: Record<string, string> = {
  "nujno": "text-[#3DD68C] border-[#3DD68C]/40", "priporočam": "text-[#8fb0ff] border-[#8fb0ff]/40",
  "po potrebi": "text-[#9AA3AE] border-white/20", "rezerva": "text-[#9AA3AE] border-white/20", "ne zdaj": "text-[#6B7380] border-white/10",
};

export default function ViriPage() {
  return (
    <div className="min-h-screen fx-bg pt-14 text-[#E8EAEC]">
      <Suspense><ForexZavihki /></Suspense>
      <div className="max-w-[1000px] mx-auto px-4 md:px-8 pb-16 pt-8 fx-fade-up">
        <h1 className="text-[26px] md:text-[30px] font-semibold tracking-tight bg-gradient-to-r from-white via-[#F2F3F5] to-[#F5D29B] bg-clip-text text-transparent">Katere strani spremljati</h1>
        <p className="text-[12px] text-[#6B7380] mt-1 mb-4">Manj je več. Uspešni trgovci ne berejo vsega – imajo kratko rutino in se je držijo.</p>

        <div className="rounded-xl border border-[#E8B05C]/30 bg-[#E8B05C]/[0.06] p-4 mb-6">
          <h2 className="text-[14px] font-bold text-[#E8B05C] mb-2">Tvoja dnevna rutina (10–15 minut)</h2>
          <ol className="text-[12.5px] text-[#E8EAEC] leading-relaxed list-decimal pl-5 space-y-1">
            <li><b>08:00–08:45</b> · Pregled: koledar (kaj je danes velikega in ob kateri uri), bias, ključne številke.</li>
            <li>Analize → <b>Pregled trga</b> ekipe: preberi zgodbo dneva. Česar ne razumeš, vprašaj <b>Mentorja</b>.</li>
            <li>FedWatch: se je pričakovanje za Fed od včeraj spremenilo?</li>
            <li>Na TradingView nariši cone za ideje v smeri biasa – pred 09:00.</li>
            <li><b>09–11 in 14–16</b> · čakaj potrditev v coni (📘 lekcija 58). ±15 min okoli velikih objav ne vstopaš.</li>
            <li>Zvečer: lekcija dneva (Učenje) in zapis, kaj se je zgodilo z idejami.</li>
          </ol>
        </div>

        <div className="flex flex-col gap-6">
          {SKUPINE.map((s) => (
            <section key={s.naslov}>
              <h2 className="text-[15px] font-bold">{s.naslov}</h2>
              <p className="text-[11.5px] text-[#6B7380] mb-2">{s.opis}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {s.viri.map((v) => (
                  <a key={v.ime} href={v.url} target="_blank" rel="noopener noreferrer" className="fx-panel p-4 hover:border-white/20 block">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[13px] font-bold text-white">{v.ime} ↗</span>
                      {v.ocena && <span className={`text-[10px] px-2 py-0.5 rounded-full border whitespace-nowrap ${BARVA[v.ocena]}`}>{v.ocena}</span>}
                    </div>
                    <p className="text-[12px] text-[#C6CAD1] mt-1.5 leading-snug">{v.zakaj}</p>
                    <p className="text-[10.5px] text-[#6B7380] mt-1.5">Kdaj: {v.kdaj}</p>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
