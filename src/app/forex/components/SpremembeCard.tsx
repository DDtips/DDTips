import { FOREXAI } from "@/lib/forex/forexai";
import Markdown from "./Markdown";

/** Kaj se je spremenilo: dnevnik sestavljank, sprotne ocene ob novicah in spremembe sistema. */
export default function SpremembeCard() {
  const sp = FOREXAI.spremembe;
  const novice = FOREXAI.novice_pomembne ?? [];
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
      <div className="p-5 fx-panel flex flex-col gap-3">
        <h3 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]">Kaj se je spremenilo v zgodbah</h3>
        {!sp?.sestavljanke.length && !sp?.ocene.length && <p className="text-[12px] text-[#878E99]">Zaenkrat brez sprememb.</p>}
        {sp?.ocene.slice(0, 5).map((o) => (
          <details key={o.mapa + o.datoteka} className="border-t border-white/[0.06] pt-2">
            <summary className="cursor-pointer text-[12.5px] font-semibold text-[#E8B05C]">{o.mapa} · {o.naslov}</summary>
            <div className="mt-2"><Markdown md={o.md.replace(/^#\s+[^\n]*\n/, "")} /></div>
          </details>
        ))}
        {sp?.sestavljanke.slice(0, 15).map((r, i) => (
          <div key={i} className="border-t border-white/[0.06] pt-2 text-[12px]">
            <span className="text-[10.5px] text-[#5C6470]">{r.cas} · {r.instrument}</span>
            <p className="text-[#E8EAEC]">{r.kaj}</p>
            {r.zakaj && <p className="text-[#878E99]">Zakaj: {r.zakaj}</p>}
            {r.vpliv && <p className="text-[#878E99]">Vpliv: {r.vpliv}</p>}
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-5">
        <div className="p-5 fx-panel">
          <h3 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC] mb-2">Pomembni naslovi (samodejno, vsakih 5 min)</h3>
          {!novice.length && <p className="text-[12px] text-[#878E99]">Ni pomembnih naslovov.</p>}
          <ul className="flex flex-col gap-1.5">
            {novice.slice(0, 15).map((n, i) => (
              <li key={i} className="text-[12px] text-[#C9CDD3]">
                <span className="text-[10.5px] text-[#5C6470] mr-2">{(n.cas_slo ?? "").slice(5, 16)} · {n.vir}{n.valute?.length ? ` · ${n.valute.join(",")}` : ""}</span>
                {n.link ? <a href={n.link} target="_blank" rel="noopener noreferrer" className="hover:text-[#E8B05C]">{n.naslov}</a> : n.naslov}
              </li>
            ))}
          </ul>
        </div>
        <details className="p-5 fx-panel">
          <summary className="cursor-pointer text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]">Spremembe sistema</summary>
          <div className="mt-2 flex flex-col gap-2">
            {(sp?.sistem ?? []).map((s, i) => (
              <div key={i}><p className="text-[12px] font-semibold text-[#E8EAEC]">{s.naslov}</p>
                <ul className="list-disc pl-4">{s.tocke.map((t, j) => <li key={j} className="text-[11.5px] text-[#878E99]">{t}</li>)}</ul></div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}
