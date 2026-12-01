"use client";
import { useEffect, useState } from "react";
import Markdown from "../components/Markdown";

/** Prebere lekcijo (markdown) in jo prikaže; rešitve kviza so skrite, dokler jih ne odpreš. */
export default function BralnikLekcije({ datoteka }: { datoteka: string }) {
  const [md, setMd] = useState<string | null>(null);
  const [resitve, setResitve] = useState(false);
  useEffect(() => { fetch(datoteka).then((r) => r.text()).then(setMd).catch(() => setMd("Lekcije ni bilo mogoče naložiti.")); }, [datoteka]);
  if (md === null) return <p className="text-[12px] text-[#5C6470]">Nalagam lekcijo…</p>;
  const [glavno, rest] = md.split(/^###?\s+Rešitve.*$/m);
  return (
    <article className="p-6 rounded-xl bg-[#14161A] border border-white/[0.08]">
      <Markdown md={glavno} />
      {rest !== undefined && (
        <div className="mt-5 pt-4 border-t border-white/[0.06]">
          <button onClick={() => setResitve((v) => !v)} className="text-[12px] font-bold text-[#E8B05C] hover:text-white">
            {resitve ? "▾ Skrij rešitve kviza" : "▸ Pokaži rešitve kviza"}
          </button>
          {resitve && <div className="mt-3"><Markdown md={rest} /></div>}
        </div>
      )}
    </article>
  );
}
