import { buildDeck } from "@/services/duel/deck";
import { join, play } from "@/services/duel/matchmaking";

const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const invalid = () => Response.json({ error: "Invalid duel request." }, { status: 400 });
  if (!body || typeof body !== "object") return invalid();
  const { type, market, player, id, round, choice } = body;
  try {
    if (type === "join") {
      if (!["nasdaq", "nse"].includes(market)) return invalid();
      return Response.json(await join(market, buildDeck));
    }
    if (typeof player !== "string" || typeof id !== "string" ||
        !uuid.test(player) || !uuid.test(id) || !["poll", "answer", "leave"].includes(type)) {
      return invalid();
    }
    if (type === "answer" && (!Number.isInteger(round) || !["higher", "lower"].includes(choice))) {
      return invalid();
    }
    const result = await play({ id, player, type, round, choice });
    if (!result) return Response.json({ error: "This duel has expired." }, { status: 404 });
    return Response.json(result);
  } catch (error) {
    console.warn("Duel unavailable", error.name, error.code);
    return Response.json({ error: "Matchmaking is unavailable. Please try again shortly." }, { status: 503 });
  }
}
