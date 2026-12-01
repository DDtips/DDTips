"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

const LASTNIK = "skolnik.dejan40@gmail.com";

const PARI = [
  { slug: "eur-usd", label: "EUR/USD" },
  { slug: "gbp-usd", label: "GBP/USD" },
  { slug: "usd-jpy", label: "USD/JPY" },
  { slug: "aud-usd", label: "AUD/USD" },
  { slug: "usd-cad", label: "USD/CAD" },
  { slug: "usd-chf", label: "USD/CHF" },
  { slug: "xau-usd", label: "XAU/USD" },
];

/** Glavna vrstica (56 px). Forex strani računajo s to višino (pt-14, sticky top 56). */
export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [lastnik, setLastnik] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setLastnik(data.user?.email === LASTNIK));
  }, []);

  if (pathname === "/login" || pathname === "/pending") return null;

  const odjava = async () => {
    await supabase.auth.signOut();
    router.replace("/login");
  };

  const aktiven = (href: string) =>
    href === "/forex" ? pathname === "/forex" : pathname.startsWith(href);

  const povezava = (href: string, label: string) => (
    <Link
      key={href}
      href={href}
      className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap transition-colors ${
        aktiven(href) ? "text-white bg-white/[0.07]" : "text-[#878E99] hover:text-[#E8EAEC]"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="fixed top-0 inset-x-0 z-[100] h-14 bg-[#0B0C0E]/95 backdrop-blur border-b border-white/[0.08]">
      <div className="h-full max-w-[1600px] mx-auto px-4 md:px-7 flex items-center gap-4">
        <Link href="/forex" className="flex items-baseline gap-2 shrink-0">
          <b className="text-[15px] tracking-[0.14em] font-bold text-white">DDTIPS</b>
          <span className="text-[10px] tracking-[0.3em] text-[#E8B05C] font-semibold">FOREX</span>
        </Link>

        <nav className="flex items-center gap-1 min-w-0 overflow-x-auto no-scrollbar">
          {povezava("/forex", "TERMINAL")}
          {povezava("/forex/analize", "ANALIZE")}
          <span className="hidden xl:block w-px h-4 bg-white/[0.08] mx-2" />
          <div className="hidden xl:flex items-center gap-0.5">
            {PARI.map((p) => povezava(`/forex/pairs/${p.slug}`, p.label))}
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-1 shrink-0">
          {lastnik && povezava("/admin-panel", "ADMIN")}
          <button
            onClick={odjava}
            className="px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-[0.12em] text-[#878E99] hover:text-[#FF6B7E] transition-colors"
          >
            ODJAVA
          </button>
        </div>
      </div>
    </header>
  );
}
