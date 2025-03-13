'use client';
import React, { useState, useEffect, useCallback } from "react";

const WordGame = () => {
    const allowedLetters = new Set("QWERTYUIOPASDFGHJKLZXCVBNM");
    const keyboardLayout = [
        [..."QWERTYUIOP"],
        [..."ASDFGHJKL"],
        ["ENTER", ..."ZXCVBNM", "⌫"]
    ];

    const [gameState, setGameState] = useState(null);
    const [error, setError] = useState(null);
    const [darkMode, setDarkMode] = useState(false);

    const parseQueryString = () => {
        const queryString = window.location.search;
        const params = new URLSearchParams(queryString);
        return Object.fromEntries(params.entries());
    };

    const startGame = useCallback(async () => {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/word-game/guess-what/start`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ dictName: parseQueryString().dictName })
        });
        const newGameData = await response.json();
        const { id, totalAttempts, wordLength } = newGameData;

        setGameState({
            id,
            totalAttempts,
            wordLength,
            currentAttempt: 0,
            board: Array.from({ length: totalAttempts }, () =>
                Array.from({ length: wordLength }, () => ({ letter: undefined, result: undefined }))
            ),
            wrongKeys: new Set(),
            rightKeys: new Set(),
            finished: false,
            won: false,
            revealedWord: undefined
        });
    }, []);

    useEffect(() => {
        startGame();
    }, [startGame]);

    const handleNewLetter = async (key) => {
        if (!gameState || gameState.finished) return;

        if (key === "ENTER") {
            await submitWord();
        } else if (key === "⌫" || key === "BACKSPACE") {
            deleteLetter();
        } else {
            addLetter(key);
        }
    };

    // const addLetter = (letter) => {
    //     debugger;
    //     if (!allowedLetters.has(letter)) return;
    //     setGameState((prev) => {
    //         const board = [...prev.board];
    //         const row = board[prev.currentAttempt];
    //         const emptyTile = row.find(tile => tile.letter === undefined);
    //         if (emptyTile) emptyTile.letter = letter;
    //         return { ...prev, board };
    //     });
    // };

    const addLetter = (letter) => {
        if (!allowedLetters.has(letter)) return;
        setGameState((prev) => {
            const board = [...prev.board];
            const row = [...board[prev.currentAttempt]]; // Copy the current row to avoid direct mutation
            for (let i = 0; i < row.length; i++) {
                if (row[i].letter === undefined) {
                    row[i] = { ...row[i], letter }; // Update the first empty tile
                    break; // Exit the loop after updating the first empty tile
                }
            }
            board[prev.currentAttempt] = row; // Update the board with the modified row
            return { ...prev, board };
        });
    };

    const deleteLetter = () => {
        setGameState((prev) => {
            const board = [...prev.board];
            const row = board[prev.currentAttempt];
            for (let i = row.length - 1; i >= 0; i--) {
                if (row[i].letter) {
                    row[i].letter = undefined;
                    break;
                }
            }
            return { ...prev, board };
        });
    };

    const submitWord = async () => {
        const { id, board, currentAttempt } = gameState;
        const row = board[currentAttempt];
        const guess = row.map(tile => tile.letter).join("");
        if (guess.length !== gameState.wordLength) return;

        const response = await fetch("/game/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, guess })
        });
        const data = await response.json();

        if (data.error) {
            setError(data.error);
            setTimeout(() => setError(null), 1000);
            return;
        }

        setGameState((prev) => {
            const newBoard = [...prev.board];
            row.forEach((tile, i) => {
                tile.result = data.result[i] === "2" ? "correct" : data.result[i] === "1" ? "present" : "wrong";
                if (tile.result === "wrong") prev.wrongKeys.add(tile.letter);
                else prev.rightKeys.add(tile.letter);
            });
            return {
                ...prev,
                board: newBoard,
                finished: data.finished || prev.finished,
                won: data.won || prev.won,
                revealedWord: data.finished ? data.word : prev.revealedWord,
                currentAttempt: prev.currentAttempt + 1
            };
        });
    };

    

   

    return (
        <div className={`min-h-screen flex flex-col items-center justify-center ${darkMode ? "bg-gray-900 text-white" : "bg-white text-black"}`}>
            
            <div className="w-full max-w-md p-4">
                {gameState && gameState.board.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex justify-center mb-2">
                        {row.map((tile, i) => (
                            <div key={i} className={`w-10 h-10 flex items-center justify-center border m-1 uppercase ${tile.result === "correct" ? "bg-green-500" : tile.result === "present" ? "bg-yellow-500" : "bg-gray-300"}`}>{tile.letter}</div>
                        ))}
                    </div>
                ))}
                <div className="grid grid-cols-10 gap-1 mt-4">
                    {keyboardLayout.flat().map((key, i) => (
                        <button key={i} className="p-2 bg-gray-400 rounded" onClick={() => handleNewLetter(key)}>
                            {key}
                        </button>
                    ))}
                </div>
                {error && <p className="text-red-500 mt-2">{error}</p>}
            </div>
        </div>
    );
};

export default WordGame;
