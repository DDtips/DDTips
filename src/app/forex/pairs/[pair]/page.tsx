import { notFound } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import ForexZavihki from "../../components/ForexZavihki";
import { Suspense as Suspense2 } from "react";
import ForexSubHeader from "@/app/forex/components/ForexSubHeader";
import ForexSidebarNav from "@/app/forex/components/ForexSidebarNav";
import FallbackNote from "@/app/forex/components/FallbackNote";
import { fmtDate, isStale, STALE_DAYS } from "@/lib/forex/stale";
import { CURRENCY_CODES as CURRENCIES, FLAG } from "@/lib/forex/config";
import { fetchRates, fetchIndicators, fetchRisk, fetchYields } from "@/lib/forex/data-fetchers";
import {
  computeCurrencyStrength, computePairBias, computeGoldBias,
  getVerdict, CB_TONE, BANK_NAME, type StrengthResult, type BiasSignal,
} from "@/lib/forex/bias-engine";

export const revalidate = 3600;

// Map URL slug → pair config
const PAIR_MAP: Record<string, {
  id: string; base: string; quote: string;
  baseFlag: string; quoteFlag: string; title: string; desc: string;
}> = {
  "eur-usd": { id: "EUR/USD", base: "EUR", quote: "USD", baseFlag: "🇪🇺", quoteFlag: "🇺🇸", title: "Euro / US Dollar",        desc: "Najprometan valutni par na svetu — barometer globalnega apetita po tveganju in razlike med Fed & ECB." },
  "gbp-usd": { id: "GBP/USD", base: "GBP", quote: "USD", baseFlag: "🇬🇧", quoteFlag: "🇺🇸", title: "British Pound / US Dollar",  desc: "Funt je voden z UK makrom (CPI, zaposlovanje) in politiko BoE relativno do Fed-a." },
  "usd-jpy": { id: "USD/JPY", base: "USD", quote: "JPY", baseFlag: "🇺🇸", quoteFlag: "🇯🇵", title: "US Dollar / Japanese Yen",   desc: "Klasičen carry trade — visoke USD obrestne mere vs nizke JPY. Ob risk-off JPY eksplodira." },
  "aud-usd": { id: "AUD/USD", base: "AUD", quote: "USD", baseFlag: "🇦🇺", quoteFlag: "🇺🇸", title: "Australian Dollar / US Dollar",desc: "Risk valuta — AUD narašča ob risk-on okolju, rasti Kitajske in visokih cenah surovin." },
  "usd-cad": { id: "USD/CAD", base: "USD", quote: "CAD", baseFlag: "🇺🇸", quoteFlag: "🇨🇦", title: "US Dollar / Canadian Dollar", desc: "CAD je tesno vezan na ceno nafte — višja nafta = močan CAD. Oba sta pod vplivom Fed & BoC." },
  "usd-chf": { id: "USD/CHF", base: "USD", quote: "CHF", baseFlag: "🇺🇸", quoteFlag: "🇨🇭", title: "US Dollar / Swiss Franc",    desc: "CHF je ultimativna varna luka — ob geopolitičnih šokih ali risk-off CHF agresivno jača." },
  "xau-usd": { id: "XAU/USD", base: "XAU", quote: "USD", baseFlag: "🥇",  quoteFlag: "🇺🇸", title: "Zlato / US Dollar",         desc: "Zlato inverse korelira z realnimi USD obrestnimi merami in je zaščita pred geopolitiko & inflacijo." },
};


function ScoreBar({ score }: { score: number }) {
  const cells = [];
  for (let i = -5; i <= 5; i++) {
    if (i === 0) {
      cells.push(<span key="c" className="inline-block w-[3px] h-[16px] bg-[#3A4048] rounded-sm mx-[2px]" />);
      continue;
    }
    const filled = (score > 0 && i > 0 && i <= score) || (score < 0 && i < 0 && i >= score);
    cells.push(
      <span key={i} className={`inline-block w-[20px] h-[10px] rounded-[2px] ${filled ? (score > 0 ? "bg-[#3DD68C] shadow-[0_0_8px_rgba(61,214,140,0.4)]" : "bg-[#FF6B7E] shadow-[0_0_8px_rgba(255,107,126,0.4)]") : "bg-[#22262C]"}`} />
    );
  }
  return <div className="flex items-center gap-[3px]">{cells}</div>;
}

