import React from "react";
import type { EconomicIndicator, RiskIndicators } from "@/lib/forex/types";
import {
  computeCurrencyStrength, computePairBias, computeGoldBias,
  getVerdict, type StrengthResult,
} from "@/lib/forex/bias-engine";
import { CURRENCY_CODES as CURRENCIES } from "@/lib/forex/config";

interface TradeBiasCardProps {
  indicatorsData: Record<string, EconomicIndicator[]>;
  ratesData: { rates: Array<{ currency: string; rate: number }> };
  riskData: RiskIndicators;
}

function ScoreSegments({ score }: { score: number }) {
  const cells = [];
  for (let i = -5; i <= 5; i++) {
    if (i === 0) {
      cells.push(<span key="c" className="inline-block w-[2px] h-[14px] bg-[#3A4048] rounded-sm mx-[1px]" />);
      continue;
    }
    const filled = (score > 0 && i > 0 && i <= score) || (score < 0 && i < 0 && i >= score);
    cells.push(
      <span key={i} className={`inline-block w-[17px] h-[8px] rounded-[2px] ${filled ? (score > 0 ? "bg-[#3DD68C] shadow-[0_0_6px_rgba(61,214,140,0.4)]" : "bg-[#FF6B7E] shadow-[0_0_6px_rgba(255,107,126,0.4)]") : "bg-[#22262C]"}`} />
    );
  }
  return <div className="flex items-center gap-[3px]">{cells}</div>;
}

function MiniBar({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-[2px]">
      {([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5] as number[]).map((i) => {
        const filled = (score > 0 && i > 0 && i <= score) || (score < 0 && i < 0 && i >= score);
        return <span key={i} className={`inline-block w-[9px] h-[5px] rounded-[1px] ${filled ? (score > 0 ? "bg-[#3DD68C]" : "bg-[#FF6B7E]") : "bg-[#1E2126]"}`} />;
      })}
    </div>
  );
}


export default function TradeBiasCard({ indicatorsData, ratesData, riskData }: TradeBiasCardProps) {
  const strengths = Object.fromEntries(
    CURRENCIES.map((c) => [c, computeCurrencyStrength(c, ratesData, indicatorsData, riskData)])
  ) as Record<string, StrengthResult>;

  const pairDefs = [
    { id: "EUR/USD", base: "EUR", quote: "USD", sub: "Glavni par"         },
    { id: "GBP/USD", base: "GBP", quote: "USD", sub: "Funt / dolar"      },
    { id: "USD/JPY", base: "USD", quote: "JPY", sub: "Carry & safe haven" },
    { id: "AUD/USD", base: "AUD", quote: "USD", sub: "Surovine & risk"    },
    { id: "USD/CAD", base: "USD", quote: "CAD", sub: "Nafta & risk"       },
    { id: "USD/CHF", base: "USD", quote: "CHF", sub: "Varna luka"         },
  ];

  const rows = [
    ...pairDefs.map((p) => ({ ...p, ...computePairBias(p.base, p.quote, strengths, p.id) })),
    { id: "XAU/USD", sub: "Plemenite kovine", ...computeGoldBias(ratesData, indicatorsData, riskData) },
  ];

  return (
    <div className="border border-white/[0.08] rounded-xl bg-[#14161A] overflow-hidden">

      {/* Currency Strength Strip */}
      <div className="px-5 py-3 border-b border-white/[0.06] bg-[#111315]">
        <span className="font-mono text-[9px] tracking-[0.2em] text-[#5C6470] uppercase block mb-3">
          Relativna moč valut · makro score
        </span>
        <div className="flex items-end gap-5 flex-wrap">
          {CURRENCIES.map((c) => {
            const { score } = strengths[c];
            const col = score > 0 ? "text-[#3DD68C]" : score < 0 ? "text-[#FF6B7E]" : "text-[#9AA3AE]";
            return (
              <div key={c} className="flex flex-col items-center gap-[5px]">
                <span className={`font-mono text-[10px] font-bold tracking-[0.08em] ${col}`}>{c}</span>
                <MiniBar score={score} />
                <span className={`font-mono text-[9px] ${col}`}>{score > 0 ? "+" : ""}{score}</span>
              </div>
            );
          })}
          <div className="flex-1 min-w-[180px] ml-2 pb-[2px]">
            <p className="text-[10px] text-[#3A4048] leading-relaxed">
              Score = realne obresti + CB ton (ForexAI srednjeročni) + zaposlovanje + risk sentiment
              <br />
              Pair bias = strength(baza) − strength(kvota)
            </p>
          </div>
        </div>
      </div>

      {/* Pair rows */}
      {rows.map((row, idx) => {
        const verdict = getVerdict(row.score);
        const verdictColor = row.score > 0 ? "text-[#3DD68C]" : row.score < 0 ? "text-[#FF6B7E]" : "text-[#9AA3AE]";
        return (
          <div
            key={row.id}
            className={`group grid gap-5 px-5 py-[14px] transition-colors hover:bg-white/[0.02] ${idx < rows.length - 1 ? "border-b border-white/[0.06]" : ""}`}
            style={{ gridTemplateColumns: "160px 1fr 110px minmax(0,1fr)" }}
          >
            <div className="flex flex-col justify-center min-w-0">
              <b className="text-[14px] font-bold tracking-[0.04em] text-[#E8EAEC]">{row.id}</b>
              <span className="text-[9px] tracking-[0.2em] text-[#5C6470] font-semibold uppercase mt-0.5">{row.sub}</span>
            </div>
            <div className="flex items-center"><ScoreSegments score={row.score} /></div>
            <div className="flex flex-col justify-center">
              <span className={`font-mono text-[10px] font-bold tracking-[0.12em] ${verdictColor}`}>{verdict.text}</span>
              <span className="font-mono text-[10px] text-[#5C6470] font-medium">{row.score > 0 ? "+" : ""}{row.score}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 items-center">
              {row.signals.slice(0, 4).map((tag, i) => (
                <span key={i} className={`font-mono text-[9px] font-semibold tracking-[0.05em] px-[7px] py-[3px] rounded-[3px] border whitespace-nowrap ${tag.positive ? "text-[#3DD68C] border-[rgba(61,214,140,0.25)] bg-[rgba(61,214,140,0.06)]" : "text-[#FF6B7E] border-[rgba(255,107,126,0.25)] bg-[rgba(255,107,126,0.06)]"}`}>
                  {tag.positive ? "+" : "−"} {tag.label}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
