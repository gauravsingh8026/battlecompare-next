/**
 * Stock data transformation utilities
 * Provides functions to transform and normalize stock data between different formats
 */

/**
 * Transform Yahoo Finance nested structure to flat NASDAQ format (FMP-like)
 * Converts from: { price: {...}, assetProfile: {...} }
 * To: { symbol, companyName, price, mktCap, industry, sector, website, image }
 * 
 * @param {object} yahooData - Yahoo Finance quoteSummary result
 * @param {string} symbol - The stock symbol (fallback if not in data)
 * @returns {object} Transformed flat structure
 */
export function transformYahooToNasdaqFormat(yahooData, symbol) {
  return {
    symbol: yahooData.price?.symbol || symbol,
    companyName: yahooData.price?.longName || yahooData.price?.shortName || symbol,
    price: yahooData.price?.regularMarketPrice || 0,
    mktCap: yahooData.price?.marketCap || 0,
    industry: yahooData.assetProfile?.industry || "N/A",
    sector: yahooData.assetProfile?.sector || "N/A",
    website: yahooData.assetProfile?.website || "",
    image: yahooData.assetProfile?.image || "",
  };
}

/**
 * Normalize stock symbol based on exchange
 * - NSE symbols get ".NS" suffix
 * - NASDAQ symbols are used as-is (uppercase, trimmed)
 * 
 * @param {string} symbol - The stock symbol to normalize
 * @param {string} exchange - The exchange type ('NSE' or 'NASDAQ')
 * @returns {string} Normalized symbol
 */
export function normalizeSymbol(symbol, exchange = 'NASDAQ') {
  const normalized = symbol.toUpperCase().trim();
  
  if (exchange === 'NSE') {
    return normalized.endsWith('.NS') ? normalized : `${normalized}.NS`;
  }
  
  // NASDAQ or other exchanges - use as-is
  return normalized;
}

