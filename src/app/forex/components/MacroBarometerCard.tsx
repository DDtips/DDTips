import React from "react";
import type { BondYields } from "@/lib/forex/types";
import type { MacroQuote } from "@/lib/forex/data-fetchers";
import FallbackNote from "./FallbackNote";

interface MacroBarometerCardProps {
  yields: BondYields;
  quotes: MacroQuote[];
}

export default function MacroBarometerCard({ yields, quotes }: MacroBarometerCardProps) {
  const { usSpread, inverted, us2y, us10y } = yields;
  const spreadColor = inverted ? "text-[#FF6B7E]" : usSpread > 0.3 ? "text-[#3DD68C]" : "text-[#E8B05C]";
  const bannerBg = inverted
    ? "bg-[rgba(255,107,126,0.08)] border-[rgba(255,107,126,0.2)]"
    : "bg-[rgba(61,214,140,0.06)] border-[rgba(61,214,140,0.15)]";

  return (
    <div className="p-5 rounded-xl bg-[#14161A] border border-white/[0.08] flex flex-col gap-4 h-full">
      <div>
        <h3 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]">Makro Barometer</h3>
        <p className="text-[10px] text-[#5C6470] mt-0.5">Krivulja donosnosti · surovine · EM sentiment</p>
      </div>

      <FallbackNote series={yields.fallback.filter((s) => s === "US2Y" || s === "US10Y")} />

      {/* Yield curve signal (FRED) */}
      <div className={`rounded-lg border p-3 ${bannerBg}`}>
        <div className="flex items-center justify-between mb-1">
          <span className={`text-[10px] font-bold tracking-[0.12em] uppercase ${inverted ? "text-[#FF6B7E]" : "text-[#3DD68C]"}`}>
            {inverted ? "⚠ INVERZNA KRIVULJA" : "✓ NORMALNA KRIVULJA"}
          </span>
          <span className={`font-mono text-[12px] font-bold ${spreadColor}`}>
            {usSpread >= 0 ? "+" : ""}{usSpread.toFixed(2)}%
          </span>
        </div>
        <p className="text-[10px] text-[#5C6470] leading-relaxed">
          US 2Y: <span className="text-[#E8EAEC] font-mono">{us2y.toFixed(2)}%</span>
          {" · "}
          US 10Y: <span className="text-[#E8EAEC] font-mono">{us10y.toFixed(2)}%</span>
          {" · "}
          {inverted
            ? "Recesijski signal. Bullish JPY, CHF, zlato."
            : "Trg ne napoveduje recesije."}
        </p>
      </div>

      {/* Surovine & EM (Yahoo Finance) */}
      <div className="flex flex-col gap-2">
        {quotes.map((c) => {
          const ch = c.price !== null ? c.changePct : null;
          // zelena = dober znak za risk/rast; pri USD/MXN je rast slab znak
          const good = ch !== null && (c.invert ? ch < 0 : ch > 0);
          const chColor = ch === null || ch === 0 ? "text-[#5C6470]" : good ? "text-[#3DD68C]" : "text-[#FF6B7E]";
          return (
            <div key={c.key} className="flex items-center justify-between p-2.5 rounded-lg bg-[#111315] border border-white/[0.05]">
              <div>
                <span className="text-[10px] font-bold text-[#E8EAEC] block">{c.name}</span>
                <span className="text-[9px] text-[#5C6470]">{c.desc}</span>
              </div>
              <div className="text-right">
                <span className="text-[11px] font-mono font-bold text-[#E8EAEC] block">
                  {c.price !== null ? `${c.prefix}${c.price.toFixed(c.decimals)}` : "—"}
                </span>
                <span className={`text-[9px] font-bold ${chColor}`}>
                  {c.price === null ? "ni podatka" : ch !== null ? `${ch > 0 ? "+" : ""}${ch.toFixed(2)}%` : "—"}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <p className="text-[9px] text-[#3A4048]">Vir: Yahoo Finance · dnevna sprememba · predpomnilnik 5 min</p>
    </div>
  );
}
