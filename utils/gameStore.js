// lib/gameStore.ts
import NodeCache from "node-cache";

const gameCache = new NodeCache({ stdTTL: 3600 }); // 10 min expiry
export default gameCache;
