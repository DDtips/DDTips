"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Dogodek = { title: string; country: string; date: string; time: string; impact: string; estimate: string | null; previous: string | null; actual: string | null };

const ZASTAVE: Record<string, string> = { USD: "🇺🇸", EUR: "🇪🇺", GBP: "🇬🇧", JPY: "🇯🇵", CHF: "🇨🇭", CAD: "🇨🇦", AUD: "🇦🇺", NZD: "🇳🇿", CNY: "🇨🇳" };

/** Kateri lekciji pripada objava – da se ob koledarju sproti učiš. */
const LEKCIJE: [RegExp, number, string][] = [
  [/PCE/i, 5, "PCE – Fedova mera inflacije"],
  [/CPI|Consumer Price|HICP|Inflation/i, 5, "inflacija (CPI)"],
  [/PPI|Producer Price/i, 6, "cene proizvajalcev"],
  [/Non-?Farm|Payroll|Unemployment|Jobless|Employment|ADP|JOLTS|Earnings|Claimant/i, 7, "trg dela"],
  [/PMI|ISM|ZEW|Ifo|Sentiment|Confidence/i, 8, "razpoloženje podjetij (PMI)"],
  [/Retail Sales|Spending/i, 9, "potrošnja"],
  [/GDP/i, 2, "BDP"],
  [/Minutes/i, 17, "zapisnik centralne banke"],
  [/Rate Decision|Interest Rate|Monetary Policy|Press Conference|Statement/i, 16, "odločitev centralne banke"],
  [/Speaks|Speech|Testifies/i, 16, "govor centralnega bankirja"],
  [/Trade Balance|Current Account/i, 44, "trgovinska bilanca"],
  [/Crude|Oil/i, 54, "nafta"],
];

function lekcija(t: string) { for (const [r, n, o] of LEKCIJE) if (r.test(t)) return { n, o }; return null; }

function zdajLJ() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Ljubljana", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { datum: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute };
}
const stevilo = (s: string | null) => { if (!s) return null; const m = s.replace(",", ".").match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : null; };
const DNEVI = ["ned", "pon", "tor", "sre", "čet", "pet", "sob"];
const DNEVI_DOLGO = ["nedelja", "ponedeljek", "torek", "sreda", "četrtek", "petek", "sobota"];
function ponedeljek(d: string) {
  const t = new Date(d + "T12:00:00Z");
  t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 6) % 7));
  return t.toISOString().slice(0, 10);
}
function imeDneva(d: string, danes: string) {
  const dt = new Date(d + "T12:00:00Z");
  const jutri = new Date(danes + "T12:00:00Z"); jutri.setUTCDate(jutri.getUTCDate() + 1);
  const pre = d === danes ? "Danes" : d === jutri.toISOString().slice(0, 10) ? "Jutri" : DNEVI[dt.getUTCDay()];
  return `${pre} ${dt.getUTCDate()}. ${dt.getUTCMonth() + 1}.`;
}

