/** Prevodi internih oznak ekipe ForexAI v preprost jezik za Dejana. */

export function ocenaPoDomace(o: string): { besedilo: string; ton: "da" | "pogojno" | "ne" | "?" } {
  const s = o.toUpperCase();
  if (s.includes("BLOKADA")) return { besedilo: "Ustavi – resna napaka v analizi", ton: "ne" };
  if (s.startsWith("NE PODPIRAM")) return { besedilo: "Se ne strinja", ton: "ne" };
  if (s.includes("ZADRŽK")) return { besedilo: "Strinja se, a previdno", ton: "pogojno" };
  if (s.includes("PODPIRAM")) return { besedilo: "Strinja se", ton: "da" };
  return { besedilo: o, ton: "?" };
}

const STATUS: Record<string, string> = {
  "👀": "čakamo, da cena pride v cono",
  "💡": "samo ideja – še ni pogojev za vstop",
  "⏸": "zdaj ne trguj",
  "✅": "potrjena priložnost",
};

/** »K1 EURUSD ↓ (👀)« → »EURUSD – prodaja (čakamo, da cena pride v cono)« */
export function idejaPoDomace(ideja: string): string {
  const par = ideja.match(/\b(XAUUSD|[A-Z]{6})\b/)?.[1];
  if (!par) return ideja.replace(/^K\d+\s*/, "");
  const smer = ideja.includes("↓") ? "prodaja" : ideja.includes("↑") ? "nakup" : "";
  const st = Object.keys(STATUS).find((e) => ideja.includes(e));
  return `${par}${smer ? ` – ${smer}` : ""}${st ? ` (${STATUS[st]})` : ""}`;
}

export function biasPoDomace(v?: string): string {
  const s = (v ?? "").toUpperCase();
  if (s.includes("MOČNO BULL")) return "zelo močna";
  if (s.includes("BULL")) return "močna";
  if (s.includes("MOČNO BEAR")) return "zelo šibka";
  if (s.includes("BEAR")) return "šibka";
  if (s.includes("NEVTR")) return "nevtralna";
  return "nejasna";
}

/** »D1 nad 1,1010« → »dnevna sveča zapre nad 1,1010« */
export function razveljavitevPoDomace(s?: string): string {
  return (s ?? "")
    .replace(/\bD1\b/g, "dnevna sveča zapre")
    .replace(/\b1H\b/g, "urna sveča zapre")
    .replace(/\b4H\b/g, "4-urna sveča zapre");
}

const VALUTA: Record<string, string> = {
  USD: "dolar", EUR: "evro", GBP: "funt", JPY: "jen", CHF: "frank", CAD: "kanadski dolar",
  AUD: "avstralski dolar", NZD: "novozelandski dolar", XAUUSD: "zlato",
};
export const imeValute = (k: string) => VALUTA[k] ?? k;
