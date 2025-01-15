// Desc: Game selection page
import Link from "next/link";
import { gameVarinats } from '@/app/services/gameVariants';
import { HighScore } from "./HighScore";



const GameSelection = () => {
   
    return (
        <>
            <div className="flex flex-col items-center ">
                {gameVarinats.map((game) => (
                    <div key={game.key} className="mb-12 w-full max-w-md">
                        <div className="text-2xl font-semibold mb-4 theme-heading">
                            {game.name}
                        </div>
                        <div className="flex justify-center flex-wrap mb-4 gap-2">
                            {game.variants &&
                                game.variants.map((variant) => (
                                    <div
                                        key={`${game.key}-${variant}`}
                                        className="flex flex-col items-center"
                                    >
                                        <Link href={`/game/${game.path}/${variant}`}>
                                            <button className="rounded mb-2  capitalize theme-btn-primary">
                                                {variant}
                                            </button>
                                        </Link>
                                        <span className="text-lg">
                                            High Score: <HighScore gamekey={game.key} variant={variant} />
                                        </span>
                                    </div>
                                ))}

                            <div className="flex flex-col items-center">
                                <Link href={`/leaderboard/${game.path}`}>
                                    <button className="w-full rounded mb-2 w-full theme-btn-secondary">
                                        Leaderboard
                                    </button>
                                </Link>
                                <span className="text-lg">Rank: 1</span>
                            </div>
                        </div>
                    </div>
                ))}

                <p className="text-sm theme-secondary">Indian version coming soon!</p>
            </div>
        </>
    );
};

export default GameSelection;


