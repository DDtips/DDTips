"use client";
import React, { useState } from "react";
import { ui } from "./ui";

type Val = -1 | 0 | 1;
type Opcija = { v: Val; text: string };

const KONTROLE: { key: keyof Stanje; label: string; opcije: Opcija[] }[] = [
  { key: "fed",  label: "Obresti Fed",        opcije: [{ v: 1, text: "Dvig" },   { v: 0, text: "Drži" },     { v: -1, text: "Niža" }] },
  { key: "cpi",  label: "Inflacija ZDA",      opcije: [{ v: 1, text: "Raste" },  { v: 0, text: "Stabilna" }, { v: -1, text: "Pada" }] },
  { key: "nfp",  label: "Trg dela (NFP)",     opcije: [{ v: 1, text: "Močan" },  { v: 0, text: "V skladu" }, { v: -1, text: "Šibek" }] },
  { key: "geo",  label: "Geopolitično tveg.", opcije: [{ v: 1, text: "Visoko" }, { v: 0, text: "Nizko" }] },
];

interface Stanje { fed: Val; cpi: Val; nfp: Val; geo: Val }
const ZACETNO: Stanje = { fed: 0, cpi: 0, nfp: 0, geo: 0 };

/** Poenostavljen model: vpliv makro presenečenj na EUR/USD in zlato. */
function izracun(s: Stanje) {
  let eur = 0, xau = 0;
  eur -= 2 * s.fed; xau -= 2 * s.fed;   // jastrebji Fed → močan USD, dražji oportunitetni strošek zlata
  eur -= s.cpi;     xau += s.cpi;       // inflacija → Fed jastrebji (USD+), zlato kot zaščita
  eur -= s.nfp;     xau -= s.nfp;       // močan trg dela → USD+
  if (s.geo === 1) { eur -= 2; xau += 3; } // beg v varno: USD in zlato
  return { eur, xau };
}

function ocena(score: number) {
  if (score >= 2)  return { text: "MOČNO BULLISH", color: "#3DD68C", pct: 85 };
  if (score > 0)   return { text: "BULLISH",       color: "#3DD68C", pct: 65 };
  if (score <= -2) return { text: "MOČNO BEARISH", color: "#FF6B7E", pct: 15 };
  if (score < 0)   return { text: "BEARISH",       color: "#FF6B7E", pct: 35 };
  return { text: "NEVTRALNO", color: "#9AA3AE", pct: 50 };
}

function Preklop({ label, opcije, value, onChange }: { label: string; opcije: Opcija[]; value: Val; onChange: (v: Val) => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className={ui.label}>{label}</span>
      <div className="flex bg-[#0E0F11] rounded-lg border border-white/[0.06] p-0.5">
        {opcije.map((o) => (
          <button
            key={o.v}
            onClick={() => onChange(o.v)}
            className={`flex-1 py-1.5 rounded-md text-[10px] font-bold transition-colors ${
              value === o.v ? "bg-[#22262C] text-[#E8EAEC]" : "text-[#5C6470] hover:text-[#C6CAD1]"
            }`}
          >
            {o.text}
          </button>
        ))}
      </div>
    </div>
  );
}

function Rezultat({ naslov, simbol, score }: { naslov: string; simbol: string; score: number }) {
  const o = ocena(score);
  return (
    <div className={`${ui.inner} p-5 flex flex-col items-center gap-4`} style={{ borderTop: `3px solid ${o.color}` }}>
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-[22px] text-[#E8EAEC]">{simbol}</span>
        <span className="text-[13px] font-bold text-[#E8EAEC]">{naslov}</span>
      </div>
      <div className="w-[85%] h-[4px] bg-[#22262C] rounded-full relative">
        <div className="absolute left-1/2 top-0 w-[1px] h-full bg-[#3A4048]" />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full transition-all duration-500"
          style={{ left: `calc(${o.pct}% - 7px)`, background: o.color }}
        />
      </div>
      <span className="font-mono text-[10px] font-bold tracking-[0.14em] px-3 py-1 rounded border" style={{ color: o.color, borderColor: `${o.color}55` }}>
        {o.text} <span className="text-[#5C6470]">({score > 0 ? "+" : ""}{score})</span>
      </span>
    </div>
  );
}

export default function FundamentalSimulator() {
  const [s, setS] = useState<Stanje>(ZACETNO);
  const { eur, xau } = izracun(s);

  return (
    <div className={`${ui.panel} flex flex-col gap-5 h-full`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className={ui.title}>Kaj-če simulator</h3>
          <p className={ui.sub}>Izberi makro presenečenje in poglej smer EUR/USD in zlata · poenostavljen učni model</p>
        </div>
        <button
          onClick={() => setS(ZACETNO)}
          className="text-[10px] font-bold text-[#878E99] hover:text-[#E8EAEC] border border-white/[0.08] px-3 py-1.5 rounded-lg transition-colors"
        >
          Ponastavi
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Rezultat naslov="EUR/USD" simbol="€" score={eur} />
        <Rezultat naslov="Zlato (XAU/USD)" simbol="Au" score={xau} />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-auto">
        {KONTROLE.map((k) => (
          <Preklop
            key={k.key}
            label={k.label}
            opcije={k.opcije}
            value={s[k.key]}
            onChange={(v) => setS((prev) => ({ ...prev, [k.key]: v }))}
          />
        ))}
      </div>
    </div>
  );
}
