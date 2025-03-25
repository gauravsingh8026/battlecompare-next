import { Dictionary } from "@/services/word-game/dictonary";
import { WordGuessGame } from "@/services/word-game/WordGuessGame";
import gameCache from "@/utils/gameStore";
export async function POST(req)
{
    const { id, guess, rightKeys } = await req.json();
    
  // return Response.json(gameCache);
  console.log("id", id);
  console.log("game-cache", gameCache.keys());
  const game = gameCache.get(String(id));
  
  if (game === undefined) {
    return Response.json({
      error: "Game not found",
    },{stauts:404});
  }

  const result = game.getHint(guess, rightKeys);
  if (result.error) {
    // cleanup
    return Response.json({
      error: result.error,
    },{status:400});
  }

  return Response.json(result);
}