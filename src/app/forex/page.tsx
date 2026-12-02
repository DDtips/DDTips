import { Suspense } from "react";
import Link from "next/link";
import RatesCard from "./components/RatesCard";
import IndicatorsCard from "./components/IndicatorsCard";
import RiskCard from "./components/RiskCard";
import DxyCard from "./components/DxyCard";
import TradeBiasCard from "./components/TradeBiasCard";
import FundamentalSimulator from "./components/FundamentalSimulator";
import ForwardGuidanceCard from "./components/ForwardGuidanceCard";
import MacroBarometerCard from "./components/MacroBarometerCard";
import CarryTradeCard from "./components/CarryTradeCard";
import CurrencyStrengthCard from "./components/CurrencyStrengthCard";
import ForexSubHeader from "./components/ForexSubHeader";
import YieldCurveCard from "./components/YieldCurveCard";
import RealRatesCard from "./components/RealRatesCard";
import BondSpreadCard from "./components/BondSpreadCard";
import ForexAiCard from "./components/ForexAiCard";
import TradeIdejeCard from "./components/TradeIdejeCard";
import { RezultatiCard, StrazaCard } from "./components/RezultatiStrazaCard";
import MnenjaAgentovCard from "./components/MnenjaAgentovCard";
import ZgodovinaBiasaCard from "./components/ZgodovinaBiasaCard";
import StatusVrstica from "./components/StatusVrstica";
import DanesZateCard from "./components/DanesZateCard";
import PoDomaceCard from "./components/PoDomaceCard";
import PregledTrgaCard from "./components/PregledTrgaCard";
import ForexZavihki from "./components/ForexZavihki";
import KoledarTedenCard from "./components/KoledarTedenCard";
import BiasMrezaCard from "./components/BiasMrezaCard";
import KljucneStevilkeCard from "./components/KljucneStevilkeCard";
import NoviceCard from "./components/NoviceCard";
import SencniPreizkusCard from "./components/SencniPreizkusCard";
import StrazaSpremljaCard from "./components/StrazaSpremljaCard";
import TedenskoCard from "./components/TedenskoCard";
import MentorPrimerjavaCard from "./components/MentorPrimerjavaCard";
import AnalizaPorociloCard from "./components/AnalizaPorociloCard";
import { FOREXAI } from "@/lib/forex/forexai";
import { fetchRates, fetchIndicators, fetchRisk, fetchYields, fetchMacroQuotes } from "@/lib/forex/data-fetchers";

export const revalidate = 3600;

// ── Podatki (napredno) ─────────────────────────────────────────────────────
async function TradeBiasSection() {
  const [indicators, ratesData, riskData] = await Promise.all([fetchIndicators(), fetchRates(), fetchRisk()]);
  return <TradeBiasCard indicatorsData={indicators} ratesData={ratesData} riskData={riskData} />;
}
async function DxySection() { const risk = await fetchRisk(); return <DxyCard dxyData={risk.dxy} />; }
async function RiskSection() { const risk = await fetchRisk(); return <RiskCard risk={risk} />; }
async function RatesSection() { const { rates, differentials } = await fetchRates(); return <RatesCard rates={rates} differentials={differentials} />; }
async function IndicatorsSection() { const indicators = await fetchIndicators(); return <IndicatorsCard indicators={indicators} />; }
async function CarryTradeSection() {
  const [ratesData, riskData] = await Promise.all([fetchRates(), fetchRisk()]);
  return <CarryTradeCard ratesData={ratesData} riskData={riskData} />;
}
async function CurrencyStrengthSection() {
  const [ratesData, indicators, riskData] = await Promise.all([fetchRates(), fetchIndicators(), fetchRisk()]);
  return <CurrencyStrengthCard ratesData={ratesData} indicatorsData={indicators} riskData={riskData} />;
}
async function YieldCurveSection() { const yields = await fetchYields(); return <YieldCurveCard yields={yields} />; }
async function RealRatesSection() {
  const [ratesData, indicators] = await Promise.all([fetchRates(), fetchIndicators()]);
  return <RealRatesCard ratesData={ratesData} indicatorsData={indicators} />;
}
async function BondSpreadSection() { const yields = await fetchYields(); return <BondSpreadCard yields={yields} />; }
async function MacroBarometerSection() {
  const [yields, quotes] = await Promise.all([fetchYields(), fetchMacroQuotes()]);
  return <MacroBarometerCard yields={yields} quotes={quotes} />;
}

function LoadingSkeleton() {
  return <div className="fx-skeleton min-h-[240px] w-full" />;
}

function Naslov({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <span className="mt-1 w-1 h-5 rounded-full bg-gradient-to-b from-[#E8B05C] to-[#E8B05C]/20 shrink-0" />
      <div className="min-w-0">
        <h2 className="text-[17px] font-semibold tracking-[0.005em] text-[#F2F3F5]">{title}</h2>
        {sub && <p className="text-[12px] text-[#7A828E] mt-0.5 leading-snug">{sub}</p>}
      </div>
    </div>
  );
}

