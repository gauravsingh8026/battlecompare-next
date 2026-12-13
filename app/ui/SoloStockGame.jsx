"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Flame, Trophy, Zap, CircleHelp, Users } from "lucide-react";
import { fetchNseProfile, fetchStockData } from "@/services/api";
import { initialRun, scoreGuess, HIT, MISS, PERSONAL_BEST, START_POINTS } from "@/services/solo-score";
import { useNextStock } from "@/hooks/useNextStock";
import { useHighscore } from "@/context/HighscoreContex";
import StockFace, { stockView } from "./StockFace";
import GamePanel from "./GamePanel";
import styles from "./arena.module.css";
import "@/app/styles/animations.css";

function feedbackText({ feedback, points, streak }) {
  if (!points) return "Out of points · Game over";
  if (feedback.milestone) return `${streak} in a row!`;
  if (feedback.newRecord) return "New high score!";
  if (feedback.correct) return "Correct!";
  if (feedback.brokenStreak) return `Streak ended at ${feedback.brokenStreak} · Keep playing!`;
  return "Not quite · Keep playing!";
}

function Scoreboard({ run, highscore }) {
  return (
    <dl className={styles.scoreboard}>
      <div data-low={run.points <= MISS}>
        <dt><Zap size={17} fill="currentColor" /> Points</dt>
        <dd>{run.points}</dd>
      </div>
      <div>
        <dt><Flame size={17} fill="currentColor" /> Streak</dt>
        <dd className={run.feedback?.milestone ? "streak-pop" : ""}>{run.streak}</dd>
      </div>
      <div>
        <dt><CheckCircle2 size={17} /> Correct</dt>
        <dd>{run.correct}</dd>
      </div>
      <div>
        <dt><Trophy size={17} /> Best</dt>
        <dd>{Math.max(highscore, run.correct)}</dd>
      </div>
    </dl>
  );
}

function Instructions() {
  return (
    <GamePanel title="How to play" trigger={<><CircleHelp size={17} /> How to play</>} className={styles.more}>
      <ol className={styles.rules}>
        <li>Compare the price of <b>one share</b> in each company, not the value of the whole company.</li>
        <li>Pick <b>Higher</b> or <b>Lower</b> for the second stock. Its price becomes the next one to beat. On a keyboard, use ↑ or ↓.</li>
        <li>Start with <b>{START_POINTS} points</b>. A correct guess adds {HIT}. A miss costs {MISS} and resets your streak. Keep playing until you reach zero.</li>
        <li>Your score counts every correct guess. Beat your previous best to earn {PERSONAL_BEST} points instead of {HIT} on that guess.</li>
      </ol>
      <p className={styles.hint}>Prices are cached snapshots and may be delayed.</p>
    </GamePanel>
  );
}

export default function SoloStockGame({ stockSymbols, stopGame, variant, firstCompany, secondCompany, indian = false, modeControl }) {
  const [current, setCurrent] = useState(firstCompany);
  const [next, setNext] = useState(secondCompany);
  const [run, setRun] = useState(initialRun);
  const { highscores } = useHighscore();
  const highscore = highscores[indian ? "indianStocks" : "nasdaqStocks"][variant] || 0;
  const path = indian ? "indian-stocks" : "nasdaq-price";
  const left = stockView(current, indian);
  const right = stockView(next, indian);
  const { feedback } = run;

  useEffect(() => {
    window.history.replaceState(null, "", `/game/${path}/${variant}/${encodeURIComponent(left.symbol)}/vs/${encodeURIComponent(right.symbol)}`);
  }, [path, variant, left.symbol, right.symbol]);

  const { error, retry } = useNextStock(
    run.turn, run.points === 0, stockSymbols, indian ? fetchNseProfile : fetchStockData,
    (company) => {
      setCurrent(next);
      setNext(company);
      setRun((previous) => ({ ...previous, feedback: null }));
    },
    () => stopGame(run.correct, run.bestStreak)
  );

  const guess = useCallback((higher) => {
    const correct = higher ? right.price >= left.price : right.price <= left.price;
    setRun((previous) => previous.feedback ? previous : scoreGuess(previous, correct, highscore));
  }, [right.price, left.price, highscore]);

  useEffect(() => {
    if (feedback) return;
    function onKey(event) {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || document.querySelector("dialog[open]")) return;
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      event.preventDefault();
      guess(event.key === "ArrowUp");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [guess, feedback]);

  return (
    <div className={styles.play}>
      <div className={styles.toolbar}>
        {modeControl}
        <Scoreboard run={run} highscore={highscore} />
      </div>
      <div className={styles.prompt} role="status" aria-atomic="true">
        {error ? (
          <p>Couldn’t load the next stock. <button className="theme-btn-primary" onClick={retry}>Retry</button></p>
        ) : (
          <>
            <h1 className={feedback?.milestone ? "streak-pop" : ""}>
              {feedback ? feedbackText(run) : <>Higher <em>or</em> lower?</>}
            </h1>
            <p>
              {feedback ? (
                `${feedback.newRecord ? "Personal best · " : ""}${feedback.change > 0 ? "+" : ""}${feedback.change} points · ${run.points} left`
              ) : (
                <>Is <b>{right.ticker}</b>’s share price higher or lower than <b>{left.ticker}</b>’s?</>
              )}
            </p>
          </>
        )}
      </div>
      <div className={styles.board}>
        <StockFace key={`known-${left.symbol}`} stock={left} />
        <div className={styles.versus} data-result={feedback ? (feedback.correct ? "hit" : "miss") : undefined} aria-hidden>
          {feedback ? `${feedback.change > 0 ? "+" : ""}${feedback.change}` : "VS"}
        </div>
        <StockFace key={`guess-${right.symbol}`} stock={right} feedback={feedback} target guess={guess} />
      </div>
      <div className={styles.foot}>
        <Instructions />
        <p><b>+{HIT}</b> correct · <b>−{MISS}</b> wrong · {run.points <= MISS ? "Last chance!" : "Game over at 0"}</p>
        <Link href={`/leaderboard/${path}`} className={styles.more}><Trophy size={16} /> Leaderboard</Link>
      </div>
      {run.bestStreak >= 5 && (
        <Link className={styles.challenge} href="/duel"><Users size={18} /> Challenge a stranger to a 1v1 duel</Link>
      )}
    </div>
  );
}
