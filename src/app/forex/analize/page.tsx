import Link from "next/link";
import { Suspense } from "react";
import ForexZavihki from "../components/ForexZavihki";
import { FOREXAI } from "@/lib/forex/forexai";
import PorociloOkno from "./PorociloOkno";

export const metadata = { title: "Analize ekipe ForexAI – DDTips" };

const VRSTE = [
  { datoteka: "fx-analyses.html", ime: "FX Analyses", opis: "zgodba, grafi, ideje" },
  { datoteka: "fx-news-fundamentals.html", ime: "FX News & Fundamentals", opis: "kaj se je zgodilo, koledar, scenariji" },
];

export default function AnalizePage({ searchParams }: { searchParams: { mapa?: string; p?: string } }) {
  const mape = FOREXAI.porocila;
  const mapa = mape.find((m) => m.mapa === searchParams.mapa) ?? mape[0];
  const izbrana = mapa?.porocila.find((p) => p.datoteka === searchParams.p) ?? mapa?.porocila.find((p) => p.datoteka === "fx-analyses.html") ?? mapa?.porocila[0];

  return (
    <div className="min-h-screen fx-bg pt-14 text-[#E8EAEC]">
      <Suspense><ForexZavihki /></Suspense>
      <div className="max-w-[1100px] mx-auto px-4 md:px-8 pb-16 pt-8 fx-fade-up">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <Link href="/forex?zavihek=analiza" className="inline-flex items-center gap-1 px-3 py-1 fx-chip text-[10px] tracking-[0.16em] text-[#9AA3AE]">← ANALIZE</Link>
            <h1 className="mt-2 text-[26px] md:text-[30px] font-semibold tracking-tight bg-gradient-to-r from-white via-[#F2F3F5] to-[#F5D29B] bg-clip-text text-transparent">Analize ekipe ForexAI</h1>
            <p className="text-[11px] text-[#5C6470] mt-1">{FOREXAI.nacin}</p>
          </div>
          <span className="text-[10px] text-[#5C6470]">izvoz {FOREXAI.izvozeno}</span>
        </div>

        {!mapa || !izbrana ? (
          <p className="text-[12px] text-[#878E99]">Ni izvoženih poročil.</p>
        ) : (
          <>
            <div className="flex flex-wrap gap-2 mb-3">
              {VRSTE.filter((v) => mapa.porocila.some((p) => p.datoteka === v.datoteka)).map((v) => {
                const aktiven = v.datoteka === izbrana.datoteka;
                return (
                  <Link
                    key={v.datoteka}
                    href={`/forex/analize?mapa=${mapa.mapa}&p=${v.datoteka}`}
                    className={`px-4 py-2 rounded-lg border text-[12px] font-bold ${aktiven ? "border-[#E8B05C]/60 bg-[#E8B05C]/10 text-[#E8B05C]" : "border-white/[0.08] bg-white/[0.03] text-[#C6CAD1] hover:border-white/20"}`}
                  >
                    {v.ime}
                    <span className="block text-[9px] font-normal text-[#5C6470]">{v.opis}</span>
                  </Link>
                );
              })}
            </div>

            {mapa.porocila.some((p) => !VRSTE.some((v) => v.datoteka === p.datoteka)) && (
              <div className="flex flex-wrap items-center gap-1.5 mb-3">
                <span className="text-[9px] uppercase tracking-[0.14em] text-[#5C6470] mr-1">⚡ Flash ob objavah</span>
                {mapa.porocila
                  .filter((p) => !VRSTE.some((v) => v.datoteka === p.datoteka))
                  .sort((x, y) => x.datoteka.localeCompare(y.datoteka))
                  .map((p) => (
                    <Link
                      key={p.datoteka}
                      href={`/forex/analize?mapa=${mapa.mapa}&p=${p.datoteka}`}
                      title={p.naslov}
                      className={`px-2.5 py-1 rounded border text-[10px] ${p.datoteka === izbrana.datoteka ? "border-[#E8B05C]/60 text-[#E8B05C]" : "border-white/[0.06] text-[#878E99] hover:text-white"}`}
                    >
                      {p.datoteka.replace(/\.html$/, "").replace(/^(\d{2})(\d{2})-/, "$1:$2 ").replace(/-/g, " ")}
                    </Link>
                  ))}
              </div>
            )}

            <div className="flex flex-wrap gap-1.5 mb-5">
              {mape.map((m, i) => (
                <Link
                  key={m.mapa}
                  href={`/forex/analize?mapa=${m.mapa}&p=${izbrana.datoteka}`}
                  className={`px-2.5 py-1 rounded border font-mono text-[10px] ${m.mapa === mapa.mapa ? "border-white/30 text-white" : "border-white/[0.06] text-[#5C6470] hover:text-[#C6CAD1]"}`}
                >
                  {m.mapa}{i === 0 ? " · najnovejše" : ""}
                </Link>
              ))}
            </div>

            <PorociloOkno src={`/forexai/${mapa.mapa}/${izbrana.datoteka}`} naslov={izbrana.naslov} />
          </>
        )}
      </div>
    </div>
  );
}
