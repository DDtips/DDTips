import {
  CURRENCIES, POLICY_RATE_SERIES, FALLBACK_RATES, ECONOMIC_INDICATORS,
  RISK_INSTRUMENTS, CACHE_TIMES, YIELD_SERIES, PAIRS, VIX_RISK_ON, VIX_RISK_OFF, MACRO_INSTRUMENTS, type CurrencyCode,
} from "./config";
import { fetchFredSeries, parseValue, calcYoYChange } from "./fred-client";
import { fetchYahooQuote } from "./yahoo-client";
import type { CentralBankRate, EconomicIndicator, RiskIndicators, BondYields, SpreadInfo } from "./types";

export async function fetchRates(): Promise<{ rates: CentralBankRate[]; differentials: Record<string, number> }> {
  try {
    const promises = (Object.keys(CURRENCIES) as CurrencyCode[]).map(
      async (currency): Promise<CentralBankRate> => {
        const seriesId = POLICY_RATE_SERIES[currency];
        const info = CURRENCIES[currency];
        const obs = await fetchFredSeries(seriesId, 1, CACHE_TIMES.rates);
        if (obs && obs.length > 0) {
          const value = parseValue(obs[0].value);
          if (value !== null)
            return { currency, flag: info.flag, bank: info.bank, rate: value, lastUpdate: obs[0].date, source: "fred" };
        }
        return { currency, flag: info.flag, bank: info.bank, rate: FALLBACK_RATES[currency], lastUpdate: "fallback", source: "fallback" };
      }
    );
    const rates = await Promise.all(promises);
    // obrestni diferencial = obr. mera bazne − obr. mera kvotne valute
    const rateOf = (c: CurrencyCode) => rates.find((r) => r.currency === c)?.rate;
    const differentials: Record<string, number> = {};
    for (const p of Object.values(PAIRS)) {
      const b = rateOf(p.base), q = rateOf(p.quote);
      if (b !== undefined && q !== undefined) differentials[p.code] = +(b - q).toFixed(2);
    }
    return { rates, differentials };
  } catch {
    return { rates: [], differentials: {} };
  }
}

export async function fetchIndicators(): Promise<Record<CurrencyCode, EconomicIndicator[]>> {
  try {
    const allPromises: Promise<{ currency: CurrencyCode; indicator: EconomicIndicator }>[] = [];
    for (const currency of Object.keys(ECONOMIC_INDICATORS) as CurrencyCode[]) {
      const indicators = ECONOMIC_INDICATORS[currency];
      for (const [name, seriesId] of Object.entries(indicators)) {
        const promise = fetchFredSeries(seriesId, 13, CACHE_TIMES.indicators)
          .then((obs): { currency: CurrencyCode; indicator: EconomicIndicator } => {
            if (!obs || obs.length === 0)
              return { currency, indicator: { name, value: null, unit: "", date: "", yoyChange: null } };
            const value = parseValue(obs[0].value);
            const yoy =
              name.toLowerCase().includes("cpi") || name.toLowerCase().includes("inflac")
                ? calcYoYChange(obs)
                : null;
            return {
              currency,
              indicator: {
                name,
                value,
                unit: name.includes("Rate") ? "%" : "",
                date: obs[0].date,
                yoyChange: yoy,
              },
            };
          })
          .catch(() => ({ currency, indicator: { name, value: null, unit: "", date: "", yoyChange: null } }));
        allPromises.push(promise);
      }
    }
    const resolved = await Promise.all(allPromises);
    const result: Record<CurrencyCode, EconomicIndicator[]> = {} as Record<CurrencyCode, EconomicIndicator[]>;
    resolved.forEach(({ currency, indicator }) => {
      if (!result[currency]) result[currency] = [];
      result[currency].push(indicator);
    });
    return result;
  } catch {
    return {} as Record<CurrencyCode, EconomicIndicator[]>;
  }
}

export async function fetchRisk(): Promise<RiskIndicators> {
  try {
    const [vixQuote, dxyQuote, spxQuote] = await Promise.all([
      fetchYahooQuote(RISK_INSTRUMENTS.VIX, CACHE_TIMES.risk),
      fetchYahooQuote(RISK_INSTRUMENTS.DXY, CACHE_TIMES.risk),
      fetchYahooQuote(RISK_INSTRUMENTS.SPX, CACHE_TIMES.risk),
    ]);
    const vixVal = vixQuote.price ?? 0;
    const vixOk = vixQuote.price !== null && vixVal > 0;
    let sentiment: "risk-on" | "neutral" | "risk-off" = "neutral";
    if (vixOk && vixVal < VIX_RISK_ON) sentiment = "risk-on";
    else if (vixOk && vixVal >= VIX_RISK_OFF) sentiment = "risk-off";
    return {
      vix: { value: vixVal, change: vixQuote.changePct ?? 0, sentiment, available: vixOk },
      dxy: { value: dxyQuote.price ?? 0, change: dxyQuote.changePct ?? 0, available: (dxyQuote.price ?? 0) > 0 },
      spx: { value: spxQuote.price ?? 0, change: spxQuote.changePct ?? 0, available: (spxQuote.price ?? 0) > 0 },
    };
  } catch {
    return {
      vix: { value: 0, change: 0, sentiment: "neutral", available: false },
      dxy: { value: 0, change: 0, available: false },
      spx: { value: 0, change: 0, available: false },
    };
  }
}

export interface MacroQuote {
  key: string; name: string; desc: string; prefix: string; decimals: number; invert: boolean;
  price: number | null; changePct: number | null;
}

