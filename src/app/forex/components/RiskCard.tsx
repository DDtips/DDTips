import { RiskIndicators } from "@/lib/forex/types";
import { VIX_RISK_ON, VIX_RISK_OFF } from "@/lib/forex/config";
import { ui, signText, fmtPct } from "./ui";

interface RiskCardProps {
  risk: RiskIndicators;
}

const REGIME = {
  "risk-on":  { label: "RISK-ON",    cls: "text-[#3DD68C] border-[#3DD68C]/40 bg-[#3DD68C]/10" },
  neutral:    { label: "NEVTRALNO",  cls: "text-[#9AA3AE] border-white/15 bg-white/[0.04]" },
  "risk-off": { label: "RISK-OFF",   cls: "text-[#FF6B7E] border-[#FF6B7E]/40 bg-[#FF6B7E]/10" },
  unknown:    { label: "NI PODATKA", cls: "text-[#5C6470] border-white/10 bg-white/[0.02]" },
} as const;

export default function RiskCard({ risk }: RiskCardProps) {
  const regime = REGIME[risk.vix.available ? risk.vix.sentiment : "unknown"];
  const items = [
    // VIX gor = strah → rdeče (invert)
    { label: "VIX", desc: "Strah · volatilnost", d: risk.vix, digits: 2, invert: true },
    { label: "DXY", desc: "Dollar Index", d: risk.dxy, digits: 2, invert: false },
    { label: "S&P 500", desc: "Delniški trg", d: risk.spx, digits: 0, invert: false },
  ];

  return (
    <div className={`${ui.panel} flex flex-col gap-4 h-full`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className={ui.title}>Risk Sentiment</h3>
          <p className={ui.sub}>Globalni trgi · Yahoo Finance</p>
        </div>
        <span className={`font-mono text-[10px] font-bold tracking-[0.14em] px-2.5 py-1 rounded border whitespace-nowrap ${regime.cls}`}>
          {regime.label}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {items.map(({ label, desc, d, digits, invert }) => (
          <div key={label} className={`${ui.inner} flex items-center justify-between px-3 py-2.5`}>
            <div>
              <span className="font-mono text-[11px] font-bold text-[#E8EAEC] block">{label}</span>
              <span className="text-[9px] text-[#5C6470]">{desc}</span>
            </div>
            <div className="text-right">
              <span className="font-mono text-[14px] font-bold text-[#E8EAEC] block">
                {d.available ? d.value.toFixed(digits) : "—"}
              </span>
              <span className={`font-mono text-[10px] font-bold ${d.available ? signText(d.change, invert) : "text-[#5C6470]"}`}>
                {d.available ? fmtPct(d.change) : "ni podatka"}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className={`${ui.note} mt-auto`}>
        VIX &lt; {VIX_RISK_ON} = risk-on (AUD, NZD, CAD krepijo) · VIX ≥ {VIX_RISK_OFF} = risk-off (JPY, CHF, USD krepijo)
      </p>
    </div>
  );
}
