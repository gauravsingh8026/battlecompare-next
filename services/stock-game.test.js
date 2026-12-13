import { rememberedMode } from "./gameVariants";
import { openingPair } from "./stock-game";

jest.mock("@/utils/data/nasdaqSymbols", () => ({ getRandomSymbolsOptimized: jest.fn() }));
jest.mock("@/utils/data/popularNasdaq", () => ({
  getShuffledPopularSymbols: () => ["ADBE", "AAPL", "TSLA", "PYPL"],
}));
jest.mock("./yahoo.service", () => ({
  getNasdaqStockData: async (symbol) => ({ symbol, price: 100 }),
  getNseStockData: async (symbol) => ({ price: { symbol: symbol + ".NS" } }),
}));

test("new or unrecognised preferences open NASDAQ Easy, valid modes are restored", () => {
  const easy = { gamePath: "nasdaq-price", variant: "easy" };
  expect(rememberedMode()).toEqual(easy);
  expect(rememberedMode("indian-stocks/easy")).toEqual(easy);
  expect(rememberedMode("indian-stocks/indian-brands")).toEqual({
    gamePath: "indian-stocks", variant: "indian-brands",
  });
});

test("the landing round starts with familiar stocks without losing the rest of the deck", async () => {
  const pair = await openingPair("nasdaq-price", "easy");
  expect(pair.initialSymbols).toEqual(["AAPL", "TSLA", "ADBE", "PYPL"]);
  expect(pair.firstCompany.symbol).toBe("AAPL");
  expect(pair.secondCompany.symbol).toBe("TSLA");
});

test("direct matchup links take priority and preserve NSE brand hints", async () => {
  const us = await openingPair("nasdaq-price", "easy", "pypl", "adbe");
  expect(us.initialSymbols.slice(0, 2)).toEqual(["PYPL", "ADBE"]);
  const india = await openingPair("indian-stocks", "indian-brands", "ITC.NS", "RELIANCE");
  expect(india.firstCompany.popularBrand).toContain("Aashirvaad");
  expect(india.secondCompany.price.symbol).toBe("RELIANCE.NS");
});
