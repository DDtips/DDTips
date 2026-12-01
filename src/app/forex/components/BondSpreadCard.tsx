import React from "react";
import type { BondYields, SpreadInfo } from "@/lib/forex/types";
import { fmtDate, isStale, STALE_DAYS } from "@/lib/forex/stale";
import FallbackNote from "./FallbackNote";

interface BondSpreadCardProps {
  yields: BondYields;
}

// Pod tem pragom (v odstotnih točkah, 0,05 = 5 bp) sprememba spreada ni signal
const PRAG = 0.05;

const PAIRS = [
  { id: "EUR/USD", flag: "🇪🇺/🇺🇸", key: "eu", note: "US10Y − DE10Y", usdBase: false },
  { id: "GBP/USD", flag: "🇬🇧/🇺🇸", key: "gb", note: "US10Y − GB10Y", usdBase: false },
  { id: "USD/JPY", flag: "🇺🇸/🇯🇵", key: "jp", note: "US10Y − JP10Y", usdBase: true  },
  { id: "AUD/USD", flag: "🇦🇺/🇺🇸", key: "au", note: "US10Y − AU10Y", usdBase: false },
] as const;

function SpreadRow({ id, flag, note, usdBase, s, fallbackLevel }: {
  id: string; flag: string; note: string; usdBase: boolean; s: SpreadInfo; fallbackLevel: number;
}) {
  const level = s.level ?? fallbackLevel;
  const ch = s.change;
  // Širjenje spreada (ch > 0) = USD relativno atraktivnejši:
  //   USD je baza (USD/JPY) → par navzgor; USD je kvota (EUR/USD …) → par navzdol
  const signal = ch === null || Math.abs(ch) < PRAG ? 0 : (ch > 0) === usdBase ? 1 : -1;
  const signalText = ch === null ? "NI TRENDA" : signal > 0 ? "BULLISH" : signal < 0 ? "BEARISH" : "NEVTRALNO";
  const signalColor = signal > 0 ? "text-[#3DD68C]" : signal < 0 ? "text-[#FF6B7E]" : "text-[#9AA3AE]";
  const barColor = signal > 0 ? "bg-[#3DD68C]" : signal < 0 ? "bg-[#FF6B7E]" : "bg-[#3A4048]";
  const barWidth = ch === null ? 0 : Math.min(100, Math.abs(ch) * 200); // 50 bp = poln trak
  const stale = isStale(s.date, STALE_DAYS.yields + 31); // mesečni podatek: +1 mesec zamika objave

  const desc = ch === null
    ? "Ni dveh zaporednih mesecev – smeri spreada ni mogoče določiti."
    : `Spread se je v mesecu ${ch > 0 ? "razširil" : ch < 0 ? "zožil" : "ni spremenil"} za ${Math.abs(Math.round(ch * 100))} bp → ${
        signal === 0 ? "brez jasnega pritiska na par" : `pritisk na ${id} ${signal > 0 ? "navzgor" : "navzdol"}`}.`;

  return (
    <div className="py-3 border-b border-white/[0.05] last:border-0">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-[12px]">{flag}</span>
          <span className="font-mono text-[11px] font-bold text-[#E8EAEC]">{id}</span>
          <span className="text-[9px] text-[#5C6470] tracking-[0.08em]">{note}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[12px] font-bold text-[#E8EAEC]">
            {level >= 0 ? "+" : ""}{level.toFixed(2)}%
          </span>
          {ch !== null && (
            <span className="font-mono text-[9px] text-[#878E99]">
              ({ch > 0 ? "+" : ""}{Math.round(ch * 100)} bp)
            </span>
          )}
          <span className={`font-mono text-[9px] font-bold tracking-[0.1em] ${signalColor}`}>{signalText}</span>
        </div>
      </div>
      <div className="h-[5px] bg-[#1E2126] rounded-full overflow-hidden mb-1.5">
        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${barWidth}%` }} />
      </div>
      <p className="text-[9px] text-[#5C6470] leading-relaxed">
        {desc}{" "}
        <span className={stale ? "text-[#E8B05C] font-bold" : "text-[#3A4048]"}>
          {stale ? "⚠ " : ""}podatek za {fmtDate(s.date)}
        </span>
      </p>
    </div>
  );
}

export default function BondSpreadCard({ yields }: BondSpreadCardProps) {
  const fallbackLevels = { eu: yields.euSpread, gb: yields.gbSpread, jp: yields.jpSpread, au: yields.auSpread };
  return (
    <div className="p-5 rounded-xl bg-[#14161A] border border-white/[0.08] h-full flex flex-col">
      <div className="mb-4">
        <h3 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]">Bond Yield Spreadi</h3>
        <p className="text-[10px] text-[#5C6470] mt-0.5">
          Razlika 10-letnih donosnosti · signal = smer spreada v zadnjem mesecu, ne sama raven
        </p>
      </div>
      <div className="mb-2">
        <FallbackNote series={yields.fallback.filter((s) => s.endsWith("10Y"))} />
      </div>

      <div className="flex flex-col">
        {PAIRS.map((p) => (
          <SpreadRow
            key={p.id}
            id={p.id}
            flag={p.flag}
            note={p.note}
            usdBase={p.usdBase}
            s={yields.spreads[p.key]}
            fallbackLevel={fallbackLevels[p.key]}
          />
        ))}
      </div>

      <div className="mt-auto pt-3 border-t border-white/[0.05]">
        <p className="text-[9px] text-[#3A4048] leading-relaxed">
          Vir: FRED · mesečna povprečja (GS10 vs. OECD 10Y) za isti mesec · tuje serije zamujajo 1–2 meseca
        </p>
      </div>
    </div>
  );
}
