import React from "react";
import type { EconomicIndicator, RiskIndicators } from "@/lib/forex/types";
import { computeCurrencyStrength } from "@/lib/forex/bias-engine";
import { CURRENCY_CODES as CURRENCIES, FLAG } from "@/lib/forex/config";

interface CurrencyStrengthCardProps {
  ratesData: { rates: Array<{ currency: string; rate: number }> };
  indicatorsData: Record<string, EconomicIndicator[]>;
  riskData: RiskIndicators;
}


export default function CurrencyStrengthCard({ ratesData, indicatorsData, riskData }: CurrencyStrengthCardProps) {
  const rows = CURRENCIES.map((c) => ({
    currency: c,
    ...computeCurrencyStrength(c, ratesData, indicatorsData, riskData),
  })).sort((a, b) => b.score - a.score);

  const strongest = rows[0];
  const weakest = rows[rows.length - 1];

  return (
    <div className="p-5 rounded-xl bg-[#14161A] border border-white/[0.08] flex flex-col gap-4 h-full">
      <div>
        <h3 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]">Moč Valut · Live</h3>
        <p className="text-[10px] text-[#5C6470] mt-0.5">Makro score — realne obr. · CB ton · zaposlovanje · sentiment</p>
      </div>

      <div className="flex flex-col gap-2">
        {rows.map(({ currency, score, signals }, rank) => {
          const pct = Math.min(100, Math.max(0, ((score + 5) / 10) * 100));
          const barColor = score >= 2 ? "bg-[#3DD68C]" : score <= -2 ? "bg-[#FF6B7E]" : "bg-[#E8B05C]";
          const textColor = score > 0 ? "text-[#3DD68C]" : score < 0 ? "text-[#FF6B7E]" : "text-[#9AA3AE]";
          const topSignal = signals[0];
          return (
            <div key={currency} className="flex items-center gap-2.5">
              <span className="font-mono text-[9px] text-[#3A4048] w-3">{rank + 1}</span>
              <span className="text-[12px]">{FLAG[currency]}</span>
              <span className="font-mono text-[10px] font-bold text-[#878E99] w-8">{currency}</span>
              <div className="flex-1 h-[7px] bg-[#1E2126] rounded-full overflow-hidden">
                <div className={`h-full ${barColor} rounded-full transition-all`} style={{ width: `${pct}%` }} />
              </div>
              <span className={`font-mono text-[11px] font-bold w-8 text-right ${textColor}`}>
                {score > 0 ? "+" : ""}{score}
              </span>
              {topSignal && (
                <span className={`hidden lg:block font-mono text-[8px] tracking-[0.04em] px-[5px] py-[2px] rounded border whitespace-nowrap ${topSignal.positive ? "text-[#3DD68C] border-[rgba(61,214,140,0.2)] bg-[rgba(61,214,140,0.05)]" : "text-[#FF6B7E] border-[rgba(255,107,126,0.2)] bg-[rgba(255,107,126,0.05)]"}`}>
                  {topSignal.positive ? "+" : "−"} {topSignal.label}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-auto p-2.5 rounded-lg bg-[#111315] border border-white/[0.05]">
        <p className="text-[9px] text-[#5C6470] text-center">
          Kupi <span className="text-[#3DD68C] font-bold">{strongest.currency}</span>
          {" · "}
          Prodaj <span className="text-[#FF6B7E] font-bold">{weakest.currency}</span>
        </p>
      </div>
    </div>
  );
}