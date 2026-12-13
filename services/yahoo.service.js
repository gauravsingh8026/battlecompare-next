import YahooFinance from "yahoo-finance2";
import { LRUCache } from "lru-cache";
import { getCompanyLogo } from "@/utils/s3.service";
import {
  transformYahooToNasdaqFormat,
  normalizeSymbol,
} from "@/utils/stock-data-transformer";

const yahoo = new YahooFinance({ suppressNotices: ["yahooSurvey"] });
const cacheOptions = { max: 500, ttl: 15 * 60_000 };

// LRUCache.fetch also shares a single in-flight request across simultaneous games.
const charts = new LRUCache({
  ...cacheOptions,
  fetchMethod: (symbol) => yahoo.chart(symbol, {
    period1: new Date(Date.now() - 7 * 86400_000),
    interval: "1d",
  }),
});

function validPrice(price) {
  return Number.isFinite(price) && price > 0;
}

const profiles = new LRUCache({
  ...cacheOptions,
  async fetchMethod(symbol) {
    let summary;
    try {
      summary = await yahoo.quoteSummary(symbol, { modules: ["assetProfile", "price"] });
    } catch (error) {
      console.warn("Yahoo summary unavailable; trying chart", symbol, error.name);
    }

    const price = validPrice(summary?.price?.regularMarketPrice)
      ? summary.price
      : (await charts.fetch(symbol)).meta;
    if (!validPrice(price?.regularMarketPrice)) {
      throw new Error(`No usable price for ${symbol}`);
    }

    const logoBase = process.env.FMP_IMAGE_PATH || "https://images.financialmodelingprep.com/symbol";
    const logo = `${logoBase}/${encodeURIComponent(symbol)}.png`;
    const image = await getCompanyLogo(symbol, logo).catch(() => logo);
    return {
      price: {
        ...price,
        symbol,
        longName: price.longName || price.shortName || symbol,
        currencySymbol: price.currencySymbol || (symbol.endsWith(".NS") ? "₹" : "$"),
      },
      assetProfile: { ...summary?.assetProfile, image },
    };
  },
});

export async function getNasdaqStockData(symbol) {
  const ticker = normalizeSymbol(symbol);
  return transformYahooToNasdaqFormat(await profiles.fetch(ticker), ticker);
}

export async function getNseStockData(symbol) {
  return profiles.fetch(normalizeSymbol(symbol, "NSE"));
}

export async function getWeeklyStockData(symbol) {
  try {
    const { quotes } = await charts.fetch(normalizeSymbol(symbol));
    return quotes.filter(({ close }) => validPrice(close));
  } catch (error) {
    console.warn("Weekly chart unavailable", symbol, error.name);
    return null;
  }
}
