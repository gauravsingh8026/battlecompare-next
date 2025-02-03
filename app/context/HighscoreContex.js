'use client';

import React, { createContext, useContext, useState, useEffect } from "react";
import Cookies from "js-cookie";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/app/services/firebase"; // Import Firebase Firestore
import { useUser } from "@/app/context/UserContext";
import { Phetsarath } from "next/font/google";

// Define your game and variant structure
const initialScores = {
  nasdaqStocks: {
    easy: 0,
    difficult: 0,
  },
  indianStocks: {
    nifty50: 0,
    "everyday-brands": 0,
  },
  employees: {
    easy: 0,
    difficult: 0,
  },
};

const HighscoreContext = createContext();

// Highscore Provider
export const HighscoreProvider = ({ children }) => {
  const [highscores, setHighscores] = useState(initialScores);
  const { user, loggedIn } = useUser();

  // Load high scores from Firebase or cookies on component mount
  useEffect(() => {
    const loadScores = async () => {
      if (loggedIn) {
        // Fetch high scores from Firebase for authenticated users
        const userDoc = await getDoc(doc(db, "highscores", user.uid));
        if (userDoc.exists()) {
          setHighscores(userDoc.data().scores);
        }
      } else {
        // Load high scores from cookies for unauthenticated users
        const loadedScores = Cookies.get("highscores");
        if (loadedScores) {
          setHighscores(JSON.parse(loadedScores));
        }
      }
    };
    loadScores();
  }, [loggedIn, user]);

  // Update high score for a specific game and variant
  const updateHighscore = async (game, variant, score) => {
    const newScores = { ...highscores };
    if (score > newScores[game][variant] || newScores[game][variant] === undefined) {
      newScores[game][variant] = score;
      setHighscores(newScores);

      if (loggedIn) {
        // Update Firebase for authenticated users
        const userDocRef = doc(db, "highscores", user.uid);
        await setDoc(userDocRef, { scores: newScores }, { merge: true });

        try {

          const docRef = doc(db, "leaderboards", game, variant, user.uid);

          await setDoc(docRef, {
            userId: user.uid,
            userName: user.displayName,
            photoURL: user.photoURL,
            score: score,
            timestamp: Date.now()
          }, { merge: true }); // Use merge to prevent overwriting other fields.
        }
        catch (e) {
          console.error("Error adding document: ", e);
        }
      } else {
        // Update cookies for unauthenticated users
        Cookies.set("highscores", JSON.stringify(newScores), { expires: 365 });
      }
    }
  };

  return (
    <HighscoreContext.Provider value={{ highscores, updateHighscore }}>
      {children}
    </HighscoreContext.Provider>
  );
};

// Custom hook to use highscore context
export const useHighscore = () => {
  return useContext(HighscoreContext);
};
