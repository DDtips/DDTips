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
  const upColor = invertColor ? "text-[#FF6B7E]" : "text-[#3DD68C]";
  const downColor = invertColor ? "text-[#3DD68C]" : "text-[#FF6B7E]";
  const changeColor = isUp ? upColor : downColor;

  return (
    <div className="flex items-baseline gap-2">
      <span className="text-[10px] tracking-[0.2em] text-[#5C6470] font-semibold">{label}</span>
      <span className="font-mono text-[13px] font-semibold text-white">{value}</span>
      {change !== 0 && (
        <span className={`font-mono text-[11px] ${changeColor}`}>
          {isUp ? "+" : ""}{change.toFixed(2)}%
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

  return (
    <>
      {/* Metrics Bar */}
      <div className="flex items-center justify-between gap-6 px-7 border-b border-white/[0.08] bg-[#0E0F11]/95 backdrop-blur-sm" style={{ height: 58 }}>
        <div className="flex items-baseline gap-2.5 shrink-0">
          <b className="text-[15px] tracking-[0.14em] font-bold text-white">DDTIPS</b>
          <span className="text-[10px] tracking-[0.3em] text-[#878E99] font-medium hidden sm:block">FOREX TERMINAL</span>
        </div>

        <div className="hidden md:flex items-center gap-7">
          <MetricItem
            label="VIX"
            value={vix.available ? vix.value.toFixed(2) : "—"}
            change={vix.available ? vix.change : 0}
            invertColor
          />
          <MetricItem
            label="DXY"
            value={dxy.available ? dxy.value.toFixed(2) : "—"}
            change={dxy.available ? dxy.change : 0}
          />
          <MetricItem
            label="S&P 500"
            value={spx.available ? spx.value.toFixed(0) : "—"}
            change={spx.available ? spx.change : 0}
          />
        </div>

        <div className="flex items-center gap-3.5 shrink-0">
          <span className="text-[11px] text-[#878E99] tracking-[0.06em] hidden lg:block">
            {todayFormatted}
          </span>
          <span
            title={nOk === 3 ? "VIX, DXY in S&P 500 osveženi (predpomnilnik do 5 min)" : "Del tržnih podatkov ni dosegljiv"}
            className={`flex items-center gap-1.5 text-[9px] tracking-[0.25em] font-bold border px-2.5 py-[5px] rounded-full ${status.cls}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
            {status.text}
          </span>
        </div>
      </div>

      {/* Regime Banner */}
      <div
        className={`flex items-center gap-4 px-7 py-3.5 border-b ${
          isRiskOff
            ? "bg-[rgba(255,107,126,0.08)] border-[rgba(255,107,126,0.2)]"
            : isRiskOn
            ? "bg-[rgba(61,214,140,0.06)] border-[rgba(61,214,140,0.18)]"
            : "bg-[rgba(255,255,255,0.02)] border-white/[0.08]"
        }`}
      >
        <span className="text-[10px] tracking-[0.28em] text-[#878E99] font-semibold whitespace-nowrap">
          TRŽNI REŽIM
        </span>
        <span
          className={`font-mono text-[13px] font-bold tracking-[0.18em] border px-3.5 py-[7px] rounded-[4px] whitespace-nowrap ${
            isRiskOff
              ? "text-[#FF6B7E] border-[rgba(255,107,126,0.45)] bg-[rgba(255,107,126,0.08)]"
              : isRiskOn
              ? "text-[#3DD68C] border-[rgba(61,214,140,0.45)] bg-[rgba(61,214,140,0.08)]"
              : "text-[#9AA3AE] border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.04)]"
          }`}
        >
          {noVix ? "? NI PODATKA" : isRiskOff ? "⚠ RISK-OFF" : isRiskOn ? "✓ RISK-ON" : "◦ NEUTRAL"}
        </span>
        <span className="text-[13px] text-[#C6CAD1] leading-snug hidden sm:block">{regimeDesc}</span>
      </div>
    </>
  );
}
