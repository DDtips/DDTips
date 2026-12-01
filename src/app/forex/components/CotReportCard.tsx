import React from "react";
import { ui } from "./ui";

// SIMULIRANO – ročno vpisani deleži long pozicij institucij (Smart Money). Živ vir: CFTC COT (tedensko, brezplačno).
const COT = [
  { asset: "USD",  long: 72 },
  { asset: "EUR",  long: 35 },
  { asset: "JPY",  long: 15 },
  { asset: "GOLD", long: 85 },
];

function oznaka(long: number) {
  if (long >= 80) return { text: "EKSTREMNO LONG", cls: "text-[#3DD68C]" };
  if (long <= 20) return { text: "EKSTREMNO SHORT", cls: "text-[#FF6B7E]" };
  if (long > 50) return { text: "NETO LONG", cls: "text-[#3DD68C]" };
  if (long < 50) return { text: "NETO SHORT", cls: "text-[#FF6B7E]" };
  return { text: "URAVNOTEŽENO", cls: "text-[#9AA3AE]" };
}

export default function CotReportCard() {
  return (
    <div className={`${ui.panel} flex flex-col gap-4 h-full`}>
      <div>
        <h3 className={ui.title}>Smart Money Flow<span className={ui.badgeSim}>SIMULIRANO</span></h3>
        <p className={ui.sub}>C.O.T. institucionalne pozicije · ne vpliva na bias</p>
      </div>

      <div className="flex flex-col gap-4 flex-1 justify-center">
        {COT.map((s) => {
          const o = oznaka(s.long);
          return (
            <div key={s.asset} className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <span className="font-mono text-[11px] font-bold text-[#E8EAEC]">{s.asset}</span>
                <span className={`text-[8px] font-bold tracking-[0.1em] ${o.cls}`}>{o.text}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[9px] text-[#878E99] w-4">L</span>
                <div className="flex-1 h-[6px] bg-[#1E2126] rounded-full overflow-hidden flex">
                  <div className="h-full bg-[#8fb0ff]" style={{ width: `${s.long}%` }} />
                </div>
                <span className="font-mono text-[9px] text-[#878E99] w-7 text-right">{s.long}%</span>
              </div>
            </div>
          );
        })}
      </div>
      <p className={ui.note}>Ročno vpisane vrednosti – zamenjaj s tedenskim poročilom CFTC.</p>
    </div>
  );
}
