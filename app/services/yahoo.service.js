import yahooFinance from "yahoo-finance2";

export async function getWeeklyStockData(symbol) {
  try {
    const today = new Date();
    const lastWeek = new Date(today);
    lastWeek.setDate(today.getDate() - 7);

    const result = await yahooFinance.historical(symbol, {
      period1: lastWeek,
      period2: today,
      interval: "1d", // Daily data points
    });

    return result;
  } catch (error) {
    console.error("Error fetching stock data:", error);
    return null;
  }
}
