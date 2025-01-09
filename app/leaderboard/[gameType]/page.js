'use client';

import React, { useState, useEffect } from "react";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { db } from "@/app/services/firebase";
import { gameVarinats } from "@/app/services/gameVariants";
import { useTheme } from "@/app/context/ThemeContext";
import { TfiCup } from "react-icons/tfi";
const LeaderboardPage = ({ params }) => {
    const { gameType } = React.use(params); // Fetch the gameType from the URL
    const {setPageTitle} = useTheme();
    const [activeTab, setActiveTab] = useState(0);
    const [leaderboardData, setLeaderboardData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Variants for the leaderboard tabs
    const game = gameVarinats.find((game) => game.path === gameType);
    const variants = game?.variants || [];

    const fetchLeaderboardData = async (variant) => {
        setLoading(true);
        setError(null);
        try {
            const scoresRef = collection(db, "leaderboards", game.key, variant);
            const scoresQuery = query(scoresRef, orderBy("score", "desc"));
            const snapshot = await getDocs(scoresQuery);

            const data = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));

            setLeaderboardData(data);
        } catch (err) {
            setError("Failed to fetch leaderboard data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (gameType && variants[activeTab]) {
            fetchLeaderboardData(variants[activeTab]);
        }
    }, [gameType, activeTab]);

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
    };
    useEffect(() => {
      const unsubscribe = () => {
        setPageTitle('Leaderboard'); 
      };
      return unsubscribe;
    }, []);
    return (
      // Redesigned leaderboard UI with enhanced layout, avatars, and ranking highlights
      <div className="w-full sm:w-3/4 lg:w-2/3 mx-auto p-6 theme-bg rounded-lg shadow-lg">
        <h2 className="text-center text-xl font-bold mb-6 theme-heading">
          {game.name}
        </h2>

        <div className="flex flex-wrap justify-center mb-4 gap-2">
          {variants.map((variant, index) => (
            <button
              key={variant}
              onClick={() => handleTabChange(null, index)}
              className={`theme-btn-primary px-4 py-2 mx-1 text-sm font-medium capitalize ${
                activeTab === index
                  ? "opacity-100"
                  : "opacity-75 hover:opacity-90"
              }`}
            >
              {variant}
            </button>
          ))}
        </div>

        <div>
          {loading ? (
            <div className="flex justify-center py-6">
              <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full"></div>
            </div>
          ) : error ? (
            <p className="text-red-500 text-center font-semibold">{error}</p>
          ) : leaderboardData.length === 0 ? (
            <p className="text-center theme-paragraph">
              No data available for this variant.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {leaderboardData.map((entry, index) => (
                <div
                  key={entry.id}
                  className={`relative flex items-center px-5 py-4 rounded-lg shadow-md transition-all duration-300 ${
                    index === 0
                      ? "theme-gold-bg"
                      : index === 1
                      ? "theme-silver-bg"
                      : index === 2
                      ? "theme-bronze-bg"
                      : "theme-secondary-bg"
                  } hover:scale-105`}
                >
                  <div className="flex-none w-12 h-12 mr-4 rounded-full overflow-hidden">
                    <img
                      src={entry.avatar || "/avatar.svg"}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-lg">
                      {index + 1}. {entry.userName.split("@")[0] || "Guest"}
                    </p>
                    <p className="text-sm opacity-80">Score: {entry.score}</p>
                  </div>
                  {index < 3 && (
                    <span className="absolute top-0 right-0 p-2 text-xl font-bold">
                      <TfiCup />
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );

};

export default LeaderboardPage;
