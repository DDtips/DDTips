import { NextResponse } from "next/server";
import { preveriUporabnika } from "@/lib/forex/avtorizacija";

export const dynamic = "force-dynamic";

/** Prevod naslovov novic v slovenščino z DeepL (brezplačni ključ konča z ":fx"). */
export async function POST(req: Request) {
  if (!(await preveriUporabnika(req))) return NextResponse.json({ napaka: "Prijavi se." }, { status: 401 });
  const kljuc = process.env.DEEPL_API_KEY;
  if (!kljuc) return NextResponse.json({ napaka: "Prevod še ni vklopljen: v Vercelu manjka DEEPL_API_KEY." }, { status: 503 });

  const { besedila } = (await req.json()) as { besedila: string[] };
  const vhod = (besedila ?? []).filter((s) => typeof s === "string" && s.trim()).slice(0, 50).map((s) => s.slice(0, 300));
  if (!vhod.length) return NextResponse.json({ prevodi: [] });

  const streznik = kljuc.endsWith(":fx") ? "https://api-free.deepl.com" : "https://api.deepl.com";
  const r = await fetch(`${streznik}/v2/translate`, {
    method: "POST",
    headers: { Authorization: `DeepL-Auth-Key ${kljuc}`, "Content-Type": "application/json" },
    body: JSON.stringify({ text: vhod, source_lang: "EN", target_lang: "SL" }),
  });
  if (!r.ok) {
    const sporocilo = r.status === 456 ? "Mesečna kvota DeepL je porabljena." : r.status === 403 ? "DeepL ključ ni veljaven." : `DeepL napaka ${r.status}`;
    return NextResponse.json({ napaka: sporocilo }, { status: 502 });
  }
  const d = (await r.json()) as { translations: { text: string }[] };
  return NextResponse.json({ izvirniki: vhod, prevodi: d.translations.map((t) => t.text) });
}
