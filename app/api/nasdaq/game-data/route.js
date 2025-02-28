import { fetchStockData } from "@/app/utils/fmp";

export async function GET(req) {
     
     try {
        const symbol = new URL(req.url).searchParams.get("symbol");
        if (!symbol) {
          return Response.json(
            { error: "Stock symbol is required" },
            { status: 400 }
          );
        }
       const stockData = await fetchStockData(symbol || "AAPL"); // Default to Apple if no symbol
       return Response.json(stockData);
       res.json(result);
     } catch (error) {
      return Response.json({ error: "Failed to fetch stock data" }, { status: 500 });
     }
}