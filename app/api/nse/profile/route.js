import { getCompanyLogo } from "@/utils/s3.service";


import yahooFinance from "yahoo-finance2";

const cache = new Map();

// export async function GET(req) { 
//   try {
     
//        const symbol = new URL(req.url).searchParams.get("symbol");
//        if (!symbol) {
//          return Response.json(
//            { error: "Stock symbol is required" },
//            { status: 400 }
//          );
//        }
//       let NSSYMBOL = symbol.toUpperCase().trim();
//       NSSYMBOL = NSSYMBOL.endsWith(".NS") ? NSSYMBOL : `${NSSYMBOL}.NS`;
//       const results = await yahooFinance.quoteSummary(NSSYMBOL, {
//         modules: ["assetProfile", "price"],
//       });
//       const logoUrl = await getCompanyLogo(
//         NSSYMBOL,
//         `${process.env.FMP_IMAGE_PATH}/${NSSYMBOL}.png`
//       );
//       results.assetProfile.image = logoUrl;
//     //   const { regularMarketTime } = results.price;
//       //add 24 hour hours to the regularMarketTime and then subtract current time to get the time difference, then set cache for the difference
//     //   let timeDifference =
//     //     regularMarketTime.getTime() + 24 * 60 * 60 * 1000 - Date.now();
//     //   if (timeDifference < 0) {
//     //     timeDifference += 24 * 60 * 60 * 1000;
//     //   }
//     //   indianStocksCache.set(cacheKey, results, timeDifference / 1000);
//       return Response.json(results);
//     } catch (error) {
//         console.error("Error fetching NSE data:", error.message);
//         return Response.json({ error: "Failed to fetch NSE data" }, { status: 500 });
//     //   res.status(500).json({ error: "Failed to fetch NSE data" });
//     }
// }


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

export async function GET(req) {
  const symbol = new URL(req.url).searchParams.get("symbol");
  if (!symbol) {
    return Response.json(
      { error: "Stock symbol is required" },
      { status: 400 }
    );
  }
  let NSSYMBOL = symbol.toUpperCase().trim();
  NSSYMBOL = NSSYMBOL.endsWith(".NS") ? NSSYMBOL : `${NSSYMBOL}.NS`;

  const cachedData = cache.get(NSSYMBOL);
  if (cachedData) {
    const { data, expiryTimestamp } = cachedData;

    // Check if cache is still valid
    if (Date.now() < expiryTimestamp) {
      console.log("Serving Yahoo Finance data from cache...");
      return Response.json(data);
    }
  }

  // Fetch fresh data from YahooFinance2
  try {
    const results = await yahooFinance.quoteSummary(NSSYMBOL, {
      modules: ["assetProfile", "price"],
    });
    const logoUrl = await getCompanyLogo(
      NSSYMBOL,
      `${process.env.FMP_IMAGE_PATH}/${NSSYMBOL}.png`
    );
    results.assetProfile.image = logoUrl;
      const { regularMarketTime } = results.price;

    if (!regularMarketTime) {
      return Response.json({ error: "Invalid market time" }, { status: 500 });
    }

    // Determine next trading day cache expiry
    const nextExpiryTimestamp = getNextTradingDayTimestamp(
      regularMarketTime
    );

    // Store in cache
    cache.set(NSSYMBOL, { data: results, expiryTimestamp: nextExpiryTimestamp });

    console.log("Fetched fresh Yahoo Finance data and cached it.");
    return Response.json(results);
  } catch (error) {
    return Response.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}
