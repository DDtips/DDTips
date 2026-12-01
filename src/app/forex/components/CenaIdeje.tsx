"use client";
import { useEffect, useState } from "react";

/** '1,0935–1,0990' → [1.0935, 1.099]; slovenski zapis (pika = tisočice, vejica = decimalke) */
function stevila(s: string | undefined): number[] {
  return (s ?? "").match(/\d[\d.]*(,\d+)?/g)?.map((x) => parseFloat(x.replace(/\./g, "").replace(",", "."))).filter((n) => !isNaN(n)) ?? [];
}

export default function CenaIdeje({ par, cona, prodaja, razveljavitev }: { par: string; cona?: string; prodaja: boolean; razveljavitev?: string }) {
  const [cena, setCena] = useState<number | null>(null);
  const [napaka, setNapaka] = useState(false);

  useEffect(() => {
    let ziv = true;
    const nalozi = () =>
      fetch(`/api/forex/cena?par=${encodeURIComponent(par)}`)
        .then((r) => r.json())
        .then((d) => { if (ziv) { setCena(typeof d.cena === "number" ? d.cena : null); setNapaka(d.cena == null); } })
        .catch(() => ziv && setNapaka(true));
    nalozi();
    const t = setInterval(nalozi, 60_000);
    return () => { ziv = false; clearInterval(t); };
  }, [par]);

  const [a, b] = stevila(cona);
  if (napaka || cena === null || a === undefined) {
    return napaka ? <p className="mt-3 text-[10px] text-[#5C6470]">Trenutna cena ni na voljo.</p> : <p className="mt-3 text-[10px] text-[#5C6470]">Nalagam ceno…</p>;
  }
  const spodaj = Math.min(a, b ?? a), zgoraj = Math.max(a, b ?? a);
  const pip = par.includes("JPY") ? 0.01 : 0.0001;
  const pipi = (x: number) => Math.round(Math.abs(x) / pip);
  const dec = par.includes("JPY") ? 3 : 5;
  const [razv] = stevila(razveljavitev);

  let besedilo: string, barva: string;
  if (razv !== undefined && (prodaja ? cena >= razv : cena <= razv)) {
    besedilo = "Čez razveljavitev – ideja tehnično ne velja"; barva = "text-[#FF6B7E] border-[#FF6B7E]/40 bg-[#FF6B7E]/10";
  } else if (cena >= spodaj && cena <= zgoraj) {
    besedilo = "V CONI – išči zavrnitev na grafu"; barva = "text-[#3DD68C] border-[#3DD68C]/40 bg-[#3DD68C]/10";
  } else if (prodaja ? cena < spodaj : cena > zgoraj) {
    const d = prodaja ? spodaj - cena : cena - zgoraj;
    besedilo = `Do cone še ${pipi(d)} pipov ${prodaja ? "↑" : "↓"} – počakaj`; barva = "text-[#E8B05C] border-[#E8B05C]/40 bg-[#E8B05C]/10";
  } else {
    const d = prodaja ? cena - zgoraj : spodaj - cena;
    besedilo = `${prodaja ? "Nad" : "Pod"} cono za ${pipi(d)} pipov – blizu razveljavitve`; barva = "text-[#FF6B7E] border-[#FF6B7E]/40 bg-[#FF6B7E]/10";
  }

  return (
    <div className={`mt-3 flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg border ${barva}`}>
      <span className="font-mono text-[13px] font-bold">Zdaj {cena.toFixed(dec).replace(".", ",")}</span>
      <span className="text-[11px] font-bold">{besedilo}</span>
    </div>
  );
}
