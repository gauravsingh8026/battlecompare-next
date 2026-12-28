/** @jest-environment node */
import { decodeFields, encodeFields } from "./firestore-rest";

test("duel documents survive a Firestore REST round trip", () => {
  const room = {
    market: "nasdaq",
    players: ["guest-a"],
    scores: [0, 0],
    answers: [null, null],
    phase: "waiting",
    round: 1,
    deadline: 1_700_000_000_000,
    stocks: [{ symbol: "AAPL", price: 190.5 }],
    expiresAt: new Date("2026-12-27T10:00:00.000Z"),
    id: null,
  };

  const decoded = decodeFields(encodeFields(room));
  expect(decoded).toEqual(room);
  expect(decoded.expiresAt).toBeInstanceOf(Date);
});
