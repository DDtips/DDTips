import Link from "next/link";
import { FOREXAI } from "@/lib/forex/forexai";

export const metadata = { title: "Backtest – ForexAI" };

type Pov = {
  posli: number; zadetki_pct?: number; povp_R?: number; skupaj_R?: number; profit_faktor?: number | null;
  najvecji_padec_R?: number; povp_nagrada_R?: number; izhodi?: Record<string, number>;
};

const panel = "p-5 fx-panel";
const naslov = "text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]";

function barvaR(r?: number) {
  if (r === undefined) return "text-[#5C6470]";
  return r > 0.05 ? "text-[#3DD68C]" : r < -0.05 ? "text-[#FF6B7E]" : "text-[#E8B05C]";
}

function opisNastavitve(ime: string) {
  const [nacin, filter, tp, n, k] = ime.split("|");
  return `${nacin === "intraday" ? "Intraday (London + NY)" : "Swing tor–čet"} · ${filter === "trend" ? "s filtrom smeri" : "brez filtra"} · TP ${tp === "2R" ? "2R" : "zadnje dno/vrh"} · ${n} · ${k}`;
}

function Vrstica({ ime, p, k, poudari }: { ime: string; p: Pov; k?: Pov; poudari?: boolean }) {
  return (
    <tr className={`border-t border-white/[0.05] ${poudari ? "bg-[#E8B05C]/[0.06]" : ""}`}>
      <td className="py-2 pr-3 text-[11px] text-[#C6CAD1]">{ime}</td>
      <td className="py-2 pr-3 font-mono text-right">{p.posli}</td>
      <td className="py-2 pr-3 font-mono text-right">{p.zadetki_pct ?? "–"} %</td>
      <td className={`py-2 pr-3 font-mono text-right font-bold ${barvaR(p.povp_R)}`}>{p.povp_R ?? "–"}</td>
      <td className={`py-2 pr-3 font-mono text-right ${barvaR(p.skupaj_R)}`}>{p.skupaj_R ?? "–"}</td>
      <td className="py-2 pr-3 font-mono text-right">{p.profit_faktor ?? "–"}</td>
      <td className="py-2 pr-3 font-mono text-right text-[#FF6B7E]">{p.najvecji_padec_R ?? "–"}</td>
      <td className={`py-2 font-mono text-right ${barvaR(k?.povp_R)}`}>{k ? `${k.povp_R ?? "–"} (${k.posli})` : "–"}</td>
    </tr>
  );
}

function Glava() {
  return (
    <thead>
      <tr className="text-[9px] uppercase tracking-[0.1em] text-[#5C6470] text-left">
        <th className="py-1.5 pr-3 font-semibold">Nastavitev</th>
        <th className="py-1.5 pr-3 font-semibold text-right">Posli</th>
        <th className="py-1.5 pr-3 font-semibold text-right">Zadetki</th>
        <th className="py-1.5 pr-3 font-semibold text-right">Povp. R</th>
        <th className="py-1.5 pr-3 font-semibold text-right">Skupaj R</th>
        <th className="py-1.5 pr-3 font-semibold text-right">PF</th>
        <th className="py-1.5 pr-3 font-semibold text-right">Max padec R</th>
        <th className="py-1.5 font-semibold text-right">Kontrola 12 m (posli)</th>
      </tr>
    </thead>
  );
}

