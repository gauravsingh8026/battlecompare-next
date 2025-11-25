import yahooFinance from "yahoo-finance2";
import { getCompanyLogo } from "./s3.service";

const cache = new Map();

function getNextTradingDayTimestamp(marketTime) {
  const date = new Date(marketTime);
  const dayOfWeek = date.getUTCDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday

  // Move to next day
  date.setUTCDate(date.getUTCDate() + 1);

  // If it's Saturday, move to Monday (skip Sunday)
  if (dayOfWeek === 5) date.setUTCDate(date.getUTCDate() + 2);
  // If it's Sunday, move to Monday
  else if (dayOfWeek === 6) date.setUTCDate(date.getUTCDate() + 1);

  return date.getTime(); // Return the next valid trading timestamp
}

export const fetchStockData = async (symbol) => {
  const normalizedSymbol = symbol.toUpperCase().trim();

  // Check cache first
  const cachedData = cache.get(normalizedSymbol);
  if (cachedData) {
    const { data, expiryTimestamp } = cachedData;

    // Check if cache is still valid
    if (Date.now() < expiryTimestamp) {
      console.log("Serving Yahoo Finance NASDAQ data from cache...");
      return data;
    }
  }

  try {
    // Fetch data from Yahoo Finance (NASDAQ symbols don't need suffix)
    const results = await yahooFinance.quoteSummary(normalizedSymbol, {
      modules: ["assetProfile", "price"],
    });

    // Transform Yahoo Finance nested structure to flat FMP-like structure
    const transformedData = {
      symbol: results.price.symbol || normalizedSymbol,
      companyName: results.price.longName || results.price.shortName || normalizedSymbol,
      price: results.price.regularMarketPrice || 0,
      mktCap: results.price.marketCap || 0,
      industry: results.assetProfile?.industry || "N/A",
      sector: results.assetProfile?.sector || "N/A",
      website: results.assetProfile?.website || "",
      image: results.assetProfile?.image || "",
    };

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
      cache.set(normalizedSymbol, {
        data: transformedData,
        expiryTimestamp: nextExpiryTimestamp,
      });
      console.log("Fetched fresh Yahoo Finance NASDAQ data and cached it.");
    }

    return transformedData;
  } catch (error) {
    console.error("Error fetching NASDAQ stock data from Yahoo Finance:", error);
    throw error;
  }
};

