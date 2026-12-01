import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { supabaseServer } from "@/lib/supabaseServer";

export const dynamic = "force-dynamic";

const LASTNIK = "skolnik.dejan40@gmail.com";

/** Povzetki mentorjevih analiz in primerjava z ekipo – SAMO za lastnika (ni v gitu ne v public). */
export async function GET(req: Request) {
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return NextResponse.json({ napaka: "Prijavi se." }, { status: 401 });
  const { data } = await createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } }).auth.getUser(token);
  if (data?.user?.email !== LASTNIK) return NextResponse.json({ napaka: "Samo za lastnika." }, { status: 403 });

  const { data: vrst, error } = await supabaseServer()
    .from("forex_mentor").select("id, datum, naslov, povzetek, primerjava").order("id", { ascending: false }).limit(20);
  if (error) return NextResponse.json({ napaka: error.message, vrstice: [] }, { status: 200 });
  return NextResponse.json({ vrstice: vrst ?? [] });
}
