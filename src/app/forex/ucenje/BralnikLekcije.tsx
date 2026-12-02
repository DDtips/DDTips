"use client";
import { useEffect, useState } from "react";
import { razcleni, slogRazdelka, SekcijaLekcije, Uvod } from "./LekcijaVsebina";
import { usePrebrane } from "./prebrane";

type Meta = { n: number; naslov: string; modul: string; datum: string; skupaj: number; danes: number };

/** Prebere lekcijo (markdown) in jo prikaže po razdelkih: uvod, kazalo, razlaga, kviz z izbiro, izrazi. */
export default function BralnikLekcije({ datoteka, meta }: { datoteka: string; meta: Meta }) {
  const [md, setMd] = useState<string | null>(null);
  const { prebrane, preklopi } = usePrebrane();
  useEffect(() => { fetch(datoteka).then((r) => r.text()).then(setMd).catch(() => setMd("Lekcije ni bilo mogoče naložiti.")); }, [datoteka]);

  const modulCrka = meta.modul.split(" ")[0];
  const prebrana = prebrane.has(meta.n);

  const glava = (
    <header className="fx-panel p-6 md:p-8 overflow-hidden bg-gradient-to-br from-[#E8B05C]/[0.09] via-transparent to-[#8fb0ff]/[0.05]">
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="px-2.5 py-1 rounded-full bg-[#E8B05C]/15 text-[#E8B05C] text-[12px] font-semibold">Lekcija {meta.n} / {meta.skupaj}</span>
        <span className="px-2.5 py-1 rounded-full bg-white/[0.05] text-[#C6CAD1] text-[12px]">Modul {meta.modul}</span>
        <span className="px-2.5 py-1 rounded-full bg-white/[0.05] text-[#9AA3AE] text-[12px]">{meta.datum}</span>
        {meta.n === meta.danes && <span className="px-2.5 py-1 rounded-full bg-[#3DD68C]/15 text-[#3DD68C] text-[12px] font-semibold">● današnja</span>}
        {prebrana && <span className="px-2.5 py-1 rounded-full bg-[#3DD68C]/10 text-[#3DD68C] text-[12px]">✓ prebrano</span>}
      </div>
      <div className="flex items-start gap-4 md:gap-5">
        <span className="hidden sm:grid place-items-center w-16 h-16 md:w-[72px] md:h-[72px] rounded-2xl bg-gradient-to-br from-[#F5D29B] via-[#E8B05C] to-[#B9822F] text-[#1a1306] shrink-0 shadow-[0_8px_24px_-8px_rgba(232,176,92,0.6)]">
          <span className="text-center leading-none">
            <span className="block text-[10px] font-bold opacity-70">{modulCrka}</span>
            <span className="block text-[26px] md:text-[28px] font-black">{String(meta.n).padStart(2, "0")}</span>
          </span>
        </span>
        <h1 className="text-[26px] md:text-[34px] leading-[1.15] font-semibold tracking-tight text-white">{meta.naslov}</h1>
      </div>
      <div className="mt-5 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <div className="h-full rounded-full bg-gradient-to-r from-[#E8B05C] to-[#F5D29B]" style={{ width: `${(meta.n / meta.skupaj) * 100}%` }} />
      </div>
    </header>
  );

  if (md === null) {
    return (
      <div className="flex flex-col gap-5">
        {glava}
        <div className="fx-skeleton h-[160px]" />
        <div className="fx-skeleton h-[420px]" />
      </div>
    );
  }

  const { uvod, razdelki } = razcleni(md);
  const resitve = razdelki.find((r) => r.naslov.toLowerCase().startsWith("rešitve"));
  const prikaz = razdelki.filter((r) => r !== resitve && r.vrstice.some((v) => v.trim()));

  return (
    <div className="flex flex-col gap-5">
      {glava}

      {uvod.some((v) => v.trim()) && (
        <div className="fx-panel p-5 md:p-7">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#E8B05C] mb-3 font-semibold">Kaj se boš naučil</p>
          <Uvod vrstice={uvod} />
        </div>
      )}

      {/* Kazalo */}
      <nav className="sticky top-[118px] z-20 -mx-1 px-1">
        <div className="fx-glass rounded-2xl border border-white/[0.07] p-1.5 flex gap-1 overflow-x-auto no-scrollbar">
          {prikaz.map((r) => {
            const s = slogRazdelka(r.naslov);
            return (
              <a key={r.id} href={`#${r.id}`} className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[13px] text-[#C6CAD1] hover:bg-white/[0.06] hover:text-white transition-colors">
                <span className="text-[13px]">{s.ikona}</span>{s.kratko}
              </a>
            );
          })}
        </div>
      </nav>

      {prikaz.map((r) => (
        <SekcijaLekcije key={r.id} r={r} resitve={r.naslov.toLowerCase().startsWith("kviz") ? resitve?.vrstice : undefined} />
      ))}

      <div className="flex justify-center pt-2">
        <button
          onClick={() => preklopi(meta.n)}
          className={`px-5 py-2.5 rounded-xl border text-[14px] font-semibold transition-all ${
            prebrana ? "border-[#3DD68C]/40 bg-[#3DD68C]/10 text-[#3DD68C] hover:bg-[#3DD68C]/15" : "border-[#E8B05C]/40 bg-[#E8B05C]/10 text-[#F5D29B] hover:bg-[#E8B05C]/20"
          }`}
        >
          {prebrana ? "✓ Prebrano – klikni za razveljavitev" : "Označi lekcijo kot prebrano"}
        </button>
      </div>
    </div>
  );
}
