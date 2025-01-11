// "use client";

import React from "react";
import { redirect } from "next/navigation";
import { gameVarinats } from "@/app/services/gameVariants";
import NasdaqPriceGame from "@/app/ui/NasdaqPriceGame";
import {
  fetchNasdaqSymbols,
  fetchPopularNasdaqSymbols,
} from "@/app/services/api";

export default async function Page({ params,searchParams }) {
  // const searchParamsprop = (await searchParams);
  const { gamePath, variant } =  await params; // Access the variant from the URL
  const game = gameVarinats.find((game) => game.path === gamePath);

  if (!game) {
    redirect("/404");
  }
  switch (gamePath) {
    case "nasdaq-price":
      
      const symbols = variant ==='easy'? await fetchPopularNasdaqSymbols() : await fetchNasdaqSymbols();
      return (
        
       <NasdaqPriceGame variantParam={variant} searchParams={await searchParams} initialSymbols={symbols}/>
      );
    default:
      redirect("/404");
  }
}
