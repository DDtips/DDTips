import { CentralBankRate } from "@/lib/forex/types";
import { fmtDate, isStale, STALE_DAYS } from "@/lib/forex/stale";
import { ui, signText, fmtPct } from "./ui";

interface RatesCardProps {
  rates: CentralBankRate[];
  differentials: Record<string, number>;
}

export default function RatesCard({ rates, differentials }: RatesCardProps) {
  return (
    <div className={`${ui.panel} flex flex-col gap-5 h-full`}>
      <div>
        <h3 className={ui.title}>Obrestne mere</h3>
        <p className={ui.sub}>Politike centralnih bank · FRED</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        {rates.map((rate) => {
          const stale = rate.source !== "fallback" && isStale(rate.lastUpdate, STALE_DAYS.rates);
          return (
            <div key={rate.currency} className={`${ui.inner} p-3`}>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[14px]">{rate.flag}</span>
                <span className="font-mono text-[11px] font-bold text-[#E8EAEC]">{rate.currency}</span>
                <span className="text-[9px] text-[#5C6470] uppercase tracking-[0.1em]">{rate.bank}</span>
              </div>
              <div className="font-mono text-[20px] font-bold text-[#E8EAEC] leading-none">
                {rate.rate.toFixed(2)}<span className="text-[12px] text-[#5C6470] ml-0.5">%</span>
              </div>
              {rate.source === "fallback" ? (
                <div className="text-[9px] font-bold text-[#E8B05C] mt-1.5">⚠ vpisana vrednost</div>
              ) : (
                <div
                  className={`text-[9px] font-mono mt-1.5 ${stale ? "text-[#E8B05C] font-bold" : "text-[#3A4048]"}`}
                  title={stale ? `Podatek je starejši od ${STALE_DAYS.rates} dni – morda ne odraža zadnje odločitve` : undefined}
                >
                  {stale ? "⚠ " : ""}{fmtDate(rate.lastUpdate)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div>
        <p className={`${ui.label} mb-2`}>Obrestni diferenciali (baza − kvota)</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {Object.entries(differentials).map(([pair, diff]) => (
            <div key={pair} className={`${ui.inner} flex items-center justify-between px-3 py-2`}>
              <span className="font-mono text-[11px] font-bold text-[#C6CAD1]">{pair}</span>
              <span className={`font-mono text-[12px] font-bold ${signText(diff)}`}>{fmtPct(diff)}</span>
            </div>
          ))}
        </div>
        <p className={`${ui.note} mt-3`}>
          Pozitivna razlika = bazna valuta ima višje obresti (običajno bullish bias, carry v prid bazi)
        </p>
      </div>
    </div>
  );
}
