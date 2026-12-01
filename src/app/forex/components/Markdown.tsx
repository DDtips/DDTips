import React from "react";

/** Preprost prikaz markdowna iz poročil agentov: naslovi, alineje, tabele, krepko, koda. Brez zunanjih knjižnic. */
function vrstica(s: string, k: string | number): React.ReactNode {
  const deli = s.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <React.Fragment key={k}>
      {deli.map((d, i) =>
        d.startsWith("**") && d.endsWith("**") ? <b key={i} className="text-white">{d.slice(2, -2)}</b>
        : d.startsWith("`") && d.endsWith("`") ? <code key={i} className="text-[#E8B05C] text-[0.95em]">{d.slice(1, -1)}</code>
        : d
      )}
    </React.Fragment>
  );
}

export default function Markdown({ md, majhno = false }: { md: string; majhno?: boolean }) {
  const vrstice = md.replace(/\r/g, "").split("\n");
  const out: React.ReactNode[] = [];
  const vel = majhno ? "text-[11px]" : "text-[12px]";
  let i = 0;
  while (i < vrstice.length) {
    const v = vrstice[i];
    if (!v.trim()) { i++; continue; }
    if (v.trim().startsWith("|")) {
      const tab: string[][] = [];
      while (i < vrstice.length && vrstice[i].trim().startsWith("|")) {
        if (!/^\|?[\s:\-|]+\|?$/.test(vrstice[i].trim())) tab.push(vrstice[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
        i++;
      }
      out.push(
        <div key={`t${i}`} className="overflow-x-auto my-2">
          <table className="w-full text-[10px]">
            <thead><tr className="text-left text-[#878E99]">{tab[0]?.map((c, j) => <th key={j} className="py-1 pr-2 font-semibold">{vrstica(c, j)}</th>)}</tr></thead>
            <tbody>{tab.slice(1).map((r, a) => <tr key={a} className="border-t border-white/[0.05]">{r.map((c, j) => <td key={j} className="py-1 pr-2 text-[#C6CAD1] align-top">{vrstica(c, j)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
      continue;
    }
    const h = v.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      out.push(<p key={i} className={`${h[1].length <= 2 ? "mt-4 text-[12px]" : "mt-3 text-[11px]"} font-bold tracking-[0.06em] text-[#E8B05C]`}>{vrstica(h[2], 0)}</p>);
    } else if (/^\s*[-*]\s+/.test(v)) {
      const zamik = v.match(/^\s*/)?.[0].length ?? 0;
      out.push(<p key={i} className={`${vel} text-[#C6CAD1] leading-relaxed`} style={{ paddingLeft: 12 + zamik * 4, textIndent: -10 }}>• {vrstica(v.replace(/^\s*[-*]\s+/, ""), 0)}</p>);
    } else if (/^\s*\d+\.\s+/.test(v)) {
      out.push(<p key={i} className={`${vel} text-[#C6CAD1] leading-relaxed pl-3`}>{vrstica(v.trim(), 0)}</p>);
    } else if (v.startsWith(">")) {
      out.push(<p key={i} className={`${vel} text-[#878E99] border-l-2 border-white/10 pl-3`}>{vrstica(v.replace(/^>\s?/, ""), 0)}</p>);
    } else {
      out.push(<p key={i} className={`${vel} text-[#C6CAD1] leading-relaxed`}>{vrstica(v, 0)}</p>);
    }
    i++;
  }
  return <div className="flex flex-col gap-1">{out}</div>;
}
