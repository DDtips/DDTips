import React from "react";
import { ui, signText, fmtPct } from "./ui";

interface DxyData {
  value: number;
  change: number;
  available: boolean;
}

// Uradna sestava DXY (ICE)
const WEIGHTS = [
  { currency: "EUR", weight: 57.6, color: "bg-[#8fb0ff]" },
  { currency: "JPY", weight: 13.6, color: "bg-[#FF6B7E]" },
  { currency: "GBP", weight: 11.9, color: "bg-[#B48CF2]" },
  { currency: "CAD", weight: 9.1,  color: "bg-[#E8B05C]" },
  { currency: "SEK", weight: 4.2,  color: "bg-[#3DD68C]" },
  { currency: "CHF", weight: 3.6,  color: "bg-[#9AA3AE]" },
];

const INVERSE = ["EUR/USD", "GBP/USD", "XAU/USD"];

export default function DxyCard({ dxyData }: { dxyData: DxyData }) {
  const ok = dxyData.available;
  const up = dxyData.change > 0;
  const flat = dxyData.change === 0;

  return (
    <div className={`${ui.panel} flex flex-col gap-5 h-full`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className={ui.title}>U.S. Dollar Index (DXY)</h3>
          <p className={ui.sub}>Moč dolarja proti košarici 6 glavnih valut · Yahoo Finance</p>
        </div>
        <div className="text-right">
          <div className="font-mono text-[24px] font-bold text-[#E8EAEC] leading-none">{ok ? dxyData.value.toFixed(2) : "—"}</div>
          <div className={`font-mono text-[11px] font-bold mt-1 ${ok ? signText(dxyData.change) : "text-[#E8B05C]"}`}>
            {ok ? fmtPct(dxyData.change) : "⚠ ni podatka"}
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between mb-2">
          <span className={ui.label}>Sestava indeksa</span>
          <span className={ui.label}>Teža</span>
        </div>
        <div className="h-[8px] w-full bg-[#1E2126] rounded-full overflow-hidden flex">
          {WEIGHTS.map((w) => (
            <div key={w.currency} className={`${w.color} h-full border-r border-black/30 last:border-0`} style={{ width: `${w.weight}%` }} title={`${w.currency}: ${w.weight}%`} />
          ))}
        </div>
        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2.5">
          {WEIGHTS.map((w) => (
            <span key={w.currency} className="flex items-center gap-1.5 text-[10px] text-[#878E99]">
              <span className={`w-2 h-2 rounded-full ${w.color}`} />
              <span className="font-mono">{w.currency}</span>
              <span className="text-[#5C6470]">{w.weight}%</span>
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-white/[0.05]">
        <p className={`${ui.label} mb-2`}>Obratna korelacija · današnji premik DXY</p>
        <div className="grid grid-cols-3 gap-2 text-center">
          {INVERSE.map((p) => (
            <div key={p} className={`${ui.inner} p-2`}>
              <span className="font-mono text-[11px] font-bold text-[#E8EAEC] block">{p}</span>
              <span className={`text-[10px] font-bold ${!ok || flat ? "text-[#5C6470]" : up ? "text-[#FF6B7E]" : "text-[#3DD68C]"}`}>
                {!ok || flat ? "—" : up ? "▼ pritisk" : "▲ podpora"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
