import { act, fireEvent, render, screen } from "@testing-library/react";
import DuelPage from "./page";

jest.mock("lucide-react", () => ({
  ArrowDown: () => null, ArrowUp: () => null, LoaderCircle: () => null, Users: () => null,
}));

const waiting = { market: "nse", phase: "waiting", remaining: 90_000 };
const playing = {
  ...waiting, phase: "playing", round: 1, rounds: 5, remaining: 15_000,
  known: { name: "Alpha", symbol: "A", price: 100 },
  unknown: { name: "Beta", symbol: "B" },
  you: 0, them: 0,
};
const ticket = { id: "room", player: "guest" };
const response = (body) => ({ ok: true, json: async () => body });

test("a guest can join, poll, guess, refresh, and see the result", async () => {
  jest.useFakeTimers();
  const originalFetch = global.fetch;
  const originalTimeout = AbortSignal.timeout;
  AbortSignal.timeout = () => new AbortController().signal;
  global.fetch = jest.fn()
    .mockResolvedValueOnce(response({ ...ticket, state: waiting }))
    .mockResolvedValueOnce(response({ state: playing }))
    .mockResolvedValueOnce(response({ state: { ...playing, choice: "higher" } }))
    .mockResolvedValueOnce(response({ state: { ...playing, phase: "finished", result: "You win", you: 1 } }));
  try {
    const page = render(<DuelPage />);
    await act(async () => fireEvent.click(screen.getByText(/NSE ·/)));
    expect(screen.getByText(/Finding an opponent/)).toBeInTheDocument();
    await act(async () => jest.advanceTimersByTime(1500));
    expect(screen.getByText("?")).toBeInTheDocument();
    await act(async () => fireEvent.click(screen.getByRole("button", { name: /higher/i })));
    expect(JSON.parse(global.fetch.mock.calls[2][1].body)).toEqual({
      ...ticket, type: "answer", round: 1, choice: "higher",
    });
    expect(screen.getByText(/Locked in/)).toBeInTheDocument();
    page.unmount();
    await act(async () => { render(<DuelPage />); });
    expect(screen.getByText("You win")).toBeInTheDocument();
    expect(sessionStorage.getItem("battlecompare:duel")).toBeNull();
  } finally {
    global.fetch = originalFetch;
    AbortSignal.timeout = originalTimeout;
    jest.useRealTimers();
  }
});
