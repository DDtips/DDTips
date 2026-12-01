import { FOREXAI } from "@/lib/forex/forexai";
import Kartica from "./Kartica";

function smer(v?: string) {
  const s = (v ?? "").toUpperCase();
  if (s.includes("BULL")) return { t: "močna ↑", c: "text-[#3DD68C] bg-[#3DD68C]/10 border-[#3DD68C]/30" };
  if (s.includes("BEAR")) return { t: "šibka ↓", c: "text-[#FF6B7E] bg-[#FF6B7E]/10 border-[#FF6B7E]/30" };
  if (s.includes("NEVTR")) return { t: "nevtralno", c: "text-[#9AA3AE] bg-white/[0.03] border-white/[0.08]" };
  return { t: "nejasno", c: "text-[#E8B05C] bg-[#E8B05C]/10 border-[#E8B05C]/25" };
}
const IME: Record<string, string> = { USD: "dolar", EUR: "evro", GBP: "funt", JPY: "jen", CHF: "frank", CAD: "kan. dolar", AUD: "avstr. dolar", NZD: "nz dolar", XAUUSD: "zlato" };

/** Bias valut v eni mreži: kdo je močan, kdo šibek (srednji rok = tedni). */
export default function BiasMrezaCard() {
  const v = FOREXAI.bias.valute;
  return (
    <Kartica naslov="Kdo je močan, kdo šibek" pojasnilo="Smer ekipe za naslednje tedne. Trguj močno proti šibki valuti – v smeri te tabele.">
      <div className="grid grid-cols-3 gap-1.5">
        {v.map((r) => {
          const sr = smer(r["Srednjeročni"]);
          const dn = smer(r["Dnevni/intraday"]);
          const neujem = (r["Ujemanje"] ?? "").includes("⚠");
          return (
            <div key={r.Valuta} className={`rounded-lg border px-2 py-1.5 ${sr.c}`} title={`Dnevno: ${r["Dnevni/intraday"]} · ${r["Ujemanje"] ?? ""}`}>
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] font-bold">{r.Valuta.replace("XAUUSD", "XAU")}</span>
                {neujem && <span className="text-[10px]" title="Signali si nasprotujejo – previdno">⚠️</span>}
              </div>
              <div className="text-[10px] opacity-80">{IME[r.Valuta] ?? ""}</div>
              <div className="text-[11px] font-semibold">{sr.t}</div>
              <div className="text-[9px] text-[#9AA3AE]">danes: {dn.t}</div>
            </div>
          );
        })}
      </div>
      {FOREXAI.bias.razvrstitev && (
        <p className="mt-3 text-[11px] text-[#9AA3AE]"><span className="text-[#5C6470]">Od najmočnejše:</span> <span className="font-mono text-[#C6CAD1]">{FOREXAI.bias.razvrstitev}</span></p>
      )}
      <p className="mt-1 text-[9px] text-[#3A4048]">{FOREXAI.bias.posodobljeno}</p>
    </Kartica>
  );
}
