import { createClient } from "@supabase/supabase-js";
import { supabaseServer } from "@/lib/supabaseServer";

const LASTNIK = "skolnik.dejan40@gmail.com";

/** API klici, ki porabljajo plačljive/omejene storitve: samo prijavljen lastnik ali odobren uporabnik. */
export async function preveriUporabnika(req: Request): Promise<boolean> {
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
