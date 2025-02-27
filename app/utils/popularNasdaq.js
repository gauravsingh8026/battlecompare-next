const popularSymbols =[
  { "symbol": "AAPL", "name": "Apple Inc." },
  { "symbol": "MSFT", "name": "Microsoft Corporation" },
  { "symbol": "AMZN", "name": "Amazon.com Inc." },
  { "symbol": "GOOGL", "name": "Alphabet Inc. (Class A)" },
  { "symbol": "GOOG", "name": "Alphabet Inc. (Class C)" },
  { "symbol": "META", "name": "Meta Platforms Inc." },
  { "symbol": "TSLA", "name": "Tesla Inc." },
  { "symbol": "NFLX", "name": "Netflix Inc." },
  { "symbol": "NVDA", "name": "NVIDIA Corporation" },
  { "symbol": "AMD", "name": "Advanced Micro Devices Inc." },
  { "symbol": "ADBE", "name": "Adobe Inc." },
  { "symbol": "INTC", "name": "Intel Corporation" },
  { "symbol": "PYPL", "name": "PayPal Holdings Inc." },
  { "symbol": "CSCO", "name": "Cisco Systems Inc." },
  { "symbol": "PEP", "name": "PepsiCo Inc." },
  { "symbol": "COST", "name": "Costco Wholesale Corporation" },
  { "symbol": "QCOM", "name": "Qualcomm Inc." },
  { "symbol": "AVGO", "name": "Broadcom Inc." },
  { "symbol": "TXN", "name": "Texas Instruments Inc." },
  { "symbol": "INTU", "name": "Intuit Inc." },
  { "symbol": "ORCL", "name": "Oracle Corporation" },
  { "symbol": "AMAT", "name": "Applied Materials Inc." },
  { "symbol": "MDLZ", "name": "Mondelez International Inc." },
  { "symbol": "SBUX", "name": "Starbucks Corporation" },
  { "symbol": "BKNG", "name": "Booking Holdings Inc." },
  { "symbol": "JD", "name": "JD.com Inc." },
  { "symbol": "ZM", "name": "Zoom Video Communications Inc." },
  { "symbol": "DOCU", "name": "DocuSign Inc." },
  { "symbol": "ROKU", "name": "Roku Inc." },
  { "symbol": "ATVI", "name": "Activision Blizzard Inc." },
  { "symbol": "EBAY", "name": "eBay Inc." },
  { "symbol": "EXPE", "name": "Expedia Group Inc." },
  { "symbol": "TTWO", "name": "Take-Two Interactive Software Inc." },
  { "symbol": "ADSK", "name": "Autodesk Inc." },
  { "symbol": "FISV", "name": "Fiserv Inc." },
  { "symbol": "MAR", "name": "Marriott International Inc." },
  { "symbol": "CTSH", "name": "Cognizant Technology Solutions Corporation" },
  { "symbol": "WDAY", "name": "Workday Inc." },
  { "symbol": "LULU", "name": "Lululemon Athletica Inc." },
  { "symbol": "ISRG", "name": "Intuitive Surgical Inc." },
  { "symbol": "REGN", "name": "Regeneron Pharmaceuticals Inc." },
  { "symbol": "BIIB", "name": "Biogen Inc." },
  { "symbol": "VRTX", "name": "Vertex Pharmaceuticals Incorporated" },
  { "symbol": "IDXX", "name": "IDEXX Laboratories Inc." },
  { "symbol": "ALGN", "name": "Align Technology Inc." },
  { "symbol": "SNPS", "name": "Synopsys Inc." },
  { "symbol": "CDNS", "name": "Cadence Design Systems Inc." },
  { "symbol": "TEAM", "name": "Atlassian Corporation Plc" },
  { "symbol": "OKTA", "name": "Okta Inc." }
];

function getShuffledPopularSymbols() {
  // Create a copy of the array to avoid modifying the original
  const shuffled = [...popularSymbols];
  
  for (let i = shuffled.length - 1; i > 0; i--) {
    // Generate a random index
    const j = Math.floor(Math.random() * (i + 1));
    
    // Swap elements at index i and j
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled.map(item => item.symbol);
}



export {getShuffledPopularSymbols};

