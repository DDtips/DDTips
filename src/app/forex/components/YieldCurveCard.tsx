"use client";
import React from "react";
import type { BondYields } from "@/lib/forex/types";
import FallbackNote from "./FallbackNote";
import { fmtDate } from "@/lib/forex/stale";

interface YieldCurveCardProps {
  yields: BondYields;
}

function YieldBar({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const color = value > 4 ? "bg-[#FF6B7E]" : value > 2.5 ? "bg-[#E8B05C]" : "bg-[#3DD68C]";
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[10px] text-[#878E99] w-14 shrink-0">{label}</span>
      <div className="flex-1 h-[6px] bg-[#1E2126] rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all`} style={{ width: `${pct}%` }} />
      </div>
      <span className="font-mono text-[11px] font-bold text-[#E8EAEC] w-12 text-right">{value.toFixed(2)}%</span>
    </div>
  );
}

export default function YieldCurveCard({ yields }: YieldCurveCardProps) {
  const { us2y, us10y, us30y, usSpread, inverted } = yields;
  const missing = yields.fallback.filter((s) => s.startsWith("US"));

  const spreadColor = inverted ? "text-[#FF6B7E]" : usSpread > 0.5 ? "text-[#3DD68C]" : "text-[#E8B05C]";
  const spreadBg = inverted
    ? "bg-[rgba(255,107,126,0.08)] border-[rgba(255,107,126,0.2)]"
    : "bg-[rgba(61,214,140,0.06)] border-[rgba(61,214,140,0.15)]";

  return (
    <div className="p-5 rounded-xl bg-[#14161A] border border-white/[0.08] flex flex-col gap-4 h-full">
      <div>
        <h3 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]">Krivulja Donosnosti</h3>
        <p className="text-[10px] text-[#5C6470] mt-0.5">
          US Treasury Yields · {missing.length ? "FRED (delno)" : "FRED"}
          {yields.dates.US10Y && ` · ${fmtDate(yields.dates.US10Y)}`}
        </p>
      </div>
      <FallbackNote series={missing} />

      {/* Inversion signal */}
      <div className={`rounded-lg border p-3 ${spreadBg}`}>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#878E99]">
            {inverted ? "⚠ INVERZNA KRIVULJA" : "✓ NORMALNA KRIVULJA"}
          </span>
          <span className={`font-mono text-[13px] font-bold ${spreadColor}`}>
            {usSpread > 0 ? "+" : ""}{usSpread.toFixed(2)}%
          </span>
        </div>
        <p className="text-[10px] text-[#5C6470] leading-relaxed">
          {inverted
            ? "Spread 10Y−2Y je negativen. Zgodovinski signal za recesijo v 6−18 mesecih. Bullish za JPY, CHF in zlato."
            : "Krivulja je normalna. Trg ne napoveduje recesije. Ugodnejše za risk-on valute (AUD, CAD)."}
        </p>
      </div>

      {/* Yield bars */}
      <div className="flex flex-col gap-2.5">
        <YieldBar label="US 2Y"  value={us2y}  max={6} />
        <YieldBar label="US 10Y" value={us10y} max={6} />
        <YieldBar label="US 30Y" value={us30y} max={6} />
      </div>

      {/* Spread detail */}
      <div className="grid grid-cols-3 gap-2 mt-auto">
        {[
          { label: "2Y Yield",     val: `${us2y.toFixed(2)}%`  },
          { label: "10Y Yield",    val: `${us10y.toFixed(2)}%` },
          { label: "10Y−2Y Spread", val: `${usSpread > 0 ? "+" : ""}${usSpread.toFixed(2)}%`, highlight: true },
        ].map(({ label, val, highlight }) => (
          <div key={label} className="text-center p-2 rounded-lg bg-[#111315] border border-white/[0.05]">
            <div className={`font-mono text-[12px] font-bold ${highlight ? spreadColor : "text-[#E8EAEC]"}`}>{val}</div>
            <div className="text-[9px] text-[#5C6470] mt-0.5 tracking-[0.08em]">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
