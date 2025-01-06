'use client';

import React, { useState, useEffect } from "react";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { db } from "@/app/services/firebase";
import { gameVarinats } from "@/app/services/gameVariants";
const LeaderboardPage = ({ params }) => {
    const { gameType } = React.use(params); // Fetch the gameType from the URL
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

    return (
        <div className="w-full p-6 theme-bg rounded-lg shadow-lg">
            <h1 className="text-2xl font-bold mb-6">
                {`Leaderboard for ${game.name}`}
            </h1>
            <div className="flex justify-center mb-6">
                {variants.map((variant, index) => (
                    <button
                        key={variant}
                        onClick={() => handleTabChange(null, index)}
                        className={`px-4 py-2 mx-2 rounded-md text-sm font-medium ${activeTab === index
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                    >
                        {variant}
                    </button>
                ))}
            </div>
            <div>
                {loading ? (
                    <div className="flex justify-center">
                        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
                    </div>
                ) : error ? (
                    <p className="text-red-500">{error}</p>
                ) : leaderboardData.length === 0 ? (
                    <p>No data available for this variant.</p>
                ) : (
                    <div>
                        {leaderboardData.map((entry, index) => (
                            <div
                                key={entry.id}
                                className={`flex justify-between p-4 mb-4 rounded-md shadow-md ${index % 2 === 0 ? 'bg-gray-100' : 'bg-white'
                                    }`}
                            >
                                <p>{index + 1}. {entry.userName || "Guest"}</p>
                                <p>{entry.score}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );

};

export default LeaderboardPage;
