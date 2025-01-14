'use client';
// Game Component Progress
import React, { useState, useEffect, useCallback } from "react";
import { fetchStockData, logError } from "@/app/services/api";
import Card from "@/app/ui/Card";
import { useHighscore } from "@/app/context/HighscoreContex";
import Loader from "@/app/game/loading";

const Game = ({ stockSymbols, stopGame, variant, firstCompany, secondCompany}) => {
    console.info("Game Component Rendered");
    const [currentCompany, setCurrentCompany] = useState(firstCompany);
    const [nextCompany, setNextCompany] = useState(secondCompany);
    const [score, setScore] = useState(0);
    const [error, setError] = useState(null);
    const [counter, setCounter] = useState(0);

    const [showNextCompanyPrice, setShowNextCompanyPrice] = useState(false);
    const { highscores } = useHighscore();
    const highscore = highscores.nasdaqStocks[variant] || 0;

    const fetchNextCompany = useCallback(async (nextCounter) => {
        console.info("Fetching next company data");
        if (nextCounter >= stockSymbols.length) {
            stopGame(score);
            return;
        }
        try {
            // setNextCompany(null);
            const response = await fetchStockData(stockSymbols[nextCounter]);
            if (nextCounter > 1)
            {

                setTimeout(function () {
                    setShowNextCompanyPrice(false);
                    setNextCompany(x => {
                        (nextCounter > 1) && setCurrentCompany(x);
                        return response;
                    });
                }, 500);
            }
            else
            {
                // setShowNextCompanyPrice(false);
                setNextCompany(response);
            }
        } catch (err) {
            await logError(err);
            setError("Failed to load next company data.");
        }
    }, [stockSymbols]);

    const fetchInitialData = useCallback(async () => {
        console.info("Fetching initial data");
        if (stockSymbols.length === 0) {
            setError("No stock symbols provided.");
            return;
        }
        try {
            const response = await fetchStockData(stockSymbols[0]);
            setCurrentCompany(response);
            fetchNextCompany(1);
        } catch (err) {

            await logError(err);


            const message = err.response?.data?.message || err.message || "Failed to load initial company data.";
            console.error("inital symbol data load error:/n",err);
            // setError(message);
            throw err;
        }


    }, [fetchNextCompany, stockSymbols]);

    const handleHigherClick = () => {
        if (!currentCompany || !nextCompany) return;

        if (nextCompany.price > currentCompany.price) {
            setScore(score + 1);
            setCounter(counter + 1);
        } else {
            // alert("Game Over! Final Score: " + score);
            stopGame(score);
        }
    };

    const handleLowerClick = () => {
        if (!currentCompany || !nextCompany) return;

        if (nextCompany.price < currentCompany.price) {
            setScore(score + 1);
            setCounter(counter + 1);
        } else {
            // alert("Game Over! Final Score: " + score);
            stopGame(score);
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
                <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 bg-gray-100">
                    {currentCompany && (
                        <Card company={currentCompany} known={true} />
                    )}

                    {!nextCompany && <Loader />}
                    {nextCompany && (
                        <Card company={nextCompany} known={showNextCompanyPrice} handleHigherClick={handleHigherClick} handleLowerClick={handleLowerClick} />
                    )}
                </div>

                {/* Footer */}
                <div className="flex-none flex justify-between p-2 sm:p-4 shadow-md">
                    <h4 className="text-lg sm:text-xl font-semibold">High Score - {highscore}</h4>
                    <h4 className="text-lg sm:text-xl font-semibold">Score - {score}</h4>
                </div>
            </div>
        </>
    );
};

export default Game;
