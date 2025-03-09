import { Dictionary } from "@/services/word-game/dictonary";
import { WordGuessGame } from "@/services/word-game/WordGuessGame";

export async function POST(req)
{
    const gamesById = new Map();
  const { id, guess } = req.body;
  const game = gamesById.get(String(id));
  if (game === undefined) {
    res.callNotFound();
  }

  const result = WordGuessGame.submitGuess(guess);
  if (result.won) {
    // cleanup
    gamesById.delete(id);
  }

  return result;
}