/**
 * Cache utilities for stock data
 * Provides shared caching functionality and timestamp calculations
 */

/**
 * Calculate the next trading day timestamp from a given market time
 * Skips weekends (Saturday -> Monday, Sunday -> Monday)
 * 
 * @param {Date|number|string} marketTime - The market time to calculate from
 * @returns {number} Timestamp of the next trading day
 */
export function getNextTradingDayTimestamp(marketTime) {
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

/**
 * Create a new cache instance
 * Returns a Map-based cache with helper methods
 * 
 * @returns {Map} A new cache instance
 */
export function createCache() {
  return new Map();
}

/**
 * Get cached data if it exists and is still valid
 * 
 * @param {Map} cache - The cache instance
 * @param {string} key - The cache key
 * @returns {object|null} Cached data if valid, null otherwise
 */
export function getCachedData(cache, key) {
  const cachedData = cache.get(key);
  if (!cachedData) return null;

  const { data, expiryTimestamp } = cachedData;

  // Check if cache is still valid
  if (Date.now() < expiryTimestamp) {
    return data;
  }

  // Cache expired, remove it
  cache.delete(key);
  return null;
}

/**
 * Set data in cache with expiry timestamp
 * 
 * @param {Map} cache - The cache instance
 * @param {string} key - The cache key
 * @param {*} data - The data to cache
 * @param {number} expiryTimestamp - Timestamp when cache expires
 */
export function setCachedData(cache, key, data, expiryTimestamp) {
  cache.set(key, {
    data,
    expiryTimestamp,
  });
}

