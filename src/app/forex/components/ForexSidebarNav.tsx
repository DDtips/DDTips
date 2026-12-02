"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_SECTIONS = [
  { id: "ideje",     label: "TRADE IDEJE",        n: "★",  tab: "danes" },
  { id: "straza",    label: "STRAŽAR",            n: "!",  tab: "danes" },
  { id: "mnenja",    label: "MNENJA AGENTOV",     n: "AI", tab: "analiza" },
  { id: "agenti",    label: "BIAS & POROČILA",    n: "00", tab: "analiza" },
  { id: "rezultati", label: "STRAŽAR & REZULTATI", n: "✓", tab: "analiza" },
  { id: "bias",      label: "MASTER BIAS",        n: "01", tab: "podatki" },
  { id: "simulator", label: "SIMULATOR",          n: "02", tab: "podatki" },
  { id: "yields",    label: "YIELD CURVE",        n: "03", tab: "podatki" },
  { id: "sentiment", label: "MOČ VALUT",          n: "04", tab: "podatki" },
  { id: "guidance",  label: "FORWARD GUIDANCE",   n: "05", tab: "podatki" },
  { id: "obresti",   label: "OBRESTI",            n: "06", tab: "podatki" },
  { id: "makro",     label: "MAKRO & PODATKI",    n: "07", tab: "podatki" },
];

const TABS = [
  { id: "danes", label: "DANES" },
  { id: "analiza", label: "ANALIZA" },
  { id: "podatki", label: "PODATKI" },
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
  const [tab, setTab] = useState("danes");
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("zavihek");
    setTab(t === "analiza" || t === "podatki" ? t : "danes");
  }, [pathname]);
  const sekcije = NAV_SECTIONS.filter((s) => s.tab === tab);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
    }
    setActiveSec(id);
  };

  useEffect(() => {
    if (!isMain) return;
    const onScroll = () => {
      let cur = sekcije[0]?.id ?? "";
      for (const s of sekcije) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < 120) cur = s.id;
      }
      setActiveSec(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isMain, tab]);

  const activeSlug = pathname.split("/pairs/")[1] ?? null;

  return (
    <aside className="hidden lg:block w-[208px] shrink-0">
      <div
        className="sticky flex flex-col gap-0.5 py-6 pr-2 border-r border-white/[0.06]"
        style={{ top: 112, height: "calc(100vh - 112px)", overflowY: "auto" }}
      >
        {/* Section nav (only on main forex page) */}
        {isMain && (
          <>
            <span className="px-6 mb-1 text-[8px] tracking-[0.3em] text-[#3A4048] font-bold uppercase">Zavihki</span>
            {TABS.map((t) => (
              <Link
                key={t.id}
                href={t.id === "danes" ? "/forex" : `/forex?zavihek=${t.id}`}
                onClick={() => setTab(t.id)}
                className={`flex items-center px-6 py-[8px] text-[10px] font-bold tracking-[0.14em] rounded-r-lg border-l-2 ${tab === t.id ? "text-[#E8B05C] border-l-[#E8B05C]" : "text-[#878E99] border-l-transparent hover:text-[#C6CAD1]"}`}
              >
                {t.label}
              </Link>
            ))}
            <div className="mx-4 my-3 border-t border-white/[0.06]" />
            <span className="px-6 mb-1 text-[8px] tracking-[0.3em] text-[#3A4048] font-bold uppercase">Sekcije</span>
            {sekcije.map((s) => (
              <button
                key={s.id}
                onClick={() => goTo(s.id)}
                className={`flex items-center gap-2.5 px-6 py-[9px] text-[10px] font-semibold tracking-[0.12em] rounded-r-lg border-l-2 transition-all whitespace-nowrap ${
                  activeSec === s.id
                    ? "text-[#E8EAEC] border-l-[#E8B05C] bg-gradient-to-r from-[#E8B05C]/[0.12] to-transparent"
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
          className="flex items-center gap-2 px-6 py-[9px] text-[10px] font-bold tracking-[0.12em] text-[#E8B05C] hover:text-white transition-colors rounded-r-lg border-l-2 border-l-transparent mb-2"
        >
          ▤ ANALIZE EKIPE
        </Link>
        <Link
          href="/forex/backtest"
          className="flex items-center gap-2 px-6 py-[9px] text-[10px] font-bold tracking-[0.12em] text-[#8fb0ff] hover:text-white transition-colors rounded-r-lg border-l-2 border-l-transparent mb-2"
        >
          ⟲ BACKTEST
        </Link>
        <Link
          href="/forex/ucenje"
          className="flex items-center gap-2 px-6 py-[9px] text-[10px] font-bold tracking-[0.12em] text-[#3DD68C] hover:text-white transition-colors rounded-r-lg border-l-2 border-l-transparent mb-2"
        >
          ✎ UČENJE
        </Link>

        {/* Back link when on pair page */}
        {!isMain && (
          <Link
            href="/forex"
            className="flex items-center gap-2 px-6 py-[9px] text-[10px] text-[#878E99] hover:text-[#C6CAD1] transition-colors rounded-r-lg border-l-2 border-l-transparent mb-2"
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
            className={`flex items-center justify-between px-6 py-[8px] rounded-r-lg border-l-2 transition-all ${
              activeSlug === p.slug
                ? "text-[#E8EAEC] border-l-[#E8B05C] bg-gradient-to-r from-[#E8B05C]/[0.12] to-transparent"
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
