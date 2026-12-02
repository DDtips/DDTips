import type { RiskIndicators } from "@/lib/forex/types";
import { VIX_RISK_ON, VIX_RISK_OFF } from "@/lib/forex/config";

interface ForexSubHeaderProps {
  risk: RiskIndicators;
}

function MetricItem({
  label,
  value,
  change,
  invertColor = false,
}: {
  label: string;
  value: string;
  change: number;
  invertColor?: boolean;
}) {
  const isUp = change > 0;
  const good = invertColor ? !isUp : isUp;
  const pill = change === 0
    ? "text-[#878E99] bg-white/[0.04]"
    : good ? "text-[#3DD68C] bg-[#3DD68C]/10" : "text-[#FF6B7E] bg-[#FF6B7E]/10";

  return (
    <div className="flex items-center gap-3 shrink-0 pr-6 border-r border-white/[0.06] last:border-r-0">
      <span className="text-[10px] tracking-[0.18em] text-[#6B7380] font-semibold">{label}</span>
      <span className="font-mono text-[15px] font-semibold text-white tabular-nums">{value}</span>
      {change !== 0 && (
        <span className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md tabular-nums ${pill}`}>
          {isUp ? "▲" : "▼"} {Math.abs(change).toFixed(2)}%
        </span>
      )}
    </div>
  );
}

export default function ForexSubHeader({ risk }: ForexSubHeaderProps) {
  const { vix, dxy, spx } = risk;
  const noVix = !vix.available;
  const isRiskOff = vix.sentiment === "risk-off";
  const isRiskOn = vix.sentiment === "risk-on";

  const regimeDesc = noVix
    ? "VIX trenutno ni dosegljiv (Yahoo Finance) — tržnega režima ni mogoče določiti."
    : isRiskOff
    ? `VIX nad ${VIX_RISK_OFF} — kapital beži v varne luke (USD, JPY, CHF, zlato). Carry pozicije se zapirajo.`
    : isRiskOn
    ? `VIX pod ${VIX_RISK_ON} — stabilen trg. Kapital išče višje donose, carry pozicije ugodne.`
    : "Trg je v nevtralnem območju. Ni jasnega usmerjenega premika.";

  const nOk = [vix, dxy, spx].filter((x) => x.available).length;
  const status =
    nOk === 3 ? { text: "LIVE", cls: "text-[#3DD68C] border-[rgba(61,214,140,0.3)]", dot: "bg-[#3DD68C] shadow-[0_0_8px_rgba(61,214,140,0.8)]" }
    : nOk > 0 ? { text: "DELNO", cls: "text-[#E8B05C] border-[rgba(232,176,92,0.3)]", dot: "bg-[#E8B05C]" }
    : { text: "BREZ PODATKOV", cls: "text-[#FF6B7E] border-[rgba(255,107,126,0.3)]", dot: "bg-[#FF6B7E]" };

  const today = new Date().toLocaleDateString("sl-SI", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const todayFormatted = today.charAt(0).toUpperCase() + today.slice(1);

  const ton = noVix
    ? { txt: "text-[#9AA3AE]", ring: "border-white/[0.1]", bg: "from-white/[0.04]", dot: "bg-[#9AA3AE]", label: "? NI PODATKA" }
    : isRiskOff
    ? { txt: "text-[#FF6B7E]", ring: "border-[#FF6B7E]/35", bg: "from-[#FF6B7E]/[0.10]", dot: "bg-[#FF6B7E]", label: "RISK-OFF" }
    : isRiskOn
    ? { txt: "text-[#3DD68C]", ring: "border-[#3DD68C]/35", bg: "from-[#3DD68C]/[0.08]", dot: "bg-[#3DD68C]", label: "RISK-ON" }
    : { txt: "text-[#9AA3AE]", ring: "border-white/[0.12]", bg: "from-white/[0.04]", dot: "bg-[#9AA3AE]", label: "NEVTRALNO" };

  return (
    <div className="max-w-[1500px] mx-auto px-3 md:px-6 pt-5">
      <div className="fx-panel overflow-hidden">
        {/* Tržni trak */}
        <div className="flex items-center justify-between gap-6 px-5 py-3.5 border-b border-white/[0.05]">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            <MetricItem label="VIX" value={vix.available ? vix.value.toFixed(2) : "—"} change={vix.available ? vix.change : 0} invertColor />
            <MetricItem label="DXY" value={dxy.available ? dxy.value.toFixed(2) : "—"} change={dxy.available ? dxy.change : 0} />
            <MetricItem label="S&P 500" value={spx.available ? spx.value.toFixed(0) : "—"} change={spx.available ? spx.change : 0} />
          </div>
          <div className="flex items-center gap-3.5 shrink-0">
            <span className="text-[12px] text-[#878E99] hidden lg:block">{todayFormatted}</span>
            <span
              title={nOk === 3 ? "VIX, DXY in S&P 500 osveženi (predpomnilnik do 5 min)" : "Del tržnih podatkov ni dosegljiv"}
              className={`flex items-center gap-1.5 text-[9px] tracking-[0.25em] font-bold border px-2.5 py-[5px] rounded-full ${status.cls}`}
            >
              <span className="relative flex w-1.5 h-1.5">
                {nOk === 3 && <span className="absolute inset-0 rounded-full bg-[#3DD68C] animate-ping opacity-60" />}
                <span className={`relative w-1.5 h-1.5 rounded-full ${status.dot}`} />
              </span>
              {status.text}
            </span>
          </div>
        </div>

        {/* Tržni režim */}
        <div className={`flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-5 py-3 bg-gradient-to-r ${ton.bg} to-transparent`}>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-[10px] tracking-[0.22em] text-[#6B7380] font-semibold">TRŽNI REŽIM</span>
            <span className={`flex items-center gap-2 font-mono text-[12px] font-bold tracking-[0.16em] border px-3 py-1 rounded-full ${ton.txt} ${ton.ring}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${ton.dot}`} />
              {ton.label}
            </span>
          </div>
          <span className="text-[12.5px] text-[#C6CAD1] leading-snug">{regimeDesc}</span>
        </div>
      </div>
    </div>
  );
}
