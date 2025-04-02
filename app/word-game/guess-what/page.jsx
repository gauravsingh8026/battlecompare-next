'use server';
import WordGame from "@/app/ui/WordGame"

export default async function Game({ searchParams }) {
    const queries = await searchParams;
    const dictName = queries.dictName;

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/word-game/guess-what/start`, {
        method: "POST", 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dictName })
    });
    const newGameData = await response.json();
    const { id, totalAttempts, wordLength } = newGameData;
    const gameState = {
        id,
        totalAttempts,
        wordLength,
        currentAttempt: 0,
        board: Array.from({ length: totalAttempts }, () =>
            Array.from({ length: wordLength }, () => ({ letter: undefined, result: undefined }))
        ),
        isHintUsedinCurrentAttempt: false,
        wrongKeys: new Set(),
        rightKeys: new Set(),
        finished: false,
        won: false,
        revealedWord: undefined,
        meaning: undefined,
    }
    return <WordGame gameData={gameState}/>;
}
