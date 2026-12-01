import { FOREXAI } from "@/lib/forex/forexai";
import Kartica from "./Kartica";

/** Kaj stražar ta trenutek spremlja: cone, cilji, razveljavitve in pragovi obresti. */
export default function StrazaSpremljaCard() {
  const s = FOREXAI.straza_spremlja;
  if (!s) return null;
  return (
    <Kartica naslov="Kaj stražar spremlja" pojasnilo="Stražar vsako minuto preverja cene. Ko cena pride do teh ravni, zapiše opozorilo (desno) in te obvesti.">
      <div className="flex flex-col gap-2.5">
        {s.ideje.map((i) => (
          <div key={i.id} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[12.5px] font-bold text-white">{i.status} {i.instrument} <span className={i.smer === "sell" ? "text-[#FF6B7E]" : "text-[#3DD68C]"}>{i.smer === "sell" ? "prodaja" : "nakup"}</span></span>
              <span className="text-[9px] text-[#5C6470]">{i.id}</span>
            </div>
            <p className="text-[11px] text-[#C6CAD1] mt-0.5"><span className="text-[#6B7380]">Cona:</span> {i.cone.join(" · ")}</p>
            <p className="text-[11px] text-[#C6CAD1]"><span className="text-[#6B7380]">Cilji:</span> {i.cilji.join(" · ")}</p>
            <p className="text-[11px] text-[#C6CAD1]"><span className="text-[#6B7380]">Ideja pade:</span> {i.razveljavitev}</p>
          </div>
        ))}
        {s.obresti.length > 0 && (
          <div className="text-[11px] text-[#9AA3AE]">
            <span className="text-[#6B7380]">Pragovi obresti (pričakovanja Feda): </span>{s.obresti.join(" · ")}
          </div>
        )}
        {s.posebej.length > 0 && (
          <div className="text-[11px] text-[#9AA3AE]"><span className="text-[#6B7380]">Posebej pazi na: </span>{s.posebej.join(", ")}</div>
        )}
        <p className="text-[9px] text-[#3A4048]">{s.posodobljeno}</p>
      </div>
    </Kartica>
  );
}
