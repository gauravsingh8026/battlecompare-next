import axios from "axios";

// Get the base URL - works for both server and client
const getApiBaseUrl = () => {
  // If we're on the server, use the full URL
  if (typeof window === 'undefined') {
    return process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api';
  }
  // If we're on the client, use relative path
  return '/api';
};

const API_BASE_URL = getApiBaseUrl();

export const fetchStockData = async (symbol) => {
  try {
    const response = await fetch(`${API_BASE_URL}/nasdaq/game-data?symbol=${symbol}`);
    console.log(`${API_BASE_URL}/nasdaq/game-data?symbol=${symbol}`);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    // console.log(response);
    return data;
  } catch (error) {
    console.error("Error fetching stock data:", error);
    throw error;
  }
};
export const fetchNasdaqSymbols = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/nasdaq/nasdaq-symbols`);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching symbols:", error);
    throw error;
  }
};
export const fetchPopularNasdaqSymbols = async () => {
  try {
    // await new Promise(resolve => setTimeout(resolve, 5000)); // Delay of 10 seconds
    const response = await fetch(`${API_BASE_URL}/nasdaq/popular-nasdaq`);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching symbols:", error);
    throw error;
  }
};

export const logError = async (error) => { 
  try {
    await fetch(`${API_BASE_URL}/log-error`, {
      method: 'POST',
      headers: {
      'Content-Type': 'application/json'
      },
      body: JSON.stringify({ error })
    });
  } catch (err) {
    console.error("Error logging error:", err);
  }
}

export const wakeupRender = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/`);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.status;
  } catch (error) {
    console.error("Error fetching symbols:", error);
    throw error;
  }
};

export const fetchNifty50Symbols = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/nse/nifty50`);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching symbols:", error);
    throw error;
  }
};
export const fetchEveryDaySymbols = async () => {
  try {
    console.log(`${API_BASE_URL}/nse/daily-use-brands`);
    const response = await fetch(`${API_BASE_URL}/nse/daily-use-brands`);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching symbols:", error);
    throw error;
  }
};

export const fetchNseProfile = async (symbol) => { 
  const retryDelay = 500;
  const makeRequest = async (retry = 0) => {
    try {
      console.log(`${API_BASE_URL}/nse/profile?symbol=${symbol.symbol}\n`);
      const response = await fetch(`${API_BASE_URL}/nse/profile?symbol=${symbol.symbol}`);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const result = await response.json();
      result.popularBrand = symbol.popularBrands;
      return result;
    } catch (error) {
      console.error(error);
      if (error.response && error.response.status === 500) {
        await new Promise(resolve => setTimeout(resolve, retryDelay));
        if (retry < 3) {
            console.log(`Retrying request for ${symbol.symbol} (Attempt ${retry + 1})`);
            return makeRequest(retry + 1);
          }
      }
      console.error("Error fetching symbols:", error);
      throw error;
    }
  };
  return makeRequest();
};

export const fetchWeeklyData = async (symbol) => {
  try {
    const response = await fetch(`${API_BASE_URL}/nse/weekly?symbol=${symbol}`);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching symbols:", error);
    throw error;
  }
}

export const stockSymbols = [
  "AAPL", // Apple Inc.
  "MSFT", // Microsoft Corporation
  "GOOGL", // Alphabet Inc. (Google)
  "AMZN", // Amazon.com, Inc.
  "TSLA", // Tesla, Inc.
  "META", // Meta Platforms, Inc. (Facebook)
  "NFLX", // Netflix, Inc.
  "NVDA", // NVIDIA Corporation
  "BABA", // Alibaba Group Holding Limited
  "ORCL", // Oracle Corporation
];
