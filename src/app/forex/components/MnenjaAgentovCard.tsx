"use client";
import { useState } from "react";
import Markdown from "./Markdown";
import { ocenaPoDomace, idejaPoDomace } from "@/lib/forex/podomace";

type Agent = { kratica: string; agent: string; opis: string; naslov: string; razdelek: string; povzetek: string; datoteka: string };
type Ocena = { ideja: string; ocena: string; ugovor: string };

const BARVA: Record<string, string> = {
  FA: "#8fb0ff", SA: "#c084fc", TA: "#E8B05C", RC: "#3DD68C", IA: "#FF6B7E",
};

function barvaOcene(o: string) {
  const s = o.toUpperCase();
  if (s.startsWith("NE PODPIRAM") || s.includes("BLOKADA")) return "text-[#FF6B7E] border-[#FF6B7E]/30 bg-[#FF6B7E]/10";
  if (s.includes("ZADRŽK")) return "text-[#E8B05C] border-[#E8B05C]/30 bg-[#E8B05C]/10";
  if (s.includes("PODPIRAM")) return "text-[#3DD68C] border-[#3DD68C]/30 bg-[#3DD68C]/10";
  return "text-[#9AA3AE] border-white/10 bg-white/[0.04]";
}

export default function MnenjaAgentovCard({ datum, agenti, ocene }: { datum: string; agenti: (Agent & { po_domace?: string })[]; ocene: Ocena[] }) {
  const [izbran, setIzbran] = useState(agenti[0]?.kratica ?? "");
  const [odprto, setOdprto] = useState(false);
  const [celota, setCelota] = useState<Record<string, string>>({});
  const [nalagam, setNalagam] = useState(false);
  const a = agenti.find((x) => x.kratica === izbran);

  const odpri = async () => {
    if (!a || celota[a.kratica]) return;
    setNalagam(true);
    try {
      const t = await fetch(a.datoteka).then((r) => r.text());
      setCelota((c) => ({ ...c, [a.kratica]: t }));
    } finally { setNalagam(false); }
  };

  return (
    <div className="p-5 rounded-xl bg-[#14161A] border border-white/[0.08] flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]">Mnenja agentov</h3>
          <p className="text-[10px] text-[#5C6470] mt-0.5">Vsak agent posebej – kje se strinjajo in kje ne · delovni zapisi {datum}</p>
        </div>
      </div>

      {ocene.length > 0 && (
        <div>
          <p className="text-[9px] uppercase tracking-[0.14em] text-[#5C6470] mb-2">Ali se neodvisni analitik strinja z idejo?</p>
          <div className="flex flex-col gap-1.5">
            {ocene.map((o) => (
              <div key={o.ideja} className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="text-[#E8EAEC] w-[300px] shrink-0">{idejaPoDomace(o.ideja)}</span>
                <span title={o.ugovor} className={`px-2 py-0.5 rounded border text-[10px] font-bold ${barvaOcene(o.ocena)}`}>{ocenaPoDomace(o.ocena).besedilo}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <button onClick={() => setOdprto((v) => !v)} className="self-start text-[11px] text-[#8fb0ff] hover:text-white">
        {odprto ? "▾ Skrij podrobnosti agentov" : "▸ Podrobnosti posameznih agentov (za napredne)"}
      </button>
      {odprto && <>
      <div className="flex flex-wrap gap-1.5">
        {agenti.map((x) => (
          <button
            key={x.kratica}
            onClick={() => setIzbran(x.kratica)}
            className={`px-3 py-1.5 rounded-lg border text-[11px] font-bold ${izbran === x.kratica ? "bg-white/[0.06] text-white" : "text-[#878E99] border-white/[0.06] hover:text-white"}`}
            style={{ borderColor: izbran === x.kratica ? BARVA[x.kratica] : undefined }}
          >
            <span style={{ color: BARVA[x.kratica] }}>●</span> {x.opis}
          </button>
        ))}
      </div>

      {a && (
        <div className="rounded-lg bg-[#111315] border border-white/[0.05] p-4">
          {a.po_domace && <p className="text-[12px] text-[#E8EAEC] mb-3 leading-relaxed"><b>Po domače:</b> {a.po_domace}</p>}
          <p className="text-[10px] text-[#5C6470] mb-2">{a.naslov} · razdelek »{a.razdelek}«</p>
          <Markdown md={celota[a.kratica] ?? a.povzetek} majhno />
          <div className="mt-3 flex gap-3">
            {!celota[a.kratica] ? (
              <button onClick={odpri} className="text-[11px] text-[#8fb0ff] hover:text-white">{nalagam ? "Nalagam…" : "Preberi celoten zapis →"}</button>
            ) : (
              <button onClick={() => setCelota((c) => { const n = { ...c }; delete n[a.kratica]; return n; })} className="text-[11px] text-[#8fb0ff] hover:text-white">← Samo povzetek</button>
            )}
          </div>
        </div>
      )}
      </>}
    </div>
  );
}
