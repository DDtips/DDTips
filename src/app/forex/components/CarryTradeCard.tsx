import React from "react";
import type { RiskIndicators } from "@/lib/forex/types";
import { VIX_RISK_ON, VIX_RISK_OFF } from "@/lib/forex/config";
import { ui, fmtPct, signText } from "./ui";

interface CarryTradeCardProps {
  ratesData: { rates: Array<{ currency: string; rate: number; source?: "fred" | "fallback" }> };
  riskData: RiskIndicators;
}

// Režim za carry sledi istim VIX mejam kot tržni režim v glavi strani
const STATE = {
  none:    { title: "Ni podatka o VIX",  tag: "—",        cls: "text-[#9AA3AE] border-white/10 bg-white/[0.03]" },
  on:      { title: "Risk-on · ugodno",   tag: "UGODNO",   cls: "text-[#3DD68C] border-[#3DD68C]/30 bg-[#3DD68C]/10" },
  neutral: { title: "Nevtralno · previdno", tag: "PREVIDNO", cls: "text-[#E8B05C] border-[#E8B05C]/30 bg-[#E8B05C]/10" },
  off:     { title: "Risk-off · nevarno", tag: "IZOGIBAJ", cls: "text-[#FF6B7E] border-[#FF6B7E]/30 bg-[#FF6B7E]/10" },
} as const;

export default function CarryTradeCard({ ratesData, riskData }: CarryTradeCardProps) {
  const getRate = (cur: string) => ratesData.rates.find((r) => r.currency === cur)?.rate ?? 0;
  const fallbackRates = ratesData.rates
    .filter((r) => ["USD", "GBP", "EUR", "JPY"].includes(r.currency) && r.source === "fallback")
    .map((r) => r.currency);

  const { available, value: vix } = riskData.vix;
  const key = !available ? "none" : vix < VIX_RISK_ON ? "on" : vix >= VIX_RISK_OFF ? "off" : "neutral";
  const st = STATE[key];
  const desc = !available
    ? "Tržnega režima ni mogoče oceniti — carry signala ni."
    : key === "on" ? `VIX ${vix.toFixed(1)} je nizek. Kapital išče višje donose.`
    : key === "off" ? `VIX ${vix.toFixed(1)} — carry pozicije se zapirajo, JPY se krepi.`
    : `VIX ${vix.toFixed(1)} — carry deluje, a ob skoku volatilnosti hitro obrne.`;

  // Kupiš valuto z visoko obrestjo, prodaš tisto z nizko
  const opportunities = [
    { pair: "USD/JPY", diff: getRate("USD") - getRate("JPY") },
    { pair: "GBP/JPY", diff: getRate("GBP") - getRate("JPY") },
    { pair: "EUR/JPY", diff: getRate("EUR") - getRate("JPY") },
  ].sort((a, b) => b.diff - a.diff);

  return (
    <div className={`${ui.panel} flex flex-col gap-4 h-full`}>
      <div>
        <h3 className={ui.title}>Carry Screener</h3>
        <p className={ui.sub}>Obrestni diferencial proti JPY · pogoj: nizka volatilnost</p>
      </div>

      <div className={`p-3 rounded-lg border ${st.cls}`}>
        <span className="text-[10px] font-bold tracking-[0.12em] uppercase">{st.title}</span>
        <p className="text-[10px] text-[#878E99] mt-0.5 leading-relaxed">{desc}</p>
      </div>

      <div className="flex flex-col gap-2 flex-1">
        {opportunities.map((opp) => (
          <div key={opp.pair} className={`${ui.inner} flex items-center justify-between px-3 py-2.5`}>
            <span className="font-mono text-[12px] font-bold text-[#E8EAEC]">{opp.pair}</span>
            <div className="flex items-center gap-2.5">
              <span className={`font-mono text-[12px] font-bold ${signText(opp.diff)}`}>{fmtPct(opp.diff)}</span>
              <span className={`text-[8px] font-bold tracking-[0.1em] px-1.5 py-0.5 rounded border ${opp.diff > 0 ? st.cls : "text-[#9AA3AE] border-white/10"}`}>
                {opp.diff > 0 ? st.tag : "—"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {fallbackRates.length > 0 && (
        <p className="text-[9px] font-bold text-[#E8B05C]">⚠ Vpisane (ne žive) obrestne mere: {fallbackRates.join(", ")}</p>
      )}
      <p className={ui.note}>Raziskovalni pregled, ne priporočilo za vstop.</p>
    </div>
  );
}
