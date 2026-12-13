import { getShuffledPopularSymbols } from "@/utils/data/popularNasdaq";
import { getshuffledNifty50 } from "@/utils/utility";
import { getNasdaqStockData, getNseStockData } from "../yahoo.service";
import { ROUNDS } from "./game";

async function getCard(market, symbol) {
  if (market === "nse") {
    const { price, assetProfile } = await getNseStockData(symbol);
    return { symbol, name: price.longName, price: price.regularMarketPrice, image: assetProfile.image };
  }
  const { companyName, price, image } = await getNasdaqStockData(symbol);
  return { symbol, name: companyName, price, image };
}

export async function buildDeck(market) {
  const symbols = market === "nse"
    ? getshuffledNifty50().map(({ symbol }) => symbol)
    : getShuffledPopularSymbols();
  const cards = [];
  // Each revealed card becomes the reference for the next round.
  for (let i = 0; i < Math.min(12, symbols.length) && cards.length <= ROUNDS;) {
    const batch = symbols.slice(i, i + Math.min(3, ROUNDS + 1 - cards.length));
    i += batch.length;
    const results = await Promise.allSettled(batch.map((symbol) => getCard(market, symbol)));
    for (const result of results) {
      if (result.status !== "fulfilled") continue;
      const card = result.value;
      card.price = Number(card.price.toFixed(2));
      if (card.price > 0 && card.price !== cards.at(-1)?.price) cards.push(card);
    }
  }
  if (cards.length !== ROUNDS + 1) throw new Error("Not enough available quotes");
  return cards;
}
