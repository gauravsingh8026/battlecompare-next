import { getRandomSymbolsOptimized } from "@/utils/data/nasdaqSymbols";
import { getShuffledPopularSymbols } from "@/utils/data/popularNasdaq";
import { getshuffledBrands, getshuffledNifty50 } from "@/utils/utility";
import { getNasdaqStockData, getNseStockData } from "./yahoo.service";

export function gameSymbols(gamePath, variant) {
  if (gamePath === "indian-stocks") {
    return variant === "indian-brands" ? getshuffledBrands() : getshuffledNifty50();
  }
  return variant === "easy" ? getShuffledPopularSymbols() : getRandomSymbolsOptimized();
}

function ticker(entry) {
  return typeof entry === "string" ? entry : entry.symbol;
}

export async function openingPair(gamePath, variant, stock1, stock2) {
  const indian = gamePath === "indian-stocks";
  const pool = gameSymbols(gamePath, variant);
  // Lead easy rounds with familiar names, but always honour a shared matchup.
  const familiar = ["AAPL", "MSFT", "AMZN", "GOOGL", "META", "NVDA", "NFLX", "TSLA"];
  const opening = !stock1 && variant === "easy"
    ? pool.filter((symbol) => familiar.includes(symbol)).slice(0, 2)
    : [stock1, stock2].filter(Boolean);
  const requested = opening.map((s) =>
    indian ? s.toUpperCase().replace(/\.NS$/, "") : s.toUpperCase()
  );
  const symbols = [...new Set(requested)].map((symbol) =>
    indian ? pool.find((entry) => entry.symbol === symbol) || { symbol } : symbol
  );
  symbols.push(...pool.filter((entry) => !requested.includes(ticker(entry))));

  // Older symbol lists contain delisted companies. Only start with two real quotes.
  const available = [];
  let index = 0;
  while (available.length < 2 && index < Math.min(6, symbols.length)) {
    const batch = symbols.slice(index, index + 2 - available.length);
    index += batch.length;
    const results = await Promise.allSettled(batch.map(async (entry) => {
      const company = indian
        ? { ...await getNseStockData(entry.symbol), popularBrand: entry.popularBrands }
        : await getNasdaqStockData(entry);
      return { entry, company };
    }));
    for (const result of results) {
      if (result.status === "fulfilled") available.push(result.value);
      else console.warn("Skipping unavailable quote:", result.reason?.name, result.reason?.message?.split("?")[0].slice(0, 120));
    }
  }
  if (available.length < 2) return null;
  return {
    initialSymbols: [...available.map(({ entry }) => entry), ...symbols.slice(index)],
    firstCompany: available[0].company,
    secondCompany: available[1].company,
  };
}
