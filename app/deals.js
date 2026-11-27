// DealDrop board data. Six deals, each verified against its store listing on
// 27 Nov 2026 by the research team. Prices and verdicts are the verified
// values; store links arrive with the full research file (see TODO below).
// Schema: id, product, store, category, url, salePrice, usualPrice, currency,
// checkedAt (ISO +07:00), source, sourceNote, signal, signalEvidence, alsoAt.

export const BOARD = {
  name: "DealDrop",
  season: "Black Friday 2026",
  currency: "USD",
  note: "Starter board: six verified deals. The full research file adds the rest.",
};

export const DEALS = [
  {
    id: "airpods-pro-3-amazon",
    product: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    url: "", // TODO: real Amazon product URL from the research file
    salePrice: 149,
    usualPrice: 249,
    currency: "USD",
    checkedAt: "2026-11-27T22:24:00+07:00",
    source: "Amazon product page",
    sourceNote: "Price read from the store listing during the research check.",
    signal: "NEW LOW",
    signalEvidence:
      "40% below the usual $249. Marked NEW LOW: the lowest price seen for this model in our checks.",
    alsoAt: [],
  },
  {
    id: "airpods-max-2-amazon",
    product: "Apple AirPods Max 2",
    store: "Amazon",
    category: "Audio",
    url: "", // TODO: real Amazon product URL from the research file
    salePrice: 419,
    usualPrice: 549,
    currency: "USD",
    checkedAt: "2026-11-27T22:24:00+07:00",
    source: "Amazon product page",
    sourceNote: "Price read from the store listing during the research check.",
    signal: "STRONG",
    signalEvidence:
      "24% below the usual $549 — a $130 cut on a flagship headphone.",
    alsoAt: [],
  },
  {
    id: "apple-watch-se-3-amazon",
    product: "Apple Watch SE 3",
    store: "Amazon",
    category: "Wearables",
    url: "", // TODO: real Amazon product URL from the research file
    salePrice: 179,
    usualPrice: 249,
    currency: "USD",
    checkedAt: "2026-11-27T22:24:00+07:00",
    source: "Amazon product page",
    sourceNote: "Price read from the store listing during the research check.",
    signal: "NEW LOW",
    signalEvidence:
      "28% below the usual $249. Marked NEW LOW: the lowest price seen for this model in our checks.",
    alsoAt: [],
  },
  {
    id: "hisense-65-h5r1-walmart",
    product: "Hisense 65-inch H5R1 Roku TV",
    store: "Walmart",
    category: "TVs",
    url: "", // TODO: real Walmart product URL from the research file
    salePrice: 228,
    usualPrice: 398,
    currency: "USD",
    checkedAt: "2026-11-27T22:24:00+07:00",
    source: "Walmart product page",
    sourceNote: "Price read from the store listing during the research check.",
    signal: "STRONG",
    signalEvidence:
      "43% below the usual $398 — a $170 cut on a 65-inch TV.",
    alsoAt: [],
  },
  {
    id: "tcl-65-4k-fire-bestbuy",
    product: "TCL 65-inch 4K Fire TV",
    store: "Best Buy",
    category: "TVs",
    url: "", // TODO: real Best Buy product URL from the research file
    salePrice: 229.99,
    usualPrice: 469.99,
    currency: "USD",
    checkedAt: "2026-11-27T22:24:00+07:00",
    source: "Best Buy product page",
    sourceNote: "Price read from the store listing during the research check.",
    signal: "STRONG",
    signalEvidence:
      "51% below the usual $469.99 — a $240 cut on a 65-inch 4K TV.",
    alsoAt: [],
  },
  {
    id: "beats-studio-pro-walmart",
    product: "Beats Studio Pro",
    store: "Walmart",
    category: "Audio",
    url: "", // TODO: real Walmart product URL from the research file
    salePrice: 99,
    usualPrice: 299,
    currency: "USD",
    checkedAt: "2026-11-27T22:24:00+07:00",
    source: "Walmart product page",
    sourceNote: "Price read from the store listing during the research check.",
    signal: "NEW LOW",
    signalEvidence:
      "67% below the usual $299. Marked NEW LOW: the lowest price seen for this model in our checks.",
    alsoAt: [],
  },
];
