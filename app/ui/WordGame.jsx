'use client';
import React, { useState, useEffect, useCallback } from "react";
import Keyboard from "./keyboard";

const WordGame = () => {
    const allowedLetters = new Set("QWERTYUIOPASDFGHJKLZXCVBNM");
    const keyboardLayout = [
        [..."QWERTYUIOP"],
        [..."ASDFGHJKL"],
        ["H1", ..."ZXCVBNM", "⌫"],
        ["H2",'H3','ENTER']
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
        const response = await fetch(`/api/word-game/guess-what/start`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ dictName: parseQueryString().dictName })
        });
        const newGameData = await response.json();
        const { id, totalAttempts, wordLength } = newGameData;
        console.log(newGameData);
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

    useEffect(() => {
        const handleKeyDown = (event) => {
            const key = event.key.toUpperCase();
            if (allowedLetters.has(key) || key === "ENTER" || key === "BACKSPACE") {
                handleNewLetter(key);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [gameState]);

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
        debugger;
        const prev = { ...gameState };
        const board = [...prev.board];
        const row = [...board[prev.currentAttempt]];
        for (let i = row.length - 1; i >= 0; i--) {
            if (row[i].letter) {
                row[i].letter = undefined;
                break;
            }
        }
        board[prev.currentAttempt] = row;
        setGameState({ ...prev, board });
        // setGameState((prev) => {
        //     const board = [...prev.board];
        //     const row = [...board[prev.currentAttempt]];
        //     for (let i = row.length - 1; i >= 0; i--) {
        //         if (row[i].letter) {
        //             row[i].letter = undefined;
        //             break;
        //         }
        //     }
        //     board[prev.currentAttempt] = row;
        //     return { ...prev, board };
        // });
    };

    const submitWord = async () => {
        const { id, board, currentAttempt } = gameState;
        const row = board[currentAttempt];
        const guess = row.map(tile => tile.letter).join("");
        if (guess.length !== gameState.wordLength) return;

        const response = await fetch(`/api/word-game/guess-what/submit`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, guess })
        });
        const data = await response.json();
        // debugger;
        if (data.error) {
            setError(data.error);
            setTimeout(() => setError(null), 5000);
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
        <div className={`h-full flex flex-col items-center justify-start sm:justify-between py-4 px-2 sm:px-4`}>
            <div className="sm:flex-1 overflow-auto w-full max-w-xs" id="game-section">
                {gameState && gameState.board.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex justify-center mb-2">
                        {row.map((tile, i) => (
                            <div key={i} className={`w-10 h-10 flex items-center justify-center border m-1 uppercase text-onPrimary ${tile.result === "correct" ? "bg-green-500" : tile.result === "present" ? "bg-yellow-500" : "bg-primary"}`}>{tile.letter}</div>
                        ))}
                    </div>
                ))}
            </div>
            {error && <p className="text-red-500 my-2">{error}</p>}
            <div className="grid grid-cols-10 gap-1 mt-4 w-full max-w-3xl" id="keyboard">
                {keyboardLayout.flat().map((key, i) => {
                    const { wrongKeys, rightKeys } = gameState || {};
                    let className = "text-center py-2 px-2 bg-secondary text-onSecondary rounded";
                    if (wrongKeys && wrongKeys.has(key)) className = "py-2 px-4 bg-gray-600 rounded";
                    else if (rightKeys && rightKeys.has(key)) className = "py-2 px-4 bg-green-500 rounded";
                    if (key === "ENTER") className += " col-span-3";
                    return (
                        <button key={i} className={className} onClick={() => handleNewLetter(key)}>
                            {key === 'ENTER' ? '⏎' : key}
                        </button>
                    )
                })}
            </div>
            <Keyboard onKeyClick={handleNewLetter} />
        </div>);
};

export default WordGame;
