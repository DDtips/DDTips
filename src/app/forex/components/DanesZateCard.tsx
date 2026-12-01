import { FOREXAI } from "@/lib/forex/forexai";

export default function DanesZateCard() {
  const d = FOREXAI.danes_zate;
  if (!d || d.vrstice.length === 0) return null;
  return (
    <div className="p-4 rounded-xl bg-[#14161A] border-l-2 border-[#E8B05C] border-y border-r border-y-white/[0.08] border-r-white/[0.08]">
      <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#E8B05C]">Danes zate</h3>
      <ul className="mt-2 flex flex-col gap-1">
        {d.vrstice.map((v, i) => <li key={i} className="text-[12px] text-[#C6CAD1] leading-relaxed">{v}</li>)}
      </ul>
      <p className="mt-2 text-[9px] text-[#5C6470]">iz poročila {d.mapa}</p>
    </div>
  );
}