function Krivulja({ tocke }: { tocke: [string, number][] }) {
  if (tocke.length < 2) return <p className="text-[11px] text-[#5C6470]">Premalo poslov za krivuljo.</p>;
  const W = 900, H = 220, P = 30;
  const ys = tocke.map((t) => t[1]);
  const mn = Math.min(0, ...ys), mx = Math.max(0, ...ys), raz = mx - mn || 1;
  const x = (i: number) => P + (i / (tocke.length - 1)) * (W - 2 * P);
  const y = (v: number) => H - P - ((v - mn) / raz) * (H - 2 * P);
  const pot = tocke.map((t, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(t[1]).toFixed(1)}`).join(" ");
  const konec = ys[ys.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
      <line x1={P} x2={W - P} y1={y(0)} y2={y(0)} stroke="#3A4048" strokeDasharray="4 4" />
      <path d={pot} fill="none" stroke={konec >= 0 ? "#3DD68C" : "#FF6B7E"} strokeWidth="2" />
      <text x={P} y={16} fill="#878E99" fontSize="12">{tocke[0][0]}</text>
      <text x={W - P} y={16} fill="#878E99" fontSize="12" textAnchor="end">{tocke[tocke.length - 1][0]} · {konec.toFixed(1)} R</text>
      <text x={P - 4} y={y(0) + 4} fill="#5C6470" fontSize="11" textAnchor="end">0</text>
    </svg>
  );
}

function Razlaga({ md }: { md: string }) {
  const krepko = (s: string) => s.split(/(\*\*[^*]+\*\*)/g).map((d, i) => d.startsWith("**") ? <b key={i} className="text-white">{d.slice(2, -2)}</b> : d);
  return (
    <div className="flex flex-col gap-2">
      {md.split("\n").filter((v) => v.trim()).map((v, i) =>
        v.startsWith("## ") ? <h4 key={i} className="mt-3 text-[12px] font-bold tracking-[0.1em] uppercase text-[#E8B05C]">{v.slice(3)}</h4>
        : v.startsWith("# ") ? null
        : v.trim().startsWith("- ") ? <p key={i} className="text-[12px] text-[#C6CAD1] pl-4 -indent-3">• {krepko(v.trim().slice(2))}</p>
        : <p key={i} className="text-[12px] leading-relaxed text-[#C6CAD1]">{krepko(v)}</p>
      )}
    </div>
  );
}

export default function BacktestPage() {
  const b = FOREXAI.backtest;
  return (
    <div className="min-h-screen fx-bg pt-14 text-[#E8EAEC]">
      <div className="max-w-[1100px] mx-auto px-4 md:px-8 pb-16 pt-8 fx-fade-up flex flex-col gap-5">
        <div>
          <Link href="/forex" className="inline-flex items-center gap-1 px-3 py-1 fx-chip text-[10px] tracking-[0.16em] text-[#9AA3AE]">← FOREX TERMINAL</Link>
          <h1 className="mt-2 text-[26px] md:text-[30px] font-semibold tracking-tight bg-gradient-to-r from-white via-[#F2F3F5] to-[#F5D29B] bg-clip-text text-transparent">Backtest – možnost A</h1>
          <p className="text-[11px] text-[#5C6470] mt-1">Ali vstop v zadnjo 1H konsolidacijo ob odprtju Londona in New Yorka v preteklosti deluje? Zgodovinski preizkus, ne zagotovilo za prihodnost.</p>
        </div>

        {!b ? (
          <div className={panel}><p className="text-[12px] text-[#878E99]">Backtest še ni bil pognan.</p></div>
        ) : (() => {
          const r = b.rezultati as Record<string, { skupaj: Pov; razvoj: Pov; kontrola_12m: Pov; po_oknih: Record<string, Pov>; po_parih: Record<string, Pov>; po_letih: Record<string, Pov>; cone: Record<string, number> }>;
          const o = r[b.osnovna];
          const glavne = Object.keys(r).filter((k) => k.endsWith("|N4|K0.35"));
          const mreza = Object.keys(r).filter((k) => k.startsWith("intraday|trend|zadnje|"));
          return (
            <>
              <div className="flex flex-wrap gap-3 text-[10px] text-[#5C6470]">
                <span>Pripravljeno {b.pripravljeno}</span>
                {Object.entries(b.obdobje ?? {}).map(([par, v]) => <span key={par} className="font-mono">{par}: {(v as unknown[])[0] as string} – {(v as unknown[])[1] as string}</span>)}
              </div>

              {b.razlaga && <div className={panel}><h3 className={naslov}>Kaj to pomeni</h3><div className="mt-3"><Razlaga md={b.razlaga} /></div></div>}

              <div className={panel}>
                <h3 className={naslov}>Osnovna nastavitev</h3>
                <p className="text-[10px] text-[#5C6470] mt-0.5 mb-3">{opisNastavitve(b.osnovna)}</p>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
                  {[["Posli", o.skupaj.posli], ["Zadetki", `${o.skupaj.zadetki_pct ?? "–"} %`], ["Povp. R", o.skupaj.povp_R ?? "–"], ["Skupaj R", o.skupaj.skupaj_R ?? "–"], ["Kontrola 12 m", o.kontrola_12m.povp_R ?? "–"]].map(([k, v]) => (
                    <div key={k as string} className="p-3 fx-inner">
                      <p className="text-[9px] uppercase tracking-[0.12em] text-[#5C6470]">{k}</p>
                      <p className={`font-mono text-[18px] font-bold ${typeof v === "number" && k !== "Posli" ? barvaR(v) : "text-[#E8EAEC]"}`}>{v as string}</p>
                    </div>
                  ))}
                </div>
                <Krivulja tocke={b.krivulja as [string, number][]} />
                <p className="text-[10px] text-[#5C6470] mt-2">
                  Con: {o.cone.con} · prebite pred vstopom: {o.cone.prebite_pred_vstopom} · potekle brez vstopa: {o.cone.potekle} · cena prišla izven okna: {o.cone.izven_okna}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className={panel}>
                  <h3 className={naslov}>London proti New Yorku</h3>
                  <table className="w-full text-[11px] mt-3"><Glava /><tbody>
                    {Object.entries(o.po_oknih).map(([k, v]) => <Vrstica key={k} ime={k} p={v} />)}
                  </tbody></table>
                </div>
                <div className={panel}>
                  <h3 className={naslov}>Po parih in letih</h3>
                  <table className="w-full text-[11px] mt-3"><Glava /><tbody>
                    {Object.entries(o.po_parih).map(([k, v]) => <Vrstica key={k} ime={k} p={v} />)}
                    {Object.entries(o.po_letih).map(([k, v]) => <Vrstica key={k} ime={k} p={v} />)}
                  </tbody></table>
                </div>
              </div>

              <div className={`${panel} overflow-x-auto`}>
                <h3 className={naslov}>Vse različice</h3>
                <p className="text-[10px] text-[#5C6470] mt-0.5">Povp. R = povprečen izid posla v enotah tveganja (po stroških). Nad 0 = v preteklosti dobičkonosno. Kontrola = zadnjih 12 mesecev, ki jih pravila »niso videla«.</p>
                <table className="w-full text-[11px] mt-3"><Glava /><tbody>
                  {glavne.map((k) => <Vrstica key={k} ime={opisNastavitve(k)} p={r[k].skupaj} k={r[k].kontrola_12m} poudari={k === b.osnovna} />)}
                </tbody></table>
                <p className="text-[10px] text-[#5C6470] mt-4 mb-1">Občutljivost (intraday, s filtrom): N = najmanj ur v coni, K = največja širina cone glede na dnevni ATR</p>
                <table className="w-full text-[11px]"><Glava /><tbody>
                  {mreza.map((k) => <Vrstica key={k} ime={k.split("|").slice(3).join(" · ")} p={r[k].skupaj} k={r[k].kontrola_12m} poudari={k === b.osnovna} />)}
                </tbody></table>
              </div>

              {(b.primeri as Record<string, string>[]).length > 0 && (
                <div className={`${panel} overflow-x-auto`}>
                  <h3 className={naslov}>Zadnji posli (osnovna nastavitev)</h3>
                  <table className="w-full text-[10px] mt-3 font-mono">
                    <thead><tr className="text-[9px] uppercase text-[#5C6470] text-left">{["Čas", "Par", "Smer", "Okno", "Vstop", "SL", "TP", "Izhod", "R"].map((h) => <th key={h} className="py-1 pr-3">{h}</th>)}</tr></thead>
                    <tbody>
                      {(b.primeri as Record<string, string>[]).map((p, i) => (
                        <tr key={i} className="border-t border-white/[0.04]">
                          <td className="py-1 pr-3">{p.vstop_cas}</td><td className="pr-3">{p.par}</td><td className="pr-3">{p.smer}</td><td className="pr-3">{p.okno}</td>
                          <td className="pr-3">{p.vstop}</td><td className="pr-3">{p.sl}</td><td className="pr-3">{p.tp}</td><td className="pr-3">{p.razlog}</td>
                          <td className={`pr-3 ${barvaR(parseFloat(p.R))}`}>{p.R}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <details className={panel}>
                <summary className={`${naslov} cursor-pointer`}>Natančna pravila in predpostavke</summary>
                <pre className="mt-3 text-[11px] text-[#C6CAD1] whitespace-pre-wrap font-sans leading-relaxed">{b.pravila}</pre>
              </details>
            </>
          );
        })()}
      </div>
    </div>
  );
}
