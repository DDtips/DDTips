import { FOREXAI } from "@/lib/forex/forexai";
import Kartica from "./Kartica";

const STOLPCI = ["#", "Datum cone", "Par", "Smer", "Cona", "Limit", "SL", "TP", "Izpolnjeno?", "Izid", "R"];

/** Tvoj senčni preizkus »možnost A«: pravila in evidenca primerov (ocena po 20 primerih). */
export default function SencniPreizkusCard() {
  const s = FOREXAI.senca;
  if (!s) return null;
  const cilj = 20;
  const procent = Math.min(100, Math.round((s.steti / cilj) * 100));
  return (
    <Kartica naslov="Tvoj senčni preizkus – »možnost A«" pojasnilo="Limit v sredini cone v smeri biasa. Brez pravega denarja: beležimo vse primere in ocenimo po 20.">
      <div className="mb-3">
        <div className="flex justify-between text-[11px] text-[#9AA3AE] mb-1">
          <span>Primerov v vzorcu: <b className="text-white">{s.steti}</b> / {cilj}</span>
          <span>{s.primeri.length - s.steti > 0 ? `+ ${s.primeri.length - s.steti} učni (ne šteje)` : ""}</span>
        </div>
        <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden"><div className="h-full bg-[#E8B05C]" style={{ width: `${procent}%` }} /></div>
      </div>

      {s.primeri.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-[11px]">
            <thead>
              <tr className="text-left text-[#5C6470]">{STOLPCI.map((c) => <th key={c} className="py-1 pr-2 font-semibold whitespace-nowrap">{c}</th>)}</tr>
            </thead>
            <tbody>
              {s.primeri.map((r, i) => {
                const ucni = Object.values(r).join(" ").toUpperCase().includes("RETROSPEKTIV");
                return (
                  <tr key={i} className={`border-t border-white/[0.05] ${ucni ? "opacity-60" : ""}`} title={r["Opomba"] ?? ""}>
                    {STOLPCI.map((c) => (
                      <td key={c} className={`py-1.5 pr-2 align-top whitespace-nowrap ${c === "R" ? ((r[c] ?? "").startsWith("+") ? "text-[#3DD68C] font-bold" : (r[c] ?? "").startsWith("-") || (r[c] ?? "").startsWith("−") ? "text-[#FF6B7E] font-bold" : "") : "text-[#C6CAD1]"}`}>{r[c] ?? "–"}</td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="text-[10px] text-[#5C6470] mt-1">Opombo vidiš, ko greš z miško čez vrstico. Prosojni primeri so učni in ne štejejo v oceno.</p>
        </div>
      ) : <p className="text-[12px] text-[#6B7380]">Še ni primerov.</p>}

      <details className="mt-3">
        <summary className="text-[11px] text-[#9AA3AE] cursor-pointer hover:text-white">Pravila preizkusa</summary>
        <ol className="mt-2 list-decimal pl-5 text-[11.5px] text-[#C6CAD1] space-y-1">{s.pravila.map((p, i) => <li key={i}>{p}</li>)}</ol>
        <p className="mt-2 text-[10px] text-[#5C6470]">{s.stanje}</p>
      </details>
    </Kartica>
  );
}
