import { Dictionary } from "@/services/word-game/dictonary";
import { WordGuessGame } from "@/services/word-game/WordGuessGame";
const gameOptions = {
  totalAttempts: Number(process.env.TOTAL_ATTEMPTS) || 7,
};
export async function POST(req)
{
  const { dictName } = req.body;
  const dictionaries = await Dictionary.getAllAvailableDictionaries();
  const defaultDictionary = dictionaries.get("en-us-5");
    const dictionary = dictionaries.get(dictName) || defaultDictionary;
    const game = new WordGuessGame(dictionary, gameOptions);
    const id = Math.random()
      .toString(36)
      .replace(/[^a-z]+/g, "")
      .substr(0, 10);
    // gamesById.set(id, game);
    return Response.json({
      id,
      ...game.start(),
    });
}