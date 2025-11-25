import {dailyUseBrands} from "./data/dailyUseBrands";
import {nifty50} from "./data/nifty50";

function shuffle(list) {
  // Create a copy of the array to avoid modifying the original
  const shuffled = [...list];

  for (let i = shuffled.length - 1; i > 0; i--) {
    // Generate a random index
    const j = Math.floor(Math.random() * (i + 1));

    // Swap elements at index i and j
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

export function getshuffledBrands() {
  return shuffle(dailyUseBrands);
};
export function getshuffledNifty50() {
  return shuffle(nifty50);
};
export function getBaseUrl(req) {
  if (typeof window !== "undefined") {
    // Running on the client
    return "";
  }

  // Running on the server - extract host from request headers
  const host = req?.headers.get("host");
  const protocol = host?.includes("localhost") ? "http" : "https";
  return `${protocol}://${host}`;
}

