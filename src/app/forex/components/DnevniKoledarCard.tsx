"use client";
import { useEffect, useMemo, useState } from "react";

export interface KoledarDogodek {
  title: string; country: string; date: string; time: string; impact: string;
  estimate: string | null; previous: string | null; actual: string | null;
}

const BARVA_VALUTE: Record<string, string> = {
  USD: "text-[#3DD68C]", EUR: "text-[#8fb0ff]", GBP: "text-[#c084fc]", JPY: "text-[#FF6B7E]",
  AUD: "text-[#E8B05C]", NZD: "text-[#E8B05C]", CAD: "text-[#f97316]", CHF: "text-[#9AA3AE]", CNY: "text-[#FF6B7E]",
};

/** datum in ura v Ljubljani (YYYY-MM-DD, HH:MM) */
function ljubljana(d: Date) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Ljubljana", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(d).map((x) => [x.type, x.value])
  );
  return { datum: `${p.year}-${p.month}-${p.day}`, ura: `${p.hour}:${p.minute}` };
}

function lepDatum(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString("sl-SI", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
}

export default function DnevniKoledarCard({ dogodki, valuteIdej, izvozeno }: { dogodki: KoledarDogodek[]; valuteIdej: string[]; izvozeno: string }) {
  const [zdaj, setZdaj] = useState<{ datum: string; ura: string } | null>(null);
  useEffect(() => {
    const posodobi = () => setZdaj(ljubljana(new Date()));
    posodobi();
    const t = setInterval(posodobi, 30_000);
    return () => clearInterval(t);
  }, []);

  // danes; če danes ni dogodkov (vikend), prvi naslednji dan z dogodki
  const { dan, seznam } = useMemo(() => {
    if (!zdaj) return { dan: null as string | null, seznam: [] as KoledarDogodek[] };
    const dnevi = Array.from(new Set(dogodki.map((e) => e.date))).sort();
    const izbran = dnevi.includes(zdaj.datum) ? zdaj.datum : dnevi.find((d) => d > zdaj.datum) ?? null;
    return { dan: izbran, seznam: dogodki.filter((e) => e.date === izbran) };
  }, [dogodki, zdaj]);

  const naslednji = zdaj && dan === zdaj.datum ? seznam.find((e) => e.time >= zdaj.ura) : seznam[0];

  return (
    <div className="p-5 rounded-xl bg-[#14161A] border border-white/[0.08] h-full flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]">Dnevni koledar</h3>
          <p className="text-[10px] text-[#5C6470] mt-0.5 first-letter:uppercase">
            {dan ? lepDatum(dan) : "nalagam…"}{zdaj && dan && dan !== zdaj.datum ? " · danes ni objav" : ""}
          </p>
        </div>
        <span className="text-[9px] text-[#5C6470] text-right leading-tight">slovenski čas<br />HIGH in MEDIUM</span>
      </div>

      <div className="flex flex-col gap-1.5 flex-1">
        {zdaj && seznam.length === 0 && (
          <p className="text-[11px] text-[#5C6470] py-6 text-center">V naslednjih dneh ni pomembnih objav.</p>
        )}
        {seznam.map((e, i) => {
          const mimo = zdaj && dan === zdaj.datum && e.time < zdaj.ura;
          const jeNaslednji = e === naslednji;
          const zaIdejo = valuteIdej.includes(e.country);
          return (
            <div
              key={i}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg border ${jeNaslednji ? "border-[#E8B05C]/50 bg-[#E8B05C]/[0.06]" : "border-white/[0.05] bg-[#111315]"} ${mimo ? "opacity-45" : ""}`}
            >
              <span className="font-mono text-[11px] text-[#C6CAD1] w-[38px] shrink-0">{e.time}</span>
              <span className={`font-mono text-[10px] font-bold w-[30px] shrink-0 ${BARVA_VALUTE[e.country] ?? "text-[#C6CAD1]"}`}>{e.country}</span>
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${e.impact === "High" ? "bg-[#FF6B7E]" : "bg-[#E8B05C]"}`} title={e.impact} />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-[#E8EAEC] truncate" title={e.title}>{e.title}</p>
                {zaIdejo && <p className="text-[9px] text-[#E8B05C] font-bold tracking-[0.06em]">⚡ vpliva na aktivno idejo</p>}
              </div>
              <div className="text-right shrink-0 font-mono text-[10px] leading-tight">
                {e.actual ? (
                  <span className="text-white font-bold">{e.actual}</span>
                ) : (
                  <span className="text-[#C6CAD1]">{e.estimate ?? "–"}</span>
                )}
                <span className="block text-[9px] text-[#5C6470]">prej {e.previous ?? "–"}</span>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-[9px] text-[#3A4048]">
        Napoved = konsenz, krepko = dejanska vrednost · stanje ob izvozu {izvozeno}
      </p>
    </div>
  );
}
