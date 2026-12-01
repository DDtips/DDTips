import { FOREXAI } from "@/lib/forex/forexai";
import Markdown from "./Markdown";

/** Pripoved o trgu (drugo mnenje poleg mentorja) iz jutranjega zagona ekipe. */
export default function PregledTrgaCard() {
  const p = FOREXAI.pregled_trga;
  if (!p) {
    return (
      <div className="p-5 rounded-xl bg-[#14161A] border border-white/[0.08]">
        <h3 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]">Pregled trga</h3>
        <p className="mt-2 text-[12px] text-[#878E99]">Prvi pregled trga pripravi jutranji zagon ekipe (pon–pet ob 08:00).</p>
      </div>
    );
  }
  return (
    <div className="p-5 rounded-xl bg-[#14161A] border border-white/[0.08]">
      <div className="flex items-baseline justify-between gap-2 mb-2">
        <h3 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]">Pregled trga</h3>
        <span className="text-[10px] text-[#5C6470]">{p.mapa}</span>
      </div>
      <Markdown md={p.md.replace(/^#\s+[^\n]*\n/, "")} />
    </div>
  );
}
