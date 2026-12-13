"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, LoaderCircle, Users } from "lucide-react";
import CompanyLogo from "@/app/ui/CompanyLogo";
import { useDuel } from "./useDuel";

function Stock({ stock, market }) {
  const displayPrice = new Intl.NumberFormat(market === "nse" ? "en-IN" : "en-US", {
    style: "currency", currency: market === "nse" ? "INR" : "USD",
  });
  return (
    <article className="theme-bg rounded-2xl shadow-sm p-4 sm:p-6 flex flex-col items-center gap-2 min-w-0">
      <CompanyLogo key={stock.symbol} companyName={stock.name} companySymbol={stock.symbol}
        imageUrl={stock.image} imageClass="w-12 h-12 sm:w-20 sm:h-20" />
      <span className="text-xs font-bold tracking-wider opacity-70">{stock.symbol}</span>
      <h2 className="flex-1 font-semibold text-sm sm:text-lg break-words max-w-full">{stock.name}</h2>
      <div className="font-bold tabular-nums text-xl sm:text-3xl">
        {stock.price == null ? "?" : displayPrice.format(stock.price)}
      </div>
    </article>
  );
}

function Countdown({ game }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, []);
  return <span className="tabular-nums">{Math.ceil(Math.max(0, game.received + game.remaining - now) / 1000)}s</span>;
}

export default function DuelPage() {
  const { game, busy, error, send, reset } = useDuel();
  const phase = game?.phase;
  const active = phase === "playing" || phase === "reveal";
  const waiting = phase === "waiting";
  const finished = phase === "finished";
  return (
    <section className="mx-auto max-w-2xl py-6 sm:py-10 text-center primary-text space-y-6">
      <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest">
        <Users size={18} /> 1v1 Stock Duel {game && `· ${game.market}`}
      </div>
      {error && <p role="alert">{error}</p>}
      {!game && (
        <div className="theme-bg rounded-2xl p-8 shadow-sm space-y-5">
          <h1 className="text-3xl font-bold">Pick a market</h1>
          <p>Face a random player in five higher-or-lower rounds. You both get the same stocks and 15 seconds per guess. Each correct answer earns one point.</p>
          {busy ? <p role="status">Preparing your match…</p> : (
            <div className="flex flex-wrap gap-3 justify-center">
              <button className="theme-btn-primary" onClick={() => send("join", { market: "nasdaq" })}>NASDAQ · $</button>
              <button className="theme-btn-secondary" onClick={() => send("join", { market: "nse" })}>NSE · ₹</button>
            </div>
          )}
        </div>
      )}
      {waiting && (
        <div className="theme-bg p-8 rounded-2xl shadow-sm space-y-4" role="status">
          <LoaderCircle className="animate-spin mx-auto" size={36} />
          <h1 className="theme-heading">Finding an opponent…</h1>
          <p>Keep this tab open. The match starts when another player joins.</p>
          <Countdown game={game} />
        </div>
      )}
      {(active || finished) && (
        <div className="theme-secondary-bg rounded-xl flex items-center justify-between px-4 py-3 font-semibold">
          <div>You <strong className="ml-2 text-xl">{game.you}</strong></div>
          <div className="text-sm">{finished ? "Final" : `Round ${game.round}/${game.rounds}`}</div>
          <div><strong className="mr-2 text-xl">{game.them}</strong> Rival</div>
        </div>
      )}
      {active && (
        <>
          <h1 className="font-semibold text-lg">
            Is {game.unknown.symbol} higher or lower than {game.known.symbol}? · <Countdown game={game} />
          </h1>
          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            <Stock stock={game.known} market={game.market} />
            <Stock stock={game.unknown} market={game.market} />
          </div>
          <div aria-live="polite" className="min-h-16">
            {phase === "reveal" ? (
              <div>
                <p className="theme-heading">{!game.choice ? "Time’s up" : game.choice === game.correct ? "Correct! +1" : "Incorrect"} · {game.correct}</p>
                <p className="theme-subtitle">You: {game.choice || "no guess"} · Rival: {game.opponentChoice || "no guess"}</p>
              </div>
            ) : game.choice ? (
              <p>Locked in: {game.choice}. Waiting for your rival…</p>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3 sm:gap-6">
                  {["higher", "lower"].map((choice) => (
                    <button key={choice} disabled={busy} onClick={() => send("answer", { round: game.round, choice })}
                      className="theme-btn-primary capitalize flex items-center justify-center gap-2 disabled:opacity-50">
                      {choice === "higher" ? <ArrowUp /> : <ArrowDown />} {choice}
                    </button>
                  ))}
                </div>
                {game.opponentReady && <p className="theme-subtitle mt-2">Your rival has guessed.</p>}
              </>
            )}
          </div>
        </>
      )}
      {(finished || phase === "expired") && (
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{finished ? game.result : "No opponent found"}</h1>
          {game.forfeit && <p>Your rival left the match.</p>}
          <button className="theme-btn-primary" onClick={reset}>Play again</button>
        </div>
      )}
      {active || waiting ? (
        <button className="theme-link text-sm" disabled={busy} onClick={() => send("leave")}>
          {waiting ? "Cancel search" : "Forfeit match"}
        </button>
      ) : <Link className="theme-link block" href="/">Back to games</Link>}
    </section>
  );
}
