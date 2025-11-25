'use client';
// Game Component Progress
import React, { useState, useEffect, useCallback } from "react";
import { fetchNseProfile, logError } from "@/services/api";
import Card from "@/app/ui/game/indianStocks/Card";
import { useHighscore } from "@/context/HighscoreContex";
import { useRouter } from "next/navigation";
import Loader from "@/app/game/loading";
import "@/app/styles/animations.css";

const [correctAnswer, wrongAnswer, bonus] = [10, 50, 50]; //points value
const Game = ({ stockSymbols, stopGame, variant, firstCompany, secondCompany }) => {
    const router = useRouter();
    console.info("Indian Game Component Rendered");
    const [currentCompany, setCurrentCompany] = useState(firstCompany);
    const [nextCompany, setNextCompany] = useState(secondCompany);
    const [score, setScore] = useState(0);
    const [error, setError] = useState(null);
    const [counter, setCounter] = useState(0);
    const [showNextCompanyPrice, setShowNextCompanyPrice] = useState(false);
    const [animationClass, setAnimationClass] = useState("");
    const [result, setResult] = useState({result:null,text:"VS"});
    const [gamePoint,setGamePoint] = useState(0);
    const { highscores } = useHighscore();
    const highscore = highscores.indianStocks[variant] || 0;
    useEffect(() => {
        console.log(currentCompany,nextCompany)
        // Update URL without adding to history stack or triggering navigation
        if (currentCompany && nextCompany) {
            window.history.replaceState(
                null,
                '',
                `/game/indian-stocks/${variant}/${currentCompany.price.symbol}/vs/${nextCompany.price.symbol}`
            );
        }
    }, [currentCompany, nextCompany, variant])


    const handlewrongAnswer = () => {
        
        if (gamePoint >= wrongAnswer) {
            setResult({result:false,text:`- ${wrongAnswer}`});
            setCounter(counter + 1);
            setAnimationClass(null);
            setGamePoint((prev) => prev - wrongAnswer);
        }
        else {
            setResult({result:false,text:'0'});
            setAnimationClass(null);
            
            setShowNextCompanyPrice(true);

            setTimeout(() => {
                stopGame(score);
            }, 1500);

        }

        
    }

    const handleRightAnswer = () => {
        setScore(score + 1);
        setCounter(counter + 1);
        setAnimationClass(null);
        let incrementBy = correctAnswer;
        if (highscore + 1 === score + 1 && score !== 0) incrementBy = bonus;
        setResult({result:true,text:`+ ${incrementBy}`});
        setGamePoint((prev) => prev + incrementBy);
    

    }

    const fetchNextCompany = useCallback(async (nextCounter) => {
        console.info("Fetching next company data");
        if (nextCounter >= stockSymbols.length) {
            stopGame(score);
            return;
        }
        try {
            // setNextCompany(null);
            const response = await fetchNseProfile(stockSymbols[nextCounter]);
            if (nextCounter > 1) {

                setTimeout(function () {
                    setShowNextCompanyPrice(false);
                    setResult("VS");
                    setNextCompany(x => {
                        (nextCounter > 1) && setCurrentCompany(x);
                        // router.push(`/game/nasdaq-price/easy/${x.symbol}/vs/${response.symbol}`);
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
    }, [stockSymbols,score]);



    const handleHigherClick = () => {
        if (!currentCompany || !nextCompany) return;

        if (nextCompany.price.regularMarketPrice >= currentCompany.price.regularMarketPrice) {
            handleRightAnswer();
        } else {
            handlewrongAnswer();
            // alert("Game Over! Final Score: " + score);
        }
    };

    const handleLowerClick = () => {
        if (!currentCompany || !nextCompany) return;

        if (nextCompany.price.regularMarketPrice <= currentCompany.price.regularMarketPrice) {
            handleRightAnswer();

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
                            {result && <div className={`absolute bottom-[-2rem] left-1/2 -translate-x-1/2 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:left-auto sm:right-[-6rem]
                               z-10  p-3 rounded-full shadow-md 
                               text-base sm:text-3xl font-bold  w-16 h-16 sm:w-24 sm:h-24 flex items-center justify-center transition-all duration-700 ease-in-out
                               ${
                                !animationClass && result.result !== null
                                    ? (result.result ? 'bg-green-800 text-white':'bg-red-600 text-white')
                                : 'bg-gradient-to-r from-[var(--secondary-content)] to-[var(--primary-content)] primary-text'
                  }
                               `}>
                                {result.text || "VS"} {/* result can be "✅" or "❌" */}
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
                    <h4 className="text-lg sm:text-xl font-semibold">High Score : {highscore}</h4>
                    <h4 className="text-lg sm:text-xl font-semibold">Points : {gamePoint}</h4>
                    <h4 className="text-lg sm:text-xl font-semibold">Score : {score}</h4>
                </div>
            </div>
        </>
    );
};

export default Game;
