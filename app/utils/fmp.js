import axios from "axios";
import { getCompanyLogo } from "./s3.service";

const fetchStockData = async (symbol) => {
  const apiKey = process.env.FMP_API_KEY; // Store in `.env`
  const url = `https://financialmodelingprep.com/api/v3/profile/${symbol}?apikey=${apiKey}`;
  try {
    const response = await axios.get(url);
    console.log(response);
    const result = response.data[0];
    const logourl = await getCompanyLogo(symbol, result.image);
    result.image = logourl;
    return result; // Assuming response returns an array
  } catch (error) {
    console.error("Error fetching stock data:", error);
    throw error;
  }
};

export  { fetchStockData };
