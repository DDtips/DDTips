import type { EconomicIndicator, RiskIndicators } from "./types";
import { FOREXAI } from "./forexai";

// ── CB tone: +1 hawkish · 0 neutral · -1 dovish ──────────────────────────
// Vir: srednjeročni fundamentalni bias ekipe ForexAI (src/data/forexai.json), ki ga
// v glavnem določa pričakovana pot obrestnih mer. Tako se "Master Bias" ne more več
// razhajati z analizo ekipe. NE uvažaj tega modula v "use client" komponente –
// sicer gre celoten forexai.json v brskalnik.
export const CB_TONE_KLJUC = "Srednjeročni";

function tonIzOznake(v: string | undefined): number | null {
  const s = (v ?? "").toUpperCase().split("(")[0]; // "NEVTRALNO (→ BEARISH?)" → "NEVTRALNO"
  if (!s.trim()) return null;
  if (s.includes("BULL")) return 1;
  if (s.includes("BEAR")) return -1;
  return 0; // NEVTRALNO, NEJASNO …
}

export const CB_TONE: Record<string, number> = Object.fromEntries(
  FOREXAI.bias.valute
    .map((v) => [v.Valuta, tonIzOznake(v[CB_TONE_KLJUC])] as const)
    .filter((e): e is readonly [string, number] => e[1] !== null)
);

/** Izvorna oznaka (npr. "NEVTRALNO (→ BEARISH?)") za prikaz. */
export const CB_TONE_OZNAKA: Record<string, string> = Object.fromEntries(
  FOREXAI.bias.valute.map((v) => [v.Valuta, v[CB_TONE_KLJUC] ?? ""])
);
export const CB_TONE_POSODOBLJENO: string | null = FOREXAI.bias.posodobljeno;

export const BANK_NAME: Record<string, string> = {
  USD: "Fed", EUR: "ECB", GBP: "BoE", JPY: "BoJ", AUD: "RBA", CHF: "SNB", CAD: "BoC",
};

// Retail CFD long % — contrarian indicator
export const RETAIL_LONG: Record<string, number> = {
  "EUR/USD": 65,
  "GBP/USD": 58,
  "AUD/USD": 52,
  "USD/JPY": 38,
  "USD/CAD": 45,
  "USD/CHF": 50,
  "XAU/USD": 22,
};

const USE_RETAIL = false;

export type BiasSignal = { label: string; positive: boolean };
export type StrengthResult = { score: number; signals: BiasSignal[] };

// Safe-haven currencies: benefit from risk-off (VIX ↑)
const SAFE_HAVENS = new Set(["JPY", "CHF", "USD"]);
// Risk currencies: benefit from risk-on (VIX ↓)
const RISK_CURRENCIES = new Set(["AUD", "NZD", "CAD"]);

export function computeCurrencyStrength(
  currency: string,
  ratesData: { rates: Array<{ currency: string; rate: number }> },
  indicatorsData: Record<string, EconomicIndicator[]>,
  riskData: RiskIndicators
): StrengthResult {
  let score = 0;
  const sigs: BiasSignal[] = [];

  const rate = ratesData.rates.find((r) => r.currency === currency)?.rate ?? 0;
  const inds = indicatorsData[currency] ?? [];

  const cpiInd = inds.find((i) => i.name.toLowerCase().includes("cpi"));
  // samo letna sprememba – vrednost indeksa (npr. 320) bi dala nesmiselno realno obrestno mero
  const cpi: number | null = cpiInd?.yoyChange ?? null;

  const ueInd = inds.find((i) => i.name.toLowerCase().includes("unemploy"));
  const unemployment: number | null = ueInd?.value ?? null;

  // ── PILLAR 1: Real interest rate (most important for capital flows) ────
  if (cpi !== null) {
    const real = +(rate - cpi).toFixed(2);
    if (real >= 2.0) {
      score += 2; sigs.push({ label: `Realna obr. +${real.toFixed(1)}%`, positive: true });
    } else if (real >= 0.5) {
      score += 1; sigs.push({ label: `Poz. realna obr. +${real.toFixed(1)}%`, positive: true });
    } else if (real < -1.5) {
      score -= 2; sigs.push({ label: `Neg. realna obr. ${real.toFixed(1)}%`, positive: false });
    } else {
      score -= 1; sigs.push({ label: `Nizka realna obr. ${real.toFixed(1)}%`, positive: false });
    }
  } else {
    if (rate >= 4.5) { score += 1; sigs.push({ label: `Nom. obr. ${rate}%`, positive: true }); }
    else if (rate <= 0.5) { score -= 1; sigs.push({ label: `Nizka obr. ${rate}%`, positive: false }); }
  }

  // ── PILLAR 2: CB forward guidance (hawkish/dovish) ────────────────────
  const tone = CB_TONE[currency] ?? 0;
  const bank = BANK_NAME[currency] ?? currency;
  if (tone > 0) { score += 1; sigs.push({ label: `${bank} hawkish`, positive: true }); }
  else if (tone < 0) { score -= 1; sigs.push({ label: `${bank} dovish`, positive: false }); }

  // ── PILLAR 3: Labour market ───────────────────────────────────────────
  if (unemployment !== null) {
    if (unemployment < 4.0) {
      score += 1; sigs.push({ label: `Brezpos. ${unemployment.toFixed(1)}%`, positive: true });
    } else if (unemployment > 6.5) {
      score -= 1; sigs.push({ label: `Brezpos. ${unemployment.toFixed(1)}%`, positive: false });
    }
  }

  // ── PILLAR 4: Risk sentiment ──────────────────────────────────────────
  const vix = riskData.vix.sentiment;
  if (SAFE_HAVENS.has(currency)) {
    if (currency === "USD") {
      // USD benefits from safe haven + DXY trend
      if (vix === "risk-off") { score += 1; sigs.push({ label: "USD varna luka", positive: true }); }
      if (riskData.dxy.change > 0.3) { score += 1; sigs.push({ label: "DXY trend ↑", positive: true }); }
      else if (riskData.dxy.change < -0.3) { score -= 1; sigs.push({ label: "DXY trend ↓", positive: false }); }
    } else {
      // JPY and CHF: strong safe haven effect
      if (vix === "risk-off") { score += 2; sigs.push({ label: `${currency} varna luka`, positive: true }); }
      else if (vix === "risk-on") { score -= 1; sigs.push({ label: "Risk-on → carry odliv", positive: false }); }
    }
  } else if (RISK_CURRENCIES.has(currency)) {
    if (vix === "risk-on") { score += 1; sigs.push({ label: "Risk-on okolje", positive: true }); }
    else if (vix === "risk-off") { score -= 2; sigs.push({ label: `Risk-off → ${currency} slabi`, positive: false }); }
  }

  return { score: Math.max(-5, Math.min(5, score)), signals: sigs };
}

