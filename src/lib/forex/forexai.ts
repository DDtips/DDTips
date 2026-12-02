/**
 * Analize ekipe ForexAI (5 agentov na Dejanovem Macu).
 * Podatke zapiše ForexAI/tools/izvoz_splet.py v src/data/forexai.json; stran jih prebere ob gradnji.
 */
import podatki from "@/data/forexai.json";

export type Vrstica = Record<string, string>;

export interface ForexAiPodatki {
  izvozeno: string;
  nacin: string;
  bias: { posodobljeno: string | null; valute: Vrstica[]; razvrstitev: string | null; opozorila: string[] };
  ideje: { posodobljeno: string | null; watchlist: Vrstica[]; ideje: Vrstica[]; wait: Vrstica[] };
  obresti: {
    zajeto_utc: string | null;
    vrstice: { id: string; opis: string; vrednost: number; datum: string; sprem_5d_bp: number | null; kakovost: string }[];
  } | null;
  priloznosti: {
    mapa: string; porocilo: string; pripravljeno: string | null;
    ideje: Vrstica[]; razlaga: string[];
  } | null;
  napovedi: {
    ocenjenih: number; zadetki: number; brier: number | null; brier_naivno: number | null;
    ocenjene: { id: string; datum: string; napoved: string; horizont: string; p: number | null; p0: number | null; izid: number; komentar: string }[];
    odprte: { id: string; datum: string; napoved: string; horizont: string; p: number | null; p0: number | null; preveri: string; zaupanje: string }[];
  } | null;
  straza: { cas: string; besedilo: string }[];
  mnenja?: {
    datum: string;
    agenti: { po_domace: string; kratica: string; agent: string; opis: string; naslov: string; razdelek: string; povzetek: string; datoteka: string }[];
    ocene_neodvisnega: { ideja: string; ocena: string; ugovor: string }[];
  } | null;
  zgodovina_biasa?: { cas: string; kaj: string; tocke: string[] }[];
  danes_zate?: { mapa: string; vrstice: string[] } | null;
  pregled_trga?: { mapa: string; md: string } | null;
  senca?: { stanje: string; pravila: string[]; primeri: Vrstica[]; steti: number } | null;
  straza_spremlja?: {
    posodobljeno: string; obresti: string[]; posebej: string[];
    ideje: { id: string; instrument: string; smer: string; status: string; cone: string[]; cilji: string[]; razveljavitev: string }[];
  } | null;
  tedensko?: { pregled?: { datum: string; md: string }; obet?: { datum: string; md: string } } | null;
  razlozeno?: { datum: string; tema: string; raven: string; povezava: string | null }[];
  lekcije?: { n: number; naslov: string; datum: string; modul: string; datoteka: string; kviz: boolean; danes_na_trgu: boolean }[];
  backtest?: {
    datum: string; pripravljeno: string; obdobje: Record<string, unknown[]>; osnovna: string; pravila: string;
    rezultati: Record<string, unknown>; krivulja: unknown[]; primeri: Record<string, string>[]; razlaga: string;
  } | null;
  koledar: {
    title: string; country: string; date: string; time: string; impact: string;
    estimate: string | null; previous: string | null; actual: string | null;
  }[];
  porocila: { mapa: string; porocila: { datoteka: string; naslov: string }[] }[];
  sestavljanke?: {
    instrument: string; posodobljeno: string | null; bias: string; faza: string; ideja: string; zaupanje: string;
    po_domace: string; znaki_obrata: Vrstica[]; cone: Vrstica[]; md: string; graf: string | null;
  }[];
  spremembe?: {
    sestavljanke: { cas: string; instrument: string; kaj: string; zakaj: string; vpliv: string }[];
    ocene: { mapa: string; datoteka: string; naslov: string; po_domace: string; md: string }[];
    sistem: { naslov: string; tocke: string[] }[];
  } | null;
  novice_pomembne?: { cas_slo: string | null; vir: string | null; naslov: string | null; link: string | null; valute: string[] | null; teme: string[] | null }[];
}

export const FOREXAI = podatki as unknown as ForexAiPodatki;

/** Barva za oznako biasa (MOČNO BULLISH … NEJASNO). */
export function barvaBiasa(v: string | undefined): string {
  const s = (v ?? "").toUpperCase();
  if (s.includes("BULL")) return "text-[#3DD68C] bg-[#3DD68C]/10 border-[#3DD68C]/25";
  if (s.includes("BEAR")) return "text-[#FF6B7E] bg-[#FF6B7E]/10 border-[#FF6B7E]/25";
  if (s.includes("NEJASNO")) return "text-[#E8B05C] bg-[#E8B05C]/10 border-[#E8B05C]/25";
  return "text-[#9AA3AE] bg-white/[0.04] border-white/[0.08]";
}
