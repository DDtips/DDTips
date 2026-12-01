"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_SECTIONS = [
  { id: "ideje",    label: "TRADE IDEJE",    n: "★" },
  { id: "rezultati", label: "STRAŽAR & REZULTATI", n: "✓" },
  { id: "agenti",   label: "EKIPA FOREXAI",  n: "00" },
  { id: "bias",     label: "MASTER BIAS",    n: "01" },
  { id: "simulator",label: "SIMULATOR",       n: "02" },
  { id: "yields",   label: "YIELD CURVE",     n: "03" },
  { id: "sentiment",label: "SENTIMENT",        n: "04" },
  { id: "guidance", label: "FORWARD GUIDANCE", n: "05" },
  { id: "obresti",  label: "OBRESTI",          n: "06" },
  { id: "makro",    label: "MAKRO & PODATKI",  n: "07" },
];

const PAIR_LINKS = [
  { slug: "eur-usd", label: "EUR/USD", sub: "Glavni par"    },
  { slug: "gbp-usd", label: "GBP/USD", sub: "Funt"         },
  { slug: "usd-jpy", label: "USD/JPY", sub: "Carry"        },
  { slug: "aud-usd", label: "AUD/USD", sub: "Risk"         },
  { slug: "usd-cad", label: "USD/CAD", sub: "Nafta"        },
  { slug: "usd-chf", label: "USD/CHF", sub: "Safe haven"   },
  { slug: "xau-usd", label: "XAU/USD", sub: "Zlato"        },
];

export default function ForexSidebarNav() {
  const [activeSec, setActiveSec] = useState("ideje");
  const pathname = usePathname();
  const isMain = pathname === "/forex";

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: "smooth" });
    }
    setActiveSec(id);
  };

  useEffect(() => {
    if (!isMain) return;
    const onScroll = () => {
      let cur = NAV_SECTIONS[0].id;
      for (const s of NAV_SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < 180) cur = s.id;
      }
      setActiveSec(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isMain]);

  const activeSlug = pathname.split("/pairs/")[1] ?? null;

  return (
    <aside className="hidden lg:block w-[208px] shrink-0">
      <div
        className="sticky flex flex-col gap-0.5 py-6 border-r border-white/[0.08]"
        style={{ top: 96, height: "calc(100vh - 96px)", overflowY: "auto" }}
      >
        {/* Section nav (only on main forex page) */}
        {isMain && (
          <>
            <span className="px-6 mb-1 text-[8px] tracking-[0.3em] text-[#3A4048] font-bold uppercase">Sekcije</span>
            {NAV_SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => goTo(s.id)}
                className={`flex items-center gap-2.5 px-6 py-[9px] text-[10px] font-semibold tracking-[0.12em] border-l-2 transition-all whitespace-nowrap ${
                  activeSec === s.id
                    ? "text-[#E8EAEC] border-l-[#E8B05C] bg-[rgba(232,176,92,0.06)]"
                    : "text-[#878E99] border-l-transparent hover:text-[#C6CAD1]"
                }`}
              >
                <span className="font-mono text-[10px] text-[#5C6470]">{s.n}</span>
                {s.label}
              </button>
            ))}
            <div className="mx-4 my-3 border-t border-white/[0.06]" />
          </>
        )}

        <Link
          href="/forex/analize"
          className="flex items-center gap-2 px-6 py-[9px] text-[10px] font-bold tracking-[0.12em] text-[#E8B05C] hover:text-white transition-colors border-l-2 border-l-transparent mb-2"
        >
          ▤ ANALIZE EKIPE
        </Link>

        {/* Back link when on pair page */}
        {!isMain && (
          <Link
            href="/forex"
            className="flex items-center gap-2 px-6 py-[9px] text-[10px] text-[#878E99] hover:text-[#C6CAD1] transition-colors border-l-2 border-l-transparent mb-2"
          >
            <span className="text-[#E8B05C]">←</span> FOREX MAIN
          </Link>
        )}

        {/* Pair links */}
        <span className="px-6 mb-1 text-[8px] tracking-[0.3em] text-[#3A4048] font-bold uppercase">Pari</span>
        {PAIR_LINKS.map((p) => (
          <Link
            key={p.slug}
            href={`/forex/pairs/${p.slug}`}
            className={`flex items-center justify-between px-6 py-[8px] border-l-2 transition-all ${
              activeSlug === p.slug
                ? "text-[#E8EAEC] border-l-[#E8B05C] bg-[rgba(232,176,92,0.06)]"
                : "text-[#878E99] border-l-transparent hover:text-[#C6CAD1]"
            }`}
          >
            <span className="text-[10px] font-semibold tracking-[0.08em]">{p.label}</span>
            <span className="text-[8px] text-[#5C6470] tracking-[0.1em]">{p.sub}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
