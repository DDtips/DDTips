/** Skelet med nalaganjem – ujema se z razporeditvijo forex terminala (glava 58 px + režim, meni levo). */
export default function Loading() {
  const blok = "rounded-xl bg-[#14161A] border border-white/[0.08] animate-pulse";
  return (
    <div className="min-h-screen bg-[#0E0F11] pt-[96px]">
      <div className="h-[58px] border-b border-white/[0.08]" />
      <div className="h-[50px] border-b border-white/[0.08] bg-white/[0.02]" />
      <div className="flex max-w-[1600px] mx-auto">
        <div className="hidden lg:block w-[208px] shrink-0 border-r border-white/[0.08]" />
        <main className="flex-1 min-w-0 px-8 pt-7 pb-24 flex flex-col gap-9">
          {[0, 1, 2].map((i) => (
            <section key={i}>
              <div className="h-3 w-48 rounded bg-white/[0.06] animate-pulse mb-2" />
              <div className="h-2.5 w-72 rounded bg-white/[0.04] animate-pulse mb-4" />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className={`${blok} min-h-[240px] lg:col-span-2`} />
                <div className={`${blok} min-h-[240px]`} />
              </div>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
