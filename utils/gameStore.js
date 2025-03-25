// lib/gameStore.ts
// import NodeCache from "node-cache";
import { LRUCache } from "lru-cache";

const gameCache = new LRUCache({
  max: 500,
  maxSize: 1024 * 1024 * 10,
  sizeCalculation: (value, key) => {
    return 1;
  },
  ttl: 1000 * 60 * 60,
}); // 1MB max
// const gameCache = new NodeCache({ stdTTL: 3600, }); // 10 min expiry
export default gameCache;
