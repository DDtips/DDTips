import Link from "next/link";
import { Suspense } from "react";
import ForexZavihki from "../components/ForexZavihki";
import { FOREXAI } from "@/lib/forex/forexai";
import BralnikLekcije from "./BralnikLekcije";
import SeznamLekcij from "./SeznamLekcij";
import RazlozenoCard from "../components/RazlozenoCard";

export const metadata = { title: "Učenje – fundamentalna analiza" };

export default function UcenjePage({ searchParams }: { searchParams: { n?: string } }) {
  const lekcije = [...(FOREXAI.lekcije ?? [])].sort((a, b) => a.n - b.n);
  // brez izbire: današnja lekcija (25. 10. 2026 = lekcija 1)
  const danes = Math.floor((Date.now() - Date.UTC(2026, 9, 25)) / 86400000) + 1;
  const privzeta = [...lekcije].reverse().find((l) => l.n <= danes) ?? lekcije[0];
  const izbrana = lekcije.find((l) => String(l.n) === searchParams?.n) ?? privzeta;
  const i = izbrana ? lekcije.indexOf(izbrana) : -1;
  const prej = i > 0 ? lekcije[i - 1] : null;
  const nasl = i >= 0 && i < lekcije.length - 1 ? lekcije[i + 1] : null;
  const seznam = lekcije.map(({ n, naslov, modul }) => ({ n, naslov, modul }));

  return (
    <div className="min-h-screen fx-bg pt-14 text-[#E8EAEC]">
      <Suspense><ForexZavihki /></Suspense>
      <div className="max-w-[1320px] mx-auto px-4 md:px-8 pb-20 pt-8 fx-fade-up">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#E8B05C] font-semibold">Tečaj · 6 modulov · 60 lekcij</p>
            <h1 className="mt-1.5 text-[28px] md:text-[34px] font-semibold tracking-tight bg-gradient-to-r from-white via-[#F2F3F5] to-[#F5D29B] bg-clip-text text-transparent">Učenje – fundamentalna analiza</h1>
            <p className="text-[14px] text-[#878E99] mt-2 max-w-2xl leading-relaxed">Ena lekcija na dan, vse so odprte – greš lahko po svojem tempu. Vsaka nova lekcija poveže snov z dogajanjem na trgu tisti dan. Izobraževalna vsebina, ne finančni nasvet.</p>
          </div>
          {lekcije.length > 0 && danes >= 1 && danes <= lekcije.length && izbrana?.n !== danes && (
            <Link href={`/forex/ucenje?n=${danes}`} className="px-4 py-2 rounded-xl border border-[#3DD68C]/40 bg-[#3DD68C]/10 text-[#3DD68C] text-[13.5px] font-semibold hover:bg-[#3DD68C]/15">
              ● Na današnjo lekcijo ({danes})
            </Link>
          )}
        </div>

        <RazlozenoCard />

        <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] gap-6 items-start">
          {/* Na telefonu: zložen seznam; na računalniku: lepljiv stolpec */}
          <details className="lg:hidden fx-panel p-4">
            <summary className="cursor-pointer text-[14px] font-semibold text-[#E8EAEC]">📚 Vse lekcije</summary>
            <div className="mt-3"><SeznamLekcij lekcije={seznam} izbrana={izbrana?.n} danes={danes} /></div>
          </details>
          <aside className="hidden lg:block lg:sticky lg:top-[128px] max-h-[calc(100vh-144px)] overflow-y-auto pr-1 pb-4">
            <SeznamLekcij lekcije={seznam} izbrana={izbrana?.n} danes={danes} />
          </aside>

          <main className="min-w-0 max-w-[860px] w-full">
            {izbrana ? (
              <>
                <BralnikLekcije
                  key={izbrana.n}
                  datoteka={izbrana.datoteka}
                  meta={{ n: izbrana.n, naslov: izbrana.naslov, modul: izbrana.modul, datum: izbrana.datum, skupaj: lekcije.length, danes }}
                />
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {prej ? (
                    <Link href={`/forex/ucenje?n=${prej.n}`} className="group fx-panel p-4 hover:!border-white/20">
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B7380]">← Prejšnja · {prej.n}</span>
                      <span className="block mt-1 text-[15px] font-medium text-[#E8EAEC] group-hover:text-white leading-snug">{prej.naslov}</span>
                    </Link>
                  ) : <span />}
                  {nasl && (
                    <Link href={`/forex/ucenje?n=${nasl.n}`} className="group fx-panel p-4 text-right hover:!border-[#E8B05C]/40 bg-gradient-to-l from-[#E8B05C]/[0.07] to-transparent">
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#E8B05C]">Naslednja · {nasl.n} →</span>
                      <span className="block mt-1 text-[15px] font-medium text-[#E8EAEC] group-hover:text-white leading-snug">{nasl.naslov}</span>
                    </Link>
                  )}
                </div>
              </>
            ) : (
              <p className="fx-panel p-6 text-[14px] text-[#878E99]">Še ni lekcij.</p>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
