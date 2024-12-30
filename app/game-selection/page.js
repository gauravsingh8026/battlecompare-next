'use client';

import Link from "next/link";
import { useHighscore } from '@/app/context/HighscoreContex';
// import { Helmet } from 'react-helmet-async';
import { useUser } from '@/app/context/UserContext';
import { gameVarinats } from '@/app/services/gameVariants';

const GameSelectionPage = () => {
    const { user, loggedIn } = useUser();
    // console.log(user, loggedIn);
    const { highscores: scores } = useHighscore();

    return (
        <>
            {/* <Helmet>
                <title>Home | Battle Compare</title>
                <meta name="description" content="Play fun and engaging number games, test your knowledge, and challenge others!" />
            </Helmet> */}
            <div className="flex flex-col items-center p-8 bg-gray-50 min-h-screen">
                <h1 className="text-4xl font-bold mb-8">BattleCompare</h1>
                <h2 className='text-2xl font-semibold mb-4'>Welcome {user.displayName} {!loggedIn && <span>
                    | <Link href="/login"> <span className="text-red-500">Login</span></Link>
                </span>}</h2>
                {gameVarinats.map((game) => (
                    <div key={game.key} className="mb-12 w-full max-w-md">
                        <div className="text-2xl font-semibold mb-4">{game.name}</div>
                        <div className="flex justify-between mb-4">
                            {game.variants && game.variants.map((variant) =>

                                <div key={`${game.key}-${variant}`} className="flex flex-col items-center">
                                    <Link href={`/game/${game.path}/${variant}`}>
                                        <button className="bg-green-500 text-white px-4 py-2 rounded mb-2 w-full capitalize">
                                            {variant}
                                        </button>
                                    </Link>
                                    <span className="text-lg">High Score: {scores[game.key][variant]}</span>
                                </div>
                            )}



                            <div className="flex flex-col items-center">
                                <Link href={"/leaderboard/nasdaq-price"}>
                                    <button className="bg-red-500 text-white px-4 py-2 rounded mb-2 w-full">
                                        Leaderboard
                                    </button>
                                </Link>
                                <span className="text-lg">Rank: 1</span>
                            </div>
                        </div>
                    </div>
                ))}
                {loggedIn && <Link href="/signout">
                    <p className='text-sm text-gray-500'>Sign Out</p>
                </Link>}
                <p className='text-sm text-gray-500'>Indian version coming soon!</p>

            </div >
        </>
    );
};

export default GameSelectionPage;
