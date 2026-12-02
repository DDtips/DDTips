"use client";
import React, { useState } from "react";

/* ── Razčlenitev lekcije ────────────────────────────────────────────────── */

export type Razdelek = { id: string; naslov: string; vrstice: string[] };

export function razcleni(md: string) {
  const vrstice = md.replace(/\r/g, "").split("\n");
  const uvod: string[] = [];
  const razdelki: Razdelek[] = [];
  for (const v of vrstice) {
    if (/^#\s+/.test(v)) continue; // naslov lekcije prikažemo iz metapodatkov
    const h = v.match(/^#{2,3}\s+(.*)$/);
    if (h) {
      razdelki.push({ id: slug(h[1]), naslov: h[1].trim(), vrstice: [] });
      continue;
    }
    (razdelki.length ? razdelki[razdelki.length - 1].vrstice : uvod).push(v);
  }
  return { uvod, razdelki };
}

function slug(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Slog razdelka po naslovu. */
export function slogRazdelka(naslov: string) {
  const n = naslov.toLowerCase();
  if (n.startsWith("razlaga")) return { ikona: "📖", barva: "#E8B05C", kratko: "Razlaga" };
  if (n.startsWith("danes na trgu")) return { ikona: "📡", barva: "#8fb0ff", kratko: "Danes na trgu" };
  if (n.startsWith("primeri")) return { ikona: "🌍", barva: "#8fb0ff", kratko: "Primeri" };
  if (n.startsWith("kaj to pomeni")) return { ikona: "🎯", barva: "#3DD68C", kratko: "Za forex in zlato" };
  if (n.startsWith("najpogostejše napake")) return { ikona: "⚠️", barva: "#FF6B7E", kratko: "Napake" };
  if (n.startsWith("domača naloga")) return { ikona: "✍️", barva: "#C792EA", kratko: "Naloga" };
  if (n.startsWith("kviz")) return { ikona: "🧠", barva: "#E8B05C", kratko: "Kviz" };
  if (n.startsWith("ključni izrazi")) return { ikona: "🔑", barva: "#9AA3AE", kratko: "Izrazi" };
  if (n.startsWith("viri")) return { ikona: "🔗", barva: "#6B7380", kratko: "Viri" };
  return { ikona: "•", barva: "#9AA3AE", kratko: naslov };
}

/* ── Vrstično oblikovanje: krepko, koda, povezave ───────────────────────── */

function inline(s: string): React.ReactNode {
  const deli = s.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*\s][^*]*\*)/g);
  return deli.map((d, i) => {
    if (d.startsWith("**") && d.endsWith("**")) return <b key={i} className="font-semibold text-white">{d.slice(2, -2)}</b>;
    if (d.startsWith("`") && d.endsWith("`")) return <code key={i} className="px-1.5 py-0.5 rounded bg-white/[0.06] text-[#F5D29B] text-[0.9em]">{d.slice(1, -1)}</code>;
    const l = d.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (l) return <a key={i} href={l[2]} target="_blank" rel="noopener noreferrer" className="text-[#8fb0ff] underline decoration-[#8fb0ff]/30 underline-offset-2 hover:decoration-[#8fb0ff]">{l[1]}</a>;
    if (/^\*[^*]/.test(d) && d.endsWith("*") && d.length > 2) return <i key={i}>{d.slice(1, -1)}</i>;
    return d;
  });
}

/* ── Splošen blok besedila (večje, berljivo) ────────────────────────────── */

