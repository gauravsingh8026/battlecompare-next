const dailyUseBrands = require("./dailyUseBrands");
const nifty50 = require("./nifty50");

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

function getshuffledBrands() {
  return shuffle(dailyUseBrands);
};
function getshuffledNifty50() {
  return shuffle(nifty50);
};



module.exports = { getshuffledBrands, getshuffledNifty50 };
