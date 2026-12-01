"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

const LASTNIK = "skolnik.dejan40@gmail.com";

/** Forex terminal in analize samo za prijavljene in odobrene uporabnike (enako kot Poročila in Stave). */
export default function ForexPrijava({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ok, setOk] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace("/login"); return; }
      if (user.email !== LASTNIK) {
        const { data: profil } = await supabase.from("profiles").select("is_approved").eq("id", user.id).single();
        if (!profil?.is_approved) { router.replace("/pending"); return; }
      }
      setOk(true);
    })();
  }, [router]);

  if (!ok) {
    return (
      <div className="min-h-screen bg-[#0E0F11] pt-[140px] text-center text-[11px] tracking-[0.2em] text-[#5C6470] uppercase">
        Preverjam prijavo…
      </div>
    );
  }
  return <>{children}</>;
}
