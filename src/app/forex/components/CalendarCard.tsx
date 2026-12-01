"use client";
import React, { useEffect, useState } from 'react';
import { ui } from './ui';

export interface EconomicEvent {
  title: string;
  country: string;
  date: string;
  time: string;
  impact: string; // "High", "Medium", "Low"
  estimate: string | null;
  previous: string | null;
}

interface CalendarCardProps {
  events: EconomicEvent[];
}

export default function CalendarCard({ events }: CalendarCardProps) {
  const [targetDateStr, setTargetDateStr] = useState("");
  const [displayDate, setDisplayDate] = useState("");

  useEffect(() => {
    // Današnji datum po SLOVENSKEM času (koledar je v CET/CEST). toISOString() bi vrnil UTC
    // in med polnočjo in 1h/2h zjutraj pokazal včerajšnje dogodke.
    const tz = "Europe/Ljubljana";
    const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" })
      .format(new Date()); // "2026-12-01"
    // Računamo na "koledarskem" datumu ob poldnevu UTC – brez premikov zaradi časovnih pasov
    const d = new Date(`${ymd}T12:00:00Z`);
    if (d.getUTCDay() === 6) d.setUTCDate(d.getUTCDate() + 2); // Sobota -> Ponedeljek
    else if (d.getUTCDay() === 0) d.setUTCDate(d.getUTCDate() + 1); // Nedelja -> Ponedeljek

    setTargetDateStr(d.toISOString().slice(0, 10));
    const formatted = d.toLocaleDateString('sl-SI', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
    setDisplayDate(formatted.toUpperCase());
  }, []);

  const impactCls = (impact: string) =>
    impact === "High" ? "text-[#FF6B7E] border-[#FF6B7E]/30 bg-[#FF6B7E]/10"
    : impact === "Medium" ? "text-[#E8B05C] border-[#E8B05C]/30 bg-[#E8B05C]/10"
    : "text-[#9AA3AE] border-white/10 bg-white/[0.03]";

  // Največ 6 dogodkov; ob gneči imajo prednost "High" (prej je slice(0, 5) odrezal npr. ISM PMI)
  const MAX = 6;
  const dayEvents = events.filter((e) => e.date === targetDateStr);
  const todaysEvents = (dayEvents.length <= MAX
    ? dayEvents
    : [...dayEvents.filter((e) => e.impact === "High"), ...dayEvents.filter((e) => e.impact !== "High")]
        .slice(0, MAX)
        .sort((a, b) => a.time.localeCompare(b.time)));
  const hidden = dayEvents.length - todaysEvents.length;

  return (
    <div className={`${ui.panel} flex flex-col gap-4 h-full`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className={ui.title}>Koledar</h3>
          <p className={ui.sub}>ForexAI izvoz · slovenski čas</p>
        </div>
        <span className="font-mono text-[10px] font-bold text-[#E8B05C] text-right">{displayDate || "…"}</span>
      </div>

      <div className="flex flex-col gap-2 flex-1">
        {todaysEvents.length > 0 ? (
          todaysEvents.map((e, i) => (
            <div key={`${e.time}-${e.title}-${i}`} className={`${ui.inner} flex items-center justify-between gap-3 px-3 py-2.5`}>
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[10px] font-bold text-[#C6CAD1] w-8 shrink-0">{e.country}</span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-[#E8EAEC]">{e.time}</span>
                    <span className={`text-[8px] font-bold tracking-[0.1em] uppercase px-1.5 py-[1px] rounded border ${impactCls(e.impact)}`}>{e.impact}</span>
                  </div>
                  <span className="text-[10px] text-[#878E99] block truncate" title={e.title}>{e.title}</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono text-[11px] font-bold text-[#E8EAEC]">{e.estimate || "—"}</div>
                <div className="font-mono text-[9px] text-[#5C6470]">prej: {e.previous || "—"}</div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex-1 flex items-center justify-center text-center text-[10px] text-[#5C6470] py-6">
            {events.length > 0 && targetDateStr && events.every((e) => e.date < targetDateStr)
              ? "Koledar je zastarel – izvozi novo analizo ForexAI."
              : "Za ta dan ni pomembnih dogodkov."}
          </div>
        )}
        {hidden > 0 && <p className="text-[9px] text-[#5C6470] text-right">+ {hidden} manj pomembnih dogodkov</p>}
      </div>
    </div>
  );
}
