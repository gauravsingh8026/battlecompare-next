import GameSelection from "@/app/ui/GameSelection";

export async function generateMetadata() {
  return {
    title: "BattleCompare - Play Stock Market Comparison Games",
    description:
      "Challenge yourself with stock market-based comparison games. Guess the correct stock prices and rankings.",
    keywords:
      "stock market, stock comparison, price guessing game, financial trivia, investment games",
    openGraph: {
      title: "BattleCompare - Stock Market Trivia",
      description:
        "Play fun and interactive stock market-based comparison games.",
      url: "https://battlecompare.vercel.app/",
      siteName: "BattleCompare",
      type: "website",
      // images: [
      //   {
      //     url: "https://battlecompare.vercel.app/assets/home.png",
      //     width: 1200,
      //     height: 630,
      //     alt: "BattleCompare - Stock Market Trivia",
      //   },
      // ],
    },
    twitter: {
      card: "summary_large_image",
      title: "BattleCompare - Stock Market Trivia",
      description:
        "Test your financial knowledge with stock price guessing games!",
      site: "@ICoderGaurav",
      images: ["https://battlecompare.vercel.app/assets/home.png"],
    },
  };
}


export default async function Page() {
  return <GameSelection />;
}