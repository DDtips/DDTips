"use client";
import { useState } from "react";
import Link from "next/link";
import PorociloOkno from "../analize/PorociloOkno";

type Mapa = { mapa: string; porocila: { datoteka: string; naslov: string }[] };

/** Najnovejše poročilo ekipe z grafi (FX Analyses) ali novicami (FX News & Fundamentals) kar na strani. */
export default function AnalizaPorociloCard({ mape }: { mape: Mapa[] }) {
  const zadnja = mape.find((m) => m.porocila.some((p) => p.datoteka === "fx-analyses.html")) ?? mape[0];
  const [izbrano, setIzbrano] = useState("fx-analyses.html");
  if (!zadnja) return <p className="text-[12px] text-[#6B7380]">Še ni poročil.</p>;
  const glavna = zadnja.porocila.filter((p) => p.datoteka.startsWith("fx-"));
  const flash = mape.flatMap((m) => m.porocila.filter((p) => !p.datoteka.startsWith("fx-")).map((p) => ({ ...p, mapa: m.mapa }))).slice(0, 6);
  const p = zadnja.porocila.find((x) => x.datoteka === izbrano) ?? glavna[0] ?? zadnja.porocila[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {glavna.map((x) => (
          <button key={x.datoteka} onClick={() => setIzbrano(x.datoteka)}
            className={`px-3 py-1.5 rounded-lg border text-[12px] font-bold ${p?.datoteka === x.datoteka ? "border-[#E8B05C]/60 bg-[#E8B05C]/10 text-[#E8B05C]" : "border-white/[0.08] text-[#9AA3AE] hover:border-white/20"}`}>
            {x.datoteka === "fx-analyses.html" ? "📈 Analiza z grafi in idejami" : "📰 Novice in fundamenti"}
          </button>
        ))}
        <Link href="/forex/analize" className="text-[11px] text-[#8fb0ff] hover:text-white ml-auto">vsa poročila in prejšnji dnevi →</Link>
      </div>
      {flash.length > 0 && (
        <div className="flex flex-wrap gap-1.5 text-[10.5px]">
          <span className="text-[#5C6470] self-center">Kratka poročila ob objavah:</span>
          {flash.map((f) => (
            <Link key={f.mapa + f.datoteka} href={`/forex/analize?mapa=${f.mapa}&p=${f.datoteka}`} className="px-2 py-0.5 rounded border border-white/[0.08] text-[#C6CAD1] hover:border-white/25">
              {f.naslov.replace(/^News Flash\s*–\s*/, "⚡ ")}
            </Link>
          ))}
        </div>
      )}
      {p && <PorociloOkno src={`/forexai/${zadnja.mapa}/${p.datoteka}`} naslov={p.naslov} />}
    </div>
  );
}
