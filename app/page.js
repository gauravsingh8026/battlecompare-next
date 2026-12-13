import { cookies } from "next/headers";
import { Suspense } from "react";
import { MODE_COOKIE, rememberedMode } from "@/services/gameVariants";
import StockRound from "@/app/ui/StockRound";
import Loading from "./game/loading";

export async function generateMetadata() {
  return {
    title: "BattleCompare - Play Stock Market Comparison Games",
    description:
      "Which stock has the higher share price? Play a quick round of Higher or Lower with NASDAQ or Indian stocks.",
    keywords:
      "stock market, stock comparison, price guessing game, financial trivia, investment games, higher lower",
    openGraph: {
      title: "BattleCompare - Stock Market Trivia",
      description:
        "Play fun and interactive stock market-based higher lower games.",
      url: "https://battlecompare.vercel.app/",
      siteName: "BattleCompare",
      type: "website",
      images: [
        {
          url: "https://battlecompare.vercel.app/assets/battleccompare.png",
          width: 1200,
          height: 630,
          alt: "BattleCompare - Stock Market Trivia",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "BattleCompare - Stock Market Trivia",
      description:
        "Play fun and interactive stock market-based higher lower games.",
      site: "@ICoderGaurav",
      images: ["https://battlecompare.vercel.app/assets/battleccompare.png"],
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