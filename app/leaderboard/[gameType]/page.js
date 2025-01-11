// app/leaderboard/[gameType]/LeaderboardPageWrapper.jsx
import Leaderboard from "@/app/ui/Leaderboard";
import { gameVarinats } from "@/app/services/gameVariants";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { db } from "@/app/services/firebase";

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
