import { notFound } from "next/navigation";
import { gameVarinats } from "@/services/gameVariants";
import { openingPair } from "@/services/stock-game";
import StockSession from "./StockSession";
import GamePicker from "./GamePicker";

export default async function StockRound({ gamePath, variant, stock1, stock2 }) {
  const game = gameVarinats.find((entry) => entry.path === gamePath);
  if (!game?.variants.includes(variant)) notFound();
  const pair = await openingPair(gamePath, variant, stock1, stock2);
  if (!pair) {
    return (
      <section className="text-center primary-text py-16 space-y-5">
        <h1 className="theme-heading">We couldn’t load two share prices.</h1>
        <p>Try another round or switch games.</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a className="theme-btn-primary" href={`/game/${gamePath}/${variant}`}>Try again</a>
          <GamePicker />
        </div>
      </section>
    );
  }
  return (
    <StockSession key={`${gamePath}/${variant}/${stock1}/${stock2}`}
      game={game} variant={variant} {...pair} />
  );
}
