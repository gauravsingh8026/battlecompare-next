// Desc: Game selection page
import Link from "next/link";
import { gameVarinats } from '@/app/services/gameVariants';
import { HighScore } from "./HighScore";
import Feedback from "./Feedback";
import GiphyGif from "./GiphyGif";
import GiphyGifSSR from "./GiphyGifSSR";



const GameSelection = () => {
   
    return (
        <>
            <div className="flex flex-col items-center ">
                {gameVarinats.map((game) => (
                    <div key={game.key} className=" w-full max-w-md">
                        <h1 className="text-2xl font-semibold theme-heading">
                            {game.name}
                        </h1>
                        <p className="theme-subtitle mb-4 ">Guess which NASDAQ stock is worth more!</p>
                        <div className="flex justify-center flex-wrap mb-4 gap-2">
                            {game.variants &&
                                game.variants.map((variant) => (
                                    <div
                                        key={`${game.key}-${variant}`}
                                        className="flex flex-col items-center"
                                    >
                                        <Link href={`/game/${game.path}/${variant}`}>
                                            <button className="theme-btn-primary capitalize">
                                                {variant}&nbsp;<sup className="text-sm px-1 text-onSecondary  rounded-full bg-secondary"><HighScore gamekey={game.key} variant={variant} /></sup>
                                            </button>
                                        </Link>
                                        
                                    </div>
                                ))}

                            <div className="flex flex-col items-center">
                                <Link href={`/leaderboard/${game.path}`}>
                                    <button className="theme-btn-secondary">
                                        Leaderboard
                                    </button>
                                </Link>
                                
                            </div>
                        </div>
                    </div>
                ))}
                <div className="mb-4">
                    
                <GiphyGifSSR gifTag="relax, chill, fun, guess, welcome"/>
                </div>
                <Feedback />
                {/* <p className="text-sm theme-secondary">Indian version coming soon!</p> */}
            </div>
        </>
    );
};

export default GameSelection;


