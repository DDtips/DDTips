"use client";
import React from "react";
import type { EconomicIndicator } from "@/lib/forex/types";
import FallbackNote from "./FallbackNote";
import { CURRENCY_CODES, FLAG } from "@/lib/forex/config";

interface RealRatesCardProps {
  ratesData: { rates: Array<{ currency: string; rate: number; source?: "fred" | "fallback" }> };
  indicatorsData: Record<string, EconomicIndicator[]>;
}


function RealRateRow({ currency, nominal, cpi, realRate }: {
  currency: string; nominal: number; cpi: number | null; realRate: number | null;
}) {
  const isPositive = realRate !== null && realRate > 0;
  const barColor = realRate === null ? "bg-[#3A4048]"
    : realRate >= 2 ? "bg-[#3DD68C]"
    : realRate >= 0 ? "bg-[#E8B05C]"
    : "bg-[#FF6B7E]";
  const textColor = realRate === null ? "text-[#5C6470]"
    : realRate >= 0 ? "text-[#3DD68C]"
    : "text-[#FF6B7E]";

  // Normalize bar width: real rates roughly -3 to +3, map to 0-100%
  const barWidth = realRate !== null
    ? Math.min(100, Math.max(0, ((realRate + 3) / 6) * 100))
    : 50;

  return (
    <div className="flex items-center gap-3 py-[5px]">
      <span className="text-[12px] w-5">{FLAG[currency] ?? "🌐"}</span>
      <span className="font-mono text-[10px] font-bold text-[#878E99] w-8">{currency}</span>
      <div className="flex-1 h-[6px] bg-[#1E2126] rounded-full overflow-hidden relative">
        {/* Center line at 50% */}
        <div className="absolute left-1/2 top-0 w-[1px] h-full bg-[#3A4048]" />
        <div className={`h-full ${barColor} rounded-full transition-all`} style={{ width: `${barWidth}%` }} />
      </div>
      <div className="flex items-baseline gap-1.5 w-28 justify-end">
        <span className="text-[9px] text-[#5C6470]">
          {nominal.toFixed(2)}% − {cpi !== null ? cpi.toFixed(1) + "%" : "n/a"}
        </span>
        <span className={`font-mono text-[11px] font-bold w-14 text-right ${textColor}`}>
          {realRate !== null ? (realRate >= 0 ? "+" : "") + realRate.toFixed(2) + "%" : "—"}
        </span>
      </div>
    </div>
  );
}

export default function RealRatesCard({ ratesData, indicatorsData }: RealRatesCardProps) {
  const rows = CURRENCY_CODES.map((c) => {
    const nominal = ratesData.rates.find((r) => r.currency === c)?.rate ?? 0;
    const inds = indicatorsData[c] ?? [];
    const cpiInd = inds.find((i) => i.name.toLowerCase().includes("cpi"));
    // samo letna sprememba – vrednost indeksa (npr. 320) bi dala nesmiselno realno obrestno mero
    const cpi: number | null = cpiInd?.yoyChange ?? null;
    const realRate = cpi !== null ? +(nominal - cpi).toFixed(2) : null;
    return { currency: c, nominal, cpi, realRate };
  }).sort((a, b) => (b.realRate ?? -99) - (a.realRate ?? -99));

  const best = rows[0];
  const worst = rows[rows.length - 1];
  const fallbackRates = ratesData.rates.filter((r) => r.source === "fallback").map((r) => r.currency);

  return (
    <div className="p-5 rounded-xl bg-[#14161A] border border-white/[0.08] flex flex-col gap-4 h-full">
      <div>
        <h3 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]">Realne Obrestne Mere</h3>
        <p className="text-[10px] text-[#5C6470] mt-0.5">Nominalna − CPI inflacija · kapital gre tja, kjer je realni donos višji</p>
      </div>
      <FallbackNote series={fallbackRates} source="FRED (obrestne mere)" />

      <div className="flex flex-col gap-0.5">
        {rows.map((r) => (
          <RealRateRow key={r.currency} {...r} />
        ))}
      </div>

      {/* Carry insight */}
      <div className="mt-auto p-3 rounded-lg bg-[#111315] border border-white/[0.05]">
        <p className="text-[10px] text-[#5C6470] leading-relaxed">
          <span className="text-[#3DD68C] font-bold">{best.currency}</span> ima najvišjo realno obrestno mero
          {best.realRate !== null ? ` (+${best.realRate.toFixed(2)}%)` : ""}
          {" "}→ privlači kapital.{" "}
          <span className="text-[#FF6B7E] font-bold">{worst.currency}</span> ima najnižjo
          {worst.realRate !== null ? ` (${worst.realRate.toFixed(2)}%)` : ""}
          {" "}→ odliv. Osnova za carry trade.
        </p>
      </div>
    </div>
  );
}
