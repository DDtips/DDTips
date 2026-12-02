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

  const usdTon = (usd ?? "").includes("BULL") ? "#3DD68C" : (usd ?? "").includes("BEAR") ? "#FF6B7E" : "#E8B05C";

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.3fr)_auto_minmax(0,1.2fr)] gap-2.5">
      <Ploscica oznaka="USD" ikona="$" barva={usdTon}>
        <span className={`text-[13px] font-bold ${usdBarva}`}>{usd ?? "❓"}</span>
      </Ploscica>
      {rezim ? (
        <Ploscica oznaka="Režim trga" ikona="◐" barva="#8fb0ff">
          <span className="text-[12.5px] text-[#C6CAD1] line-clamp-1" title={rezim}>{rezim}</span>
        </Ploscica>
      ) : <div className="hidden xl:block" />}
      {razvrstitev ? (
        <Ploscica oznaka="Od najmočnejše do najšibkejše" ikona="⇅" barva="#C792EA" className="col-span-2 md:col-span-2 xl:col-span-1">
          <span className="font-mono text-[12.5px] text-[#E8EAEC] truncate block" title={razvrstitev}>{razvrstitev}</span>
        </Ploscica>
      ) : <div className="hidden xl:block" />}
      <Ploscica oznaka="Intraday okno" ikona="◷" barva={okno ? "#3DD68C" : "#5C6470"} aktivno={!!okno}>
        <span className={`text-[12.5px] ${okno ? "text-[#3DD68C] font-bold" : "text-[#878E99]"}`}>{okno ? `ODPRTO · ${okno}` : "zaprto (09–11 · 14–16)"}</span>
      </Ploscica>
      <Ploscica oznaka="Naslednja velika objava" ikona="⚑" barva={blizu ? "#FF6B7E" : "#E8B05C"} aktivno={!!blizu} className="col-span-2 md:col-span-2 xl:col-span-1">
        {blizu ? (
          <span className="text-[12.5px] text-[#FF6B7E] font-bold">⛔ {blizu.time} {blizu.country} {blizu.title} – ±15 min ne vstopaj</span>
        ) : naslednji ? (
          <span className="text-[12.5px] text-[#E8EAEC]">
            <span className="font-mono">{naslednji.time}</span> {naslednji.country}
            <span className="ml-1.5 px-1.5 py-0.5 rounded-md bg-[#E8B05C]/10 text-[#E8B05C] text-[11px] font-mono">čez {naslednji.cez >= 60 ? `${Math.floor(naslednji.cez / 60)} h ${naslednji.cez % 60} min` : `${naslednji.cez} min`}</span>
          </span>
        ) : (
          <span className="text-[12.5px] text-[#878E99]">danes ni več velikih objav</span>
        )}
      </Ploscica>
    </div>
  );
}

function Ploscica({ oznaka, ikona, barva, aktivno, className = "", children }: {
  oznaka: string; ikona: string; barva: string; aktivno?: boolean; className?: string; children: React.ReactNode;
}) {
  return (
    <div
      className={`fx-tile flex items-center gap-3 px-3.5 py-2.5 min-w-0 ${className}`}
      style={aktivno ? { borderColor: `${barva}66`, background: `linear-gradient(180deg, ${barva}1f, ${barva}0a)` } : undefined}
    >
      <span className="grid place-items-center w-8 h-8 rounded-lg text-[14px] shrink-0" style={{ color: barva, background: `${barva}1a`, boxShadow: `inset 0 0 0 1px ${barva}33` }}>{ikona}</span>
      <div className="min-w-0">
        <span className="text-[9.5px] uppercase tracking-[0.14em] text-[#6B7380] block mb-0.5">{oznaka}</span>
        {children}
      </div>
    </div>
  );
}
