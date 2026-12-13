import { notFound } from "next/navigation";
import { gameVarinats, variantLabels } from "@/services/gameVariants";
import StockRound from "@/app/ui/StockRound";
export async function generateMetadata({ params }) {
  const { gamePath, variant, stock1, stock2 } = await params;
  const game = gameVarinats.find((game) => game.path === gamePath);

  if (!game?.variants.includes(variant)) notFound();
  const gameTitle = game.good_name;
  const difficultyTitle = variantLabels[variant];
  
  // Normalize stock symbols for display
  const stock1Display = stock1?.toUpperCase().replace('.NS', '') || '';
  const stock2Display = stock2?.toUpperCase().replace('.NS', '') || '';
  
  // Generate dynamic OG image URL (can be enhanced later to generate actual images)
  const ogImageUrl = stock1Display && stock2Display
    ? `https://battlecompare.vercel.app/api/og?${new URLSearchParams({ stock1: stock1Display, stock2: stock2Display, gamePath })}`
    : "https://battlecompare.vercel.app/assets/game-play.png";

  const title = stock1Display && stock2Display
    ? `${stock1Display} vs ${stock2Display} - ${gameTitle} | BattleCompare`
    : `${gameTitle} - ${difficultyTitle} | BattleCompare`;
  
  const description = stock1Display && stock2Display
    ? `Compare ${stock1Display} vs ${stock2Display} stock prices. Test your knowledge and guess which stock has a higher price!`
    : `Play the ${gameTitle} in ${difficultyTitle}. Test your stock market knowledge and guess stock prices!`;

  return {
    title,
    description,
    keywords: `${stock1Display}, ${stock2Display}, stock price guessing, ${difficultyTitle}, financial education, investment games`,
    alternates: { canonical: `/game/${gamePath}/${variant}/${stock1}/vs/${stock2}` },
    openGraph: {
      title: stock1Display && stock2Display ? `${stock1Display} vs ${stock2Display}` : `${gameTitle} - ${difficultyTitle}`,
      description,
      url: `https://battlecompare.vercel.app/game/${gamePath}/${variant}/${stock1}/vs/${stock2}`,
      siteName: "BattleCompare",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: stock1Display && stock2Display ? `${stock1Display} vs ${stock2Display} - Stock Price Comparison` : "BattleCompare - Stock Market Trivia",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: stock1Display && stock2Display ? `${stock1Display} vs ${stock2Display}` : `${gameTitle} - ${difficultyTitle}`,
      description,
      site: "@ICoderGaurav",
      images: [ogImageUrl],
    },
  };
}


export default async function Page({ params }) {
  return <StockRound {...await params} />;
}
