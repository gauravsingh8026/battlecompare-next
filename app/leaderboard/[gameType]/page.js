// app/leaderboard/[gameType]/LeaderboardPageWrapper.jsx
import Leaderboard from "@/app/ui/Leaderboard";
import { gameVarinats } from "@/app/services/gameVariants";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { db } from "@/app/services/firebase";

export async function generateMetadata({ params }) {
  const { gameType } = await params;
  const game = gameVarinats.find((game) => game.path === gameType);

  const gameTitle = game.good_name || "Stock Market Game";

  return {
    title: `${gameTitle} - Leaderboard | BattleCompare`,
    description: `Check out the top players in the ${gameTitle}. Compete and climb the leaderboard!`,
    keywords: `NASDAQ leaderboard, stock market ranking, top players, stock market challenge`,
    openGraph: {
      title: `${gameTitle} - Leaderboard`,
      description: `See who tops the leaderboard in ${gameTitle}. Can you beat the high scores?`,
      url: `https://battlecompare.vercel.app/leaderboard/${gameType}`,
      siteName: "BattleCompare",
      type: "website",
      images: [
        {
          url: "https://battlecompare.vercel.app/assets/leaderboard.png",
          width: 1200,
          height: 630,
          alt: "BattleCompare - Stock Market Trivia",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${gameTitle} - Leaderboard`,
      description: `Compete in ${gameTitle} and make it to the top!`,
      site: "@ICoderGaurav",
      images: ["https://battlecompare.vercel.app/assets/leaderboard.png"],
    },
  };
}



export default async function LeaderboardPageWrapper({ params }) {
  const { gameType } = await params;
  const game = gameVarinats.find((game) => game.path === gameType);

  if (!game) {
    return (
      <div className="text-center text-red-500 font-semibold">
        Game not found!
      </div>
    );
  }

  const defaultVariant = game.variants[0]; // Fetch data for the first variant
  let initialLeaderboardData = [];

  try {
    // await new Promise((resolve) => setTimeout(resolve, 10000));
    const scoresRef = collection(db, "leaderboards", game.key, defaultVariant);
    const scoresQuery = query(scoresRef, orderBy("score", "desc"));
    const snapshot = await getDocs(scoresQuery);

    initialLeaderboardData = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("Failed to fetch initial leaderboard:", error);
  }

  return (
    <Leaderboard
      game={game}
      defaultVariant={defaultVariant}
      initialData={initialLeaderboardData}
    />
  );
}
