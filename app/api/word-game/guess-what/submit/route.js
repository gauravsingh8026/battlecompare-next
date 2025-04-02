import { Dictionary } from "@/services/word-game/dictonary";
import { WordGuessGame } from "@/services/word-game/WordGuessGame";
import gameCache from "@/utils/gameStore";
export async function POST(req)
{
  const { id, guess } = await req.json();
  // return Response.json(gameCache);
  // console.log("id", id);
  // console.log("game-cache", gameCache.keys());
  const game = gameCache.get(String(id));
  // console.log("game", game);
  if (game === undefined) {
    return Response.json({
      error: "Game not found",
    },{stauts:404});
  }

  const result = await game.submitGuess(guess)
  if (result.won) {
    // cleanup
    gameCache.delete(id);
  }

  return Response.json(result);
}