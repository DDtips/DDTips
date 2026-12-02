import { FOREXAI } from "@/lib/forex/forexai";
import { biasPoDomace, imeValute, ocenaPoDomace, idejaPoDomace, razveljavitevPoDomace } from "@/lib/forex/podomace";

/** Kratek povzetek v preprostem jeziku – najprej to, podrobnosti nižje. */
export default function PoDomaceCard() {
  const { bias, priloznosti, mnenja } = FOREXAI;
  const raz = (bias.razvrstitev ?? "").split(">").map((x) => x.trim().split(/\s/)[0]).filter(Boolean);
  const moc = raz[0], sib = raz.slice(-2).reverse();
  const usd = bias.valute.find((v) => v.Valuta === "USD")?.["Srednjeročni"];
  const ideje = priloznosti?.ideje ?? [];
  const aktivne = ideje.filter((i) => !(i.Status ?? "").includes("⏸"));
  const cakamo = ideje.filter((i) => (i.Status ?? "").includes("⏸"));
  const dom = (mnenja?.agenti ?? []).filter((a) => a.po_domace);
  const ia = mnenja?.ocene_neodvisnega ?? [];
  // čas zadnje analize iz poročila (»Pripravljeno 2. 12. 2026 ob 12:40 CET …«)
  const analiza = (priloznosti?.pripravljeno ?? "").match(/Pripravljeno\s+(.+?(?:CET|CEST))/)?.[1];

  return (
    <div className="p-5 fx-panel !border-[#E8B05C]/25 bg-gradient-to-br from-[#E8B05C]/[0.07] to-transparent">
      <h3 className="flex items-center gap-2.5 text-[12px] font-bold tracking-[0.14em] uppercase text-[#E8B05C]">
        <span className="grid place-items-center w-7 h-7 rounded-lg bg-[#E8B05C]/15 text-[14px] normal-case tracking-normal">💬</span>
        Po domače – kaj ekipa misli
      </h3>
      <div className="mt-3 flex flex-col gap-2.5 text-[13px] leading-relaxed text-[#E8EAEC]">
        {moc && (
          <p>
            Trenutno je najmočnejša valuta <b>{imeValute(moc)}</b>
            {sib.length ? <>, najšibkejši sta <b>{sib.map(imeValute).join(" in ")}</b></> : null}.
            {usd ? <> Dolar ekipa ocenjuje kot <b>{biasPoDomace(usd)}</b>.</> : null}
          </p>
        )}
        {aktivne.map((i) => {
          const prodaja = (i.Smer ?? "").toLowerCase().includes("prod");
          const ocena = ia.find((o) => o.ideja.includes(i.Par ?? "@@"));
          return (
            <p key={i.Par}>
              <b className={prodaja ? "text-[#FF6B7E]" : "text-[#3DD68C]"}>{prodaja ? "Prodaja" : "Nakup"} {i.Par}:</b>{" "}
              ne vstopaj takoj – počakaj, da cena pride med <b>{i.Cona}</b>. Cilji: <b>{i.Cilji}</b>.
              {i["Tehnična razveljavitev"] ? <> Ideja ne velja več, če {razveljavitevPoDomace(i["Tehnična razveljavitev"])}.</> : null}
              {i.Horizont ? <> Velja {i.Horizont}.</> : null}
              {ocena ? <> Neodvisni analitik: <i>{ocenaPoDomace(ocena.ocena).besedilo.toLowerCase()}</i>.</> : null}
            </p>
          );
        })}
        {aktivne.length === 0 && <p>Danes ni dobre priložnosti – ekipa čaka. To je tudi odločitev.</p>}
        {cakamo.map((i) => (
          <p key={i.Par} className="text-[#C6CAD1]"><b>{i.Par}</b>: zdaj ne trguj – {i.Opomba ?? "slika ni jasna"}.</p>
        ))}
        {dom.map((a) => (
          <p key={a.kratica} className="text-[#C6CAD1]"><b className="text-[#E8EAEC]">{a.opis}:</b> {a.po_domace.replace(/\n+/g, " ")}</p>
        ))}
      </div>
      {ia.length > 0 && (
        <div className="mt-4 pt-3 border-t border-white/[0.06] flex flex-wrap gap-2">
          {ia.map((o) => {
            const p = ocenaPoDomace(o.ocena);
            const barva = p.ton === "da" ? "text-[#3DD68C] border-[#3DD68C]/30" : p.ton === "pogojno" ? "text-[#E8B05C] border-[#E8B05C]/30" : p.ton === "ne" ? "text-[#FF6B7E] border-[#FF6B7E]/30" : "text-[#9AA3AE] border-white/10";
            return (
              <span key={o.ideja} title={o.ugovor} className={`px-2.5 py-1 rounded-full border text-[10.5px] ${barva}`}>
                {idejaPoDomace(o.ideja)}: <b>{p.besedilo}</b>
              </span>
            );
          })}
        </div>
      )}
      <p className="mt-3 text-[11px] text-[#9AA3AE]">
        🕒 Posodobljeno: <b className="text-[#E8EAEC]">{analiza ?? FOREXAI.izvozeno}</b>
        {bias.posodobljeno && <> · bias: {bias.posodobljeno.replace(/\s*\(.*\)\s*$/, "")}</>}
        <span className="text-[#5C6470]"> · na strani od {FOREXAI.izvozeno}</span>
      </p>
      <p className="mt-3 text-[10px] text-[#5C6470]">Senčni način – to so razmisleki ekipe, ne signali. Odločitev in tveganje sta tvoja.</p>
    </div>
  );
}
