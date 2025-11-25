import { getNseStockData } from "@/services/yahoo.service";

export async function GET(req) {
  try {
    const symbol = new URL(req.url).searchParams.get("symbol");
    if (!symbol) {
      return Response.json(
        { error: "Stock symbol is required" },
        { status: 400 }
      );
    }

    const stockData = await getNseStockData(symbol);
    return Response.json(stockData);
  } catch (error) {
    console.error("Error in NSE profile route:", error);
    return Response.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}
