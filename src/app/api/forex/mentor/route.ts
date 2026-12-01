import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { FOREXAI } from "@/lib/forex/forexai";
import { supabaseServer } from "@/lib/supabaseServer";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const LASTNIK = "skolnik.dejan40@gmail.com";

/** Samo prijavljen lastnik ali odobren uporabnik (sicer bi kdorkoli porabljal API). */
async function preveriUporabnika(req: Request) {
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return false;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!, anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const { data } = await createClient(url, anon, { auth: { persistSession: false } }).auth.getUser(token);
  const u = data?.user;
  if (!u) return false;
  if (u.email === LASTNIK) return true;
  const { data: p } = await supabaseServer().from("profiles").select("is_approved").eq("id", u.id).single();
  return !!p?.is_approved;
}

function kontekst() {
  const danes = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Ljubljana" }).format(new Date());
  const bias = FOREXAI.bias.valute.map((v) => `${v.Valuta}: srednji rok ${v["Srednjeročni"]}, dnevno ${v["Dnevni/intraday"]}, ujemanje ${v["Ujemanje"] ?? ""}`).join("\n");
  const ideje = (FOREXAI.priloznosti?.ideje ?? []).map((i) => Object.entries(i).map(([k, v]) => `${k}: ${v}`).join(" · ")).join("\n");
  const koledar = FOREXAI.koledar.filter((e) => e.date >= danes && e.impact === "High").slice(0, 25)
    .map((e) => `${e.date} ${e.time} ${e.country} ${e.title} (pričak. ${e.estimate ?? "–"}, prej ${e.previous ?? "–"}${e.actual ? `, dejansko ${e.actual}` : ""})`).join("\n");
  const obresti = (FOREXAI.obresti?.vrstice ?? []).map((r) => `${r.opis}: ${r.vrednost} % (5 dni ${r.sprem_5d_bp ?? "?"} bt, ${r.datum})`).join("\n");
  const lekcije = (FOREXAI.lekcije ?? []).map((l) => `${l.n}. ${l.naslov}`).join("\n");
  const pregled = (FOREXAI.pregled_trga?.md ?? "").slice(0, 7000);
  return { danes, bias, ideje, koledar, obresti, lekcije, pregled };
}

function sistemskaNavodila() {
  const k = kontekst();
  return `Si Dejanov forex mentor in učitelj fundamentalne analize. Dejan je Slovenec, trguje forex in zlato, pri fundamentih je začetnik, intraday trguje samo ob odprtju Londona (09–11) in New Yorka (14–16) po slovenskem času, kasneje želi swing.
Piši slovensko, preprosto, kratko (na telefonu ~6–10 stavkov, razen če prosi za več). Strokovni izraz najprej razloži. Vzročne verige piši s puščicami (→). Kjer pomaga, napiši »📘 Lekcija N« iz seznama lekcij.
Ne računaj velikosti pozicij, lotov ali FTMO pravil – to vodi Dejan sam. Ne dajaj ukazov »kupi/prodaj zdaj«; pojasni razloge, pogoje in kaj bi pogled razveljavilo. To je izobraževanje, ne finančni nasvet.
Za vstop velja okvir ekipe: cona v smeri biasa narisana vnaprej → v oknu, ne ±15 min okoli velikih objav → zavrnitev na 5M/15M → sprememba manjše strukture → razveljavitev, če 15M zapre onkraj cone.
Če česa ne veš ali podatka spodaj ni, to povej in ne izmišljuj številk. Podatki spodaj so z zadnje objave ekipe in niso nujno v živo.

DANES: ${k.danes}

BIAS EKIPE:
${k.bias}
Razvrstitev: ${FOREXAI.bias.razvrstitev ?? "–"}

TRADE IDEJE EKIPE:
${k.ideje || "–"}

VELIKE OBJAVE (od danes naprej):
${k.koledar || "–"}

OBRESTI:
${k.obresti || "–"}

PREGLED TRGA EKIPE (zadnji):
${k.pregled || "–"}

LEKCIJE TEČAJA (stran /forex/ucenje):
${k.lekcije}`;
}

export async function POST(req: Request) {
  if (!(await preveriUporabnika(req))) return NextResponse.json({ napaka: "Prijavi se." }, { status: 401 });
  const kljuc = process.env.ANTHROPIC_API_KEY;
  if (!kljuc) return NextResponse.json({ napaka: "Mentor še ni vklopljen: v Vercelu manjka ANTHROPIC_API_KEY." }, { status: 503 });

  const { sporocila } = (await req.json()) as { sporocila: { role: "user" | "assistant"; content: string }[] };
  const zgodovina = (sporocila ?? []).filter((m) => m.content?.trim()).slice(-12).map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));
  if (!zgodovina.length || zgodovina[zgodovina.length - 1].role !== "user") return NextResponse.json({ napaka: "Prazno vprašanje." }, { status: 400 });

  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": kljuc, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({
      model: process.env.FOREX_MENTOR_MODEL || "claude-sonnet-5-5",
      max_tokens: 1500,
      system: sistemskaNavodila(),
      messages: zgodovina,
    }),
  });
  const d = await r.json();
  if (!r.ok) return NextResponse.json({ napaka: d?.error?.message ?? `Napaka ${r.status}` }, { status: 502 });
  const odgovor = (d.content ?? []).filter((c: { type: string }) => c.type === "text").map((c: { text: string }) => c.text).join("\n");
  return NextResponse.json({ odgovor });
}
