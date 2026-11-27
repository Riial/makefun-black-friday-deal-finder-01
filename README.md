# DealDrop — Black Friday Price Hunt

[![Black Friday deal finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/Riial/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/Riial/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday deal finder for shoppers: real sale prices, usual prices, discounts and a straight verdict (NEW LOW / STRONG / ROUTINE) on every deal, with search, filters by category, store and discount, sorting, and the same product compared across stores.

Every deal shows the product, the store, the sale price, the usual price, the discount, when the price was checked and where it was read. Prices are checked by hand against the store listing — nothing invented, nothing from an earlier sale.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Static files under `app/` — no build step, no network requests, vanilla JavaScript only.

## Layout

- `app/index.html` — page shell
- `app/style.css` — the whole look (dark board, red + amber)
- `app/deals.js` — the verified deal data
- `app/filters.js` — search, filter, sort, cross-store grouping
- `app/render.js` — page HTML for the board and deal pages
- `app/app.js` — routes and control wiring
- `main.ts` — hand-in program (copies `app/` + `screenshots/` to `/output`, writes `dossier.json`)
- `serve.ts` — local dev server

## License

MIT
