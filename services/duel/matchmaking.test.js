/** @jest-environment node */
import { join, play } from "./matchmaking";

const deck = async () => [100, 120, 80, 50, 60, 70].map((price, i) => ({
  symbol: `Stock${i}`, price,
}));
const poll = (guest) => play({ ...guest, type: "poll" });
const answer = (guest, choice, round = 1) => play({ ...guest, type: "answer", round, choice });
const pair = () => Promise.all([join("nse", deck), join("nse", deck)]);

beforeEach(() => {
  jest.useFakeTimers();
  delete globalThis.battleCompareDuels;
});
afterEach(() => jest.useRealTimers());

test("concurrent strangers pair once per market and see only the current question", async () => {
  const [a, b, c, d] = await Promise.all(Array.from({ length: 4 }, () => join("nse", deck)));
  expect(a.id).toBe(b.id);
  expect(c.id).toBe(d.id);
  expect(a.id).not.toBe(c.id);
  expect(a.player).not.toBe(b.player);
  const { state } = await poll(a);
  expect(state.known).toEqual(b.state.known);
  expect(state.unknown).toEqual({ symbol: "Stock1" });
  expect(JSON.stringify(state)).not.toContain("Stock2");
  expect(await poll({ ...a, player: d.player })).toBeNull();
  expect((await join("nasdaq", deck)).state.phase).toBe("waiting");
});

test("guesses are locked and scores are computed only after both answers", async () => {
  const [a, b] = await pair();
  await answer(a, "higher");
  expect((await answer(a, "lower")).state.choice).toBe("higher");
  const opponent = (await poll(b)).state;
  expect(opponent).toMatchObject({ opponentReady: true, you: 0, them: 0 });
  expect(opponent.opponentChoice).toBeUndefined();
  expect((await answer(b, "lower")).state).toMatchObject({ phase: "reveal", you: 0, them: 1 });
  jest.advanceTimersByTime(3000);
  expect((await answer(a, "higher", 1)).state).toMatchObject({ round: 2, choice: null, you: 1 });
  jest.advanceTimersByTime(90_000);
  expect((await poll(a)).state.result).toBe("You win");
  expect((await poll(b)).state.result).toBe("You lose");
});

test("missing and late guesses score nothing, including when both go offline", async () => {
  const [a, b] = await pair();
  jest.advanceTimersByTime(15_000);
  expect((await answer(a, "higher")).state).toMatchObject({ phase: "reveal", choice: null, you: 0 });
  jest.advanceTimersByTime(75_000);
  expect((await poll(b)).state.result).toBe("Draw");
});

test("stale and cancelled searches are not paired, leaving a live match forfeits", async () => {
  const stale = await join("nse", deck);
  jest.advanceTimersByTime(16_000);
  const cancelled = await join("nse", deck);
  expect(cancelled.state.phase).toBe("waiting");
  expect((await poll(stale)).state.phase).toBe("expired");
  await play({ ...cancelled, type: "leave" });
  const [a, b] = await pair();
  await play({ ...a, type: "leave" });
  expect((await poll(b)).state).toMatchObject({ result: "You win", forfeit: true });
});
