import { randomUUID } from "node:crypto";
import { canJoin, playerView, start, updateRoom, waitingRoom } from "./game";
import { transaction } from "./store";

export async function join(market, buildDeck) {
  const player = randomUUID();
  const queue = `queue-${market}`;

  function match(stocks) {
    return transaction(async (tx) => {
      const slot = await tx.get(queue);
      const room = slot?.id && await tx.get(slot.id);
      const now = Date.now();
      if (canJoin(room, now)) {
        start(room, player, now);
        tx.set(slot.id, room);
        tx.set(queue, { id: null });
        return { id: slot.id, player, state: playerView(room, 1, now) };
      }
      if (!stocks) return null;
      const id = randomUUID();
      const waiting = waitingRoom(market, player, stocks, now);
      waiting.expiresAt = new Date(now + 10 * 60_000);
      tx.set(id, waiting);
      tx.set(queue, { id });
      return { id, player, state: playerView(waiting, 0, now) };
    });
  }

  // Never call Yahoo inside a transaction: Firestore may run it more than once.
  // Check again after fetching in case another guest queued in the meantime.
  return await match(null) || match(await buildDeck(market));
}

export function play({ id, player, ...action }) {
  return transaction(async (tx) => {
    const room = await tx.get(id);
    const now = Date.now();
    if (!room || room.expiresAt <= now) return null;
    const index = room.players.indexOf(player);
    if (index < 0) return null;
    const before = JSON.stringify(room);
    updateRoom(room, index, action, now);
    if (JSON.stringify(room) !== before) tx.set(id, room);
    return { state: playerView(room, index, now) };
  });
}
