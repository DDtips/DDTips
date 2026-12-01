"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import Markdown from "../components/Markdown";

type Sp = { role: "user" | "assistant"; content: string };
const PREDLOGI = [
  "Kaj se danes dogaja na trgu? Razloži po domače.",
  "Zakaj je dolar trenutno močan ali šibek?",
  "Katera današnja objava je najpomembnejša in zakaj?",
  "Razloži mi današnjo trade idejo: zakaj ta cona in kdaj bi vstopil?",
  "Kako vem, da bo odboj v coni res zdržal?",
  "Kaj pomeni realni donos za zlato?",
  "Postavi mi 3 vprašanja za ponovitev snovi tega tedna.",
];
const KLJUC = "forex-mentor-pogovor";

export default function MentorKlepet() {
  const sp = useSearchParams();
  const [pogovor, setPogovor] = useState<Sp[]>([]);
  const [vnos, setVnos] = useState("");
  const [caka, setCaka] = useState(false);
  const [napaka, setNapaka] = useState<string | null>(null);
  const konec = useRef<HTMLDivElement>(null);
  const poslano = useRef(false);

  useEffect(() => {
    try { const s = localStorage.getItem(KLJUC); if (s) setPogovor(JSON.parse(s)); } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem(KLJUC, JSON.stringify(pogovor.slice(-30))); } catch {}
    konec.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [pogovor]);

  async function poslji(besedilo: string) {
    const q = besedilo.trim();
    if (!q || caka) return;
    const nov = [...pogovor, { role: "user" as const, content: q }];
    setPogovor(nov); setVnos(""); setCaka(true); setNapaka(null);
    try {
      const { data } = await supabase.auth.getSession();
      const r = await fetch("/api/forex/mentor", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${data.session?.access_token ?? ""}` },
        body: JSON.stringify({ sporocila: nov }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.napaka ?? "Napaka");
      setPogovor([...nov, { role: "assistant", content: d.odgovor }]);
    } catch (e) {
      setNapaka(e instanceof Error ? e.message : "Napaka");
    } finally { setCaka(false); }
  }

  useEffect(() => {
    const q = sp.get("q");
    if (q && !poslano.current) { poslano.current = true; poslji(q); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sp]);

  return (
    <div className="flex flex-col gap-4">
      {pogovor.length === 0 && (
        <div className="flex flex-wrap gap-2">
          {PREDLOGI.map((p) => (
            <button key={p} onClick={() => poslji(p)} className="px-3 py-2 rounded-lg border border-white/[0.08] bg-[#14161A] text-[12px] text-[#C6CAD1] hover:border-[#E8B05C]/50 text-left">{p}</button>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-3">
        {pogovor.map((m, i) => (
          <div key={i} className={m.role === "user" ? "self-end max-w-[85%] rounded-xl bg-[#E8B05C]/10 border border-[#E8B05C]/25 px-3.5 py-2.5 text-[13px] text-[#F3E3C7]" : "max-w-full rounded-xl bg-[#14161A] border border-white/[0.08] px-4 py-3"}>
            {m.role === "user" ? m.content : <Markdown md={m.content} />}
          </div>
        ))}
        {caka && <div className="text-[12px] text-[#6B7380]">Mentor razmišlja…</div>}
        {napaka && <div className="text-[12px] text-[#FF6B7E]">⚠ {napaka}</div>}
        <div ref={konec} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); poslji(vnos); }} className="sticky bottom-3 flex gap-2 bg-[#0E0F11] pt-2">
        <textarea
          value={vnos} onChange={(e) => setVnos(e.target.value)} rows={2}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); poslji(vnos); } }}
          placeholder="Vprašaj mentorja … (Enter pošlje)"
          className="flex-1 resize-none rounded-xl bg-[#14161A] border border-white/[0.1] px-3.5 py-2.5 text-[13px] text-white placeholder:text-[#5C6470] focus:outline-none focus:border-[#E8B05C]/60"
        />
        <div className="flex flex-col gap-1.5">
          <button disabled={caka || !vnos.trim()} className="px-4 py-2 rounded-xl bg-[#E8B05C] text-[#14161A] text-[13px] font-bold disabled:opacity-40">Pošlji</button>
          {pogovor.length > 0 && <button type="button" onClick={() => setPogovor([])} className="text-[10px] text-[#6B7380] hover:text-white">nov pogovor</button>}
        </div>
      </form>
    </div>
  );
}
