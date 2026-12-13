"use client";

import Link from "next/link";
import { Check, ChevronDown, ChevronRight, LayoutGrid, Trophy, Users } from "lucide-react";
import { gameVarinats, variantLabels } from "@/services/gameVariants";
import { HighScore } from "./HighScore";
import Feedback from "./Feedback";
import GamePanel from "./GamePanel";
import styles from "./arena.module.css";

export default function GamePicker({ game, variant }) {
  const mode = game ? `${game.name} · ${variantLabels[variant]}` : "Games";
  return (
    <GamePanel drawer title="Choose a game" label={`Switch games · ${mode}`} className={styles.mode}
      trigger={<><LayoutGrid size={17} /><span>{mode}</span><ChevronDown size={16} /></>}>
      {(close) => (
        <>
          {game && <p className={styles.hint}>Switching games starts a new run.</p>}
          {gameVarinats.map((item) => (
            <section key={item.key} className={styles.group}>
              <div className={styles.groupTitle}>
                <h3>{item.name}</h3>
                <Link href={`/leaderboard/${item.path}`} onClick={close}>
                  <Trophy size={15} /> Leaderboard
                </Link>
              </div>
              {item.variants.map((name) => {
                const active = game?.key === item.key && variant === name;
                const row = (
                  <>
                    <b>{variantLabels[name]}</b>
                    <small>Best <HighScore gamekey={item.key} variant={name} /></small>
                    {active ? <Check size={18} /> : <ChevronRight size={18} />}
                  </>
                );
                return active ? (
                  <button className={styles.option} key={name} onClick={close} aria-current="true">{row}</button>
                ) : (
                  <Link key={name} className={styles.option} prefetch={false} onClick={close}
                    href={`/game/${item.path}/${name}`}>{row}</Link>
                );
              })}
            </section>
          ))}
          <Link href="/duel" className={styles.challenge} onClick={close}>
            <Users size={20} /> Play a 1v1 duel <ChevronRight size={17} />
          </Link>
          <section className={styles.group}>
            <h3>Word guessing</h3>
            <Link prefetch={false} href="/word-game/guess-what" className={styles.option} onClick={close}>
              5 letters · English <ChevronRight size={18} />
            </Link>
            <Link prefetch={false} href="/word-game/guess-what?dictName=ro-ro-6" className={styles.option} onClick={close}>
              6 letters · Romanian <ChevronRight size={18} />
            </Link>
          </section>
          <Feedback />
        </>
      )}
    </GamePanel>
  );
}
