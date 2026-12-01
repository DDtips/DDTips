import { Suspense } from "react";
import RatesCard from "./components/RatesCard";
import IndicatorsCard from "./components/IndicatorsCard";
import RiskCard from "./components/RiskCard";
import DxyCard from "./components/DxyCard";
import TradeBiasCard from "./components/TradeBiasCard";
import CalendarCard, { type EconomicEvent } from "./components/CalendarCard";
import FundamentalSimulator from "./components/FundamentalSimulator";
import ForwardGuidanceCard from "./components/ForwardGuidanceCard";
import MacroBarometerCard from "./components/MacroBarometerCard";
import CarryTradeCard from "./components/CarryTradeCard";
import CurrencyStrengthCard from "./components/CurrencyStrengthCard";
import ForexSubHeader from "./components/ForexSubHeader";
import ForexSidebarNav from "./components/ForexSidebarNav";
import YieldCurveCard from "./components/YieldCurveCard";
import RealRatesCard from "./components/RealRatesCard";
import BondSpreadCard from "./components/BondSpreadCard";
import ForexAiCard from "./components/ForexAiCard";
import TradeIdejeCard from "./components/TradeIdejeCard";
import DnevniKoledarCard from "./components/DnevniKoledarCard";
import { RezultatiCard, StrazaCard } from "./components/RezultatiStrazaCard";
import { FOREXAI } from "@/lib/forex/forexai";
import Link from "next/link";
import MnenjaAgentovCard from "./components/MnenjaAgentovCard";
import ZgodovinaBiasaCard from "./components/ZgodovinaBiasaCard";
import StatusVrstica from "./components/StatusVrstica";
import DanesZateCard from "./components/DanesZateCard";
import PoDomaceCard from "./components/PoDomaceCard";
import PregledTrgaCard from "./components/PregledTrgaCard";

import { fetchRates, fetchIndicators, fetchRisk, fetchYields, fetchMacroQuotes } from "@/lib/forex/data-fetchers";

export const revalidate = 3600;

async function getCalendarEvents(): Promise<EconomicEvent[]> {
  // Koledar iz ForexAI izvoza (Forex Factory/stražar, slovenski čas). Prej: ročno vpisani julijski dogodki.
  return FOREXAI.koledar.map((e) => ({
    title: e.title, country: e.country, date: e.date, time: e.time, impact: e.impact,
    estimate: e.actual ? `${e.actual} (dej.)` : e.estimate, previous: e.previous,
  }));
}

// valute aktivnih idej (brez ⏸️) – koledar označi objave, ki nanje vplivajo
function valuteAktivnihIdej(): string[] {
  const out = new Set<string>();
  for (const i of FOREXAI.priloznosti?.ideje ?? []) {
    if ((i.Status ?? "").includes("⏸")) continue;
    const par = (i.Par ?? "").replace(/[^A-Z]/g, "");
    [par.slice(0, 3), par.slice(3, 6)].forEach((v) => v && v !== "XAU" && out.add(v));
  }
  return Array.from(out);
}

// ── Async section wrappers ─────────────────────────────────────────────────
async function TradeBiasSection() {
  const [indicators, ratesData, riskData] = await Promise.all([fetchIndicators(), fetchRates(), fetchRisk()]);
  return <TradeBiasCard indicatorsData={indicators} ratesData={ratesData} riskData={riskData} />;
}
async function CalendarSection() {
  const events = await getCalendarEvents();
  return <CalendarCard events={events} />;
}
async function DxySection() {
  const risk = await fetchRisk();
  return <DxyCard dxyData={risk.dxy} />;
}
async function RiskSection() {
  const risk = await fetchRisk();
  return <RiskCard risk={risk} />;
}
async function RatesSection() {
  const { rates, differentials } = await fetchRates();
  return <RatesCard rates={rates} differentials={differentials} />;
}
async function IndicatorsSection() {
  const indicators = await fetchIndicators();
  return <IndicatorsCard indicators={indicators} />;
}
async function CarryTradeSection() {
  const [ratesData, riskData] = await Promise.all([fetchRates(), fetchRisk()]);
  return <CarryTradeCard ratesData={ratesData} riskData={riskData} />;
}
async function CurrencyStrengthSection() {
  const [ratesData, indicators, riskData] = await Promise.all([fetchRates(), fetchIndicators(), fetchRisk()]);
  return <CurrencyStrengthCard ratesData={ratesData} indicatorsData={indicators} riskData={riskData} />;
}
async function YieldCurveSection() {
  const yields = await fetchYields();
  return <YieldCurveCard yields={yields} />;
}
async function RealRatesSection() {
  const [ratesData, indicators] = await Promise.all([fetchRates(), fetchIndicators()]);
  return <RealRatesCard ratesData={ratesData} indicatorsData={indicators} />;
}
async function BondSpreadSection() {
  const yields = await fetchYields();
  return <BondSpreadCard yields={yields} />;
}
async function MacroBarometerSection() {
  const [yields, quotes] = await Promise.all([fetchYields(), fetchMacroQuotes()]);
  return <MacroBarometerCard yields={yields} quotes={quotes} />;
}

