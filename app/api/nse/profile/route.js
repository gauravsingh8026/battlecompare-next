import { getCompanyLogo } from "@/app/utils/s3.service";
import yahooFinance from "yahoo-finance2";

export async function GET(req) { 
  try {
      debugger;
       const symbol = new URL(req.url).searchParams.get("symbol");
       if (!symbol) {
         return Response.json(
           { error: "Stock symbol is required" },
           { status: 400 }
         );
       }
      let NSSYMBOL = symbol.toUpperCase().trim();
      NSSYMBOL = NSSYMBOL.endsWith(".NS") ? NSSYMBOL : `${NSSYMBOL}.NS`;
      const results = await yahooFinance.quoteSummary(NSSYMBOL, {
        modules: ["assetProfile", "price"],
      });
      const logoUrl = await getCompanyLogo(
        NSSYMBOL,
        `${process.env.FMP_IMAGE_PATH}/${NSSYMBOL}.png`
      );
      results.assetProfile.image = logoUrl;
    //   const { regularMarketTime } = results.price;
      //add 24 hour hours to the regularMarketTime and then subtract current time to get the time difference, then set cache for the difference
    //   let timeDifference =
    //     regularMarketTime.getTime() + 24 * 60 * 60 * 1000 - Date.now();
    //   if (timeDifference < 0) {
    //     timeDifference += 24 * 60 * 60 * 1000;
    //   }
    //   indianStocksCache.set(cacheKey, results, timeDifference / 1000);
      return Response.json(results);
    } catch (error) {
        console.error("Error fetching NSE data:", error.message);
        return Response.json({ error: "Failed to fetch NSE data" }, { status: 500 });
    //   res.status(500).json({ error: "Failed to fetch NSE data" });
    }
}