export function computePairBias(
  base: string,
  quote: string,
  strengths: Record<string, StrengthResult>,
  pairKey?: string
): StrengthResult {
  const bScore = strengths[base]?.score ?? 0;
  const qScore = strengths[quote]?.score ?? 0;
  let score = bScore - qScore;

  const signals: BiasSignal[] = [
    ...(strengths[base]?.signals.slice(0, 2) ?? []).map((s) => ({
      ...s, label: `${base}: ${s.label}`,
    })),
    ...(strengths[quote]?.signals.slice(0, 2) ?? []).map((s) => ({
      label: `${quote}: ${s.label}`,
      positive: !s.positive,
    })),
  ];

  // RETAIL_LONG so ročno vpisani (simulirani) podatki → ne vplivajo na oceno, dokler ni živega vira
  if (pairKey && USE_RETAIL) {
    const pct = RETAIL_LONG[pairKey];
    if (pct !== undefined) {
      if (pct > 70) {
        score -= 2;
        signals.push({ label: `Retail ${pct}% long (fade)`, positive: false });
      } else if (pct < 35) {
        score += 2;
        signals.push({ label: `Retail ${pct}% long (kontra)`, positive: true });
      }
    }
  }

  return { score: Math.max(-5, Math.min(5, score)), signals };
}

export function computeGoldBias(
  ratesData: { rates: Array<{ currency: string; rate: number }> },
  indicatorsData: Record<string, EconomicIndicator[]>,
  riskData: RiskIndicators
): StrengthResult {
  const inds = indicatorsData["USD"] ?? [];
  const cpiInd = inds.find((i) => i.name.toLowerCase().includes("cpi"));
  const cpi = cpiInd?.yoyChange ?? null;
  const usdRate = ratesData.rates.find((r) => r.currency === "USD")?.rate ?? 0;
  const realRate = cpi === null ? usdRate : +(usdRate - cpi).toFixed(2);

  let score = 0;
  const signals: BiasSignal[] = [];

  // Real USD rates drive gold inversely
  if (realRate < 0) {
    score += 3; signals.push({ label: `Neg. USD realna obr. ${realRate.toFixed(1)}%`, positive: true });
  } else if (realRate < 1) {
    score += 1; signals.push({ label: "Nizke USD realne obr.", positive: true });
  } else if (realRate >= 2) {
    score -= 2; signals.push({ label: `Visoke USD realne obr. +${realRate.toFixed(1)}%`, positive: false });
  } else {
    score -= 1; signals.push({ label: `USD realna obr. +${realRate.toFixed(1)}%`, positive: false });
  }

  // Risk-off = gold demand
  if (riskData.vix.sentiment === "risk-off") {
    score += 2; signals.push({ label: "Risk-off / VIX ↑", positive: true });
  } else if (riskData.vix.sentiment === "risk-on") {
    score -= 1; signals.push({ label: "Risk-on (zlato slabi)", positive: false });
  }

  // Fed tone (dovish Fed = bullish gold)
  if (CB_TONE["USD"] < 0) { score += 1; signals.push({ label: "Fed dovish", positive: true }); }
  else if (CB_TONE["USD"] > 0) { score -= 1; signals.push({ label: "Fed hawkish", positive: false }); }

  // Retail contrarian
  const pct = RETAIL_LONG["XAU/USD"] ?? 50;
  if (USE_RETAIL && pct < 30) { score += 2; signals.push({ label: `Retail ${pct}% long (smart $)`, positive: true }); }

  return { score: Math.max(-5, Math.min(5, score)), signals };
}

export const VERDICTS = [
  { min: 3,  text: "STRONG BULL", color: "#3DD68C" },
  { min: 1,  text: "BULLISH",     color: "#3DD68C" },
  { min: 0,  text: "NEVTRALNO",   color: "#9AA3AE" },
  { min: -2, text: "BEARISH",     color: "#FF6B7E" },
  { min: -5, text: "STRONG BEAR", color: "#FF6B7E" },
] as const;

export function getVerdict(score: number) {
  return VERDICTS.find((v) => score >= v.min) ?? VERDICTS[VERDICTS.length - 1];
}
