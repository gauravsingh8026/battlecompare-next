'use client';
import React, { useEffect, useState } from "react";
import Game from "@/app/ui/Game";
import { fetchNasdaqSymbols, fetchPopularNasdaqSymbols, fetchStockData } from "@/app/services/api";
import { useHighscore } from "@/app/context/HighscoreContex";

import Loader from "@/app/game/loading";
import Link from "next/link";
export default function NasdaqPriceGame({ variantParam, searchParams, initialSymbols, firstCompany, secondCompany }) {
    console.info("NasdaqPriceGame Component Rendered");
    const again = searchParams?.again || null; // ✅ Fix applied
    // console.log(router);
    // const searchParams = new URLSearchParams(router.asPath.split('?')[1]);
    const [symbols, setSymbols] = useState(initialSymbols);
    const { highscores, updateHighscore } = useHighscore();
    const [variant, setVariant] = useState(variantParam);
    const [currentScore, setCurrentScore] = useState(0);
    const [restartKey, setRestartKey] = useState(null);
    const [currentCompany, setCurrentCompany] = useState(firstCompany);
    const [nextCompany, setNextCompany] = useState(secondCompany);
    const stopGame = (currentScore) => {
        setSymbols(null);
        updateHighscore("nasdaqStocks", variant, currentScore);
        setVariant(null);
        setCurrentScore(currentScore);
        // setCounter(0)
    };
    const startGame = async () => {
        // setVariant("easy");
        setCurrentScore(0);
        if (!symbols) {
            
            const symbols = await fetchPopularNasdaqSymbols();
            const company1 = await fetchStockData(symbols[0]);
            const company2 = await fetchStockData(symbols[1]);
            setCurrentCompany(company1);
            setNextCompany(company2);
            setSymbols(symbols);
        }
    };
    const startGameWithRandomList = async () => {
        setCurrentScore(0);

        // setVariant("difficult");
        if (!symbols) {
            const symbols = await fetchNasdaqSymbols();
            const company1 = await fetchStockData(symbols[0]);
            const company2 = await fetchStockData(symbols[1]);
            setCurrentCompany(company1);
            setNextCompany(company2);
            setSymbols(symbols);
        }
    };
    useEffect(() => {
        // const keyFromParams = searchParams.get("again");
        if (again) {
            setRestartKey(again); // Update restartKey from query parameter
        }
    }, [again]);
    useEffect(() => {
        if (variant === "easy") {
            startGame();
        } else if (variant === "difficult") {
            startGameWithRandomList();
        }
    }, [variant]);
    useEffect(() => {
        if (variantParam) {
            setVariant(variantParam);
            // setGameRestartKey((prevKey) => prevKey + 1); // Increment to restart game
        }
    }, [variantParam, restartKey]);
    const generateRestartKey = () => `${Date.now()}-${Math.random()}`;
    return (
        <>

            {!variant && (
                <div className="flex flex-col gap-4 items-center justify-center ">
                    <div className="text-3xl font-bold primary-text">
                        Score - {currentScore}
                    </div>
                    <div className="text-2xl font-semibold secondary-text">
                        Game Over! Start again?
                    </div>

                    <div className="flex justify-center items-center gap-6">
                        <div>
                            <Link
                                href={`/game/nasdaq-price/easy?again=${generateRestartKey()}`}
                            >
                                <button
                                    className="theme-btn-primary font-bold py-2 px-4 rounded mr-4"
                                >
                                    Easy
                                </button>
                            </Link>
                            <p className=" primary-text text-sm font-bold text-center">
                                High Score : {highscores.nasdaqStocks.easy}
                            </p>
                        </div>
                        <div>
                            <Link
                                href={`/game/nasdaq-price/difficult?again=${generateRestartKey()}`}
                            >
                                <button
                                    className="theme-btn-primary font-bold py-2 px-4 rounded"
                                >
                                    Difficult
                                </button>
                            </Link>
                            <p className="primary-text text-sm font-bold text-center">
                                High Score : {highscores.nasdaqStocks.difficult}
                            </p>
                        </div>
                        <div>
                            <Link
                                href={`/leaderboard/nasdaq-price/`}
                            >
                                <button
                                    className="theme-btn-secondary font-bold rounded"
                                >
                                    Leaderboard
                                </button>
                            </Link>
                            <p className="primary-text text-sm font-bold text-center">
                                Rank : 1
                            </p>
                        </div>
                    </div>
                    <Link href="/" className="mt-4">
                        <button className="theme-btn-secondary font-bold py-2 px-4 rounded">
                            Try Another Game
                        </button>
                    </Link>
                </div>
            )}
            {variant && !symbols && <Loader />}
            {variant && symbols && (
                <Game stockSymbols={symbols} stopGame={stopGame} variant={variant} firstCompany={currentCompany} secondCompany={nextCompany}/>
            )}
        </>
    );
}
