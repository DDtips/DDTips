/** Opozorilo, da so prikazane vpisane (nadomestne) vrednosti namesto živih podatkov. */
export default function FallbackNote({ series, source = "FRED" }: { series: string[]; source?: string }) {
  if (series.length === 0) return null;
  return (
    <p className="text-[9px] font-bold tracking-[0.04em] text-[#E8B05C] px-2.5 py-1.5 rounded border border-[#E8B05C]/25 bg-[#E8B05C]/[0.06]">
      ⚠ {source} ni vrnil podatka — vpisane vrednosti (ne žive): {series.join(", ")}
    </p>
  );
}
