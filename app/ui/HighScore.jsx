'use client';
import { useHighscore } from '@/app/context/HighscoreContex';


export const HighScore = ({ gamekey,variant}) => {
    const { highscores: scores } = useHighscore();
    if (gamekey === undefined || variant === undefined) return null;
    return <span>{scores[gamekey][variant]}</span>;
}