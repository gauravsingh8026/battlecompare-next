import React, { useEffect, useState } from "react";
import Game from "@/components/Game";
import { fetchNasdaqSymbols, fetchPopularNasdaqSymbols } from "@/services/api";
import { useHighscore } from "@/context/HighscoreContex";
import {
    useParams,
    Link,
    useSearchParams,
} from "react-router-dom";
import { useRouter } from 'next/router';
import { Helmet } from 'react-helmet-async';
import Loader from "@/components/Loader";
export default function NasdaqPriceGame({ variantParam }) {
    console.info("NasdaqPriceGame Component Rendered");
    const router = useRouter();
    const searchParams = new URLSearchParams(router.asPath.split('?')[1]);
    const [symbols, setSymbols] = useState(null);
    const { highscores, updateHighscore } = useHighscore();
    const [variant, setVariant] = useState(variantParam);
    const [currentScore, setCurrentScore] = useState(0);
    const [restartKey, setRestartKey] = useState(null);
    const stopGame = (currentScore) => {
        setSymbols(null);
        updateHighscore("nasdaqStocks", variant, currentScore);
        setVariant(null);
        setCurrentScore(currentScore);
    };
    const startGame = async () => {
        // setVariant("easy");
        setCurrentScore(0);
        const symbols = await fetchPopularNasdaqSymbols();
        setSymbols(symbols);
    };
    const startGameWithRandomList = async () => {
        setCurrentScore(0);

        // setVariant("difficult");
        const symbols = await fetchNasdaqSymbols();
        setSymbols(symbols);
    };
    useEffect(() => {
        const keyFromParams = searchParams.get("again");
        if (keyFromParams) {
            setRestartKey(keyFromParams); // Update restartKey from query parameter
        }
    }, [searchParams]);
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
            <Helmet>
                <title>NASDAQ Stock-Price | Battle Compare</title>
                <meta name="description" content="Play fun and engaging NASDAQ stock price comparison games, test your knowledge, and challenge others!" />
            </Helmet>
            {!variant && (
                <div className="flex flex-col gap-4 items-center justify-center min-h-screen">
                    <div className="text-3xl font-bold text-gray-700">
                        Score - {currentScore}
                    </div>
                    <div className="text-2xl font-semibold text-gray-500">
                        Game Over! Start again?
                    </div>

                    <div className="flex justify-center items-center gap-6">
                        <div>
                            <Link
                                to={`/game/nasdaq-price/easy?again=${generateRestartKey()}`}
                            >
                                <button
                                    // onClick={() => navigate("/game/nasdaq-price/easy?restartKey=" + generateRestartKey())}
                                    className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded mr-4"
                                >
                                    Take it Easy
                                </button>
                            </Link>
                            <p className=" text-black text-lg font-bold">
                                High Score : {highscores.nasdaqStocks.easy}
                            </p>
                        </div>
                        <div>
                            <Link
                                to={`/game/nasdaq-price/difficult?again=${generateRestartKey()}`}
                            >
                                <button
                                    className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                                // onClick={() => navigate("/game/nasdaq-price/difficult?restartKey=" + generateRestartKey())}
                                >
                                    Start Difficult Game
                                </button>
                            </Link>
                            <p className=" text-black text-lg font-bold">
                                High Score : {highscores.nasdaqStocks.difficult}
                            </p>
                        </div>{" "}
                    </div>
                    <Link to="/" className="mt-4">
                        <button className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
                            Try Another Game
                        </button>
                    </Link>                                    </div>
            )}
            {variant && !symbols && <Loader />}
            {variant && symbols && (
                // <Header />
                <Game stockSymbols={symbols} stopGame={stopGame} variant={variant} />
            )}
        </>
    );
}
