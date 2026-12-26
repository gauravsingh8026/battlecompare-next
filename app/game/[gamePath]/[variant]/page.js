import { notFound } from "next/navigation";
import { gameVarinats, variantLabels } from "@/services/gameVariants";
import StockRound from "@/app/ui/StockRound";
import { OG_IMAGE_PATH, SITE_NAME, TWITTER_SITE, siteUrl } from "@/utils/site";

export async function generateMetadata({ params }) {
  const { gamePath, variant } = await params;
  const game = gameVarinats.find((game) => game.path === gamePath);

  if (!game?.variants.includes(variant)) notFound();
  const gameTitle = game.good_name;
  const difficultyTitle = variantLabels[variant];
  const pageUrl = siteUrl(`/game/${gamePath}/${variant}`);

  return {
    title: `${gameTitle} - ${difficultyTitle} | ${SITE_NAME}`,
    description: `Play the ${gameTitle} in ${difficultyTitle}. Test your stock market knowledge and guess stock prices!`,
    keywords: `NASDAQ game, stock price guessing, ${difficultyTitle}, financial education, investment games`,
    alternates: { canonical: siteUrl(`/game/${gamePath}/${variant}`) },
    openGraph: {
      title: `${gameTitle} - ${difficultyTitle}`,
      description: `Challenge yourself in ${difficultyTitle} mode and guess stock prices correctly!`,
      url: pageUrl,
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: OG_IMAGE_PATH,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} - Stock Market Trivia`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${gameTitle} - ${difficultyTitle}`,
      description: `Can you guess the stock prices correctly? Play now!`,
      site: TWITTER_SITE,
      images: [OG_IMAGE_PATH],
    },
  };
}


export default async function Page({ params }) {
  return <StockRound {...await params} />;
}