const PARI = [
  { slug: "eur-usd", label: "EUR/USD" }, { slug: "gbp-usd", label: "GBP/USD" }, { slug: "usd-jpy", label: "USD/JPY" },
  { slug: "aud-usd", label: "AUD/USD" }, { slug: "usd-cad", label: "USD/CAD" }, { slug: "usd-chf", label: "USD/CHF" }, { slug: "xau-usd", label: "XAU/USD" },
];

export default async function ForexPage({ searchParams }: { searchParams: { zavihek?: string } }) {
  const z = searchParams?.zavihek;
  const zavihek = z === "novice" || z === "analiza" || z === "podatki" ? z : "pregled";
  const usd = FOREXAI.bias.valute.find((v) => v.Valuta === "USD");
  const rezim = FOREXAI.mnenja?.agenti.find((a) => a.kratica === "SA")?.razdelek.replace(/^\d+\.\s*Trenutni režim:\s*/i, "");
  const riskData = await fetchRisk();
  const dan = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Ljubljana", weekday: "short" }).format(new Date());
  const vikend = dan === "Sat" || dan === "Sun";
  const ted = FOREXAI.tedensko;

  return (
    <div className="min-h-screen fx-bg pt-14 text-[#E8EAEC]">
      <Suspense><ForexZavihki /></Suspense>
      {(zavihek === "pregled" || zavihek === "podatki") && <ForexSubHeader risk={riskData} />}

      <main className="max-w-[1500px] mx-auto px-3 md:px-6 pb-24 pt-5 flex flex-col gap-8 fx-fade-up">

        {zavihek === "pregled" && (
          <>
            <StatusVrstica usd={usd?.["Srednjeročni"]} razvrstitev={FOREXAI.bias.razvrstitev} rezim={rezim} dogodki={FOREXAI.koledar} />
            {vikend && ted && <TedenskoCard obet={ted.obet} pregled={ted.pregled} zacetek={dan === "Sat" ? "pregled" : "obet"} />}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
              <div className="xl:col-span-2">
                <KoledarTedenCard dogodki={FOREXAI.koledar} izvozeno={FOREXAI.izvozeno} />
              </div>
              <div className="flex flex-col gap-5">
                <BiasMrezaCard />
                <KljucneStevilkeCard />
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
              <PoDomaceCard />
              <div className="flex flex-col gap-5">
                <DanesZateCard />
                <MentorPrimerjavaCard kompaktno />
              </div>
            </div>

            <section>
              <Naslov title="Trade ideje" sub="Cona narisana vnaprej · vstop samo v oknu 09–11 ali 14–16 in samo s potrditvijo (📘 lekcija 58) · ⏸️ = zdaj ne" />
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
                <div className="xl:col-span-2"><TradeIdejeCard /></div>
                <NoviceCard najvec={10} kompaktno />
              </div>
            </section>

            <section>
              <Naslov title="Stražar" sub="Levo: ravni, ki jih spremlja · desno: kaj je zaznal (cona, cilj, razveljavitev, objava)" />
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
                <StrazaSpremljaCard />
                <StrazaCard najvec={8} />
              </div>
            </section>
          </>
        )}

        {zavihek === "novice" && <NoviceCard />}

        {zavihek === "analiza" && (
          <>
            <section>
              <Naslov title="Trade ideje" sub="Cona narisana vnaprej · vstop samo v oknu 09–11 ali 14–16 in samo s potrditvijo (📘 lekcija 58) · ⏸️ = zdaj ne" />
              <TradeIdejeCard />
            </section>

            <section>
              <Naslov title="Analiza ekipe z grafi" sub="Celotno današnje poročilo: zgodba, grafi s conami in cilji, scenariji. Graf odpreš na celem zaslonu z gumbom zgoraj desno." />
              <AnalizaPorociloCard mape={FOREXAI.porocila} />
            </section>

            <section>
              <Naslov title="Pregled trga" sub="Kaj se dogaja na trgu – zgodba dneva, ki jo napiše ekipa (drugo mnenje poleg mentorja). Česar ne razumeš, vprašaj Mentorja." />
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
                <div className="xl:col-span-2"><PregledTrgaCard /></div>
                <div className="flex flex-col gap-5">
                  <PoDomaceCard />
                  <Link href="/forex/analize" className="group fx-panel p-4 flex items-center gap-3.5 hover:!border-[#E8B05C]/50 bg-gradient-to-br from-[#E8B05C]/[0.08] to-transparent">
                    <span className="grid place-items-center w-10 h-10 rounded-xl bg-[#E8B05C]/15 text-[#E8B05C] text-[18px] shrink-0">▤</span>
                    <span className="min-w-0">
                      <span className="block text-[13.5px] font-semibold text-[#F5D29B]">Celotna poročila ekipe <span className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
                      <span className="block text-[11.5px] text-[#7A828E] mt-0.5">FX Analyses in FX News &amp; Fundamentals z grafi, za vsak dan.</span>
                    </span>
                  </Link>
                </div>
              </div>
            </section>

            <MentorPrimerjavaCard />

            <section>
              <Naslov title="Tedensko" sub="Obet za teden (nedelja 19:00) in pregled preteklega tedna (sobota 08:00)" />
              <TedenskoCard obet={ted?.obet} pregled={ted?.pregled} />
            </section>

            <section>
              <Naslov title="Tvoj senčni preizkus" sub="Preverjamo vstop »možnost A« brez pravega denarja – odločitev po 20 primerih" />
              <SencniPreizkusCard />
            </section>

            <section>
              <Naslov title="Mnenja agentov" sub="Kaj misli vsak od 5 agentov in kako se je pogled spreminjal" />
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
                <div className="xl:col-span-2">
                  {FOREXAI.mnenja ? <MnenjaAgentovCard datum={FOREXAI.mnenja.datum} agenti={FOREXAI.mnenja.agenti} ocene={FOREXAI.mnenja.ocene_neodvisnega} /> : null}
                </div>
                <ZgodovinaBiasaCard />
              </div>
            </section>

            <section>
              <Naslov title="Bias in ideje (podrobno)" />
              <ForexAiCard />
            </section>

            <section>
              <Naslov title="Kako dobro ekipa napoveduje" sub="Vse napovedi se zapišejo in kasneje ocenijo – tako vidiš, ali jim lahko zaupaš" />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
                <RezultatiCard />
                <StrazaCard />
              </div>
            </section>
          </>
        )}

        {zavihek === "podatki" && (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[12px] text-[#7A828E] mr-2">Napredni podatki za poglobljeno analizo. Za vsakodnevno delo zadošča Pregled.</span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-[#5C6470] ml-auto mr-1">Pari</span>
              {PARI.map((p) => (
                <Link key={p.slug} href={`/forex/pairs/${p.slug}`} className="px-3.5 py-1.5 font-mono fx-chip text-[12px] text-[#C6CAD1]">{p.label}</Link>
              ))}
            </div>

            <section>
              <Naslov title="Algoritemski bias" sub="Realne obresti · CB guidance · zaposlovanje · razpoloženje – razvrščeno po moči signala" />
              <Suspense fallback={<LoadingSkeleton />}><TradeBiasSection /></Suspense>
            </section>

            <section>
              <Naslov title="Simulator »kaj če«" sub="Preizkusi, kako bi makro odločitve vplivale na EUR/USD in zlato" />
              <FundamentalSimulator />
            </section>

            <section>
              <Naslov title="Krivulja donosnosti in realne obresti" sub="Obrnjena krivulja = opozorilo za recesijo · realne obresti privlačijo kapital" />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <Suspense fallback={<LoadingSkeleton />}><YieldCurveSection /></Suspense>
                <Suspense fallback={<LoadingSkeleton />}><RealRatesSection /></Suspense>
                <Suspense fallback={<LoadingSkeleton />}><BondSpreadSection /></Suspense>
              </div>
            </section>

            <section>
              <Naslov title="Moč valut, forward guidance in DXY" />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <Suspense fallback={<LoadingSkeleton />}><CurrencyStrengthSection /></Suspense>
                <ForwardGuidanceCard />
                <Suspense fallback={<LoadingSkeleton />}><DxySection /></Suspense>
              </div>
            </section>

            <section>
              <Naslov title="Obrestne mere in carry" />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <Suspense fallback={<LoadingSkeleton />}><RatesSection /></Suspense>
                <Suspense fallback={<LoadingSkeleton />}><CarryTradeSection /></Suspense>
              </div>
            </section>

            <section>
              <Naslov title="Makro barometer" sub="Surovine · ključni kazalniki · tvegani instrumenti" />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <Suspense fallback={<LoadingSkeleton />}><MacroBarometerSection /></Suspense>
                <Suspense fallback={<LoadingSkeleton />}><IndicatorsSection /></Suspense>
                <Suspense fallback={<LoadingSkeleton />}><RiskSection /></Suspense>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="max-w-[1500px] mx-auto px-3 md:px-6 pb-8">
        <div className="border-t border-white/[0.06] pt-5 flex flex-col sm:flex-row gap-2 justify-between text-[10px] tracking-[0.18em] text-[#5C6470] font-semibold uppercase">
          <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#E8B05C]" />DDTips — Forex</span>
          <span>Izobraževalna vsebina, ne finančni nasvet</span>
        </div>
      </footer>
    </div>
  );
}
