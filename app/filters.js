// DealDrop filtering, sorting and cross-store grouping. Pure functions only:
// every one takes deals in and returns new data, so the list, the compare
// section and the detail page all agree on the same numbers.

export function discountPct(deal) {
  if (!deal.usualPrice || deal.usualPrice <= 0) return 0;
  return Math.round((1 - deal.salePrice / deal.usualPrice) * 100);
}

export function savings(deal) {
  return Math.round((deal.usualPrice - deal.salePrice) * 100) / 100;
}

// Verdict order for the "verdict" sort: real lows first, then strong cuts.
const VERDICT_RANK = { "NEW LOW": 0, STRONG: 1, ROUTINE: 2 };

export function verdictRank(deal) {
  return VERDICT_RANK[deal.signal] ?? 3;
}

export function uniqueValues(deals, key) {
  return [...new Set(deals.map((d) => d[key]))].sort((a, b) =>
    String(a).localeCompare(String(b)),
  );
}

// state: { query, category, store, minDiscount, sort }
export function applyFilters(deals, state) {
  const q = (state.query || "").trim().toLowerCase();
  const min = Number(state.minDiscount || 0);
  let out = deals.filter((d) => {
    if (q && !`${d.product} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category && state.category !== "all" && d.category !== state.category) return false;
    if (state.store && state.store !== "all" && d.store !== state.store) return false;
    if (min > 0 && discountPct(d) < min) return false;
    return true;
  });
  return sortDeals(out, state.sort || "discount");
}

export function sortDeals(deals, sort) {
  const rows = [...deals];
  if (sort === "savings") rows.sort((a, b) => savings(b) - savings(a) || discountPct(b) - discountPct(a));
  else if (sort === "price") rows.sort((a, b) => a.salePrice - b.salePrice || discountPct(b) - discountPct(a));
  else if (sort === "verdict")
    rows.sort((a, b) => verdictRank(a) - verdictRank(b) || discountPct(b) - discountPct(a));
  else rows.sort((a, b) => discountPct(b) - discountPct(a) || savings(b) - savings(a));
  return rows;
}

// Group offers of the same product so shoppers can compare stores side by
// side. The key is the deal's `group` field (the builder's canonical product
// key, since stores name the same product differently); without one it falls
// back to the normalised product name. Offers inside a group are cheapest
// first, and the group takes the shortest of its stores' product names.
export function groupByProduct(deals) {
  const groups = new Map();
  for (const deal of deals) {
    const key =
      deal.group ||
      deal.product.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
    if (!groups.has(key)) groups.set(key, { product: deal.product, offers: [] });
    groups.get(key).offers.push(deal);
  }
  const list = [...groups.values()];
  for (const group of list) {
    group.offers.sort((a, b) => a.salePrice - b.salePrice);
    group.product = group.offers
      .map((o) => o.product)
      .sort((a, b) => a.length - b.length)[0];
  }
  list.sort((a, b) => discountPct(b.offers[0]) - discountPct(a.offers[0]));
  return list;
}

export function boardStats(deals) {
  const stores = uniqueValues(deals, "store").length;
  const biggest = deals.reduce((best, d) => Math.max(best, discountPct(d)), 0);
  const totalSaved = deals.reduce((sum, d) => sum + savings(d), 0);
  return { count: deals.length, stores, biggest, totalSaved: Math.round(totalSaved) };
}
