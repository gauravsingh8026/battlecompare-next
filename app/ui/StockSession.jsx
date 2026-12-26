"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { RotateCcw, Trophy, Users } from "lucide-react";
import { MODE_COOKIE, variantLabels } from "@/services/gameVariants";
import { useHighscore } from "@/context/HighscoreContex";
import GamePicker from "./GamePicker";
import SoloStockGame from "./SoloStockGame";
import styles from "./arena.module.css";

const ShareButtons = dynamic(() => import("./ShareButtons"));
const GiphyGif = dynamic(() => import("./GiphyGif"));

export default function StockSession({ game, variant, initialSymbols, firstCompany, secondCompany }) {
  const { updateHighscore } = useHighscore();
  const [result, setResult] = useState(null);
  const mode = `${game.path}/${variant}`;
  const picker = <GamePicker game={game} variant={variant} />;

  useEffect(() => {
    document.cookie = `${MODE_COOKIE}=${mode}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }, [mode]);

  function finish(correct, bestStreak) {
    setResult({ correct, bestStreak });
    updateHighscore(game.key, variant, correct);
  }

  return (
    <div className={styles.arena}>
      {!result ? (
        <SoloStockGame stockSymbols={initialSymbols} stopGame={finish} variant={variant}
          firstCompany={firstCompany} secondCompany={secondCompany}
          indian={game.path === "indian-stocks"} modeControl={picker} />
      ) : (
        <section className={styles.summary}>
          <p className={styles.eyebrow}>{game.name} · {variantLabels[variant]}</p>
          <h1>Out of points!</h1>
          <p><b>{result.correct}</b> correct · Best streak: <b>{result.bestStreak}</b></p>
          <a href={`/game/${mode}`} className={styles.challenge}><RotateCcw size={18} /> Play again</a>
          <div className={styles.actions}>
            {picker}
            <Link href="/duel"><Users size={17} /> 1v1 duel</Link>
            <Link href={`/leaderboard/${game.path}`}><Trophy size={17} /> Leaderboard</Link>
          </div>
          {process.env.NEXT_PUBLIC_GIPHY_KEY && <GiphyGif score={result.correct} />}
          <p className={styles.hint}>Share your run</p>
          <ShareButtons
            showXLabel
            url={`${window.location.origin}/game/${mode}`}
            title={`I got ${result.correct} correct with a best streak of ${result.bestStreak} on ShareOff!`}
          />
        </section>
      )}
    </div>
  );
}