function PillarRow({ label, icon, positive, reason }: { label: string; icon: string; positive: boolean; reason: string }) {
  return (
    <div className={`flex items-start gap-3 p-3 rounded-lg border ${positive ? "border-[rgba(61,214,140,0.15)] bg-[rgba(61,214,140,0.04)]" : "border-[rgba(255,107,126,0.15)] bg-[rgba(255,107,126,0.04)]"}`}>
      <span className="text-[16px] mt-0.5">{icon}</span>
      <div>
        <div className="flex items-center gap-2">
          <span className={`font-mono text-[10px] font-bold tracking-[0.08em] ${positive ? "text-[#3DD68C]" : "text-[#FF6B7E]"}`}>
            {positive ? "▲" : "▼"} {label}
          </span>
        </div>
        <p className="text-[10px] text-[#5C6470] mt-0.5 leading-relaxed">{reason}</p>
      </div>
    </div>
  );
}

function SignalTag({ signal }: { signal: BiasSignal }) {
  return (
    <span className={`font-mono text-[9px] font-semibold tracking-[0.05em] px-[7px] py-[3px] rounded-[3px] border whitespace-nowrap ${signal.positive ? "text-[#3DD68C] border-[rgba(61,214,140,0.25)] bg-[rgba(61,214,140,0.06)]" : "text-[#FF6B7E] border-[rgba(255,107,126,0.25)] bg-[rgba(255,107,126,0.06)]"}`}>
      {signal.positive ? "+" : "−"} {signal.label}
    </span>
  );
}

