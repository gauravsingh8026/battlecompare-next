import { notFound } from "next/navigation";
import { gameVarinats, variantLabels } from "@/services/gameVariants";
import StockRound from "@/app/ui/StockRound";
export async function generateMetadata({ params }) {
  const { gamePath, variant } = await params;
  const game = gameVarinats.find((game) => game.path === gamePath);

  if (!game?.variants.includes(variant)) notFound();
  const gameTitle = game.good_name;
  const difficultyTitle = variantLabels[variant];

  return {
    title: `${gameTitle} - ${difficultyTitle} | BattleCompare`,
    description: `Play the ${gameTitle} in ${difficultyTitle}. Test your stock market knowledge and guess stock prices!`,
    keywords: `NASDAQ game, stock price guessing, ${difficultyTitle}, financial education, investment games`,
    // canonical: `https://battlecompare.vercel.app/game/${gamePath}`,
    canonicalUrl: `https://battlecompare.vercel.app/game/${gamePath}`,
    openGraph: {
      title: `${gameTitle} - ${difficultyTitle}`,
      description: `Challenge yourself in ${difficultyTitle} mode and guess stock prices correctly!`,
      url: `https://battlecompare.vercel.app/game/${gamePath}/${variant}`,
      siteName: "BattleCompare",
      type: "website",
      images: [
        {
          url: "https://battlecompare.vercel.app/assets/game-play.png",
          width: 1200,
          height: 630,
          alt: "BattleCompare - Stock Market Trivia",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${gameTitle} - ${difficultyTitle}`,
      description: `Can you guess the stock prices correctly? Play now!`,
      site: "@ICoderGaurav",
      images: ["https://battlecompare.vercel.app/assets/game-play.png"],
    },
  };
}


export default async function Page({ params }) {
  return <StockRound {...await params} />;
}