function Besedilo({ vrstice }: { vrstice: string[] }) {
  const out: React.ReactNode[] = [];
  let i = 0;
  while (i < vrstice.length) {
    const v = vrstice[i];
    const t = v.trim();
    if (!t) { i++; continue; }

    // tabela
    if (t.startsWith("|")) {
      const tab: string[][] = [];
      while (i < vrstice.length && vrstice[i].trim().startsWith("|")) {
        const r = vrstice[i].trim();
        if (!/^\|?[\s:\-|]+\|?$/.test(r)) tab.push(r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
        i++;
      }
      out.push(
        <div key={`t${i}`} className="overflow-x-auto my-2 fx-inner">
          <table className="w-full text-[14px]">
            <thead><tr className="text-left text-[#9AA3AE] bg-white/[0.03]">{tab[0]?.map((c, j) => <th key={j} className="px-3 py-2 font-semibold">{inline(c)}</th>)}</tr></thead>
            <tbody>{tab.slice(1).map((r, a) => <tr key={a} className="border-t border-white/[0.05]">{r.map((c, j) => <td key={j} className="px-3 py-2 text-[#C6CAD1] align-top">{inline(c)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
      continue;
    }

    // seznam (zberemo zaporedne alineje)
    if (/^\s*[-*]\s+/.test(v)) {
      const el: { zamik: number; t: string }[] = [];
      while (i < vrstice.length && /^\s*[-*]\s+/.test(vrstice[i])) {
        el.push({ zamik: vrstice[i].match(/^\s*/)?.[0].length ?? 0, t: vrstice[i].replace(/^\s*[-*]\s+/, "") });
        i++;
      }
      out.push(
        <ul key={`u${i}`} className="flex flex-col gap-2 my-1">
          {el.map((x, k) => (
            <li key={k} className="flex gap-3 text-[15.5px] leading-[1.7] text-[#D3D7DD]" style={{ paddingLeft: x.zamik * 6 }}>
              <span className="mt-[11px] w-1.5 h-1.5 rounded-full bg-[#E8B05C]/70 shrink-0" />
              <span className="min-w-0">{inline(x.t)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // oštevilčen seznam
    if (/^\s*\d+\.\s+/.test(v)) {
      const el: string[] = [];
      while (i < vrstice.length && /^\s*\d+\.\s+/.test(vrstice[i])) { el.push(vrstice[i].trim()); i++; }
      out.push(
        <ol key={`o${i}`} className="flex flex-col gap-2 my-1">
          {el.map((x, k) => {
            const m = x.match(/^(\d+)\.\s+(.*)$/)!;
            return (
              <li key={k} className="flex gap-3 text-[15.5px] leading-[1.7] text-[#D3D7DD]">
                <span className="mt-[3px] grid place-items-center w-6 h-6 rounded-full bg-white/[0.06] text-[12px] font-mono text-[#C6CAD1] shrink-0">{m[1]}</span>
                <span className="min-w-0">{inline(m[2])}</span>
              </li>
            );
          })}
        </ol>
      );
      continue;
    }

    // citat
    if (t.startsWith(">")) {
      out.push(<blockquote key={i} className="border-l-2 border-[#E8B05C]/50 pl-4 py-1 text-[15px] italic text-[#AEB4BD]">{inline(t.replace(/^>\s?/, ""))}</blockquote>);
      i++; continue;
    }

    // podnaslov: vrstica samo krepko (npr. **1. Zlato kot zavarovalna polica**)
    const pod = t.match(/^\*\*([^*]+)\*\*$/);
    if (pod) {
      const st = pod[1].match(/^(\d+)\.\s*(.*)$/);
      out.push(
        <h4 key={i} className="mt-5 first:mt-0 flex items-center gap-3 text-[18px] font-semibold text-white">
          {st && <span className="grid place-items-center w-7 h-7 rounded-lg bg-[#E8B05C]/15 text-[#E8B05C] text-[13px] font-mono shrink-0">{st[1]}</span>}
          {st ? st[2] : pod[1]}
        </h4>
      );
      i++; continue;
    }

    // veriga vzrokov (a → b → c)
    if ((t.match(/→/g) ?? []).length >= 2 && t.length < 260 && !/[.!?]$/.test(t)) {
      const koraki = t.split(/\s*→\s*/);
      out.push(
        <div key={i} className="my-1 flex flex-wrap items-center gap-1.5 fx-inner p-3">
          {koraki.map((k, j) => (
            <React.Fragment key={j}>
              {j > 0 && <span className="text-[#E8B05C] text-[14px]">→</span>}
              <span className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/[0.06] text-[13.5px] text-[#E8EAEC]">{inline(k)}</span>
            </React.Fragment>
          ))}
        </div>
      );
      i++; continue;
    }

    out.push(<p key={i} className="text-[15.5px] leading-[1.75] text-[#D3D7DD]">{inline(t)}</p>);
    i++;
  }
  return <div className="flex flex-col gap-3.5">{out}</div>;
}

/* ── Kviz z izbiro odgovora ─────────────────────────────────────────────── */

type Vprasanje = { st: number; tekst: string; moznosti: { k: string; t: string }[] };

function razcleniKviz(vrstice: string[]): Vprasanje[] | null {
  const vpr: Vprasanje[] = [];
  for (const raw of vrstice) {
    const t = raw.trim();
    if (!t) continue;
    // »1. Vprašanje? a) … b) …« ali »**1. Vprašanje?** a) …«
    const qb = t.match(/^\*\*(\d+)\.\s*([^*]*)\*\*\s*(.*)$/);
    const q = qb ? [t, qb[1], `${qb[2].trim()} ${qb[3]}`.trim()] : raw.match(/^(\d+)\.\s+(.*)$/);
    const opt = t.match(/^[-*]\s*([a-d])\)\s*(.*)$/);
    if (q) {
      const deli = q[2].split(/\s+(?=[a-d]\)\s)/);
      const v: Vprasanje = { st: +q[1], tekst: deli[0].trim(), moznosti: [] };
      for (const d of deli.slice(1)) {
        const m = d.match(/^([a-d])\)\s*(.*)$/);
        if (m) v.moznosti.push({ k: m[1], t: m[2].trim() });
      }
      vpr.push(v);
    } else if (opt && vpr.length) {
      vpr[vpr.length - 1].moznosti.push({ k: opt[1], t: opt[2].trim() });
    } else if (/^[a-d]\)\s/.test(t) && vpr.length) {
      // možnosti v svoji vrstici: »a) … b) … c) …«
      for (const d of t.split(/\s+(?=[a-d]\)\s)/)) {
        const m = d.match(/^([a-d])\)\s*(.*)$/);
        if (m) vpr[vpr.length - 1].moznosti.push({ k: m[1], t: m[2].trim() });
      }
    } else if (vpr.length) {
      vpr[vpr.length - 1].tekst += " " + t;
    }
  }
  if (!vpr.length || vpr.some((v) => v.moznosti.length < 2)) return null;
  return vpr;
}

/** Rešitve: »1. **c**«, »1. **a)** razlaga«, »1. **b** – razlaga« ali več v eni vrstici (»1. **b** · 2. **a**«). */
function razcleniResitve(vrstice: string[]) {
  const r: Record<number, { k: string; zakaj?: string }> = {};
  const opombe: string[] = [];
  for (const v of vrstice) {
    const t = v.trim();
    if (!t) continue;
    const zadetki = Array.from(t.matchAll(/(\d+)\.\s+\*\*([a-d])(?:\)?\*\*|\)\s+([^*]+)\*\*)/g));
    if (!zadetki.length) { opombe.push(t); continue; }
    if (zadetki.length === 1 && zadetki[0].index === 0) {
      const ostalo = t.slice(zadetki[0][0].length).replace(/^\s*[–\-:·]?\s*/, "").trim();
      const zakaj = [zadetki[0][3] ? `**${zadetki[0][3].trim()}**` : "", ostalo].filter(Boolean).join(" ");
      r[+zadetki[0][1]] = { k: zadetki[0][2], zakaj: zakaj || undefined };
    } else {
      for (const z of zadetki) r[+z[1]] = { k: z[2] };
    }
  }
  return { r, opombe };
}

export function Kviz({ vrstice, resitve }: { vrstice: string[]; resitve?: string[] }) {
  const vpr = razcleniKviz(vrstice);
  const { r: res, opombe } = razcleniResitve(resitve ?? []);
  const [izbira, setIzbira] = useState<Record<number, string>>({});
  const [pokazi, setPokazi] = useState(false);

  if (!vpr) {
    return (
      <>
        <Besedilo vrstice={vrstice} />
        {resitve && <SkriteResitve vrstice={resitve} />}
      </>
    );
  }
  const imaResitve = Object.keys(res).length > 0;
  const odgovorjeno = vpr.filter((v) => izbira[v.st]).length;
  const pravilno = vpr.filter((v) => izbira[v.st] && res[v.st]?.k === izbira[v.st]).length;

  return (
    <div className="flex flex-col gap-4">
      {vpr.map((v) => {
        const izbrano = izbira[v.st];
        const prav = res[v.st]?.k;
        const razkrito = (!!izbrano && imaResitve) || pokazi;
        return (
          <div key={v.st} className="fx-inner p-4">
            <p className="flex gap-3 text-[15.5px] font-medium text-white leading-snug">
              <span className="grid place-items-center w-7 h-7 rounded-full bg-[#E8B05C]/15 text-[#E8B05C] text-[13px] font-mono shrink-0">{v.st}</span>
              <span className="pt-0.5">{inline(v.tekst)}</span>
            </p>
            <div className="mt-3 grid gap-2 pl-10">
              {v.moznosti.map((o) => {
                const jeIzbran = izbrano === o.k;
                const jePrav = razkrito && prav === o.k;
                const jeNarobe = razkrito && jeIzbran && prav && prav !== o.k;
                return (
                  <button
                    key={o.k}
                    onClick={() => setIzbira((s) => ({ ...s, [v.st]: o.k }))}
                    className={`text-left flex items-start gap-3 px-3.5 py-2.5 rounded-xl border text-[14.5px] leading-snug transition-all ${
                      jePrav ? "border-[#3DD68C]/60 bg-[#3DD68C]/10 text-[#E8EAEC]"
                      : jeNarobe ? "border-[#FF6B7E]/60 bg-[#FF6B7E]/10 text-[#E8EAEC]"
                      : jeIzbran ? "border-[#E8B05C]/60 bg-[#E8B05C]/10 text-white"
                      : "border-white/[0.07] bg-white/[0.02] text-[#C6CAD1] hover:border-white/20 hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className={`font-mono text-[12px] mt-[2px] w-5 shrink-0 ${jePrav ? "text-[#3DD68C]" : jeNarobe ? "text-[#FF6B7E]" : "text-[#6B7380]"}`}>
                      {jePrav ? "✓" : jeNarobe ? "✗" : `${o.k})`}
                    </span>
                    <span>{inline(o.t)}</span>
                  </button>
                );
              })}
            </div>
            {razkrito && res[v.st]?.zakaj && (
              <p className="mt-3 ml-10 text-[13.5px] text-[#AEB4BD] leading-relaxed border-l-2 border-[#3DD68C]/40 pl-3">{inline(res[v.st].zakaj!)}</p>
            )}
          </div>
        );
      })}

      {opombe.length > 0 && (pokazi || odgovorjeno === vpr.length) && (
        <div className="fx-inner p-4 text-[14px] text-[#C6CAD1] leading-relaxed">{opombe.map((o, k) => <p key={k}>{inline(o)}</p>)}</div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        {imaResitve && odgovorjeno > 0 && (
          <span className={`px-3 py-1.5 rounded-full text-[13px] font-semibold ${pravilno === vpr.length ? "bg-[#3DD68C]/15 text-[#3DD68C]" : "bg-white/[0.05] text-[#C6CAD1]"}`}>
            {pravilno} / {vpr.length} pravilnih{pravilno === vpr.length ? " 🎉" : ""}
          </span>
        )}
        {imaResitve && (
          <button onClick={() => setPokazi((p) => !p)} className="px-3 py-1.5 fx-chip text-[13px] text-[#E8B05C]">
            {pokazi ? "Skrij rešitve" : "Pokaži vse rešitve"}
          </button>
        )}
        {odgovorjeno > 0 && (
          <button onClick={() => { setIzbira({}); setPokazi(false); }} className="px-3 py-1.5 fx-chip text-[13px] text-[#9AA3AE]">
            Poskusi znova
          </button>
        )}
      </div>
    </div>
  );
}

function SkriteResitve({ vrstice }: { vrstice: string[] }) {
  const [odprto, setOdprto] = useState(false);
  return (
    <div className="mt-4 pt-4 border-t border-white/[0.06]">
      <button onClick={() => setOdprto((v) => !v)} className="px-3 py-1.5 fx-chip text-[13px] text-[#E8B05C]">
        {odprto ? "Skrij rešitve" : "Pokaži rešitve"}
      </button>
      {odprto && <div className="mt-3"><Besedilo vrstice={vrstice} /></div>}
    </div>
  );
}

/* ── Ključni izrazi kot slovar ──────────────────────────────────────────── */

function Izrazi({ vrstice }: { vrstice: string[] }) {
  const izrazi = vrstice
    .map((v) => v.trim().match(/^[-*]\s+\*\*([^*]+?):?\*\*\s*[–:-]?\s*(.*)$/))
    .filter(Boolean) as RegExpMatchArray[];
  if (!izrazi.length) return <Besedilo vrstice={vrstice} />;
  return (
    <dl className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
      {izrazi.map((m) => (
        <div key={m[1]} className="fx-inner px-4 py-3">
          <dt className="text-[14.5px] font-semibold text-[#F5D29B]">{m[1]}</dt>
          <dd className="text-[14px] text-[#C6CAD1] leading-relaxed mt-0.5">{inline(m[2])}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ── Ena sekcija lekcije ────────────────────────────────────────────────── */

export function SekcijaLekcije({ r, resitve }: { r: Razdelek; resitve?: string[] }) {
  const s = slogRazdelka(r.naslov);
  const kviz = r.naslov.toLowerCase().startsWith("kviz");
  const izrazi = r.naslov.toLowerCase().startsWith("ključni izrazi");
  const poudarjeno = /^(kaj to pomeni|najpogostejše napake|domača naloga|danes na trgu)/i.test(r.naslov);
  return (
    <section
      id={r.id}
      className="fx-panel p-5 md:p-7 scroll-mt-[190px] overflow-hidden"
      style={poudarjeno ? { borderColor: `${s.barva}40`, background: `linear-gradient(180deg, ${s.barva}12, rgba(18,20,24,0.92) 60%)` } : undefined}
    >
      {poudarjeno && <span className="absolute left-0 inset-y-0 w-[3px]" style={{ background: `linear-gradient(180deg, ${s.barva}, ${s.barva}10)` }} />}
      <h3 className="flex items-center gap-3 mb-5">
        <span className="grid place-items-center w-10 h-10 rounded-xl text-[18px] shrink-0" style={{ background: `${s.barva}1c`, boxShadow: `inset 0 0 0 1px ${s.barva}33` }}>{s.ikona}</span>
        <span className="text-[20px] md:text-[22px] font-semibold tracking-tight text-white">{r.naslov}</span>
      </h3>
      {kviz ? <Kviz vrstice={r.vrstice} resitve={resitve} />
        : izrazi ? <Izrazi vrstice={r.vrstice} />
        : <Besedilo vrstice={r.vrstice} />}
    </section>
  );
}

export function Uvod({ vrstice }: { vrstice: string[] }) {
  const t = vrstice.map((v) => v.trim()).filter(Boolean);
  if (!t.length) return null;
  return (
    <div className="flex flex-col gap-3">
      {t.map((v, i) => <p key={i} className="text-[17px] md:text-[18px] leading-[1.7] text-[#E1E4E8]">{inline(v)}</p>)}
    </div>
  );
}
