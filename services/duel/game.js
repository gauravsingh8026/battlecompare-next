const ROUND_MS = 15_000;
const REVEAL_MS = 3_000;
const SEARCH_MS = 90_000;
const HEARTBEAT_MS = 15_000;
export const ROUNDS = 5;

export function waitingRoom(market, player, stocks, now) {
  return {
    market, stocks, players: [player], scores: [0, 0], answers: [null, null],
    phase: "waiting", round: 1, deadline: now + SEARCH_MS, lastSeen: now,
  };
}

export function canJoin(room, now) {
  return room?.phase === "waiting" && now < room.deadline && now - room.lastSeen < HEARTBEAT_MS;
}

export function start(room, player, now) {
  room.players.push(player);
  room.phase = "playing";
  room.deadline = now + ROUND_MS;
}

function correctAnswer(room) {
  return room.stocks[room.round].price > room.stocks[room.round - 1].price ? "higher" : "lower";
}

function reveal(room, now) {
  const correct = correctAnswer(room);
  room.answers.forEach((answer, index) => {
    if (answer === correct) room.scores[index]++;
  });
  room.phase = "reveal";
  room.deadline = now + REVEAL_MS;
}

// Use server deadlines, not a browser timer or a long-running serverless task.
// A late poll must also account for any rounds missed while both players were away.
export function updateRoom(room, index, action, now) {
  if (room.phase === "waiting") {
    if (!canJoin(room, now) || action.type === "leave") room.phase = "expired";
    else if (now - room.lastSeen >= 4_000) room.lastSeen = now;
    return;
  }

  while (now >= room.deadline && ["playing", "reveal"].includes(room.phase)) {
    if (room.phase === "playing") {
      reveal(room, room.deadline);
    } else if (room.round === ROUNDS) {
      room.phase = "finished";
    } else {
      room.round++;
      room.answers = [null, null];
      room.phase = "playing";
      room.deadline += ROUND_MS;
    }
  }
  if (room.phase === "finished" || room.phase === "expired") return;
  if (action.type === "leave") {
    room.forfeit = index;
    room.phase = "finished";
  } else if (action.type === "answer" && room.phase === "playing" &&
      action.round === room.round && !room.answers[index] &&
      ["higher", "lower"].includes(action.choice)) {
    room.answers[index] = action.choice;
    if (room.answers.every(Boolean)) reveal(room, now);
  }
}

// Explicitly project the public fields. Never send future prices or player IDs.
export function playerView(room, index, now) {
  const { phase, market, scores, answers, round, deadline, stocks } = room;
  const state = { phase, market, round, rounds: ROUNDS, remaining: Math.max(0, deadline - now) };
  if (phase === "waiting" || phase === "expired") return state;
  const opponent = 1 - index;
  state.you = scores[index];
  state.them = scores[opponent];
  if (phase === "finished") {
    state.forfeit = room.forfeit != null;
    const margin = state.forfeit ? (room.forfeit === index ? -1 : 1) : state.you - state.them;
    state.result = margin === 0 ? "Draw" : margin > 0 ? "You win" : "You lose";
    return state;
  }
  state.known = stocks[round - 1];
  const { price, ...company } = stocks[round];
  state.unknown = company;
  state.choice = answers[index];
  state.opponentReady = Boolean(answers[opponent]);
  if (phase === "reveal") {
    state.unknown.price = price;
    state.correct = correctAnswer(room);
    state.opponentChoice = answers[opponent];
  }
  return state;
}
