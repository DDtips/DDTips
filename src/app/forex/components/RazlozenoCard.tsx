import Link from "next/link";
import { FOREXAI } from "@/lib/forex/forexai";

/** Teme, ki so jih agenti razložili v analizah (poleg tečaja) – s povezavo na poročilo. */
export default function RazlozenoCard() {
  const r = FOREXAI.razlozeno ?? [];
  if (!r.length) return null;
  return (
    <details className="rounded-xl bg-[#14161A] border border-white/[0.08] p-4 mb-6">
      <summary className="cursor-pointer text-[13px] font-bold text-[#E8EAEC]">Kaj so ti agenti razložili v analizah <span className="text-[#6B7380] font-normal">({r.length})</span></summary>
      <p className="text-[11px] text-[#6B7380] mt-1 mb-2">Razlage, ki so nastale ob dejanskem dogajanju na trgu. Raven 1 = osnova, 2 = povezave, 3 = uporaba v živo.</p>
      <ul className="flex flex-col divide-y divide-white/[0.05]">
        {r.map((x, i) => (
          <li key={i} className="py-2 text-[12px] flex gap-3">
            <span className="font-mono text-[10px] text-[#5C6470] shrink-0 w-[72px]">{x.datum}</span>
            <span className="text-[10px] text-[#E8B05C] shrink-0">R{x.raven}</span>
            <span className="text-[#C6CAD1] flex-1">{x.tema}</span>
            {x.povezava && <Link href={x.povezava} className="shrink-0 text-[11px] text-[#8fb0ff] hover:text-white">poročilo →</Link>}
          </li>
        ))}
      </ul>
    </details>
  );
}
