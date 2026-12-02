import { FOREXAI, barvaBiasa, type Vrstica } from "@/lib/forex/forexai";
import Markdown from "./Markdown";

/** Swing sestavljanke: zgodba po instrumentu, faza, znaki obrata, tehnične cone in graf (watchlist/teze/). */
function barvaFaze(f: string): string {
  const s = f.toUpperCase();
  if (s.includes("POTRJEN")) return "text-[#FF6B6B] border-[#FF6B6B]/30 bg-[#FF6B6B]/10";
  if (s.includes("MOŽEN") || s.includes("SLABI")) return "text-[#E8B05C] border-[#E8B05C]/30 bg-[#E8B05C]/10";
  if (s.includes("DRŽI")) return "text-[#3DD68C] border-[#3DD68C]/30 bg-[#3DD68C]/10";
  return "text-[#878E99] border-white/10 bg-white/[0.03]";
}

function Tabela({ vrstice }: { vrstice: Vrstica[] }) {
  if (!vrstice.length) return null;
  const glava = Object.keys(vrstice[0]);
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[11.5px] text-left">
        <thead><tr>{glava.map((g) => <th key={g} className="py-1 pr-3 font-semibold text-[#878E99]">{g}</th>)}</tr></thead>
        <tbody>{vrstice.map((v, i) => (
          <tr key={i} className="border-t border-white/[0.06]">{glava.map((g) => <td key={g} className="py-1 pr-3 text-[#C9CDD3] align-top">{v[g]}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

export default function SestavljankeCard() {
  const seznam = FOREXAI.sestavljanke ?? [];
  if (!seznam.length) {
    return (
      <div className="p-5 fx-panel">
        <p className="text-[12px] text-[#878E99]">Sestavljanke ekipa sestavi ob jutranji analizi; sprotno jih preverja ob pomembnih novicah.</p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
      {seznam.map((s) => (
        <div key={s.instrument} className="p-5 fx-panel flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[15px] font-bold text-[#E8EAEC]">{s.instrument}</h3>
            {s.bias && <span className={`text-[10.5px] px-2 py-0.5 rounded border ${barvaBiasa(s.bias)}`}>{s.bias}</span>}
            {s.faza && <span className={`text-[10.5px] px-2 py-0.5 rounded border ${barvaFaze(s.faza)}`}>{s.faza}</span>}
            {s.posodobljeno && <span className="ml-auto text-[10px] text-[#5C6470]">{s.posodobljeno}</span>}
          </div>
          {s.ideja && <p className="text-[12px] text-[#E8B05C]">Swing ideja: {s.ideja}{s.zaupanje ? ` · zaupanje ${s.zaupanje}` : ""}</p>}
          {s.po_domace && <Markdown md={s.po_domace} />}
          {s.graf && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={s.graf} alt={`${s.instrument} – tehnične cone`} className="w-full rounded-lg border border-white/[0.06] bg-[#0E1013]" />
          )}
          {s.cone.length > 0 && (<div><h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#878E99] mb-1">Tehnične cone</h4><Tabela vrstice={s.cone} /></div>)}
          {s.znaki_obrata.length > 0 && (<div><h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#878E99] mb-1">Znaki obrata</h4><Tabela vrstice={s.znaki_obrata} /></div>)}
          <details><summary className="cursor-pointer text-[12px] text-[#878E99]">Celotna sestavljanka</summary><div className="mt-2"><Markdown md={s.md} /></div></details>
        </div>
      ))}
    </div>
  );
}
