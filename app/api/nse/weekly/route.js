import { getWeeklyStockData } from "@/app/services/yahoo.service";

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
    const data = await getWeeklyStockData(NSSYMBOL);
    if (data) {
      return Response.json(data);
    } else {
        return Response.json({ message: "Error fetching stock data" }, { status: 500 });
    }
}