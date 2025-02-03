'use client';
import React, { useEffect, useState } from "react";
import Game from "@/app/ui/game/indianStocks/Game";
import {fetchEveryDaySymbols,fetchNifty50Symbols,fetchNseProfile} from "@/app/services/api";
import { useHighscore } from "@/app/context/HighscoreContex";

import Loader from "@/app/game/loading";
import Link from "next/link";
import { RiArrowGoBackLine } from "react-icons/ri";
import ShareButtons from "@/app/ui/ShareButtons";
import GiphyGif from "@/app/ui/GiphyGif";
import { MdLeaderboard } from "react-icons/md";

export default function IndianStockPriceGame({ variantParam, searchParams, initialSymbols, firstCompany, secondCompany }) {
    console.info("IndianStockPriceGame Component Rendered");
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
        updateHighscore("indianStocks", variant, currentScore);
        setVariant(null);
        
        setCurrentScore(currentScore);
        setIsGameStopped(true);
        // setCounter(0)
    };
    const startNift50Game = async () => {
        // setVariant("easy");
        setCurrentScore(0);
        
        if (!symbols) {
            
            const symbols = await fetchNifty50Symbols();
            const company1 = await fetchNseProfile(symbols[0]);
            const company2 = await fetchNseProfile(symbols[1]);
            setCurrentCompany(company1);
            setNextCompany(company2);
            setSymbols(symbols);
        }
    };
    const startEverydayBrandGame = async () => {
        setCurrentScore(0);
        
        // setVariant("difficult");
        if (!symbols) {
            const symbols = await fetchEveryDaySymbols();
            const company1 = await fetchNseProfile(symbols[0]);
            const company2 = await fetchNseProfile(symbols[1]);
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
        if (variant === "nifty50") {
            startNift50Game();
        } else if (variant === "everyday-brands") {
            startEverydayBrandGame();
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
                                href={`/game/indian-stocks/nifty50?again=${generateRestartKey()}`}
                            >
                                <button
                                    className="theme-btn-primary"
                                >
                                    Nifty50&nbsp;<sup className="text-sm px-1 text-secondaryText  rounded-full bg-secondaryContent"><span>{highscores.indianStocks.nifty50 || 0}</span></sup>
                                </button>
                            </Link>
                            
                        </div>
                        <div>
                            <Link
                                href={`/game/indian-stocks/everyday-brands?again=${generateRestartKey()}`}
                            >
                                <button
                                    className="theme-btn-primary"
                                >
                                    Everyday-Brands&nbsp;<sup className="text-sm px-1 text-secondaryText  rounded-full bg-secondaryContent"><span>{highscores.indianStocks["everyday-brands"] || 0}</span></sup>
                                </button>
                            </Link>
                            
                        </div>
                        <div>
                            <Link
                                href={`/leaderboard/indian-stocks/`}
                                className="rounded-full p-2 bg-secondary text-onSecondary text-sm"
                            >
                                <button
                                    className="theme-btn-secondary"
                                >
                                   <MdLeaderboard size={24}/>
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
