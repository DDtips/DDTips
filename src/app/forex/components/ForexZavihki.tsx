"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

/** Glavna navigacija forex dela – vedno enaka na vseh straneh, da se znajdeš. */
export const ZAVIHKI = [
  { id: "pregled", href: "/forex", ime: "Pregled", opis: "koledar · bias · ideje", ikona: "◉" },
  { id: "novice", href: "/forex?zavihek=novice", ime: "Novice", opis: "vse na enem mestu", ikona: "≡" },
  { id: "analiza", href: "/forex?zavihek=analiza", ime: "Analize", opis: "pregled trga · agenti", ikona: "✦" },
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
    <nav className="sticky top-14 z-30 bg-[#0E0F11]/95 backdrop-blur border-b border-white/[0.08]">
      <div className="max-w-[1500px] mx-auto px-3 md:px-6 flex gap-1 overflow-x-auto">
        {ZAVIHKI.map((t) => (
          <Link
            key={t.id}
            href={t.href}
            className={`shrink-0 px-3 md:px-4 py-2.5 border-b-2 transition-colors ${aktiven === t.id ? "border-[#E8B05C] text-[#E8B05C]" : "border-transparent text-[#9AA3AE] hover:text-white"}`}
          >
            <span className="text-[13px] font-bold tracking-[0.02em]"><span className="mr-1.5 opacity-70">{t.ikona}</span>{t.ime}</span>
            <span className="hidden md:block text-[9px] text-[#5C6470] font-normal">{t.opis}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
