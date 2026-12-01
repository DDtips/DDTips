import React from "react";

/** Enotna kartica: naslov, kratko pojasnilo »kaj je to«, vsebina. */
export default function Kartica({ naslov, pojasnilo, desno, children, className = "" }: {
  naslov: string; pojasnilo?: string; desno?: React.ReactNode; children: React.ReactNode; className?: string;
}) {
  return (
    <section className={`rounded-xl bg-[#14161A] border border-white/[0.08] p-4 md:p-5 ${className}`}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h2 className="text-[14px] font-bold text-[#E8EAEC]">{naslov}</h2>
          {pojasnilo && <p className="text-[11px] text-[#6B7380] mt-0.5 leading-snug">{pojasnilo}</p>}
        </div>
        {desno}
      </div>
      {children}
    </section>
  );
}
