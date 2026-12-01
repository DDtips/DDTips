"use client";
import { useRef, useState } from "react";

/** Poročilo (samostojen HTML iz ForexAI) v okvirju, ki se raztegne na polno višino – bere se kot del strani. */
export default function PorociloOkno({ src, naslov }: { src: string; naslov: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [visina, setVisina] = useState(1400);

  const izmeri = () => {
    try {
      const doc = ref.current?.contentWindow?.document;
      if (!doc) return;
      const h = Math.max(doc.documentElement.scrollHeight, doc.body?.scrollHeight ?? 0);
      if (h > 200) setVisina(h + 24);
      // poročila imajo svoj povečevalnik grafov (position: fixed) – v okvirju ga odpremo raje v novem zavihku
      doc.querySelectorAll<HTMLElement>(".graf:not([data-dd])").forEach((g) => {
        g.dataset.dd = "1";
        g.addEventListener("click", (e) => { e.stopImmediatePropagation(); window.open(src, "_blank"); }, true);
      });
    } catch {
      /* drug izvor – ostane privzeta višina */
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-[#0f1115]">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.06] text-[10px] text-[#5C6470]">
        <span className="truncate">{naslov}</span>
        <a href={src} target="_blank" rel="noopener noreferrer" className="text-[#8fb0ff] hover:text-white whitespace-nowrap ml-3">
          Odpri na celem zaslonu ↗
        </a>
      </div>
      <iframe
        ref={ref}
        key={src}
        src={src}
        title={naslov}
        onLoad={() => { izmeri(); setTimeout(izmeri, 800); }}
        style={{ height: visina }}
        className="w-full block bg-[#0f1115]"
      />
    </div>
  );
}
