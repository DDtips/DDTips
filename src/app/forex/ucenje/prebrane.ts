"use client";
import { useCallback, useEffect, useState } from "react";

/** Prebrane lekcije – shranjene lokalno v brskalniku (brez strežnika). */
const KLJUC = "forex-prebrane-lekcije";
const DOGODEK = "forex-prebrane-sprememba";

function preberi(): Set<number> {
  try { return new Set(JSON.parse(localStorage.getItem(KLJUC) ?? "[]") as number[]); } catch { return new Set(); }
}

export function usePrebrane() {
  const [prebrane, setPrebrane] = useState<Set<number>>(new Set());
  useEffect(() => {
    const osvezi = () => setPrebrane(preberi());
    osvezi();
    window.addEventListener(DOGODEK, osvezi);
    window.addEventListener("storage", osvezi);
    return () => { window.removeEventListener(DOGODEK, osvezi); window.removeEventListener("storage", osvezi); };
  }, []);
  const preklopi = useCallback((n: number) => {
    const s = preberi();
    if (s.has(n)) s.delete(n); else s.add(n);
    localStorage.setItem(KLJUC, JSON.stringify(Array.from(s)));
    window.dispatchEvent(new Event(DOGODEK));
  }, []);
  return { prebrane, preklopi };
}
