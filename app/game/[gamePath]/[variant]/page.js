// "use client";

import React from "react";
import { redirect } from "next/navigation";
import { gameVarinats } from "@/app/services/gameVariants";
import NasdaqPriceGame from "@/app/ui/NasdaqPriceGame";
import {
  fetchNasdaqSymbols,
  fetchPopularNasdaqSymbols,
  fetchStockData,
  fetchEveryDaySymbols,
  fetchNifty50Symbols,
  fetchNseProfile
} from "@/app/services/api";
import Head from "next/head";
import IndianStockPriceGame from "@/app/ui/game/indianStocks/IndianStockPriceGame";
export async function generateMetadata({ params }) {
  const { gamePath, variant } = await params;
  const game = gameVarinats.find((game) => game.path === gamePath);

  const difficultyTitles = {
    easy: "Easy Mode",
    difficult: "Difficult Mode",
    "everyday-brands": "Everyday Brands",
    nifty50: "Nifty 50",
  };

  const gameTitle = game.good_name;
  const difficultyTitle = variant ? difficultyTitles[variant] : "Normal Mode";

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


export default async function Page({ params,searchParams }) {
  // const searchParamsprop = (await searchParams);
  const { gamePath, variant } =  await params; // Access the variant from the URL
  const game = gameVarinats.find((game) => game.path === gamePath);

  if (!game) {
    redirect("/404");
  }
  switch (gamePath) {
    case "nasdaq-price":
      const symbols =
        variant === "easy"
          ? await fetchPopularNasdaqSymbols()
          : await fetchNasdaqSymbols();
      const firstCompany = await fetchStockData(symbols[0]);
      const secondCompany = await fetchStockData(symbols[1]);
      return (
        <>
          <Head>
            <link
              rel="canonical"
              href={`https://battlecompare.vercel.app/game/${gamePath}`}
              key="canonical"
            />
          </Head>
          <NasdaqPriceGame
            variantParam={variant}
            searchParams={await searchParams}
            initialSymbols={symbols}
            firstCompany={firstCompany}
            secondCompany={secondCompany}
          />
        </>
      );
    case "indian-stocks":
      const NSESymbols =
        variant === "everyday-brands"
          ? await fetchEveryDaySymbols()
          : await fetchNifty50Symbols();
      const NSEfirstCompany = await fetchNseProfile(NSESymbols[0]);
      const NSEsecondCompany = await fetchNseProfile(NSESymbols[1]);
      
      return (
        <>
          <Head>
            <link
              rel="canonical"
              href={`https://battlecompare.vercel.app/game/${gamePath}`}
              key="canonical"
            />
          </Head>
          <IndianStockPriceGame
            variantParam={variant}
            searchParams={await searchParams}
            initialSymbols={NSESymbols}
            firstCompany={NSEfirstCompany}
            secondCompany={NSEsecondCompany}
          />
        </>
      );
    default:
      redirect("/404");
  }
}
