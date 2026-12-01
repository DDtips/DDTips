import { NextResponse } from "next/server";
import { fetchYahooQuote } from "@/lib/forex/yahoo-client";

// Trenutna cena para za kartico trade ideje (Yahoo, ~1–2 min zamika). Samo FX pari – za zlato ni zanesljivega spot vira.
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const par = (new URL(req.url).searchParams.get("par") ?? "").toUpperCase().replace(/[^A-Z]/g, "");
  if (!/^[A-Z]{6}$/.test(par) || par.startsWith("XAU") || par.startsWith("XAG")) {
    return NextResponse.json({ par, cena: null, opomba: "ni vira" });
  }
  const q = await fetchYahooQuote(`${par}=X`, 60);
  return NextResponse.json(
    { par, cena: q.price, sprememba: q.changePct, vir: "Yahoo", cas: new Date().toISOString() },
    { headers: { "Cache-Control": "s-maxage=60, stale-while-revalidate=120" } }
  );
}
