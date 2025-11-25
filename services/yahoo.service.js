import yahooFinance from "yahoo-finance2";
import { getCompanyLogo } from "@/utils/s3.service";
import {
  getNextTradingDayTimestamp,
  createCache,
  getCachedData,
  setCachedData,
} from "@/utils/cache";
import {
  transformYahooToNasdaqFormat,
  normalizeSymbol,
} from "@/utils/stock-data-transformer";

// Cache instances for different exchanges
const nasdaqCache = createCache();
const nseCache = createCache();

/**
 * Get NASDAQ stock data with flat structure (FMP-like format)
 * Transforms Yahoo Finance nested structure to flat format for compatibility
 * 
 * @param {string} symbol - NASDAQ stock symbol (e.g., "AAPL")
 * @returns {Promise<object>} Stock data in flat format
 */
export async function getNasdaqStockData(symbol) {
  const normalizedSymbol = normalizeSymbol(symbol, 'NASDAQ');

  // Check cache first
  const cachedData = getCachedData(nasdaqCache, normalizedSymbol);
  if (cachedData) {
    console.log("Serving Yahoo Finance NASDAQ data from cache...");
    return cachedData;
  }

  try {
    // Fetch data from Yahoo Finance (NASDAQ symbols don't need suffix)
    const results = await yahooFinance.quoteSummary(normalizedSymbol, {
      modules: ["assetProfile", "price"],
    });

    // Transform Yahoo Finance nested structure to flat FMP-like structure
    const transformedData = transformYahooToNasdaqFormat(results, normalizedSymbol);

    // Get logo URL (similar to FMP implementation)
    const logoUrl = await getCompanyLogo(
      normalizedSymbol,
      transformedData.image || `${process.env.FMP_IMAGE_PATH}/${normalizedSymbol}.png`
    );
    transformedData.image = logoUrl;

    // Cache the data using regularMarketTime for expiry
    const { regularMarketTime } = results.price;
    if (regularMarketTime) {
      const nextExpiryTimestamp = getNextTradingDayTimestamp(regularMarketTime);
      setCachedData(nasdaqCache, normalizedSymbol, transformedData, nextExpiryTimestamp);
      console.log("Fetched fresh Yahoo Finance NASDAQ data and cached it.");
    }

    return transformedData;
  } catch (error) {
    console.error("Error fetching NASDAQ stock data from Yahoo Finance:", error);
    throw error;
  }
}

/**
 * Get NSE stock data with nested structure (Yahoo Finance format)
 * Returns data in original Yahoo Finance format for NSE components
 * 
 * @param {string} symbol - NSE stock symbol (e.g., "RELIANCE" or "RELIANCE.NS")
 * @returns {Promise<object>} Stock data in nested Yahoo Finance format
 */
export async function getNseStockData(symbol) {
  const normalizedSymbol = normalizeSymbol(symbol, 'NSE');

  // Check cache first
  const cachedData = getCachedData(nseCache, normalizedSymbol);
  if (cachedData) {
    console.log("Serving Yahoo Finance NSE data from cache...");
    return cachedData;
  }

  try {
    // Fetch fresh data from YahooFinance2
    const results = await yahooFinance.quoteSummary(normalizedSymbol, {
      modules: ["assetProfile", "price"],
    });

    // Get logo URL
    const logoUrl = await getCompanyLogo(
      normalizedSymbol,
      results.assetProfile?.image || `${process.env.FMP_IMAGE_PATH}/${normalizedSymbol}.png`
    );
    results.assetProfile.image = logoUrl;

    const { regularMarketTime } = results.price;

    if (!regularMarketTime) {
      throw new Error("Invalid market time");
    }

    // Determine next trading day cache expiry
    const nextExpiryTimestamp = getNextTradingDayTimestamp(regularMarketTime);

    // Store in cache
    setCachedData(nseCache, normalizedSymbol, results, nextExpiryTimestamp);

    console.log("Fetched fresh Yahoo Finance NSE data and cached it.");
    return results;
  } catch (error) {
    console.error("Error fetching NSE stock data from Yahoo Finance:", error);
    throw error;
  }
}

/**
 * Get weekly stock data (historical data for the last 7 days)
 * Works for both NASDAQ and NSE symbols
 * 
 * @param {string} symbol - Stock symbol (with .NS suffix for NSE)
 * @returns {Promise<Array|null>} Historical stock data or null on error
 */
export async function getWeeklyStockData(symbol) {
  try {
    const today = new Date();
    const lastWeek = new Date(today);
    lastWeek.setDate(today.getDate() - 7);

    const result = await yahooFinance.historical(symbol, {
      period1: lastWeek,
      period2: today,
      interval: "1d", // Daily data points
    });

    return result;
  } catch (error) {
    console.error("Error fetching weekly stock data:", error);
    return null;
  }
}
