import GameSelection from "@/app/ui/GameSelection";

export async function generateMetadata() {
  return {
    title: "BattleCompare - Play Stock Market Comparison Games",
    description:
      "Start learning about stocks and compare them with other stocks. Play games to know about your faviroute stock in a fun way",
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
  return <GameSelection />;
}