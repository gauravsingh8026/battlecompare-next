'use client';
import React, { useEffect, useState } from "react";
import Game from "@/app/ui/Game";
import { fetchNasdaqSymbols, fetchPopularNasdaqSymbols, fetchStockData } from "@/app/services/api";
import { useHighscore } from "@/app/context/HighscoreContex";

import Loader from "@/app/game/loading";
import Link from "next/link";
import { RiArrowGoBackLine } from "react-icons/ri";
import ShareButtons from "./ShareButtons";
import GiphyGif, { GiphyText } from "./GiphyGif";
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
    const [isGameStopped, setIsGameStopped] = useState(false);
    const stopGame = (currentScore) => {
        setSymbols(null);
        updateHighscore("nasdaqStocks", variant, currentScore);
        setVariant(null);
        
        setCurrentScore(currentScore);
        setIsGameStopped(true);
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
            setIsGameStopped(false);
            // setGameRestartKey((prevKey) => prevKey + 1); // Increment to restart game
        }
    }, [variantParam, restartKey]);
    const generateRestartKey = () => `${Date.now()}-${Math.random()}`;
    return (
        <>

            {!variant && (
                <div className="flex pt-4 flex-col gap-4 items-center justify-center ">
                   
                    {isGameStopped && <div className="relative">
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[1] text-center text-6xl font-bold text-onPrimary">
                            <span className=""><span className="sr-only">Score:</span>
                                {/* <GiphyText score={currentScore} /> */}
                                {currentScore}
                            </span>
</div>                        <GiphyGif score={currentScore}/>
                    </div>}
                   
                    <div className="text-2xl font-semibold secondary-text">
                         Share your score.
                    </div>
                    <div className="py-2">
                        <ShareButtons/>
                    </div>
                    <div className="flex justify-center flex-wrap  gap-2">
                        <div>
                            <Link
                                href={`/game/nasdaq-price/easy?again=${generateRestartKey()}`}
                            >
                                <button
                                    className="theme-btn-primary"
                                >
                                    Easy&nbsp;<sup className="text-sm px-1 text-secondaryText  rounded-full bg-secondaryContent"><span>{highscores.nasdaqStocks.easy}</span></sup>
                                </button>
                            </Link>
                            
                        </div>
                        <div>
                            <Link
                                href={`/game/nasdaq-price/difficult?again=${generateRestartKey()}`}
                            >
                                <button
                                    className="theme-btn-primary"
                                >
                                    Difficult&nbsp;<sup className="text-sm px-1 text-secondaryText  rounded-full bg-secondaryContent"><span>{highscores.nasdaqStocks.difficult}</span></sup>
                                </button>
                            </Link>
                            
                        </div>
                        <div>
                            <Link
                                href={`/leaderboard/nasdaq-price/`}
                            >
                                <button
                                    className="theme-btn-secondary"
                                >
                                    Leaderboard
                                </button>
                            </Link>
                            
                        </div>
                    </div>
                    <Link href="/" className="mt-4">
                        <button className="theme-btn-secondary font-bold py-2 px-4 rounded">
                            <RiArrowGoBackLine className="inline-block -mt-1 mr-2" />Back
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
