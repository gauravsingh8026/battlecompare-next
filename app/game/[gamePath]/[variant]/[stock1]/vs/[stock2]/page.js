// "use client";

import React from "react";
import { redirect } from "next/navigation";
import { gameVarinats } from "@/services/gameVariants";
import NasdaqPriceGame from "@/app/ui/NasdaqPriceGame";
import {
  fetchNasdaqSymbols,
  fetchPopularNasdaqSymbols,
  fetchStockData,
  fetchEveryDaySymbols,
  fetchNifty50Symbols,
  fetchNseProfile
} from "@/services/api";
import Head from "next/head";
import IndianStockPriceGame from "@/app/ui/game/indianStocks/IndianStockPriceGame";
export async function generateMetadata({ params }) {
  const { gamePath, variant, stock1, stock2 } = await params;
  const game = gameVarinats.find((game) => game.path === gamePath);

  const difficultyTitles = {
    easy: "Easy Mode",
    difficult: "Difficult Mode",
    "indian-brands": "Indian Brands",
    nifty50: "Nifty 50",
  };

  const gameTitle = game.good_name;
  const difficultyTitle = variant ? difficultyTitles[variant] : "Normal Mode";
  
  // Normalize stock symbols for display
  const stock1Display = stock1?.toUpperCase().replace('.NS', '') || '';
  const stock2Display = stock2?.toUpperCase().replace('.NS', '') || '';
  
  // Generate dynamic OG image URL (can be enhanced later to generate actual images)
  const ogImageUrl = stock1Display && stock2Display
    ? `https://battlecompare.vercel.app/api/og?stock1=${stock1Display}&stock2=${stock2Display}`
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
    canonicalUrl: `https://battlecompare.vercel.app/game/${gamePath}/${variant}/${stock1}/vs/${stock2}`,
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


export default async function Page({ params,searchParams }) {
  // const searchParamsprop = (await searchParams);
  const { gamePath, variant,stock1,stock2 } =  await params; // Access the variant from the URL
  const game = gameVarinats.find((game) => game.path === gamePath);

  if (!game) {
    redirect("/404");
  }
  function addNASDAQStocksToStart(symbols, stock1, stock2) {
    // Remove stock1 and stock2 if they already exist in the array
    const filteredSymbols = symbols.filter(
      (symbol) => symbol !== stock1 && symbol !== stock2
    );

    // Add stock1 and stock2 at the beginning
    return [stock1, stock2, ...filteredSymbols];
  }
  function addNSEStocksToStart(symbols, stock1, stock2) {
    // Remove stock1 and stock2 if they already exist in the array
    
    const filteredSymbols = symbols.filter(
      (symbol) => symbol.symbol !== stock1 && symbol.symbol !== stock2
    );

    // Add stock1 and stock2 at the beginning
    return [
      { symbol: stock1 },
      { symbol: stock2 },
      ...filteredSymbols,
    ];
  }
  switch (gamePath) {
    case "nasdaq-price":
      let symbols =
        variant === "easy"
          ? await fetchPopularNasdaqSymbols()
          : await fetchNasdaqSymbols();
      //add stock1 and stock2 to the start of symbols array and ensure only one stock1 and stock2 is there in symbols array;
      symbols = addNASDAQStocksToStart(symbols, stock1.toUpperCase(), stock2.toUpperCase());
      const firstCompany = await fetchStockData(symbols[0]);
      const secondCompany = await fetchStockData(symbols[1]);
      return (
        <>
          <Head>
            <link
              rel="canonical"
              href={`https://battlecompare.vercel.app/game/${gamePath}/${variant}/${stock1}/vs/${stock2}`}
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
      let NSESymbols =
        variant === "indian-brands"
          ? await fetchEveryDaySymbols()
          : await fetchNifty50Symbols();
      NSESymbols = addNSEStocksToStart(NSESymbols, stock1.toUpperCase(), stock2.toUpperCase());
      // console.log(NSESymbols);
      const NSEfirstCompany = await fetchNseProfile(NSESymbols[0]);
      const NSEsecondCompany = await fetchNseProfile(NSESymbols[1]);
      
      return (
        <>
          <Head>
            <link
              rel="canonical"
              href={`https://battlecompare.vercel.app/game/${gamePath}/${variant}/${stock1}/vs/${stock2}`}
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
