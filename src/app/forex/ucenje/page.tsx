import Link from "next/link";
import { Suspense } from "react";
import ForexZavihki from "../components/ForexZavihki";
import { FOREXAI } from "@/lib/forex/forexai";
import BralnikLekcije from "./BralnikLekcije";
import RazlozenoCard from "../components/RazlozenoCard";

export const metadata = { title: "Učenje – fundamentalna analiza" };

export default function UcenjePage({ searchParams }: { searchParams: { n?: string } }) {
  const lekcije = [...(FOREXAI.lekcije ?? [])].sort((a, b) => a.n - b.n);
  // brez izbire: današnja lekcija (25. 10. 2026 = lekcija 1)
  const danes = Math.floor((Date.now() - Date.UTC(2026, 9, 25)) / 86400000) + 1;
  const privzeta = [...lekcije].reverse().find((l) => l.n <= danes) ?? lekcije[0];
  const izbrana = lekcije.find((l) => String(l.n) === searchParams?.n) ?? privzeta;
  const moduli = Array.from(new Set(lekcije.map((l) => l.modul)));
  const i = izbrana ? lekcije.indexOf(izbrana) : -1;

  return (
    <div className="min-h-screen fx-bg pt-14 text-[#E8EAEC]">
      <Suspense><ForexZavihki /></Suspense>
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-16 pt-8 fx-fade-up">
        <h1 className="mt-2 text-[26px] md:text-[30px] font-semibold tracking-tight bg-gradient-to-r from-white via-[#F2F3F5] to-[#F5D29B] bg-clip-text text-transparent">Učenje – fundamentalna analiza</h1>
        <p className="text-[12.5px] text-[#7A828E] mt-2 mb-7 max-w-3xl leading-relaxed">60 lekcij v 6 modulih, ena na dan (● = današnja). Vse so odprte – lahko greš naprej po svojem tempu. Vsaka nova lekcija poveže snov z dogajanjem na trgu tisti dan. Izobraževalna vsebina, ne finančni nasvet.</p>

        <RazlozenoCard />
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-start">
          <aside className="lg:sticky lg:top-32 flex flex-col gap-4 max-h-[calc(100vh-150px)] overflow-y-auto pr-1">
            {moduli.map((m) => (
              <div key={m}>
                <p className="text-[9px] uppercase tracking-[0.14em] text-[#E8B05C] mb-1.5">Modul {m}</p>
                <div className="flex flex-col gap-0.5">
                  {lekcije.filter((l) => l.modul === m).map((l) => (
                    <Link
                      key={l.n}
                      href={`/forex/ucenje?n=${l.n}`}
                      className={`px-2.5 py-1.5 rounded text-[11px] leading-snug ${izbrana?.n === l.n ? "bg-[#E8B05C]/10 text-[#E8B05C]" : "text-[#C6CAD1] hover:bg-white/[0.04]"}`}
                    >
                      <span className="font-mono text-[#5C6470] mr-1.5">{String(l.n).padStart(2, "0")}</span>{l.n === danes && <span className="text-[#3DD68C] mr-1">●</span>}
                      {l.naslov}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            {lekcije.length === 0 && <p className="text-[11px] text-[#5C6470]">Še ni lekcij.</p>}
          </aside>

          <main className="min-w-0">
            {izbrana ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-[10px] text-[#5C6470]">
                  <span>Modul {izbrana.modul} · {izbrana.datum}</span>
                  <span className="flex gap-3">
                    {i > 0 && <Link className="text-[#8fb0ff] hover:text-white" href={`/forex/ucenje?n=${lekcije[i - 1].n}`}>← prejšnja</Link>}
                    {i < lekcije.length - 1 && <Link className="text-[#8fb0ff] hover:text-white" href={`/forex/ucenje?n=${lekcije[i + 1].n}`}>naslednja →</Link>}
                  </span>
                </div>
                <BralnikLekcije key={izbrana.n} datoteka={izbrana.datoteka} />
              </>
            ) : null}
          </main>
        </div>
      </div>
    </div>
  );
}
