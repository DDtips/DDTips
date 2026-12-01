import { FOREXAI } from "@/lib/forex/forexai";
import Link from "next/link";
import Kartica from "./Kartica";

/** Štiri številke, ki največ povedo o dolarju, evru in zlatu – z razlago v enem stavku. */
export default function KljucneStevilkeCard() {
  const r = Object.fromEntries((FOREXAI.obresti?.vrstice ?? []).map((v) => [v.id, v]));
  const us2 = r["us2y"], ea2 = r["ea2y"], real = r["us10y_real"], bei = r["us10y_bei"];
  const razlika = us2 && ea2 ? us2.vrednost - ea2.vrednost : null;
  const razlikaSpr = us2?.sprem_5d_bp != null && ea2?.sprem_5d_bp != null ? us2.sprem_5d_bp - ea2.sprem_5d_bp : null;

  const vrst = [
    {
      ime: "Razlika obresti ZDA − evro (2 leti)", vr: razlika, spr: razlikaSpr,
      pomen: (s: number) => s > 0 ? "širi se → podpira USD, EURUSD dol" : s < 0 ? "oži se → podpira EUR, EURUSD gor" : "brez spremembe",
      lekcija: 42,
    },
    {
      ime: "Ameriški 2-letni donos", vr: us2?.vrednost ?? null, spr: us2?.sprem_5d_bp ?? null,
      pomen: (s: number) => s > 0 ? "trg pričakuje manj znižanj Feda → USD ↑" : s < 0 ? "trg pričakuje več znižanj Feda → USD ↓" : "brez spremembe",
      lekcija: 25,
    },
    {
      ime: "Realni 10-letni donos ZDA", vr: real?.vrednost ?? null, spr: real?.sprem_5d_bp ?? null,
      pomen: (s: number) => s > 0 ? "draži držanje zlata → pritisk na zlato" : s < 0 ? "ceneje držati zlato → podpora zlatu" : "brez spremembe",
      lekcija: 52,
    },
    {
      ime: "Pričakovana inflacija ZDA (10 let)", vr: bei?.vrednost ?? null, spr: bei?.sprem_5d_bp ?? null,
      pomen: (s: number) => s > 0 ? "trg se boji več inflacije" : s < 0 ? "trg se boji manj inflacije" : "stabilno",
      lekcija: 26,
    },
  ];

  return (
    <Kartica naslov="Ključne številke" pojasnilo="Obresti vodijo valute in zlato. Spremembe v zadnjih 5 dneh (bt = 0,01 %).">
      <div className="flex flex-col divide-y divide-white/[0.05]">
        {vrst.map((v) => (
          <div key={v.ime} className="py-2 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[12px] text-[#E8EAEC]">{v.ime}</p>
              <p className="text-[10px] text-[#878E99]">{v.spr != null ? v.pomen(v.spr) : "ni podatka"} · <Link href={`/forex/ucenje?n=${v.lekcija}`} className="text-[#3DD68C]/80 hover:text-[#3DD68C]">📘</Link></p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-mono text-[14px] text-white">{v.vr != null ? `${v.vr.toFixed(2)} %` : "–"}</p>
              {v.spr != null && <p className={`font-mono text-[10px] ${v.spr > 0 ? "text-[#3DD68C]" : v.spr < 0 ? "text-[#FF6B7E]" : "text-[#5C6470]"}`}>{v.spr > 0 ? "+" : ""}{v.spr.toFixed(0)} bt</p>}
            </div>
          </div>
        ))}
      </div>
      <details className="mt-2">
        <summary className="text-[11px] text-[#9AA3AE] cursor-pointer hover:text-white">Vse meritve ekipe ({(FOREXAI.obresti?.vrstice ?? []).length})</summary>
        <table className="w-full text-[11px] mt-2">
          <tbody>
            {(FOREXAI.obresti?.vrstice ?? []).map((v) => (
              <tr key={v.id} className="border-t border-white/[0.05]">
                <td className="py-1 pr-2 text-[#C6CAD1]">{v.opis}{v.kakovost !== "IZMERJENO" && <span className="text-[#5C6470]"> ({v.kakovost.toLowerCase()})</span>}</td>
                <td className="py-1 pr-2 text-right font-mono text-white">{v.vrednost.toFixed(2)} %</td>
                <td className={`py-1 pr-2 text-right font-mono ${(v.sprem_5d_bp ?? 0) > 0 ? "text-[#3DD68C]" : (v.sprem_5d_bp ?? 0) < 0 ? "text-[#FF6B7E]" : "text-[#5C6470]"}`}>{v.sprem_5d_bp != null ? `${v.sprem_5d_bp > 0 ? "+" : ""}${v.sprem_5d_bp.toFixed(0)} bt` : "–"}</td>
                <td className="py-1 text-right text-[9px] text-[#5C6470]">{v.datum}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </Kartica>
  );
}
