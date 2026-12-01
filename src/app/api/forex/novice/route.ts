import { NextResponse } from "next/server";

export const revalidate = 300;

/** Viri novic (RSS). Prikazujemo samo naslove in povezave na izvirnik. */
const VIRI = [
  { vir: "FinancialJuice", url: "https://www.financialjuice.com/feed.ashx?xy=rss" },
  { vir: "InvestingLive", url: "https://investinglive.com/feed" },
  { vir: "FXStreet", url: "https://www.fxstreet.com/rss/news" },
  { vir: "Fed", url: "https://www.federalreserve.gov/feeds/press_all.xml" },
  { vir: "ECB", url: "https://www.ecb.europa.eu/rss/press.html" },
  { vir: "BoE", url: "https://www.bankofengland.co.uk/rss/news" },
];

const TEME: [string, RegExp][] = [
  ["USD", /\b(US|U\.S\.|USD|Fed|FOMC|Powell|dollar|Treasur(y|ies)|NFP|payrolls|American)\b/i],
  ["EUR", /\b(ECB|EUR|euro|eurozone|euro area|Lagarde|German[y]?|France|French|Italy)\b/i],
  ["GBP", /\b(BoE|BOE|GBP|pound|sterling|UK|Britain|British|Bailey)\b/],
  ["JPY", /\b(BoJ|BOJ|JPY|yen|Japan|Japanese|Ueda)\b/i],
  ["Zlato", /\b(gold|XAU|bullion|silver|precious)\b/i],
  ["Centralne banke", /\b(Fed|FOMC|ECB|BoE|BOE|BoJ|BOJ|SNB|RBA|RBNZ|BoC|BOC|central bank|rate (cut|hike|decision)|monetary policy)\b/i],
  ["Nafta", /\b(oil|crude|OPEC|WTI|Brent|gasoline)\b/i],
  ["Geopolitika", /\b(war|Ukraine|Russia|Israel|Iran|Gaza|China|Taiwan|tariffs?|sanctions?|missile|ceasefire|attack)\b/i],
];

function dekodiraj(s: string) {
  return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).trim();
}
function polje(blok: string, ime: string) {
  const m = blok.match(new RegExp(`<${ime}[^>]*>([\\s\\S]*?)</${ime}>`, "i"));
  return m ? dekodiraj(m[1]) : "";
}

async function preberi(v: { vir: string; url: string }) {
  const r = await fetch(v.url, { headers: { "User-Agent": "Mozilla/5.0 (DDTips news reader)" }, next: { revalidate: 300 }, signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(String(r.status));
  const xml = await r.text();
  const bloki = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) ?? [];
  return bloki.slice(0, 60).map((b) => {
    let povezava = polje(b, "link");
    if (!povezava) povezava = (b.match(/<link[^>]*href="([^"]+)"/i) ?? [])[1] ?? "";
    const naslov = polje(b, "title").replace(/^FinancialJuice:\s*/i, "");
    const datum = polje(b, "pubDate") || polje(b, "dc:date") || polje(b, "updated") || polje(b, "published");
    const t = new Date(datum);
    return {
      naslov, povezava, vir: v.vir,
      cas: isNaN(t.getTime()) ? new Date().toISOString() : t.toISOString(),
      teme: TEME.filter(([, re]) => re.test(naslov)).map(([ime]) => ime),
    };
  }).filter((n) => n.naslov && n.povezava);
}

export async function GET() {
  const rez = await Promise.allSettled(VIRI.map(preberi));
  const novice = rez.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
  const videno = new Set<string>();
  const unikatne = novice
    .sort((a, b) => b.cas.localeCompare(a.cas))
    .filter((n) => { const k = n.naslov.toLowerCase().slice(0, 80); if (videno.has(k)) return false; videno.add(k); return true; })
    .slice(0, 250);
  return NextResponse.json({
    novice: unikatne,
    viri: VIRI.map((v, i) => ({ vir: v.vir, ok: rez[i].status === "fulfilled" && (rez[i] as PromiseFulfilledResult<unknown[]>).value.length > 0 })),
    osvezeno: new Date().toISOString(),
  });
}