export async function fetchMacroQuotes(): Promise<MacroQuote[]> {
  return Promise.all(
    MACRO_INSTRUMENTS.map(async (m) => {
      const q = await fetchYahooQuote(m.symbol, CACHE_TIMES.risk).catch(() => null);
      const price = q?.price ?? null;
      return {
        key: m.key, name: m.name, desc: m.desc, prefix: m.prefix, decimals: m.decimals, invert: m.invert,
        price: price !== null && price > 0 ? price : null,
        changePct: q?.changePct ?? null,
      };
    })
  );
}

type Obs = { date: string; value: string }[];

/** Spread US10Y − tuji 10Y za ISTI mesec (GS10 vs. mesečna OECD serija) in sprememba proti prejšnjemu mesecu. */
function monthlySpread(usM: Obs, foreign: Obs): SpreadInfo {
  const us = new Map(usM.map((o) => [o.date.slice(0, 7), parseValue(o.value)]));
  const common = foreign
    .map((o) => ({ m: o.date.slice(0, 7), date: o.date, f: parseValue(o.value), u: us.get(o.date.slice(0, 7)) ?? null }))
    .filter((x): x is { m: string; date: string; f: number; u: number } => x.f !== null && x.u !== null)
    .sort((a, b) => b.m.localeCompare(a.m));
  if (common.length === 0) return { level: null, change: null, date: null };
  const level = +(common[0].u - common[0].f).toFixed(2);
  const change = common.length > 1 ? +(level - (common[1].u - common[1].f)).toFixed(2) : null;
  return { level, change, date: common[0].date };
}

export async function fetchYields(): Promise<BondYields> {
  const fallback = {
    us2y: 4.30, us10y: 4.50, us30y: 4.80,
    de10y: 2.50, gb10y: 4.30, jp10y: 1.50, au10y: 4.40,
  };
  const emptySpread: SpreadInfo = { level: null, change: null, date: null };
  try {
    const [us2yObs, us10yObs, us30yObs, us10yM, de10yObs, gb10yObs, jp10yObs, au10yObs] = await Promise.all([
      fetchFredSeries(YIELD_SERIES.US2Y,    1, CACHE_TIMES.yields),
      fetchFredSeries(YIELD_SERIES.US10Y,   1, CACHE_TIMES.yields),
      fetchFredSeries(YIELD_SERIES.US30Y,   1, CACHE_TIMES.yields),
      fetchFredSeries(YIELD_SERIES.US10Y_M, 4, CACHE_TIMES.yields),
      fetchFredSeries(YIELD_SERIES.DE10Y,   4, CACHE_TIMES.yields),
      fetchFredSeries(YIELD_SERIES.GB10Y,   4, CACHE_TIMES.yields),
      fetchFredSeries(YIELD_SERIES.JP10Y,   4, CACHE_TIMES.yields),
      fetchFredSeries(YIELD_SERIES.AU10Y,   4, CACHE_TIMES.yields),
    ]);
    const missing: string[] = [];
    const dates: Record<string, string> = {};
    const p = (obs: Obs, fb: number, name: string) => {
      const v = parseValue(obs[0]?.value);
      if (v === null) { missing.push(name); return fb; }
      dates[name] = obs[0].date;
      return v;
    };
    const us2y  = p(us2yObs,  fallback.us2y,  "US2Y");
    const us10y = p(us10yObs, fallback.us10y, "US10Y");
    const us30y = p(us30yObs, fallback.us30y, "US30Y");
    const de10y = p(de10yObs, fallback.de10y, "DE10Y");
    const gb10y = p(gb10yObs, fallback.gb10y, "GB10Y");
    const jp10y = p(jp10yObs, fallback.jp10y, "JP10Y");
    const au10y = p(au10yObs, fallback.au10y, "AU10Y");
    const usSpread = +(us10y - us2y).toFixed(2);

    const spreads = {
      eu: monthlySpread(us10yM, de10yObs),
      gb: monthlySpread(us10yM, gb10yObs),
      jp: monthlySpread(us10yM, jp10yObs),
      au: monthlySpread(us10yM, au10yObs),
    };
    // nivo: isti mesec, če obstaja; sicer (npr. GS10 manjka) zadnji dnevni US10Y − zadnji tuji
    const lvl = (s: SpreadInfo, f: number) => s.level ?? +(us10y - f).toFixed(2);

    return {
      us2y, us10y, us30y, de10y, gb10y, jp10y, au10y,
      usSpread,
      inverted: usSpread < 0,
      euSpread: lvl(spreads.eu, de10y),
      gbSpread: lvl(spreads.gb, gb10y),
      jpSpread: lvl(spreads.jp, jp10y),
      auSpread: lvl(spreads.au, au10y),
      spreads,
      dates,
      fallback: missing,
    };
  } catch {
    return {
      ...fallback,
      fallback: ["US2Y", "US10Y", "US30Y", "DE10Y", "GB10Y", "JP10Y", "AU10Y"],
      dates: {},
      spreads: { eu: emptySpread, gb: emptySpread, jp: emptySpread, au: emptySpread },
      usSpread: +(fallback.us10y - fallback.us2y).toFixed(2),
      inverted: false,
      euSpread: +(fallback.us10y - fallback.de10y).toFixed(2),
      gbSpread: +(fallback.us10y - fallback.gb10y).toFixed(2),
      jpSpread: +(fallback.us10y - fallback.jp10y).toFixed(2),
      auSpread: +(fallback.us10y - fallback.au10y).toFixed(2),
    };
  }
}
