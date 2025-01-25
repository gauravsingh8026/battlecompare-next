'use client';
// Game Component Progress
import React, { useState, useEffect, useCallback } from "react";
import { fetchStockData, logError } from "@/app/services/api";
import Card from "@/app/ui/Card";
import { useHighscore } from "@/app/context/HighscoreContex";
import Loader from "@/app/game/loading";
import "@/app/styles/animations.css";
const Game = ({ stockSymbols, stopGame, variant, firstCompany, secondCompany }) => {
    console.info("Game Component Rendered");
    const [currentCompany, setCurrentCompany] = useState(firstCompany);
    const [nextCompany, setNextCompany] = useState(secondCompany);
    const [score, setScore] = useState(0);
    const [error, setError] = useState(null);
    const [counter, setCounter] = useState(0);
    const [showNextCompanyPrice, setShowNextCompanyPrice] = useState(false);
    const [animationClass, setAnimationClass] = useState("");
    const [result, setResult] = useState("VS");
    const [gamePoint,setGamePoint] = useState(0);
    const { highscores } = useHighscore();
    const highscore = highscores.nasdaqStocks[variant] || 0;

    const handlewrongAnswer = () => {
        setResult("👎");

        if (gamePoint >= 30) {
            setCounter(counter + 1);
            setAnimationClass(null);
            setGamePoint((prev) => prev - 30);
        }
        else {
            setShowNextCompanyPrice(true);

            setTimeout(() => {
                stopGame(score);
            }, 1500);

        }

        
    }

    const fetchNextCompany = useCallback(async (nextCounter) => {
        console.info("Fetching next company data");
        if (nextCounter >= stockSymbols.length) {
            stopGame(score);
            return;
        }
        try {
            // setNextCompany(null);
            const response = await fetchStockData(stockSymbols[nextCounter]);
            if (nextCounter > 1) {

                setTimeout(function () {
                    setShowNextCompanyPrice(false);
                    setResult("VS");
                    setNextCompany(x => {
                        (nextCounter > 1) && setCurrentCompany(x);

                        return response;
                    });
                    setAnimationClass(window.innerWidth < 640 ? "slide-top" : "slide-left");
                }, 2000);

            }
            else {
                // setShowNextCompanyPrice(false);
                setNextCompany(response);
            }
        } catch (err) {
            await logError(err);
            setError("Failed to load next company data.");
        }
    }, [stockSymbols]);



    const handleHigherClick = () => {
        if (!currentCompany || !nextCompany) return;

        if (nextCompany.price >= currentCompany.price) {
            setResult("👍");
            setScore(score + 1);
            setCounter(counter + 1);
            setAnimationClass(null);
            setGamePoint((prev) => prev + 10);
        } else {
            handlewrongAnswer();
            // alert("Game Over! Final Score: " + score);
        }
    };

    const handleLowerClick = () => {
        if (!currentCompany || !nextCompany) return;

        if (nextCompany.price <= currentCompany.price) {
            setResult("👍");
            setScore(score + 1);
            setCounter(counter + 1);
            setAnimationClass(null);
            setGamePoint((prev) => prev + 10);

        } else {
            handlewrongAnswer();
           
        }
    };

    // useEffect(() => {
    //     fetchInitialData();
    // }, [fetchInitialData]);

    useEffect(() => {
        if (counter > 0) {
            setShowNextCompanyPrice(true);
           
            fetchNextCompany(counter + 1);
        }
    }, [counter, fetchNextCompany]);

    if (error) return <div>Error: {error}</div>;

    if (!currentCompany || !nextCompany) return <Loader />;

    return (
        <>
            <div className=" flex flex-col h-full">

                {/* Game Content */}
                <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 realtive">
                    {currentCompany && (
                        <div className="relative h-full">

                            <Card company={currentCompany} known={true} className={animationClass} />
                            {/* Middle Element */}
                            {result && <div className="absolute bottom-[-2rem] left-1/2 -translate-x-1/2 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:left-auto sm:right-[-4rem]
                               z-10 bg-gradient-to-r from-[var(--secondary-content)] to-[var(--primary-content)] p-3 rounded-full shadow-md 
                               text-2xl sm:text-3xl font-bold primary-text">
                                {result || "VS"} {/* result can be "✅" or "❌" */}
                            </div>}
                        </div>
                    )}
                    {!nextCompany && <Loader />}
                    {nextCompany && (
                        <Card company={nextCompany} known={showNextCompanyPrice} handleHigherClick={handleHigherClick} handleLowerClick={handleLowerClick}
                            className={animationClass}
                            second={true}
                        />
                    )}
                </div>

                {/* Footer */}
                <div className="flex-none flex justify-between p-2 sm:p-4 shadow-md">
                    <h4 className="text-lg sm:text-xl font-semibold">High Score - {highscore}</h4>
                    <h4 className="text-lg sm:text-xl font-semibold">Points - {gamePoint}</h4>
                    <h4 className="text-lg sm:text-xl font-semibold">Score - {score}</h4>
                </div>
            </div>
        </>
    );
};

export default Game;
