"use client";

import { useState } from "react";
import { CURRENCIES, CURRENCY_CODES, type CurrencyCode } from "@/lib/forex/config";
import { EconomicIndicator } from "@/lib/forex/types";
import { fmtDate, isStale, STALE_DAYS } from "@/lib/forex/stale";
import { ui } from "./ui";

interface IndicatorsCardProps {
  indicators: Record<CurrencyCode, EconomicIndicator[]>;
}

/** Velike vrednosti (GDP v mrd, NFP v tisočih) skrajšaj, da se tabela bere. */
function fmtValue(ind: EconomicIndicator): string {
  if (ind.value === null) return "—";
  const v = ind.value;
  if (Math.abs(v) >= 10_000) return v.toLocaleString("sl-SI", { maximumFractionDigits: 0 });
  return v.toFixed(2);
}

export default function IndicatorsCard({ indicators }: IndicatorsCardProps) {
  const [active, setActive] = useState<CurrencyCode>("USD");
  const rows = indicators[active] || [];

  return (
    <div className={`${ui.panel} flex flex-col gap-4 h-full`}>
      <div>
        <h3 className={ui.title}>Ekonomski podatki</h3>
        <p className={ui.sub}>CPI · brezposelnost · BDP · FRED</p>
      </div>

      <div className="flex flex-wrap gap-1">
        {CURRENCY_CODES.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`flex items-center gap-1 px-2 py-1 rounded border font-mono text-[10px] font-bold transition-colors ${
              active === c
                ? "border-[#E8B05C]/50 bg-[#E8B05C]/10 text-[#E8B05C]"
                : "border-white/[0.06] text-[#878E99] hover:text-[#C6CAD1]"
            }`}
          >
            <span className="text-[11px]">{CURRENCIES[c].flag}</span>{c}
          </button>
        ))}
      </div>

      <table className="w-full text-[11px]">
        <thead>
          <tr className="text-[9px] uppercase tracking-[0.1em] text-[#5C6470] text-left">
            <th className="py-1.5 pr-2 font-semibold">Indikator</th>
            <th className="py-1.5 pr-2 font-semibold text-right">Vrednost</th>
            <th className="py-1.5 pr-2 font-semibold text-right">YoY</th>
            <th className="py-1.5 font-semibold text-right">Datum</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((ind) => {
            const stale = isStale(ind.date, STALE_DAYS.indicators);
            return (
              <tr key={ind.name} className="border-t border-white/[0.05]">
                <td className="py-2 pr-2 text-[#C6CAD1]">{ind.name}</td>
                <td className="py-2 pr-2 font-mono text-right text-[#E8EAEC]">
                  {fmtValue(ind)}{ind.value !== null && ind.unit && <span className="text-[#5C6470]">{ind.unit}</span>}
                </td>
                {/* YoY je pri CPI inflacija – barva ni "dobro/slabo", zato nevtralna */}
                <td className="py-2 pr-2 font-mono text-right text-[#C6CAD1]">
                  {ind.yoyChange !== null ? `${ind.yoyChange > 0 ? "+" : ""}${ind.yoyChange.toFixed(2)}%` : <span className="text-[#3A4048]">—</span>}
                </td>
                <td
                  className={`py-2 font-mono text-right text-[10px] ${stale ? "text-[#E8B05C] font-bold" : "text-[#5C6470]"}`}
                  title={stale ? `Starejše od ${STALE_DAYS.indicators} dni – serija se morda ne posodablja več` : undefined}
                >
                  {stale ? "⚠ " : ""}{fmtDate(ind.date)}
                </td>
              </tr>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td colSpan={4} className="py-6 text-center text-[10px] text-[#5C6470]">
                Ni podatkov · preveri FRED_API_KEY v .env.local
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
