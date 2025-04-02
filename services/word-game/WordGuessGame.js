/**
 * Returns a string of digits the same size as the words.
 * For each letter there's a:
 * - 0 if the letter is not present in the word
 * - 1 if the letter is present in the word but at another location
 * - 2 if the letter is not present in the word and placed correctly
 */
const computeResult = (guess, correct) => {
  const result = [];
  const available = new Map();
  for (const letter of correct) {
    available[letter] = (available[letter] ?? 0) + 1;
    result.push(0);
  }

  // check good letters placed correctly
  for (let i = 0; i < guess.length; i++) {
    const letter = guess[i];
    if (letter === correct[i]) {
      result[i] = 2;
      available[letter]--;
    }
  }

  // check good letters placed incorrectly
  for (let i = 0; i < guess.length; i++) {
    const letter = guess[i];
    if (letter === correct[i]) {
      continue;
    }
    if (available[letter] ?? 0 > 0) {
      available[letter]--;
      result[i] = 1;
    }
  }

  return result.join("");
};
async function getWordMeaning(word) {
  try {
    // Using the free Dictionary API
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`);
    const data = await response.json();

    if (data.title === 'No Definitions Found') {
      return 'No definition found for this word';
    }

    // Return the first definition found
    return data[0]?.meanings[0]?.definitions[0]?.definition || 'No definition found';
  } catch (error) {
    return 'Error fetching word definition';
  }
}

class WordGuessGame {
  constructor(dictionary, options = {}) {
    this.totalAttempts = options.totalAttempts || 5;
    this.dictionary = dictionary;
    if (options.word) {
      if (!dictionary.hasWord(options.word)) {
        throw new Error(`Word not in dictionary: '${options.word}'`);
      }
    }
    this.word = (options.word || dictionary.selectRandomWord()).toUpperCase();
    this.finished = false;
    this.won = false;
    this.currentGuess = 0;
    this.hintUsed = 0;
  }

  start() {
    console.log("Starting game with word:", this.word);
    return {
      totalAttempts: this.totalAttempts,
      wordLength: this.dictionary.getWordLength(),
    };
  }

  async submitGuess(guess) {
    guess = guess.toUpperCase();
    if (!this.dictionary.hasWord(guess)) {
      return {
        error: "Not in dictionary",
      };
    }
    if (this.finished) {
      throw new Error("Game finished");
    }
    this.currentGuess++;

    if (guess === this.word) {
      this.won = true;
      this.finished = true;
      return {
        finished: true,
        won: true,
        result: computeResult(guess, this.word),
        word: this.word,
        meaning: await getWordMeaning(this.word),
      };
    }
    if (this.currentGuess >= this.totalAttempts) {
      this.finished = true;
      return {
        result: computeResult(guess, this.word),
        finished: this.finished,
        word: this.word,
        meaning: await getWordMeaning(this.word),
      };
    }

    return {
      result: computeResult(guess, this.word),
      currentGuess: this.currentGuess,
    };
  }
  getHint(guess, correctLetters) {
    if (this.finished) {
      throw new Error("Game finished");
    }
    if (this.hintUsed >= 3) {
      return {
        error: "No more hints",
      };
    }
    this.hintUsed++;
    
    const correct = this.word.split("");
    const guessLetters = guess.toUpperCase().split("");
    
    // Find a letter from the correct word that hasn't been discovered yet
    for (let i = 0; i < correct.length; i++) {
      if (!correctLetters.includes(correct[i])) {
        return {
          letter: correct[i],
          position: i
        };
      }
    }
    
    return {
      error: "No new letters to hint"
    };
  }
  
}

export  {WordGuessGame};
