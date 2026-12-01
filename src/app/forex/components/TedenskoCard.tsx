"use client";
import { useState } from "react";
import Markdown from "./Markdown";

type T = { datum: string; md: string };

/** Obet za teden (nedelja) in pregled preteklega tedna (sobota). */
export default function TedenskoCard({ obet, pregled, zacetek = "obet" }: { obet?: T; pregled?: T; zacetek?: "obet" | "pregled" }) {
  const [z, setZ] = useState<"obet" | "pregled">(zacetek === "pregled" && pregled ? "pregled" : obet ? "obet" : "pregled");
  const [vse, setVse] = useState(false);
  const izbran = z === "obet" ? obet : pregled;
  if (!obet && !pregled) {
    return (
      <section className="rounded-xl bg-[#14161A] border border-white/[0.08] p-4 md:p-5">
        <h2 className="text-[14px] font-bold">Tedensko</h2>
        <p className="text-[12px] text-[#6B7380] mt-1">Pregled tedna pripravi ekipa v soboto ob 08:00, obet za naslednji teden v nedeljo ob 19:00.</p>
      </section>
    );
  }
  const md = (izbran?.md ?? "").replace(/^#\s+[^\n]*\n/, "");
  const kratko = md.length > 3500 && !vse ? md.slice(0, 3500) + "\n\n…" : md;
  return (
    <section className="rounded-xl bg-[#14161A] border border-[#8fb0ff]/25 p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex gap-1.5">
          {obet && <button onClick={() => setZ("obet")} className={`px-3 py-1.5 rounded-lg border text-[12px] font-bold ${z === "obet" ? "border-[#8fb0ff]/60 bg-[#8fb0ff]/10 text-[#8fb0ff]" : "border-white/[0.08] text-[#9AA3AE]"}`}>Obet za teden · {obet.datum}</button>}
          {pregled && <button onClick={() => setZ("pregled")} className={`px-3 py-1.5 rounded-lg border text-[12px] font-bold ${z === "pregled" ? "border-[#8fb0ff]/60 bg-[#8fb0ff]/10 text-[#8fb0ff]" : "border-white/[0.08] text-[#9AA3AE]"}`}>Pregled tedna · {pregled.datum}</button>}
        </div>
      </div>
      <Markdown md={kratko} />
      {md.length > 3500 && <button onClick={() => setVse((v) => !v)} className="mt-2 text-[11px] text-[#8fb0ff] hover:text-white">{vse ? "▴ skrij" : "▾ preberi vse"}</button>}
    </section>
  );
}
