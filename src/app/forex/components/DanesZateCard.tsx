import { FOREXAI } from "@/lib/forex/forexai";

export default function DanesZateCard() {
  const d = FOREXAI.danes_zate;
  if (!d || d.vrstice.length === 0) return null;
  return (
    <div className="p-5 fx-panel overflow-hidden">
      <span className="absolute left-0 inset-y-0 w-[3px] bg-gradient-to-b from-[#E8B05C] to-[#E8B05C]/10" />
      <h3 className="flex items-center gap-2.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#E8B05C]">
        <span className="grid place-items-center w-7 h-7 rounded-lg bg-[#E8B05C]/15 text-[13px]">☀</span>
        Danes zate
      </h3>
      <ul className="mt-3 flex flex-col gap-1.5">
        {d.vrstice.map((v, i) => <li key={i} className="text-[12.5px] text-[#C6CAD1] leading-relaxed">{v}</li>)}
      </ul>
      <p className="mt-2 text-[9px] text-[#5C6470]">iz poročila {d.mapa}</p>
    </div>
  );
}
