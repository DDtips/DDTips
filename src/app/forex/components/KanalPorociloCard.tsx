"use client";
import { useState } from "react";
import PorociloOkno from "../analize/PorociloOkno";

type Mapa = { mapa: string; porocila: { datoteka: string; naslov: string }[] };

/** Poročilo enega kanala (FX News, FX Analyses ali FX Research): najnovejše, z izbiro prejšnjih dni. */
export default function KanalPorociloCard({ mape, datoteka, prazno }: { mape: Mapa[]; datoteka: string; prazno: string }) {
  const izbire = mape.flatMap((m) => m.porocila.filter((p) => p.datoteka === datoteka).map((p) => ({ mapa: m.mapa, naslov: p.naslov })));
  const [i, setI] = useState(0);
  if (!izbire.length) return <div className="fx-panel p-5 text-[12.5px] text-[#878E99]">{prazno}</div>;
  const iz = izbire[Math.min(i, izbire.length - 1)];
  return (
    <div className="flex flex-col gap-2">
      {izbire.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-[#5C6470] mr-1">Poročilo:</span>
          {izbire.slice(0, 8).map((x, k) => (
            <button key={x.mapa} onClick={() => setI(k)}
              className={`px-2.5 py-1 rounded-lg border text-[11px] ${k === i ? "border-[#E8B05C]/60 bg-[#E8B05C]/10 text-[#E8B05C]" : "border-white/[0.08] text-[#9AA3AE] hover:border-white/20"}`}>
              {k === 0 ? "najnovejše · " : ""}{x.mapa.replace(/^\d{4}-(\d\d)-(\d\d)/, (_, m, d) => `${+d}. ${+m}.`).replace(/-/g, " ")}
            </button>
          ))}
        </div>
      )}
      <PorociloOkno src={`/forexai/${iz.mapa}/${datoteka}`} naslov={iz.naslov} />
    </div>
  );
}
