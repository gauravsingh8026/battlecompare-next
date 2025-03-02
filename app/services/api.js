import axios from "axios";

const API_BASE_URL =  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api"; // Replace with your backend URL
// const API_BASE_URL = process.env.NEXT_PUBLIC_VERCEL_URL
//   ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}/api`
//   : "http://localhost:3000/api"; // Fallback for local development

export const fetchStockData = async (symbol) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/nasdaq/game-data`, {
      params: { symbol },
    });
    // console.log(response);
    return response.data;
  } catch (error) {
    console.error("Error fetching stock data:", error);
    throw error;
  }
};
export const fetchNasdaqSymbols = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/nasdaq/nasdaq-symbols`);
    return response.data;
  } catch (error) {
    console.error("Error fetching symbols:", error);
    throw error;
  }
};
export const fetchPopularNasdaqSymbols = async () => {
  try {
    // await new Promise(resolve => setTimeout(resolve, 5000)); // Delay of 10 seconds
    const response = await axios.get(`${API_BASE_URL}/nasdaq/popular-nasdaq`);
    return response.data;
  } catch (error) {
    console.error("Error fetching symbols:", error);
    throw error;
  }
};

export const logError = async (error) => { 
  try {
    await axios.post(`${API_BASE_URL}/log-error`, { error });
  } catch (err) {
    console.error("Error logging error:", err);
  }
}

export const wakeupRender = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/`);
    return response.status;
  } catch (error) {
    console.error("Error fetching symbols:", error);
    throw error;
  }
};

export const fetchNifty50Symbols = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/nse/nifty50`);
    return response.data;
  } catch (error) {
    console.error("Error fetching symbols:", error);
    throw error;
  }
};
export const fetchEveryDaySymbols = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/nse/daily-use-brands`);
    return response.data;
  } catch (error) {
    console.error("Error fetching symbols:", error);
    throw error;
  }
};

export const fetchNseProfile = async (symbol) => { 
  const retryDelay = 500;
  const makeRequest = async (retry = 0) => {
    try {
      
      const response = await axios.get(`${API_BASE_URL}/nse/profile?symbol=${symbol.symbol}`);
      const result = response.data;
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
    const response = await axios.get(`${API_BASE_URL}/nse/weekly?symbol=${symbol}`);
    return response.data;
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
