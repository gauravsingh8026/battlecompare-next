export const START_POINTS = 150;
export const HIT = 10;
export const MISS = 50;
export const PERSONAL_BEST = 50;

export const initialRun = {
  points: START_POINTS,
  correct: 0,
  streak: 0,
  bestStreak: 0,
  turn: 0,
};

export function scoreGuess(run, correct, highscore) {
  if (run.points === 0) return run;
  const streak = correct ? run.streak + 1 : 0;
  const newRecord = correct && highscore > 0 && run.correct === highscore;
  const reward = newRecord ? PERSONAL_BEST : HIT;
  const points = Math.max(0, run.points + (correct ? reward : -MISS));
  return {
    turn: run.turn + 1,
    points,
    correct: run.correct + Number(correct),
    streak,
    bestStreak: Math.max(run.bestStreak, streak),
    feedback: {
      correct,
      change: points - run.points,
      newRecord,
      milestone: streak === 5 || streak === 10 || (streak > 0 && streak % 25 === 0),
      brokenStreak: correct ? 0 : run.streak,
    },
  };
}
