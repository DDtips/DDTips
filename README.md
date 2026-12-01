# DDTips Forex

Forex terminal (Next.js 14, App Router): bias valut, makro podatki (FRED, Yahoo), trade ideje in analize ekipe ForexAI.

- `/forex` – terminal
- `/forex/analize` – poročila ekipe ForexAI
- `/forex/pairs/[par]` – podrobnosti para (eur-usd, gbp-usd, usd-jpy, aud-usd, usd-cad, usd-chf, xau-usd)
- `/login`, `/pending`, `/admin-panel` – prijava in odobritev uporabnikov

```bash
npm run dev
```

## Arhiv: stavni del

Stari del strani s stavami (Stave, Statistika, Edge, Poročila, Predictions, DDBot, Telegram croni, Python boti) je shranjen v GitHubu:

- veja **`arhiv-stave`**
- oznaka **`stave-arhiv-2026-12-01`**

Ogled: `git switch arhiv-stave`. Posamezno datoteko vrneš v main z `git checkout arhiv-stave -- <pot>`.
