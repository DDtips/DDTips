"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Novica = { naslov: string; povezava: string; vir: string; cas: string; teme: string[] };
const TEME = ["Vse", "USD", "EUR", "GBP", "JPY", "Zlato", "Centralne banke", "Nafta", "Geopolitika"];

function pred(cas: string) {
  const m = Math.round((Date.now() - new Date(cas).getTime()) / 60000);
  if (m < 1) return "zdaj";
  if (m < 60) return `${m} min`;
  if (m < 1440) return `${Math.floor(m / 60)} h`;
  return `${Math.floor(m / 1440)} d`;
}

/** Novice z več virov (FinancialJuice, InvestingLive, FXStreet, Fed, ECB …). Samo naslovi in povezave na izvirnik. */
export default function NoviceCard({ najvec = 200, kompaktno = false }: { najvec?: number; kompaktno?: boolean }) {
  const [novice, setNovice] = useState<Novica[] | null>(null);
  const [viri, setViri] = useState<{ vir: string; ok: boolean }[]>([]);
  const [tema, setTema] = useState("Vse");
  const [vir, setVir] = useState("Vsi");
  const [, tick] = useState(0);

  useEffect(() => {
    const nalozi = () => fetch("/api/forex/novice").then((r) => r.json()).then((d) => { setNovice(d.novice ?? []); setViri(d.viri ?? []); }).catch(() => setNovice([]));
    nalozi();
    const t = setInterval(nalozi, 5 * 60_000);
    const u = setInterval(() => tick((x) => x + 1), 60_000);
    return () => { clearInterval(t); clearInterval(u); };
  }, []);

  const prikaz = useMemo(() => (novice ?? [])
    .filter((n) => (tema === "Vse" || n.teme.includes(tema)) && (vir === "Vsi" || n.vir === vir))
    .slice(0, najvec), [novice, tema, vir, najvec]);

  return (
    <section className="rounded-xl bg-[#14161A] border border-white/[0.08] p-4 md:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div>
          <h2 className="text-[14px] font-bold text-[#E8EAEC]">{kompaktno ? "Zadnje novice" : "Novice s trga"}</h2>
          <p className="text-[11px] text-[#6B7380] mt-0.5">Naslovi z več virov, osveženi vsakih 5 minut. Klik odpre izvirnik, <b className="text-[#C6CAD1]">?</b> vpraša mentorja, kaj novica pomeni.</p>
        </div>
        {kompaktno && <Link href="/forex?zavihek=novice" className="text-[11px] text-[#8fb0ff] hover:text-white">vse novice →</Link>}
      </div>

      {!kompaktno && (
        <div className="flex flex-col gap-2 mb-3">
          <div className="flex flex-wrap gap-1.5">
            {TEME.map((t) => (
              <button key={t} onClick={() => setTema(t)} className={`px-2.5 py-1 rounded-full border text-[11px] ${tema === t ? "border-[#E8B05C]/60 bg-[#E8B05C]/10 text-[#E8B05C]" : "border-white/[0.08] text-[#9AA3AE] hover:border-white/20"}`}>{t}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["Vsi", ...viri.map((v) => v.vir)].map((v) => {
              const st = viri.find((x) => x.vir === v);
              return (
                <button key={v} onClick={() => setVir(v)} className={`px-2 py-0.5 rounded border text-[10px] ${vir === v ? "border-[#8fb0ff]/60 text-[#8fb0ff]" : "border-white/[0.06] text-[#6B7380] hover:text-[#C6CAD1]"}`}>
                  {v}{st && !st.ok && " (ni dosegljiv)"}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {novice === null ? (
        <p className="text-[12px] text-[#5C6470] py-6 text-center">Nalagam novice…</p>
      ) : prikaz.length === 0 ? (
        <p className="text-[12px] text-[#5C6470] py-6 text-center">Ni novic za ta izbor.</p>
      ) : (
        <ul className={`flex flex-col divide-y divide-white/[0.05] ${kompaktno ? "" : "max-h-[75vh] overflow-y-auto pr-1"}`}>
          {prikaz.map((n, i) => (
            <li key={i} className="py-2 flex items-start gap-3">
              <span className="w-[42px] shrink-0 text-right font-mono text-[10px] text-[#5C6470] pt-0.5">{pred(n.cas)}</span>
              <div className="min-w-0 flex-1">
                <a href={n.povezava} target="_blank" rel="noopener noreferrer" className="text-[12.5px] text-[#E8EAEC] hover:text-[#E8B05C] leading-snug">{n.naslov}</a>
                <div className="flex flex-wrap gap-1.5 mt-0.5 text-[9px]">
                  <span className="text-[#6B7380]">{n.vir}</span>
                  {n.teme.map((t) => <span key={t} className="text-[#8fb0ff]/70">#{t}</span>)}
                </div>
              </div>
              <Link href={`/forex/mentor?q=${encodeURIComponent(`Razloži mi po domače, kaj pomeni ta novica za valute in zlato: "${n.naslov}"`)}`}
                className="shrink-0 w-6 h-6 rounded-full border border-white/[0.1] text-[11px] text-[#9AA3AE] hover:text-[#E8B05C] hover:border-[#E8B05C]/50 flex items-center justify-center" title="Vprašaj mentorja">?</Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
