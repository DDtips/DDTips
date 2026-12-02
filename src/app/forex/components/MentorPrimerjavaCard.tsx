"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Markdown from "./Markdown";

type V = { id: string; datum: string; naslov: string; povzetek: string; primerjava: string };

/** Mentor proti ekipi: slovenski povzetek mentorjeve analize in primerjava z agenti. Vidi samo lastnik. */
export default function MentorPrimerjavaCard({ kompaktno = false, kanal, prikaz = "oboje", brezOkvirja = false }: { kompaktno?: boolean; kanal?: "novice" | "analize" | "research"; prikaz?: "oboje" | "mentor" | "primerjava"; brezOkvirja?: boolean }) {
  const [vrst, setVrst] = useState<V[] | null>(null);
  const [skrij, setSkrij] = useState(false);
  const [izbran, setIzbran] = useState(0);
  const [napaka, setNapaka] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      const r = await fetch("/api/forex/mentor-pregled", { headers: { authorization: `Bearer ${data.session?.access_token ?? ""}` } });
      if (r.status === 401 || r.status === 403) { setSkrij(true); return; }
      const d = await r.json();
      if (d.napaka) setNapaka(d.napaka);
      setVrst(((d.vrstice ?? []) as V[]).filter((x) => !kanal || x.naslov.startsWith(`[${kanal}]`)).map((x) => ({ ...x, naslov: x.naslov.replace(/^\[\w+\]\s*/, "") })));
    })().catch(() => setSkrij(true));
  }, []);

  if (skrij) return null;
  const v = vrst?.[izbran];

  return (
    <section className={brezOkvirja ? "" : "fx-panel border border-[#C792EA]/30 p-4 md:p-5"}>
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
        {brezOkvirja ? <span className="text-[11px] text-[#C792EA]">🔒 vidiš samo ti{v ? ` · ${v.naslov}` : ""}</span> : <div>
          <h2 className="text-[14px] font-bold text-[#E8EAEC]">Mentor proti ekipi{kanal ? ` · ${({ novice: "novice", analize: "analiza trga", research: "research" } as const)[kanal]}` : ""} <span className="text-[10px] font-normal text-[#C792EA] ml-1">🔒 vidiš samo ti</span></h2>
          <p className="text-[11px] text-[#6B7380] mt-0.5">Kaj pravi mentor (povzetek v slovenščini) in kje se z agenti strinjata ali ne. Pošlji mi njegovo analizo in se pojavi tu.</p>
        </div>}
        {vrst && vrst.length > 1 && (
          <select value={izbran} onChange={(e) => setIzbran(+e.target.value)} className="bg-black/30 border border-white/[0.1] rounded-lg px-2 py-1 text-[11px] text-[#C6CAD1]">
            {vrst.map((x, i) => <option key={x.id} value={i}>{x.naslov.slice(0, 60)}</option>)}
          </select>
        )}
      </div>

      {vrst === null ? <p className="text-[12px] text-[#5C6470]">Nalagam…</p>
        : !v ? <p className="text-[12px] text-[#6B7380]">{napaka?.includes("forex_mentor") ? "Tabela v Supabase še ni ustvarjena." : kanal ? `Še ni mentorjeve objave iz tega kanala. Kopiraj jo v Discordu in v Terminalu napiši mentor-${kanal}.` : "Še ni mentorjevih analiz. Prilepi mi jo v klepet in jo dodam."}</p>
        : (
          <div className={kompaktno || prikaz !== "oboje" ? "" : "grid grid-cols-1 xl:grid-cols-2 gap-5"}>
            {prikaz !== "primerjava" && <div>
              <p className="text-[10px] uppercase tracking-[0.12em] text-[#C792EA] mb-1">Kaj pravi mentor · {v.datum}</p>
              <Markdown md={kompaktno ? v.povzetek.slice(0, 900) + (v.povzetek.length > 900 ? " …" : "") : v.povzetek} />
            </div>}
            {!kompaktno && prikaz !== "mentor" && (
              <div>
                <p className="text-[10px] uppercase tracking-[0.12em] text-[#E8B05C] mb-1">Primerjava z ekipo</p>
                <Markdown md={v.primerjava || "Primerjava še ni pripravljena – naredi jo naslednji zagon ekipe."} />
              </div>
            )}
          </div>
        )}
    </section>
  );
}
