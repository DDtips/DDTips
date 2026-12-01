import { FOREXAI } from "@/lib/forex/forexai";

export default function ZgodovinaBiasaCard() {
  const z = FOREXAI.zgodovina_biasa ?? [];
  return (
    <div className="p-5 rounded-xl bg-[#14161A] border border-white/[0.08]">
      <h3 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]">Zgodovina biasa</h3>
      <p className="text-[10px] text-[#5C6470] mt-0.5 mb-4">Kdaj in zakaj se je pogled ekipe spremenil – iz tega se največ naučiš</p>
      {z.length === 0 ? (
        <p className="text-[11px] text-[#5C6470]">Še ni sprememb.</p>
      ) : (
        <ol className="relative border-l border-white/[0.08] ml-1.5 flex flex-col gap-4">
          {z.map((e, i) => (
            <li key={i} className="pl-4">
              <span className="absolute -left-[5px] mt-1 w-2.5 h-2.5 rounded-full bg-[#E8B05C]" />
              <p className="font-mono text-[10px] text-[#E8B05C]">{e.cas}</p>
              <p className="text-[12px] font-bold text-[#E8EAEC]">{e.kaj}</p>
              <ul className="mt-1 flex flex-col gap-0.5">
                {e.tocke.map((t, j) => <li key={j} className="text-[10px] text-[#878E99] leading-relaxed">• {t}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
