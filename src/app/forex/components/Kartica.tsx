import React from "react";

/** Enotna kartica: naslov, kratko pojasnilo »kaj je to«, vsebina. */
export default function Kartica({ naslov, pojasnilo, desno, children, className = "" }: {
  naslov: string; pojasnilo?: string; desno?: React.ReactNode; children: React.ReactNode; className?: string;
}) {
  return (
    <section className={`fx-panel p-4 md:p-5 ${className}`}>
      <div className="flex items-start justify-between gap-3 mb-4 pb-3 border-b border-white/[0.05]">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 text-[14px] font-semibold tracking-[0.01em] text-[#F2F3F5]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8B05C] shadow-[0_0_10px_rgba(232,176,92,0.7)] shrink-0" />
            {naslov}
          </h2>
          {pojasnilo && <p className="text-[11.5px] text-[#7A828E] mt-1 leading-snug pl-3.5">{pojasnilo}</p>}
        </div>
        {desno}
      </div>
      {children}
    </section>
  );
}
