'use client';
import React, { useState, useEffect, useCallback } from "react";
import Keyboard from "./keyboard";
import { Badge } from "./badge";
import "@/app/styles/animations.css";
import { Button } from "./button";


const WordGame = ({ gameData }) => {
    const allowedLetters = new Set("QWERTYUIOPASDFGHJKLZXCVBNM");
    const [usedHints, setUsedHints] = useState(0)
    const [message, setMessage] = useState(null)

    const [gameState, setGameState] = useState(gameData);
    const [error, setError] = useState(null);

    const [isSearchingHint, setIsSearchingHint] = useState(false)
    const [hintIndex, setHintIndex] = useState(null)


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
        setMessage(null);
        setError(null);
        setUsedHints(0)
        setGameState({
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
            meaning: undefined
        });
    }, []);

    // useEffect(() => {
    //     startGame();
    // }, [startGame]);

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

    const addLetter = (letter,position) => {
        if (!allowedLetters.has(letter)) return;
        setGameState((prev) => {
            const board = [...prev.board];
            const row = [...board[prev.currentAttempt]]; // Copy the current row to avoid direct mutation
            if (position !== undefined) {
                row[position] = { ...row[position], letter }; // Update the specified tile
            } else {
                for (let i = 0; i < row.length; i++) {
                    if (row[i].letter === undefined) {
                        row[i] = { ...row[i], letter }; // Update the first empty tile
                        break; // Exit the loop after updating the first empty tile
                    }
                }
            }
            board[prev.currentAttempt] = row; // Update the board with the modified row
            return { ...prev, board };
        });
    };

    const deleteLetter = () => {
        // debugger;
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
        console.log(data);
        setMessage(null);
        setGameState((prev) => {
            const newBoard = [...prev.board];
            row.forEach((tile, i) => {
                tile.result = data.result[i] === "2" ? "correct" : data.result[i] === "1" ? "present" : "wrong";
                if (tile.result === "wrong") prev.wrongKeys.add(tile.letter);
                else prev.rightKeys.add(tile.letter);
            });
            if (data.finished) {
                if (data.won)
                    setMessage(`Congratulations! You guessed the word "${data.word}" in ${currentAttempt + 1} attempts.`);
                else
                    setMessage(`Game over! The word was "${data.word}".`);
            }
            return {
                ...prev,
                board: newBoard,
                finished: data.finished || prev.finished,
                won: data.won || prev.won,
                revealedWord: data.finished ? data.word : prev.revealedWord,
                currentAttempt: prev.currentAttempt + 1,
                isHintUsedinCurrentAttempt: false,
                meaning: data.finished ? data.meaning : prev.meaning,
            };
        });

    };


    const handleUseHint = async () => {
        if (usedHints < 3) {
            try {
                const { id, board, currentAttempt, rightKeys, isHintUsedinCurrentAttempt } = gameState;
                if (isHintUsedinCurrentAttempt) {
                    throw new Error("You can use only one hint per attempt");
                }
                setIsSearchingHint(true)
                setMessage("Searching for a hint...")
                
                try {
                    await new Promise((resolve) => setTimeout(async() => {
                        try {
                            const row = board[currentAttempt];
                            const guess = row.map(tile => tile.letter).join("");
                            const correctKeys = Array.from(rightKeys).map(l => l.toUpperCase()).join("");
        
                            const response = await fetch(`/api/word-game/guess-what/get-hint`, {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ id, guess, rightKeys: correctKeys })
                            });
                            const data = await response.json();
        
                            if (data.error) {
                                setIsSearchingHint(false)
                                setError(data.error);
                                setHintIndex(null)
                                setTimeout(() => setMessage(null), 5000);
                                return;
                            }
                            
                            const { position, letter } = data;
                            setHintIndex(position)
                            
                            setTimeout(() => {
                                setUsedHints((prev) => prev + 1)
                                setGameState((prev) => {
                                    return { ...prev, isHintUsedinCurrentAttempt: true }
                                })
                                setMessage(`Hint: Letter ${position + 1} is "${letter}"`)
                                setIsSearchingHint(false)
                                setHintIndex(null)
                                addLetter(letter, position)
                            }, 2000);
                            
                            resolve();
                        } catch (innerError) {
                            throw innerError;
                        }
                    }, 500));
                } catch (timeoutError) {
                    throw timeoutError;
                }
            }
            catch (ex) {
                setError(ex?.message);
                setIsSearchingHint(false);
                setTimeout(() => setError(null), 5000);
            }
        }
    }


    return (
        <div className={`h-full flex flex-col items-center justify-between p-4`}>
            <div className="sm:flex-1 overflow-auto w-full max-w-xs" id="game-section">
                {gameState && gameState.board.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex justify-center mb-2">
                        {row.map((tile, i) => {
                            if (rowIndex === gameState?.currentAttempt) {
                                let animationClass = ""
                                let delayMs = 0
                                if (isSearchingHint) {
                                    // Calculate a delay based on the index to create a wave effect
                                    delayMs = (i + 1) * 150
                                    animationClass = `animate-pulse-delayed transition-all duration-300 delay-[${delayMs}ms]`
                                }

                                // Add a highlight effect if this is the hint index
                                const isHintBox = hintIndex === i
                                const hintClass = isHintBox ? "ring-2 ring-primary ring-offset-2" : ""
                                return (
                                    <div key={i} className={`w-10 h-10 flex items-center justify-center border m-1 uppercase text-onPrimary ${tile.result === "correct" ? "bg-green-500" : tile.result === "present" ? "bg-yellow-500" : "bg-primary"} ${animationClass} ${hintClass}`}
                                        style={{
                                            animationDelay: isSearchingHint ? `${delayMs}ms` : "0ms",
                                        }}
                                    >{tile.letter}</div>
                                )
                            }
                            else {
                                return (
                                    <div key={i} className={`w-10 h-10 flex items-center justify-center border m-1 uppercase text-onPrimary ${tile.result === "correct" ? "bg-green-500" : tile.result === "present" ? "bg-yellow-500" : "bg-primary"}`}>{tile.letter}</div>
                                )
                            }
                        })}
                    </div>
                ))}
            </div>
            {message && (
                <div className="text-center my-2">
                    <Badge variant={message.includes("Congratulations") ? "default" : "outline"}>{message}</Badge>
                </div>
            )}
            {gameState && gameState.meaning && (
                <div className="text-center my-2">
                    <Badge variant="outline">{gameState.meaning}</Badge>
                </div>
            )}
            {error && <p className="text-red-500 my-2">{error}</p>}
            {/* <div className="grid grid-cols-10 gap-1 mt-4 w-full max-w-3xl" id="keyboard">
        {keyboardLayout.flat().map((key, i) => {
            const { wrongKeys, rightKeys } = gameState || {};
            let className = "p-2 bg-secondary text-onSecondary rounded";
            if (wrongKeys && wrongKeys.has(key)) className = "p-2 bg-gray-600 rounded";
            else if (rightKeys && rightKeys.has(key)) className = "p-2 bg-green-500 rounded";
            if (key === "ENTER") className += " col-span-3";
            return (
            <button key={i} className={className} onClick={() => handleNewLetter(key)}>
                {key==='ENTER'? '⏎':key}
            </button>
        )})}
            </div> */}
            {gameState && !gameState.finished && <Keyboard onKeyPress={handleNewLetter} onUseHint={handleUseHint} wrongKeys={gameState.wrongKeys} rightKeys={gameState.rightKeys} usedHints={usedHints} />}
            {(!gameState || gameState.finished) &&
                // <button className="bg-primary text-onPrimary p-2 rounded" onClick={startGame}>Start New Game</button>
                <Button variant="outline" onClick={startGame} className="mt-4">
                    Start New Game
                </Button>
            }
        </div>);
};

export default WordGame;
