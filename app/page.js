import { cookies } from "next/headers";
import { Suspense } from "react";
import { MODE_COOKIE, rememberedMode } from "@/services/gameVariants";
import StockRound from "@/app/ui/StockRound";
import Loading from "./game/loading";
import { OG_IMAGE_PATH, SITE_NAME, TWITTER_SITE, siteUrl } from "@/utils/site";

export async function generateMetadata() {
  return {
    title: `${SITE_NAME} - Play Stock Market Comparison Games`,
    description:
      "Which stock has the higher share price? Play a quick round of Higher or Lower with NASDAQ or Indian stocks.",
    keywords:
      "stock market, stock comparison, price guessing game, financial trivia, investment games, higher lower",
    openGraph: {
      title: `${SITE_NAME} - Stock Market Trivia`,
      description:
        "Play fun and interactive stock market-based higher lower games.",
      url: siteUrl("/"),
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
      title: `${SITE_NAME} - Stock Market Trivia`,
      description:
        "Play fun and interactive stock market-based higher lower games.",
      site: TWITTER_SITE,
      images: [OG_IMAGE_PATH],
    },
  };
}


export default async function Page() {
  const mode = rememberedMode((await cookies()).get(MODE_COOKIE)?.value);
  return (
    <Suspense fallback={<Loading />}>
      <StockRound {...mode} />
    </Suspense>
  );
}
