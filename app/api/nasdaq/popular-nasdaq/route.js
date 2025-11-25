import { getShuffledPopularSymbols } from "@/utils/data/popularNasdaq";

export async function GET() {
  try {
    const symbols = getShuffledPopularSymbols();
    return Response.json(symbols);
  } catch (error) {
    console.error("Error fetching NASDAQ symbols:", error);
    return Response.json({ error: "Failed to fetch NASDAQ symbols" }, { status: 500 });
  }
}