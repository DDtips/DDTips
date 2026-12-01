"use client";
import { useEffect, useState } from "react";

type Dogodek = { title: string; country: string; date: string; time: string; impact: string };

function zdajLJ() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Ljubljana", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { datum: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute };
}

/** Zgornja vrstica zavihka Danes: smer USD, vrstni red valut, okno trgovanja in odštevanje do naslednje velike objave. */
export default function StatusVrstica({ usd, razvrstitev, rezim, dogodki }: { usd?: string; razvrstitev?: string | null; rezim?: string; dogodki: Dogodek[] }) {
  const [z, setZ] = useState<{ datum: string; min: number } | null>(null);
  useEffect(() => { setZ(zdajLJ()); const t = setInterval(() => setZ(zdajLJ()), 20_000); return () => clearInterval(t); }, []);

  let naslednji: (Dogodek & { cez: number }) | null = null;
  let blizu: Dogodek | null = null;
  if (z) {
    for (const e of dogodki) {
      if (e.impact !== "High" || e.date !== z.datum || !/^\d\d:\d\d$/.test(e.time)) continue;
      const m = +e.time.slice(0, 2) * 60 + +e.time.slice(3);
      if (Math.abs(m - z.min) <= 15) blizu = e;
      if (m >= z.min && (!naslednji || m - z.min < naslednji.cez)) naslednji = { ...e, cez: m - z.min };
    }
  }
  const okno = z ? (z.min >= 540 && z.min < 660 ? "London" : z.min >= 840 && z.min < 960 ? "New York" : null) : null;
  const usdBarva = (usd ?? "").includes("BULL") ? "text-[#3DD68C]" : (usd ?? "").includes("BEAR") ? "text-[#FF6B7E]" : "text-[#E8B05C]";

  return (
    <div className="flex flex-wrap items-stretch gap-2">
      <div className="px-3 py-2 rounded-lg bg-[#14161A] border border-white/[0.08] text-[11px]">
        <span className="text-[9px] uppercase tracking-[0.12em] text-[#5C6470] block">USD</span>
        <span className={`font-bold ${usdBarva}`}>{usd ?? "❓"}</span>
      </div>
      {rezim && (
        <div className="px-3 py-2 rounded-lg bg-[#14161A] border border-white/[0.08] text-[11px] max-w-[320px]">
          <span className="text-[9px] uppercase tracking-[0.12em] text-[#5C6470] block">Režim trga</span>
          <span className="text-[#C6CAD1] line-clamp-1" title={rezim}>{rezim}</span>
        </div>
      )}
      {razvrstitev && (
        <div className="px-3 py-2 rounded-lg bg-[#14161A] border border-white/[0.08] text-[11px] flex-1 min-w-[220px]">
          <span className="text-[9px] uppercase tracking-[0.12em] text-[#5C6470] block">Od najmočnejše do najšibkejše</span>
          <span className="font-mono text-[#C6CAD1]">{razvrstitev}</span>
        </div>
      )}
      <div className={`px-3 py-2 rounded-lg border text-[11px] ${okno ? "bg-[#3DD68C]/10 border-[#3DD68C]/30" : "bg-[#14161A] border-white/[0.08]"}`}>
        <span className="text-[9px] uppercase tracking-[0.12em] text-[#5C6470] block">Intraday okno</span>
        <span className={okno ? "text-[#3DD68C] font-bold" : "text-[#878E99]"}>{okno ? `ODPRTO · ${okno}` : "zaprto (09–11 · 14–16)"}</span>
      </div>
      <div className={`px-3 py-2 rounded-lg border text-[11px] ${blizu ? "bg-[#FF6B7E]/10 border-[#FF6B7E]/40" : "bg-[#14161A] border-white/[0.08]"}`}>
        <span className="text-[9px] uppercase tracking-[0.12em] text-[#5C6470] block">Naslednja velika objava</span>
        {blizu ? (
          <span className="text-[#FF6B7E] font-bold">⛔ {blizu.time} {blizu.country} {blizu.title} – ±15 min ne vstopaj</span>
        ) : naslednji ? (
          <span className="text-[#E8EAEC]">{naslednji.time} {naslednji.country} · čez {naslednji.cez >= 60 ? `${Math.floor(naslednji.cez / 60)} h ${naslednji.cez % 60} min` : `${naslednji.cez} min`}</span>
        ) : (
          <span className="text-[#878E99]">danes ni več velikih objav</span>
        )}
      </div>
    </div>
  );
}
