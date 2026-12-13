import { useEffect, useRef, useState } from "react";

function reshuffle(symbols) {
  const deck = [...symbols];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

const ticker = (entry) => (entry.symbol || entry).replace(/\.NS$/, "");

export function useNextStock(turn, gameOver, symbols, fetchCompany, onAdvance, onEnd) {
  const deck = useRef(symbols);
  const cursor = useRef(2);
  const handlers = useRef({ onAdvance, onEnd });
  const [error, setError] = useState(false);
  useEffect(() => {
    handlers.current = { onAdvance, onEnd };
  });
  useEffect(() => {
    if (!turn || error) return;
    if (gameOver) {
      const end = setTimeout(() => handlers.current.onEnd(), 2000);
      return () => clearTimeout(end);
    }
    let cancelled = false;
    let timer;
    async function load() {
      // Finishing the deck isn't game over. Carry the last card into the
      // reshuffled deck and never compare it with itself.
      let order = deck.current;
      let index = cursor.current;
      const previous = ticker(order[index - 1]);
      const started = Date.now();
      for (let attempt = 0; attempt < 5; attempt++) {
        if (index >= order.length) {
          order = reshuffle(symbols);
          index = 0;
        }
        const entry = order[index++];
        if (ticker(entry) === previous) continue;
        const company = await fetchCompany(entry).catch(() => null);
        if (cancelled) return;
        if (!company) continue;
        timer = setTimeout(() => {
          deck.current = order;
          cursor.current = index;
          handlers.current.onAdvance(company);
        }, Math.max(0, 2000 - (Date.now() - started)));
        return;
      }
      setError(true);
    }
    load();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [turn, gameOver, symbols, fetchCompany, error]);
  return { error, retry: () => setError(false) };
}
