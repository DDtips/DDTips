/** Skelet med nalaganjem – ujema se z razporeditvijo forex terminala (zavihki, tržni trak, kartice). */
export default function Loading() {
  return (
    <div className="min-h-screen fx-bg pt-14">
      <div className="h-[56px] border-b border-white/[0.06]" />
      <main className="max-w-[1500px] mx-auto px-3 md:px-6 pt-5 pb-24 flex flex-col gap-8">
        <div className="fx-skeleton h-[108px]" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {[0, 1, 2, 3].map((i) => <div key={i} className="fx-skeleton h-[58px] !rounded-xl" />)}
        </div>
        {[0, 1].map((i) => (
          <section key={i}>
            <div className="h-4 w-48 rounded bg-white/[0.06] animate-pulse mb-2" />
            <div className="h-3 w-72 rounded bg-white/[0.04] animate-pulse mb-4" />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
              <div className="fx-skeleton min-h-[260px] xl:col-span-2" />
              <div className="fx-skeleton min-h-[260px]" />
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