/** Ekonomski koledar po dnevih: velike (rdeče) in srednje (rumene) objave, pričakovano proti dejanskemu, povezava na lekcijo. */
export default function KoledarTedenCard({ dogodki, izvozeno }: { dogodki: Dogodek[]; izvozeno?: string }) {
  const [z, setZ] = useState<{ datum: string; min: number } | null>(null);
  const [samoVelike, setSamoVelike] = useState(false);
  const [dan, setDan] = useState<string | null>(null);
  const [nacin, setNacin] = useState<"teden" | "dan">("teden");
  const [teden, setTeden] = useState<string | null>(null);
  useEffect(() => { setZ(zdajLJ()); const t = setInterval(() => setZ(zdajLJ()), 30_000); return () => clearInterval(t); }, []);

  const dnevi = useMemo(() => Array.from(new Set(dogodki.map((e) => e.date))).sort(), [dogodki]);
  const danes = z?.datum ?? dnevi[0];
  const izbran = dan ?? (dnevi.includes(danes) ? danes : dnevi.find((d) => d >= danes) ?? dnevi[0]);
  const tedni = Array.from(new Set(dnevi.map(ponedeljek))).sort();
  const tedenIzbran = teden ?? (tedni.includes(ponedeljek(danes)) ? ponedeljek(danes) : tedni[0]);
  const vrstice = dogodki
    .filter((e) => (nacin === "dan" ? e.date === izbran : ponedeljek(e.date) === tedenIzbran) && (!samoVelike || e.impact === "High"))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  return (
    <section className="fx-panel p-4 md:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div>
          <h2 className="text-[14px] font-bold text-[#E8EAEC]">Ekonomski koledar</h2>
          <p className="text-[11px] text-[#6B7380] mt-0.5">Slovenski čas. <span className="text-[#FF6B7E]">●</span> velika objava (±15 min ne vstopaj) · <span className="text-[#E8B05C]">●</span> srednja. Trg premakne <b className="text-[#C6CAD1]">razlika</b> med dejanskim in pričakovanim.</p>
        </div>
        <label className="flex items-center gap-1.5 text-[11px] text-[#9AA3AE] cursor-pointer select-none">
          <input type="checkbox" checked={samoVelike} onChange={(e) => setSamoVelike(e.target.checked)} className="accent-[#E8B05C]" />
          samo velike
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 mb-2">
        {(["teden", "dan"] as const).map((n) => (
          <button key={n} onClick={() => setNacin(n)} className={`px-3 py-1.5 rounded-lg border text-[11px] font-bold ${nacin === n ? "border-[#8fb0ff]/60 bg-[#8fb0ff]/10 text-[#8fb0ff]" : "border-white/[0.08] text-[#9AA3AE] hover:border-white/20"}`}>{n === "teden" ? "Cel teden" : "Po dnevih"}</button>
        ))}
        {nacin === "teden" && tedni.map((t) => {
          const kon = new Date(t + "T12:00:00Z"); kon.setUTCDate(kon.getUTCDate() + 6);
          const ime = t === ponedeljek(danes) ? "Ta teden" : t > ponedeljek(danes) ? "Naslednji teden" : "Prejšnji teden";
          return (
            <button key={t} onClick={() => setTeden(t)} className={`px-3 py-1.5 rounded-lg border text-[11px] ${tedenIzbran === t ? "border-[#E8B05C]/60 bg-[#E8B05C]/10 text-[#E8B05C]" : "border-white/[0.08] text-[#C6CAD1] hover:border-white/20"}`}>
              {ime} <span className="text-[#6B7380]">{+t.slice(8)}. {+t.slice(5, 7)}.–{kon.getUTCDate()}. {kon.getUTCMonth() + 1}.</span>
            </button>
          );
        })}
      </div>

      {nacin === "dan" && <div className="flex gap-1.5 overflow-x-auto pb-2 mb-2">
        {dnevi.map((d) => {
          const st = dogodki.filter((e) => e.date === d && e.impact === "High").length;
          return (
            <button key={d} onClick={() => setDan(d)}
              className={`shrink-0 px-3 py-1.5 rounded-lg border text-[11px] ${izbran === d ? "border-[#E8B05C]/60 bg-[#E8B05C]/10 text-[#E8B05C]" : d < danes ? "border-white/[0.05] text-[#5C6470]" : "border-white/[0.08] text-[#C6CAD1] hover:border-white/20"}`}>
              {imeDneva(d, danes)}{st > 0 && <span className="ml-1.5 text-[#FF6B7E]">{st}●</span>}
            </button>
          );
        })}
      </div>}

      {vrstice.length === 0 ? (
        <p className="text-[12px] text-[#6B7380] py-6 text-center">{nacin === "dan" ? "Ta dan" : "Ta teden"} ni {samoVelike ? "velikih " : ""}objav{nacin === "teden" ? " v podatkih (celoten teden se naloži ob naslednjem zagonu ekipe)" : ""}.</p>
      ) : (
        <div className={`overflow-x-auto ${nacin === "teden" ? "max-h-[70vh] overflow-y-auto" : ""}`}>
          <table className="w-full text-[12px]">
            <thead>
              <tr className="text-left text-[10px] uppercase tracking-[0.08em] text-[#5C6470]">
                <th className="py-1.5 pr-2 font-semibold w-[52px]">Ura</th>
                <th className="py-1.5 pr-2 font-semibold">Objava</th>
                <th className="py-1.5 pr-2 font-semibold text-right">Prej</th>
                <th className="py-1.5 pr-2 font-semibold text-right">Pričak.</th>
                <th className="py-1.5 font-semibold text-right">Dejansko</th>
              </tr>
            </thead>
            <tbody>
              {vrstice.map((e, i) => {
                const novDan = nacin === "teden" && (i === 0 || vrstice[i - 1].date !== e.date);
                const m = /^\d\d:\d\d$/.test(e.time) ? +e.time.slice(0, 2) * 60 + +e.time.slice(3) : null;
                const mimo = z && (e.date < z.datum || (e.date === z.datum && m !== null && m < z.min - 15));
                const blizu = z && e.date === z.datum && m !== null && Math.abs(m - z.min) <= 15 && e.impact === "High";
                const a = stevilo(e.actual), p = stevilo(e.estimate);
                const pres = a !== null && p !== null && a !== p ? (a > p ? "▲ nad" : "▼ pod") : null;
                const l = lekcija(e.title);
                const dt = new Date(e.date + "T12:00:00Z");
                return (
                  <React.Fragment key={i}>
                  {novDan && (
                    <tr className="sticky top-0 bg-[#1A1D22] z-[1]">
                      <td colSpan={5} className={`py-1.5 px-1 text-[11px] font-bold ${e.date === danes ? "text-[#E8B05C]" : e.date < danes ? "text-[#5C6470]" : "text-[#C6CAD1]"}`}>
                        {e.date === danes ? "DANES · " : ""}{DNEVI_DOLGO[dt.getUTCDay()]} {dt.getUTCDate()}. {dt.getUTCMonth() + 1}.
                        <span className="ml-2 font-normal text-[#FF6B7E]">{vrstice.filter((x) => x.date === e.date && x.impact === "High").length || ""}{vrstice.some((x) => x.date === e.date && x.impact === "High") ? "● velikih" : ""}</span>
                      </td>
                    </tr>
                  )}
                  <tr className={`border-t border-white/[0.05] ${mimo ? "opacity-50" : ""} ${blizu ? "bg-[#FF6B7E]/10" : ""}`}>
                    <td className="py-2 pr-2 font-mono text-[#C6CAD1] align-top">{e.time}</td>
                    <td className="py-2 pr-2 align-top">
                      <span className={`mr-1.5 ${e.impact === "High" ? "text-[#FF6B7E]" : "text-[#E8B05C]"}`}>●</span>
                      <span className="mr-1">{ZASTAVE[e.country] ?? ""}</span>
                      <span className="text-[10px] font-bold text-[#878E99] mr-1.5">{e.country}</span>
                      <span className="text-[#E8EAEC]">{e.title}</span>
                      {l && (
                        <Link href={`/forex/ucenje?n=${l.n}`} className="ml-2 text-[10px] text-[#3DD68C]/80 hover:text-[#3DD68C] whitespace-nowrap" title={`Lekcija ${l.n}: ${l.o}`}>📘 {l.o}</Link>
                      )}
                    </td>
                    <td className="py-2 pr-2 text-right font-mono text-[#878E99] align-top">{e.previous ?? "–"}</td>
                    <td className="py-2 pr-2 text-right font-mono text-[#C6CAD1] align-top">{e.estimate ?? "–"}</td>
                    <td className="py-2 text-right font-mono align-top whitespace-nowrap">
                      {e.actual ? <span className="text-white font-bold">{e.actual}</span> : <span className="text-[#3A4048]">čaka</span>}
                      {pres && <span className={`block text-[9px] ${pres.startsWith("▲") ? "text-[#3DD68C]" : "text-[#FF6B7E]"}`}>{pres} pričak.</span>}
                    </td>
                  </tr>
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {izvozeno && <p className="mt-2 text-[9px] text-[#3A4048]">Podatki osveženi ob zadnji objavi ekipe ({izvozeno}).</p>}
    </section>
  );
}
