/** @jest-environment node */
import YahooFinance from "yahoo-finance2";
import { getCompanyLogo } from "@/utils/s3.service";
import { getNasdaqStockData, getNseStockData, getWeeklyStockData } from "./yahoo.service";
import { fetchNseProfile } from "./api";

jest.mock("yahoo-finance2", () => jest.fn().mockImplementation(() => ({
  chart: jest.fn(), quoteSummary: jest.fn(),
})));
jest.mock("@/utils/s3.service", () => ({ getCompanyLogo: jest.fn() }));

const yahoo = YahooFinance.mock.results[0].value;
beforeEach(() => {
  jest.spyOn(console, "warn").mockImplementation(() => {});
  getCompanyLogo.mockResolvedValue("logo.png");
});
afterEach(() => jest.restoreAllMocks());

test("normalizes and coalesces requests while preserving flat US quotes", async () => {
  yahoo.quoteSummary.mockResolvedValueOnce({
    price: { regularMarketPrice: 120, longName: "Apple Inc." },
    assetProfile: { industry: "Electronics" },
  });
  const [a, b] = await Promise.all([getNasdaqStockData(" aapl "), getNasdaqStockData("AAPL")]);
  expect(a).toEqual(b);
  expect(a).toMatchObject({ symbol: "AAPL", price: 120, companyName: "Apple Inc.", industry: "Electronics" });
  expect(yahoo.quoteSummary).toHaveBeenCalledTimes(1);
});

test("a rate-limited summary and unavailable logo still produce a playable NSE card and chart", async () => {
  yahoo.quoteSummary.mockRejectedValueOnce(new Error("Too Many Requests"));
  yahoo.chart.mockResolvedValueOnce({
    meta: { regularMarketPrice: 1250, shortName: "Reliance" },
    quotes: [{ close: null }, { close: 1250 }],
  });
  getCompanyLogo.mockRejectedValueOnce(new Error("offline"));
  const result = await getNseStockData("reliance.ns");
  expect(result.price).toMatchObject({ symbol: "RELIANCE.NS", currencySymbol: "₹", regularMarketPrice: 1250 });
  expect(result.assetProfile.image).toContain("RELIANCE.NS.png");
  expect(await getWeeklyStockData("RELIANCE.NS")).toEqual([{ close: 1250 }]);
  expect(yahoo.chart).toHaveBeenCalledTimes(1);
});

test("absent or invalid prices never enter the game as zero", async () => {
  yahoo.quoteSummary.mockResolvedValueOnce({ price: {} });
  yahoo.chart.mockResolvedValueOnce({ meta: { regularMarketPrice: 0 } });
  await expect(getNasdaqStockData("BAD")).rejects.toThrow("No usable price");
});

test("NSE tickers containing & stay in one query parameter", async () => {
  const fetch = jest.spyOn(global, "fetch").mockResolvedValue(Response.json({ price: {} }));
  await fetchNseProfile({ symbol: "M&M" });
  expect(fetch).toHaveBeenCalledWith(expect.stringContaining("symbol=M%26M"));
});
