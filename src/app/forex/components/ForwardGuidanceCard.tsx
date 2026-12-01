import React from "react";
import { CB_TONE, CB_TONE_OZNAKA, CB_TONE_POSODOBLJENO, CB_TONE_KLJUC } from "@/lib/forex/bias-engine";
import { FOREXAI } from "@/lib/forex/forexai";

const BANKS = [
  { key: "USD", bank: "Fed", region: "ZDA" },
  { key: "EUR", bank: "ECB", region: "Eurozona" },
  { key: "GBP", bank: "BoE", region: "UK" },
  { key: "JPY", bank: "BoJ", region: "Japonska" },
  { key: "AUD", bank: "RBA", region: "Avstralija" },
  { key: "CHF", bank: "SNB", region: "Švica" },
  { key: "CAD", bank: "BoC", region: "Kanada" },
];

function ToneBar({ tone }: { tone: number | undefined }) {
  // tone: -1 to +1, map to 0-100 position
  const t = tone ?? 0;
  const pos = ((t + 1) / 2) * 100;
  // hawkish = valuta pridobiva → zelena (enako kot povsod drugje na strani)
  const color = tone === undefined ? "bg-[#3A4048]" : t > 0 ? "bg-[#3DD68C]" : t < 0 ? "bg-[#FF6B7E]" : "bg-[#E8B05C]";
  const label = tone === undefined ? "NI OCENE" : t > 0 ? "HAWKISH" : t < 0 ? "DOVISH" : "NEUTRAL";
  const labelColor = tone === undefined ? "text-[#5C6470]" : t > 0 ? "text-[#3DD68C]" : t < 0 ? "text-[#FF6B7E]" : "text-[#E8B05C]";

  return (
    <div className="flex items-center gap-2 mt-1.5">
      <span className="text-[8px] text-[#FF6B7E] font-bold w-9">DOVE</span>
      <div className="relative flex-1 h-[6px] bg-[#1E2126] rounded-full">
        <div className="absolute left-1/2 top-0 w-[1px] h-full bg-[#3A4048]" />
        <div
          className={`absolute top-1/2 -translate-y-1/2 w-[10px] h-[10px] rounded-full ${color} shadow-[0_0_8px_rgba(255,255,255,0.3)] transition-all`}
          style={{ left: `calc(${pos}% - 5px)` }}
        />
      </div>
      <span className="text-[8px] text-[#3DD68C] font-bold w-9 text-right">HAWK</span>
      <span className={`font-mono text-[9px] font-bold w-14 text-right ${labelColor}`}>{label}</span>
    </div>
  );
}

export default function ForwardGuidanceCard() {
  const ujemanje = Object.fromEntries(FOREXAI.bias.valute.map((v) => [v.Valuta, v.Ujemanje ?? ""]));

  return (
    <div className="p-5 rounded-xl bg-[#14161A] border border-white/[0.08] flex flex-col gap-0 h-full">
      <div className="mb-4">
        <h3 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]">
          Forward Guidance
          <span className="ml-2 align-middle text-[8px] font-black tracking-widest px-1.5 py-0.5 rounded border border-[#8fb0ff]/30 bg-[#8fb0ff]/10 text-[#8fb0ff]">FOREXAI</span>
        </h3>
        <p className="text-[10px] text-[#5C6470] mt-0.5">
          {CB_TONE_KLJUC.toLowerCase()} bias ekipe ForexAI · hawkish = valuta pridobiva
        </p>
        <p className="text-[9px] text-[#3A4048] mt-0.5">Posodobljeno: {CB_TONE_POSODOBLJENO ?? "❓"}</p>
      </div>

      <div className="flex flex-col gap-3">
        {BANKS.map(({ key, bank, region }) => (
          <div key={key} className="p-3 rounded-lg bg-[#111315] border border-white/[0.05]">
            <div className="flex items-center justify-between mb-0.5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-[#E8EAEC]">{bank}</span>
                <span className="text-[9px] text-[#5C6470] uppercase tracking-[0.1em]">{region}</span>
              </div>
              {CB_TONE_OZNAKA[key] && (
                <span className="font-mono text-[8px] text-[#878E99]">{key}: {CB_TONE_OZNAKA[key]}</span>
              )}
            </div>
            <ToneBar tone={CB_TONE[key]} />
            {ujemanje[key] && <p className="text-[9px] text-[#5C6470] mt-1.5 leading-relaxed">Ujemanje: {ujemanje[key]}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
