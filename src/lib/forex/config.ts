export type CurrencyCode = "USD" | "EUR" | "GBP" | "JPY" | "AUD" | "CHF" | "CAD";
export type PairCode = "EUR/USD" | "GBP/USD" | "USD/JPY" | "AUD/USD" | "USD/CAD" | "USD/CHF";

export interface CurrencyInfo {
  code: CurrencyCode;
  flag: string;
  bank: string;
  name: string;
}

export interface PairInfo {
  code: PairCode;
  base: CurrencyCode;
  quote: CurrencyCode;
  yahooSymbol: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  USD: { code: "USD", flag: "🇺🇸", bank: "Fed",  name: "US Dollar"          },
  EUR: { code: "EUR", flag: "🇪🇺", bank: "ECB",  name: "Euro"               },
  GBP: { code: "GBP", flag: "🇬🇧", bank: "BoE",  name: "British Pound"      },
  JPY: { code: "JPY", flag: "🇯🇵", bank: "BoJ",  name: "Japanese Yen"       },
  AUD: { code: "AUD", flag: "🇦🇺", bank: "RBA",  name: "Australian Dollar"  },
  CHF: { code: "CHF", flag: "🇨🇭", bank: "SNB",  name: "Swiss Franc"        },
  CAD: { code: "CAD", flag: "🇨🇦", bank: "BoC",  name: "Canadian Dollar"    },
};

/** Vrstni red valut za prikaz (en vir za vse kartice). */
export const CURRENCY_CODES = Object.keys(CURRENCIES) as CurrencyCode[];

/** Zastava po kodi valute (vrne 🌐 za neznane, npr. XAU). */
export const FLAG: Record<string, string> = Object.fromEntries(
  CURRENCY_CODES.map((c) => [c, CURRENCIES[c].flag])
);

export const PAIRS: Record<PairCode, PairInfo> = {
  "EUR/USD": { code: "EUR/USD", base: "EUR", quote: "USD", yahooSymbol: "EURUSD=X"  },
  "GBP/USD": { code: "GBP/USD", base: "GBP", quote: "USD", yahooSymbol: "GBPUSD=X"  },
  "USD/JPY": { code: "USD/JPY", base: "USD", quote: "JPY", yahooSymbol: "USDJPY=X"  },
  "AUD/USD": { code: "AUD/USD", base: "AUD", quote: "USD", yahooSymbol: "AUDUSD=X"  },
  "USD/CAD": { code: "USD/CAD", base: "USD", quote: "CAD", yahooSymbol: "USDCAD=X"  },
  "USD/CHF": { code: "USD/CHF", base: "USD", quote: "CHF", yahooSymbol: "USDCHF=X"  },
};

// FRED policy rate series per currency
export const POLICY_RATE_SERIES: Record<CurrencyCode, string> = {
  USD: "DFEDTARU",          // Fed funds target upper bound
  EUR: "ECBDFR",            // ECB Deposit Facility Rate
  GBP: "BOERUKM",           // Bank of England Bank Rate
  JPY: "INTDSRJPM193N",     // Japan discount rate proxy
  AUD: "IRSTCI01AUM156N",   // RBA cash rate (interbank)
  CHF: "IRSTCI01CHM156N",   // SNB policy rate
  CAD: "IRSTCI01CAM156N",   // BoC overnight rate
};

export const FALLBACK_RATES: Record<CurrencyCode, number> = {
  USD: 4.50,
  EUR: 2.25,
  GBP: 4.50,
  JPY: 0.50,
  AUD: 4.10,
  CHF: 1.75,
  CAD: 2.75,
};

export const ECONOMIC_INDICATORS: Record<CurrencyCode, Record<string, string>> = {
  USD: {
    "CPI (Inflacija)":   "CPIAUCSL",
    "Core CPI":          "CPILFESL",
    "Unemployment Rate": "UNRATE",
    "Non-Farm Payrolls": "PAYEMS",
    "GDP":               "GDP",
    // "ISM Manufacturing" (NAPM) odstranjen – ISM je podatke umaknil s FRED, serija se ne posodablja več
  },
  EUR: {
    "CPI Eurozone":      "CP0000EZ19M086NEST",
    "Unemployment Rate": "LRHUTTTTEZM156S",
  },
  GBP: {
    "CPI UK":            "GBRCPIALLMINMEI",
    "Unemployment Rate": "LRHUTTTTGBM156S",
  },
  JPY: {
    "CPI Japan":         "JPNCPIALLMINMEI",
    "Unemployment Rate": "LRUNTTTTJPM156S",
  },
  AUD: {
    "CPI Australia":     "AUSCPIALLQINMEI",
    "Unemployment Rate": "LRUNTTTTAUM156S",
  },
  CHF: {
    "CPI Switzerland":   "CHECPIALLMINMEI",
    "Unemployment Rate": "LRUNTTTTCHM156S",
  },
  CAD: {
    "CPI Canada":        "CPALCY01CAM661N",
    "Unemployment Rate": "LRUNTTTTCAM156S",
  },
};

// US Treasury + international 10Y yields for spread analysis
export const YIELD_SERIES = {
  US2Y:  "DGS2",
  US10Y: "DGS10",
  US30Y: "DGS30",
  // mesečno povprečje US10Y – za spreade proti tujim (mesečnim) serijam, da primerjamo isti mesec
  US10Y_M: "GS10",
  DE10Y: "IRLTLT01DEM156N",  // Germany (EUR proxy)
  GB10Y: "IRLTLT01GBM156N",  // UK
  JP10Y: "IRLTLT01JPM156N",  // Japan
  AU10Y: "IRLTLT01AUM156N",  // Australia
} as const;

export const RISK_INSTRUMENTS = {
  VIX: "^VIX",
  DXY: "DX-Y.NYB",
  SPX: "^GSPC",
};

// Makro barometer (Yahoo Finance). invert: rast = slab znak za risk (USD/MXN gor = EM odliv)
export const MACRO_INSTRUMENTS = [
  { key: "COPPER", symbol: "HG=F",  name: "Baker (Dr. Copper)", desc: "Globalna industrijska rast", prefix: "$", decimals: 2, invert: false },
  { key: "WTI",    symbol: "CL=F",  name: "Nafta WTI",          desc: "Inflacijski pritisk · CAD",  prefix: "$", decimals: 2, invert: false },
  { key: "USDMXN", symbol: "MXN=X", name: "USD/MXN (EM Risk)",  desc: "Pada = EM optimizem (risk-on)", prefix: "", decimals: 3, invert: true },
] as const;

// VIX meje za tržni režim – en vir za vse kartice
export const VIX_RISK_ON = 18;   // pod tem = risk-on
export const VIX_RISK_OFF = 25;  // od tega naprej = risk-off

export const CACHE_TIMES = {
  rates:      3600,
  indicators: 3600,
  yields:     3600,
  prices:      300,
  risk:        300,
};
