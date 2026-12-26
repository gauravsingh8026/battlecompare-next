import { notFound } from "next/navigation";
import { gameVarinats, variantLabels } from "@/services/gameVariants";
import StockRound from "@/app/ui/StockRound";
import { OG_IMAGE_PATH, SITE_NAME, TWITTER_SITE, siteUrl } from "@/utils/site";

export async function generateMetadata({ params }) {
  const { gamePath, variant, stock1, stock2 } = await params;
  const game = gameVarinats.find((game) => game.path === gamePath);

  if (!game?.variants.includes(variant)) notFound();
  const gameTitle = game.good_name;
  const difficultyTitle = variantLabels[variant];
  
  // Normalize stock symbols for display
  const stock1Display = stock1?.toUpperCase().replace('.NS', '') || '';
  const stock2Display = stock2?.toUpperCase().replace('.NS', '') || '';
  
  const ogImageUrl = stock1Display && stock2Display
    ? siteUrl(`/api/og?${new URLSearchParams({ stock1: stock1Display, stock2: stock2Display, gamePath })}`)
    : siteUrl(OG_IMAGE_PATH);

  const title = stock1Display && stock2Display
    ? `${stock1Display} vs ${stock2Display} - ${gameTitle} | ${SITE_NAME}`
    : `${gameTitle} - ${difficultyTitle} | ${SITE_NAME}`;
  
  const description = stock1Display && stock2Display
    ? `Compare ${stock1Display} vs ${stock2Display} stock prices. Test your knowledge and guess which stock has a higher price!`
    : `Play the ${gameTitle} in ${difficultyTitle}. Test your stock market knowledge and guess stock prices!`;

  const pageUrl = siteUrl(`/game/${gamePath}/${variant}/${stock1}/vs/${stock2}`);

  return {
    title,
    description,
    keywords: `${stock1Display}, ${stock2Display}, stock price guessing, ${difficultyTitle}, financial education, investment games`,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: stock1Display && stock2Display ? `${stock1Display} vs ${stock2Display}` : `${gameTitle} - ${difficultyTitle}`,
      description,
      url: pageUrl,
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: stock1Display && stock2Display ? `${stock1Display} vs ${stock2Display} - Stock Price Comparison` : `${SITE_NAME} - Stock Market Trivia`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: stock1Display && stock2Display ? `${stock1Display} vs ${stock2Display}` : `${gameTitle} - ${difficultyTitle}`,
      description,
      site: TWITTER_SITE,
      images: [ogImageUrl],
    },
  };
}


export default async function Page({ params }) {
  return <StockRound {...await params} />;
}
