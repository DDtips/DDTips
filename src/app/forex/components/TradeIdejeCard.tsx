import { FOREXAI } from "@/lib/forex/forexai";
import CenaIdeje from "./CenaIdeje";

const STATUS: Record<string, { ime: string; kaj: string; barva: string }> = {
  "✅": { ime: "POTRJENA PRILOŽNOST", kaj: "Bias, sentiment in tehnika se ujemajo, tveganje preverjeno.", barva: "text-[#3DD68C] border-[#3DD68C]/40 bg-[#3DD68C]/10" },
  "👀": { ime: "WATCHLIST", kaj: "Čakaj, da cena pride v cono in tam pokaže zavrnitev. Ne vstopaj ob objavi podatkov.", barva: "text-[#E8B05C] border-[#E8B05C]/40 bg-[#E8B05C]/10" },
  "💡": { ime: "IDEJA", kaj: "Fundamentalno zanimivo, tehnično še ni cone ali pogojev.", barva: "text-[#8fb0ff] border-[#8fb0ff]/40 bg-[#8fb0ff]/10" },
  "⏸️": { ime: "ČAKAMO – NE TRGUJ", kaj: "Bias nejasen ali gonilnik ne deluje.", barva: "text-[#9AA3AE] border-white/15 bg-white/[0.04]" },
};

function status(s: string | undefined) {
  const k = Object.keys(STATUS).find((e) => (s ?? "").includes(e.replace("️", "")));
  return k ? STATUS[k] : { ime: s ?? "—", kaj: "", barva: "text-[#9AA3AE] border-white/15 bg-white/[0.04]" };
}

const POLJA = ["Cona", "Cilji", "Tehnična razveljavitev", "Fundamentalni pogoj", "Horizont"];

export default function TradeIdejeCard() {
  const p = FOREXAI.priloznosti;
  if (!p || p.ideje.length === 0) {
    return (
      <div className="p-6 rounded-xl bg-[#14161A] border border-white/[0.08] text-[12px] text-[#878E99]">
        Ekipa trenutno nima dobre priložnosti. Tradov ne iščemo na silo.
      </div>
    );
  }
  const aktivne = p.ideje.filter((i) => !(i.Status ?? "").includes("⏸"));
  const cakamo = p.ideje.filter((i) => (i.Status ?? "").includes("⏸"));

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {aktivne.map((i) => {
          const st = status(i.Status);
          const prodaja = (i.Smer ?? "").toLowerCase().includes("prod") || (i.Smer ?? "").includes("↓");
          return (
            <div key={i.Par} className={`p-5 rounded-xl bg-[#14161A] border-2 ${prodaja ? "border-[#FF6B7E]/30" : "border-[#3DD68C]/30"}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-mono text-[26px] font-bold text-[#E8EAEC] leading-none">{i.Par}</div>
                  <div className={`mt-2 text-[13px] font-black tracking-[0.16em] ${prodaja ? "text-[#FF6B7E]" : "text-[#3DD68C]"}`}>
                    {prodaja ? "▼ PRODAJA" : "▲ NAKUP"}
                  </div>
                </div>
                <span className={`text-[10px] font-black tracking-[0.12em] px-2 py-1 rounded border whitespace-nowrap ${st.barva}`}>
                  {i.Status} {st.ime}
                </span>
              </div>
              {i.Par && <CenaIdeje par={i.Par} cona={i.Cona} prodaja={prodaja} razveljavitev={i["Tehnična razveljavitev"]} />}
              {st.kaj && <p className="mt-3 text-[11px] text-[#C6CAD1]">{st.kaj}</p>}
              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
                {POLJA.filter((f) => i[f]).map((f) => (
                  <div key={f} className={f === "Fundamentalni pogoj" ? "col-span-2" : ""}>
                    <dt className="text-[9px] uppercase tracking-[0.14em] text-[#5C6470]">{f === "Fundamentalni pogoj" ? "Ideja pade, če" : f}</dt>
                    <dd className={`font-mono text-[13px] mt-0.5 ${f === "Cona" ? "text-[#E8B05C] font-bold" : f === "Cilji" ? "text-[#3DD68C]" : f.includes("razveljavitev") ? "text-[#FF6B7E]" : "text-[#E8EAEC]"}`}>
                      {i[f]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
        {aktivne.length === 0 && (
          <div className="p-6 rounded-xl bg-[#14161A] border border-white/[0.08] text-[12px] text-[#878E99]">
            Danes ni dobre priložnosti – ekipa čaka. Tradov ne iščemo na silo.
          </div>
        )}
      </div>

      {cakamo.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {cakamo.map((i) => (
            <div key={i.Par} className="px-3 py-2 rounded-lg bg-[#111315] border border-white/[0.06] text-[11px] text-[#878E99]">
              <span className="font-mono font-bold text-[#C6CAD1]">⏸️ {i.Par}</span> — {i.Opomba ?? "čakamo"}
            </div>
          ))}
        </div>
      )}

      {p.razlaga.length > 0 && (
        <div className="p-5 rounded-xl bg-[#14161A] border border-white/[0.08] flex flex-col gap-2">
          {p.razlaga.map((r, k) => (
            <p key={k} className="text-[12px] leading-relaxed text-[#C6CAD1]">{r}</p>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#5C6470]">
        <span>{p.pripravljeno}</span>
        <a href={`/forex/analize?mapa=${p.mapa}&p=fx-analyses.html`} className="text-[#8fb0ff] hover:text-white">
          Celotna analiza z grafi →
        </a>
      </div>
    </div>
  );
}