export default async function PairPage({ params }: { params: Promise<{ pair: string }> }) {
  const { pair } = await params;
  const config = PAIR_MAP[pair];
  if (!config) notFound();

  const [ratesData, indicatorsData, riskData, yields] = await Promise.all([
    fetchRates(), fetchIndicators(), fetchRisk(), fetchYields(),
  ]);

  const strengths = Object.fromEntries(
    CURRENCIES.map((c) => [c, computeCurrencyStrength(c, ratesData, indicatorsData, riskData)])
  ) as Record<string, StrengthResult>;

  const isGold = config.id === "XAU/USD";
  const result = isGold
    ? computeGoldBias(ratesData, indicatorsData, riskData)
    : computePairBias(config.base, config.quote, strengths, config.id);

  const verdict = getVerdict(result.score);
  const verdictColor = result.score > 0 ? "text-[#3DD68C]" : result.score < 0 ? "text-[#FF6B7E]" : "text-[#9AA3AE]";

  // Per-currency data for comparison
  const baseStrength = !isGold ? strengths[config.base] : null;
  const quoteStrength = !isGold ? strengths[config.quote] : null;

  const baseRate = ratesData.rates.find((r) => r.currency === config.base)?.rate ?? null;
  const quoteRate = ratesData.rates.find((r) => r.currency === config.quote)?.rate ?? null;

  const allInds = indicatorsData as Record<string, (typeof indicatorsData)[keyof typeof indicatorsData]>;
  const baseInds = allInds[config.base] ?? [];
  const quoteInds = allInds[config.quote] ?? [];

  const getCpi = (inds: typeof baseInds) => {
    const ind = inds.find((i: { name: string }) => i.name.toLowerCase().includes("cpi"));
    // samo letna sprememba – vrednost indeksa (npr. 320) bi dala nesmiselno realno obrestno mero
    return ind?.yoyChange ?? null;
  };

  const getUe = (inds: typeof baseInds) =>
    inds.find((i: { name: string }) => i.name.toLowerCase().includes("unemploy"))?.value ?? null;
  const baseUe  = getUe(baseInds);
  const quoteUe = getUe(quoteInds);
  const fmtUe = (v: number | null) => (v !== null ? v.toFixed(1) + "%" : "—");

  const baseCpi  = getCpi(baseInds);
  const quoteCpi = getCpi(quoteInds);
  const baseReal  = baseRate !== null && baseCpi !== null ? +(baseRate - baseCpi).toFixed(2) : null;
  const quoteReal = quoteRate !== null && quoteCpi !== null ? +(quoteRate - quoteCpi).toFixed(2) : null;

  // Yield spread for this pair (isti mesec US vs. tuji 10Y) + mesečna sprememba
  const spreadKey = ({ "EUR/USD": "eu", "GBP/USD": "gb", "USD/JPY": "jp", "AUD/USD": "au" } as const)[
    config.id as "EUR/USD" | "GBP/USD" | "USD/JPY" | "AUD/USD"
  ] as "eu" | "gb" | "jp" | "au" | undefined;
  const spreadInfo = spreadKey ? yields.spreads[spreadKey] : null;
  const yieldSpread = spreadKey
    ? spreadInfo?.level ?? { eu: yields.euSpread, gb: yields.gbSpread, jp: yields.jpSpread, au: yields.auSpread }[spreadKey]
    : null;
  const spreadForeign = { eu: "DE", gb: "GB", jp: "JP", au: "AU" }[spreadKey ?? "eu"];
  const spreadCh = spreadInfo?.change ?? null;
  // Širjenje spreada = USD atraktivnejši: USD/JPY navzgor, XXX/USD navzdol. Pod 5 bp ni signala.
  const spreadSignal = spreadCh === null || Math.abs(spreadCh) < 0.05 ? 0
    : (spreadCh > 0) === (config.base === "USD") ? 1 : -1;
  const spreadColor = spreadSignal > 0 ? "text-[#3DD68C]" : spreadSignal < 0 ? "text-[#FF6B7E]" : "text-[#9AA3AE]";
  const spreadBar = spreadSignal > 0 ? "bg-[#3DD68C]" : spreadSignal < 0 ? "bg-[#FF6B7E]" : "bg-[#3A4048]";

  const baseTone  = CB_TONE[config.base]  ?? 0;
  const quoteTone = CB_TONE[config.quote] ?? 0;

  return (
    <div className="min-h-screen fx-bg pt-14 text-[#E8EAEC]">
      <Suspense2><ForexZavihki /></Suspense2>
      <ForexSubHeader risk={riskData} />

      <div className="flex max-w-[1600px] mx-auto">
        <ForexSidebarNav />

        <main className="flex-1 min-w-0 px-3 md:px-8 pb-24 pt-6 flex flex-col gap-8 fx-fade-up">

          {/* ── Header ── */}
          <div className="fx-panel p-5 md:p-6 flex items-start justify-between gap-4 flex-wrap bg-gradient-to-br from-[#E8B05C]/[0.07] via-transparent to-[#8fb0ff]/[0.05]">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-[28px]">{config.baseFlag}</span>
                <span className="text-[20px] text-[#3A4048]">/</span>
                <span className="text-[28px]">{config.quoteFlag}</span>
                <h1 className="text-[28px] font-black tracking-[0.04em] text-[#E8EAEC]">{config.id}</h1>
              </div>
              <p className="text-[12.5px] text-[#878E99] max-w-xl leading-relaxed">{config.desc}</p>
            </div>
            <div className="text-right fx-inner px-4 py-3">
              <div className="text-[9.5px] uppercase tracking-[0.16em] text-[#6B7380] mb-1">Makro bias</div>
              <div className={`font-mono text-[22px] font-black ${verdictColor}`}>{verdict.text}</div>
              <div className="font-mono text-[14px] text-[#5C6470]">Score: {result.score > 0 ? "+" : ""}{result.score} / 5</div>
            </div>
          </div>

          {/* ── Bias score bar ── */}
          <div className="p-5 fx-panel">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#5C6470] uppercase">Skupni Makro Bias Score</span>
              <span className={`font-mono text-[12px] font-bold ${verdictColor}`}>
                {result.score > 0 ? "+" : ""}{result.score} → {verdict.text}
              </span>
            </div>
            <ScoreBar score={result.score} />
            <div className="flex flex-wrap gap-2 mt-4">
              {result.signals.map((s, i) => <SignalTag key={i} signal={s} />)}
            </div>
          </div>

          {/* ── Two-column layout ── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

            {/* Left: Currency comparison */}
            {!isGold && baseStrength && quoteStrength && (
              <div className="p-5 fx-panel flex flex-col gap-5">
                <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#878E99]">Primerjava Valut</h3>

                {[
                  { label: config.base, flag: FLAG[config.base] ?? config.baseFlag, strength: baseStrength, rate: baseRate, cpi: baseCpi, real: baseReal, tone: baseTone },
                  { label: config.quote, flag: FLAG[config.quote] ?? config.quoteFlag, strength: quoteStrength, rate: quoteRate, cpi: quoteCpi, real: quoteReal, tone: quoteTone },
                ].map(({ label, flag, strength, rate, cpi, real, tone }) => {
                  const col = strength.score > 0 ? "text-[#3DD68C]" : strength.score < 0 ? "text-[#FF6B7E]" : "text-[#9AA3AE]";
                  const bank = BANK_NAME[label] ?? label;
                  const toneLabel = tone > 0 ? "Hawkish" : tone < 0 ? "Dovish" : "Neutral";
                  const toneColor = tone > 0 ? "text-[#3DD68C]" : tone < 0 ? "text-[#FF6B7E]" : "text-[#9AA3AE]";
                  return (
                    <div key={label} className="p-4 fx-inner">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-[18px]">{flag}</span>
                          <span className="font-mono text-[14px] font-black text-[#E8EAEC]">{label}</span>
                        </div>
                        <span className={`font-mono text-[13px] font-bold ${col}`}>
                          {strength.score > 0 ? "+" : ""}{strength.score}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center mb-3">
                        {[
                          { k: "Obr. mera", v: rate !== null ? rate.toFixed(2) + "%" : "—" },
                          { k: "CPI", v: cpi !== null ? cpi.toFixed(1) + "%" : "—" },
                          { k: "Realna", v: real !== null ? (real >= 0 ? "+" : "") + real.toFixed(2) + "%" : "—" },
                        ].map(({ k, v }) => (
                          <div key={k} className="p-2 rounded-lg bg-black/25 border border-white/[0.04]">
                            <div className="font-mono text-[11px] font-bold text-[#E8EAEC]">{v}</div>
                            <div className="text-[8px] text-[#5C6470] mt-0.5">{k}</div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] text-[#5C6470]">{bank} guidance:</span>
                        <span className={`font-mono text-[10px] font-bold ${toneColor}`}>{toneLabel}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {strength.signals.slice(0, 3).map((s, i) => <SignalTag key={i} signal={s} />)}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Right: Yield spread + retail sentiment */}
            <div className="flex flex-col gap-5">

              {/* Bond yield spread */}
              {yieldSpread !== null && (
                <div className="p-5 fx-panel">
                  <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#878E99] mb-4">Bond Yield Spread (US10Y − {spreadForeign}10Y)</h3>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] text-[#5C6470]">Spread</span>
                    <span className="font-mono text-[20px] font-black text-[#E8EAEC]">
                      {yieldSpread >= 0 ? "+" : ""}{yieldSpread.toFixed(2)}%
                      {spreadCh !== null && (
                        <span className={`ml-2 text-[13px] ${spreadColor}`}>{spreadCh > 0 ? "+" : ""}{Math.round(spreadCh * 100)} bp</span>
                      )}
                    </span>
                  </div>
                  <div className="h-[8px] bg-[#1E2126] rounded-full overflow-hidden mb-3">
                    <div
                      className={`h-full rounded-full ${spreadBar}`}
                      style={{ width: `${spreadCh === null ? 0 : Math.min(100, Math.abs(spreadCh) * 200)}%` }}
                    />
                  </div>
                  <div className="mb-2">
                    <FallbackNote series={yields.fallback.filter((s) => s.endsWith("10Y"))} />
                  </div>
                  <p className="text-[10px] text-[#5C6470] leading-relaxed">
                    {spreadCh === null
                      ? "Ni dveh zaporednih mesecev – smeri spreada ni mogoče določiti."
                      : `Spread se je v mesecu ${spreadCh > 0 ? "razširil" : "zožil"} (${Math.abs(Math.round(spreadCh * 100))} bp) → ${
                          spreadSignal === 0 ? "ni jasnega yield driverja" : `pritisk na ${config.id} ${spreadSignal > 0 ? "navzgor" : "navzdol"}`}.`}
                    {" "}
                    <span className={isStale(spreadInfo?.date, STALE_DAYS.yields + 31) ? "text-[#E8B05C] font-bold" : "text-[#3A4048]"}>
                      Podatek za {fmtDate(spreadInfo?.date)}.
                    </span>
                  </p>
                </div>
              )}

              {/* Retail sentiment je bil tu odstranjen: podatki so bili ročno vpisani (simulirani). Vrni ga, ko bo živ vir. */}

              {/* Yield curve note for JPY pairs */}
              {(config.base === "JPY" || config.quote === "JPY") && (
                <div className={`p-4 rounded-xl border ${yields.inverted ? "bg-[rgba(255,107,126,0.06)] border-[rgba(255,107,126,0.2)]" : "bg-[rgba(61,214,140,0.04)] border-[rgba(61,214,140,0.12)]"}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#878E99]">US Yield Curve</span>
                    <span className={`font-mono text-[10px] font-bold ${yields.inverted ? "text-[#FF6B7E]" : "text-[#3DD68C]"}`}>
                      {yields.inverted ? "INVERZNA" : "NORMALNA"}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#5C6470] leading-relaxed">
                    {yields.inverted
                      ? "Inverzna krivulja = recesijsko tveganje. JPY se krepi kot varna luka. USD/JPY pod pritiskom navzdol."
                      : "Normalna krivulja — carry trade USD/JPY ostaja privlačen. JPY ostaja šibak."}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* ── Pillar breakdown ── */}
          <div className="p-5 fx-panel">
            <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#878E99] mb-4">
              Metodologija — Stebri Biasa
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <PillarRow
                icon="💰"
                label="Realne Obrestne Mere"
                positive={!isGold ? (baseReal ?? 0) > (quoteReal ?? 0) : quoteReal !== null && quoteReal < 1}
                reason={isGold
                  ? `Realna USD obrestna mera = ${quoteReal !== null ? (quoteReal >= 0 ? "+" : "") + quoteReal.toFixed(2) + "%" : "—"}. Negativne realne mere = bullish zlato.`
                  : `${config.base}: ${baseReal !== null ? (baseReal >= 0 ? "+" : "") + baseReal.toFixed(2) + "%" : "—"} · ${config.quote}: ${quoteReal !== null ? (quoteReal >= 0 ? "+" : "") + quoteReal.toFixed(2) + "%" : "—"}. Kapital gre tam, kjer je realni donos višji.`}
              />
              <PillarRow
                icon="🏦"
                label="CB Forward Guidance"
                positive={!isGold ? baseTone > quoteTone : CB_TONE["USD"] < 0}
                reason={isGold
                  ? `Fed tone: ${CB_TONE["USD"] > 0 ? "Hawkish (bearish zlato)" : CB_TONE["USD"] < 0 ? "Dovish (bullish zlato)" : "Nevtralen"}.`
                  : `${BANK_NAME[config.base] ?? config.base}: ${baseTone > 0 ? "Hawkish" : baseTone < 0 ? "Dovish" : "Neutral"} · ${BANK_NAME[config.quote] ?? config.quote}: ${quoteTone > 0 ? "Hawkish" : quoteTone < 0 ? "Dovish" : "Neutral"} (ocena ForexAI). Hawkish CB = jača valuta.`}
              />
              <PillarRow
                icon="📊"
                label="Risk Sentiment (VIX)"
                positive={config.id === "XAU/USD" || config.id === "USD/JPY" ? riskData.vix.sentiment === "risk-off" : riskData.vix.sentiment === "risk-on"}
                reason={!riskData.vix.available ? "VIX trenutno ni dosegljiv — risk sentiment ni ocenjen." : `VIX: ${riskData.vix.value.toFixed(2)} (${riskData.vix.sentiment}). ${riskData.vix.sentiment === "risk-off" ? "Kapital beži v varne luke: USD, JPY, CHF, zlato." : riskData.vix.sentiment === "risk-on" ? "Stabilen trg. AUD, CAD pridobivata." : "Nevtralen sentiment."}`}
              />
              {!isGold && (
                <PillarRow
                  icon="👷"
                  label="Trg Dela"
                  positive={baseUe !== null && quoteUe !== null ? baseUe < quoteUe : false}
                  reason={`Brezposelnost ${config.base}: ${fmtUe(baseUe)} · ${config.quote}: ${fmtUe(quoteUe)}. Nižja brezposelnost = močnejše gospodarstvo in manj razloga za rezanje obresti.`}
                />
              )}
            </div>
          </div>

          {/* ── Back navigation ── */}
          <div className="flex items-center gap-4">
            <Link href="/forex" className="text-[10px] font-semibold tracking-[0.12em] text-[#5C6470] hover:text-[#E8EAEC] transition-colors">
              ← Nazaj na Forex Terminal
            </Link>
            <div className="flex gap-2">
              {Object.entries(PAIR_MAP).filter(([slug]) => slug !== pair).slice(0, 4).map(([slug, p]) => (
                <Link
                  key={slug}
                  href={`/forex/pairs/${slug}`}
                  className="font-mono text-[9px] font-bold tracking-[0.08em] px-3 py-1.5 rounded border border-white/[0.08] text-[#878E99] hover:text-[#E8EAEC] hover:border-white/[0.2] transition-all"
                >
                  {p.id}
                </Link>
              ))}
            </div>
          </div>

        </main>
      </div>

      <footer className="border-t border-white/[0.08] px-7 py-4 flex justify-between text-[9px] tracking-[0.22em] text-[#5C6470] font-semibold uppercase max-w-[1600px] mx-auto">
        <span>DDTips Analytics — {config.id} Analysis</span>
        <span>Viri: FRED · Yahoo Finance</span>
      </footer>
    </div>
  );
}
