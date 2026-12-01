import { FOREXAI } from "@/lib/forex/forexai";

const panel = "p-5 rounded-xl bg-[#14161A] border border-white/[0.08]";
const naslov = "text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]";
const pod = "text-[10px] text-[#5C6470] mt-0.5";

function lepCas(c: string) {
  const [d, u] = c.split(" ");
  const [, m, dan] = d.split("-");
  return `${+dan}. ${+m}. ${u ?? ""}`;
}

function ikona(b: string) {
  const s = b.toLowerCase();
  if (s.includes("razveljav")) return "⛔";
  if (s.includes("cilj")) return "🎯";
  if (s.includes("dotik") || s.includes("v coni")) return "📍";
  if (s.includes("približ")) return "👀";
  if (s.includes("pričak.") || s.includes("objav")) return "📰";
  if (s.includes("neskladj")) return "⚠️";
  return "•";
}

export function RezultatiCard() {
  const n = FOREXAI.napovedi;
  return (
    <div className={panel}>
      <div className="mb-4">
        <h3 className={naslov}>Rezultati napovedi</h3>
        <p className={pod}>Ali ekipi lahko zaupaš? Ocenjuje neodvisni analitik, napovedi so zaklenjene vnaprej.</p>
      </div>
      {!n ? (
        <p className="text-[11px] text-[#5C6470]">Ni dnevnika napovedi.</p>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="p-3 rounded-lg bg-[#111315] border border-white/[0.05]">
              <p className="text-[9px] uppercase tracking-[0.12em] text-[#5C6470]">Ocenjenih</p>
              <p className="font-mono text-[20px] font-bold text-[#E8EAEC]">{n.ocenjenih}</p>
            </div>
            <div className="p-3 rounded-lg bg-[#111315] border border-white/[0.05]">
              <p className="text-[9px] uppercase tracking-[0.12em] text-[#5C6470]">Zadetki</p>
              <p className="font-mono text-[20px] font-bold text-[#3DD68C]">
                {n.ocenjenih ? `${Math.round((n.zadetki / n.ocenjenih) * 100)} %` : "–"}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[#111315] border border-white/[0.05]" title="Brierjeva ocena: nižje je bolje. Primerjava z naivno napovedjo (status quo).">
              <p className="text-[9px] uppercase tracking-[0.12em] text-[#5C6470]">Brier / naivno</p>
              <p className="font-mono text-[14px] font-bold text-[#E8EAEC] mt-1">
                {n.brier ?? "–"} <span className="text-[#5C6470]">/ {n.brier_naivno ?? "–"}</span>
              </p>
            </div>
          </div>
          {n.ocenjenih > 0 && n.brier !== null && n.brier_naivno !== null && (
            <p className={`text-[11px] mb-3 ${n.brier < n.brier_naivno ? "text-[#3DD68C]" : "text-[#FF6B7E]"}`}>
              {n.brier < n.brier_naivno ? "Ekipa je za zdaj boljša od naivne napovedi." : "Ekipa za zdaj NI boljša od naivne napovedi – previdno."}
            </p>
          )}
          {n.ocenjene.length > 0 && (
            <ul className="flex flex-col gap-1 mb-4">
              {n.ocenjene.slice(0, 8).map((o) => (
                <li key={o.datum + o.id} className="text-[10px] text-[#C6CAD1] flex gap-2">
                  <span>{o.izid ? "✅" : "❌"}</span>
                  <span className="flex-1">{o.napoved}</span>
                  <span className="font-mono text-[#5C6470]">{o.p !== null ? `p ${o.p}` : ""}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="text-[9px] uppercase tracking-[0.14em] text-[#5C6470] mb-1.5">Čakajo na oceno ({n.odprte.length})</p>
          <ul className="flex flex-col gap-1 max-h-[180px] overflow-y-auto pr-1">
            {n.odprte.slice(0, 12).map((o) => (
              <li key={o.datum + o.id} className="text-[10px] text-[#878E99] flex gap-2">
                <span className="font-mono text-[#5C6470] w-[70px] shrink-0">{o.preveri || o.horizont}</span>
                <span className="flex-1">{o.napoved}</span>
                {o.p !== null && <span className="font-mono text-[#5C6470]">{Math.round(o.p * 100)} %</span>}
              </li>
            ))}
          </ul>
          {n.ocenjenih === 0 && (
            <p className="mt-3 text-[10px] text-[#5C6470]">Prve ocene pridejo, ko napovedim poteče horizont (ob naslednjem zagonu ekipe).</p>
          )}
        </>
      )}
    </div>
  );
}

export function StrazaCard({ najvec }: { najvec?: number } = {}) {
  const z = (FOREXAI.straza ?? []).slice(0, najvec ?? 999);
  return (
    <div className={panel}>
      <div className="mb-4">
        <h3 className={naslov}>Zadnja opozorila stražarja</h3>
        <p className={pod}>Cona, cilji, razveljavitve, objave, nenavadni premiki · sproti tudi na Telegram</p>
      </div>
      {z.length === 0 ? (
        <p className="text-[11px] text-[#5C6470]">V zadnjih dneh ni zaznav.</p>
      ) : (
        <ul className="flex flex-col gap-1.5 max-h-[340px] overflow-y-auto pr-1">
          {z.map((x, i) => (
            <li key={i} className="flex gap-2 text-[10px] leading-relaxed border-b border-white/[0.04] pb-1.5">
              <span className="w-4 shrink-0">{ikona(x.besedilo)}</span>
              <span className="font-mono text-[#5C6470] w-[78px] shrink-0">{lepCas(x.cas)}</span>
              <span className="text-[#C6CAD1] flex-1">{x.besedilo}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-[9px] text-[#3A4048]">Stanje ob izvozu {FOREXAI.izvozeno}</p>
    </div>
  );
}
