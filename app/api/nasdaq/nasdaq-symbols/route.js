import { getRandomSymbolsOptimized } from "@/utils/data/nasdaqSymbols";
export async function GET() {
   try {
     const symbols = getRandomSymbolsOptimized();
     return Response.json(symbols);
   } catch (error) {
       console.error("Error fetching NASDAQ symbols:", error);
         return Response.json({ error: "Failed to fetch NASDAQ symbols" }, { status: 500 });
   }
  };