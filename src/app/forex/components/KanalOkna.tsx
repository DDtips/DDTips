"use client";
import React, { useState } from "react";

type Okno = { id: string; naslov: string; opis: string; ikona: string; barva: string; vsebina: React.ReactNode };

/** Tri ločena okna (analiza ekipe · analiza mentorja · primerjava) – vsako odpreš ali zapreš posebej. */
export default function KanalOkna({ okna, privzeto }: { okna: Okno[]; privzeto?: string }) {
  const [odprta, setOdprta] = useState<string[]>(privzeto ? [privzeto] : []);
  const preklopi = (id: string) => setOdprta((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {okna.map((o) => {
          const on = odprta.includes(o.id);
          return (
            <button key={o.id} onClick={() => preklopi(o.id)}
              className={`text-left rounded-xl border p-4 transition-all ${on ? "bg-white/[0.04]" : "bg-[#14161A] hover:bg-white/[0.03]"}`}
              style={{ borderColor: on ? o.barva : "rgba(255,255,255,0.08)" }}>
              <span className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-bold" style={{ color: on ? o.barva : "#E8EAEC" }}>{o.ikona} {o.naslov}</span>
                <span className="text-[11px] text-[#6B7380]">{on ? "▾ zapri" : "▸ odpri"}</span>
              </span>
              <span className="block text-[11px] text-[#6B7380] mt-1">{o.opis}</span>
            </button>
          );
        })}
      </div>
      {okna.filter((o) => odprta.includes(o.id)).map((o) => (
        <section key={o.id} className="rounded-xl border bg-[#14161A] p-4 md:p-5" style={{ borderColor: o.barva + "55" }}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[15px] font-bold" style={{ color: o.barva }}>{o.ikona} {o.naslov}</h2>
            <button onClick={() => preklopi(o.id)} className="text-[11px] text-[#6B7380] hover:text-white">✕ zapri</button>
          </div>
          {o.vsebina}
        </section>
      ))}
      {odprta.length === 0 && <p className="text-[12px] text-[#5C6470] text-center py-4">Izberi, kaj želiš odpreti. Odpreš lahko eno ali vse tri hkrati.</p>}
    </div>
  );
}
