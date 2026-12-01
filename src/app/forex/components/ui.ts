/** Skupni slog forex terminala – vse kartice naj uporabljajo te razrede. */

export const C = {
  green: "#3DD68C",
  red: "#FF6B7E",
  amber: "#E8B05C",
  blue: "#8fb0ff",
  text: "#E8EAEC",
  muted: "#878E99",
  dim: "#5C6470",
  faint: "#3A4048",
} as const;

export const ui = {
  panel: "p-5 rounded-xl bg-[#14161A] border border-white/[0.08]",
  inner: "rounded-lg bg-[#111315] border border-white/[0.05]",
  title: "text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8EAEC]",
  sub: "text-[10px] text-[#5C6470] mt-0.5",
  label: "text-[9px] uppercase tracking-[0.14em] text-[#5C6470]",
  note: "text-[9px] text-[#3A4048] leading-relaxed",
  badgeSim: "ml-2 align-middle text-[8px] font-black tracking-widest px-1.5 py-0.5 rounded border border-[#E8B05C]/30 bg-[#E8B05C]/10 text-[#E8B05C]",
} as const;

/** Barva besedila po predznaku (pozitivno = zeleno). */
export function signText(v: number | null | undefined, invert = false): string {
  if (v === null || v === undefined || v === 0) return "text-[#9AA3AE]";
  return (v > 0) !== invert ? "text-[#3DD68C]" : "text-[#FF6B7E]";
}

export function fmtPct(v: number, digits = 2): string {
  return `${v > 0 ? "+" : ""}${v.toFixed(digits)}%`;
}