function LoadingSkeleton() {
  return <div className="rounded-xl bg-[#14161A] border border-white/[0.08] animate-pulse min-h-[240px] w-full" />;
}

function SectionHeading({ n, title, sub }: { n: string; title: string; sub: string }) {
  return (
    <div className="mb-4">
      <h2 className="flex items-baseline gap-3 text-[13px] font-bold tracking-[0.18em] uppercase text-[#E8EAEC]">
        <span className="font-mono text-[11px] text-[#E8B05C]">{n}</span>
        {title}
      </h2>
      <p className="text-[11px] text-[#5C6470] tracking-[0.08em] mt-1">{sub}</p>
    </div>
  );
}

const ZAVIHKI = [
  { id: "danes", ime: "Danes", opis: "ideje · koledar · stražar" },
  { id: "analiza", ime: "Analiza", opis: "bias · mnenja agentov · rezultati" },
  { id: "podatki", ime: "Podatki", opis: "obresti · donosi · makro" },
] as const;

export default async function ForexPage({ searchParams }: { searchParams: { zavihek?: string } }) {
  const zavihek = ZAVIHKI.some((z) => z.id === searchParams?.zavihek) ? searchParams.zavihek! : "danes";
  const usd = FOREXAI.bias.valute.find((v) => v.Valuta === "USD");
  const rezim = FOREXAI.mnenja?.agenti.find((a) => a.kratica === "SA")?.razdelek.replace(/^\d+\.\s*Trenutni režim:\s*/i, "");
  const riskData = await fetchRisk();

  return (
    <div className="min-h-screen bg-[#0E0F11] pt-14 text-[#E8EAEC]">
      <ForexSubHeader risk={riskData} />

      <div className="flex max-w-[1600px] mx-auto">
        <ForexSidebarNav />

        <main className="flex-1 min-w-0 px-8 pb-24 pt-7 flex flex-col gap-9">

          <nav className="flex flex-wrap gap-2 -mb-3">
            {ZAVIHKI.map((z) => (
              <Link key={z.id} href={z.id === "danes" ? "/forex" : `/forex?zavihek=${z.id}`}
                className={`px-4 py-2 rounded-lg border text-[12px] font-bold tracking-[0.06em] ${zavihek === z.id ? "border-[#E8B05C]/60 bg-[#E8B05C]/10 text-[#E8B05C]" : "border-white/[0.08] bg-[#14161A] text-[#C6CAD1] hover:border-white/20"}`}>
                {z.ime}
                <span className="block text-[9px] font-normal text-[#5C6470]">{z.opis}</span>
              </Link>
            ))}
          </nav>

          {zavihek === "danes" && (
            <>
              <StatusVrstica usd={usd?.["Srednjeročni"]} razvrstitev={FOREXAI.bias.razvrstitev} rezim={rezim} dogodki={FOREXAI.koledar} />
              <PoDomaceCard />
              <DanesZateCard />
              <PregledTrgaCard />
          {/* TRADE IDEJE – najprej */}
          <section id="ideje">
            <SectionHeading
              n="★"
              title="Danes: trade ideje in koledar"
              sub="Kaj iskati na grafu · cona, cilji, kdaj ideja pade · objave dneva, ki lahko premaknejo trg"
            />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
              <div className="xl:col-span-2">
                <TradeIdejeCard />
              </div>
              <DnevniKoledarCard dogodki={FOREXAI.koledar} valuteIdej={valuteAktivnihIdej()} izvozeno={FOREXAI.izvozeno} />
            </div>
          </section>

          <section id="straza">
            <SectionHeading n="!" title="Zadnja opozorila stražarja" sub="Cona, cilji, razveljavitve, objave – celoten seznam v zavihku Analiza" />
            <StrazaCard najvec={6} />
          </section>
            </>
          )}

          {zavihek === "analiza" && (
            <>
              <PoDomaceCard />
          <section id="mnenja">
            <SectionHeading n="AI" title="Mnenja agentov in zgodovina biasa" sub="Vsak agent posebej · ocena neodvisnega · kdaj in zakaj se je pogled spremenil" />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
              <div className="xl:col-span-2">
                {FOREXAI.mnenja ? <MnenjaAgentovCard datum={FOREXAI.mnenja.datum} agenti={FOREXAI.mnenja.agenti} ocene={FOREXAI.mnenja.ocene_neodvisnega} /> : null}
              </div>
              <ZgodovinaBiasaCard />
            </div>
          </section>
          {/* 00 — EKIPA FOREXAI */}
          <section id="agenti">
            <SectionHeading
              n="00"
              title="Analize ekipe ForexAI"
              sub="5 agentov · fundamentalni bias · ideje · merjena pričakovanja · poročila"
            />
            <ForexAiCard />
          </section>

          <section id="rezultati">
            <SectionHeading n="✓" title="Stražar in rezultati" sub="Kaj se je dogajalo pri idejah · koliko napovedi ekipe se uresniči" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
              <StrazaCard />
              <RezultatiCard />
            </div>
          </section>
            </>
          )}

          {zavihek === "podatki" && (
            <>
          {/* 01 — MASTER BIAS */}
          <section id="bias">
            <SectionHeading
              n="01"
              title="Master Algorithm Bias"
              sub="Realne obresti · CB guidance · zaposlovanje · risk sentiment — razvrščeno po moči signala"
            />
            <Suspense fallback={<LoadingSkeleton />}>
              <TradeBiasSection />
            </Suspense>
          </section>

          {/* 02 — SIMULATOR */}
          <section id="simulator">
            <SectionHeading
              n="02"
              title="Fundamentalni Simulator"
              sub="Kaj-če scenariji — preizkusi vpliv makro odločitev na EUR/USD in zlato"
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2">
                <FundamentalSimulator />
              </div>
              <div>
                <Suspense fallback={<LoadingSkeleton />}>
                  <CalendarSection />
                </Suspense>
              </div>
            </div>
          </section>

          {/* 03 — YIELD CURVE & REAL RATES */}
          <section id="yields">
            <SectionHeading
              n="03"
              title="Yield Curve & Realne Obrestne Mere"
              sub="Krivulja donosnosti (inverzija = recesijski signal) · realne obrestne mere privlačijo kapital"
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <Suspense fallback={<LoadingSkeleton />}>
                <YieldCurveSection />
              </Suspense>
              <Suspense fallback={<LoadingSkeleton />}>
                <RealRatesSection />
              </Suspense>
              <Suspense fallback={<LoadingSkeleton />}>
                <BondSpreadSection />
              </Suspense>
            </div>
          </section>

          {/* 04 — SENTIMENT */}
          <section id="sentiment">
            <SectionHeading
              n="04"
              title="Sentiment & Pozicije"
              sub="Relativna moč valut (Retail in COT sta skrita, dokler nimata pravih podatkov)"
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
              <Suspense fallback={<LoadingSkeleton />}>
                <CurrencyStrengthSection />
              </Suspense>
            </div>
          </section>

          {/* 05 — FORWARD GUIDANCE */}
          <section id="guidance">
            <SectionHeading
              n="05"
              title="Forward Guidance & DXY"
              sub="Pričakovana politika 7 centralnih bank · hawkish = valuta pridobiva"
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <ForwardGuidanceCard />
              <div className="lg:col-span-2">
                <Suspense fallback={<LoadingSkeleton />}>
                  <DxySection />
                </Suspense>
              </div>
            </div>
          </section>

          {/* 06 — OBRESTI */}
          <section id="obresti">
            <SectionHeading
              n="06"
              title="Obrestne Mere & Carry"
              sub="Politike centralnih bank · carry trade screener · obrestni diferenciali"
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <Suspense fallback={<LoadingSkeleton />}>
                <RatesSection />
              </Suspense>
              <Suspense fallback={<LoadingSkeleton />}>
                <CarryTradeSection />
              </Suspense>
            </div>
          </section>

          {/* 07 — MAKRO */}
          <section id="makro">
            <SectionHeading
              n="07"
              title="Makro Barometer & Podatki"
              sub="Surovine · krivulja donosnosti · ključni ekonomski indikatorji · risk instrumenti"
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <Suspense fallback={<LoadingSkeleton />}>
                <MacroBarometerSection />
              </Suspense>
              <Suspense fallback={<LoadingSkeleton />}>
                <IndicatorsSection />
              </Suspense>
              <Suspense fallback={<LoadingSkeleton />}>
                <RiskSection />
              </Suspense>
            </div>
          </section>

            </>
          )}
        </main>
      </div>

      <footer className="border-t border-white/[0.08] px-7 py-4 flex justify-between text-[9px] tracking-[0.22em] text-[#5C6470] font-semibold uppercase max-w-[1600px] mx-auto">
        <span>DDTips Analytics — Forex Terminal</span>
        <span>Viri: FRED · Yahoo Finance · COT</span>
      </footer>
    </div>
  );
}
