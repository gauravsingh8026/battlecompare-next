"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const KEY = "battlecompare:duel";

export function useDuel() {
  const ticket = useRef(null);
  const latest = useRef(null);
  const [game, setGame] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  function forget() {
    ticket.current = null;
    sessionStorage.removeItem(KEY);
  }

  const send = useCallback(async (type, data = {}) => {
    const request = Symbol(type);
    latest.current = request;
    if (type !== "poll") setBusy(true);
    try {
      const response = await fetch("/api/duel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...ticket.current, type, ...data }),
        signal: AbortSignal.timeout(type === "join" ? 30_000 : 8_000),
      });
      const result = await response.json();
      if (request !== latest.current) return;
      if (response.status === 404 || response.status === 400) {
        forget();
        setGame(null);
        setError(result.error);
        return;
      }
      if (!response.ok) throw new Error(result.error);
      if (type === "join") {
        ticket.current = { id: result.id, player: result.player };
        sessionStorage.setItem(KEY, JSON.stringify(ticket.current));
      }
      if (["expired", "finished"].includes(result.state.phase)) forget();
      setError("");
      setGame(type === "leave" ? null : { ...result.state, received: Date.now() });
    } catch {
      if (request !== latest.current) return;
      if (ticket.current) {
        setError("Connection interrupted. Reconnecting…");
        setRetry((n) => n + 1);
      } else {
        setError("Couldn’t start a duel. Please try again shortly.");
      }
    } finally {
      if (request === latest.current) setBusy(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(KEY);
    if (saved) {
      ticket.current = JSON.parse(saved);
      setBusy(true);
      send("poll");
    }
    return () => { latest.current = null; };
  }, [send]);

  // Serialize polls. An answer or cancellation supersedes an outstanding poll.
  useEffect(() => {
    if (!ticket.current || busy) return;
    const delay = error ? 2500 : game?.phase === "waiting" ? 1500 : 1000;
    const timer = setTimeout(() => send("poll"), delay);
    return () => clearTimeout(timer);
  }, [send, game, busy, retry, error]);

  return { game, busy, error, send, reset: () => setGame(null) };
}
