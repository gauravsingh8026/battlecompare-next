import { Dictionary } from "@/services/word-game/dictonary";
import { WordGuessGame } from "@/services/word-game/WordGuessGame";
import gameCache from "@/utils/gameStore";
const gameOptions = {
  totalAttempts: Number(process.env.TOTAL_ATTEMPTS) || 7,
};

export async function POST(req)
{
  const { dictName } = await req.json();
  const dictionaries = await Dictionary.getAllAvailableDictionaries();
  const defaultDictionary = dictionaries.get("en-us-5");
    const dictionary = dictionaries.get(dictName) || defaultDictionary;
    const game = new WordGuessGame(dictionary, gameOptions);
    const id = Date.now().toString();;
    gameCache.set(id, game);
    return Response.json({
      id,
      ...game.start(),
    });
}