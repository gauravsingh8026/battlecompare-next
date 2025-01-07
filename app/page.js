'use client';

import Link from "next/link";
import { useHighscore } from '@/app/context/HighscoreContex';
import { gameVarinats } from '@/app/services/gameVariants';
import { useTheme } from "./context/ThemeContext";
import { useEffect } from "react";

const GameSelectionPage = () => {
  const { highscores: scores } = useHighscore();
  const {setPageTitle} = useTheme();
  useEffect(() => {
    const unsubscribe = () => {
        setPageTitle("BattleCompare"); // Change title dynamically
    }
    return unsubscribe;
  }, []);
  return (
    <>
      <div className="flex flex-col items-center p-8">
        {gameVarinats.map((game) => (
          <div key={game.key} className="mb-12 w-full max-w-md">
            <div className="text-2xl font-semibold mb-4 theme-heading">
              {game.name}
            </div>
            <div className="flex justify-between mb-4">
              {game.variants &&
                game.variants.map((variant) => (
                  <div
                    key={`${game.key}-${variant}`}
                    className="flex flex-col items-center"
                  >
                    <Link href={`/game/${game.path}/${variant}`}>
                      <button className="px-4 py-2 rounded mb-2 w-full capitalize theme-btn-primary">
                        {variant}
                      </button>
                    </Link>
                    <span className="text-lg">
                      High Score: {scores[game.key][variant]}
                    </span>
                  </div>
                ))}

              <div className="flex flex-col items-center">
                <Link href={"/leaderboard/nasdaq-price"}>
                  <button className="px-4 py-2 rounded mb-2 w-full theme-btn-secondary">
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

export default GameSelectionPage;

// 'use client';

// import Link from 'next/link';
// import { redirect } from 'next/navigation';

// export default function Home() {
//   return <Link href="/game-selection">Nasdaq Price Game</Link>
// }

