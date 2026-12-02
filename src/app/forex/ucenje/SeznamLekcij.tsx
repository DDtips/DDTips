"use client";
import Link from "next/link";
import { usePrebrane } from "./prebrane";

type L = { n: number; naslov: string; modul: string };

/** Moduli kot zložljivi bloki; trenutni modul je odprt. Prikaže napredek (prebrane lekcije). */
export default function SeznamLekcij({ lekcije, izbrana, danes }: { lekcije: L[]; izbrana?: number; danes: number }) {
  const { prebrane } = usePrebrane();
  const moduli = Array.from(new Set(lekcije.map((l) => l.modul)));
  const vseh = lekcije.length;
  const prebranih = lekcije.filter((l) => prebrane.has(l.n)).length;

  return (
    <div className="flex flex-col gap-3">
      <div className="fx-panel p-4">
        <div className="flex items-baseline justify-between">
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#6B7380] font-semibold">Tvoj napredek</span>
          <span className="font-mono text-[13px] text-[#E8EAEC]">{prebranih}<span className="text-[#5C6470]"> / {vseh}</span></span>
        </div>
        <div className="mt-2.5 h-2 rounded-full bg-white/[0.06] overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-[#3DD68C] to-[#8BF0C0] transition-all" style={{ width: `${vseh ? (prebranih / vseh) * 100 : 0}%` }} />
        </div>
      </div>

      {moduli.map((m) => {
        const vModulu = lekcije.filter((l) => l.modul === m);
        const [crka, ...ime] = m.split(" – ");
        const odprt = vModulu.some((l) => l.n === izbrana);
        const pModul = vModulu.filter((l) => prebrane.has(l.n)).length;
        return (
          <details key={m} open={odprt} className="group fx-panel overflow-hidden">
            <summary className="list-none cursor-pointer flex items-center gap-3 px-4 py-3 hover:bg-white/[0.02] [&::-webkit-details-marker]:hidden">
              <span className={`grid place-items-center w-9 h-9 rounded-xl text-[15px] font-black shrink-0 ${odprt ? "bg-gradient-to-br from-[#F5D29B] to-[#E8B05C] text-[#1a1306]" : "bg-white/[0.06] text-[#C6CAD1]"}`}>{crka}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-semibold text-[#E8EAEC] leading-tight">{ime.join(" – ") || m}</span>
                <span className="block text-[11.5px] text-[#6B7380] mt-0.5">{pModul} / {vModulu.length} prebranih</span>
              </span>
              <span className="text-[#6B7380] text-[12px] transition-transform group-open:rotate-90">▶</span>
            </summary>
            <div className="flex flex-col gap-0.5 px-2 pb-2">
              {vModulu.map((l) => {
                const akt = izbrana === l.n;
                const prebr = prebrane.has(l.n);
                return (
                  <Link
                    key={l.n}
                    href={`/forex/ucenje?n=${l.n}`}
                    className={`flex items-start gap-2.5 px-2.5 py-2 rounded-xl text-[13.5px] leading-snug transition-colors ${
                      akt ? "bg-[#E8B05C]/[0.12] text-[#F5D29B] shadow-[inset_0_0_0_1px_rgba(232,176,92,0.3)]" : "text-[#C6CAD1] hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span className={`grid place-items-center w-6 h-6 rounded-full text-[10.5px] font-mono shrink-0 mt-[-1px] ${
                      prebr ? "bg-[#3DD68C]/15 text-[#3DD68C]" : akt ? "bg-[#E8B05C]/20 text-[#E8B05C]" : "bg-white/[0.05] text-[#7A828E]"
                    }`}>
                      {prebr ? "✓" : l.n}
                    </span>
                    <span className="min-w-0">
                      {l.naslov}
                      {l.n === danes && <span className="ml-1.5 text-[10.5px] px-1.5 py-0.5 rounded-full bg-[#3DD68C]/15 text-[#3DD68C] align-middle">danes</span>}
                    </span>
                  </Link>
                );
              })}
            </div>
          </details>
        );
      })}
    </div>
  );
}
