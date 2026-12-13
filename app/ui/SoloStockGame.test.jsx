import { act, fireEvent, render, screen } from "@testing-library/react";
import { fetchStockData, fetchNseProfile } from "@/services/api";
import { initialRun, scoreGuess } from "@/services/solo-score";
import SoloStockGame from "./SoloStockGame";

jest.mock("lucide-react", () => ({
  Flame: () => null, Trophy: () => null, Zap: () => null, CircleHelp: () => null,
  CheckCircle2: () => null, ArrowUp: () => null, ArrowDown: () => null, Users: () => null,
  Info: () => null, X: () => null, ExternalLink: () => null,
}));
jest.mock("react-countup", () => ({ end }) => end);
jest.mock("@/app/ui/StockTrendChart", () => () => null);
jest.mock("@/hooks/useResponsive", () => ({ useResponsive: () => ({ isMobile: true }) }));
jest.mock("@/context/HighscoreContex", () => ({
  useHighscore: () => ({ highscores: { nasdaqStocks: {}, indianStocks: {} } }),
}));
jest.mock("@/services/api", () => ({ fetchStockData: jest.fn(), fetchNseProfile: jest.fn() }));

const nasdaq = (symbol) => ({ symbol, companyName: symbol, price: symbol === "A" ? 10 : 20 });
const nse = ({ symbol }) => ({
  price: { longName: symbol, symbol: `${symbol}.NS`, regularMarketPrice: symbol === "A" ? 10 : 20 },
  assetProfile: {},
});

beforeEach(() => {
  jest.useFakeTimers();
  fetchStockData.mockImplementation(async (symbol) => nasdaq(symbol));
  fetchNseProfile.mockImplementation(async (entry) => nse(entry));
});

afterEach(() => {
  jest.clearAllMocks();
  jest.useRealTimers();
});

function start(indian) {
  // A two-card deck forces a reshuffle after every guess.
  const symbols = indian ? [{ symbol: "A" }, { symbol: "B" }] : ["A", "B"];
  const get = indian ? nse : nasdaq;
  const stopGame = jest.fn();
  render(<SoloStockGame indian={indian} stopGame={stopGame} stockSymbols={symbols}
    variant={indian ? "nifty50" : "easy"} firstCompany={get(symbols[0])} secondCompany={get(symbols[1])} />);
  return stopGame;
}

async function guess(name) {
  fireEvent.click(screen.getByRole("button", { name }));
  expect(screen.queryByRole("button", { name })).toBeNull();
  await act(async () => jest.advanceTimersByTimeAsync(2000));
}

test.each([false, true])("a streak breaks without ending the run, then points reach zero (indian=%s)", async (indian) => {
  const stop = start(indian);
  for (const choice of ["Higher", "Lower", "Higher", "Lower"]) await guess(choice);
  fireEvent.click(screen.getByRole("button", { name: "Higher" }));
  expect(screen.getByText("5 in a row!")).toBeInTheDocument();
  await act(async () => jest.advanceTimersByTimeAsync(2000));
  fireEvent.click(screen.getByRole("button", { name: "Higher" }));
  expect(screen.getByText(/Streak ended at 5/)).toBeInTheDocument();
  expect(screen.getByText(/150 left/)).toBeInTheDocument();
  await act(async () => jest.advanceTimersByTimeAsync(2000));
  await guess("Lower");
  await guess("Higher");
  expect(screen.getByText(/Last chance/)).toBeInTheDocument();
  expect(stop).not.toHaveBeenCalled();
  await guess("Lower");
  expect(stop).toHaveBeenCalledTimes(1);
  expect(stop).toHaveBeenCalledWith(5, 5);
  expect(indian ? fetchNseProfile : fetchStockData).toHaveBeenCalledTimes(8);
});

test("a first miss is survivable, personal best awards 50 once, points never go negative", () => {
  const first = scoreGuess(initialRun, false, 1);
  expect(first.points).toBe(100);
  const one = scoreGuess(first, true, 1);
  const record = scoreGuess(one, true, 1);
  expect(record.points).toBe(160);
  expect(scoreGuess(record, true, 1).points).toBe(170);
  const final = scoreGuess({ ...record, points: 10 }, false, 1);
  expect(final).toMatchObject({ points: 0, correct: 2, streak: 0, bestStreak: 2 });
  expect(scoreGuess(final, true, 1)).toBe(final);
});

test("arrow keys play a round but cannot answer behind a modal or during reveal", async () => {
  start(false);
  expect(screen.getByRole("heading", { name: /Higher or lower/i })).toBeInTheDocument();
  const panel = document.querySelector("dialog");
  panel.setAttribute("open", "");
  fireEvent.keyDown(window, { key: "ArrowDown" });
  expect(screen.getByRole("button", { name: "Higher" })).toBeInTheDocument();
  panel.removeAttribute("open");
  fireEvent.keyDown(window, { key: "ArrowUp" });
  fireEvent.keyDown(window, { key: "ArrowDown" });
  expect(screen.getByText(/160 left/)).toBeInTheDocument();
  await act(async () => jest.advanceTimersByTimeAsync(2000));
  expect(screen.getByRole("button", { name: "Lower" })).toBeInTheDocument();
});
