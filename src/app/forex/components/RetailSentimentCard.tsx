import React from "react";
import { RETAIL_LONG } from "@/lib/forex/bias-engine";
import { ui } from "./ui";

const PARI = ["EUR/USD", "GBP/USD", "XAU/USD"];

/** Kontrarno: množica pretežno long → signal SHORT in obratno. */
function signal(longPct: number) {
  if (longPct >= 60) return { text: "KONTRA SHORT", cls: "text-[#FF6B7E] border-[#FF6B7E]/30 bg-[#FF6B7E]/10" };
  if (longPct <= 40) return { text: "KONTRA LONG", cls: "text-[#3DD68C] border-[#3DD68C]/30 bg-[#3DD68C]/10" };
  return { text: "NEVTRALNO", cls: "text-[#9AA3AE] border-white/10 bg-white/[0.03]" };
}

export default function RetailSentimentCard() {
  return (
    <div className={`${ui.panel} flex flex-col gap-4 h-full`}>
      <div>
        <h3 className={ui.title}>Retail Sentiment<span className={ui.badgeSim}>SIMULIRANO</span></h3>
        <p className={ui.sub}>Delež retail traderjev long · kontrarni signal · ne vpliva na bias</p>
      </div>

      <div className="flex flex-col gap-4 flex-1 justify-center">
        {PARI.filter((p) => RETAIL_LONG[p] !== undefined).map((pair) => {
          const longPct = RETAIL_LONG[pair];
          const s = signal(longPct);
          return (
            <div key={pair} className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <span className="font-mono text-[11px] font-bold text-[#E8EAEC]">{pair}</span>
                <span className={`text-[8px] font-bold tracking-[0.1em] px-1.5 py-0.5 rounded border ${s.cls}`}>{s.text}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[9px] text-[#3DD68C] w-7">{longPct}%</span>
                <div className="flex-1 h-[6px] bg-[#1E2126] rounded-full overflow-hidden flex">
                  <div className="h-full bg-[#3DD68C]/70" style={{ width: `${longPct}%` }} />
                  <div className="h-full bg-[#FF6B7E]/70" style={{ width: `${100 - longPct}%` }} />
                </div>
                <span className="font-mono text-[9px] text-[#FF6B7E] w-7 text-right">{100 - longPct}%</span>
              </div>
            </div>
          );
        })}
      </div>
      <p className={ui.note}>Ročno vpisane vrednosti – zamenjaj z živim virom (npr. Myfxbook, IG Client Sentiment).</p>
    </div>
  );
}
