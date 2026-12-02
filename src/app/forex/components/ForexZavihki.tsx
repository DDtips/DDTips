"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

/** Glavna navigacija forex dela – vedno enaka na vseh straneh, da se znajdeš. */
export const ZAVIHKI = [
  { id: "pregled", href: "/forex", ime: "Pregled", opis: "koledar · bias · ideje", ikona: "◉" },
  { id: "novice", href: "/forex?zavihek=novice", ime: "Novice", opis: "vse na enem mestu", ikona: "≡" },
  { id: "analiza", href: "/forex?zavihek=analiza", ime: "Analize", opis: "trg · novice · research", ikona: "✦" },
  { id: "mentor", href: "/forex/mentor", ime: "Mentor", opis: "vprašaj in se uči", ikona: "?" },
  { id: "ucenje", href: "/forex/ucenje", ime: "Učenje", opis: "60 lekcij", ikona: "✎" },
  { id: "podatki", href: "/forex?zavihek=podatki", ime: "Podatki", opis: "obresti · makro", ikona: "▦" },
  { id: "viri", href: "/forex/viri", ime: "Viri", opis: "katere strani", ikona: "↗" },
] as const;

export default function ForexZavihki() {
  const pot = usePathname();
  const sp = useSearchParams();
  const z = sp.get("zavihek");
  const aktiven =
    pot.startsWith("/forex/mentor") ? "mentor"
    : pot.startsWith("/forex/ucenje") ? "ucenje"
    : pot.startsWith("/forex/viri") ? "viri"
    : pot === "/forex" ? (z === "novice" || z === "analiza" || z === "podatki" ? z : "pregled")
    : "";
  return (
    <nav className="sticky top-14 z-30 fx-glass border-b border-white/[0.06]">
      <div className="max-w-[1500px] mx-auto px-3 md:px-6 py-2 flex gap-1 overflow-x-auto no-scrollbar">
        {ZAVIHKI.map((t) => {
          const on = aktiven === t.id;
          return (
            <Link
              key={t.id}
              href={t.href}
              aria-current={on ? "page" : undefined}
              className={`group shrink-0 flex items-center gap-2.5 px-3 md:px-3.5 py-1.5 rounded-xl border transition-all ${
                on
                  ? "border-[#E8B05C]/35 bg-gradient-to-b from-[#E8B05C]/[0.16] to-[#E8B05C]/[0.05] shadow-[0_0_20px_-6px_rgba(232,176,92,0.5)]"
                  : "border-transparent hover:bg-white/[0.04] hover:border-white/[0.06]"
              }`}
            >
              <span
                className={`grid place-items-center w-7 h-7 rounded-lg text-[13px] transition-colors ${
                  on ? "bg-[#E8B05C] text-[#1a1306] font-bold" : "bg-white/[0.05] text-[#9AA3AE] group-hover:text-white"
                }`}
              >
                {t.ikona}
              </span>
              <span className="flex flex-col leading-tight">
                <span className={`text-[13px] font-semibold ${on ? "text-[#F5D29B]" : "text-[#C6CAD1] group-hover:text-white"}`}>{t.ime}</span>
                <span className="hidden md:block text-[10px] text-[#5C6470]">{t.opis}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
