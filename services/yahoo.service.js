import YahooFinance from "yahoo-finance2";
import { ExtendedCookieJar } from "yahoo-finance2/lib/cookieJar";
import { LRUCache } from "lru-cache";
import { getCompanyLogo } from "@/utils/s3.service";
import {
  transformYahooToNasdaqFormat,
  normalizeSymbol,
} from "@/utils/stock-data-transformer";

const yahoo = new YahooFinance({ suppressNotices: ["yahooSurvey"] });
const cacheOptions = { max: 500, ttl: 15 * 60_000 };

function runsOnCloudflareWorkers() {
  return globalThis.navigator?.userAgent === "Cloudflare-Workers";
}

// yahoo-finance2 copies one default cookie jar into every client, and the
// crumb lookup stores its in-flight promise on that jar. On Workers a later
// request cannot await a promise created by an earlier request. A fresh
// client plus a fresh jar keeps the crumb lookup inside the current request.
function yahooClient() {
  if (!runsOnCloudflareWorkers()) return yahoo;
  return new YahooFinance({
    suppressNotices: ["yahooSurvey"],
    cookieJar: new ExtendedCookieJar(),
  });
}

// LRUCache.fetch shares one in-flight promise across callers. On Workers that
// promise belongs to the request that created it, and a later request cannot
// await it. Cache only settled values there, and fetch inside the current request.
async function cachedFetch(cache, key) {
  if (!runsOnCloudflareWorkers()) return cache.fetch(key);
  if (cache.has(key)) return cache.get(key);
  const value = await cache.fetchMethod(key);
  cache.set(key, value);
  return value;
}

// LRUCache.fetch also shares a single in-flight request across simultaneous games.
const charts = new LRUCache({
  ...cacheOptions,
  fetchMethod: (symbol) => yahooClient().chart(symbol, {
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
      summary = await yahooClient().quoteSummary(symbol, { modules: ["assetProfile", "price"] });
    } catch (error) {
      console.warn("Yahoo summary unavailable; trying chart", symbol, error.name, error.message);
    }

    const price = validPrice(summary?.price?.regularMarketPrice)
      ? summary.price
      : (await cachedFetch(charts, symbol)).meta;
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
  return transformYahooToNasdaqFormat(await cachedFetch(profiles, ticker), ticker);
}

export async function getNseStockData(symbol) {
  return cachedFetch(profiles, normalizeSymbol(symbol, "NSE"));
}

export async function getWeeklyStockData(symbol) {
  try {
    const { quotes } = await cachedFetch(charts, normalizeSymbol(symbol));
    return quotes.filter(({ close }) => validPrice(close));
  } catch (error) {
    console.warn("Weekly chart unavailable", symbol, error.name);
    return null;
  }
}
