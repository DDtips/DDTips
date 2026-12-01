import { FOREXAI, barvaBiasa, type Vrstica } from "@/lib/forex/forexai";

const panel = "p-5 rounded-xl bg-[#14161A] border border-white/[0.08]";
const naslov = "text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]";
const pod = "text-[10px] text-[#5C6470] mt-0.5";

const RAVNI = ["Srednjeročni", "Tedenski", "Dnevni/intraday", "Sentiment"];

function Oznaka({ v }: { v?: string }) {
  if (!v) return <span className="text-[#3A4048]">—</span>;
  return (
    <span className={`inline-block px-1.5 py-0.5 rounded border text-[9px] font-bold tracking-[0.06em] whitespace-nowrap ${barvaBiasa(v)}`}>
      {v}
    </span>
  );
}

function bp(v: number | null) {
  if (v === null || v === undefined) return "—";
  return `${v > 0 ? "+" : ""}${v} bp`;
}

export default function ForexAiCard() {
  const { bias, ideje, obresti, porocila, izvozeno, nacin } = FOREXAI;
  const zadnja = porocila[0];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#5C6470] tracking-[0.06em]">
        <span>
          Bias posodobljen: <span className="text-[#C6CAD1]">{bias.posodobljeno ?? "❓"}</span> · izvoz {izvozeno}
        </span>
        <span className="text-[#E8B05C]">{nacin}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Bias po valutah */}
        <div className={`${panel} lg:col-span-2`}>
          <div className="mb-4">
            <h3 className={naslov}>Fundamentalni bias po valutah</h3>
            <p className={pod}>Določi fundamental-analyst, sentiment povzame sentiment-analyst, preveri independent-analyst</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[11px]">
              <thead>
                <tr className="text-[9px] uppercase tracking-[0.1em] text-[#5C6470] text-left">
                  <th className="py-1.5 pr-2 font-semibold">Valuta</th>
                  {RAVNI.map((r) => (
                    <th key={r} className="py-1.5 pr-2 font-semibold">{r.replace("/intraday", "")}</th>
                  ))}
                  <th className="py-1.5 font-semibold">Ujemanje</th>
                </tr>
              </thead>
              <tbody>
                {bias.valute.map((v) => (
                  <tr key={v.Valuta} className="border-t border-white/[0.05] align-top">
                    <td className="py-2 pr-2 font-mono font-bold text-[#E8EAEC]">{v.Valuta}</td>
                    {RAVNI.map((r) => (
                      <td key={r} className="py-2 pr-2"><Oznaka v={v[r]} /></td>
                    ))}
                    <td className="py-2 text-[10px] text-[#878E99] min-w-[140px]">{v.Ujemanje}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {bias.razvrstitev && (
            <p className="mt-4 text-[11px] text-[#C6CAD1]">
              <span className="text-[9px] uppercase tracking-[0.14em] text-[#5C6470] mr-2">Od najmočnejše</span>
              <span className="font-mono">{bias.razvrstitev}</span>
            </p>
          )}
        </div>

        {/* Ideje */}
        <div className={`${panel} flex flex-col gap-3`}>
          <div>
            <h3 className={naslov}>Ideje ekipe</h3>
            <p className={pod}>1–2 najboljši ideji · raziskovalne hipoteze, odločitve so tvoje</p>
          </div>
          {[...ideje.watchlist.map((i): Vrstica => ({ ...i, _s: "👀 WATCHLIST" })), ...ideje.ideje.map((i): Vrstica => ({ ...i, _s: "💡 IDEJA" }))].map((i) => (
            <div key={(i.ID ?? "") + i.Instrument} className="p-3 rounded-lg bg-[#111315] border border-white/[0.05]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] font-bold text-[#E8EAEC]">
                  {i.Instrument} <span className={i.Smer === "↓" ? "text-[#FF6B7E]" : "text-[#3DD68C]"}>{i.Smer}</span>
                </span>
                <span className="text-[9px] font-bold tracking-[0.1em] text-[#E8B05C]">{i._s}</span>
              </div>
              {i["Območje interesa"] && <p className="text-[10px] text-[#C6CAD1] mt-1.5">Cona: {i["Območje interesa"]}</p>}
              {i["Fundamentalni razlog"] && <p className="text-[10px] text-[#C6CAD1] mt-1.5">{i["Fundamentalni razlog"]}</p>}
              {(i["Kaj čakamo"] || i["Kaj manjka"]) && (
                <p className="text-[10px] text-[#5C6470] mt-1">{i["Kaj čakamo"] || i["Kaj manjka"]}</p>
              )}
              {i["Zaupanje"] && <p className="text-[9px] text-[#878E99] mt-1">Zaupanje: {i["Zaupanje"]}</p>}
            </div>
          ))}
          {ideje.wait.length > 0 && (
            <div className="mt-1">
              <p className="text-[9px] uppercase tracking-[0.14em] text-[#5C6470] mb-1.5">⏸️ Čakamo</p>
              <ul className="flex flex-col gap-1">
                {ideje.wait.map((w) => (
                  <li key={w.Instrument} className="text-[10px] text-[#878E99]">
                    <span className="font-mono text-[#C6CAD1]">{w.Instrument}</span> — {w["Kaj bi to spremenilo"]}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Obresti */}
        <div className={panel}>
          <div className="mb-3">
            <h3 className={naslov}>Merjena pričakovanja</h3>
            <p className={pod}>US Treasury · ECB · sprememba v 5 dneh</p>
          </div>
          {obresti ? (
            <table className="w-full text-[10px]">
              <tbody>
                {obresti.vrstice.map((o) => (
                  <tr key={o.id} className="border-t border-white/[0.05]">
                    <td className="py-1.5 pr-2 text-[#878E99]">{o.opis}</td>
                    <td className="py-1.5 pr-2 font-mono text-right text-[#E8EAEC]">{o.vrednost.toFixed(2)} %</td>
                    <td className={`py-1.5 pr-2 font-mono text-right ${(o.sprem_5d_bp ?? 0) > 0 ? "text-[#3DD68C]" : (o.sprem_5d_bp ?? 0) < 0 ? "text-[#FF6B7E]" : "text-[#5C6470]"}`}>{bp(o.sprem_5d_bp)}</td>
                    <td className="py-1.5 font-mono text-right text-[#5C6470]">{o.datum?.slice(5)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-[10px] text-[#5C6470]">❓ Ni zajema obresti.</p>
          )}
        </div>

        {/* Opozorila */}
        <div className={panel}>
          <div className="mb-3">
            <h3 className={naslov}>Odprta opozorila</h3>
            <p className={pod}>Kaj bi spremenilo sliko · ključni pogoji</p>
          </div>
          <ul className="flex flex-col gap-2">
            {bias.opozorila.map((o, i) => (
              <li key={i} className="text-[10px] leading-relaxed text-[#C6CAD1] pl-3 border-l-2 border-[#E8B05C]/40">{o}</li>
            ))}
          </ul>
        </div>

        {/* Poročila */}
        <div className={panel}>
          <div className="mb-3">
            <h3 className={naslov}>Poročila</h3>
            <p className={pod}>Celotne analize z grafi, prikazane na strani</p>
          </div>
          {zadnja ? (
            <div className="flex flex-col gap-3">
              {porocila.map((m, idx) => (
                <div key={m.mapa}>
                  <p className={`text-[9px] uppercase tracking-[0.14em] mb-1 ${idx === 0 ? "text-[#E8B05C]" : "text-[#5C6470]"}`}>
                    {idx === 0 ? "Najnovejše · " : ""}{m.mapa}
                  </p>
                  {m.porocila.map((p) => (
                    <a
                      key={p.datoteka}
                      href={`/forex/analize?mapa=${m.mapa}&p=${p.datoteka}`}
                      className="block text-[11px] text-[#8fb0ff] hover:text-white py-0.5"
                    >
                      {p.naslov} →
                    </a>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[10px] text-[#5C6470]">Ni izvoženih poročil.</p>
          )}
        </div>
      </div>
    </div>
  );
}
