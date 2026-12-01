import { CurrencyCode, PairCode } from "./config";

export interface CentralBankRate {
  currency: CurrencyCode;
  flag: string;
  bank: string;
  rate: number;
  lastUpdate: string;
  source: "fred" | "fallback";
}

export interface RatesResponse {
  rates: CentralBankRate[];
  differentials: Record<PairCode, number>;
  fetchedAt?: string;
}

export interface EconomicIndicator {
  name: string;
  value: number | null;
  unit: string;
  date: string;
  yoyChange: number | null;
}

export interface IndicatorsResponse {
  indicators: Record<CurrencyCode, EconomicIndicator[]>;
  fetchedAt?: string;
}

export interface PairPrice {
  pair: PairCode;
  price: number | null;
  change: number | null;
  changePct: number | null;
  high24h: number | null;
  low24h: number | null;
}

export interface PricesResponse {
  prices: PairPrice[];
  fetchedAt?: string;
}

// available = false → Yahoo ni vrnil podatka; value je 0 in se NE sme prikazati kot prava vrednost
export interface RiskIndicators {
  vix: { value: number; change: number; sentiment: "risk-on" | "neutral" | "risk-off"; available: boolean };
  dxy: { value: number; change: number; available: boolean };
  spx: { value: number; change: number; available: boolean };
}

export interface RiskResponse {
  risk: RiskIndicators;
  fetchedAt?: string;
}

export interface SpreadInfo {
  level:  number | null;  // US10Y − tuji 10Y (isti mesec)
  change: number | null;  // sprememba spreada proti prejšnjemu mesecu
  date:   string | null;  // mesec zadnjega skupnega opazovanja
}

export interface BondYields {
  us2y:  number;
  us10y: number;
  us30y: number;
  de10y: number;
  gb10y: number;
  jp10y: number;
  au10y: number;
  // derived
  usSpread:  number;  // us10y - us2y (positive = normal, negative = inverted)
  inverted:  boolean;
  euSpread:  number;  // us10y - de10y (driver for EUR/USD)
  gbSpread:  number;  // us10y - gb10y (driver for GBP/USD)
  jpSpread:  number;  // us10y - jp10y (driver for USD/JPY)
  auSpread:  number;  // us10y - au10y (driver for AUD/USD)
  // spread US10Y − tuji 10Y za isti mesec + sprememba proti prejšnjemu mesecu (v odstotnih točkah)
  spreads:   Record<"eu" | "gb" | "jp" | "au", SpreadInfo>;
  // datum zadnjega opazovanja po seriji (npr. { DE10Y: "2026-10-01" })
  dates:     Record<string, string>;
  // serije, pri katerih FRED ni vrnil podatka in je uporabljena vpisana vrednost (npr. ["US2Y", "DE10Y"])
  fallback:  string[];
}
